// Общая обвязка тестов: игра в jsdom с подменным сервером. Нужен jsdom (npm i jsdom).
const fs = require('fs'), path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');
const ROOT = path.join(__dirname, '..');
// opts: lang, store (что лежит в localStorage), query, server(name, args) → ответ rpc или throw {status}
function game(opts = {}) {
  let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const inline = f => '<script>' + fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/<\/script>/g, '<\\/script>') + '</script>';
  html = html.replace('<script src="i18n.js"></script>', () => inline('i18n.js') + (opts.lang && opts.lang !== 'ru' ? inline('lang/' + opts.lang + '.js') : '')).replace('<script src="monet.js"></script>', () => inline('monet.js')).replace(/<link rel="stylesheet"[^>]*>/, '');
  const errors = [], calls = [], vc = new VirtualConsole(); vc.on('jsdomError', e => { if (!/navigation|getContext/i.test(e.message)) errors.push(e.message + '\n' + (e.detail && e.detail.stack || '')) }); vc.on('error', e => errors.push(String(e)));
  const dom = new JSDOM(html, {
    url: 'https://localhost/' + (opts.query || '') + '#selftest', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      w.localStorage.setItem('kubiki.lang', opts.lang || 'ru');
      for (const [k, v] of Object.entries(opts.store || { meta: { how: 1 } })) w.localStorage.setItem('kubiki.' + k, typeof v === 'string' ? v : JSON.stringify(v));
      w.document.write = () => {}; // словарь уже вставлен
      w.matchMedia = () => ({ matches: false, addListener() {}, addEventListener() {} });
      w.Element.prototype.animate = () => ({});
      if (opts.capacitor) w.Capacitor = opts.capacitor;
      if (opts.now) { const D = w.Date; const shift = () => opts.now() - D.now0(); D.now0 = D.now.bind(D);
        w.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(D.now0() + shift()) } static now() { return D.now0() + shift() } } }
      w.fetch = async (u, o) => {
        const name = u.split('/').pop(), body = o.body ? JSON.parse(o.body) : {}; const ok = j => ({ ok: true, status: 200, text: async () => JSON.stringify(j) });
        if (/auth\/v1/.test(u)) return ok({ access_token: 'a', refresh_token: 'r', expires_in: 3600 });
        calls.push([name, body]);
        try { const r = opts.server ? await opts.server(name, body) : undefined; return ok(r !== undefined ? r : name === 'me' ? { nick: 'Игрок 1234', code: 'abcdef12', best: 0 } : null) }
        catch (e) { if (!e.status) throw new w.TypeError('network'); return { ok: false, status: e.status, text: async () => JSON.stringify({ message: e.message, code: e.code }) } }
      };
    }
  });
  const w = dom.window; return { w, d: w.document, k: w.__k, errors, calls, $: id => w.document.getElementById(id), close: () => w.close() };
}
// Жадный бот: пробует все ходы (и повороты, если иначе некуда), ходит через те же функции, что и палец
function botMove(k, rnd = Math.random) {
  const S = k.S, ps = [0, 1, 2, 3].map(i => i === 3 ? S.hold : S.tray[i]);
  let bestV = -1e9, best = null;
  for (let i = 0; i < 4; i++) { const p = ps[i]; if (!p) continue;
    const sh = k.shp(p);
    for (let r = 0; r <= 8 - sh.h; r++) for (let c = 0; c <= 8 - sh.w; c++) if (k.fits(S.board, sh, r, c)) {
      const b = S.board.slice(); sh.cells.forEach(([y, x]) => b[(r + y) * 8 + c + x] = 1);
      let n = 0; const clear = new Set();
      for (let q = 0; q < 8; q++) { let fr = 1, fc = 1; for (let z = 0; z < 8; z++) { if (!b[q * 8 + z]) fr = 0; if (!b[z * 8 + q]) fc = 0 } if (fr) { n++; for (let z = 0; z < 8; z++) clear.add(q * 8 + z) } if (fc) { n++; for (let z = 0; z < 8; z++) clear.add(z * 8 + q) } }
      clear.forEach(q => b[q] = 0);
      let holes = 0, filled = 0, edges = 0; for (let q = 0; q < 64; q++) { if (b[q]) { filled++; continue } const y = q >> 3, x = q & 7; const cnt = (y && b[q - 8] ? 1 : 0) + (y < 7 && b[q + 8] ? 1 : 0) + (x && b[q - 1] ? 1 : 0) + (x < 7 && b[q + 1] ? 1 : 0); edges += cnt; if (cnt >= 3) holes++ }
      const v = n * 30 - filled * 1.2 - holes * 6 - edges * 1.1 + rnd() * .5; if (v > bestV) { bestV = v; best = [i, r, c] } } }
  if (best && !(rnd() < .03 && S.tray.some(Boolean))) { k.place(...best); return true }
  const t = [0, 1, 2].filter(i => S.tray[i]);
  for (const i of [0, 1, 2, 3]) { const p = i === 3 ? S.hold : S.tray[i]; if (p && k.fitsRot(S.board, p, S.rot)) { k.rotate(i); return true } }
  if (!S.hold && t.length || rnd() < .5 && t.length) { k.stash(t[Math.floor(rnd() * t.length)]); return true }
  if (best) { k.place(...best); return true }
  return false;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
module.exports = { game, botMove, sleep, ROOT };
