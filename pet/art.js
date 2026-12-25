// Twoleaf: вся графика игры — питомцы, наряды, комнаты, еда и значки. Рисуется кодом (SVG), картинок-исходников нет.
// Питомец — росток с двумя листьями-ушами: левый лист — первый хозяин, правый — второй.
// Лист яркий, когда его хозяин сегодня ухаживал; когда горят оба, на голове распускается цветок.
(function (root) {
  'use strict';
  const INK = '#2b2140';
  let uid = 0;

  // ---------- листья: точка роста (0,0), растут вверх ----------
  const LEAF = {
    round: { d: 'M0 0C-36 -16 -46 -76 0 -106C46 -76 36 -16 0 0Z', v: 'M0 -8V-82M0 -34C-8 -42 -15 -48 -20 -56M0 -34C8 -42 15 -48 20 -56M0 -58C-6 -64 -11 -69 -14 -75M0 -58C6 -64 11 -69 14 -75' },
    heart: { d: 'M0 0C-18 -20 -58 -46 -46 -84C-38 -108 -8 -106 0 -84C8 -106 38 -108 46 -84C58 -46 18 -20 0 0Z', v: 'M0 -8V-66M0 -28C-12 -38 -22 -48 -28 -62M0 -28C12 -38 22 -48 28 -62' },
    long: { d: 'M0 0C-24 -26 -32 -92 4 -136C32 -96 26 -28 0 0Z', v: 'M0 -8C-3 -50 0 -80 3 -112' },
    oak: { d: 'M0 0C-12 -10 -34 -8 -34 -28C-54 -32 -54 -56 -38 -62C-48 -80 -32 -96 -18 -90C-14 -106 -6 -114 0 -118C6 -114 14 -106 18 -90C32 -96 48 -80 38 -62C54 -56 54 -32 34 -28C34 -8 12 -10 0 0Z', v: 'M0 -8V-92M0 -30C-10 -36 -20 -38 -30 -44M0 -30C10 -36 20 -38 30 -44M0 -56C-8 -62 -14 -66 -22 -74M0 -56C8 -62 14 -66 22 -74' },
    pad: { d: 'M0 0C-20 -4 -44 -30 -38 -66C-32 -100 32 -100 38 -66C44 -30 20 -4 0 0Z', v: 'M-16 -36v.1M12 -30v.1M-4 -58v.1M20 -58v.1M-22 -64v.1M4 -80v.1', dots: 1 },
    petal: { d: 'M0 0C-30 -22 -40 -72 -12 -112C-6 -98 6 -98 12 -112C40 -72 30 -22 0 0Z', v: 'M0 -10V-70M-6 -24C-14 -40 -16 -56 -14 -76M6 -24C14 -40 16 -56 14 -76' },
    fern: { d: 'M0 0C-8 -8 -26 -8 -30 -18C-22 -22 -20 -24 -18 -28C-30 -30 -40 -36 -42 -46C-32 -48 -26 -50 -22 -54C-32 -58 -38 -66 -38 -76C-28 -76 -22 -77 -17 -80C-22 -88 -22 -96 -20 -102C-10 -102 -4 -108 0 -122C4 -108 10 -102 20 -102C22 -96 22 -88 17 -80C22 -77 28 -76 38 -76C38 -66 32 -58 22 -54C26 -50 32 -48 42 -46C40 -36 30 -30 18 -28C20 -24 22 -22 30 -18C26 -8 8 -8 0 0Z', v: 'M0 -6V-100' }
  };
  // ---------- сорта питомцев ----------
  const KINDS = {
    mint:  { c: ['#d6ffe9', '#7fe3bd', '#39b793'], belly: '#effff6', cheek: '#ff9fa0', leaf: 'heart', lc: ['#59d65f', '#23963f'], flower: '#ffffff', core: '#ffd34d', pat: 'none', cost: 0 },
    peach: { c: ['#ffe9d6', '#ffb88f', '#f58463'], belly: '#fff5ea', cheek: '#ff6f7d', leaf: 'round', lc: ['#86d94e', '#3f9b2c'], flower: '#ffc2dc', core: '#ff7aa8', pat: 'fuzz', cost: 0 },
    berry: { c: ['#d5e4ff', '#86a8ff', '#4d6be0'], belly: '#eef3ff', cheek: '#ff9ccd', leaf: 'fern', lc: ['#4fd3b0', '#1c8f80'], flower: '#fff0a8', core: '#ff9d3c', pat: 'calyx', cost: 0 },
    lemon: { c: ['#fffbd0', '#ffe14f', '#f2b01e'], belly: '#fffde6', cheek: '#ff9a62', leaf: 'round', lc: ['#a4e047', '#5aa81f'], flower: '#ffffff', core: '#ffb52e', pat: 'dots', cost: 350 },
    maple: { c: ['#ffdccb', '#ff8b66', '#d94a3a'], belly: '#fff0e4', cheek: '#ffd166', leaf: 'oak', lc: ['#ffb03b', '#dd5f17'], flower: '#ffe08a', core: '#c9472b', pat: 'stripes', cost: 500 },
    cactus:{ c: ['#c9f2cf', '#5fc27d', '#2c8a5b'], belly: '#e6fae6', cheek: '#ff8fb1', leaf: 'pad', lc: ['#6fd07f', '#2f9a5c'], flower: '#ff7eb6', core: '#ffe066', pat: 'spikes', cost: 650 },
    night: { c: ['#cdbcff', '#7d63d9', '#46318f'], belly: '#e6dcff', cheek: '#ff9ee0', leaf: 'long', lc: ['#7be0ff', '#3b7fd6'], flower: '#fff6c4', core: '#ffc83d', pat: 'stars', cost: 800 },
    snow:  { c: ['#ffffff', '#eaf4ff', '#b3cdec'], belly: '#ffffff', cheek: '#ffaec2', leaf: 'petal', lc: ['#bfe9ff', '#79b6e8'], flower: '#a8c8ff', core: '#fff3b0', pat: 'flakes', cost: 1000 }
  };
  // ---------- возраст: масштаб тела, листьев, глаз ----------
  const STAGES = [
    { s: .68, leaf: .84, eye: 1.26, wide: 1.08 },
    { s: .80, leaf: .90, eye: 1.15, wide: 1.04 },
    { s: .91, leaf: .98, eye: 1.05, wide: 1 },
    { s: 1.0, leaf: 1.12, eye: 1, wide: 1 }
  ];
  const BODY = 'M200 158C262 158 318 206 318 274C318 332 268 354 200 354C132 354 82 332 82 274C82 206 138 158 200 158Z';

  function flower(x, y, r, col, core) {
    let p = '';
    for (let i = 0; i < 6; i++) p += `<ellipse cx="0" cy="${-r * .62}" rx="${r * .4}" ry="${r * .52}" transform="rotate(${i * 60})" fill="${col}"/>`;
    return `<g transform="translate(${x} ${y})"><g class="bloom"><circle r="${r * 1.35}" fill="${col}" opacity=".22"/>${p}<circle r="${r * .36}" fill="${core}"/><circle cx="${-r * .1}" cy="${-r * .1}" r="${r * .13}" fill="#fff" opacity=".7"/></g></g>`;
  }
  function star(x, y, r, col, extra) {
    let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI * i / 5 - Math.PI / 2, q = i % 2 ? r * .46 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1) }
    return `<path d="${d}Z" fill="${col}" stroke="${col}" stroke-width="${r * .22}" stroke-linejoin="round" ${extra || ''}/>`;
  }
  function pattern(k, K) {
    const dk = K.c[2];
    switch (K.pat) {
      case 'fuzz': return `<path d="M200 158C188 200 188 230 194 252" stroke="${dk}" stroke-width="5" opacity=".22" fill="none" stroke-linecap="round"/>`;
      case 'calyx': return `<g transform="translate(200 170) scale(1.15 .5)">${star(0, 0, 40, '#3a55c4', 'opacity=".55"')}</g>`;
      case 'dots': return [[112, 226], [128, 204], [288, 226], [272, 204], [104, 252], [296, 252]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="4.5" fill="${dk}" opacity=".45"/>`).join('');
      case 'stripes': return `<path d="M176 166C172 182 172 190 176 202M200 162C198 180 198 192 200 206M224 166C228 182 228 190 224 202" stroke="${dk}" stroke-width="9" opacity=".5" fill="none" stroke-linecap="round"/>`;
      case 'spikes': return [[116, 214, -40], [98, 256, -70], [284, 214, 40], [302, 256, 70], [150, 184, -20], [250, 184, 20], [110, 312, -100], [290, 312, 100]].map(p => `<path d="M0 0L-5 -13M0 0V-15M0 0L5 -13" transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})" stroke="#fffbe0" stroke-width="3.2" stroke-linecap="round"/>`).join('');
      case 'stars': return star(118, 222, 8, '#ffe58a') + star(286, 214, 6, '#ffe58a') + star(296, 256, 4.5, '#fff') + star(104, 262, 4.5, '#fff') + star(146, 190, 5, '#fff');
      case 'flakes': return [[118, 220, 8], [284, 216, 9], [298, 262, 6], [102, 266, 6]].map(p => `<g transform="translate(${p[0]} ${p[1]})" stroke="#8fb6e6" stroke-width="2.6" stroke-linecap="round">${[0, 60, 120].map(a => `<path d="M0 ${-p[2]}V${p[2]}" transform="rotate(${a})"/>`).join('')}</g>`).join('');
    }
    return '';
  }

  // ---------- наряды ----------
  // Координаты взрослого питомца; масштаб возраста применяется ко всей фигуре. z: back — за спиной, front — поверх.
  const S = (w, c) => `stroke="${c || INK}" stroke-width="${w || 4}" stroke-linecap="round" stroke-linejoin="round"`;
  const WEAR = {
    // --- голова ---
    bow: { slot: 'head', cost: 60, f: () => `<g transform="translate(200 164)"><path d="M0 0C-20 -34 -62 -34 -56 0C-62 34 -20 30 0 4C20 30 62 34 56 0C62 -34 20 -34 0 0Z" fill="#ff6f91"/><path d="M-14 -2C-28 -12 -38 -14 -46 -10M14 -2C28 -12 38 -14 46 -10" ${S(4, '#d7426a')} fill="none"/><rect x="-13" y="-15" width="26" height="32" rx="12" fill="#ff93ad"/></g>` },
    party: { slot: 'head', cost: 80, f: () => `<path d="M160 172L202 74L242 172C216 182 186 182 160 172Z" fill="#5b8cff"/><path d="M174 140L222 122M166 160L236 150M186 110L212 100" ${S(9, '#ffd34d')}/><circle cx="202" cy="72" r="14" fill="#ff7eb6"/><path d="M158 172C184 186 218 186 244 172" ${S(8, '#ff7eb6')} fill="none"/>` },
    beanie: { slot: 'head', cost: 120, f: () => `<path d="M134 184C134 116 266 116 266 184Z" fill="#ff8a4c"/><path d="M168 134C160 150 158 166 158 182M200 128V182M232 134C240 150 242 166 242 182" ${S(5, '#e0672a')} fill="none"/><rect x="124" y="172" width="152" height="28" rx="14" fill="#ffd9a8"/><path d="M146 174v24M170 174v24M200 174v24M230 174v24M254 174v24" ${S(4, '#efb878')}/><circle cx="200" cy="116" r="19" fill="#fff1dc"/>` },
    straw: { slot: 'head', cost: 150, f: () => `<ellipse cx="200" cy="180" rx="104" ry="22" fill="#e9b954"/><ellipse cx="200" cy="176" rx="104" ry="20" fill="#ffd77a"/><path d="M146 172C146 108 254 108 254 172C228 184 172 184 146 172Z" fill="#ffd77a"/><path d="M146 160C176 174 224 174 254 160L254 174C226 186 174 186 146 174Z" fill="#ef5b5b"/><path d="M164 134C184 142 216 142 236 134M156 148C184 158 216 158 244 148" ${S(3, '#e0ad45')} fill="none"/>` },
    beret: { slot: 'head', cost: 180, f: () => `<path d="M118 172C112 120 214 104 270 134C300 152 286 182 262 182C220 188 160 190 118 172Z" fill="#e0455e"/><path d="M140 168C150 146 190 134 226 138" ${S(6, '#f77f92')} fill="none"/><path d="M200 122C200 112 206 106 212 102" ${S(8, '#e0455e')} fill="none"/><path d="M128 176C170 190 232 190 264 180" ${S(7, '#a92940')} fill="none"/>` },
    wreath: { slot: 'head', cost: 220, f: () => `<path d="M122 192C150 156 250 156 278 192" ${S(9, '#5bbf62')} fill="none"/>${flower(130, 184, 15, '#ffb3d1', '#ffd34d')}${flower(164, 168, 17, '#fff', '#ffb52e')}${flower(202, 162, 20, '#ff8fa8', '#fff3b0')}${flower(240, 168, 17, '#c9b3ff', '#ffd34d')}${flower(272, 184, 15, '#ffe08a', '#ff9d3c')}` },
    phones: { slot: 'head', cost: 260, f: () => `<path d="M96 250C88 132 312 132 304 250" ${S(13, '#3a3357')} fill="none"/><path d="M104 226C104 146 296 146 296 226" ${S(4, '#7a6fb0')} fill="none"/><rect x="72" y="222" width="36" height="62" rx="18" fill="#ff5f8a"/><rect x="292" y="222" width="36" height="62" rx="18" fill="#ff5f8a"/><rect x="80" y="232" width="12" height="40" rx="6" fill="#ff9ab6"/><rect x="300" y="232" width="12" height="40" rx="6" fill="#ff9ab6"/>` },
    chef: { slot: 'head', cost: 300, f: () => `<path d="M150 182V136C120 132 122 92 154 92C164 66 216 60 230 84C268 74 286 126 250 136V182C222 192 178 192 150 182Z" fill="#fff"/><path d="M150 158C180 170 220 170 250 158V182C222 192 178 192 150 182Z" fill="#e3e8f5"/><path d="M176 136V112M224 136V112M200 138V108" ${S(4, '#d3d9ec')}/>` },
    tophat: { slot: 'head', cost: 380, f: () => `<ellipse cx="200" cy="176" rx="84" ry="17" fill="#2c2547"/><path d="M150 172L144 84C176 74 224 74 256 84L250 172C224 184 176 184 150 172Z" fill="#3a3160"/><ellipse cx="200" cy="83" rx="56" ry="10" fill="#4d4280"/><path d="M149 148C180 160 220 160 251 148L250 170C222 182 178 182 150 170Z" fill="#ff5f8a"/>` },
    crown: { slot: 'head', cost: 600, set: 'royal', f: () => `<path d="M142 180L132 112L168 142L200 96L232 142L268 112L258 180C226 194 174 194 142 180Z" fill="#ffc83d"/><path d="M142 180C174 194 226 194 258 180L260 164C226 178 174 178 140 164Z" fill="#f09b1c"/><circle cx="132" cy="110" r="9" fill="#ff5f8a"/><circle cx="200" cy="94" r="11" fill="#59c3ff"/><circle cx="268" cy="110" r="9" fill="#ff5f8a"/><circle cx="200" cy="160" r="10" fill="#ff5f8a"/><circle cx="166" cy="156" r="6" fill="#59c3ff"/><circle cx="234" cy="156" r="6" fill="#59c3ff"/>` },
    frost: { slot: 'head', cost: 450, set: 'winter', f: () => `<path d="M132 182C128 118 230 84 286 122C312 140 308 176 300 196C284 172 270 160 254 156L266 182Z" fill="#3aa0e8"/><path d="M168 150C190 126 232 116 268 130" ${S(7, '#8fd0ff')} fill="none"/><circle cx="300" cy="204" r="18" fill="#fff"/><path d="M118 184C118 166 140 168 150 172C176 162 224 162 250 172C262 166 284 168 282 186C280 204 258 202 248 198C222 206 178 206 152 198C140 204 118 202 118 184Z" fill="#fff"/>` },
    helmet: { slot: 'head', cost: 700, set: 'space', over: 1, f: () => `<circle cx="200" cy="246" r="118" fill="#bfe8ff" opacity=".12"/><circle cx="200" cy="246" r="118" fill="none" stroke="#eef6ff" stroke-width="9"/><path d="M112 214C122 178 146 154 176 146" ${S(11, '#fff')} fill="none" opacity=".85"/><path d="M106 238v6" ${S(11, '#fff')} opacity=".85"/><path d="M98 312C140 356 260 356 302 312L306 334C262 374 138 374 94 334Z" fill="#dfe6f5"/><circle cx="200" cy="350" r="8" fill="#ff6b6b"/><circle cx="172" cy="347" r="5" fill="#59c3ff"/><circle cx="228" cy="347" r="5" fill="#ffd34d"/>` },
    // --- лицо ---
    round: { slot: 'face', cost: 90, f: () => `<circle cx="152" cy="246" r="31" fill="#fff" opacity=".2"/><circle cx="248" cy="246" r="31" fill="#fff" opacity=".2"/><circle cx="152" cy="246" r="31" fill="none" ${S(6, '#6a3f2b')}/><circle cx="248" cy="246" r="31" fill="none" ${S(6, '#6a3f2b')}/><path d="M183 242C192 234 208 234 217 242M121 242L96 234M279 242L304 234" ${S(6, '#6a3f2b')} fill="none"/>` },
    hearts: { slot: 'face', cost: 160, f: () => [152, 248].map(x => `<path transform="translate(${x} 248)" d="M0 30C-46 0 -36 -30 -16 -28C-6 -27 0 -18 0 -14C0 -18 6 -27 16 -28C36 -30 46 0 0 30Z" fill="#ff4f7b"/><path transform="translate(${x} 248)" d="M-20 -14C-24 -10 -24 -4 -22 2" ${S(5, '#ffc2d2')} fill="none"/>`).join('') + `<path d="M184 238C192 232 208 232 216 238M118 240L96 234M282 240L304 234" ${S(6, '#ff4f7b')} fill="none"/>` },
    stars: { slot: 'face', cost: 200, f: () => star(152, 248, 34, '#ffc02e') + star(248, 248, 34, '#ffc02e') + star(152, 249, 20, '#4a3b75') + star(248, 249, 20, '#4a3b75') + `<path d="M182 240C192 234 208 234 218 240M118 240L96 234M282 240L304 234" ${S(6, '#ffc02e')} fill="none"/>` },
    shades: { slot: 'face', cost: 240, f: () => `<path d="M108 230H292L286 258C282 278 222 280 212 250C206 242 194 242 188 250C178 280 118 278 114 258Z" fill="#221b38"/><path d="M128 240L148 262M144 238L158 254M228 240L248 262M244 238L258 254" ${S(5, '#7f74b8')} opacity=".8"/><path d="M110 234L94 230M290 234L306 230" ${S(6, '#221b38')}/>` },
    monocle: { slot: 'face', cost: 280, set: 'royal', f: () => `<circle cx="248" cy="246" r="32" fill="#fff" opacity=".25"/><circle cx="248" cy="246" r="32" fill="none" ${S(6, '#e8a92a')}/><path d="M278 258C296 276 298 300 290 322" ${S(3, '#e8a92a')} fill="none" stroke-dasharray="1 7"/><path d="M200 277C186 262 156 268 142 286C160 296 188 294 200 281C212 294 240 296 258 286C244 268 214 262 200 277Z" fill="#5b3a2a"/>` },
    // --- шея ---
    bowtie: { slot: 'neck', cost: 70, f: () => `<g transform="translate(200 316)"><path d="M0 0L-38 -20C-46 -10 -46 10 -38 20Z" fill="#7a5cff"/><path d="M0 0L38 -20C46 -10 46 10 38 20Z" fill="#7a5cff"/><circle r="10" fill="#a48dff"/></g>` },
    bell: { slot: 'neck', cost: 110, f: () => `<path d="M92 296C130 330 270 330 308 296" ${S(13, '#ef4f5f')} fill="none"/><circle cx="200" cy="330" r="18" fill="#ffc83d"/><path d="M184 332H216" ${S(4, '#d38b13')}/><circle cx="200" cy="339" r="4" fill="#8a5509"/><circle cx="194" cy="323" r="4" fill="#fff2c4"/>` },
    scarf: { slot: 'neck', cost: 170, set: 'winter', f: () => `<path d="M88 288C126 326 274 326 312 288L316 310C274 350 126 350 84 310Z" fill="#ef4f5f"/><path d="M116 308L110 330M150 320L147 343M200 324V347M250 320L253 343M284 308L290 330" ${S(8, '#fff')} opacity=".85"/><path d="M236 326L252 382L282 374L264 318Z" fill="#d73c4d"/><path d="M247 360L276 353" ${S(8, '#fff')} opacity=".85"/>` },
    lei: { slot: 'neck', cost: 230, f: () => [[98, 298, '#ffb3d1'], [124, 314, '#fff'], [154, 326, '#ffd166'], [186, 332, '#ff8fa8'], [218, 332, '#fff'], [248, 325, '#c9b3ff'], [278, 313, '#ffd166'], [302, 297, '#ffb3d1']].map(p => flower(p[0], p[1], 17, p[2], p[2] === '#fff' ? '#ffb52e' : '#fff3b0')).join('') },
    medal: { slot: 'neck', cost: 320, f: () => `<path d="M138 304L192 334M262 304L208 334" ${S(12, '#3f7cf0')}/><circle cx="200" cy="340" r="24" fill="#ffc83d"/><circle cx="200" cy="340" r="17" fill="#ffdf7e"/><path d="M200 350C184 340 188 328 195 329C198 329 200 332 200 334C200 332 202 329 205 329C212 328 216 340 200 350Z" fill="#ef4f5f"/>` },
    // --- спина ---
    wings: { slot: 'back', cost: 350, z: 'back', f: () => `<g class="flap"><path d="M96 280C40 270 4 214 20 166C44 176 48 184 56 192C54 172 56 158 66 146C88 166 118 216 122 262Z" fill="#fff"/><path d="M304 280C360 270 396 214 380 166C356 176 352 184 344 192C346 172 344 158 334 146C312 166 282 216 278 262Z" fill="#fff"/><path d="M46 200C56 222 72 240 92 252M70 176C78 204 92 228 108 242M354 200C344 222 328 240 308 252M330 176C322 204 308 228 292 242" ${S(5, '#cfdcf5')} fill="none"/></g>` },
    fly: { slot: 'back', cost: 400, z: 'back', f: () => `<g class="flap"><path d="M110 262C60 250 -4 200 22 158C48 126 106 176 122 244ZM112 276C60 270 12 306 34 340C58 364 106 330 122 292Z" fill="#a27bff"/><path d="M290 262C340 250 404 200 378 158C352 126 294 176 278 244ZM288 276C340 270 388 306 366 340C342 364 294 330 278 292Z" fill="#a27bff"/><circle cx="52" cy="182" r="16" fill="#ffd34d"/><circle cx="348" cy="182" r="16" fill="#ffd34d"/><circle cx="60" cy="322" r="11" fill="#ff8fc0"/><circle cx="340" cy="322" r="11" fill="#ff8fc0"/><circle cx="84" cy="212" r="8" fill="#fff"/><circle cx="316" cy="212" r="8" fill="#fff"/></g>` },
    cape: { slot: 'back', cost: 420, set: 'royal', z: 'back', f: () => `<path d="M120 218C60 262 34 330 40 372C92 390 308 390 360 372C366 330 340 262 280 218Z" fill="#c22f55"/><path d="M40 372C92 390 308 390 360 372L359 354C308 372 92 372 41 354Z" fill="#fff"/><path d="M76 364v9M120 370v9M280 370v9M324 364v9" ${S(6, '#2b2140')}/><path d="M92 262C74 294 66 322 66 350M308 262C326 294 334 322 334 350" ${S(6, '#97203f')} fill="none"/>` },
    jet: { slot: 'back', cost: 550, set: 'space', z: 'back', f: () => `<path d="M52 344C44 366 56 380 64 396C72 380 84 366 76 344ZM324 344C316 366 328 380 336 396C344 380 356 366 348 344Z" fill="#ff9d2e" class="fire"/><path d="M40 260C40 226 88 226 88 260V346H40ZM312 260C312 226 360 226 360 260V346H312Z" fill="#dfe6f5"/><path d="M40 284H88M312 284H360" ${S(9, '#ff5f6b')}/><path d="M50 254v20M322 254v20" ${S(6, '#fff')}/>` },
    balloon: { slot: 'back', cost: 260, z: 'back', f: () => `<g class="sway"><path d="M318 296C334 250 330 214 340 160" ${S(3, '#8b80b5')} fill="none"/><path d="M342 160C300 134 292 64 342 60C392 64 384 134 342 160Z" fill="#ff5f7e"/><path d="M334 166L342 156L350 166Z" fill="#d93a5b"/><path d="M322 84C316 92 316 102 318 110" ${S(7, '#ffb3c2')} fill="none"/></g>` }
  };
  const SETS = { royal: ['crown', 'monocle', 'cape'], winter: ['frost', 'scarf', 'r:winter'], space: ['helmet', 'jet', 'r:space'] };

  // ---------- лицо ----------
  function face(mood, eye) {
    const e = (x, inner) => `<g transform="translate(${x} 246) scale(${eye})">${inner}</g>`;
    const open = `<g class="eye"><ellipse rx="14.5" ry="19" fill="${INK}"/><ellipse cx="0" cy="8" rx="9" ry="7" fill="#7a5fd0" opacity=".55"/><circle cx="-4.5" cy="-7.5" r="6" fill="#fff"/><circle cx="5" cy="5.5" r="2.8" fill="#fff" opacity=".9"/></g>`;
    const arcUp = `<path d="M-15 5C-9 -11 9 -11 15 5" fill="none" ${S(6.5)}/>`, arcDn = `<path d="M-15 -3C-9 10 9 10 15 -3" fill="none" ${S(6.5)}/>`;
    const M = { // рот; центр (200, 272)
      happy: `<path d="M186 268C190 280 210 280 214 268" fill="none" ${S(6)}/>`,
      joy: `<path d="M180 266C182 296 218 296 220 266C208 270 192 270 180 266Z" fill="#7b2340" ${S(5)}/><path d="M190 284C194 276 206 276 210 284C206 290 194 290 190 284Z" fill="#ff8095"/>`,
      ok: `<path d="M188 272C194 277 206 277 212 272" fill="none" ${S(6)}/>`,
      hungry: `<ellipse cx="200" cy="273" rx="9" ry="7.500" fill="#7b2340" ${S(4.5)}/><path d="M212 276C210 285 216 291 220 287C223 283 218 279 215 274Z" fill="#8fd4ff"/>`,
      sad: `<path d="M186 279C191 268 209 268 214 279" fill="none" ${S(6)}/>`,
      sleep: `<ellipse cx="200" cy="274" rx="7" ry="6" fill="#7b2340"/>`,
      eat: `<g class="munch"><ellipse cx="200" cy="274" rx="14" ry="13" fill="#7b2340" ${S(5)}/></g>`,
      kiss: `<path d="M196 264C206 264 206 271 199 272C207 273 207 281 196 281" fill="none" ${S(5.5)}/>`
    };
    let eyes;
    if (mood === 'joy' || mood === 'eat' || mood === 'kiss') eyes = e(152, arcUp) + e(248, arcUp);
    else if (mood === 'sleep') eyes = e(152, arcDn) + e(248, arcDn);
    else eyes = `<g class="eyes">${e(152, open)}${e(248, open)}</g>`;
    const brow = mood === 'sad' ? `<path d="M132 218L160 208M268 218L240 208" ${S(5)}/>` : mood === 'hungry' ? `<path d="M136 214C144 209 152 208 160 210M264 214C256 209 248 208 240 210" fill="none" ${S(4.5)}/>` : '';
    return eyes + brow + (M[mood] || M.happy);
  }

  // o: {kind, stage 0–3, mood, l, r (горят ли листья), wear:{head,face,neck,back}, dirty 0–1}
  function pet(o) {
    const K = KINDS[o.kind] || KINDS.mint, st = STAGES[o.stage == null ? 3 : Math.min(3, o.stage)], id = 'p' + (++uid), w = o.wear || {}, L = LEAF[K.leaf];
    const mood = o.mood || 'happy', droop = mood === 'sad' ? 34 : mood === 'sleep' ? 18 : 0;
    const leaf = (side, lit) => {
      const a = (lit ? 30 : 46) + droop, x = side * 34;
      return `<g transform="translate(${200 + x} 178) rotate(${side * a}) scale(${side * st.leaf} ${st.leaf})"><g class="leaf ${lit ? 'lit' : ''} ${side < 0 ? 'lf' : 'rt'}">` +
        (lit ? `<path d="${L.d}" fill="none" stroke="${K.lc[0]}" stroke-width="22" stroke-linejoin="round" opacity=".28"/>` : '') +
        `<path d="${L.d}" fill="url(#${id}${lit ? 'l' : 'd'})"/><path d="${L.v}" fill="none" stroke="${lit ? '#fff' : '#fff'}" stroke-width="${L.dots ? 6 : 4}" stroke-linecap="round" opacity="${lit ? .6 : .45}"/></g></g>`;
    };
    const W = z => ['back', 'neck', 'face', 'head'].map(s => { const it = WEAR[w[s]]; if (!it) return ''; const zz = it.z || 'front'; return zz === z ? `<g class="wear-${s}">${it.f()}</g>` : '' }).join('');
    const both = o.l && o.r;
    const flw = both ? flower(w.head ? 262 : 200, w.head ? 190 : 156, w.head ? 19 : 25, K.flower, K.core) : '';
    const dirt = o.dirty > .35 ? `<g fill="#7a5a3c" opacity="${Math.min(.75, o.dirty)}"><ellipse cx="120" cy="300" rx="17" ry="10"/><ellipse cx="136" cy="314" rx="8" ry="5"/><ellipse cx="282" cy="222" rx="13" ry="8"/><ellipse cx="262" cy="326" rx="16" ry="8"/><circle cx="104" cy="240" r="6"/></g>` : '';
    return `<svg class="pet m-${mood}" viewBox="${o.box || '0 0 400 400'}" xmlns="http://www.w3.org/2000/svg"><defs>` +
      `<radialGradient id="${id}b" cx=".36" cy=".24" r=".9"><stop offset="0" stop-color="${K.c[0]}"/><stop offset=".48" stop-color="${K.c[1]}"/><stop offset="1" stop-color="${K.c[2]}"/></radialGradient>` +
      `<linearGradient id="${id}l" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${K.lc[0]}"/><stop offset="1" stop-color="${K.lc[1]}"/></linearGradient>` +
      `<linearGradient id="${id}d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d3dccd"/><stop offset="1" stop-color="#9fb09c"/></linearGradient></defs>` +
      `<ellipse class="shadow" cx="200" cy="366" rx="${118 * st.s}" ry="${15 * st.s}" fill="#1a1035" opacity=".2"/>` +
      `<g transform="translate(200 362) scale(${st.s * st.wide} ${st.s}) translate(-200 -362)"><g class="body">` +
      W('back') + `<g class="leaves">${leaf(-1, o.l)}${leaf(1, o.r)}</g>` +
      `<ellipse cx="156" cy="352" rx="32" ry="15" fill="${K.c[2]}"/><ellipse cx="244" cy="352" rx="32" ry="15" fill="${K.c[2]}"/>` +
      `<path d="${BODY}" fill="url(#${id}b)"/>` + pattern(id, K) +
      `<ellipse cx="200" cy="318" rx="66" ry="32" fill="${K.belly}" opacity=".75"/>` +
      `<path d="M112 224C122 194 146 176 170 170" ${S(11, '#fff')} fill="none" opacity=".5"/>` + dirt +
      `<g fill="${K.c[2]}"><ellipse class="arm al" cx="98" cy="296" rx="17" ry="25" transform="rotate(24 98 296)"/><ellipse class="arm ar" cx="302" cy="296" rx="17" ry="25" transform="rotate(-24 302 296)"/></g>` +
      `<ellipse cx="116" cy="272" rx="17" ry="11" fill="${K.cheek}" opacity=".62"/><ellipse cx="284" cy="272" rx="17" ry="11" fill="${K.cheek}" opacity=".62"/>` +
      `<g class="face">${face(mood, st.eye)}</g>` + W('front') + flw + `</g></g></svg>`;
  }

  // семечко до «вылупления»: crack 0–3
  function seed(kind, crack) {
    const K = KINDS[kind] || KINDS.mint, id = 's' + (++uid);
    const cr = ['', 'M160 214L184 236L174 256L200 274', 'M160 214L184 236L174 256L200 274L218 252L240 268', 'M150 206L184 236L174 256L200 274L218 252L240 268L256 244M200 274L196 304'][crack || 0];
    return `<svg class="pet seed" viewBox="80 92 240 284" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="${id}" cx=".36" cy=".26" r=".9"><stop offset="0" stop-color="${K.c[0]}"/><stop offset=".5" stop-color="${K.c[1]}"/><stop offset="1" stop-color="${K.c[2]}"/></radialGradient></defs>` +
      `<ellipse class="shadow" cx="200" cy="358" rx="82" ry="13" fill="#1a1035" opacity=".2"/><g class="body"><path d="M200 128C256 172 290 226 290 276C290 326 252 352 200 352C148 352 110 326 110 276C110 226 144 172 200 128Z" fill="url(#${id})"/>` +
      `<path d="M136 262C140 228 158 200 178 180" ${S(12, '#fff')} fill="none" opacity=".5"/><g transform="translate(200 134)">${crack ? `<g transform="rotate(-34) scale(${.16 + crack * .1})"><path d="${LEAF[K.leaf].d}" fill="${K.lc[0]}"/></g><g transform="rotate(34) scale(${.16 + crack * .1})"><path d="${LEAF[K.leaf].d}" fill="${K.lc[1]}"/></g>` : ''}</g>` +
      `<path d="M150 320C176 336 224 336 250 320" ${S(6, K.c[2])} fill="none" opacity=".6"/>` + (cr ? `<path d="${cr}" fill="none" ${S(6)}/>` : '') + `</g></svg>`;
  }

  // ---------- комнаты: viewBox 400×700, пол с y≈470 ----------
  const sky = { day: ['#8fd3ff', '#dff4ff'], dusk: ['#ff9e7a', '#ffd9a0'], night: ['#1b1748', '#4a3c8c'] };
  const cloud = (x, y, s, o) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity="${o || .9}"><ellipse rx="34" ry="16"/><circle cx="-12" cy="-10" r="16"/><circle cx="12" cy="-13" r="19"/></g>`;
  function win(x, y, w, h, t, frame) { // окно с небом по времени суток
    const c = sky[t], id = 'w' + (++uid);
    const inside = t === 'night' ? `<circle cx="${x + w * .7}" cy="${y + h * .3}" r="${w * .12}" fill="#fff3c4"/>` + [[.2, .2], [.35, .5], [.5, .16], [.16, .7], [.84, .66]].map(p => `<circle cx="${x + w * p[0]}" cy="${y + h * p[1]}" r="1.8" fill="#fff"/>`).join('')
      : `<circle cx="${x + w * .74}" cy="${y + h * (t === 'dusk' ? .62 : .26)}" r="${w * .13}" fill="${t === 'dusk' ? '#fff0b8' : '#fff6c9'}"/>` + cloud(x + w * .3, y + h * .42, w / 190);
    return `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * .16}"/></clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient>` +
      `<g clip-path="url(#${id})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id}g)"/>${inside}<path d="M${x} ${y + h}V${y + h * .84}C${x + w * .3} ${y + h * .72} ${x + w * .5} ${y + h * .92} ${x + w} ${y + h * .78}V${y + h}Z" fill="${t === 'night' ? '#2e2a66' : '#8bd48a'}"/></g>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * .16}" fill="none" stroke="${frame}" stroke-width="9"/><path d="M${x + w / 2} ${y}V${y + h}M${x} ${y + h / 2}H${x + w}" stroke="${frame}" stroke-width="6"/>`;
  }
  const grad = (id, a, b) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const stars = (n, h) => { let s = '', r = 7; for (let i = 0; i < n; i++) { r = (r * 73 + 41) % 997; const x = r % 400; r = (r * 73 + 41) % 997; s += `<circle cx="${x}" cy="${r % h}" r="${1 + r % 3 * .7}" fill="#fff" opacity="${.45 + r % 5 / 10}"/>` } return s };
  // место для рисунка от второго хозяина: рамка на стене (x, y, размер)
  const ROOMS = {
    cozy: { cost: 0, note: [262, 176, 92], f: (t, g) => grad(g, '#ffd9b8', '#ffc39b') + `<rect width="400" height="700" fill="url(#${g})"/>` +
      Array.from({ length: 9 }, (_, i) => `<path d="M${i * 50} 0V470" stroke="#fff" stroke-width="16" opacity=".16"/>`).join('') + win(46, 150, 150, 168, t, '#fff7ec') +
      `<path d="M30 136H212" stroke="#c9774c" stroke-width="8" stroke-linecap="round"/><path d="M42 138C36 210 44 270 34 330C60 326 66 300 62 138Z" fill="#ff8a73"/><path d="M200 138C206 210 198 270 208 330C182 326 176 300 180 138Z" fill="#ff8a73"/>` +
      `<rect y="470" width="400" height="230" fill="#d98a5b"/><rect y="462" width="400" height="16" fill="#fff1e0"/><path d="M0 530H400M0 600H400M90 478V530M250 478V530M160 530V600M330 530V600" stroke="#c07445" stroke-width="4" opacity=".6"/>` +
      `<ellipse cx="200" cy="556" rx="172" ry="52" fill="#5cb8a5"/><ellipse cx="200" cy="556" rx="140" ry="40" fill="none" stroke="#c9f2e4" stroke-width="6" stroke-dasharray="4 14" stroke-linecap="round"/>` +
      `<g transform="translate(352 470)"><path d="M-26 -52H26L18 8H-18Z" fill="#6a8df0"/><path d="M0 -50C-10 -90 -44 -96 -48 -124C-16 -122 -4 -100 0 -78C4 -110 20 -132 44 -136C44 -104 18 -92 0 -50Z" fill="#46b36a"/></g>` },
    garden: { cost: 200, note: [276, 214, 84], sign: 1, f: (t, g) => { const c = sky[t]; return grad(g, c[0], c[1]) + `<rect width="400" height="700" fill="url(#${g})"/>` + (t === 'night' ? stars(40, 360) + '<circle cx="86" cy="150" r="30" fill="#fff3c4"/>' : `<circle cx="86" cy="150" r="34" fill="#fff4bd"/>` + cloud(220, 130, 1.3) + cloud(330, 210, .8, .8)) +
      `<path d="M0 420C70 350 150 380 220 400C290 350 350 360 400 390V700H0Z" fill="${t === 'night' ? '#2f5a5c' : '#8edb8a'}"/>` +
      Array.from({ length: 9 }, (_, i) => `<path d="M${i * 48 - 6} 486V404L${i * 48 + 9} 388L${i * 48 + 24} 404V486Z" fill="${t === 'night' ? '#b9b3e0' : '#fff'}"/>`).join('') + `<path d="M0 424H400M0 460H400" stroke="${t === 'night' ? '#b9b3e0' : '#fff'}" stroke-width="10"/>` +
      `<path d="M0 480C120 462 280 462 400 480V700H0Z" fill="${t === 'night' ? '#27704f' : '#5cc26a'}"/>` + [[30, 520, '#ff8fb1'], [66, 500, '#ffd34d'], [352, 512, '#fff'], [378, 540, '#c9a6ff'], [18, 620, '#fff'], [370, 640, '#ff8fb1'], [60, 660, '#ffd34d']].map(p => flower(p[0], p[1], 14, p[2], '#ffb52e')).join('') } },
    beach: { cost: 350, note: [280, 212, 84], sign: 1, f: (t, g) => { const c = sky[t]; return grad(g, c[0], c[1]) + `<rect width="400" height="700" fill="url(#${g})"/>` + (t === 'night' ? stars(36, 300) + '<circle cx="110" cy="150" r="28" fill="#fff3c4"/>' : `<circle cx="110" cy="${t === 'dusk' ? 300 : 150}" r="40" fill="#fff4bd"/>` + cloud(250, 120, 1.2)) +
      `<rect y="336" width="400" height="140" fill="${t === 'night' ? '#2b4a9e' : '#36b9d8'}"/><path d="M0 356C40 348 60 364 100 356S180 348 220 356S320 364 400 354M20 392C60 384 90 400 130 392S230 384 280 392S360 398 400 390" fill="none" stroke="#fff" stroke-width="5" opacity=".55" stroke-linecap="round"/>` +
      `<path d="M0 462C80 440 160 474 240 458S360 446 400 460V700H0Z" fill="#fff" opacity=".8"/><path d="M0 474C80 452 160 486 240 470S360 458 400 472V700H0Z" fill="#ffdf9e"/>` +
      `<path d="M30 480C46 400 40 320 24 250" stroke="#a8693c" stroke-width="16" fill="none" stroke-linecap="round"/><g transform="translate(24 248)" fill="#3cae6a">${[-150, -100, -40, 15, 60].map(a => `<path d="M0 0C30 -26 74 -22 96 8C66 2 34 4 0 0Z" transform="rotate(${a})"/>`).join('')}</g><path d="M356 566l10 -22l10 22l24 2l-18 16l6 24l-22 -13l-22 13l6 -24l-18 -16z" fill="#ff8a5c"/>` } },
    candy: { cost: 450, note: [272, 180, 88], f: (t, g) => grad(g, t === 'night' ? '#8a5fc4' : '#ffc4e4', t === 'night' ? '#c58be0' : '#ffe6f3') + `<rect width="400" height="700" fill="url(#${g})"/>` + cloud(80, 120, 1.4, .7) + cloud(330, 110, 1, .6) +
      `<path d="M-10 470C20 380 90 370 130 470Z" fill="#a8ecd8"/><path d="M280 470C310 350 400 350 430 470Z" fill="#ffd98a"/>` + [[60, 300, '#ff6f9f'], [150, 356, '#7fd4ff']].map(p => `<path d="M${p[0]} ${p[1]}V480" stroke="#fff" stroke-width="9"/><circle cx="${p[0]}" cy="${p[1]}" r="38" fill="${p[2]}"/><path d="M${p[0]} ${p[1]}m0 -4c10 -8 22 4 12 16c-14 14 -38 2 -32 -20c8 -22 44 -20 48 6" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`).join('') +
      `<path d="M0 470C20 452 40 452 60 470S100 488 120 470S160 452 180 470S220 488 240 470S280 452 300 470S340 488 360 470S390 456 400 466V700H0Z" fill="#fff"/><path d="M0 500C20 486 40 486 60 500S100 514 120 500S160 486 180 500S220 514 240 500S280 486 300 500S340 514 360 500S390 490 400 496V700H0Z" fill="#ff9dc6"/>` +
      [[40, 560, 20], [110, 640, -30], [330, 570, 50], [370, 650, 10], [220, 660, -60], [280, 620, 80]].map((p, i) => `<rect x="-11" y="-4" width="22" height="8" rx="4" fill="${['#7fd4ff', '#ffe066', '#fff', '#a8ecd8', '#ffe066', '#7fd4ff'][i]}" transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})"/>`).join('') },
    sakura: { cost: 550, note: [54, 216, 84], sign: 1, f: (t, g) => { const n = t === 'night'; return grad(g, n ? '#2b2463' : '#ffd3dc', n ? '#7b5aa8' : '#fff1ea') + `<rect width="400" height="700" fill="url(#${g})"/>` + (n ? stars(36, 320) : '') + `<circle cx="120" cy="170" r="46" fill="${n ? '#fff3c4' : '#ff8f7a'}" opacity=".9"/><path d="M-20 470L110 300L160 340L250 470Z" fill="${n ? '#4b4391' : '#b9a7dd'}"/><path d="M110 300L160 340L140 352L122 336L104 356L84 334Z" fill="#fff"/>` +
      `<path d="M400 160C340 190 320 300 336 480H380C372 380 380 320 400 290Z" fill="#7a4a4a"/><path d="M350 260C310 230 280 230 250 236" stroke="#7a4a4a" stroke-width="12" fill="none" stroke-linecap="round"/>` + [[380, 120, 62], [320, 150, 54], [262, 210, 40], [300, 212, 44], [388, 206, 50], [340, 100, 44]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="${i % 2 ? '#ffb3cc' : '#ff9dbd'}"/>`).join('') +
      `<path d="M0 476C120 458 280 458 400 476V700H0Z" fill="${n ? '#3f6b62' : '#a9d69a'}"/>` + [[60, 520, 20], [120, 610, 70], [300, 530, -30], [350, 620, 10], [230, 650, 50], [30, 640, -50], [180, 420, 30], [230, 330, -20], [60, 380, 60]].map(p => `<path d="M0 -8C8 -6 8 6 0 9C-8 6 -8 -6 0 -8Z" fill="#ff9dbd" transform="translate(${p[0]} ${p[1]}) rotate(${p[2]})"/>`).join('') } },
    winter: { cost: 500, set: 'winter', note: [268, 178, 88], f: (t, g) => grad(g, '#7c4a3a', '#9a5f47') + `<rect width="400" height="700" fill="url(#${g})"/>` + [60, 130, 200, 270, 340, 410].map(y => `<path d="M0 ${y}H400" stroke="#5e3528" stroke-width="7" opacity=".6"/>`).join('') + win(48, 160, 144, 150, t, '#f3e3cf') + `<path d="M48 318H192" stroke="#fff" stroke-width="16" stroke-linecap="round"/>` +
      `<path d="M0 96C60 136 120 136 200 100S340 136 400 92" fill="none" stroke="#2f7a4c" stroke-width="10" stroke-linecap="round"/>` + [[40, 118, '#ffd34d'], [100, 130, '#ff6b6b'], [160, 118, '#59c3ff'], [240, 112, '#ffd34d'], [300, 126, '#ff6b6b'], [360, 114, '#59c3ff']].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="${p[2]}"/><circle cx="${p[0]}" cy="${p[1]}" r="18" fill="${p[2]}" opacity=".25"/>`).join('') +
      `<rect y="470" width="400" height="230" fill="#b87850"/><path d="M0 530H400M0 600H400" stroke="#935a38" stroke-width="5" opacity=".6"/><ellipse cx="200" cy="560" rx="176" ry="54" fill="#fff"/><ellipse cx="200" cy="560" rx="176" ry="54" fill="none" stroke="#e3edf8" stroke-width="10" stroke-dasharray="2 16" stroke-linecap="round"/>` +
      `<g transform="translate(346 474)"><path d="M0 -150L44 -86H26L58 -40H-58L-26 -86H-44Z" fill="#2f8a57"/><rect x="-10" y="-40" width="20" height="34" fill="#6b3e2b"/>${star(0, -152, 14, '#ffd34d')}<circle cx="-14" cy="-86" r="6" fill="#ff6b6b"/><circle cx="16" cy="-66" r="6" fill="#59c3ff"/><circle cx="-24" cy="-52" r="6" fill="#ffd34d"/></g>` },
    space: { cost: 800, set: 'space', note: [40, 196, 88], f: (t, g) => grad(g, '#140f3d', '#4a2f86') + `<rect width="400" height="700" fill="url(#${g})"/>` + stars(80, 460) + `<circle cx="300" cy="190" r="58" fill="#ffb067"/><path d="M250 162C276 172 326 172 352 164M244 196C276 208 330 206 357 198" stroke="#ff8a4c" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="300" cy="192" rx="98" ry="20" fill="none" stroke="#ffe2b8" stroke-width="8" transform="rotate(-16 300 192)" stroke-dasharray="210 74" stroke-dashoffset="-8"/>` +
      `<circle cx="90" cy="360" r="20" fill="#7fd4ff"/><circle cx="84" cy="354" r="6" fill="#fff" opacity=".5"/><path d="M0 478C110 444 290 444 400 478V700H0Z" fill="#cfc6ee"/><path d="M0 478C110 444 290 444 400 478V492C290 458 110 458 0 492Z" fill="#fff" opacity=".6"/>` + [[70, 560, 30], [330, 540, 24], [360, 640, 34], [40, 660, 22], [220, 668, 26]].map(p => `<ellipse cx="${p[0]}" cy="${p[1]}" rx="${p[2]}" ry="${p[2] * .34}" fill="#a99bd6"/><ellipse cx="${p[0]}" cy="${p[1] + 3}" rx="${p[2] * .8}" ry="${p[2] * .22}" fill="#8f80c2"/>`).join('') },
    ocean: { cost: 650, note: [274, 200, 86], f: (t, g) => grad(g, t === 'night' ? '#0d2a6b' : '#4fd0e8', t === 'night' ? '#0b4a86' : '#1d7fc4') + `<rect width="400" height="700" fill="url(#${g})"/>` + `<path d="M60 0L20 470H110L130 0ZM240 0L250 470H330L290 0Z" fill="#fff" opacity=".12"/>` +
      [[60, 200, 9], [80, 160, 6], [340, 330, 10], [326, 290, 6], [200, 120, 7], [120, 330, 5]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="${p[2]}" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>`).join('') +
      `<g transform="translate(110 250)"><path d="M0 0C20 -26 60 -26 80 0C60 26 20 26 0 0Z" fill="#ffb52e"/><path d="M4 0L-22 -18V18Z" fill="#ff8a2e"/><path d="M34 -18V18M52 -18V18" stroke="#fff" stroke-width="6"/><circle cx="66" cy="-5" r="4" fill="${INK}"/></g>` +
      `<path d="M0 480C100 458 300 462 400 482V700H0Z" fill="#ffe3ae"/><path d="M30 490C10 440 50 420 28 370C64 410 54 450 58 490ZM70 492C62 460 88 440 78 410C104 440 96 466 92 492Z" fill="#2fae7e"/><g stroke="#ff7f8e" stroke-width="15" stroke-linecap="round" fill="none"><path d="M350 490V404M350 450C330 446 322 430 322 410M350 436C372 430 378 416 378 396"/></g><path d="M40 620C52 596 88 596 100 620C88 632 52 632 40 620Z" fill="#ffb3c9"/><path d="M70 602V626M56 606L62 626M84 606L78 626" stroke="#ff8fae" stroke-width="3"/>` }
  };
  function room(name, t) { const R = ROOMS[name] || ROOMS.cozy; return `<svg class="room" viewBox="0 0 400 700" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">${R.f(t || 'day', 'r' + (++uid))}</svg>` }

  // ---------- еда (viewBox 0 0 64 64) ----------
  const FOOD = {
    berry: { cost: 0, food: 28, joy: 4, f: `<path d="M32 58C14 48 8 34 12 22C18 12 46 12 52 22C56 34 50 48 32 58Z" fill="#ff4f64"/><path d="M32 20C24 22 18 18 16 12C24 8 30 12 32 16C34 12 40 8 48 12C46 18 40 22 32 20Z" fill="#46b85a"/><path d="M22 30v.1M34 28v.1M44 32v.1M28 40v.1M39 42v.1M33 50v.1" stroke="#ffd98a" stroke-width="4" stroke-linecap="round"/>` },
    soup: { cost: 0, food: 40, joy: 0, f: `<path d="M8 32H56C56 48 46 56 32 56S8 48 8 32Z" fill="#5b8cff"/><ellipse cx="32" cy="32" rx="24" ry="8" fill="#ffb052"/><circle cx="24" cy="31" r="3.4" fill="#6fd07f"/><circle cx="36" cy="33" r="3.4" fill="#ff6b4a"/><circle cx="43" cy="30" r="2.6" fill="#6fd07f"/><path d="M24 20C20 15 28 13 24 8M36 20C32 15 40 13 36 8" stroke="#c7d3ee" stroke-width="3.4" fill="none" stroke-linecap="round"/>` },
    pear: { cost: 0, food: 32, joy: 2, f: `<path d="M32 14C42 14 40 26 46 34C54 46 46 58 32 58S10 46 18 34C24 26 22 14 32 14Z" fill="#c6e04a"/><path d="M32 14C32 8 35 6 38 4" stroke="#8a5a2e" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M36 10C42 4 50 6 52 10C46 16 40 14 36 10Z" fill="#46b85a"/><path d="M22 40C21 45 23 49 26 51" stroke="#f1ff9e" stroke-width="4" stroke-linecap="round" fill="none"/>` },
    melon: { cost: 5, food: 36, joy: 10, f: `<path d="M6 24H58C58 42 46 54 32 54S6 42 6 24Z" fill="#3fae5b"/><path d="M11 24H53C53 39 44 48 32 48S11 39 11 24Z" fill="#fff"/><path d="M14 24H50C50 37 42 45 32 45S14 37 14 24Z" fill="#ff5a68"/><path d="M24 31v3M32 35v3M40 31v3" stroke="${INK}" stroke-width="3.6" stroke-linecap="round"/>` },
    donut: { cost: 8, food: 30, joy: 18, f: `<circle cx="32" cy="34" r="24" fill="#e0a15e"/><path d="M8 32C8 18 20 9 32 9S56 18 56 32C54 42 48 38 44 44C38 50 32 42 26 46C18 50 10 42 8 32Z" fill="#ff8fc0"/><circle cx="32" cy="30" r="8" fill="#fff4e4"/><path d="M18 24l4 3M44 20l-3 4M20 38l4 -2M46 34l-5 0M32 14v4" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/>` },
    cake: { cost: 12, food: 40, joy: 24, f: `<path d="M8 30L46 16C54 20 56 26 56 32V52H8Z" fill="#ffe7b8"/><path d="M8 30L46 16C54 20 56 26 56 32Z" fill="#fff"/><path d="M8 40H56" stroke="#ff7a9a" stroke-width="5"/><path d="M8 30H56V34C52 38 48 34 44 38S36 34 32 37S22 34 18 37S10 36 8 34Z" fill="#fff"/><circle cx="40" cy="15" r="7" fill="#ff3f5c"/>` },
    ice: { cost: 10, food: 22, joy: 28, f: `<path d="M18 32L32 62L46 32Z" fill="#e8a860"/><path d="M24 34L38 50M40 34L27 50" stroke="#c98440" stroke-width="3"/><circle cx="24" cy="26" r="13" fill="#ff9fc4"/><circle cx="41" cy="26" r="13" fill="#a8ecd8"/><circle cx="32" cy="14" r="12" fill="#fff3c9"/><circle cx="32" cy="4" r="4" fill="#ff3f5c"/>` },
    sushi: { cost: 15, food: 52, joy: 16, f: `<rect x="8" y="28" width="48" height="26" rx="13" fill="#fff"/><path d="M6 30C10 14 54 14 58 30C54 40 10 40 6 30Z" fill="#ff8a5c"/><path d="M16 22L22 36M29 19L35 37M43 20L48 35" stroke="#ffd2ba" stroke-width="4" stroke-linecap="round"/><rect x="26" y="16" width="12" height="38" rx="3" fill="#2f4a3c"/>` }
  };
  const food = n => `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">${FOOD[n].f}</svg>`;

  // ---------- значки интерфейса (24×24) ----------
  const I = {
    feed: '<path d="M3 11h18c0 5-3.6 9-9 9s-9-4-9-9Z" fill="currentColor"/><path d="M9 7c-1.4-1.6 1.2-2.4 0-4M14 7c-1.4-1.6 1.2-2.4 0-4" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
    wash: '<circle cx="9.5" cy="14" r="6.5" fill="currentColor"/><circle cx="17.5" cy="8" r="4" fill="currentColor" opacity=".75"/><circle cx="18.6" cy="17.6" r="2.4" fill="currentColor" opacity=".6"/><path d="M6.4 12.6c.5-1.3 1.4-2 2.6-2.3" stroke="#fff" stroke-width="1.7" fill="none" stroke-linecap="round"/>',
    play: '<path d="M7 7h10c3 0 5 3 5 7.4 0 4-3.400 4.600-5.200 1.800L16 15H8l-.8 1.200C5.400 19 2 18.400 2 14.400 2 10 4 7 7 7Z" fill="currentColor"/><path d="M8 9.500v4M6 11.500h4" stroke="#fff" stroke-width="1.700" stroke-linecap="round"/><circle cx="15.500" cy="12.500" r="1.200" fill="#fff"/><circle cx="18" cy="10.400" r="1.200" fill="#fff"/>',
    sleep: '<path d="M20 14.600A8.600 8.600 0 1 1 10.200 3.200a7 7 0 0 0 9.800 11.400Z" fill="currentColor"/><path d="M15 3.500h4.500L15 8.500h4.500" stroke="currentColor" stroke-width="1.900" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
    sun: '<circle cx="12" cy="12" r="5" fill="currentColor"/><path d="M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300 19 19M19 5l-1.700 1.700M6.700 17.300 5 19" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
    draw: '<path d="m4 16.500 11-11 4 4-11 11-5 1Z" fill="currentColor"/><path d="m16.500 4 1-1c1-1 4.500 2.500 3.500 3.500l-1 1Z" fill="currentColor" opacity=".7"/>',
    shop: '<path d="M4 9h16l-1.300 11.500H5.300Z" fill="currentColor"/><path d="M8 10V7.500a4 4 0 0 1 8 0V10" stroke="currentColor" stroke-width="2.200" fill="none"/><path d="M12 17.500c-3.400-2-2.500-4.300-1-4.100.6.100 1 .7 1 1 0-.3.4-.9 1-1 1.500-.2 2.400 2.100-1 4.100Z" fill="#fff"/>',
    album: '<path d="M12 21c-1-5-6-4.500-8.500-8C7 11 10.500 13 12 16c0-5-3-6.500-2.500-12C14 6 15 10 13 15c2-3 5-3.500 7.500-2.500C19 16 13.500 16.500 12 21Z" fill="currentColor"/>',
    gear: '<path d="M10.300 2h3.400l.6 2.700 2 .8 2.400-1.500 2.300 2.400-1.400 2.400.8 2 2.600.6v3.300l-2.600.6-.8 2 1.400 2.400-2.300 2.400-2.400-1.500-2 .8-.6 2.600h-3.400l-.6-2.600-2-.8-2.400 1.500L3 19.700l1.400-2.400-.8-2L1 14.700v-3.300l2.600-.6.8-2L3 6.400 5.300 4l2.400 1.500 2-.8Z" fill="currentColor" transform="translate(.5 -.3) scale(.96)"/><circle cx="12" cy="12" r="3.500" fill="#fff"/>',
    coin: '<path d="M12 22C4 17 3 8 9 3c1.500 1 2.300 2 3 3.500C12.700 5 13.500 4 15 3c6 5 5 14-3 19Z" fill="#ff7fae"/><path d="M12 19V10M12 14.500 8.800 11M12 14.500l3.200-3.500" stroke="#ffd3e3" stroke-width="1.700" stroke-linecap="round"/>',
    heart: '<path d="M12 21C1 14 3 4 8.500 4 10.500 4 12 5.700 12 7c0-1.300 1.500-3 3.500-3C21 4 23 14 12 21Z" fill="currentColor"/>',
    plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="3.200" stroke-linecap="round"/>',
    x: '<path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    back: '<path d="M15 5 8 12l7 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    share: '<path d="M12 15V4M7.500 8 12 3.500 16.500 8" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M5 12v7.500h14V12" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    ad: '<rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor"/><path d="m10 9 5 3-5 3Z" fill="#fff"/>',
    ok: '<path d="m5 12.500 4.500 4.500L19 7.500" stroke="currentColor" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    undo: '<path d="M8 5 4 9l4 4M4 9h10a5.500 5.500 0 0 1 0 11H9" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    trash: '<path d="M5 7h14l-1.200 14H6.200Z" fill="currentColor"/><path d="M3.500 6h17M9 5.500V3h6v2.500" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" fill="none"/>',
    lock: '<rect x="4.500" y="10" width="15" height="11" rx="3" fill="currentColor"/><path d="M8 10V7.500a4 4 0 0 1 8 0V10" stroke="currentColor" stroke-width="2.400" fill="none"/>',
    globe: '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="2.200" fill="none"/><path d="M3 12h18M12 3c5 5 5 13 0 18M12 3c-5 5-5 13 0 18" stroke="currentColor" stroke-width="2" fill="none"/>',
    widget: '<rect x="3" y="3" width="8" height="8" rx="2.500" fill="currentColor"/><rect x="13" y="3" width="8" height="8" rx="2.500" fill="currentColor" opacity=".55"/><rect x="3" y="13" width="18" height="8" rx="2.500" fill="currentColor"/>',
    flower: '<g fill="currentColor"><circle cx="12" cy="6" r="4"/><circle cx="17.700" cy="10.100" r="4"/><circle cx="15.500" cy="16.900" r="4"/><circle cx="8.500" cy="16.900" r="4"/><circle cx="6.300" cy="10.100" r="4"/></g><circle cx="12" cy="12" r="3.200" fill="#ffd34d"/>'
  };
  const icon = (n, c) => `<svg class="ic ${c || ''}" viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${I[n]}</svg>`;
  const wear = n => `<svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">${WEAR[n].f()}</svg>`;

  root.Art = { KINDS, STAGES, WEAR, SETS, ROOMS, FOOD, LEAF, pet, seed, room, food, icon, wear, flower, star };
  if (typeof module !== 'undefined') module.exports = root.Art;
})(typeof window !== 'undefined' ? window : globalThis);
