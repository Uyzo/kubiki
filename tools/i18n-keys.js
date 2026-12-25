// Собирает все русские строки «Кубиков», которые надо переводить, в lang/_keys.json.
// Источники: вызовы T('…'), элементы с data-t / data-t-aria, названия оформлений и товаров.
// Запуск: node tools/i18n-keys.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), CYR = /[А-Яа-яЁё]/, keys = new Set();
const lits = src => [...src.matchAll(/'((?:[^'\\\n]|\\.)*)'/g)].map(m => m[1].replace(/\\'/g, "'"));
function calls(src, fn) { // текст внутри fn( … ) с учётом вложенных скобок и строк
  const re = new RegExp('(?<![A-Za-z0-9_$.])' + fn + '\\(', 'g'); let m; const out = [];
  while ((m = re.exec(src))) { let i = re.lastIndex, d = 1, q = null;
    for (; i < src.length && d; i++) { const c = src[i]; if (q) { if (c === '\\') i++; else if (c === q) q = null } else if (c === "'" || c === '"' || c === '`') q = c; else if (c === '(') d++; else if (c === ')') d-- }
    out.push(src.slice(re.lastIndex, i - 1)) }
  return out }
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8'), monet = fs.readFileSync(path.join(root, 'monet.js'), 'utf8');
for (const c of calls(html, 'T')) for (const l of lits(c)) if (CYR.test(l)) keys.add(l);
for (const m of html.matchAll(/<(\w+)[^>]*\sdata-t(?=[\s>])[^>]*>([^<]*)</g)) if (CYR.test(m[2])) keys.add(m[2].trim());
for (const m of html.matchAll(/<[^>]*\sdata-t-aria[^>]*aria-label="([^"]*)"/g)) keys.add(m[1]);
for (const m of html.matchAll(/\{id:'\w+',t:'([^']+)'/g)) keys.add(m[1]);
for (const m of monet.matchAll(/(?:title|note): '([^']*)'/g)) keys.add(m[1]);
keys.add('Кубики');
const list = [...keys].sort((a, b) => a.localeCompare(b, 'ru'));
fs.writeFileSync(path.join(root, 'lang', '_keys.json'), JSON.stringify(list, null, 1) + '\n');
console.log(list.length + ' строк');
