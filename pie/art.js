// Pie or Lie: вся графика рисуется кодом (SVG). Герои — ожившая еда с ярмарки, броски, карты, пирогомёт.
(function (root) {
  'use strict';
  const K = '#2a1330'; // общий тёмный контур
  const o = `stroke="${K}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
  const thin = `stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none"`;
  // тело, место глаз [x, y, расстояние, размер], место рта [x, y]
  const HERO = {
    crumb: { name: 'Crumb', e: [60, 62, 17, 9], m: [60, 84], b: `<path d="M22 46C8 40 10 16 34 16h52c24 0 26 24 12 30v62q0 10-10 10H32q-10 0-10-10z" fill="#d98a3d" ${o}/><path d="M30 44c-10-6-6-20 6-20h48c12 0 16 14 6 20v62q0 5-5 5H35q-5 0-5-5z" fill="#ffe2a8"/><path d="M40 32h10M74 100h8M38 102h5" ${thin} opacity=".25"/>` },
    dill: { name: 'Dill', e: [60, 54, 15, 9], m: [60, 76], b: `<path d="M60 8c24 0 34 22 34 50s-8 62-34 62-34-34-34-62S36 8 60 8z" fill="#5fae3b" ${o}/><path d="M78 16c10 10 12 26 12 42s-6 50-24 58c22-2 28-34 28-58 0-20-5-36-16-42z" fill="#3f8a2b" opacity=".6"/><g fill="#c9ec7a"><circle cx="40" cy="30" r="4"/><circle cx="82" cy="38" r="3.5"/><circle cx="36" cy="92" r="4"/><circle cx="76" cy="100" r="4"/><circle cx="58" cy="106" r="3"/><circle cx="62" cy="20" r="3"/></g><path d="M60 8c-2-6 4-8 8-6" ${thin}/>` },
    yolko: { name: 'Yolko', e: [60, 58, 16, 9], m: [60, 78], b: `<path d="M60 14c22 0 36 34 36 58 0 12-6 20-14 24H38c-8-4-14-12-14-24 0-24 14-58 36-58z" fill="#fffaf0" ${o}/><path d="M74 20c12 12 18 34 18 50 0 10-4 18-10 24 20-10 20-54-8-74z" fill="#e9d6c0"/><path d="M24 90h72l-6 18q-2 8-10 8H40q-8 0-10-8z" fill="#ee4266" ${o}/><path d="M24 90h72" ${thin}/><circle cx="60" cy="103" r="4" fill="#fff"/><circle cx="42" cy="103" r="3" fill="#fff"/><circle cx="78" cy="103" r="3" fill="#fff"/>` },
    onny: { name: 'Onny', e: [60, 68, 16, 9], m: [60, 88], b: `<path d="M52 24C46 12 48 6 44 2M60 22V2M68 24c6-10 4-16 10-20" stroke="#4e9a3a" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M60 18c6 12 42 18 42 56 0 30-20 44-42 44S18 104 18 74c0-38 36-44 42-56z" fill="#a14fb8" ${o}/><path d="M60 22c-20 18-30 34-30 54M60 22c20 18 30 34 30 54" ${thin} opacity=".3"/><path d="M84 46c12 10 14 22 12 36-2 18-14 30-28 34 22-2 34-18 34-42 0-14-8-22-18-28z" fill="#6d2c86" opacity=".6"/>` },
    sprinks: { name: 'Sprinks', e: [60, 46, 17, 9], m: [60, 92], b: `<circle cx="60" cy="66" r="50" fill="#e0a35a" ${o}/><path d="M60 20c26 0 44 18 45 42 0 10-8 6-12 14s-12 2-16 12-14 2-20 10-14-6-20-8-6-12-14-14-8-8-8-14c1-24 19-42 45-42z" fill="#ff86b8" ${o}/><circle cx="60" cy="70" r="12" fill="#0e8c8c" ${o}/><g stroke-width="5" stroke-linecap="round"><path d="M34 40l5-4" stroke="#ffd447"/><path d="M84 34l5 5" stroke="#4fd0e0"/><path d="M92 62l1 6" stroke="#fff"/><path d="M27 62l5 3" stroke="#4fd0e0"/><path d="M58 28h6" stroke="#fff"/></g>` },
    moka: { name: 'Moka', e: [58, 74, 15, 9], m: [58, 94], b: `<path d="M90 50c20-4 22 36 2 42" ${o.replace('4', '9')} fill="none"/><path d="M36 50L24 40l8-6 10 6z" fill="#b9c4cc" ${o}/><path d="M34 60h50l8 50q0 8-8 8H34q-8 0-8-8z" fill="#cfd8de" ${o}/><path d="M36 30h46l2 30H34z" fill="#e6ecef" ${o}/><path d="M34 30h50l-8-10H42z" fill="#b9c4cc" ${o}/><circle cx="59" cy="14" r="6" fill="#ee4266" ${o}/><path d="M74 62l8 50h-12z" fill="#8c9ba6" opacity=".5"/>` },
    chedda: { name: 'Chedda', e: [56, 74, 16, 9], m: [56, 96], b: `<path d="M10 60L88 20q18 14 20 40z" fill="#ffe27a" ${o}/><path d="M10 60h98v48q0 8-8 8H18q-8 0-8-8z" fill="#ffc22e" ${o}/><g fill="#d98a12"><circle cx="94" cy="78" r="7"/><circle cx="20" cy="104" r="5"/><circle cx="88" cy="104" r="5"/><ellipse cx="74" cy="44" rx="8" ry="5"/></g>` },
    bao: { name: 'Bao', e: [60, 70, 18, 9], m: [60, 90], b: `<path d="M60 14c8 14 50 22 50 62 0 26-20 40-50 40S10 102 10 76c0-40 42-48 50-62z" fill="#fff6ea" ${o}/><path d="M60 16c-4 14-16 20-24 30M60 16c4 14 16 20 24 30M60 18v26" ${thin} opacity=".45"/><path d="M96 56c10 26-2 48-34 58 34 0 48-14 48-38 0-8-6-16-14-20z" fill="#e8cfc0" opacity=".8"/><g fill="#ff9fb0" opacity=".8"><ellipse cx="28" cy="84" rx="8" ry="5"/><ellipse cx="92" cy="84" rx="8" ry="5"/></g>` },
    samsa: { name: 'Samsa', e: [60, 76, 16, 9], m: [60, 97], b: `<path d="M60 12q6 0 10 8l42 82q6 14-10 14H18q-16 0-10-14l42-82q4-8 10-8z" fill="#e39a3b" ${o}/><path d="M74 28l36 74q4 12-10 12H82q14-26-8-86z" fill="#b86c1c" opacity=".55"/><path d="M36 50l14 8M84 50l-14 8M22 104q38-14 76 0" ${thin} opacity=".45"/><g fill="#fff3cf"><ellipse cx="58" cy="32" rx="3" ry="2"/><ellipse cx="66" cy="42" rx="3" ry="2"/><ellipse cx="52" cy="46" rx="3" ry="2"/><ellipse cx="60" cy="56" rx="3" ry="2"/></g>` },
    avo: { name: 'Avo', e: [60, 44, 14, 8], m: [60, 61], b: `<path d="M60 8c18 0 24 18 28 36s14 24 14 42c0 20-18 32-42 32S18 106 18 86c0-18 10-24 14-42S42 8 60 8z" fill="#33691e" ${o}/><path d="M60 16c12 0 17 14 21 32 4 16 13 24 13 38 0 16-14 24-34 24S26 102 26 86c0-14 9-22 13-38 4-18 9-32 21-32z" fill="#dff08c"/><circle cx="60" cy="88" r="16" fill="#9a5a2b" ${o}/><circle cx="54" cy="82" r="4" fill="#d9a066"/>` },
    king: { name: 'King Cake', e: [60, 80, 16, 9], m: [60, 98], b: `<path d="M38 30l-4-22 14 10L60 2l12 16 14-10-4 22z" fill="#ffd447" ${o}/><path d="M22 60q0-30 38-30t38 30v48q0 10-10 10H32q-10 0-10-10z" fill="#8a4a2c" ${o}/><path d="M22 60q0-30 38-30t38 30v-4q-6 10-13 0-6 12-13 0-6 10-12 0-6 10-12 0-7 12-13 0-7 10-13 0z" fill="#fff" ${o}/><path d="M24 113h72" stroke="#ff86b8" stroke-width="6"/><circle cx="60" cy="20" r="4" fill="#ee4266"/>` }
  };
  function eyes(h, mood) {
    const [x, y, d, r] = h.e, L = x - d, R = x + d, dot = (cx, dx, dy, pr) => `<circle cx="${cx}" cy="${y}" r="${r}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${cx + dx}" cy="${y + dy}" r="${pr}" fill="${K}"/><circle cx="${cx + dx + 1.5}" cy="${y + dy - 1.8}" r="1.6" fill="#fff"/>`;
    const lid = (cx, k) => `<path d="M${cx - r - 1} ${y - 1}a${r + 1} ${r + 1} 0 0 1 ${2 * r + 2} 0z" fill="${K}" opacity="${k}"/>`;
    const brow = (cx, a) => `<path d="M${cx - 9} ${y - r - 6 + a}L${cx + 9} ${y - r - 6 - a}" stroke="${K}" stroke-width="4.5" stroke-linecap="round"/>`;
    if (mood === 'happy') return [L, R].map(c => `<path d="M${c - r} ${y + 3}q${r} ${-r - 6} ${2 * r} 0" stroke="${K}" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('');
    if (mood === 'shock') return [L, R].map(c => `<circle cx="${c}" cy="${y}" r="${r + 3}" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="${c}" cy="${y}" r="2.6" fill="${K}"/>`).join('');
    if (mood === 'smug') return dot(L, 3, 2, 4.5) + dot(R, 3, 2, 4.5) + lid(L, 1) + lid(R, 1) + brow(R, 4);
    if (mood === 'worry') return dot(L, -2, 2, 3.4) + dot(R, -2, 2, 3.4) + brow(L, 4) + brow(R, -4) + `<path d="M${R + 18} ${y - 14}q7 10 0 13-7-3 0-13z" fill="#6fd3f0" stroke="${K}" stroke-width="2"/>`;
    if (mood === 'angry') return dot(L, 2, 1, 4.5) + dot(R, -2, 1, 4.5) + brow(L, -5) + brow(R, 5);
    if (mood === 'think') return dot(L, 3, -4, 4.2) + dot(R, 3, -4, 4.2) + brow(R, 3);
    return dot(L, 0, 0, 4.5) + dot(R, 0, 0, 4.5);
  }
  function mouth(h, mood) {
    const [x, y] = h.m, p = d => `<path d="${d}" stroke="${K}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    if (mood === 'happy') return `<path d="M${x - 12} ${y - 4}h24q-2 15-12 15t-12-15z" fill="#7b1430" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><path d="M${x - 6} ${y + 6}q6-4 12 0-2 5-6 5t-6-5z" fill="#ff7d93"/>`;
    if (mood === 'shock') return `<ellipse cx="${x}" cy="${y + 2}" rx="7" ry="9" fill="#7b1430" stroke="${K}" stroke-width="3.5"/>`;
    if (mood === 'smug') return p(`M${x - 9} ${y + 1}q12 6 18-5`);
    if (mood === 'worry') return p(`M${x - 11} ${y + 3}q4-6 8 0t7 0 7-1`);
    if (mood === 'angry') return `<path d="M${x - 13} ${y - 3}h26v9h-26z" fill="#fff" stroke="${K}" stroke-width="3.5" stroke-linejoin="round"/><path d="M${x - 4} ${y - 3}v9M${x + 5} ${y - 3}v9" stroke="${K}" stroke-width="2"/>`;
    if (mood === 'think') return p(`M${x - 5} ${y}h11`);
    return p(`M${x - 9} ${y - 1}q9 8 18 0`);
  }
  // клякса на лице: цвет от броска
  function splat(h, c) {
    const x = h.e[0], y = (h.e[1] + h.m[1]) / 2;
    return `<g transform="translate(${x} ${y})"><path d="M0-40c10 0 8 9 17 8s15-3 18 6-7 9-1 17 14 10 8 19-13 1-17 9 1 24-6 24-5-14-12-15-8 16-15 13 1-17-8-20-16 6-21-3 7-10 7-18-12-12-6-20 14 1 20-5 6-15 16-15z" fill="${c}" ${o}/><path d="M-14-22q10-8 22-2" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/><circle cx="-13" cy="-3" r="6" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="14" cy="-5" r="6" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="-13" cy="-2" r="2.4" fill="${K}"/><circle cx="14" cy="-4" r="2.4" fill="${K}"/></g>`;
  }
  function hero(id, mood, sp) {
    const h = HERO[id] || HERO.crumb;
    return `<svg viewBox="0 0 120 124" class="hero" aria-hidden="true">${h.b}${eyes(h, sp ? 'shock' : mood)}${sp ? '' : mouth(h, mood)}${sp ? splat(h, sp) : ''}</svg>`;
  }

  // броски: что прилетает в пойманного. c — цвет кляксы, w — слово на экране
  const THROW = {
    pie: { name: 'Cream Pie', c: '#fff6e6', w: 'SPLAT!', s: `<path d="M10 56h80l-10 26q-2 6-9 6H29q-7 0-9-6z" fill="#d98a3d" ${o}/><path d="M6 56q0-12 14-10 0-16 18-12 8-18 26-8 16-4 16 12 16 4 14 18z" fill="#fffaf0" ${o}/><circle cx="52" cy="22" r="9" fill="#ee4266" ${o}/><path d="M34 58v22M50 58v24M66 58v22" ${thin} opacity=".35"/>` },
    cherry: { name: 'Cherry Bomb Pie', c: '#e0284f', w: 'SPLOOSH!', s: `<path d="M10 54h80l-10 28q-2 6-9 6H29q-7 0-9-6z" fill="#e0a04a" ${o}/><ellipse cx="50" cy="52" rx="42" ry="15" fill="#c21e44" ${o}/><g fill="#ff5d7f" ${o}><circle cx="32" cy="46" r="10"/><circle cx="54" cy="40" r="11"/><circle cx="72" cy="48" r="9"/></g><path d="M54 30q4-14 16-18" ${thin}/>` },
    fish: { name: 'Fresh Fish', c: '#8fd3e8', w: 'SLAP!', s: `<path d="M8 50q28-34 60-6l22-18q-6 24 2 46L68 58Q36 84 8 50z" fill="#4fb0d0" ${o}/><path d="M16 54q24 18 50 2" stroke="#d8f3fb" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="26" cy="45" r="6" fill="#fff" stroke="${K}" stroke-width="3"/><circle cx="26" cy="45" r="2" fill="${K}"/><path d="M42 36q8 14 0 28" ${thin}/>` },
    melon: { name: 'Watermelon', c: '#ff5c6c', w: 'CRUNCH!', s: `<path d="M8 34q42 66 84 0z" fill="#2f8f46" ${o}/><path d="M18 34q32 48 64 0z" fill="#ff5c6c"/><path d="M8 34h84" ${thin}/><g fill="${K}"><ellipse cx="38" cy="44" rx="2.5" ry="4"/><ellipse cx="50" cy="50" rx="2.5" ry="4"/><ellipse cx="62" cy="44" rx="2.5" ry="4"/></g>` },
    slime: { name: 'Slime Bucket', c: '#8be04e', w: 'GLOOP!', s: `<path d="M20 40h60l-8 44q-1 6-8 6H36q-7 0-8-6z" fill="#9aa9b5" ${o}/><path d="M14 40q0-14 20-12 6-16 22-10 18-6 20 10 14 2 10 14-4 8-8 0-2 26-10 24t-6-22q-6 8-10 0-4 18-11 14t-4-16q-10 10-23-2z" fill="#8be04e" ${o}/>` },
    jelly: { name: 'Jellyfish', c: '#c79bff', w: 'BZZZT!', s: `<path d="M16 50q0-38 34-38t34 38q-8 8-14 0-6 8-13 0-7 8-14 0-7 8-13 0-7 8-14 0z" fill="#b57bff" ${o}/><path d="M26 58q-6 14 2 30M42 58q8 14 0 32M58 58q-8 14 2 32M74 58q8 12 0 28" stroke="#8a4fe0" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="40" cy="36" r="4" fill="${K}"/><circle cx="60" cy="36" r="4" fill="${K}"/><path d="M30 26q6-8 14-8" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".7"/>` },
    cow: { name: 'Flying Cow', c: '#ffffff', w: 'MOOO!', s: `<path d="M18 40q0-10 12-10h42q14 0 14 14v18q0 10-12 10H30q-12 0-12-10z" fill="#fff" ${o}/><path d="M44 30h18q4 16-8 16T44 30zM70 58h16v6q0 8-10 8-8-4-6-14z" fill="${K}"/><path d="M28 72v14M40 72v14M66 72v14M78 72v14" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M4 34q0-12 14-12t14 12v14q0 8-14 8T4 48z" fill="#fff" ${o}/><path d="M6 46q12-6 24 0v4q0 6-12 6T6 50z" fill="#ff9fb0" ${o}/><path d="M6 24L0 14M30 24l6-10" ${thin}/><circle cx="12" cy="34" r="2.6" fill="${K}"/><circle cx="24" cy="34" r="2.6" fill="${K}"/>` },
    piano: { name: 'Grand Piano', c: '#34364a', w: 'PLONK!', s: `<path d="M8 44q0-26 30-30 24-2 28 16 20 2 26 14v14H8z" fill="#34364a" ${o}/><path d="M8 56h84v14H8z" fill="#fff" ${o}/><path d="M20 56v14M32 56v14M44 56v14M56 56v14M68 56v14M80 56v14" ${thin}/><path d="M17 56v8M29 56v8M53 56v8M65 56v8M77 56v8" stroke="${K}" stroke-width="6"/><path d="M18 70v18M82 70v18M50 70v18" stroke="${K}" stroke-width="7" stroke-linecap="round"/><path d="M20 36q4-12 18-14" stroke="#8b8fb0" stroke-width="5" fill="none" stroke-linecap="round"/>` },
    disco: { name: 'Disco Ball', c: '#ffd447', w: 'BOOGIE!', s: `<path d="M50 4v14" ${thin}/><circle cx="50" cy="54" r="36" fill="#b8c7f0" ${o}/><path d="M16 42h68M14 56h72M18 70h64M50 18q-26 36 0 72M50 18q26 36 0 72M50 18v72" ${thin} opacity=".5"/><g fill="#ff86b8"><path d="M30 44h12v11H30zM60 58h12v11H60z"/></g><path d="M58 44h12v11H58zM34 58h12v11H34z" fill="#ffd447"/><path d="M28 34l6-8" stroke="#fff" stroke-width="6" stroke-linecap="round"/>` }
  };
  const thr = id => `<svg viewBox="0 0 100 100" class="thr" aria-hidden="true">${(THROW[id] || THROW.pie).s}</svg>`;

  // значки карт. Форма у каждой своя, чтобы их различали и без цвета
  const ICON = {
    cherry: `<path d="M18 26Q20 12 34 6 32 18 33 25" ${thin}/><path d="M34 6q8-4 10 3-6 4-10-3z" fill="#5fae3b" stroke="${K}" stroke-width="2"/><circle cx="15" cy="33" r="10" fill="#ee4266" ${o}/><circle cx="33" cy="34" r="10" fill="#ee4266" ${o}/><path d="M10 29q2-3 5-3M28 30q2-3 5-3" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    lemon: `<path d="M6 25q3-2 4-6Q18 8 30 12q5 1 9 7 1 4 5 6-4 2-5 6-9 11-21 7-5-2-8-7-1-4-4-6z" fill="#ffd62e" ${o}/><path d="M15 22q4-6 10-6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="29" cy="28" r="1.5" fill="#c79a00"/><circle cx="23" cy="31" r="1.5" fill="#c79a00"/>`,
    berry: `<circle cx="25" cy="27" r="17" fill="#4a62d8" ${o}/><path d="M25 9l3 6 7-1-3 6 4 5-7 0-4 6-4-6-7 0 4-5-3-6 7 1z" fill="#2b3a94" stroke="${K}" stroke-width="2" stroke-linejoin="round"/><path d="M13 31q2 7 8 9" stroke="#a9b8ff" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    gold: `<path d="M25 4l6 13 14 1.5-10.5 9.5 3 14L25 35l-12.5 7 3-14L5 18.5 19 17z" fill="#ffb800" ${o}/><path d="M18 21l5-1 2-5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
    flip: `<path d="M10 22a15 15 0 0 1 28-4M40 28a15 15 0 0 1-28 4" stroke="${K}" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M41 8v13H28zM9 42V29h13z" fill="#0e8c8c" ${o}/>`,
    peek: `<path d="M4 25q21-26 42 0-21 26-42 0z" fill="#fff" ${o}/><circle cx="25" cy="25" r="8.5" fill="#0e8c8c" ${o}/><circle cx="25" cy="25" r="3" fill="${K}"/>`,
    swap: `<path d="M8 40h34l-3-13H11z" fill="#e6ecef" ${o}/><path d="M12 27q-6-3-3-10 3-5 9-3 3-9 12-7 8 1 8 8 6 0 6 6-1 6-6 6z" fill="#fff" ${o}/><path d="M18 33h14" ${thin}/>`
  };
  const icon = id => `<svg viewBox="0 0 50 50" class="ic" aria-hidden="true">${ICON[id]}</svg>`;
  root.ART = { HERO, THROW, hero, thr, icon, ink: K };
})(typeof window !== 'undefined' ? window : globalThis);
