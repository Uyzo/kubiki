// Копирует приложение из ../namoz в www/ (то, что попадёт в APK/AAB).
'use strict';
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', '..', 'namoz'), dst = path.join(__dirname, '..', 'www');
fs.rmSync(dst, { recursive: true, force: true }); fs.mkdirSync(dst, { recursive: true });
for (const f of ['index.html', 'app.js', 'calc.js', 'i18n.js', 'monet.js', 'icon-192.png', 'vendor', 'data', 'lang']) fs.cpSync(path.join(src, f), path.join(dst, f), { recursive: true });
fs.rmSync(path.join(dst, 'lang', '_keys.json'), { force: true });
console.log('www готов:', fs.readdirSync(dst).join(', '));
