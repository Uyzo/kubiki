// Значок из рисунков игры (hot/art.js) → art/src/*.svg, дальше PNG делает make-icons.py
'use strict';
const fs = require('fs'), path = require('path'); globalThis.window = globalThis; require('../../hot/art.js'); const A = globalThis.ART, out = path.join(__dirname, '..', 'art', 'src'), ns = 'xmlns="http://www.w3.org/2000/svg"'; fs.mkdirSync(out, { recursive: true });
let k = 0; const own = s => { const t = 'z' + (k++); return s.replace(/id="([^"]+)"/g, `id="$1${t}"`).replace(/url\(#([^)]+)\)/g, `url(#$1${t})`) };
const put = (svg, x, y, w, h, t = '') => `<g transform="translate(${x} ${y}) ${t}">` + own(svg).replace(/<svg[^>]*?viewBox="([^"]+)"[^>]*>/, (m, vb) => `<svg ${ns} viewBox="${vb}" width="${w}" height="${h}">`) + '</g>';
const card = (c, x, y, w, r) => `<g transform="translate(${x} ${y}) rotate(${r})">${put(A.face(c), -w / 2, -w * .72, w, w * 1.44)}</g>`;
const four = (x, y, w) => [[0, 'n', 4], [1, 'n', 4], [2, 'n', 4], [3, 'n', 4]].map((c, i) => { const a = -36 + i * 24, q = a * Math.PI / 180; return card({ s: c[0], k: c[1], n: c[2] }, x + Math.sin(q) * w * 1.15, y + w * .5 - Math.cos(q) * w * 1.15 + w * .55, w, a) }).join('');
const flame = (x, y, w, f, o) => `<g transform="translate(${x - w / 2} ${y - w / 2}) scale(${w / 100})">${o ? `<g fill="${o}" stroke="${o}" stroke-width="13" stroke-linejoin="round">${A.FLAME}</g>` : ''}<g fill="${f}">${A.FLAME}</g></g>`;
const fig = `${four(256, 236, 190)}${flame(256, 350, 270, '#ff5a1f', '#fff')}${flame(256, 392, 160, '#ffd447')}`;
const bg = `<defs><radialGradient id="bg" cx=".5" cy=".4" r=".75"><stop offset="0" stop-color="#a03ad0"/><stop offset="1" stop-color="#2a0f5c"/></radialGradient></defs><rect width="512" height="512" fill="url(#bg)"/>`;
fs.writeFileSync(path.join(out, 'icon.svg'), `<svg ${ns} viewBox="0 0 512 512">${bg}${fig}</svg>`);
fs.writeFileSync(path.join(out, 'fore.svg'), `<svg ${ns} viewBox="0 0 512 512"><g transform="translate(256 256) scale(.62) translate(-256 -262)">${fig}</g></svg>`);
