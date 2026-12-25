// Два телефона за одним столом в настоящем браузере: node pie/tools/friends-shots.js (нужен запущенный friends-server.js)
'use strict';
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), out = path.join(__dirname, '..', 'shots'); fs.mkdirSync(out, { recursive: true });
const BASE = process.env.SHOTS_URL || 'http://localhost:8100/pie/index.html', sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const br = await chromium.launch(); let bad = 0;
  const phone = async (u, l, hero, name) => { const c = await br.newContext({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: l });
    await c.addInitScript(([u, l, hero, name]) => { localStorage.setItem('pie.lang', l); if (!localStorage.getItem('pie.v2')) localStorage.setItem('pie.v2', JSON.stringify({ hero, name })); window.PIE_RPC = async (f, a) => { const r = await fetch('/rpc/' + f + '?u=' + u, { method: 'POST', body: JSON.stringify(a || {}) }), j = await r.json(); if (!r.ok) throw new Error(j.e); return j.v } }, [u, l, hero, name]);
    const p = await c.newPage(); p.on('pageerror', e => { bad++; console.log(name, 'ОШИБКА', e.message) }); await p.goto(BASE); await p.waitForFunction(() => window.APP); await sleep(500); return p };
  const snap = (p, n) => p.screenshot({ path: path.join(out, 'friends-' + n + '.png') });
  const A = await phone(1, 'ru', 'avo', 'Шухрат'), B = await phone(2, 'en', 'dill', 'Sam'); await snap(A, '1home');
  await A.click('#fr'); await snap(A, '2new'); await A.click('#mk'); await A.waitForSelector('#lob'); await sleep(400); await snap(A, '3wait'); const code = (await A.textContent('#code')).trim();
  await B.goto(BASE + '?r=' + code.toLowerCase()); await B.waitForSelector('#jn'); await sleep(400); await snap(B, '4join'); await B.click('#jn'); await B.waitForSelector('#lob'); await A.waitForSelector('#st'); await sleep(300); await snap(A, '5ready'); await snap(B, '5guest'); await A.click('#st');
  const seat = { A: 0, B: 1 }, seen = {}; const t0 = Date.now();
  while (Date.now() - t0 < 100000 && !(await A.$('#toT') && await B.$('#toT'))) for (const [k, p] of [['A', A], ['B', B]]) {
    const st = await p.evaluate(s => { const w = window.GAME.want, q = x => !!document.querySelector(x); return { k: w && w.k, pom: q('#pom'), boom: q('.boom'), round: GAME.g && GAME.g.round } }, seat[k]);
    const key = k + (st.boom ? 'splat' : st.pom ? 'press' : st.k === 'turn' ? 'turn' : ''); if (key.length > 1 && !seen[key]) { seen[key] = 1; await sleep(250); if (key.endsWith('turn')) { await p.click('#face'); await p.click('#face'); await sleep(200) } await snap(p, '6' + key) }
    if (Date.now() - t0 > 20000) await p.evaluate(() => { window.PIE_FAST = 20; GAME.speed(20) });
    if (st.k) await p.evaluate(s => { const v = PIE.view(GAME.g, s), m = PIE.think(v, Math.random); GAME.want.k === 'press' ? document.querySelector(`.dome[data-b="${m.b}"]`).click() : GAME.give(Object.assign(m, { f: 1 })) }, seat[k]);
    await sleep(40);
  }
  const same = await Promise.all([A, B].map(p => p.evaluate(() => JSON.stringify([GAME.g.outs, GAME.g.over])))); await sleep(500); await snap(A, '7end'); console.log(same.join(' '), same[0] === same[1] && /true/.test(same[0]) ? 'совпало' : (bad++, 'РАЗОШЛИСЬ'), Object.keys(seen).join(' '));
  await A.click('#toT'); await A.waitForSelector('#lob'); await sleep(400); await snap(A, '8again'); await br.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1) });
