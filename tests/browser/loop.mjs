// The whole campaign loop with nothing injected: map → briefing → a real battle in WebGL, flown to its end by the
// balance pilot (the AI captain with lead aim, see __sim.fight) → the battle's own end screen and Return button →
// the after-action report → the save → the map. Other suites stage results; this one fights for them.
// Run: node tests/browser/loop.mjs (or tests/browser/run.mjs for every suite).
import { suite } from './harness.mjs';

await suite('loop', { random: 0.99 }, async ({ page, base, KEY, check, shot, read, jump }) => {
  // Hand the flagship to the AI captain and let the battle run to its own end screen, a few seconds of game time at a
  // time with real frames rendered in between. Returns what the battle page saw as it ended.
  const fightItOut = async (tag) => {
    await page.waitForURL(/index\.html\?encounter=1/);
    await page.goto(base + '/index.html?encounter=1&sim');
    await page.waitForFunction(() => window.__sim && window.__sim.state === 'playing', null, { timeout: 240000 });
    await page.waitForTimeout(1000);
    await page.evaluate(() => { const S = window.__sim; S.player.ai = { diff: S.DIFF.captain, side: 1, shT: 2, pwT: 0, mode: 'close', sideT: 0, aim: true }; });
    let shotTaken = false;
    for (let i = 0; i < 80 && await page.evaluate(() => window.__sim.state) === 'playing'; i++) {
      await page.evaluate(() => window.__sim.step(150));   // five seconds of battle
      await page.waitForTimeout(120);                       // and let the renderer draw it
      if (!shotTaken && await page.evaluate(() => window.__sim.game.time > 40)) { await shot(tag + '-battle'); shotTaken = true; }
    }
    const end = await page.evaluate(() => { const S = window.__sim, p = S.player;
      return { state: S.state, outcome: S.game.outcome, code: S.game.campaignOutcome, time: Math.round(S.game.time), hull: p.alive ? p.hull / p.C.hull : 0,
        foes: S.ships.filter(s => s.team === 'e' && s.alive).length }; });
    check(end.state === 'over' && (end.outcome === 'win' || end.outcome === 'lose'), `${tag}: the battle was fought to its end: ${end.outcome} (${end.code}) after ${end.time} s, hull ${Math.round(end.hull * 100)}%, ${end.foes} hostiles left`);
    await page.waitForFunction(() => !document.getElementById('over').hidden, null, { timeout: 30000 }).catch(() => {});
    check(await page.locator('#over').isVisible() && (await page.textContent('#tomenu')) === 'Return to campaign', `${tag}: the end screen offers the way back to the campaign`);
    await shot(tag + '-over');
    const saved = await read();
    check(saved.pendingResult && saved.pendingResult.outcome === (end.outcome === 'win' ? 'win' : 'loss') && saved.pendingResult.time === end.time, `${tag}: the battle wrote its own result to the save`);
    await page.click('#tomenu');
    await page.waitForURL(/campaign\.html/);
    return end;
  };

  await page.goto(base + '/campaign.html');
  await page.evaluate(k => localStorage.removeItem(k), KEY); await page.reload();
  await page.click('#introgo');
  const start = await read();

  // --- Operation 1, from the map
  await jump('kestrel');
  await page.locator('#arropslist .opcard', { hasText: 'Distress at Kestrel' }).locator('button', { hasText: 'Open briefing' }).click();
  await page.locator('#modalactions .primary').click();
  const end = await fightItOut('l01');

  // The after-action report, then the save and the map it leads back to.
  await page.waitForSelector('#modalbody', { state: 'visible', timeout: 30000 });
  check((await page.textContent('#modalheader')).includes('AFTER-ACTION'), 'the after-action report opens on the map: ' + await page.textContent('#modalheader'));
  await shot('l02-after-action');
  await page.locator('#modalactions button').first().click();
  await page.waitForTimeout(500);
  let st = await read();
  check(st.pendingResult === null && st.launch === null, 'the report is filed: no result or launch left pending');
  const flag = st.ships.find(s => s.id === st.flag);
  if (end.outcome === 'win') {
    check(st.completed.includes(1) && st.credits > start.credits, `a win completes Operation 1 and pays: ${start.credits} → ${st.credits} requisition`);
    check(Math.abs(flag.hull - end.hull) < 0.02, `the flagship comes home with the battle's damage: ${Math.round(flag.hull * 100)}% (battle ended at ${Math.round(end.hull * 100)}%)`);
    check((await page.textContent('#availlist')).includes('Cinder'), 'the map opens the next operation: ' + (await page.textContent('#availlist')).slice(0, 120));
  } else {
    check(!st.completed.includes(1) && flag.hull > 0, `a loss leaves Operation 1 open and the flagship towed home at ${Math.round(flag.hull * 100)}%`);
  }
  await shot('l03-map-after');

  // The map, reloaded, reads the same save and does not report the battle twice.
  await page.reload();
  await page.waitForTimeout(800);
  check(!(await page.locator('#modalbody').isVisible() && (await page.textContent('#modalheader')).includes('AFTER-ACTION')), 'reloading the map does not repeat the after-action report');
  const again = await read();
  check(JSON.stringify(again.completed) === JSON.stringify(st.completed) && again.credits === st.credits, 'the save survives a reload unchanged');

  // --- A second battle in the same campaign, to see the loop go round again.
  if (end.outcome === 'win') {
    await page.locator('#availlist .opitem .go').first().click();
    const card = page.locator('#arropslist .opcard').filter({ has: page.locator('button', { hasText: 'Open briefing' }) }).first();
    const opName = (await card.textContent()).slice(0, 60);
    await card.locator('button', { hasText: 'Open briefing' }).click();
    await page.locator('#modalactions .primary').click();
    const end2 = await fightItOut('l04');
    await page.waitForSelector('#modalbody', { state: 'visible', timeout: 30000 });
    await page.locator('#modalactions button').first().click();
    await page.waitForTimeout(500);
    const st2 = await read();
    check(st2.pendingResult === null && (end2.outcome === 'win' ? st2.completed.length === 2 : st2.completed.length === 1), `the second battle (${opName.trim()}) is filed: ${end2.outcome}, operations done ${JSON.stringify(st2.completed)}`);
    const flag2 = st2.ships.find(s => s.id === st2.flag);
    if (end2.outcome === 'win') check(Math.abs(flag2.hull - end2.hull) < 0.02, `and the flagship carries that battle's damage too: ${Math.round(flag2.hull * 100)}%`);
    await shot('l05-map-after-second');
  }
});
