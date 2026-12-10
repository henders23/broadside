// Renders the jump clips the campaign plays between systems (campaign/jump.js): one per hull a captain can fly, from
// the game's own model, as video/jump-<hull>.webm and .mp4 (1280 × 720, 30 fps, 3.7 s). The countdown and the
// arrival card are drawn by the page over the clip, so they are not in it.
// Run: node tools/jump-film/render.mjs [hull ...]   (default: every flyable hull). Needs Playwright, three.js 0.169.0
// (THREE_DIR, as for tests/browser) and ffmpeg with libvpx-vp9 and libx264.
import { createServer } from 'node:http';
import { readFile, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join, normalize, dirname, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';

const ROOT = normalize(join(dirname(fileURLToPath(import.meta.url)), '..', '..'));
const THREE = [process.env.THREE_DIR, join(ROOT, 'node_modules', 'three')].find(d => d && existsSync(join(d, 'build', 'three.module.js')));
if (!THREE) throw new Error('three.js 0.169.0 not found: npm install three@0.169.0, or set THREE_DIR');
const pw = process.env.PLAYWRIGHT || '/opt/node-tools/node_modules/playwright/index.mjs';
const { chromium } = await import(existsSync(pw) ? pathToFileURL(pw).href : 'playwright');
globalThis.window = globalThis; createRequire(import.meta.url)(join(ROOT, 'crew', 'ships.js'));
const { CLASSES, PLAYABLE } = globalThis.BroadsideShips;
const FPS = 30, SECS = 3.7, hulls = process.argv.slice(2).length ? process.argv.slice(2) : PLAYABLE;

const TYPES = { '.html': 'text/html', '.js': 'application/javascript', '.glb': 'model/gltf-binary' };
const server = createServer(async (q, res) => { const p = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  const f = p.startsWith('/three/') ? join(THREE, p.slice(7)) : join(ROOT, p);
  try { res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream' }).end(await readFile(f)); } catch (e) { res.writeHead(404).end(); } });
await new Promise(r => server.listen(0, '127.0.0.1', r));
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } }); page.on('pageerror', e => console.log('ERR', e.message));
await page.goto(`http://127.0.0.1:${server.address().port}/tools/jump-film/scene.html`); await page.waitForFunction(() => window.__ready);
for (const k of hulls) {
  const C = CLASSES[k], frames = join(tmpdir(), 'broadside-jump-' + k); await rm(frames, { recursive: true, force: true }); await mkdir(frames, { recursive: true });
  await page.evaluate(D => window.build(D), { url: '/' + C.url, scale: C.scale, rotY: C.rotY, engines: C.engines, glow: C.glow });
  const n = Math.round(SECS * FPS);
  for (let i = 0; i < n; i++) { await page.evaluate(t => window.renderAt(t), i / FPS); await page.screenshot({ path: join(frames, `f${String(i).padStart(4, '0')}.png`) }); }
  const src = ['-hide_banner', '-loglevel', 'error', '-y', '-framerate', String(FPS), '-i', join(frames, 'f%04d.png')];
  execFileSync('ffmpeg', [...src, '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '38', '-row-mt', '1', '-pix_fmt', 'yuv420p', '-an', join(ROOT, 'video', `jump-${k}.webm`)]);
  execFileSync('ffmpeg', [...src, '-c:v', 'libx264', '-crf', '27', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', join(ROOT, 'video', `jump-${k}.mp4`)]);
  await rm(frames, { recursive: true, force: true }); console.log('rendered', k);
}
await browser.close(); server.close();
