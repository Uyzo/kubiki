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
  // нарисованные гуашью: в комнате живёт actor.js, здесь неподвижный портрет и место лица на нём
  const PAINTED = { 'cat-ginger': [.134, .087] };
  const HALF = 'M0 34C-16 22 -34 8 -34 -10C-34 -30 -8 -36 0 -16Z';
  // сердце из двух половинок: левая — первый хозяин, правая — второй
  function heart(l, r) {
    const id = 'h' + (++uid), g = (n, a, b) => `<linearGradient id="${id}${n}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
    const half = (on, f) => `<path d="${HALF}" transform="scale(${f} 1)" fill="url(#${id}${on ? 'a' : 'b'})" stroke="${on ? '#8e0f35' : '#6f7885'}" stroke-width="2"/>`;
    return `<svg class="heart ${l && r ? 'full' : ''}" viewBox="-46 -46 92 92" xmlns="http://www.w3.org/2000/svg"><defs>${g('a', '#ff7d9b', '#d0143f')}${g('b', '#eef1f5', '#a3acb8')}</defs><circle cy="-31" r="8" fill="none" stroke="#d9a632" stroke-width="4"/>${half(l, 1)}${half(r, -1)}<path d="M0 -14V32" stroke="#fff" stroke-width="${l && r ? 0 : 2.5}" opacity=".8"/>${l ? '<path d="M-26 -12C-25 -20 -19 -24 -13 -23" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".75"/>' : ''}</svg>`;
  }
  // половинки нарисованного сердца: left/right — чья горит
  const hh = (l, r, c) => `<i class="hh ${c || ''}" aria-hidden="true">${pic(l ? 'heart' : 'heartoff', 'lh')}${pic(r ? 'heart' : 'heartoff', 'rh')}</i>`;
  const half = (on, right) => right ? hh(0, on) : hh(on, 0), pair = (l, r) => hh(l, r, 'pair');
  // o: {kind, coat, stage, mood, l, r, dirty, still}
  function pet(o) {
    const K = KINDS[o.kind] || KINDS.cat, c = coatOf(o.kind, o.coat), z = SIZE[o.stage == null ? 3 : Math.min(3, o.stage)], art = PAINTED[o.kind + '-' + c], clip = CLIP[o.mood || 'happy'], one = src(o.kind, c), t = (Art.tags && Art.tags[o.kind] && Art.tags[o.kind][clip]) || K.tag;
    return `<div class="pet m-${o.mood || 'happy'}" style="--z:${z}"><div class="pin"><img src="${o.still || art ? one : src(o.kind, c, clip)}" onerror="this.onerror=null;this.src='${one}'" alt="" draggable="false">` +
      (o.dirty > .35 ? `<i class="mud" style="-webkit-mask-image:url(${one});mask-image:url(${one});opacity:${Math.min(.8, o.dirty)}"></i>` : '') +
      (o.l == null || art ? '' : `<span class="tag" style="left:${t[0] * 100}%;top:${t[1] * 100}%">${heart(o.l, o.r)}</span>`) + '</div></div>';
  }
  const still = (kind, coat) => `<img class="still" src="${src(kind, coat)}" alt="" draggable="false">`;
  const face = (kind, coat) => { const f = PAINTED[kind + '-' + coatOf(kind, coat)] || (KINDS[kind] || KINDS.cat).face; return `<i class="ava" style="background-image:url(${src(kind, coat)});background-position:${f[0] * 100}% ${f[1] * 70}%"></i>` };


  // ---------- комнаты: кадры из Blender (pet-app/blend/rooms.py), день и ночь; координаты 400×700, пол с y≈465 ----------
  // tuft — цвета ворса или травы, в которых утопают лапы
  // note — место рисунка от второго хозяина (x, y, размер), sign — рамка на столбике, а не на стене
  const ROOMS = {
    cozy: { cost: 0, note: [276, 180, 84], tuft: ['#cdbfa6', '#dccfb8', '#e9dfca', '#bcae96', '#f1e8d6'] },
    garden: { cost: 200, note: [290, 236, 80], sign: 1, tuft: ['#5d7a2c', '#6f8f35', '#4c6824', '#86a548', '#7b9a3e'] },
    beach: { cost: 350, note: [288, 230, 80], sign: 1 },
    winter: { cost: 500, note: [276, 180, 84], tuft: ['#b9b2ab', '#cbc5bf', '#d9d4ce', '#a8a19b', '#e2ded9'] },
    sakura: { cost: 550, note: [32, 236, 80], sign: 1, tuft: ['#6d8a3a', '#7d9c45', '#5b7630', '#93af5a', '#88a550'] }
  };
  const roomSrc = (name, t) => `rooms/${ROOMS[name] ? name : 'cozy'}-${t === 'night' ? 'night' : 'day'}.webp`;
  const room = (name, t) => `<svg class="room ${t || 'day'}" viewBox="0 0 400 700" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><image href="${roomSrc(name, t)}" width="400" height="700" preserveAspectRatio="xMidYMid slice"/></svg>`;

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
    album: '<path d="M2.500 12.200 12 3.500l9.500 8.700" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M5 12.500 12 6l7 6.500V21H5Z" fill="currentColor"/><path d="M12 18.800c-3.400-2-2.700-4.600-1.100-4.600.6 0 1.100.5 1.100 1 0-.5.5-1 1.100-1 1.600 0 2.300 2.600-1.100 4.600Z" fill="#fff"/>',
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
    sound: '<path d="M4 9.500h3.500L13 5v14l-5.500-4.500H4Z" fill="currentColor"/><path d="M16 9c1.600 1.600 1.600 4.400 0 6M18.500 6.500c3 3 3 8 0 11" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" fill="none"/>',
    flower: '<g fill="currentColor"><circle cx="12" cy="6" r="4"/><circle cx="17.700" cy="10.100" r="4"/><circle cx="15.500" cy="16.900" r="4"/><circle cx="8.500" cy="16.900" r="4"/><circle cx="6.300" cy="10.100" r="4"/></g><circle cx="12" cy="12" r="3.200" fill="#ffd34d"/>'
  };
  // нарисованные гуашью значки (props/ui.webp, props/food.webp — pet-app/scripts/paint-icons.py), остальные — линией
  const PIC = ['feed', 'wash', 'play', 'sleep', 'sun', 'heart', 'heartoff', 'gold', 'coin', 'gear', 'draw', 'album', 'shop'], pic = (n, c) => `<i class="ic pic ${c || ''}" style="background-position:${(PIC.indexOf(n) * 100 / (PIC.length - 1)).toFixed(3)}% 0"></i>`;
  const snack = n => `<i class="snack" style="background-position:${(Object.keys(FOOD).indexOf(n) * 100 / 7).toFixed(3)}% 0"></i>`;
  const icon = (n, c) => PIC.includes(n) ? pic(n, c) :  `<svg class="ic ${c || ''}" viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${I[n]}</svg>`;

  root.Art = { KINDS, SIZE, ROOMS, FOOD, pet, still, face, heart, half, pair, src, coatOf, room, roomSrc, food, snack, icon, hh };
  if (typeof module !== 'undefined') module.exports = root.Art;
})(typeof window !== 'undefined' ? window : globalThis);
