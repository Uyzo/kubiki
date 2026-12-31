// Копирует игру из ../bamo в www/ (то, что попадёт в приложение): код, словари и шрифт Rubik, чтобы всё работало без интернета.
'use strict';
const fs = require('fs'), path = require('path'), src = path.join(__dirname, '..', '..', 'bamo'), dst = path.join(__dirname, '..', 'www');
fs.rmSync(dst, { recursive: true, force: true }); for (const d of ['lang', 'promo']) fs.mkdirSync(path.join(dst, d), { recursive: true });
for (const f of fs.readdirSync(src)) if (/\.(html|js|css|png|svg|webmanifest)$/.test(f)) fs.copyFileSync(path.join(src, f), path.join(dst, f));
for (const d of ['lang', 'promo']) for (const f of fs.readdirSync(path.join(src, d))) fs.copyFileSync(path.join(src, d, f), path.join(dst, d, f));
fs.copyFileSync(path.join(src, '..', 'fb.js'), path.join(dst, 'fb.js'));
const font = path.dirname(require.resolve('@fontsource-variable/rubik/package.json')); fs.mkdirSync(path.join(dst, 'files'));
fs.writeFileSync(path.join(dst, 'font.css'), fs.readFileSync(path.join(font, 'index.css'), 'utf8').replace(/'Rubik Variable'/g, "'Rubik'"));
for (const f of fs.readdirSync(path.join(font, 'files'))) if (/wght-normal\.woff2$/.test(f)) fs.copyFileSync(path.join(font, 'files', f), path.join(dst, 'files', f));
const ix = path.join(dst, 'index.html'); let h = fs.readFileSync(ix, 'utf8');
h = h.replace('<script src="../fb.js"></script>', '<script src="fb.js"></script>').replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]*>/, '<link rel="stylesheet" href="font.css">');
if (/\.\.\/fb\.js|googleapis/.test(h)) throw new Error('index.html изменился: проверь замены'); fs.writeFileSync(ix, h);
for (const m of h.matchAll(/(?:src|href)="([^"#:]+)"/g)) if (!fs.existsSync(path.join(dst, m[1]))) throw new Error('нет файла ' + m[1]);
console.log('www готов:', fs.readdirSync(dst).length, 'файлов, шрифтов', fs.readdirSync(path.join(dst, 'files')).length);
