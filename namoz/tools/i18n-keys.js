// Собирает русские строки приложения, которые надо переводить, в lang/_keys.json. Запуск: node namoz/tools/i18n-keys.js
'use strict';
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), CYR = /[А-Яа-яЁё]/, keys = new Set();
const app = fs.readFileSync(path.join(root, 'app.js'), 'utf8'), html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const re = /(?<![\w$.])(T|warn)\(/g; let m;
while ((m = re.exec(app))) { let i = re.lastIndex, d = 1, q = null; // текст внутри T( … ) с учётом скобок и строк
  for (; i < app.length && d; i++) { const c = app[i]; if (q) { if (c === '\\') i++; else if (c === q) q = null } else if ("'\"`".includes(c)) q = c; else if (c === '(') d++; else if (c === ')') d-- }
  for (const l of app.slice(re.lastIndex, i - 1).matchAll(/'((?:[^'\\\n]|\\.)*)'/g)) if (CYR.test(l[1])) keys.add(l[1]) }
for (const l of app.match(/const Z = \[(.*)\];/)[1].matchAll(/'([^']*)'/g)) if (CYR.test(l[1])) keys.add(l[1]);
for (const x of html.matchAll(/<\w+[^>]*\sdata-t(?=[\s>])[^>]*>([^<]*)</g)) if (CYR.test(x[1])) keys.add(x[1].trim());
for (const [mark, a] of [['data-t-aria', 'aria-label'], ['data-t-ph', 'placeholder']]) for (const x of html.matchAll(new RegExp('<[^>]*\\s' + mark + '[\\s>][^>]*>', 'g'))) { const v = x[0].match(new RegExp('\\s' + a + '="([^"]*)"')); if (v && CYR.test(v[1])) keys.add(v[1]) }
keys.add('Время намаза');
const list = [...keys].sort((a, b) => a.localeCompare(b, 'ru'));
fs.writeFileSync(path.join(root, 'lang', '_keys.json'), JSON.stringify(list, null, 1) + '\n'); console.log(list.length + ' строк');
