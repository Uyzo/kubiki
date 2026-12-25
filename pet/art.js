// Petwo: вся графика игры — питомцы, наряды, комнаты, еда и значки. Рисуется кодом (SVG), картинок-исходников нет.
// На ошейнике сердце из двух половинок: левая — первый хозяин, правая — второй. Половинка горит, когда её хозяин сегодня ухаживал.
(function (root) {
  'use strict';
  const INK = '#2b2140';
  let uid = 0;

  // ---------- звери: кадры нарисованы в Blender (pet-app/blend), здесь только показ ----------
  // Анимации: pets/<зверь>-<окрас>-<клип>.webp, неподвижный кадр: pets/<зверь>-<окрас>.webp
  const KINDS = {
    cat: { name: 'Кошка', coats: { ginger: 0, grey: 200, black: 250, snow: 350 }, tag: [.483, .553], face: [.5, .30] },
    dog: { name: 'Собака', coats: { golden: 0, black: 250, chocolate: 300 }, tag: [.486, .50], face: [.5, .24] },
    giraffe: { name: 'Жираф', coats: { classic: 0, dark: 300 }, tag: [.415, .575], face: [.42, .27] }
  };
  const CLIP = { happy: 'idle', ok: 'idle', joy: 'joy', kiss: 'joy', eat: 'eat', hungry: 'sad', sad: 'sad', sleep: 'sleep' };
  const SIZE = [.66, .78, .9, 1]; // малыш → взрослый
  const coatOf = (kind, coat) => { const K = KINDS[kind] || KINDS.cat; return coat in K.coats ? coat : Object.keys(K.coats)[0] };
  const src = (kind, coat, clip) => `pets/${KINDS[kind] ? kind : 'cat'}-${coatOf(kind, coat)}${clip ? '-' + clip : ''}.webp`;
  const HALF = 'M0 34C-16 22 -34 8 -34 -10C-34 -30 -8 -36 0 -16Z';
  // сердце из двух половинок: левая — первый хозяин, правая — второй
  function heart(l, r) {
    const id = 'h' + (++uid), g = (n, a, b) => `<linearGradient id="${id}${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
    const half = (on, f) => `<path d="${HALF}" transform="scale(${f} 1)" fill="url(#${id}${on ? 'a' : 'b'})" stroke="${on ? '#8e0f35' : '#6f7885'}" stroke-width="2"/>`;
    return `<svg class="heart ${l && r ? 'full' : ''}" viewBox="-46 -46 92 92" xmlns="http://www.w3.org/2000/svg"><defs>${g('a', '#ff7d9b', '#d0143f')}${g('b', '#eef1f5', '#a3acb8')}</defs><circle cy="-31" r="8" fill="none" stroke="#d9a632" stroke-width="4"/>${half(l, 1)}${half(r, -1)}<path d="M0 -14V32" stroke="#fff" stroke-width="${l && r ? 0 : 2.5}" opacity=".8"/>${l ? '<path d="M-26 -12C-25 -20 -19 -24 -13 -23" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/>' : ''}</svg>`;
  }
  const half = (on, right) => `<svg viewBox="-38 -40 76 80"><path d="M0 34C-16 22 -34 8 -34 -10C-34 -30 -8 -36 0 -16C8 -36 34 -30 34 -10C34 8 16 22 0 34Z" fill="#e3e8ee"/><path d="${HALF}" transform="scale(${right ? -1 : 1} 1)" fill="${on ? '#e8274f' : '#b4bdc9'}"/></svg>`;
  // o: {kind, coat, stage, mood, l, r, dirty, still}
  function pet(o) {
    const K = KINDS[o.kind] || KINDS.cat, c = coatOf(o.kind, o.coat), z = SIZE[o.stage == null ? 3 : Math.min(3, o.stage)], clip = CLIP[o.mood || 'happy'], one = src(o.kind, c), t = (Art.tags && Art.tags[o.kind] && Art.tags[o.kind][clip]) || K.tag;
    return `<div class="pet m-${o.mood || 'happy'}" style="--z:${z}"><div class="pin"><img src="${o.still ? one : src(o.kind, c, clip)}" onerror="this.onerror=null;this.src='${one}'" alt="" draggable="false">` +
      (o.dirty > .35 ? `<i class="mud" style="-webkit-mask-image:url(${one});mask-image:url(${one});opacity:${Math.min(.8, o.dirty)}"></i>` : '') +
      (o.l == null ? '' : `<span class="tag" style="left:${t[0] * 100}%;top:${t[1] * 100}%">${heart(o.l, o.r)}</span>`) + '</div></div>';
  }
  const still = (kind, coat) => `<img class="still" src="${src(kind, coat)}" alt="" draggable="false">`;
  const face = (kind, coat) => { const f = (KINDS[kind] || KINDS.cat).face; return `<i class="ava" style="background-image:url(${src(kind, coat)});background-position:${f[0] * 100}% ${f[1] * 70}%"></i>` };

  function flower(x, y, r, col, core) { let p = ''; for (let i = 0; i < 6; i++) p += `<ellipse cx="0" cy="${-r * .62}" rx="${r * .4}" ry="${r * .52}" transform="rotate(${i * 60})" fill="${col}"/>`; return `<g transform="translate(${x} ${y})">${p}<circle r="${r * .36}" fill="${core}"/></g>` }
  function star(x, y, r, col) { let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI * i / 5 - Math.PI / 2, q = i % 2 ? r * .46 : r; d += (i ? 'L' : 'M') + (x + Math.cos(a) * q).toFixed(1) + ' ' + (y + Math.sin(a) * q).toFixed(1) } return `<path d="${d}Z" fill="${col}"/>` }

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
    winter: { cost: 500, note: [268, 178, 88], f: (t, g) => grad(g, '#7c4a3a', '#9a5f47') + `<rect width="400" height="700" fill="url(#${g})"/>` + [60, 130, 200, 270, 340, 410].map(y => `<path d="M0 ${y}H400" stroke="#5e3528" stroke-width="7" opacity=".6"/>`).join('') + win(48, 160, 144, 150, t, '#f3e3cf') + `<path d="M48 318H192" stroke="#fff" stroke-width="16" stroke-linecap="round"/>` +
      `<path d="M0 96C60 136 120 136 200 100S340 136 400 92" fill="none" stroke="#2f7a4c" stroke-width="10" stroke-linecap="round"/>` + [[40, 118, '#ffd34d'], [100, 130, '#ff6b6b'], [160, 118, '#59c3ff'], [240, 112, '#ffd34d'], [300, 126, '#ff6b6b'], [360, 114, '#59c3ff']].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="9" fill="${p[2]}"/><circle cx="${p[0]}" cy="${p[1]}" r="18" fill="${p[2]}" opacity=".25"/>`).join('') +
      `<rect y="470" width="400" height="230" fill="#b87850"/><path d="M0 530H400M0 600H400" stroke="#935a38" stroke-width="5" opacity=".6"/><ellipse cx="200" cy="560" rx="176" ry="54" fill="#fff"/><ellipse cx="200" cy="560" rx="176" ry="54" fill="none" stroke="#e3edf8" stroke-width="10" stroke-dasharray="2 16" stroke-linecap="round"/>` +
      `<g transform="translate(346 474)"><path d="M0 -150L44 -86H26L58 -40H-58L-26 -86H-44Z" fill="#2f8a57"/><rect x="-10" y="-40" width="20" height="34" fill="#6b3e2b"/>${star(0, -152, 14, '#ffd34d')}<circle cx="-14" cy="-86" r="6" fill="#ff6b6b"/><circle cx="16" cy="-66" r="6" fill="#59c3ff"/><circle cx="-24" cy="-52" r="6" fill="#ffd34d"/></g>` },
    space: { cost: 800, note: [40, 196, 88], f: (t, g) => grad(g, '#140f3d', '#4a2f86') + `<rect width="400" height="700" fill="url(#${g})"/>` + stars(80, 460) + `<circle cx="300" cy="190" r="58" fill="#ffb067"/><path d="M250 162C276 172 326 172 352 164M244 196C276 208 330 206 357 198" stroke="#ff8a4c" stroke-width="10" fill="none" stroke-linecap="round"/><ellipse cx="300" cy="192" rx="98" ry="20" fill="none" stroke="#ffe2b8" stroke-width="8" transform="rotate(-16 300 192)" stroke-dasharray="210 74" stroke-dashoffset="-8"/>` +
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
    coin: '<circle cx="12" cy="12" r="10" fill="#ffc83d"/><circle cx="12" cy="12" r="7.800" fill="#f5a81c"/><g fill="#fff3cf"><ellipse cx="12" cy="14.300" rx="3.300" ry="2.700"/><circle cx="8.300" cy="11.200" r="1.400"/><circle cx="10.700" cy="9" r="1.500"/><circle cx="13.400" cy="9" r="1.500"/><circle cx="15.700" cy="11.200" r="1.400"/></g>',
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

  root.Art = { KINDS, SIZE, ROOMS, FOOD, pet, still, face, heart, half, src, coatOf, room, food, icon };
  if (typeof module !== 'undefined') module.exports = root.Art;
})(typeof window !== 'undefined' ? window : globalThis);
