// Проверка переводов Pie or Lie: node pie/tests/check-i18n.js [--keys]. Ключи собираются из кода: T('…') и строки из списков.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), D = path.join(__dirname, '..');
const M = require('../meta.js'), src = ['game.js', 'app.js'].map(f => fs.readFileSync(path.join(D, f), 'utf8')).join('\n'), keys = new Set();
for (const m of src.matchAll(/\bT\('((?:[^'\\]|\\.)*)'/g)) keys.add(m[1].replace(/\\'/g, "'"));
M.LEAGUES.concat(['Cherry', 'Lemon', 'Blueberry', 'Golden: fits any order', 'Reverse', 'Peek', 'New order', 'Easy bots', 'Clever bots', 'Sharp bots', 'Throws', 'Characters', 'Coins']).forEach(k => keys.add(k));
for (const m of src.matchAll(/T\([^']*\? '([^']+)' : '([^']+)'/g)) { keys.add(m[1]); keys.add(m[2]) }
if (process.argv.includes('--keys')) { console.log(JSON.stringify([...keys], null, 0)); process.exit() }
const vars = s => (s.match(/\{\w+\}/g) || []).sort().join(); let bad = 0, n = 0; const err = (l, t) => { bad++; if (bad < 60) console.log(l + ': ' + t) };
for (const f of fs.readdirSync(path.join(D, 'lang')).sort()) {
  const l = f.slice(0, -3); let d = null, code = null; vm.runInNewContext(fs.readFileSync(path.join(D, 'lang', f), 'utf8'), { I18N: { add: (c, x) => { code = c; d = x } } }); n++;
  if (code !== l) err(l, 'код ' + code);
  for (const k of keys) if (!d[k]) err(l, 'нет: ' + k); else if (vars(k) !== vars(d[k])) err(l, 'подстановки: ' + k + ' → ' + d[k]); else if (k.length < 26 && d[k].length > Math.max(24, k.length * 2.4)) err(l, 'длинно: ' + k + ' → ' + d[k]);
  for (const k in d) if (!keys.has(k)) err(l, 'лишнее: ' + k);
}
const ready = JSON.parse(/READY\*\/(\[.*?\])/.exec(fs.readFileSync(path.join(D, 'i18n.js'), 'utf8'))[1].replace(/'/g, '"')).sort().join(), have = fs.readdirSync(path.join(D, 'lang')).map(f => f.slice(0, -3)).sort().join();
if (ready !== have) err('i18n.js', 'READY не совпадает со словарями');
console.log('ключей', keys.size, 'словарей', n, bad ? 'ошибок ' + bad : 'всё в порядке'); process.exit(bad ? 1 : 0);
