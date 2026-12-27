// Картинки и видео новых экранов «Выхода» для проверки: заставка (кадры и видео), проигрыш, подсказка за рекламу, реклама Next Salah.
// Нужен Playwright с Chromium и сервер корня репозитория на :8000. Результат: shots/preview/<код>/…
'use strict';
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const BASE = 'http://localhost:8000/vyhod/index.html?adtest=1';
const STUB = `window.KubikiSB={rpc(n){return Promise.resolve(n==='me'?{nick:'Player'}:null)}};window.KubikiFB={open(){}};`;
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch();
  for (const code of ['en', 'ru']) {
    const dir = path.join(__dirname, '..', 'shots', 'preview', code); fs.mkdirSync(dir, { recursive: true });
    const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: code,
      recordVideo: code === 'en' ? { dir, size: { width: 720, height: 1280 } } : undefined });
    await ctx.route('**/fb.js', r => r.fulfill({ contentType: 'application/javascript', body: STUB }));
    await ctx.addInitScript(l => { localStorage.setItem('vyhod.lang', l); localStorage.setItem('vyhod.v1', JSON.stringify({ welcome: 1, named: 1, coins: 5 })) }, code);
    const p = await ctx.newPage();
    await p.goto(BASE);
    for (const t of [500, 1300, 2100, 2900]) { await sleep(t === 500 ? 500 : 800); await p.screenshot({ path: path.join(dir, `intro-${t}.png`) }) }
    await sleep(1500);
    // подсказка, когда монет мало: в приложении предлагается за рекламу
    await p.evaluate(() => { __v.startLevel({ kind: 'lvl', n: 3 }) }); await sleep(600);
    await p.screenshot({ path: path.join(dir, 'hint-for-ad.png') });
    // проигрыш: ходы закончились
    await p.evaluate(() => {
      const v = __v; v.S.moves = v.LIM(v.L.par) - 1; v.hud();
      for (let i = 0; i < v.S.pos.length; i++) { if (!v.S.pos[i]) continue; const r = v.reachFull(i); if (r.out.length > 1) { v.moveTo(i, r.out[1]); break } }
    });
    await sleep(900); await p.screenshot({ path: path.join(dir, 'lost.png') });
    // подсказки про интерфейс: язык, магазин, подсказка, ходы, «Без рекламы»
    await p.evaluate(() => { const v = __v; v.P.tips = {}; v.showMap() }); await sleep(400);
    await p.evaluate(() => __v.tip('lang')); await sleep(500); await p.screenshot({ path: path.join(dir, 'tip-lang.png') });
    await p.evaluate(() => { __v.P.stars[1] = 3; __v.showMap() }); await sleep(400);
    await p.evaluate(() => __v.tip('shop')); await sleep(500); await p.screenshot({ path: path.join(dir, 'tip-shop.png') });
    await p.evaluate(() => { __v.P.noads = 0; __v.tip('noads') }); await sleep(500); await p.screenshot({ path: path.join(dir, 'tip-noads.png') });
    await p.evaluate(() => { __v.startLevel({ kind: 'lvl', n: 4 }) }); await sleep(600);
    await p.evaluate(() => __v.tip('hint')); await sleep(500); await p.screenshot({ path: path.join(dir, 'tip-hint.png') });
    await p.evaluate(() => { const v = __v; v.S.moves = v.LIM(v.L.par) - 2; v.hud(); v.tip('limit') }); await sleep(500); await p.screenshot({ path: path.join(dir, 'tip-limit.png') });
    await ctx.close();
    // реклама Next Salah: видео и кадры; открывается 7 нажатиями на название игры (способ для проверки)
    const actx = await browser.newContext({ viewport: { width: 360, height: 720 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: code,
      recordVideo: { dir: path.join(dir, 'ad-video'), size: { width: 720, height: 1440 } } });
    await actx.route('**/fb.js', r => r.fulfill({ contentType: 'application/javascript', body: STUB }));
    await actx.addInitScript(l => { localStorage.setItem('vyhod.lang', l); localStorage.setItem('vyhod.v1', JSON.stringify({ welcome: 1, named: 1, coins: 5 })); sessionStorage.setItem('vyhod.intro', '1') }, code);
    const a = await actx.newPage();
    await a.goto(BASE); await sleep(900);
    for (let i = 0; i < 7; i++) { await a.click('h1'); await sleep(90) }
    const t0 = Date.now();
    for (const t of [1200, 2700, 4000, 5700, 8000]) { await sleep(Math.max(0, t - (Date.now() - t0))); await a.screenshot({ path: path.join(dir, `next-salah-${t}.png`) }) }
    await sleep(600);
    await actx.close();
    console.log(code, 'ok');
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1) });
