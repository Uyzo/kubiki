// Собирает pet/lang/<код>.js из переводов по номерам: node pet-app/scripts/i18n-build.js <папка с <код>.json: {"1": "…"}>
// Строки, которые уже переведены в «Выходе» (общее окно «Написать разработчику»), берутся оттуда.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), root = path.join(__dirname, '..', '..'), dir = process.argv[2];
const keys = JSON.parse(fs.readFileSync(path.join(root, 'pet/lang/_keys.json'), 'utf8')); let bad = 0;
for (const f of fs.readdirSync(dir).filter(f => /^[a-zA-Z-]+\.json$/.test(f) && !f.startsWith('_'))) {
  const code = f.slice(0, -5), t = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')), out = {}; let old = {};
  try { vm.runInNewContext(fs.readFileSync(path.join(root, 'vyhod/lang', f.replace('.json', '.js')), 'utf8'), { I18N: { add: d => old = d } }); } catch (_) {}
  keys.forEach((k, i) => { const v = t[i + 1] || old[k]; if (!v) { bad++; console.log(code, 'нет', i + 1, k); return; }
    const a = (k.match(/\{\w+\}/g) || []).sort().join(), b = (v.match(/\{\w+\}/g) || []).sort().join(); if (a !== b) { bad++; console.log(code, 'подстановки', i + 1, v); } out[k] = v; });
  fs.writeFileSync(path.join(root, 'pet/lang', code + '.js'), 'I18N.add(' + JSON.stringify(out, null, 1) + ');\n');
} console.log(bad ? 'ошибок: ' + bad : 'готово');
process.exitCode = bad ? 1 : 0;
