// Помещаются ли переводы: все языки на экране 360×640. SHOTS_URL=… node pie/tools/fit.js [языки…] → fit.txt и fit-<язык>-*.png у части языков
'use strict';
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const BASE = process.env.SHOTS_URL || 'http://localhost:8000/pie/index.html', out = path.join(__dirname, '..', 'shots'); fs.mkdirSync(out, { recursive: true });
const all = ['en'].concat(fs.readdirSync(path.join(__dirname, '..', 'lang')).map(f => f.slice(0, -3))), langs = process.argv.slice(2).length ? process.argv.slice(2) : all, sleep = ms => new Promise(r => setTimeout(r, ms));
const PICS = ['de', 'ar', 'ja', 'ta', 'uz', 'hy', 'th', 'fr'], lines = [];
function audit() {
  const W = innerWidth, H = innerHeight, bad = window.BAD = window.BAD || {};
  document.querySelectorAll('button,.pill,.order,.tag,.say,.stamp b,h2,.msg,.tip,.gain,.lg,.box,.day span,.tb li,p').forEach(e => {
    const b = e.getBoundingClientRect(); if (!b.width || e.closest('[hidden]')) return; for (let x = e; x; x = x.parentElement) if (x.getAnimations && x.getAnimations().some(a => a.playState === 'running' && a.effect.getTiming().iterations !== Infinity)) return; const t = (e.className || e.tagName) + '«' + e.textContent.trim().slice(0, 46) + '»';
    const box = e.closest('.items,.stack,.tb,.box'), scroll = box && box !== e && box.scrollHeight > box.clientHeight + 1;
    if (b.right > W + 1 || b.left < -1) bad['за край: ' + t] = 1; if (!scroll && b.bottom > H + 6 && !e.matches('.box *')) bad['ниже экрана: ' + t] = 1;
    if (!e.matches('.day,.x,.dome,.card,.box,.crowd button') && (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline' && !e.querySelector('.stamp'))) bad['шире кнопки: ' + t] = 1;
    if (e.matches('button:not(.day):not(.x):not(.dome):not(.card):not(#hero)') && e.scrollHeight > e.clientHeight + 3) bad['выше кнопки: ' + t] = 1;
    if (e.matches('.pk')) { const c = [...e.querySelectorAll('span,b,small,em')].map(x => x.getBoundingClientRect()), pr = e.querySelector('em'); if (pr) { const q = pr.getBoundingClientRect(); e.querySelectorAll('b,small').forEach(x => { const r = document.createRange(); r.selectNodeContents(x); const k = r.getBoundingClientRect(); if (k.right > q.left + 1 && k.left < q.right - 1) bad['текст на цене: ' + t] = 1 }) } }
  });
}
(async () => {
  const br = await chromium.launch(), q = langs.slice(); let err = 0;
  await Promise.all(Array.from({ length: 8 }, async () => { for (let l; (l = q.shift());) {
    const ctx = await br.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, locale: l }); await ctx.addInitScript(l => localStorage.setItem('pie.lang', l), l);
    const p = await ctx.newPage(); p.on('pageerror', e => { err++; lines.push(l + ' ОШИБКА ' + e.message) }); await p.goto(BASE); await p.waitForFunction(() => window.APP); await sleep(500); await p.evaluate(audit);
    const pic = n => PICS.includes(l) ? p.screenshot({ path: path.join(out, `fit-${l}-${n}.png`) }) : 0; await pic('home');
    await p.evaluate(() => { APP.P.coins = 860; APP.P.thrs = ['pie', 'fish']; APP.P.tier = 3; APP.P.cups = 148 });
    const S = { rules: () => APP.rules(), set: () => APP.settings && APP.settings(), shop: () => APP.shop('throw'), heroes: () => APP.shop('hero'), coins: () => APP.shop('coins'), league: () => APP.league(), week: () => APP.weekEnd({ place: 3, from: 0, to: 1, coins: 220 }), down: () => APP.weekEnd({ place: 29, from: 4, to: 3, coins: 0 }) };
    for (const n in S) { await p.evaluate(S[n]); await sleep(80); await p.evaluate(audit); if (n === 'coins' || n === 'league') await pic(n); await p.evaluate(() => { document.getElementById('layer').innerHTML = '' }) }
    await p.click('#play'); await p.evaluate(a => { window.AU = setInterval(new Function('(' + a + ')()'), 90); setInterval(() => { const w = GAME.want; if (!w) return; const v = PIE.view(GAME.g, 0); GAME.speed(5); setTimeout(() => { if (GAME.want !== w) return; w.k === 'press' ? (document.querySelector(`.dome[data-b="${PIE.think(v, Math.random).b}"]`) || { click() {} }).click() : GAME.give(PIE.think(v, Math.random)) }, 110) }, 230); GAME.speed(5) }, audit.toString());
    let shot = {}; const t0 = Date.now(); while (Date.now() - t0 < 14000 && !await p.$('#again')) { const k = await p.evaluate(() => document.querySelector('#pom') ? 'press' : document.querySelector('#lie') ? 'turn' : ''); if (k && !shot[k]) { shot[k] = 1; await pic(k) } await sleep(70) }
    await p.evaluate(() => { document.getElementById('layer').innerHTML = ''; APP.end({ place: 1 }) }); await sleep(150); await p.evaluate(audit); await pic('win');
    const b = await p.evaluate(() => Object.keys(window.BAD || {})); lines.push(l + (b.length ? ' ' + b.length + '\n   ' + b.slice(0, 14).join('\n   ') : ' ок')); await ctx.close();
  } }));
  await br.close(); lines.sort(); fs.writeFileSync(path.join(out, 'fit.txt'), lines.join('\n') + '\n'); console.log(lines.join('\n')); process.exit(err ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1) });
