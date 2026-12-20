// Проверка словарей: все строки переведены, {подстановки} те же, формы множественного числа на месте,
// ни одной русской строки в словарях языков не на кириллице, тексты магазина в пределах лимитов Google Play.
// Запуск: node tests/check-i18n.js [коды языков…]
const fs = require('fs'), path = require('path'), vm = require('vm');
const dir = path.join(__dirname, '..');
global.window = { localStorage: { getItem: () => 'ru' }, navigator: {}, location: {} };
vm.runInThisContext(fs.readFileSync(path.join(dir, 'i18n.js'), 'utf8'));
const LANGS = Object.keys(window.I18N.LANGS).filter(l => l !== 'ru');
const keys = require(path.join(dir, 'lang', '_keys.json'));
const CYRL = new Set(['uk', 'bg', 'sr', 'kk', 'ky']);
const ph = s => (s.match(/\{\w+\}/g) || []).sort().join(',');
const store = path.join(dir, '..', 'vyhod-app', 'store', 'listing');
let bad = 0; const err = (l, m) => { bad++; console.log(l + ': ' + m) };
for (const l of (process.argv.length > 2 ? process.argv.slice(2) : LANGS)) {
  const f = path.join(dir, 'lang', l + '.js');
  if (!fs.existsSync(f)) { err(l, 'нет файла словаря'); continue }
  let d = null; try { vm.runInNewContext(fs.readFileSync(f, 'utf8'), { I18N: { add: x => d = x } }) } catch (e) { err(l, 'не читается: ' + e.message); continue }
  if (!d) { err(l, 'нет I18N.add'); continue }
  for (const k of keys) {
    const v = d[k];
    if (typeof v !== 'string' || !v.trim()) { err(l, 'нет перевода: ' + k); continue }
    if (ph(v) !== ph(k)) err(l, 'подстановки не совпадают: ' + k + ' → ' + v);
    if (!CYRL.has(l) && /[А-Яа-яЁё]/.test(v)) err(l, 'кириллица: ' + v);
  }
  for (const k of Object.keys(d)) if (k !== '_p' && !keys.includes(k)) err(l, 'лишний ключ: ' + k);
  const cats = new Intl.PluralRules(l).resolvedOptions().pluralCategories;
  for (const w of ['move', 'day']) { const p = d._p && d._p[w];
    if (!p || !p.other) { err(l, '_p.' + w + '.other нет'); continue }
    for (const c of cats) if (!p[c]) err(l, '_p.' + w + '.' + c + ' нет') }
  const sf = path.join(store, l + '.json');
  if (fs.existsSync(sf)) { const s = JSON.parse(fs.readFileSync(sf, 'utf8'));
    if (!s.title || [...s.title].length > 30) err(l, 'магазин: название пустое или длиннее 30');
    if (!s.short || [...s.short].length > 80) err(l, 'магазин: короткое описание пустое или длиннее 80');
    if (!s.full || [...s.full].length > 4000) err(l, 'магазин: полное описание пустое или длиннее 4000');
  } else err(l, 'нет текстов магазина ' + l + '.json');
}
console.log(bad ? bad + ' ошибок' : 'словари в порядке');
process.exit(bad ? 1 : 0);
