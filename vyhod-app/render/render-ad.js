// Снимает кадры объёмной сцены next-salah.html (three.js) и собирает видео рекламы Next Salah для «Выхода».
// Нужен Playwright, three в vyhod-app/render/three, сервер этой папки на :8100 и ffmpeg.
// Итог: out/next-salah.mp4 (720×1280, 30 кадров в секунду), out/sheet/*.png — каждый 15-й кадр для проверки.
'use strict';
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const out = path.join(__dirname, 'out'), fr = path.join(out, 'frames'), sh = path.join(out, 'sheet');
for (const d of [fr, sh]) fs.mkdirSync(d, { recursive: true });
const FPS = 30;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 720, height: 1280 } });
  p.on('console', m => console.log('page:', m.text())); p.on('pageerror', e => console.log('pageerror:', e.message));
  await p.goto('http://localhost:8100/next-salah.html'); await p.waitForFunction('window.ready === true', null, { timeout: 60000 });
  const dur = await p.evaluate('window.DUR'), n = Math.round(dur * FPS);
  for (let i = 0; i <= n; i++) {
    await p.evaluate(t => window.renderAt(t), i / FPS);
    const f = path.join(fr, `f${String(i).padStart(4, '0')}.png`);
    await p.screenshot({ path: f });
    if (i % 15 === 0) fs.copyFileSync(f, path.join(sh, `t${(i / FPS).toFixed(1)}.png`));
    if (i % 30 === 0) console.log('frame', i, '/', n);
  }
  await b.close();
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(fr, 'f%04d.png'), '-c:v', 'libx264', '-preset', 'slow', '-crf', '26', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', path.join(out, 'next-salah.mp4')]);
  // WebM (VP9) — играет и в Android WebView, и в Chromium для записи превью; MP4 — запасной
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(fr, 'f%04d.png'), '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', '34', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', '-pix_fmt', 'yuv420p', path.join(out, 'next-salah.webm')]);
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-sseof', '-0.04', '-i', path.join(out, 'next-salah.mp4'), '-frames:v', '1', '-q:v', '4', path.join(out, 'next-salah-last.jpg')]);
  fs.rmSync(fr, { recursive: true });
  console.log('size', fs.statSync(path.join(out, 'next-salah.mp4')).size, fs.statSync(path.join(out, 'next-salah.webm')).size);
})().catch(e => { console.error(e); process.exit(1) });
