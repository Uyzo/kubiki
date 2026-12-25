// Копирует «Кубики» из корня репозитория в www/ (то, что попадёт в приложение). Другие игры и пульт не берём.
'use strict';
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', '..'), dst = path.join(__dirname, '..', 'www');
fs.rmSync(dst, { recursive: true, force: true }); fs.mkdirSync(dst, { recursive: true });
for (const f of ['index.html', 'i18n.js', 'monet.js', 'icon-192.png', 'privacy.html']) fs.copyFileSync(path.join(src, f), path.join(dst, f));
for (const d of ['fonts', 'lang']) fs.cpSync(path.join(src, d), path.join(dst, d), { recursive: true, filter: f => !/_keys\.json$/.test(f) });
console.log('www готов:', fs.readdirSync(dst).join(', '), '· словарей:', fs.readdirSync(path.join(dst, 'lang')).length);
