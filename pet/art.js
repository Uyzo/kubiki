// Petwo: графика игры — кто как называется, где лежат картинки, комнаты и их свет, значки. Всё нарисовано гуашью:
// портреты pets/ (scripts/stills.py), комнаты rooms/ (pack-rooms.py), значки, еда и мелочи props/ (paint-icons.py, paint-props.py). Живой зверь — actor.js.
// Сердце из двух половинок: левая — первый хозяин, правая — второй. Половинка горит, когда её хозяин сегодня ухаживал.
(function (root) {
  'use strict';

  // ---------- звери ----------
  // face — где на портрете середина морды, home — в какой комнате его встречают на первом экране
  const KINDS = {
    cat: { name: 'Кошка', coats: { ginger: 0, grey: 200, black: 250, snow: 350 }, face: [.25, .21], home: 'cozy' },
    dog: { name: 'Собака', coats: { golden: 0, black: 250, chocolate: 300 }, face: [.285, .20], home: 'garden' },
    giraffe: { name: 'Жираф', coats: { classic: 0, dark: 300 }, face: [.40, .19], home: 'sakura' }
  };
  const SIZE = [.66, .78, .9, 1]; // малыш → взрослый
  const coatOf = (kind, coat) => { const K = KINDS[kind] || KINDS.cat; return coat in K.coats ? coat : Object.keys(K.coats)[0] };
  const src = (kind, coat) => `pets/${KINDS[kind] ? kind : 'cat'}-${coatOf(kind, coat)}.webp`;
  // o: {kind, coat, stage, mood, dirty} — портрет, который тихо дышит
  function pet(o) {
    const z = SIZE[o.stage == null ? 3 : Math.min(3, o.stage)], one = src(o.kind, o.coat);
    return `<div class="pet m-${o.mood || 'happy'}" style="--z:${z}"><div class="pin"><div class="breath"><img src="${one}" alt="" draggable="false">` + (o.dirty > .35 ? `<i class="mud" style="-webkit-mask-image:url(${one});mask-image:url(${one});opacity:${Math.min(.8, o.dirty)}"></i>` : '') + '</div></div></div>';
  }
  const still = (kind, coat) => `<img class="still" src="${src(kind, coat)}" alt="" draggable="false">`;
  const face = (kind, coat) => { const f = (KINDS[kind] || KINDS.cat).face, p = v => ((v * 2.35 - .5) / 1.35 * 100).toFixed(1) + '%'; return `<i class="ava" style="background-image:url(${src(kind, coat)});background-position:${p(f[0])} ${p(f[1])}"></i>` };

  // ---------- комнаты: 1080×1890, лапы на y = 1610; координаты ниже — 400×700 ----------
  // note — место рисунка от второго хозяина (x, y, размер), sign — рамка на столбике, а не на стене
  // blade — в чём тонут лапы (ворс, трава, песок), tuft и tuftN — цвета днём и ночью, сняты с картинки под лапами
  // light — как комната красит зверя: day и night [цвет, сила], rim [цвет, сила, откуда свет: 1 слева, -1 справа] — край шерсти ночью, shade — насколько ночью видна тень
  // bug — кого зверь ловит, когда один
  const ROOMS = {
    cozy: { cost: 0, note: [276, 152, 84], bug: 'fly', tuft: ['#cdbfa6', '#dccfb8', '#e9dfca', '#bcae96', '#f1e8d6'], tuftN: ['#615f81', '#696686', '#7b7390', '#57557a', '#857b98'], light: { day: ['rgb(255,196,120)', .07], night: ['rgb(38,34,104)', .30], rim: ['rgb(255,206,150)', .55, 1], shade: .9 } },
    garden: { cost: 200, note: [112, 300, 78], sign: 1, bug: 'fly', blade: 'grass', tuft: ['#7ba459', '#8db05f', '#9cbb66', '#acc771', '#6c9850'], tuftN: ['#2b4452', '#314c59', '#395461', '#415e6c', '#4c6c7a'], light: { day: ['rgb(238,226,120)', .07], night: ['rgb(26,42,92)', .36], rim: ['rgb(196,220,255)', .75, 1], shade: .8 } },
    beach: { cost: 350, note: [178, 310, 80], sign: 1, bug: 'fly', blade: 'sand', tuft: ['#dec39d', '#e5cba5', '#ead3ad', '#edd7b1', '#d3b48c'], tuftN: ['#535883', '#565b89', '#585e8e', '#5f669a', '#4a4f7b'], light: { day: ['rgb(255,206,130)', .09], night: ['rgb(46,46,118)', .34], rim: ['rgb(206,216,255)', .62, -1], shade: .8 } },
    winter: { cost: 500, note: [204, 312, 76], sign: 1, bug: 'flake', blade: 'rug', tuft: ['#84adab', '#98bcb5', '#aacac1', '#76a3a2', '#bcd6cc'], tuftN: ['#2f446d', '#364b77', '#3f5381', '#475c8c', '#556799'], light: { day: ['rgb(196,196,240)', .10], night: ['rgb(34,44,120)', .32], rim: ['rgb(204,216,255)', .62, -1], shade: .8 } },
    sakura: { cost: 550, note: [104, 318, 80], sign: 1, bug: 'petal', blade: 'grass', tuft: ['#93b66d', '#9ec075', '#acc97c', '#c2d68b', '#84a862'], tuftN: ['#324c5e', '#385367', '#405b71', '#4a657f', '#56708f'], light: { day: ['rgb(255,200,206)', .08], night: ['rgb(48,40,112)', .34], rim: ['rgb(236,206,255)', .62, -1], shade: .8 } }
  };
  const roomSrc = (name, t) => `rooms/${ROOMS[name] ? name : 'cozy'}-${t === 'night' ? 'night' : 'day'}.webp`, thumb = name => `rooms/t-${name}.webp`;
  const room = (name, t) => `<svg class="room ${t || 'day'}" viewBox="0 0 400 700" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><image href="${roomSrc(name, t)}" width="400" height="700" preserveAspectRatio="xMidYMid slice"/></svg>`;

  // ---------- еда (порядок — как на листе props/food.webp) ----------
  const FOOD = {
    berry: { cost: 0, food: 28, joy: 4 }, soup: { cost: 0, food: 40, joy: 0 }, pear: { cost: 0, food: 32, joy: 2 }, melon: { cost: 5, food: 36, joy: 10 },
    donut: { cost: 8, food: 30, joy: 18 }, cake: { cost: 12, food: 40, joy: 24 }, ice: { cost: 10, food: 22, joy: 28 }, sushi: { cost: 15, food: 52, joy: 16 }
  };

  // ---------- значки: нарисованные (props/ui.webp), а крестик, плюс и стрелки — линией ----------
  const I = {
    plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="3.200" stroke-linecap="round"/>',
    x: '<path d="m6 6 12 12M18 6 6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
    back: '<path d="M15 5 8 12l7 7" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    undo: '<path d="M8 5 4 9l4 4M4 9h10a5.500 5.500 0 0 1 0 11H9" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>',
    share: '<path d="M12 15V4M7.500 8 12 3.500 16.500 8" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M5 12v7.500h14V12" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
  };
  const PIC = ['feed', 'wash', 'play', 'sleep', 'sun', 'heart', 'heartoff', 'gold', 'coin', 'gear', 'draw', 'album', 'shop', 'sound', 'bell', 'globe', 'phone', 'mail', 'lock', 'bin', 'widget', 'door', 'gift', 'tv', 'tag', 'home', 'ok', 'hug', 'kiss', 'miss', 'strong', 'gcatch', 'ghop', 'gpairs'];
  const pic = (n, c) => `<i class="ic pic ${c || ''}" aria-hidden="true" style="background-position:${(PIC.indexOf(n) * 100 / (PIC.length - 1)).toFixed(3)}% 0"></i>`;
  const snack = n => `<i class="snack" style="background-position:${(Object.keys(FOOD).indexOf(n) * 100 / 7).toFixed(3)}% 0"></i>`;
  const icon = (n, c) => PIC.includes(n) ? pic(n, c) : `<svg class="ic ${c || ''}" viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">${I[n]}</svg>`;
  // половинки нарисованного сердца: left/right — чья горит
  const hh = (l, r, c) => `<i class="hh ${c || ''}" aria-hidden="true">${pic(l ? 'heart' : 'heartoff', 'lh')}${pic(r ? 'heart' : 'heartoff', 'rh')}</i>`;
  const half = (on, right) => right ? hh(0, on) : hh(on, 0), pair = (l, r) => hh(l, r, 'pair');

  root.Art = { KINDS, SIZE, ROOMS, FOOD, pet, still, face, half, pair, src, coatOf, room, roomSrc, thumb, snack, icon, hh };
  if (typeof module !== 'undefined') module.exports = root.Art;
})(typeof window !== 'undefined' ? window : globalThis);
