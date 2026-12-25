// Скриншоты для Google Play на всех языках: node scripts/shots.js [коды…] → shots/<код>/1-5.png, 1080×1920
// Нужен Playwright с Chromium и сервер, раздающий корень репозитория (python3 -m http.server 8000). Партия одна и та же: зерно подобрано. Кадры пересняты 25 декабря.
'use strict';
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..', '..');
const BASE = process.env.SHOTS_URL || 'http://localhost:8000/pie/index.html', SEED = 265, sleep = ms => new Promise(r => setTimeout(r, ms));
const LANGS = process.argv.length > 2 ? process.argv.slice(2) : ['en'].concat(fs.readdirSync(path.join(ROOT, 'pie', 'lang')).map(f => f.slice(0, -3)));
const BG = ['#ee4266', '#0a6b6e', '#7d4fd1', '#d9801f', '#0e8c8c'];
async function raw(br, code) {
  const ctx = await br.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: code });
  await ctx.addInitScript(l => { localStorage.setItem('pie.lang', l); if (!localStorage.getItem('pie.v2')) localStorage.setItem('pie.v2', JSON.stringify({ hero: 'crumb', coins: 1240, thr: 'cow', thrs: ['pie', 'fish', 'cow'], games: 9, level: 2, cups: 0 })) }, code);
  const p = await ctx.newPage(); await p.goto(BASE + '?c=' + SEED.toString(36) + '.2.1'); await p.waitForFunction(() => window.APP); await sleep(700);
  const out = {}, T = k => p.evaluate(k => window.T(k), k); out.cap = await Promise.all(['Serve cards. Lying is allowed!', 'Push a button!', 'Nice throw!', 'When you catch a liar, everyone sees your throw.', 'Royal league'].map(T));
  await p.evaluate(() => { window.RR = PIE.rng(7); document.getElementById('play').click() });
  const t0 = Date.now();
  while (Date.now() - t0 < 70000 && !out.splat) {
    const st = await p.evaluate(() => { const w = GAME.want, g = GAME.g, q = s => !!document.querySelector(s); return { k: w && w.k, n: g && g.last ? g.last.n : 0, h: g ? g.players[0].hand.length : 0, pom: q('#pom .dome'), boom: q('.boom') } });
    if (st.k === 'turn' && st.n === 2 && st.h === 5 && !out.turn) { await sleep(250); await p.evaluate(() => { const d = document.querySelector('.tip'); if (d) d.remove(); document.querySelectorAll('.hand .card')[0].click() }); await sleep(250); out.turn = await p.screenshot(); await p.evaluate(() => { const c = document.querySelector('.hand .card[aria-pressed=true]'); if (c) c.click() }) }
    if (st.boom) { await sleep(420); out.splat = await p.screenshot(); break }
    if (st.pom && !st.boom && !out.press) { await sleep(300); const s = await p.screenshot(); if (!await p.$('.boom')) out.press = s }
    if (st.k) await p.evaluate(() => { if (!GAME.want) return; const m = PIE.think(PIE.view(GAME.g, 0), RR); GAME.want.k === 'press' ? document.querySelector(`.dome[data-b="${m.b}"]`).click() : GAME.give(m) });
    await sleep(40);
  }
  await p.evaluate(() => { GAME.stop(); document.getElementById('layer').innerHTML = ''; APP.home(); APP.shop('throw') }); await sleep(400); out.shop = await p.screenshot();
  await p.evaluate(() => { document.getElementById('layer').innerHTML = ''; APP.P.tier = 6; APP.P.cups = 1200; APP.home(); APP.league() }); await sleep(400); out.league = await p.screenshot();
  await ctx.close(); return out;
}
async function frame(page, code, img, cap, bg) {
  await page.setContent(`<!doctype html><html lang="${code}" dir="${{ ar: 1, he: 1, fa: 1, ur: 1 }[code] ? 'rtl' : 'ltr'}"><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@900&display=swap"><style>
html,body{margin:0;width:1080px;height:1920px;background:${bg};font-family:Rubik,'Noto Sans','Noto Sans CJK SC','Noto Sans Arabic','Noto Sans Devanagari','Noto Sans Thai',sans-serif;overflow:hidden}
.h{height:400px;display:grid;place-items:center;padding:0 60px}h1{margin:0;font-size:88px;line-height:1.1;text-align:center;font-weight:900;color:#fff;text-shadow:0 8px 0 #2a1330;text-wrap:balance}
img{position:absolute;left:50%;top:400px;transform:translateX(-50%);width:880px;border-radius:60px;border:16px solid #2a1330;box-shadow:0 18px 0 #2a1330}</style><div class="h"><h1></h1></div><img src="data:image/png;base64,${img.toString('base64')}"></html>`, { waitUntil: 'networkidle' });
  await page.evaluate(t => { const h = document.querySelector('h1'); h.textContent = t; for (let s = 88; s > 44 && (h.scrollHeight > 350 || h.scrollWidth > 960); s -= 4) h.style.fontSize = s + 'px' }, cap); return page.screenshot();
}
(async () => {
  const br = await chromium.launch(), q = LANGS.slice(); let bad = 0;
  await Promise.all(Array.from({ length: 6 }, async () => { const fp = await (await br.newContext({ viewport: { width: 1080, height: 1920 } })).newPage(); for (let c; (c = q.shift());) {
    try { const r = await raw(br, c), d = path.join(__dirname, '..', 'shots', c); fs.mkdirSync(d, { recursive: true }); const L = ['turn', 'press', 'splat', 'shop', 'league']; let n = 0;
      for (let i = 0; i < 5; i++) { if (!r[L[i]]) { bad++; console.log(c, 'нет кадра', L[i]); continue } fs.writeFileSync(path.join(d, (i + 1) + '.png'), await frame(fp, c, r[L[i]], r.cap[i], BG[i])); n++ } console.log(c, n) } catch (e) { bad++; console.log(c, 'ОШИБКА', e.message.slice(0, 200)) }
  } }));
  await br.close(); process.exit(bad ? 1 : 0);
})();
