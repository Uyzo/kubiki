// Собирает все русские строки игры, которые надо переводить, в lang/_keys.json.
// Источники: вызовы T('…') и tr('…') (в т.ч. строки внутри них, например в тернарниках),
// элементы с data-t / data-t-title / data-t-aria / data-t-ph / data-t-label, цвета NAMES, товары и своя реклама monet.js, заставка intro.js.
// Запуск: node tools/i18n-keys.js
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
const CYR = /[А-Яа-яЁё]/;
const keys = new Set();
function lits(src) { const out = []; const re = /'((?:[^'\\\n]|\\.)*)'/g; let m; while ((m = re.exec(src))) out.push(m[1].replace(/\\'/g, "'")); return out }
function calls(src, fn) { // текст внутри fn( … ) с учётом вложенных скобок и строк
  const re = new RegExp('(?<![A-Za-z0-9_$.])' + fn + '\\(', 'g'); let m; const out = [];
  while ((m = re.exec(src))) { let i = re.lastIndex, d = 1, q = null;
    for (; i < src.length && d; i++) { const c = src[i]; if (q) { if (c === '\\') i++; else if (c === q) q = null } else if (c === "'" || c === '"' || c === '`') q = c; else if (c === '(') d++; else if (c === ')') d-- }
    out.push(src.slice(re.lastIndex, i - 1)) }
  return out }
function addFrom(src, fn) { for (const c of calls(src, fn)) for (const l of lits(c)) if (CYR.test(l)) keys.add(l) }
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
addFrom(html, 'T');
const unesc = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
for (const m of html.matchAll(/<(\w+)[^>]*\sdata-t(?=[\s>])[^>]*>([^<]*)</g)) { const t = unesc(m[2].trim()); if (CYR.test(t)) keys.add(t) }
for (const [attr, a] of [['data-t-title', 'title'], ['data-t-aria', 'aria-label'], ['data-t-ph', 'placeholder'], ['data-t-label', 'data-label']])
  for (const m of html.matchAll(new RegExp('<[^>]*\\s' + attr + '[\\s>][^>]*>', 'g'))) { const v = m[0].match(new RegExp('\\s' + a + '="([^"]*)"')); if (v && CYR.test(v[1])) keys.add(unesc(v[1])) }
const names = html.match(/const NAMES=\[([^\]]*)\]/); lits(names[1]).forEach(k => keys.add(k));
const tips = html.match(/const TIPS=\{([\s\S]*?)\};/); lits(tips[1]).forEach(k => { if (CYR.test(k)) keys.add(k) }); // подсказки про интерфейс
addFrom(fs.readFileSync(path.join(root, '..', 'fb.js'), 'utf8'), 'tr');
const monet = fs.readFileSync(path.join(root, 'monet.js'), 'utf8');
for (const m of monet.matchAll(/(?:title|note|pitch): '([^']*)'/g)) if (CYR.test(m[1])) keys.add(m[1]);
addFrom(monet, 'T'); // своя реклама (карточка Next Salah)
addFrom(fs.readFileSync(path.join(root, 'intro.js'), 'utf8'), 'T'); // заставка
addFrom(fs.readFileSync(path.join(root, 'ads', 'next-salah.js'), 'utf8'), 'T'); // своя реклама Next Salah
['Кубики: Выход', 'Язык'].forEach(k => keys.add(k));
const list = [...keys].sort((a, b) => a.localeCompare(b, 'ru'));
fs.writeFileSync(path.join(root, 'lang', '_keys.json'), JSON.stringify(list, null, 1) + '\n');
console.log(list.length + ' строк');
