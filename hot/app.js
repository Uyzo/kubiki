// Hot Four: главный экран, столы, подарок, колесо, облик, правила, итог партии
(function (root) {
  'use strict';
  const M = root.META, A = root.ART, S = root.SND, G = root.GAME, L = root.LIVE, K = root.PACKS, N = root.NET, Mo = root.Monet, T = (k, v) => root.T(k, v), $ = id => document.getElementById(id), esc = G.esc, num = G.num, KEY = 'hot.v1', now = () => Date.now();
  let P; try { P = Object.assign(M.fresh(now()), JSON.parse(localStorage.getItem(KEY) || '{}')) } catch (_) { P = M.fresh(now()) }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)) } catch (_) {} };
  if (!P.nick) P.nick = nick(); P.alb = P.alb || {}; P.albr = P.albr || {}; P.dust = P.dust || 0; save(); S.set(!!P.snd);
  function nick() { return 'Player ' + (10000000 + Math.floor(Math.random() * 9e7)) }
  const coin = n => `<span class="cn">${A.I.coin}${num(n)}</span>`, gem = n => `<span class="cn gm">${A.I.gem}${num(n)}</span>`, layer = () => $('layer');

  // ---- окна
  function sheet(title, html, cls) {
    const d = document.createElement('div'); d.className = 'veil'; d.innerHTML = `<section class="sheet ${cls || ''}" role="dialog" aria-label="${esc(title)}"><header><h2>${title}</h2><button class="rb" data-x aria-label="${T('Close')}">${A.I.x}</button></header><div class="bd">${html}</div></section>`;
    d.close = () => { d.remove(); if (d.onclose) d.onclose() }; d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-x]')) { S.play('tap'); d.close() } }); layer().append(d); return d;
  }
  function toast(t) { document.querySelectorAll('.toast').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = t; document.body.append(d); setTimeout(() => d.remove(), 2200) }
  function rain(from, kind) { // монеты летят в кошелёк
    const a = from.getBoundingClientRect(), q = $(kind === 'gems' ? 'gp' : 'cp'); if (!q || $('home').hidden) return; const b = q.getBoundingClientRect(); S.play('coin');
    for (let i = 0; i < 9; i++) { const d = document.createElement('i'); d.className = 'fly'; d.innerHTML = kind === 'gems' ? A.I.gem : A.I.coin; d.style.left = a.left + a.width / 2 - 13 + 'px'; d.style.top = a.top + a.height / 2 - 13 + 'px'; document.body.append(d);
      const x = b.left - a.left - a.width / 2 + 20, y = b.top - a.top - a.height / 2 + 14, sx = (Math.random() - .5) * 120, sy = (Math.random() - .5) * 90;
      if (d.animate) d.animate([{ transform: 'none' }, { transform: `translate(${sx}px,${sy}px)`, offset: .3 }, { transform: `translate(${x}px,${y}px) scale(.6)` }], { duration: 620 + i * 45, easing: 'cubic-bezier(.4,0,.5,1)', fill: 'forwards' }).onfinish = () => d.remove(); else d.remove() }
  }
  const left = ms => { const s = Math.ceil(ms / 1000), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? h + ':' + String(m).padStart(2, '0') : m + ':' + String(s % 60).padStart(2, '0') };

  // ---- главный экран
  let tick = 0;
  function home() {
    const t = M.table(P.table) || M.TABLES[1];
    $('home').innerHTML = `<div class="top"><button class="me" id="me"><span class="av" style="background:${A.heroBg(P.hero)}">${A.hero(P.hero, 'happy')}</span><span class="nk"><b>${esc(P.nick)}</b><small>${T('Wins')}: ${P.wins}</small></span></button><button class="pill" id="cp">${A.I.coin}<b>${num(P.coins)}</b></button><button class="pill" id="gp">${A.I.gem}<b>${num(P.gems)}</b></button><button class="rb" id="set" aria-label="${T('Settings')}">${A.I.gear}</button></div>
<div class="show"><div class="fan">${[[0, 'n', 4], [3, 'p2', 0], [-1, 'heat', 0], [1, 'n', 4], [2, 'ice', 0]].map((c, i) => `<i style="--i:${i - 2}">${A.face({ s: c[0], k: c[1], n: c[2] })}</i>`).join('')}</div><h1 class="logo" aria-label="Hot Four"><span>HOT</span><span>FOUR</span></h1>
<div class="side l"><button id="lg0"><span>${A.I.cup}</span><b>${T('League')}</b></button><button id="al0"><span>${A.I.album}</span><b>${T('Album')}</b></button></div><div class="side r"><button id="ev0"><span>${A.I.event}</span><b>${T('Event')}</b></button><button id="su0" hidden><span>${A.I.party}</span><b></b></button></div></div>
<div class="tables" id="tables">${M.TABLES.map(x => { const ok = M.can(P, x); return `<button class="tb-c t-${x.id} ${x.id === t.id ? 'on' : ''} ${ok ? '' : 'no'}" data-t="${x.id}"><span class="fl">${A.I.flame}</span><b>${T(x.name)}</b><em>${x.stake ? A.I.coin + num(x.stake) : T('free')}</em><small>${ok ? T('up to ×{n}', { n: M.capFor(x, [P.coins]) }) : A.I.lock + T('from {n}', { n: num(x.need) })}</small></button>` }).join('')}</div>
<div class="prow"><button class="fr" id="fr">${A.I.friends}<span>${T('Friends')}</span></button><button class="play" id="play">${A.I.play}<span>${T('Play')}</span></button></div>
<nav class="nav"><button id="gift"><span>${GIFT}</span><b id="gl"></b></button><button id="wheel"><span>${WH}</span><b>${T('Wheel')}</b></button><button id="shop"><span>${A.I.shop}</span><b>${T('Shop')}</b></button><button id="look"><span>${A.hero('owl', 'idle')}</span><b>${T('Looks')}</b></button></nav>`;
    $('me').onclick = profile; $('set').onclick = settings; $('cp').onclick = () => earn(); $('gp').onclick = $('shop').onclick = () => shop(); $('lg0').onclick = league; $('al0').onclick = () => album(); $('ev0').onclick = $('su0').onclick = events; $('fr').onclick = friends; $('gift').onclick = takeGift; $('wheel').onclick = wheel; $('look').onclick = () => looks('hero'); $('play').onclick = () => play();
    $('tables').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; const x = M.table(b.dataset.t); S.play('tap'); if (!M.can(P, x)) return toast(T('You need {n} coins for this table', { n: num(x.need) })); P.table = x.id; save(); $('tables').querySelectorAll('button').forEach(q => q.classList.toggle('on', q === b)) };
    const on = $('tables').querySelector('.on'); if (on) $('tables').scrollLeft = on.offsetLeft - ($('tables').clientWidth - on.offsetWidth) / 2;
    dots(); clearInterval(tick); tick = setInterval(dots, 1000);
  }
  function dots() { const g = $('gl'); if (!g) return; const l = M.giftLeft(P, now()), s = M.spins(P, now()); g.textContent = l ? left(l) : T('Gift'); $('gift').classList.toggle('dot', !l); $('wheel').classList.toggle('dot', s.free || !!(sup() && sup().id === 'spin')); $('al0').classList.toggle('dot', L.claims(P, L.themeId(now())) > 0); $('ev0').classList.toggle('dot', L.evReady(P, now()) > 0); const u = sup(), z = $('su0'); z.hidden = !u; if (u) z.querySelector('b').textContent = left(u.end - now()) }
  const sup = () => L.sup(P, now());
  const GIFT = '<svg viewBox="0 0 100 100"><rect x="14" y="42" width="72" height="46" rx="8" fill="#e01e5a"/><rect x="8" y="28" width="84" height="22" rx="7" fill="#ff6b9d"/><path d="M42 28h16v60H42z" fill="#ffd95c"/><path d="M50 28C30 28 22 8 36 8c10 0 14 20 14 20s4-20 14-20c14 0 6 20-14 20z" fill="none" stroke="#ffd95c" stroke-width="8" stroke-linejoin="round"/></svg>';
  const SEG = ['#ff8a00', '#e01e5a', '#4b34dd', '#0a9f88', '#d4418e', '#7a3ff2', '#ffb300'];
  const WH = `<svg viewBox="0 0 100 100">${SEG.map((c, i) => { const a = i / 7 * 6.283 - 1.571, b = (i + 1) / 7 * 6.283 - 1.571; return `<path d="M50 50L${50 + 42 * Math.cos(a)} ${50 + 42 * Math.sin(a)}A42 42 0 0 1 ${50 + 42 * Math.cos(b)} ${50 + 42 * Math.sin(b)}z" fill="${c}"/>` }).join('')}<circle cx="50" cy="50" r="42" fill="none" stroke="#ffe9a8" stroke-width="7"/><circle cx="50" cy="50" r="10" fill="#fff"/></svg>`;

  function takeGift() { const l = M.giftLeft(P, now()); if (l) return toast(T('Next gift in {t}', { t: left(l) })); const n = M.gift(P, now()); save(); rain($('gift'), 'coins'); toast('+' + coin(n)); setTimeout(() => { if (!$('home').hidden) home() }, 700) }

  // ---- ролик: в пробе вместо него заглушка, настоящий AdMob подключится в приложении
  function ad(done) {
    if (Mo.native()) return Mo.rewarded().then(ok => ok ? done(true) : toast(T('No ad right now, try a little later')));
    const d = document.createElement('div'); let n = 3; d.className = 'adv'; d.innerHTML = `<div>${A.I.play}<h2>${T('An ad will play here')}</h2><p>${T('Trial version: just wait')}</p><b>${n}</b></div>`; document.body.append(d);
    const t = setInterval(() => { if (--n) { d.querySelector('b').textContent = n; return } clearInterval(t); d.remove(); done(true) }, 1000);
  }
  function earn() {
    const t = M.topTable(P), n = M.adsLeft(P, now()), d = sheet(T('More coins'), `<div class="rowb"><span class="ic">${A.I.play}</span><p><b>+${coin(t.ad)}</b><small>${T('Ads left today: {n}', { n })}</small></p><button class="go" id="ea" ${n ? '' : 'disabled'}>${T('Watch')}</button></div><div class="rowb"><span class="ic">${GIFT}</span><p><b>+${coin(M.GIFT)}</b><small>${T('Every 4 hours')}</small></p></div><div class="rowb"><span class="ic">${WH}</span><p><b>${T('Wheel')}</b><small>${T('Free spin every day')}</small></p></div><div class="rowb"><span class="ic">${A.I.cup}</span><p><b>+${coin(M.FIRST_WIN)}</b><small>${T('First win of the day')}</small></p></div>`);
    d.querySelector('#ea').onclick = () => ad(ok => { if (ok) { const c = M.adCoins(P, t, now()), it = Math.random() < .5 ? L.sticker(P, now()) : null; save(); d.close(); home(); if (c) toast('+' + coin(c) + (it ? item(it) : '')) } });
  }

  // ---- колесо: шансы подписаны
  function wheel() {
    const W = M.WHEEL, n = W.length, pt = (r, a) => { const q = a * Math.PI / 180; return [(100 + r * Math.sin(q)).toFixed(1), (100 - r * Math.cos(q)).toFixed(1)] }, st = 360 / n;
    const svg = `<svg viewBox="0 0 200 200">${W.map((w, i) => { const a = pt(92, i * st - st / 2), b = pt(92, i * st + st / 2); return `<path d="M100 100L${a}A92 92 0 0 1 ${b}z" fill="${SEG[i]}"/><g transform="rotate(${i * st} 100 100)"><g transform="translate(87 14)">${(w.gems ? A.I.gem : A.I.coin).replace('<svg', '<svg width="26" height="26" style="width:26px;height:26px"')}</g><text x="100" y="56" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="Rubik,sans-serif">${w.gems || w.coins}</text></g>` }).join('')}<circle cx="100" cy="100" r="93" fill="none" stroke="#ffe9a8" stroke-width="6"/><circle cx="100" cy="100" r="15" fill="#fff"/></svg>`;
    const d = sheet(T('Wheel'), `<p class="note">${T('Every daily spin also gives an album item')}</p><div class="wh"><i class="ptr"></i><div class="disc">${svg}</div></div><div class="spin"></div><details><summary>${T('Chances')}</summary><div class="odds">${W.slice().sort((a, b) => b.p - a.p).map(w => `<span>${w.gems ? gem(w.gems) : coin(w.coins)}<b>${w.p}%</b></span>`).join('')}</div></details>`, 'ctr'), disc = d.querySelector('.disc'), bt = d.querySelector('.spin'); let rot = 0, busy = false;
    const draw = () => { const s = M.spins(P, now()), u = sup(); if (!s.free && u && u.id === 'spin') { bt.innerHTML = `<button class="go big">${T('Extra spin')} · ${u.left}</button>`; bt.querySelector('button').onclick = () => { if (!busy) go(true) }; return } bt.innerHTML = s.free ? `<button class="go big">${T('Spin for free')}</button>` : s.ad ? `<button class="go big">${A.I.play}${T('One more for an ad')}</button>` : `<p>${T('Come back tomorrow for a new spin')}</p>`; const b = bt.querySelector('button'); if (b) b.onclick = () => { if (!busy) s.free ? go() : ad(ok => ok && go()) } };
    const go = extra => { const w = extra ? L.supSpin(P, now()) : M.spin(P, now()); if (!w) return draw(); const it = extra ? null : L.sticker(P, now()); busy = true; save(); bt.innerHTML = '<p>…</p>'; rot = Math.ceil(rot / 360) * 360 + 360 * 5 - w.i * st + (Math.random() - .5) * st * .7; disc.style.transform = `rotate(${rot}deg)`; let k = 0; const tk = setInterval(() => { S.play('tick'); if (++k > 22) clearInterval(tk) }, 130); setTimeout(() => { busy = false; S.play('win'); toast('+' + (w.gems ? gem(w.gems) : coin(w.coins)) + (it ? item(it) : '')); draw(); home() }, 3700) };
    draw();
  }

  // ---- облик
  const LN = { hero: 'Heroes', back: 'Card backs', felt: 'Tables' }, NM = { fox: 'Fox', panda: 'Panda', owl: 'Owl', cat: 'Cat', frog: 'Frog', bear: 'Bear', tiger: 'Tiger', robot: 'Robot', flame: 'Flame', wave: 'Wave', leaf: 'Leaf', moon: 'Moon', gold: 'Gold', crown: 'Crown', dusk: 'Dusk', forest: 'Forest', ocean: 'Ocean', ruby: 'Ruby', space: 'Space' };
  function looks(kind) {
    const d = sheet(T('Looks'), '<div class="tabs"></div><div class="grid"></div>'), q = s => d.querySelector(s), pic = id => kind === 'hero' ? `<span class="av" style="background:${A.heroBg(id)}">${A.hero(id, P.hero === id ? 'happy' : 'idle')}</span>` : kind === 'back' ? `<span class="bk1">${A.back(id)}</span>` : `<span class="fl1 f-${id}"></span>`;
    const draw = () => { q('.tabs').innerHTML = Object.keys(LN).map(k => `<button data-k="${k}" class="${k === kind ? 'on' : ''}">${T(LN[k])}</button>`).join('') + gem(P.gems); q('.grid').innerHTML = Object.keys(M.LOOKS[kind]).concat(P.own.filter(x => x.startsWith(kind + ':') && !(x.slice(kind.length + 1) in M.LOOKS[kind])).map(x => x.slice(kind.length + 1))).map(id => { const o = M.owns(P, kind, id), u = P[kind] === id; return `<button data-i="${id}" class="${u ? 'on' : ''}">${pic(id)}<b>${NM[id] ? T(NM[id]) : pname(K.get(id.slice(2)))}</b><small>${u ? T('In use') : o ? T('Choose') : gem(M.price(kind, id))}</small></button>` }).join('') };
    d.onclose = home; d.addEventListener('click', e => { const k = e.target.closest('[data-k]'), i = e.target.closest('[data-i]'); if (k) { kind = k.dataset.k; S.play('tap'); return draw() } if (!i) return; const id = i.dataset.i;
      if (!M.owns(P, kind, id)) { if (!i.classList.contains('ask')) { if (P.gems < M.price(kind, id)) { S.play('no'); return toast(T('Not enough diamonds')) } S.play('tap'); draw(); const b = q(`[data-i="${id}"]`); b.classList.add('ask'); b.querySelector('small').innerHTML = T('Buy for {n}?', { n: gem(M.price(kind, id)) }); return } if (!M.buy(P, kind, id)) return; S.play('coin') } else S.play('tap');
      P[kind] = id; save(); draw() }); draw();
  }

  // ---- профиль, карточка соперника, настройки, правила
  function profile() {
    const d = sheet(T('Your profile'), `<div class="pf"><span class="av big" style="background:${A.heroBg(P.hero)}">${A.hero(P.hero, 'happy')}</span><label>${T('Your name')}<input id="nk" maxlength="16" value="${esc(P.nick)}" autocomplete="off" spellcheck="false"></label></div><div class="stats"><span><b>${num(P.games)}</b>${T('Matches')}</span><span><b>${num(P.wins)}</b>${T('Wins')}</span><span><b>${num(P.best)}</b>${T('Best win')}</span><span><b>×${P.bestx}</b>${T('Best heat')}</span></div>`);
    const i = d.querySelector('#nk'); i.onkeydown = e => { if (e.key === 'Enter') i.blur() }; d.onclose = () => { const v = i.value.replace(/[<>\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim(); if (v.length > 1) P.nick = v; save(); home() };
  }
  function seat(p) { const d = sheet(esc(p.name), `<div class="pf"><span class="av big" style="background:${A.heroBg(p.hero)}">${A.hero(p.hero, 'idle')}</span><p>${p.bot ? T('This seat is played by the computer. A real player can take it in the next match.') : T('A real player')}</p></div>${!p.bot && tab ? `<button class="soft wide" id="rp">${T('Report this name')}</button>` : ''}`); const b = d.querySelector('#rp'); if (b) b.onclick = () => { tab.report(p.seat); d.close(); toast(T('Thanks, we will check it')) } }
  function settings() {
    const Q = root.I18N, d = sheet(T('Settings'), `<button class="rowb" id="sn"><p><b>${T('Sound and vibration')}</b></p><i class="sw ${P.snd ? 'on' : ''}"></i></button><label class="rowb"><p><b>${T('Language')}</b></p><select id="lg">${Object.keys(Q.LANGS).filter(Q.has).map(c => `<option value="${c}" ${c === Q.lang ? 'selected' : ''}>${Q.LANGS[c]}</option>`).join('')}</select></label><button class="rowb" id="rl"><p><b>${T('Rules')}</b></p></button>${Mo.native() ? `<button class="rowb" id="rs"><p><b>${T('Restore purchases')}</b></p></button>` : ''}<button class="rowb" id="tm"><p><b>${T('Terms and privacy')}</b></p></button><p class="note">${T('Coins and diamonds are only for play: they cannot be cashed out.')}</p>`);
    d.querySelector('#tm').onclick = terms; const rs = d.querySelector('#rs'); if (rs) rs.onclick = async () => { let k = 0; for (const id of await Mo.restore()) { const p = L.PRODUCTS.find(x => x.id === id); if (p && p.once && L.grant(P, id)) k++ } save(); toast(T(k ? 'Purchases are back' : 'Nothing to restore')) };
    d.querySelector('#sn').onclick = e => { P.snd = P.snd ? 0 : 1; save(); S.set(!!P.snd); d.querySelector('.sw').classList.toggle('on', !!P.snd); S.play('tap') }; d.querySelector('#rl').onclick = () => { d.close(); rules() }; d.querySelector('#lg').onchange = e => Q.set(e.target.value, () => { d.close(); home() });
  }
  function rules() {
    const c = (s, k, n) => `<span class="mc">${A.face({ s, k, n: n || 0 })}</span>`, r = (a, b) => `<div class="ru"><span>${a}</span><p>${b}</p></div>`;
    sheet(T('Rules'), `<p>${T('Get rid of all your cards first and take the bank.')}</p>` + r(c(0, 'n', 4) + c(2, 'n', 4), T('Put a card of the same suit or the same number. No match: take one card.')) + r(c(0, 'n', 6) + c(1, 'n', 6) + c(3, 'n', 6), T('Combo: same numbers drop together in one move. Three or more double the bank.')) + r(c(-1, 'heat'), T('Heat doubles the bank and keeps the suit. It fits any card.')) + r(c(1, 'ice') + c(1, 'turn'), T('Freeze skips the next player. Reverse changes the direction.')) + r(c(2, 'p2') + c(-1, 'p3'), T('The next player takes cards or answers with another plus. The pluses add up.')) + r(c(-1, 'mix'), T('Fits any card and lets you pick the suit.')) + r(`<b class="lastc">${T('LAST!')}</b>`, T('Press it when one card is left. Whoever forgets and gets caught takes 2 cards.')) + r(A.I.coin, T('Second place pays half of the stake, third pays one, fourth pays one and a half, times the heat.')) + `<p class="note">${T('Empty seats are taken by computer players.')}</p>`);
  }

  // ---- партия
  const HS = Object.keys(M.LOOKS.hero), sleep = ms => new Promise(r => setTimeout(r, ms)); let mates = null;
  function bots(t, seed) { const r = M.seedOf ? root.HOT.rng(seed) : Math.random, h = HS.filter(x => x !== P.hero); return [1, 2, 3].map(() => ({ name: 'Player ' + (10000000 + Math.floor(r() * 9e7)), hero: h.splice(Math.floor(r() * h.length), 1)[0], bot: true, level: t.level })) }
  const face1 = p => `<span class="av" style="background:${A.heroBg(p.hero)}">${A.hero(p.hero, 'idle')}</span><b>${esc(p.name)}</b>`; let tab = null;
  function seek() { // окно поиска: живых ждём несколько секунд, пустые места занимает компьютер, об этом написано
    const d = document.createElement('div'); d.className = 'veil seek'; d.innerHTML = `<div class="sk"><h2>${T('Gathering the table')}</h2><div class="four"><i></i><i></i><i></i><i></i></div><p>${T('Empty seats are taken by computer players')}</p><button class="soft" data-c>${T('Cancel')}</button></div>`;
    d.off = false; d.close = () => { d.off = true; d.remove(); if (tab) { tab.leave(); tab = null } home() }; d.querySelector('[data-c]').onclick = d.close; const q = d.querySelectorAll('.four i'); let was = '';
    d.fill = ps => { const k = JSON.stringify(ps); if (k === was) return; was = k; q.forEach((e, i) => { const p = ps[i], on = e.classList.contains('in'); e.innerHTML = p ? face1(p) : ''; e.classList.toggle('in', !!p); if (p && !on && i) S.play('pick') }) }; layer().innerHTML = ''; layer().append(d); return d;
  }
  async function play(same) {
    let t = M.table(P.table); if (!M.can(P, t)) { t = M.topTable(P); P.table = t.id; save() } S.wake(); S.play('tap'); clearInterval(tick); const seed = Math.floor(Math.random() * 2 ** 31);
    if (N.on()) {
      const d = seek(); mates = null; d.fill([{ name: P.nick, hero: P.hero }]); const t0 = Date.now(); let x = null;
      try { x = tab = await N.find(P, t.id); if (d.off) { x.leave(); tab = null; return } } catch (_) {}
      while (x && !x.dead && Date.now() - t0 < 16000) { const q = x.st; if (!q) break; if (q.playing) { if (d.off) return; return live(x) } d.fill([{ name: P.nick, hero: P.hero }].concat(q.seats.filter(z => z.seat !== q.me).map(z => ({ name: z.name, hero: z.hero })))); const k = q.seats.length, dt = Date.now() - t0; if (k > 1 && (k === 4 || dt > 3500)) { try { await x.start() } catch (_) {} } else if (k < 2 && dt > (root.HOT_SEEK || 6000)) break; await sleep(300); if (d.off) return }
      if (x) x.leave(); tab = null; if (d.off) return; mates = bots(t, seed); d.fill([{ name: P.nick, hero: P.hero }].concat(mates)); await sleep(700); if (d.off) return;
    } else if (!same || !mates) { mates = bots(t, seed); const d = seek(), me = { name: P.nick, hero: P.hero }; for (let i = 0; i < 4; i++) { d.fill([me].concat(mates.slice(0, i))); await sleep(i < 3 ? 420 + Math.random() * 380 : 600); if (d.off) return } }
    mates.forEach(b => b.level = t.level); begin(t, seed, M.capFor(t, [P.coins]), [{ name: P.nick, hero: P.hero }].concat(mates), 0, null);
  }
  let cur = null;
  function begin(t, seed, cap, players, me, net) {
    cur = { t, players, me }; layer().innerHTML = ''; G.start({ table: t, seed, cap, players, me, net, wallet: P.coins, back: P.back, felt: P.felt, teach: P.games < 2, onSeat: seat, onQuit: quit, onEnd: (R, g, st) => end(t, R, g, st) });
  }
  // живой стол: места с сервера, пустые заполняет компьютер, одинаково на всех телефонах
  function live(x) {
    const q = x.st, t = M.table(q.tbl), r = root.HOT.rng(q.seed), used = q.seats.map(z => z.hero), h = HS.filter(z => !used.includes(z)), ps = [0, 1, 2, 3].map(i => { const z = q.seats.find(y => y.seat === i); return z ? { name: z.name, hero: HS.includes(z.hero) ? z.hero : 'fox', seat: i } : { name: 'Player ' + (10000000 + Math.floor(r() * 9e7)), hero: h.splice(Math.floor(r() * h.length), 1)[0] || 'robot', bot: true, level: t.level, seat: i } });
    tab = x; x.onLost = () => { if (tab === x) { tab = null; if (!G.g || !G.g.over) { G.stop(); home(); toast(T('The table is closed')) } } }; begin(t, q.seed, M.capFor(t, [q.floor]), ps, q.me, x.play());
  }

  // ---- стол по приглашению
  const URL0 = 'https://uyzo.github.io/kubiki/hot/';
  function friends(code) {
    if (!N.on()) return sheet(T('Friends'), `<p>${T('Tables with friends will open once the server is on. Until then you can play against computer players.')}</p>`);
    const d = sheet(T('Play with friends'), `<button class="go big wide" id="mk">${T('Open a table')}</button><p class="note">${T('You get a code and a link for up to three friends.')}</p><div class="join"><input id="cd" maxlength="6" placeholder="${T('Table code')}" autocapitalize="off" autocomplete="off" spellcheck="false" value="${typeof code === 'string' ? N.code(code) : ''}"><button class="go" id="jn">${T('Join')}</button></div>`), busy = f => async () => { if (d.b) return; d.b = 1; try { await f() } catch (_) { toast(T('No connection, try again')) } d.b = 0 };
    d.querySelector('#mk').onclick = busy(async () => { const x = await N.create(P, M.can(P, M.table(P.table)) ? P.table : M.topTable(P).id); d.remove(); lobby(x) });
    d.querySelector('#jn').onclick = busy(async () => { const c = N.code(d.querySelector('#cd').value); if (c.length < 6) return toast(T('The code has six characters')); const x = await N.join(c, P); if (typeof x === 'number') return toast(T({ '-1': 'No table with this code', '-2': 'The table is full', '-3': 'A match is on, try again in a minute' }[x])); d.remove(); lobby(x) });
  }
  function lobby(x) {
    tab = x; if ($('home').hidden) { G.stop(); home() } layer().innerHTML = ''; const url = URL0 + '?t=' + x.id, d = sheet(T('Play with friends'), `<div class="code"><small>${T('Table code')}</small><b>${x.id}</b><button class="go" id="sh">${T('Invite')}</button></div><div class="four"><i></i><i></i><i></i><i></i></div><div class="tables pickt"></div><div class="spin"></div><p class="note">${T('Empty seats are taken by computer players')}</p>`); let tbl = null, was = '';
    d.onclose = () => { x.onChange = null; x.leave(); if (tab === x) tab = null };
    d.querySelector('#sh').onclick = async () => { const text = T('Join my table in Hot Four! Code: {c}', { c: x.id }), sh = Mo.plug('Share'); try { if (sh) await sh.share({ title: 'Hot Four', text, url }); else { await navigator.clipboard.writeText(text + ' ' + url); toast(T('Copied')) } } catch (_) {} };
    const draw = q => {
      if (!d.isConnected) return; if (q.playing) { x.onChange = null; d.onclose = null; d.remove(); return live(x) }
      const k = JSON.stringify([q.seats, q.host, tbl, x.trouble]); if (k === was) return; was = k; d.querySelectorAll('.four i').forEach((e, i) => { const z = q.seats.find(y => y.seat === i); e.className = z ? 'in' : ''; e.innerHTML = z ? face1(z) : '' });
      const poor = Math.min(...q.seats.map(z => z.wallet)), host = q.me === q.host, fit = M.TABLES.filter(t => poor >= t.need); if (!tbl || !fit.some(t => t.id === tbl)) tbl = (fit.find(t => t.id === q.tbl) || fit[fit.length - 1]).id;
      d.querySelector('.pickt').innerHTML = host ? M.TABLES.map(t => `<button class="tb-c t-${t.id} ${t.id === tbl ? 'on' : ''} ${fit.includes(t) ? '' : 'no'}" data-t="${t.id}"><b>${T(t.name)}</b><em>${t.stake ? A.I.coin + num(t.stake) : T('free')}</em></button>`).join('') : '';
      d.querySelector('.spin').innerHTML = host ? `<button class="go big" id="st" ${q.seats.length < 2 ? 'disabled' : ''}>${T('Start')}</button>` : `<p>${T('Waiting for the host to start')}</p>`; const b = d.querySelector('#st'); if (b) b.onclick = () => x.start(tbl).catch(() => toast(T('No connection, try again')));
    };
    d.querySelector('.pickt').onclick = e => { const b = e.target.closest('[data-t]'); if (b && !b.classList.contains('no')) { tbl = b.dataset.t; draw(x.st) } else if (b) toast(T('Someone at the table has too few coins for it')) };
    x.onLost = () => { if (d.isConnected) { d.onclose = null; d.remove(); tab = null; toast(T('The table is closed')) } }; x.onChange = draw; draw(x.st);
  }
  function quit(stop) {
    const t = cur.t, g = G.g, x = g ? g.x : 1, lose = t.stake ? Math.min(P.coins, Math.round(1.5 * t.stake * x)) : 0;
    const d = sheet(T('Leave the match?'), `<p>${lose ? T('You get the last place: {n} coins', { n: '−' + num(lose) }) : T('Nothing is lost at this table.')}</p><div class="two"><button class="soft" data-x>${T('Stay')}</button><button class="bad" id="lv">${T('Leave')}</button></div>`, 'ctr');
    d.querySelector('#lv').onclick = () => { if (G.g !== g || (g && g.over)) return d.close(); P.coins -= lose; P.games++; mates = null; save(); if (tab) { tab.leave(); tab = null } stop(); home() };
  }
  function end(t, R, g, st) {
    const me = cur.me, ps = cur.players, r = M.settle(P, t, R, me, now()), z = L.after(P, r, st || L.tally(), now()); r.fell = t.stake > 0 && P.coins < t.need; score(r.cups + z.cups); save(); S.play(r.won ? 'win' : 'lose'); if (r.won) S.buzz([40, 40, 40, 40, 120]); if (tab) tab.done();
    const gain = i => t.stake ? (i === R.winner ? Math.round(3 * t.stake * R.x * (1 - M.FEE)) : -Math.round(R.share[i] * t.stake * R.x)) : 0;
    const d = document.createElement('div'); d.className = 'veil end ' + (r.won ? 'w' : 'l'); const am = i => { const n = i === me ? r.gain : gain(i); return n ? `<em class="${n > 0 ? 'p' : 'm'}">${n > 0 ? '+' : '−'}${num(Math.abs(n))}</em>` : '<em></em>' };
    d.innerHTML = `<div class="eb">${r.won ? `<div class="conf">${Array.from({ length: 26 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 9) * .13}s;--c:${SEG[i % 7]};--r:${(i * 53) % 360}deg"></i>`).join('')}</div>` : ''}<span class="av top1" style="background:${A.heroBg(P.hero)}">${A.hero(P.hero, r.won ? 'happy' : 'sad')}</span><h2>${r.won ? T('You win!') : T({ 1: 'Second place', 2: 'Third place', 3: 'Fourth place' }[r.place])}</h2>
<div class="sum ${r.gain > 0 ? 'p' : r.gain < 0 ? 'm' : ''}">${r.gain ? A.I.coin : ''}<b id="sm">${r.gain ? '0' : T('Free table')}</b><small>×${R.x}</small></div>
<ol>${R.order.map((i, k) => `<li class="${i === me ? 'me' : ''}"><u>${k + 1}</u><span class="av" style="background:${A.heroBg(ps[i].hero)}">${A.hero(ps[i].hero, k ? 'idle' : 'happy')}</span><b>${esc(ps[i].name)}</b><small>${k ? g.players[i].hand.length : ''}</small>${am(i)}</li>`).join('')}</ol>
<div class="bons">${r.first ? `<span>${T('First win of the day')} +${coin(r.first)}</span>` : ''}${z.bonus ? `<span>${T('Hot hours')} +${coin(z.bonus)}</span>` : ''}${z.ev ? `<span>${T(L.event(now()).name)} +${z.ev}</span>` : ''}${r.cups + z.cups ? `<span class="cn">${A.I.cup}+${r.cups + z.cups}</span>` : ''}</div>${z.item ? `<div class="got">${item(z.item)}<b>${z.item.isNew ? T('New album item!') : T('Duplicate: +1 star dust')}</b></div>` : ''}<p class="wal">${T('You have')} ${coin(P.coins)}</p>${r.fell ? `<p class="note">${T('Not enough for this table now. The free table is always open.')}</p>` : ''}
<div class="two"><button class="soft" id="hm">${T('Home')}</button><button class="go big" id="ag">${T('Play again')}</button></div>${r.fell && M.adsLeft(P, now()) ? `<button class="soft wide" id="ea">${A.I.play}+${coin(t.ad)}${T('for an ad')}</button>` : ''}</div>`;
    layer().innerHTML = ''; layer().append(d); if (r.gain) { const t0 = performance.now(), sm = d.querySelector('#sm'), f = x => { if (!sm.isConnected) return; const k = Math.min(1, (x - t0) / 900), v = r.gain * (1 - Math.pow(1 - k, 3)); sm.textContent = (v < 0 ? '−' : '+') + num(Math.abs(v)); if (k < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) }
    d.querySelector('#hm').onclick = () => { S.play('tap'); mates = null; if (tab) { tab.leave(); tab = null } G.stop(); home(); Mo.between(P.games, P.noads) }; d.querySelector('#ag').onclick = async () => { if (tab && !tab.st.open && !tab.dead) return lobby(tab); if (tab) { tab.leave(); tab = null } await Mo.between(P.games, P.noads); layer().innerHTML = ''; play(true) };
    const e = d.querySelector('#ea'); if (e) e.onclick = () => ad(ok => { if (!ok) return; const c = M.adCoins(P, t, now()); save(); e.remove(); d.querySelector('.wal').innerHTML = T('You have') + ' ' + coin(P.coins); S.play('coin'); if (M.can(P, t)) { P.table = t.id; const n = d.querySelector('.note'); if (n) n.remove() } });
  }
  // ---- альбом месяца
  const pname = k => k ? (k.names && k.names[root.I18N.lang]) || T(k.name) : '', iname = (k, i) => { const x = k.items[i]; return (x.names && x.names[root.I18N.lang]) || T(x.name) };
  const item = z => { const k = K.get(z.id); return k ? `<span class="it r${z.rare}" title="${esc(iname(k, z.i))}">${K.pic(k, z.i)}</span>` : '' }, prize = w => (w.coins ? coin(w.coins) : '') + (w.gems ? gem(w.gems) : '');
  const days = ms => { const d = Math.floor(ms / 864e5); return d > 0 ? T('{n} d', { n: d }) + ' ' + T('{n} h', { n: Math.floor(ms % 864e5 / 36e5) }) : left(ms) };
  async function album(id) {
    const cur1 = L.themeId(now()); id = typeof id === 'string' ? id : cur1; if (!K.get(id) && N.on()) try { const p = await N.pack(id); if (K.add(p)) keepPack(p) } catch (_) {}
    const k = K.get(id); if (!k) return sheet(T('Album'), `<p>${T('This month’s album loads from the internet. Connect and open it again.')}</p>`);
    const d = sheet(T('Album'), '<div class="al"></div>'), q = d.querySelector('.al'), old = K.PACKS.filter(x => x.id !== id && (x.id === cur1 || P.alb[x.id]));
    const draw = () => { const a = L.got(P, id), n = L.count(P, id); q.innerHTML = `<div class="ah" style="background:linear-gradient(120deg,${k.c[0]},${k.c[1]})"><div><b>${esc(pname(k))}</b><small>${id === cur1 ? T('Time left: {t}', { t: days(L.monthEnd(now()) - now()) }) : T('Past album')}</small><i class="bar1"><u style="width:${n / 9 * 100}%"></u></i></div><button class="rw ${L.claimed(P, id, 3) ? 'ok' : L.full(P, id, 3) ? 'go' : ''}" data-r="3"><span class="bk1">${A.back('a_' + id)}</span>${L.claimed(P, id, 3) ? A.I.ok : gem(L.FULL.gems)}</button></div>
<div class="ag">${[0, 1, 2].map(r => [0, 1, 2].map(c => { const i = r * 3 + c; return `<button class="it r${L.RARE[i]} ${a[i] ? '' : 'un'}" data-i="${i}"><span>${K.pic(k, i)}</span><b>${esc(iname(k, i))}</b>${a[i] > 1 ? `<u>×${a[i]}</u>` : ''}</button>` }).join('') + `<button class="rw ${L.claimed(P, id, r) ? 'ok' : L.full(P, id, r) ? 'go' : ''}" data-r="${r}">${L.claimed(P, id, r) ? A.I.ok : prize(L.ROWS[r])}</button>`).join('')}</div>
<p class="dust">${T('Star dust')}: <b>${P.dust}</b> · ${T('Duplicates turn into star dust.')}</p><details><summary>${T('Where items come from')}</summary><p>${T('Matches, the daily wheel and ads. Chances: common {a}%, rare {b}%, legendary {c}%. Items are never sold at random: a missing one can be chosen for star dust or diamonds.', { a: L.CH[0] * 100, b: Math.round(L.CH[1] * 100), c: L.CH[2] * 100 })}</p></details>${old.length ? `<div class="tabs">${old.map(x => `<button data-o="${x.id}">${esc(pname(x))}</button>`).join('')}</div>` : ''}` };
    d.onclose = home; q.onclick = e => { const r = e.target.closest('[data-r]'), i = e.target.closest('[data-i]'), o = e.target.closest('[data-o]'); if (o) { d.onclose = null; d.close(); return album(o.dataset.o) }
      if (r) { const w = L.claim(P, id, +r.dataset.r); if (!w) return S.play('no'); save(); S.play('win'); toast('+' + prize(w) + (w.back ? ' ' + T('and a card back') : '')); return draw() }
      if (i && !L.got(P, id)[+i.dataset.i]) { const j = +i.dataset.i, f = L.RARE[j], c = sheet(esc(iname(k, j)), `<div class="one it r${f} un"><span>${K.pic(k, j)}</span></div><p>${T(['Common item', 'Rare item', 'Legendary item'][f])}</p><div class="two"><button class="soft" id="d1" ${P.dust < L.DUST[f] ? 'disabled' : ''}>${T('{n} star dust', { n: L.DUST[f] })}</button><button class="go" id="g1" ${P.gems < L.GEMS[f] ? 'disabled' : ''}>${gem(L.GEMS[f])}</button></div>`, 'ctr'), take = by => () => { if (L.pick(P, id, j, by)) { save(); S.play('coin'); c.close(); draw() } }; c.querySelector('#d1').onclick = take('dust'); c.querySelector('#g1').onclick = take('gems') } }; draw();
  }
  const PK = 'hot.packs', keepPack = p => { try { const a = JSON.parse(localStorage.getItem(PK) || '[]').filter(x => x.id !== p.id); a.push(p); localStorage.setItem(PK, JSON.stringify(a.slice(-14))) } catch (_) {} };
  try { JSON.parse(localStorage.getItem(PK) || '[]').forEach(K.add) } catch (_) {}

  // ---- событие недели и сюрприз
  function events() {
    const d = sheet(T('Events'), '<div class="evs"></div>'), q = d.querySelector('.evs'), draw = () => { const E = L.event(now()), e = L.ev(P, now()), u = sup(), top = E.goal[2];
      q.innerHTML = (u ? `<div class="ec s"><span class="ic">${A.I.party}</span><div><b>${T(u.name)}</b><p>${T(u.text)}</p><small>${T('Time left: {t}', { t: left(u.end - now()) })} · ${T('Uses left: {n}', { n: u.left })}</small></div></div>` : '') + `<div class="ec"><span class="ic">${A.I.event}</span><div><b>${T(E.name)}</b><p>${T(E.text)}</p><small>${T('Time left: {t}', { t: days(L.evEnd(now()) - now()) })}</small></div></div><div class="ep"><i class="bar1"><u style="width:${Math.min(100, e.n / top * 100)}%"></u></i>${E.goal.map((g, k) => { const w = L.PRIZE[k], ok = e.got >> k & 1; return `<button class="rowb ${!ok && e.n >= g ? 'rdy' : ''}" data-k="${k}"><p><b>${Math.min(e.n, g)} / ${g}</b></p><span class="pz">${prize(w)}${w.sticker ? `<span class="ic1">${A.I.album}</span>` : ''}</span>${ok ? `<span class="ic1 grn">${A.I.ok}</span>` : e.n >= g ? `<em class="go">${T('Take')}</em>` : ''}</button>` }).join('')}</div><p class="note">${T('A new event starts by itself every Monday.')}</p>` };
    d.onclose = home; q.onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const w = L.evClaim(P, now(), +b.dataset.k); if (!w) return S.play('no'); save(); S.play('win'); toast('+' + prize(w) + (w.item ? item(w.item) : '')); draw() }; draw();
  }

  // ---- лига недели
  async function score(c) { P.send = (P.send || 0) + c; if (!N.on() || !P.send) return; const n = Math.min(60, P.send); try { const b = await N.score(P, n); P.send = Math.max(0, P.send - n); result(b); save() } catch (_) {} }
  let won = null; function result(b) { if (!b || !b.result) return; won = b.result; P.gems += won.gems || 0; P.tier = won.to; P.cups = 0; save() }
  async function league() {
    const d = sheet(T('League'), `<p>${T(N.on() ? 'Loading…' : 'Leagues will open once the server is on. Your cups are already being counted.')}</p><p class="cn">${A.I.cup}${num(P.cups)}</p>`), q = d.querySelector('.bd'); if (!N.on()) return;
    let b; try { b = await N.score(P, 0); result(b) } catch (_) { q.innerHTML = `<p>${T('No connection, try again')}</p>`; return } if (!d.isConnected) return;
    const n = b.rows.length, up = b.tier < 6 ? Math.max(1, Math.min(7, Math.floor(n / 3))) : 0, dn = n >= 15 && b.tier > 0 ? n - 7 : 99, w = won; won = null;
    q.innerHTML = (w ? `<div class="ec s"><span class="ic">${A.I.cup}</span><div><b>${T('Last week: place {n}', { n: w.place })}</b><p>${w.to > w.from ? T('You move up to a higher league') : w.to < w.from ? T('You move one league down') : T('You stay in your league')}</p>${w.gems ? `<small>+${gem(w.gems)}</small>` : ''}</div></div>` : '') + `<div class="lh">${M.LEAGUES.map((x, i) => `<i class="${i === b.tier ? 'on' : i < b.tier ? 'ps' : ''}">${A.I.cup}</i>`).join('')}</div><h3>${T(M.LEAGUES[b.tier])}</h3><small class="note">${T('Time left: {t}', { t: days(L.evEnd(now()) - now()) })}</small>` + (n ? `<ol class="lb">${b.rows.map((x, i) => `<li class="${x.me ? 'me' : ''} ${i < up ? 'up' : i >= dn ? 'dn' : ''}"><u>${i + 1}</u><span class="av" style="background:${A.heroBg(x.hero)}">${A.hero(x.hero, 'idle')}</span><b>${esc(x.name)}</b><em class="cn">${A.I.cup}${num(x.cups)}</em></li>`).join('')}</ol>` : `<p>${T('Finish a match this week to get a place.')}</p>`) + `<p class="note">${T('Only real players are ranked. Green places move up on Monday.')}</p>`;
  }

  // ---- магазин: состав виден целиком, случайного нет
  let conf = { coins: true, gems: true };
  function shop() {
    const d = sheet(T('Shop'), '<div class="sp"></div>'), q = d.querySelector('.sp'), list = k => L.PRODUCTS.filter(p => p.kind === k && Mo.known(p)), pr = p => `<em class="go">${Mo.price(p)}</em>`; const draw = () => { const st = L.PRODUCTS[0], na = L.PRODUCTS.find(p => p.kind === 'noads');
      q.innerHTML = `<div class="tabs">${coin(P.coins)}${gem(P.gems)}</div>` + (conf.gems && conf.coins && !L.bought(P, st.id) && Mo.known(st) ? `<button class="starter" data-p="${st.id}"><span class="bk1">${A.back('crown')}</span><p><b>${T('Starter pack')}</b><span>${coin(st.coins)} ${gem(st.gems)}</span><small>${T('and the Crown card back, once')}</small></p>${pr(st)}</button>` : '') + (conf.gems ? `<h3>${T('Diamonds')}</h3><div class="g3">${list('gems').map((p, i) => `<button data-p="${p.id}"><span class="hp h${i}">${A.I.gem.repeat(i + 1)}</span><b>${num(p.gems)}</b>${pr(p)}</button>`).join('')}</div>` : '') + (conf.coins ? `<h3>${T('Coins')}</h3><div class="g3 g4">${list('coins').map((p, i) => `<button data-p="${p.id}"><span class="hp h${i}">${A.I.coin.repeat(Math.min(3, i + 1))}</span><b>${num(p.coins)}</b>${pr(p)}</button>`).join('')}</div>` : '') + `<h3>${T('Diamonds into coins')}</h3><div class="g3 g2">${L.SWAP.map((x, i) => `<button data-s="${i}"><b>${coin(x.coins)}</b><em class="soft">${gem(x.gems)}</em></button>`).join('')}</div>` + (!P.noads && Mo.known(na) ? `<button class="rowb" data-p="${na.id}"><span class="ic">${A.I.noads}</span><p><b>${T('No ads between matches')}</b><small>${T('Ads for a reward stay')}</small></p>${pr(na)}</button>` : '') + `<p class="note">${Mo.native() ? '' : T('Trial version: nothing is charged.') + ' '}${T('Coins and diamonds are only for play: they cannot be cashed out.')} ${T('You can also earn them for free: matches, gifts, the wheel and ads.')}</p>` };
    d.onclose = home; let busy = false, ask = -1; q.onclick = async e => { const p = e.target.closest('[data-p]'), s1 = e.target.closest('[data-s]'); if (s1) { const i = +s1.dataset.s; if (P.gems < L.SWAP[i].gems) { S.play('no'); return toast(T('Not enough diamonds')) } if (ask !== i) { ask = i; s1.classList.add('ask'); return toast(T('Tap once more to exchange')) } ask = -1; L.swap(P, i); save(); S.play('coin'); return draw() }
      if (!p || busy) return; busy = true; const x = L.PRODUCTS.find(y => y.id === p.dataset.p), ok = await Mo.buy(x.id, x.once); busy = false; if (!ok) return; const g = L.grant(P, x.id); save(); if (g) { S.play('win'); toast(g.kind === 'noads' ? T('No ads between matches') : '+' + prize(g)) } draw() }; draw();
  }
  function terms() {
    sheet(T('Terms and privacy'), `<div class="tx">${['Hot Four is a game for adults, 18 and older.', 'Coins, diamonds and items exist only inside the game. They have no money value and cannot be cashed out, sold or passed on.', 'You can play without paying: coins come from matches, gifts, the wheel and ads. Purchases are optional and go through Google Play.', 'Empty seats are taken by computer players. They have neutral names like everyone who has not chosen one. The player card shows who is a computer. Only real players are ranked in leagues.', 'The game keeps an anonymous player number, your nickname, cups and the moves of online matches. No real name, phone or contacts are needed.', 'Ads come from Google AdMob, which uses the advertising ID of the phone.', 'Offensive nicknames can be reported and are replaced with a neutral one.'].map(x => `<p>${T(x)}</p>`).join('')}</div>`);
  }

  // «назад» на Android закрывает верхнее окно
  function back() { const v = [...layer().querySelectorAll('.veil')].pop(); if (v && v.close) return v.close(), true; if (!$('game').hidden) { if (!v) $('quit').click(); return true } return false }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) enter() });
  function enter() { if ($('home').hidden || layer().children.length) return; const s = L.visit(P, now()); save(); home(); if (s) { S.play('win'); events() } if (N.on()) { N.setup().then(c => { if (c) conf = c }).catch(() => {}); if (!K.get(L.themeId(now()))) N.pack(L.themeId(now())).then(p => { if (K.add(p)) keepPack(p) }).catch(() => {}) } }
  root.APP = { get P() { return P }, seatNo: () => cur ? cur.me : 0, home, rules, play, back, shop, album, events, league, friends, lobby, terms, sup, save, seat, wheel, looks, earn, settings, profile, end };
  enter(); Mo.init(L.PRODUCTS.map(p => p.id)); const inv = N.code((/[?&]t=([a-z0-9]{6})/.exec(root.location ? root.location.search : '') || [])[1]); if (inv && N.on()) friends(inv);
  const cap = root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.App; if (cap) cap.addListener('backButton', () => { if (!back()) cap.exitApp ? cap.exitApp() : 0 });
})(window);
