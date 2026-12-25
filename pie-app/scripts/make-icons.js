// Рисует значок и картинку магазина из рисунков самой игры (pie/art.js) → art/src/*.svg, дальше PNG делает make-icons.py
'use strict';
const fs = require('fs'), path = require('path'); globalThis.window = globalThis; require('../../pie/art.js'); const A = globalThis.ART, out = path.join(__dirname, '..', 'art', 'src'); fs.mkdirSync(out, { recursive: true });
const put = (svg, x, y, w, h, t = '') => `<g transform="translate(${x} ${y}) ${t}">` + svg.replace(/<svg[^>]*?viewBox="([^"]+)"[^>]*>/, (m, vb) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}" overflow="visible">`) + '</g>';
const awn = (W, n, r) => Array.from({ length: n }, (_, i) => `<path d="M${i * W / n} 0h${W / n}v${r * .5}a${W / n / 2} ${W / n / 2} 0 0 1 -${W / n} 0z" fill="${i % 2 ? '#fff6e6' : '#ee4266'}"/>`).join('');
const face = (k, x, y) => put(A.hero('crumb', 'smug', '#fff6e6'), x, y, 340 * k, 374 * k, 'rotate(-6)');
const ns = 'xmlns="http://www.w3.org/2000/svg"';
fs.writeFileSync(path.join(out, 'icon.svg'), `<svg ${ns} viewBox="0 0 512 512"><rect width="512" height="512" fill="#0e8c8c"/><rect y="330" width="512" height="182" fill="#0a6b6e"/>${face(1.16, 42, 86)}</svg>`);
fs.writeFileSync(path.join(out, 'fore.svg'), `<svg ${ns} viewBox="0 0 512 512">${face(.76, 116, 122)}</svg>`);
const T = (x, y, s, f, t) => `<text x="${x}" y="${y}" font-family="Rubik, Rubik Black" font-weight="900" font-size="${s}" fill="${f}" stroke="#2a1330" stroke-width="${s * .17}" stroke-linejoin="round" paint-order="stroke">${t}</text><text x="${x}" y="${y}" font-family="Rubik, Rubik Black" font-weight="900" font-size="${s}" fill="${f}">${t}</text>`;
fs.writeFileSync(path.join(out, 'feature.svg'), `<svg ${ns} viewBox="0 0 1024 500"><rect width="1024" height="500" fill="#0e8c8c"/><rect y="330" width="1024" height="170" fill="#0a6b6e"/>${awn(1024, 12, 40)}<g transform="rotate(-4 330 230)">${T(70, 250, 150, '#ff7d98', 'PIE')}${T(340, 250, 74, '#fff6e6', 'or')}${T(150, 390, 150, '#ffd447', 'LIE')}</g>${put(A.hero('dill', 'smug'), 500, 270, 170, 190)}${put(A.hero('king', 'shock', '#8ee34d'), 830, 262, 175, 195)}${put(A.hero('crumb', 'happy'), 625, 178, 260, 286)}${put(A.thr('pie'), 470, 60, 110, 110, 'rotate(-14)')}${put(A.thr('fish'), 890, 110, 100, 100, 'rotate(14)')}</svg>`);
console.log('ok');
