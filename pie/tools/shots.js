// Снимки экранов Pie or Lie (Playwright): SHOTS_URL=… node pie/tools/shots.js [языки…] → pie/shots/<язык>-<размер>-<экран>.png
'use strict';
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const BASE = process.env.SHOTS_URL || 'http://localhost:8000/pie/index.html', out = path.join(__dirname, '..', 'shots'); fs.mkdirSync(out, { recursive: true });
const langs = process.argv.slice(2).length ? process.argv.slice(2) : ['en', 'ru'], sleep = ms => new Promise(r => setTimeout(r, ms));
const SIZES = { s: [360, 640], m: [390, 844], w: [820, 760] };
(async () => {
  const br = await chromium.launch(); let bad = 0;
  await Promise.all(langs.flatMap(l => Object.entries(SIZES).map(async ([sz, [width, height]]) => {
    const ctx = await br.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: sz !== 'w', hasTouch: true, locale: l });
    await ctx.addInitScript(l => localStorage.setItem('pie.lang', l), l); const p = await ctx.newPage(); p.on('pageerror', e => { bad++; console.log(l, sz, 'ОШИБКА', e.message) });
    await p.goto(BASE); await p.waitForFunction(() => window.APP); await sleep(600);
    const snap = async n => { await p.screenshot({ path: path.join(out, `${l}-${sz}-${n}.png`) }); const o = await p.evaluate(() => { const W = innerWidth, H = innerHeight, r = []; document.querySelectorAll('button,h1,h2,.order,.seat,.msg').forEach(e => { const b = e.getBoundingClientRect(); if (b.width && !e.closest('.box') && (b.right > W + 2 || b.left < -2 || b.bottom > H + 2)) r.push((e.id || e.className || e.tagName) + ' ' + Math.round(b.left) + '..' + Math.round(b.right) + '/' + Math.round(b.bottom)); if (e.tagName === 'BUTTON' && e.scrollWidth > e.clientWidth + 2) r.push('тесно: ' + e.textContent) }); return r }); if (o.length) console.log(l, sz, n, o.slice(0, 6).join(' | ')) };
    await snap('1home');
    await p.evaluate(() => { APP.P.coins = 860; APP.P.thrs = ['pie', 'fish', 'cow']; APP.P.thr = 'cow'; APP.P.cups = 148; APP.home() });
    for (const [n, f] of [['2rules', () => APP.rules()], ['8shop', () => APP.shop('throw')], ['8heroes', () => APP.shop('hero')], ['8coins', () => APP.shop('coins')], ['9league', () => APP.league()], ['9week', () => APP.weekEnd({ place: 3, from: 0, to: 1, coins: 220 })]]) { await p.evaluate(f); await sleep(300); await snap(n); await p.click('[data-x]') }
    await p.click('#play');
    const seen = {}; const t0 = Date.now();
    while (Date.now() - t0 < 80000 && !await p.$('#again')) {
      const st = await p.evaluate(() => { const g = GAME.g, w = GAME.want, q = s => !!document.querySelector(s); return { k: w && w.k, last: !!g.last, stamp: q('.stamp'), boom: q('.boom'), pom: q('#pom'), out: g.players[0].out } });
      const key = st.boom ? '6splat' : st.pom ? '5buttons' : st.stamp ? '4reveal' : st.k === 'turn' ? (st.last ? '3turn' : '3first') : null;
      if (key && !seen[key]) { seen[key] = 1; await sleep(st.stamp ? 500 : st.boom ? 350 : 250); await snap(key) }
      if (st.out || Object.keys(seen).length > 5 || Date.now() - t0 > 55000) await p.evaluate(() => GAME.speed(30));
      if (st.k) { await p.evaluate(() => { const v = PIE.view(GAME.g, 0); GAME.want.k === 'press' ? document.querySelector(`.dome[data-b="${PIE.think(v, Math.random).b}"]`).click() : GAME.give(PIE.think(v, Math.random)) }); }
      await sleep(60);
    }
    await sleep(500); await snap('7end'); await p.evaluate(() => { document.getElementById('layer').innerHTML = ''; APP.P.tier = 3; APP.end({ place: 1 }) }); await sleep(300); await snap('7win'); await ctx.close(); console.log(l, sz, Object.keys(seen).join(' '));
  })));
  await br.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1) });
