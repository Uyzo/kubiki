// Проверка пальцем: настоящий Chromium, касания, несколько размеров экрана. Сервер подменён.
// Запуск: NODE_PATH=…/node_modules node tests/e2e.js [папка для снимков]; корень репозитория раздаётся на :8000
const { chromium } = require('playwright'); const fs = require('fs'), path = require('path');
const URL_ = 'http://localhost:8000/index.html', OUT = process.argv[2] || 'e2e-out'; fs.mkdirSync(OUT, { recursive: true });
let bad = 0; const ok = (c, m) => { console.log((c ? '  ✓ ' : '  ✗ ') + m); if (!c) bad++ }; const sleep = ms => new Promise(r => setTimeout(r, ms));
async function page(b, { w = 360, h = 640, lang = 'ru', store = {}, query = '', scheme = 'light' } = {}) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, colorScheme: scheme, locale: lang });
  await ctx.route('**/abdocsqqsrqruxtyvany.supabase.co/**', r => { const u = r.request().url(), j = x => r.fulfill({ contentType: 'application/json', headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' }, body: JSON.stringify(x) });
    if (r.request().method() === 'OPTIONS') return j(null); if (/signup/.test(u)) return j({ access_token: 'a', refresh_token: 'r', expires_in: 3600 }); if (/rpc\/me$/.test(u)) return j({ nick: 'Игрок 4821', code: 'abcdef12', best: 0 });
    if (/new_game/.test(u)) return j({ id: 7, seed: 12345 }); if (/leaderboard/.test(u)) return j([{ pos: 1, nick: 'Malika', score: 4210, me: false }, { pos: 2, nick: 'Игрок 4821', score: 3180, me: true }, { pos: 3, nick: 'Leo', score: 2950, me: false }, { pos: 4, nick: 'Игрок 1177', score: 2210, me: false }]); return j(null) });
  await ctx.addInitScript(([l, s]) => { if (localStorage.getItem('t')) return; localStorage.setItem('t', 1); localStorage.setItem('kubiki.lang', l); localStorage.setItem('kubiki.meta', JSON.stringify(Object.assign({ how: 1 }, s.meta))); for (const k in s) if (k !== 'meta') localStorage.setItem('kubiki.' + k, JSON.stringify(s[k])) }, [lang, store]);
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message)); await p.goto(URL_ + query + '#selftest'); await p.waitForFunction(() => window.__k); await sleep(500);
  const cdp = await ctx.newCDPSession(p); const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' || type === 'touchCancel' ? [] : [{ x, y }] });
  p.drag = async (a, z, { cancel, steps = 12, hold } = {}) => { await touch('touchStart', a.x, a.y); for (let i = 1; i <= steps; i++) { await touch('touchMove', a.x + (z.x - a.x) * i / steps, a.y + (z.y - a.y) * i / steps); await sleep(12) } if (hold) await hold(); await sleep(40); await touch(cancel ? 'touchCancel' : 'touchEnd'); await sleep(60) };
  p.tap = async a => { await touch('touchStart', a.x, a.y); await sleep(30); await touch('touchEnd'); await sleep(80) };
  p.slot = i => p.evaluate(i => { const r = document.querySelector(`#tray [data-i="${i}"]`).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, h: r.height, t: r.top } }, i);
  p.put = (t, b, rot = 3) => p.evaluate(([t, b, rot]) => { const S = __k.S; S.tray = t.map(s => s === null ? null : { s, k: s % 6, r: 0 }); S.hold = null; S.rot = rot; S.board = b || Array(64).fill(0); S.score = 100; S.dead = 0; S.over = false; __k.render() }, [t, b, rot]);
  p.cellPt = (i, r, c) => p.evaluate(([i, r, c]) => { const g = __k.geom(), sh = __k.shp(i === 3 ? __k.S.hold : __k.S.tray[i]); return { x: g.x + c * g.pitch + (sh.w * g.pitch - 4) / 2, y: g.y + r * g.pitch + sh.h * g.pitch - 4 + 70 } }, [i, r, c]);
  return p }
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[360, 640], [320, 568], [412, 915], [800, 1280]]) { console.log(w + '×' + h);
    const p = await page(b, { w, h });
    // каждая фигура во все четыре угла пальцем
    let miss = 0, n = 0; for (const s of [0, 7, 8, 10, 9, 31]) for (const [r, c] of [[0, 0], [0, 7], [7, 0], [7, 7], [3, 3]]) for (const i of [0, 2]) { await p.put([s, s, s]);
      const sh = await p.evaluate(s => ({ h: __k.SHAPES[s].h, w: __k.SHAPES[s].w }), s), R = Math.min(r, 8 - sh.h), C = Math.min(c, 8 - sh.w);
      await p.drag(await p.slot(i), await p.cellPt(i, R, C), { steps: 5 }); n++;
      const got = await p.evaluate(([R, C, s, i]) => { const want = new Set(__k.SHAPES[s].cells.map(([y, x]) => (R + y) * 8 + C + x)); return __k.S.tray[i] === null && __k.S.board.every((v, k) => !!v === want.has(k)) || (__k.S.lines > 0 && __k.S.board.every(v => !v)) }, [R, C, s, i]); await p.evaluate(() => { __k.S.lines = 0 }); if (!got) miss++ }
    ok(!miss, `фигуры встают точно под палец: ${n - miss} из ${n}`);
    // в «Запас» — вбок, из любого места ячейки
    let hm = 0; for (const i of [0, 1, 2]) for (const dy of [-.35, 0, .35]) { await p.put([10, 5, 6]); const a = await p.slot(i), z = await p.slot(3); await p.drag({ x: a.x, y: a.y + a.h * dy }, { x: z.x, y: z.y + z.h * dy }, { steps: 6 }); if (!await p.evaluate(i => __k.S.hold && !__k.S.tray[i], i)) hm++ } ok(!hm, `в «Запас» попадает: ${9 - hm} из 9`);
    await p.put([5, 5, 5]); await p.tap(await p.slot(0)); ok(await p.evaluate(() => __k.S.rot === 2 && __k.S.tray[0].r === 1), 'нажатие поворачивает');
    await p.put([10, 5, 5]); await p.tap(await p.slot(0)); ok(await p.evaluate(() => __k.S.rot === 3), 'на квадрат поворот не тратится');
    await p.put([5, 5, 5]); await p.drag(await p.slot(0), await p.cellPt(0, 2, 2), { cancel: true }); ok(await p.evaluate(() => __k.S.tray[0] && __k.S.tray[0].r === 0 && __k.S.rot === 3 && __k.S.board.every(v => !v) && !__k.drag && !document.querySelector('.drag') && document.querySelector('[data-i="0"]').style.visibility === ''), 'жест, прерванный системой, ничего не меняет');
    // тень фигуры не пропадает, пока исчезают линии от прошлого хода
    { const bd = Array(64).fill(0); for (let c = 0; c < 7; c++) bd[c] = 1; await p.put([0, 9, 9], bd); await p.drag(await p.slot(0), await p.cellPt(0, 0, 7), { steps: 4 });
      let sh; await p.drag(await p.slot(1), await p.cellPt(1, 4, 4), { steps: 4, hold: async () => { await sleep(800); sh = await p.evaluate(() => document.querySelectorAll('.gh').length) } }); ok(sh === 4, 'тень фигуры видна и после исчезновения линий'); }
    const lay = await p.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(); const B = r('#board'), n = r('#sync'), m = r('#modes'); return { sq: Math.abs(B.width - B.height) < 1.5, w: B.width, bottom: n.bottom <= innerHeight + 1, top: m.top >= 0, over: [...document.querySelectorAll('.bar button')].some(b => b.getBoundingClientRect().right > innerWidth || b.getBoundingClientRect().left < 0) } });
    ok(lay.sq && lay.bottom && lay.top && !lay.over, 'всё помещается на экран, доска ' + Math.round(lay.w) + ' px');
    await p.screenshot({ path: path.join(OUT, `play-${w}.png`) }); ok(!p.errs.length, 'без ошибок ' + p.errs.join('; ')); await p.context().close() }
  // длинные языки: ничего не вылезает за край
  console.log('языки'); const langs = (fs.readdirSync(path.join(__dirname, '..', 'lang')).filter(f => f.endsWith('.js')).map(f => f.slice(0, -3)));
  let wide = []; for (const lang of langs) { const p = await page(b, { w: 360, h: 640, lang });
    const chk = async tag => { const o = await p.evaluate(() => [...document.querySelectorAll('button,.p,.item,.t,#ovSub,#ovStats,#sync,.shd b')].filter(e => e.offsetParent && (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).textOverflow !== 'ellipsis' || e.getBoundingClientRect().right > innerWidth + 1 || e.getBoundingClientRect().left < -1)).map(e => e.id || e.textContent.slice(0, 30))); if (o.length) wide.push(lang + ' ' + tag + ': ' + o.join(' | ')) };
    await chk('игра'); ok(await p.evaluate(() => document.querySelector('#sync').getBoundingClientRect().bottom <= innerHeight + 1), lang + ' помещается');
    for (const s of ['sets', 'themes', 'how', 'rate']) { await p.evaluate(s => __k.open(s), s); await sleep(60); await chk(s); if (lang === 'ar' || lang === 'de' || lang === 'ta') await p.screenshot({ path: path.join(OUT, `${lang}-${s}.png`) }); await p.evaluate(() => __k.back()) }
    await p.evaluate(() => { __k.S.score = 1234; __k.S.lines = 40; __k.S.maxCombo = 4; __k.S.dead = 1; __k.gameOver() }); await sleep(80); await chk('конец'); if (['ar', 'de', 'ta', 'en'].includes(lang)) await p.screenshot({ path: path.join(OUT, `${lang}-over.png`) });
    if (p.errs.length) { bad++; console.log(lang, p.errs) } await p.context().close() }
  ok(!wide.length, 'строки не вылезают\n    ' + wide.join('\n    '));
  // оформления, тёмная тема, реклама-заглушка
  for (const th of ['candy', 'sea', 'berry', 'wood', 'pastel', 'neon']) { const p = await page(b, { w: 390, h: 800, store: { meta: { allThemes: 1, theme: th, streak: 4, top: 7, last: new Date().toISOString().slice(0, 10) } } }); const bd = Array.from({ length: 64 }, (_, k) => (k * 7 + (k >> 3) * 3) % 5 < 2 && k > 15 ? 1 + k % 6 : 0); await p.put([31, 9, 27], bd); await sleep(300); await p.screenshot({ path: path.join(OUT, `th-${th}.png`) }); await p.context().close() }
  { console.log('реклама-заглушка'); const p = await page(b, { query: '?adtest=1' }); const bd = Array.from({ length: 64 }, (_, k) => (k + (k >> 3)) % 2 ? 1 : 0); await p.put([10, 10, 10], bd, 0); await p.evaluate(() => { __k.S.dead = 1; __k.gameOver() }); await sleep(100); await p.screenshot({ path: path.join(OUT, 'over-revive.png') });
    const r = await p.evaluate(() => { const b = document.getElementById('revive').getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 } }); await p.tap(r); await sleep(2900);
    ok(await p.evaluate(() => __k.S.revived === 1 && __k.canMove(__k.S) && !document.getElementById('over').classList.contains('on') && __k.S.clean.score === 100), 'второй шанс работает, в рейтинг идут очки до него'); await p.context().close() }
  { const p = await page(b, { scheme: 'dark', w: 390, h: 800 }); await p.screenshot({ path: path.join(OUT, 'dark.png') }); await p.context().close() }
  await b.close(); console.log(bad ? bad + ' ошибок' : 'всё хорошо'); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1) });
