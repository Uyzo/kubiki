// Копирует игру из ../pet в www/ (то, что попадёт в приложение). Общий fb.js кладём рядом с игрой.
'use strict';
const fs = require('fs'), path = require('path');
const src = path.join(__dirname, '..', '..', 'pet'), dst = path.join(__dirname, '..', 'www');
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true, filter: f => !/_keys\.json$|og\.png$/.test(f) });
fs.copyFileSync(path.join(src, '..', 'fb.js'), path.join(dst, 'fb.js'));
const ix = path.join(dst, 'index.html'), h = fs.readFileSync(ix, 'utf8'); if (!h.includes('../fb.js')) throw new Error('нет ../fb.js в index.html');
fs.writeFileSync(ix, h.replace('../fb.js', 'fb.js')); console.log('www готов');
