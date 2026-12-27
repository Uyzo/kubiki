// Проверка подписей под кнопками «поворот» и «подсказка» на всех языках: не обрезаны ли и не слишком ли мелкие.
// Нужен Playwright и сервер корня репозитория на :8000. Итог: shots/preview/caps.txt и снимки ряда кнопок для самых длинных языков.
'use strict';
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path');
const langs = ['ru', ...fs.readdirSync(path.join(__dirname, '..', '..', 'vyhod', 'lang')).filter(f => f.endsWith('.js')).map(f => f.replace('.js', ''))];
const STUB = `window.KubikiSB={rpc(n){return Promise.resolve(n==='me'?{nick:'Player'}:null)}};window.KubikiFB={open(){}};`;
const out = path.join(__dirname, '..', 'shots', 'preview', 'caps'); fs.mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch(); const lines = []; const worst = [];
  for (const W of [360, 320]) for (const code of langs) {
    const ctx = await b.newContext({ viewport: { width: W, height: 640 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
    await ctx.route('**/fb.js', r => r.fulfill({ contentType: 'application/javascript', body: STUB }));
    await ctx.addInitScript(l => { localStorage.setItem('vyhod.lang', l); localStorage.setItem('vyhod.v1', JSON.stringify({ welcome: 1, named: 1, coins: 5 })); sessionStorage.setItem('vyhod.intro', '1') }, code);
    const p = await ctx.newPage();
    await p.goto('http://localhost:8000/vyhod/index.html?adtest=1'); await p.waitForTimeout(600);
    const r = await p.evaluate(async () => {
      const v = __v; v.startLevel({ kind: 'lvl', n: 3 }); await new Promise(r => setTimeout(r, 300));
      const res = []; const meas = tag => { for (const id of ['rotP', 'hintB']) { const el = document.getElementById(id), c = el.querySelector('.cap'); if (!c) continue;
        res.push({ tag, id, t: c.textContent, fs: parseFloat(getComputedStyle(c).fontSize), ov: c.scrollHeight > c.clientHeight + 1 || c.scrollWidth > c.clientWidth + 1, bov: el.scrollWidth > el.clientWidth + 1 }) } const u = document.getElementById('undo'); if (u && u.scrollWidth > u.clientWidth + 1) res.push({ tag, id: 'undo', t: u.textContent, fs: 99, ov: true, bov: false }) };
      const P = v.P; P.coins = 500; v.hud(); meas('rich'); v.S.rot = 0; v.hud(); meas('rich0');
      P.coins = 0; v.hud(); meas('ad'); const cr = Monet.canReward; Monet.canReward = () => false; v.hud(); meas('noad'); Monet.canReward = cr; v.hud();
      return res });
    let min = 99;
    for (const x of r) { min = Math.min(min, x.fs); if (x.ov || x.bov || x.fs < 9) lines.push(`${W} ${code} ${x.tag} ${x.id} «${x.t}» ${x.fs}px${x.ov ? ' ОБРЕЗАНО' : ''}${x.bov ? ' КНОПКА' : ''}`) }
    if (W === 360) worst.push([min, code]);
    if (W === 320 && ['ru', 'de', 'ta', 'fi', 'te', 'uk'].includes(code) || (W === 360 && code === 'ru')) { const row = await p.$('.acts'); if (row) await row.screenshot({ path: path.join(out, `${code}-${W}.png`) }) }
    await ctx.close();
  }
  worst.sort((a, b) => a[0] - b[0]);
  const txt = `Проблемы (обрезано / кнопка не вмещает / шрифт меньше 9px): ${lines.length}\n${lines.join('\n')}\n\nСамый мелкий шрифт подписи при 360px:\n${worst.slice(0, 12).map(w => w[1] + ' ' + w[0] + 'px').join('\n')}\n`;
  fs.writeFileSync(path.join(out, 'caps.txt'), txt); console.log(txt);
  await b.close();
})().catch(e => { console.error(e); process.exit(1) });
