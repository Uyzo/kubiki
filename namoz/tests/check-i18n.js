// Проверка переводов: все строки на месте, {подстановки} те же, 12 месяцев хиджры, длина подписей в меню, лимиты Google Play.
// Запуск: node namoz/tests/check-i18n.js [коды языков…]
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), dir = path.join(__dirname, '..');
global.window = { localStorage: { getItem: () => 'ru' }, navigator: {}, location: {} }; vm.runInThisContext(fs.readFileSync(path.join(dir, 'i18n.js'), 'utf8'));
const LANGS = Object.keys(window.I18N.LANGS).filter(l => l !== 'ru'), keys = require(path.join(dir, 'lang', '_keys.json'));
const CYRL = new Set(['uk', 'bg', 'sr', 'kk', 'ky', 'tg', 'tt']), ph = s => (s.match(/\{\w+\}/g) || []).sort().join(','), store = path.join(dir, '..', 'namoz-app', 'store', 'listing');
let bad = 0; const err = (l, m) => { bad++; console.log(l + ': ' + m) };
for (const l of (process.argv.length > 2 ? process.argv.slice(2) : LANGS.concat('ru'))) {
  if (l !== 'ru') {
    const f = path.join(dir, 'lang', l + '.js'); if (!fs.existsSync(f)) { err(l, 'нет словаря'); continue }
    let d = null; try { vm.runInNewContext(fs.readFileSync(f, 'utf8'), { I18N: { add: x => d = x } }) } catch (e) { err(l, 'не читается: ' + e.message); continue }
    if (!d) { err(l, 'нет I18N.add'); continue }
    for (const k of keys) { const v = d[k]; if (typeof v !== 'string' || !v.trim()) { err(l, 'нет перевода: ' + k); continue }
      if (ph(v) !== ph(k)) err(l, 'подстановки: ' + k + ' → ' + v); if (!CYRL.has(l) && /[А-Яа-яЁё]/.test(v)) err(l, 'кириллица: ' + v) }
    for (const k of Object.keys(d)) if (!['_h', '_m', '_w', '_ws', '_d'].includes(k) && !keys.includes(k)) err(l, 'лишний ключ: ' + k);
    if (!Array.isArray(d._h) || d._h.length !== 12 || d._h.some(x => !x || (!CYRL.has(l) && /[А-Яа-я]/.test(x)))) err(l, '_h: нужно 12 месяцев хиджры');
    for (const [k, n] of [['_m', 12], ['_w', 7], ['_ws', 7]]) if (d[k] && (d[k].length !== n || d[k].some(x => !x))) err(l, k + ': нужно ' + n);
    if (d._m && !(d._w && d._ws && /\{d\}.*\{m\}/.test(d._d || ''))) err(l, 'к _m нужны _w, _ws и _d');
    const names = ['Фаджр', 'Восход', 'Зухр', 'Аср', 'Магриб', 'Иша'].map(k => d[k]); if (new Set(names).size !== 6) err(l, 'названия намазов повторяются: ' + names.join(', '));
    for (const k of ['Сегодня', 'Месяц', 'Кибла', 'Зикр', 'Настройки']) if ([...(d[k] || '')].length > 14) err(l, 'подпись в меню длиннее 14: ' + d[k]);
  }
  const sf = path.join(store, l + '.json'); if (!fs.existsSync(sf)) { err(l, 'нет текстов магазина'); continue }
  let s; try { s = JSON.parse(fs.readFileSync(sf, 'utf8')) } catch (e) { err(l, 'магазин не читается: ' + e.message); continue }
  for (const [k, n] of [['title', 30], ['short', 80], ['full', 4000]]) { const c = [...(s[k] || '')].length; if (!c || c > n) err(l, 'магазин, ' + k + ': ' + c + ' знаков, можно до ' + n) }
}
console.log(bad ? bad + ' ошибок' : 'переводы в порядке'); process.exit(bad ? 1 : 0);
