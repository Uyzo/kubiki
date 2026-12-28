// Скриншоты для Google Play на всех языках: node scripts/shots.js [коды…]
// Нужен Playwright с Chromium и сервер, раздающий корень репозитория на http://localhost:8000 (python3 -m http.server).
// Сервер Supabase не трогаем: fb.js подменяется заглушкой. Результат: shots/<код>/1-4.png, 1080×1920.
'use strict';
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..');
const BASE = process.env.SHOTS_URL || 'http://localhost:8000/vyhod/index.html';
const { bestPath } = require(path.join(ROOT, 'vyhod', 'tests', 'check-levels.js'));
global.window = { localStorage: { getItem: () => 'ru' }, navigator: {}, location: {} };
vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'vyhod', 'i18n.js'), 'utf8'));
const LANGS = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(window.I18N.LANGS);
const RTL = { ar: 1, he: 1, fa: 1, ur: 1 };
const dict = code => { if (code === 'ru') return k => k; let d; vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'vyhod', 'lang', code + '.js'), 'utf8'), { I18N: { add: x => d = x } }); return k => d[k] || k };
const STUB = `window.KubikiSB={rpc(n){return Promise.resolve(n==='me'?{nick:'Player'}:null)}};window.KubikiFB={open(){}};`;
const today = new Date(); const dk = today.toISOString().slice(0, 10);
const stars = {}; for (let i = 1; i <= 23; i++) stars[i] = i % 4 ? 3 : 2;
const SAVE = { welcome: 1, named: 1, coins: 340, stars, best: {}, streak: { n: 5, last: dk }, skin: 'candy', skins: ['candy', 'neon'], got: {}, tips: { lang: 1, shop: 1, hint: 1, limit: 1, noads: 1 } };
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function raw(browser, code) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: code });
  await ctx.route('**/fb.js', r => r.fulfill({ contentType: 'application/javascript', body: STUB }));
  await ctx.addInitScript(([s, l]) => { if (!localStorage.getItem('vyhod.shot')) { localStorage.setItem('vyhod.v1', s); localStorage.setItem('vyhod.lang', l); localStorage.setItem('vyhod.shot', '1') } sessionStorage.setItem('vyhod.intro', '1') }, [JSON.stringify(SAVE), code]);
  const p = await ctx.newPage(); await p.goto(BASE); await p.waitForFunction(() => window.__v); await sleep(800);
  const out = {};
  out.map = await p.screenshot();
  // уровень 24 в середине решения: два хода сделаны, один блок уже вышел
  await p.evaluate(() => __v.startLevel({ kind: 'lvl', n: 24 })); await sleep(500);
  const st = await p.evaluate(() => { const L = __v.lvl(); return Object.assign({}, L, { blocks: L.blocks.map((b, i) => Object.assign({}, b, { y: __v.S.pos[i][0], x: __v.S.pos[i][1] })) }) });
  const path_ = bestPath(st, 200000);
  let k = 0; for (; k < path_.length; k++) { const mv = path_[k]; await p.evaluate(mv => { __v.S.pos[mv.i] = mv.t; __v.S.moves++; if (mv.exit) __v.leave(mv.i); else __v.render() }, mv); if (mv.exit && k >= 2) break }
  await sleep(700); out.play = await p.screenshot();
  for (k++; k < path_.length; k++) { const mv = path_[k]; await p.evaluate(mv => { __v.S.pos[mv.i] = mv.t; __v.S.moves++; if (mv.exit) __v.leave(mv.i); else __v.render() }, mv) }
  await sleep(1800); out.win = await p.screenshot();
  await p.evaluate(() => { document.getElementById('wMap').click() }); await sleep(300);
  await p.evaluate(() => document.getElementById('shopB').click()); await sleep(400); out.shop = await p.screenshot();
  await ctx.close(); return out;
}

async function frame(page, code, T, img, caption, sub) {
  const html = `<!doctype html><html lang="${code}" dir="${RTL[code] ? 'rtl' : 'ltr'}"><meta charset="utf-8"><style>
  html,body{margin:0;width:1080px;height:1920px;background:radial-gradient(circle at 50% 30%,#4a3c32,#1c1814);font-family:Rubik,'Noto Sans','Noto Sans CJK SC','Noto Sans Arabic','Noto Sans Devanagari','Noto Sans Thai',sans-serif;color:#fff5e8;overflow:hidden}
  h1{margin:110px 70px 0;font-size:84px;line-height:1.12;text-align:center;font-weight:800}
  p{margin:26px 90px 0;font-size:46px;text-align:center;color:#ffc23d;font-weight:700}
  img{position:absolute;left:50%;bottom:-40px;transform:translateX(-50%);width:820px;border-radius:56px;border:14px solid #0d0b09;box-shadow:0 30px 80px rgba(0,0,0,.6)}
  </style><h1>${caption}</h1>${sub ? '<p>' + sub + '</p>' : ''}<img src="data:image/png;base64,${img.toString('base64')}"></html>`;
  await page.setContent(html); await page.waitForLoadState('networkidle'); return page.screenshot();
}

(async () => {
  const browser = await chromium.launch();
  const fp = await (await browser.newContext({ viewport: { width: 1080, height: 1920 } })).newPage();
  for (const code of LANGS) {
    const T = dict(code), r = await raw(browser, code), dir = path.join(__dirname, '..', 'shots', code);
    fs.mkdirSync(dir, { recursive: true });
    const name = 'Cubes: Exit';
    const shots = [
      [r.play, T('Выведи каждый блок в его ворота'), name],
      [r.win, T('Идеально!') + ' ★★★', ''],
      [r.map, T('Уровень дня') + ' · ' + T('⚔ Вызов').replace('⚔', '').trim(), '🔥 ' + T('Серия дней')],
      [r.shop, T('🎨 Цвета блоков'), T('Подсказка') + ' 💡'],
    ];
    for (let i = 0; i < shots.length; i++) fs.writeFileSync(path.join(dir, (i + 1) + '.png'), await frame(fp, code, T, ...shots[i]));
    console.log(code, 'ok');
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1) });
