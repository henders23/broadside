// The battle screen: no panel, bar or message covers another or the flagship at common window sizes; a lost campaign
// battle can be flown again with the save put back; and the tutorial ticks off what the captain has already done.
// Run: node tests/browser/hud.mjs (or tests/browser/run.mjs for every suite).
import { suite } from './harness.mjs';

await suite('hud', { random: 0.99 }, async ({ page, base, KEY, check, shot, read, playing }) => {
  const S = (f, a) => page.evaluate(f, a);
  const battle = async (make, patch = {}, url = '') => {
    await page.goto(base + '/campaign.html');
    await S(k => localStorage.removeItem(k), KEY); await page.reload(); await page.waitForTimeout(500);
    await S(([k, make, patch]) => { const C = window.BroadsideCampaign, s = JSON.parse(localStorage.getItem(k)); Object.assign(s, { introSeen: true, actBriefed: 1 }, patch);
      if (patch.escorts) { for (let i = 0; i < patch.escorts; i++) s.ships.push({ ...s.ships[0], id: 'e' + i, shipName: 'MNS Escort ' + i }); delete s.escorts; }
      s.launch = new Function('C', 'ctx', 'return ' + make)(C, { flags: s.flags, fronts: s.fronts }); s.pendingResult = null; localStorage.setItem(k, JSON.stringify(s)); }, [KEY, make, patch]);
    await page.goto(base + '/index.html?encounter=1&sim' + url); await playing();
  };
  // Every visible block of the HUD, pairwise, with a long message, a warning, a twist line and a transmission all up at once.
  const overlaps = () => S(() => {
    const $ = id => document.getElementById(id), B = window.__sim.bridge;
    $('msg').textContent = 'Enemy starboard shield down'; $('msg').classList.add('on'); $('warn').hidden = false; $('warn').textContent = 'TORPEDOES INBOUND';
    $('twist-line').hidden = false; $('twist-line').textContent = 'ION STORM · SHIELDS DO NOT RECHARGE · 24 S';
    if (B) B.incomingHail({ name: 'Captain Kora Vex', line: 'Navy hull, turn away. These transports are my business.' });
    const ids = ['own', 'foe', 'rangeline', 'objbar', 'twist-line', 'bossbar', 'msg', 'warn', 'escorts', 'coach', 'tip', 'tacwrap', 'bridge-comms', 'bridge-orders', 'helm', 'weap'];
    const box = ids.map(id => ({ id, r: $(id).getBoundingClientRect() })).filter(x => x.r.width > 0 && x.r.height > 0);
    // The flagship sits a little below the middle of the view.
    const w = innerWidth, h = innerHeight; box.push({ id: 'flagship', r: { left: w * .42, right: w * .54, top: h * .53, bottom: h * .65 } });
    const out = [];
    for (let i = 0; i < box.length; i++) { const a = box[i].r; if (a.left < -1 || a.right > w + 1 || a.top < -1 || a.bottom > h + 1) out.push(box[i].id + ' off screen');
      for (let j = i + 1; j < box.length; j++) { const b = box[j].r, x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); if (x > 1 && y > 1) out.push(`${box[i].id} × ${box[j].id} (${Math.round(x)}×${Math.round(y)})`); } }
    for (const b of document.querySelectorAll('#bridge-orders .order b')) if (b.scrollWidth > b.clientWidth + 1) out.push('cut off: ' + b.textContent);
    return out;
  });
  const sizes = [[1024, 768], [1280, 720], [1366, 650], [1366, 768], [1600, 900], [1920, 1080]];
  const measure = async tag => { for (const [width, height] of sizes) { await page.setViewportSize({ width, height }); await page.waitForTimeout(500); const o = await overlaps(); check(!o.length, `${tag} at ${width} × ${height}: nothing overlaps${o.length ? ': ' + o.join(', ') : ''}`); await shot(`${tag}-${width}x${height}`); } await page.setViewportSize({ width: 1366, height: 768 }); };

  // --- The first battle: tutorial, convoy, both objective lines
  await battle('C.storyEncounter(1, ctx)');
  await measure('tutorial');

  // --- The tutorial ticks off steps done early
  const step = () => S(() => window.__sim.tutorial.step && window.__sim.tutorial.step.id), tick = () => S(() => window.__sim.step(4));
  await page.keyboard.press('ArrowUp'); await tick(); await page.keyboard.press('Digit3'); await tick();
  check(await step() === 'throttle', 'shields and power set first: the coach still asks for the throttle');
  await page.keyboard.press('KeyW'); await tick(); check(await step() === 'rudder', 'then the rudder');
  await S(() => { window.__sim.player.rudder = 0.6; window.__sim.step(60); });
  check(await step() === 'broadside', 'and goes straight on to the broadside: ' + await step());

  // --- Losing: the loss is on the record, and Retry strikes it off
  const lose = async () => { await S(() => { const s = window.__sim, p = s.player; s.damage(p, 1e6, 'shell', p.pos.clone().set(0, 0, 0), s.enemy); });
    for (let i = 0; i < 60 && await S(() => window.__sim.state) !== 'over'; i++) { await S(() => window.__sim.step(30)); await page.waitForTimeout(100); }
    await page.waitForFunction(() => !document.getElementById('over').hidden, null, { timeout: 30000 }); };
  const before = await read();
  await lose(); await shot('lost');
  let now = await read();
  check(now.pendingResult && now.pendingResult.outcome === 'loss' && now.credits === before.credits - 100, 'the loss is saved, so leaving the page does not dodge it');
  check(await page.locator('#again').isVisible() && await page.textContent('#again') === 'Retry battle' && await page.textContent('#tomenu') === 'Return to campaign', 'a lost campaign battle offers Retry battle beside Return to campaign');
  await page.click('#again'); await playing();
  now = await read();
  check(JSON.stringify(now) === JSON.stringify(before), 'Retry puts the save back exactly as the battle began');
  check(await S(() => { const s = window.__sim; return s.player.alive && s.player.hull === s.player.C.hull && s.ships.filter(x => x.team === 'e' && x.alive).length === 1 && !!s.fleet.convoy; }), 'and the same battle starts afresh, convoy and all');
  await lose(); await page.click('#again'); await playing();
  check((await read()).credits === before.credits, 'it can be retried again');
  // Accepting the loss still works after a retry.
  await lose(); await page.click('#tomenu'); await page.waitForURL(/campaign\.html/); await page.waitForSelector('#modalbody', { state: 'visible', timeout: 30000 });
  check((await page.textContent('#modalheader')).includes('OPERATION FAILED') && (await read()).credits === before.credits - 100, 'Return to campaign files the loss, once');

  // --- A win offers no retry
  await battle('C.storyEncounter(1, ctx)', { tutorial: 'done' });
  await S(() => { const s = window.__sim, e = s.enemy; s.damage(e, 1e6, 'shell', e.pos.clone().set(0, 0, 0), s.player); });
  for (let i = 0; i < 60 && await S(() => window.__sim.state) !== 'over'; i++) { await S(() => window.__sim.step(30)); await page.waitForTimeout(100); }
  check(!(await page.locator('#again').isVisible()), 'a victory cannot be flown again');

  // --- The busiest screen: an act finale with two escorts
  await battle('C.storyEncounter(8, ctx)', { completed: [1, 2, 3], system: 'grimhold', tutorial: 'done', escorts: 2 });
  await page.keyboard.press('Enter'); await page.waitForTimeout(300); await page.keyboard.press('Enter');
  await page.waitForFunction(() => !window.__sim.intro && !(window.__sim.game.bossIntro > 0), null, { timeout: 30000 }); await page.waitForTimeout(800);
  check(await S(() => !document.getElementById('bossbar').hidden && !document.getElementById('escorts').hidden), 'the finale shows the boss bar and the escorts panel');
  await measure('finale');
});
