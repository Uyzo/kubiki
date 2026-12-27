// Копирует игру из ../vyhod в www/ (то, что попадёт в приложение). Общий fb.js кладём рядом с игрой.
'use strict';
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', '..', 'vyhod'), dst = path.join(__dirname, '..', 'www');
fs.rmSync(dst, { recursive: true, force: true }); fs.mkdirSync(dst, { recursive: true });
for (const f of fs.readdirSync(src)) if (/\.(html|js|png|svg|json|webmanifest)$/.test(f)) fs.copyFileSync(path.join(src, f), path.join(dst, f));
// папки с переводами и картинками рекламы (tests и tools в приложение не нужны)
for (const d of ['lang', 'ads']) if (fs.existsSync(path.join(src, d))) fs.cpSync(path.join(src, d), path.join(dst, d), { recursive: true });
fs.copyFileSync(path.join(src, '..', 'fb.js'), path.join(dst, 'fb.js'));
const ix = path.join(dst, 'index.html');
fs.writeFileSync(ix, fs.readFileSync(ix, 'utf8').replace('<script src="../fb.js"></script>', '<script src="fb.js"></script>'));
console.log('www готов:', fs.readdirSync(dst).join(', '));
