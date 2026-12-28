// Каждая строка экрана есть во всех словарях, метки {n} на месте
'use strict';
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..'), K = new Set(), dict = {}; let bad = 0;
const add = (s, re) => { for (const m of s.matchAll(re)) K.add(m[1]) };
for (const f of ['app.js', 'game.js']) { const s = fs.readFileSync(path.join(D, f), 'utf8'); add(s, /\bT\('((?:[^'\\]|\\.)*)'/g); for (const m of s.matchAll(/T\(\{([^}]*)\}/g)) add(m[1], /: '([^']*)'/g); for (const m of s.matchAll(/const (?:LN|NM)[\s\S]*?\};/g)) for (const q of m[0].matchAll(/: '([^']*)'/g)) K.add(q[1]) }
const M = require('../meta.js'); M.TABLES.forEach(t => K.add(t.name)); ['Sun', 'Berry', 'Mint', 'Night', 'Freeze', 'Reverse', 'Heat ×2'].forEach(x => K.add(x)); const W = globalThis.window = {}; W.window = W; require('../art.js'); (W.ART.NAME || []).forEach(x => K.add(x));
globalThis.I18N = { add: (c, d) => dict[c] = d };
for (const f of fs.readdirSync(path.join(D, 'lang'))) { require('../lang/' + f); const c = f.slice(0, -3), d = dict[c]; for (const k of K) { if (d[k] == null) { bad++; console.log(c, 'нет:', k) } else if ((k.match(/\{\w+\}/g) || []).sort().join() !== (d[k].match(/\{\w+\}/g) || []).sort().join()) { bad++; console.log(c, 'метки:', k) } } for (const k in d) if (!K.has(k)) { bad++; console.log(c, 'лишняя:', k) } }
console.log(bad ? 'ОШИБОК ' + bad : 'словари в порядке: ' + K.size + ' строк, языков ' + (Object.keys(dict).length + 1)); process.exit(bad ? 1 : 0);
