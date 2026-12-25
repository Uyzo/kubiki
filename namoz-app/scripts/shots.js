// Скриншоты для Google Play на всех языках и проверка вёрстки: node namoz-app/scripts/shots.js [коды…]
// Нужны Playwright с Chromium и сервер в корне репозитория на http://localhost:8000. Результат: namoz-app/shots/<код>/1-5.jpg (1080×1920) и shots/layout.txt.
'use strict';
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..', '..'), OUT = path.join(__dirname, '..', 'shots'), BASE = 'http://localhost:8000/namoz/index.html';
global.window = { localStorage: { getItem: () => 'ru' }, navigator: {}, location: {} }; vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'namoz', 'i18n.js'), 'utf8'));
const LANGS = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(window.I18N.LANGS), RTL = { ar: 1, fa: 1, ur: 1, ps: 1 };
const dict = c => { let d = {}; if (c !== 'ru') vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'namoz', 'lang', c + '.js'), 'utf8'), { I18N: { add: x => d = x } }); return { T: k => d[k] || k, ram: d._h ? d._h[8] : 'рамадан' } };
// Город на снимке — самый большой в стране, где говорят на этом языке
const CC = { uz: 'UZ', ru: 'RU', en: 'GB', ar: 'SA', tr: 'TR', id: 'ID', ms: 'MY', ur: 'PK', bn: 'BD', fa: 'IR', hi: 'IN', ta: 'IN', te: 'IN', ml: 'IN', mr: 'IN', kk: 'KZ', ky: 'KG', tg: 'TJ', tk: 'TM', az: 'AZ', tt: 'RU', ps: 'AF', ku: 'TR', ha: 'NG', so: 'SO', sw: 'TZ', am: 'ET', sq: 'AL', bs: 'BA', fr: 'FR', de: 'DE', es: 'ES', pt: 'BR', it: 'IT', nl: 'NL', sv: 'SE', nb: 'NO', da: 'DK', fi: 'FI', pl: 'PL', uk: 'UA', bg: 'BG', sr: 'RS', ro: 'RO', el: 'GR', ka: 'GE', th: 'TH', fil: 'PH', vi: 'VN', 'zh-CN': 'CN', ja: 'JP', ko: 'KR' };
const sleep = ms => new Promise(r => setTimeout(r, ms)), L = [];

async function raw(browser, code) {
  const ctx = await browser.newContext({ viewport: { width: 360, height: 700 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: code });
  await ctx.addInitScript(l => localStorage.setItem('namoz.lang', l), code);
  const p = await ctx.newPage(); p.on('pageerror', e => L.push(code + ': ошибка на странице: ' + e.message));
  const open = async (now, dark) => { await p.goto(BASE + '?now=' + now); await p.waitForFunction(() => window.__n); await p.evaluate(async ([cc, dark]) => { __n.S.theme = dark ? 'dark' : 'light'; const L = await __n.cities(); __n.choose(L.find(c => c.cc === cc)) }, [CC[code], dark]); await sleep(300) };
  // момент дня: за полтора часа до Асра и за 40 минут до ифтара
  const at = async (d, n, min) => { await open(d + 'T09:00Z', false); return p.evaluate(([d, n, min]) => new Date(__n.day(d.split('-').map(Number))[n] - min * 6e4).toISOString().slice(0, 16) + 'Z', [d, n, min]) };
  const fit = async where => { for (const s of await p.evaluate(() => { const o = [], W = document.documentElement.clientWidth;
    document.querySelectorAll('nav span').forEach(e => { if (e.scrollWidth > e.clientWidth + 1) o.push('подпись меню обрезана: ' + e.textContent) });
    document.querySelectorAll('.tab:not([hidden]) *').forEach(e => { const r = e.getBoundingClientRect(); if (r.width && (r.right > W + 1 || r.left < -1) && !e.closest('svg')) o.push('выходит за край: ' + e.tagName + ' ' + (e.textContent || '').trim().slice(0, 40)) });
    return [...new Set(o)].slice(0, 4) })) L.push(code + ', ' + where + ': ' + s) };
  const out = {}, snap = async (k, where) => { await sleep(200); await fit(where); out[k] = await p.screenshot() };
  const t1 = await at('2027-01-15', 'asr', 95), t2 = await at('2027-02-19', 'maghrib', 40);
  await open(t1, false); await snap('today', 'сегодня');
  await p.evaluate(() => __n.go('month')); await snap('month', 'месяц');
  await p.evaluate(() => __n.go('more')); await snap('more', 'настройки');
  await p.evaluate(() => { __n.go('zikr'); __n.S.z.n = 21; __n.S.z.t = 54; __n.go('zikr') }); await snap('zikr', 'зикр');
  await open(t2, false); await snap('ramadan', 'Рамадан');
  await open(t1, true); await p.evaluate(() => { __n.go('qibla'); const d = __n.C.qibla(__n.S.place.lat, __n.S.place.lon).deg; window.dispatchEvent(new DeviceOrientationEvent('deviceorientationabsolute', { absolute: true, alpha: 360 - d, beta: 0, gamma: 0 })) }); await sleep(300); await snap('qibla', 'кибла');
  await ctx.close(); return out;
}
async function frame(page, code, img, cap, bg) {
  await page.setContent(`<!doctype html><html lang="${code}" dir="${RTL[code] ? 'rtl' : 'ltr'}"><meta charset="utf-8"><style>
  html,body{margin:0;width:1080px;height:1920px;background:linear-gradient(${bg});font-family:Inter,Roboto,'Noto Sans','Noto Sans CJK SC','Noto Sans Arabic','Noto Sans Devanagari','Noto Sans Bengali','Noto Sans Thai',sans-serif;color:#fff;overflow:hidden}
  div{height:300px;display:grid;place-items:center;padding:20px 70px 0;box-sizing:border-box}h1{margin:0;font-size:84px;line-height:1.15;text-align:center;font-weight:700;text-wrap:balance}
  img{position:absolute;left:50%;top:310px;transform:translateX(-50%);width:860px;border-radius:60px;border:14px solid #0a1018;box-shadow:0 30px 80px rgba(0,0,0,.45)}
  </style><div><h1>${cap}</h1></div><img src="data:image/png;base64,${img.toString('base64')}"></html>`);
  await page.evaluate(() => { const h = document.querySelector('h1'); let s = 84; while ((h.scrollWidth > 940 || h.offsetHeight > 250) && s > 44) h.style.fontSize = (s -= 4) + 'px' }); await page.waitForLoadState('load');
  return page.screenshot({ type: 'jpeg', quality: 90 });
}
(async () => {
  fs.mkdirSync(OUT, { recursive: true }); const browser = await chromium.launch(), q = LANGS.slice();
  await Promise.all([0, 1, 2, 3].map(async () => {
    const fp = await (await browser.newContext({ viewport: { width: 1080, height: 1920 } })).newPage();
    for (let code; (code = q.shift());) {
      const { T, ram } = dict(code), r = await raw(browser, code), dir = path.join(OUT, code); fs.mkdirSync(dir, { recursive: true });
      const up = s => s.charAt(0).toLocaleUpperCase(code) + s.slice(1);
      const F = [[r.today, T('Время намаза'), '#0f5c54,#073438'], [r.ramadan, up(ram), '#2c2d62,#b25c60'], [r.qibla, T('Кибла'), '#0b1430,#22305c'], [r.month, T('Месяц'), '#0f5c54,#073438'], [r.zikr, T('Зикр'), '#175488,#0b2c4a']];
      for (let i = 0; i < F.length; i++) fs.writeFileSync(path.join(dir, (i + 1) + '.jpg'), await frame(fp, code, ...F[i])); console.log(code, 'ok');
    } }));
  await browser.close(); fs.writeFileSync(path.join(OUT, 'layout.txt'), (L.join('\n') || 'вёрстка в порядке') + '\n'); console.log(L.join('\n') || 'вёрстка в порядке');
})().catch(e => { console.error(e); process.exit(1) });
