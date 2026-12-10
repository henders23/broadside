// The jump between systems (campaign/jump.js): the flagship's own clip under a 3, 2, 1 countdown, the flash, and the
// card saying where the fleet came out; skipping it; and a jump cut short by an ambush.
// Run: node tests/browser/jump.mjs (or tests/browser/run.mjs for every suite).
import { suite } from './harness.mjs';

await suite('jump', { random: 0.99, jumpFilm: true }, async ({ page, base, KEY, check, shot, patch, random, jump }) => {
  await page.goto(base + '/campaign.html');
  await page.evaluate(k => localStorage.removeItem(k), KEY); await page.reload(); await page.click('#introgo');
  await patch({ system: 'meridian' }); await page.reload();
  const here = await page.evaluate(() => Campaign.neighbors('meridian').find(n => !Campaign.sealed(byId[n], 1)));
  const name = await page.evaluate(id => byId[id].name, here);
  const film = () => page.evaluate(() => { const v = document.getElementById('jumpvid'); return { on: !document.getElementById('jumpfilm').hidden, phase: window.__jump && window.__jump.phase, src: v.currentSrc, t: v.currentTime, count: document.getElementById('jumpcount').textContent, hud: document.getElementById('jumphud').textContent, at: document.getElementById('jumpat').textContent }; });

  await jump(here);
  let f = await film();
  check(f.on && f.phase === 'count' && f.count === '3' && f.hud.includes('MNS Resolute') && f.hud.includes(name), 'the jump opens on the countdown: ' + f.count + ' · ' + f.hud);
  await page.waitForFunction(() => document.getElementById('jumpvid').currentTime > .6, null, { timeout: 15000 }).catch(() => {});
  f = await film();
  check(/video\/jump-bastion\.(webm|mp4)$/.test(f.src) && f.t > .6, 'the flagship’s own clip plays: ' + f.src.split('/').pop() + ' at ' + f.t.toFixed(2) + ' s');
  await shot('j01-countdown');
  await page.waitForFunction(() => window.__jump && window.__jump.phase === 'leap', null, { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(250); await shot('j02-leap');
  await page.waitForFunction(() => window.__jump && window.__jump.phase === 'arrived', null, { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(900);
  f = await film();
  check(f.at === `Arrived at ${name} system`, 'then the card: ' + f.at);
  await shot('j03-arrived');
  await page.waitForFunction(() => document.getElementById('jumpfilm').hidden, null, { timeout: 15000 }).catch(() => {});
  check((await page.textContent('#arrname')) === name && await page.locator('#arrival').isVisible(), 'and the film gives way to the arrival screen');

  // Escape skips: once to the flash, once more and it is gone.
  await page.click('#arrback'); await jump('meridian');
  await page.waitForTimeout(300); const t0 = Date.now();
  await page.keyboard.press('Escape'); await page.waitForTimeout(400); await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.getElementById('jumpfilm').hidden, null, { timeout: 5000 }).catch(() => {});
  check(await page.locator('#jumpfilm').isHidden() && Date.now() - t0 < 3000 && (await page.textContent('#arrname')) === 'Meridian', 'Escape skips it (' + (Date.now() - t0) + ' ms)');

  // A jump cut short by an ambush says so, and the contact is waiting under it.
  await page.click('#arrback'); await random(0.001); await jump('cinder');
  await page.waitForTimeout(300); f = await film();
  check(f.on && /^Contact at /.test(f.at) && await page.locator('#jumpfilm').evaluate(e => e.classList.contains('alarm')), 'an ambush pulls the fleet out early: ' + f.at);
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape');
  await page.waitForFunction(() => document.getElementById('jumpfilm').hidden, null, { timeout: 5000 }).catch(() => {});
  check((await page.textContent('#modalheader')).startsWith('CONTACT'), 'and the contact is waiting when it clears');
  await shot('j04-contact');
});
