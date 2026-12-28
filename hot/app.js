// Hot Four: главный экран, столы, подарок, колесо, облик, правила, итог партии
(function (root) {
  'use strict';
  const M = root.META, A = root.ART, S = root.SND, G = root.GAME, T = (k, v) => root.T(k, v), $ = id => document.getElementById(id), esc = G.esc, num = G.num, KEY = 'hot.v1', now = () => Date.now();
  let P; try { P = Object.assign(M.fresh(now()), JSON.parse(localStorage.getItem(KEY) || '{}')) } catch (_) { P = M.fresh(now()) }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)) } catch (_) {} };
  if (!P.nick) P.nick = nick(); save(); S.set(!!P.snd);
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
<div class="show"><div class="fan">${[[0, 'n', 4], [3, 'p2', 0], [-1, 'heat', 0], [1, 'n', 4], [2, 'ice', 0]].map((c, i) => `<i style="--i:${i - 2}">${A.face({ s: c[0], k: c[1], n: c[2] })}</i>`).join('')}</div><h1 class="logo" aria-label="Hot Four"><span>HOT</span><span>FOUR</span></h1></div>
<div class="tables" id="tables">${M.TABLES.map(x => { const ok = M.can(P, x); return `<button class="tb-c t-${x.id} ${x.id === t.id ? 'on' : ''} ${ok ? '' : 'no'}" data-t="${x.id}"><span class="fl">${A.I.flame}</span><b>${T(x.name)}</b><em>${x.stake ? A.I.coin + num(x.stake) : T('free')}</em><small>${ok ? T('up to ×{n}', { n: M.capFor(x, [P.coins]) }) : A.I.lock + T('from {n}', { n: num(x.need) })}</small></button>` }).join('')}</div>
<button class="play" id="play">${A.I.play}<span>${T('Play')}</span></button>
<nav class="nav"><button id="gift"><span>${GIFT}</span><b id="gl"></b></button><button id="wheel"><span>${WH}</span><b>${T('Wheel')}</b></button><button id="look"><span>${A.hero('owl', 'idle')}</span><b>${T('Looks')}</b></button><button id="rules"><span class="ri">${A.I.help}</span><b>${T('Rules')}</b></button></nav>`;
    $('me').onclick = profile; $('set').onclick = settings; $('cp').onclick = $('gp').onclick = () => earn(); $('gift').onclick = takeGift; $('wheel').onclick = wheel; $('look').onclick = () => looks('hero'); $('rules').onclick = rules; $('play').onclick = () => play();
    $('tables').onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; const x = M.table(b.dataset.t); S.play('tap'); if (!M.can(P, x)) return toast(T('You need {n} coins for this table', { n: num(x.need) })); P.table = x.id; save(); $('tables').querySelectorAll('button').forEach(q => q.classList.toggle('on', q === b)) };
    const on = $('tables').querySelector('.on'); if (on) $('tables').scrollLeft = on.offsetLeft - ($('tables').clientWidth - on.offsetWidth) / 2;
    dots(); clearInterval(tick); tick = setInterval(dots, 1000);
  }
  function dots() { const g = $('gl'); if (!g) return; const l = M.giftLeft(P, now()), s = M.spins(P, now()); g.textContent = l ? left(l) : T('Gift'); $('gift').classList.toggle('dot', !l); $('wheel').classList.toggle('dot', s.free) }
  const GIFT = '<svg viewBox="0 0 100 100"><rect x="14" y="42" width="72" height="46" rx="8" fill="#e01e5a"/><rect x="8" y="28" width="84" height="22" rx="7" fill="#ff6b9d"/><path d="M42 28h16v60H42z" fill="#ffd95c"/><path d="M50 28C30 28 22 8 36 8c10 0 14 20 14 20s4-20 14-20c14 0 6 20-14 20z" fill="none" stroke="#ffd95c" stroke-width="8" stroke-linejoin="round"/></svg>';
  const SEG = ['#ff8a00', '#e01e5a', '#4b34dd', '#0a9f88', '#d4418e', '#7a3ff2', '#ffb300'];
  const WH = `<svg viewBox="0 0 100 100">${SEG.map((c, i) => { const a = i / 7 * 6.283 - 1.571, b = (i + 1) / 7 * 6.283 - 1.571; return `<path d="M50 50L${50 + 42 * Math.cos(a)} ${50 + 42 * Math.sin(a)}A42 42 0 0 1 ${50 + 42 * Math.cos(b)} ${50 + 42 * Math.sin(b)}z" fill="${c}"/>` }).join('')}<circle cx="50" cy="50" r="42" fill="none" stroke="#ffe9a8" stroke-width="7"/><circle cx="50" cy="50" r="10" fill="#fff"/></svg>`;

  function takeGift() { const l = M.giftLeft(P, now()); if (l) return toast(T('Next gift in {t}', { t: left(l) })); const n = M.gift(P, now()); save(); rain($('gift'), 'coins'); toast('+' + coin(n)); setTimeout(home, 700) }

  // ---- ролик: в пробе вместо него заглушка, настоящий AdMob подключится в приложении
  function ad(done) {
    if (root.HOT_AD) return root.HOT_AD(done);
    const d = document.createElement('div'); let n = 3; d.className = 'adv'; d.innerHTML = `<div>${A.I.play}<h2>${T('An ad will play here')}</h2><p>${T('Trial version: just wait')}</p><b>${n}</b></div>`; document.body.append(d);
    const t = setInterval(() => { if (--n) { d.querySelector('b').textContent = n; return } clearInterval(t); d.remove(); done(true) }, 1000);
  }
  function earn() {
    const t = M.topTable(P), n = M.adsLeft(P, now()), d = sheet(T('More coins'), `<div class="rowb"><span class="ic">${A.I.play}</span><p><b>+${coin(t.ad)}</b><small>${T('Ads left today: {n}', { n })}</small></p><button class="go" id="ea" ${n ? '' : 'disabled'}>${T('Watch')}</button></div><div class="rowb"><span class="ic">${GIFT}</span><p><b>+${coin(M.GIFT)}</b><small>${T('Every 4 hours')}</small></p></div><div class="rowb"><span class="ic">${WH}</span><p><b>${T('Wheel')}</b><small>${T('Free spin every day')}</small></p></div><div class="rowb"><span class="ic">${A.I.cup}</span><p><b>+${coin(M.FIRST_WIN)}</b><small>${T('First win of the day')}</small></p></div>`);
    d.querySelector('#ea').onclick = () => ad(ok => { if (ok) { const c = M.adCoins(P, t, now()); save(); d.close(); home(); if (c) toast('+' + coin(c)) } });
  }

  // ---- колесо: шансы подписаны
  function wheel() {
    const W = M.WHEEL, n = W.length, pt = (r, a) => { const q = a * Math.PI / 180; return [(100 + r * Math.sin(q)).toFixed(1), (100 - r * Math.cos(q)).toFixed(1)] }, st = 360 / n;
    const svg = `<svg viewBox="0 0 200 200">${W.map((w, i) => { const a = pt(92, i * st - st / 2), b = pt(92, i * st + st / 2); return `<path d="M100 100L${a}A92 92 0 0 1 ${b}z" fill="${SEG[i]}"/><g transform="rotate(${i * st} 100 100)"><g transform="translate(87 14)"><svg width="26" height="26" viewBox="0 0 100 100">${(w.gems ? A.I.gem : A.I.coin).replace(/<svg[^>]*>|<\/svg>/g, '')}</svg></g><text x="100" y="56" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" font-family="Rubik,sans-serif">${w.gems || w.coins}</text></g>` }).join('')}<circle cx="100" cy="100" r="93" fill="none" stroke="#ffe9a8" stroke-width="6"/><circle cx="100" cy="100" r="15" fill="#fff"/></svg>`;
    const d = sheet(T('Wheel'), `<div class="wh"><i class="ptr"></i><div class="disc">${svg}</div></div><div class="spin"></div><details><summary>${T('Chances')}</summary><div class="odds">${W.slice().sort((a, b) => b.p - a.p).map(w => `<span>${w.gems ? gem(w.gems) : coin(w.coins)}<b>${w.p}%</b></span>`).join('')}</div></details>`, 'ctr'), disc = d.querySelector('.disc'), bt = d.querySelector('.spin'); let rot = 0, busy = false;
    const draw = () => { const s = M.spins(P, now()); bt.innerHTML = s.free ? `<button class="go big">${T('Spin for free')}</button>` : s.ad ? `<button class="go big">${A.I.play}${T('One more for an ad')}</button>` : `<p>${T('Come back tomorrow for a new spin')}</p>`; const b = bt.querySelector('button'); if (b) b.onclick = () => { if (!busy) s.free ? go() : ad(ok => ok && go()) } };
    const go = () => { const w = M.spin(P, now()); if (!w) return draw(); busy = true; save(); bt.innerHTML = '<p>…</p>'; rot = Math.ceil(rot / 360) * 360 + 360 * 5 - w.i * st + (Math.random() - .5) * st * .7; disc.style.transform = `rotate(${rot}deg)`; let k = 0; const tk = setInterval(() => { S.play('tick'); if (++k > 22) clearInterval(tk) }, 130); setTimeout(() => { busy = false; S.play('win'); toast('+' + (w.gems ? gem(w.gems) : coin(w.coins))); draw(); home() }, 3700) };
    draw();
  }

  // ---- облик
  const LN = { hero: 'Heroes', back: 'Card backs', felt: 'Tables' }, NM = { fox: 'Fox', panda: 'Panda', owl: 'Owl', cat: 'Cat', frog: 'Frog', bear: 'Bear', tiger: 'Tiger', robot: 'Robot', flame: 'Flame', wave: 'Wave', leaf: 'Leaf', moon: 'Moon', gold: 'Gold', dusk: 'Dusk', forest: 'Forest', ocean: 'Ocean', ruby: 'Ruby', space: 'Space' };
  function looks(kind) {
    const d = sheet(T('Looks'), '<div class="tabs"></div><div class="grid"></div>'), q = s => d.querySelector(s), pic = id => kind === 'hero' ? `<span class="av" style="background:${A.heroBg(id)}">${A.hero(id, P.hero === id ? 'happy' : 'idle')}</span>` : kind === 'back' ? `<span class="bk1">${A.back(id)}</span>` : `<span class="fl1 f-${id}"></span>`;
    const draw = () => { q('.tabs').innerHTML = Object.keys(LN).map(k => `<button data-k="${k}" class="${k === kind ? 'on' : ''}">${T(LN[k])}</button>`).join('') + gem(P.gems); q('.grid').innerHTML = Object.keys(M.LOOKS[kind]).map(id => { const o = M.owns(P, kind, id), u = P[kind] === id; return `<button data-i="${id}" class="${u ? 'on' : ''}">${pic(id)}<b>${T(NM[id])}</b><small>${u ? T('In use') : o ? T('Choose') : gem(M.price(kind, id))}</small></button>` }).join('') };
    d.onclose = home; d.addEventListener('click', e => { const k = e.target.closest('[data-k]'), i = e.target.closest('[data-i]'); if (k) { kind = k.dataset.k; S.play('tap'); return draw() } if (!i) return; const id = i.dataset.i;
      if (!M.owns(P, kind, id)) { if (!i.classList.contains('ask')) { if (P.gems < M.price(kind, id)) { S.play('no'); return toast(T('Not enough diamonds')) } S.play('tap'); draw(); const b = q(`[data-i="${id}"]`); b.classList.add('ask'); b.querySelector('small').innerHTML = T('Buy for {n}?', { n: gem(M.price(kind, id)) }); return } if (!M.buy(P, kind, id)) return; S.play('coin') } else S.play('tap');
      P[kind] = id; save(); draw() }); draw();
  }

  // ---- профиль, карточка соперника, настройки, правила
  function profile() {
    const d = sheet(T('Your profile'), `<div class="pf"><span class="av big" style="background:${A.heroBg(P.hero)}">${A.hero(P.hero, 'happy')}</span><label>${T('Your name')}<input id="nk" maxlength="16" value="${esc(P.nick)}" autocomplete="off" spellcheck="false"></label></div><div class="stats"><span><b>${num(P.games)}</b>${T('Matches')}</span><span><b>${num(P.wins)}</b>${T('Wins')}</span><span><b>${num(P.best)}</b>${T('Best win')}</span><span><b>×${P.bestx}</b>${T('Best heat')}</span></div>`);
    const i = d.querySelector('#nk'); i.onkeydown = e => { if (e.key === 'Enter') i.blur() }; d.onclose = () => { const v = i.value.replace(/[<>\u0000-\u001f]/g, '').replace(/\s+/g, ' ').trim(); if (v.length > 1) P.nick = v; save(); home() };
  }
  function seat(p) { sheet(esc(p.name), `<div class="pf"><span class="av big" style="background:${A.heroBg(p.hero)}">${A.hero(p.hero, 'idle')}</span><p>${p.bot ? T('This seat is played by the computer. A real player can take it in the next match.') : T('Player')}</p></div>`) }
  function settings() {
    const L = root.I18N, d = sheet(T('Settings'), `<button class="rowb" id="sn"><p><b>${T('Sound and vibration')}</b></p><i class="sw ${P.snd ? 'on' : ''}"></i></button><label class="rowb"><p><b>${T('Language')}</b></p><select id="lg">${Object.keys(L.LANGS).filter(L.has).map(c => `<option value="${c}" ${c === L.lang ? 'selected' : ''}>${L.LANGS[c]}</option>`).join('')}</select></label><button class="rowb" id="rl"><p><b>${T('Rules')}</b></p></button><p class="note">${T('Coins and diamonds are only for play: they cannot be cashed out.')}</p>`);
    d.querySelector('#sn').onclick = e => { P.snd = P.snd ? 0 : 1; save(); S.set(!!P.snd); d.querySelector('.sw').classList.toggle('on', !!P.snd); S.play('tap') }; d.querySelector('#rl').onclick = () => { d.close(); rules() }; d.querySelector('#lg').onchange = e => L.set(e.target.value, () => { d.close(); home() });
  }
  function rules() {
    const c = (s, k, n) => `<span class="mc">${A.face({ s, k, n: n || 0 })}</span>`, r = (a, b) => `<div class="ru"><span>${a}</span><p>${b}</p></div>`;
    sheet(T('Rules'), `<p>${T('Get rid of all your cards first and take the bank.')}</p>` + r(c(0, 'n', 4) + c(2, 'n', 4), T('Put a card of the same suit or the same number. No match: take one card.')) + r(c(0, 'n', 6) + c(1, 'n', 6) + c(3, 'n', 6), T('Combo: same numbers drop together in one move. Three or more double the bank.')) + r(c(-1, 'heat'), T('Heat doubles the bank and keeps the suit. It fits any card.')) + r(c(1, 'ice') + c(1, 'turn'), T('Freeze skips the next player. Reverse changes the direction.')) + r(c(2, 'p2') + c(-1, 'p3'), T('The next player takes cards or answers with another plus. The pluses add up.')) + r(c(-1, 'mix'), T('Fits any card and lets you pick the suit.')) + r(`<b class="lastc">${T('LAST!')}</b>`, T('Press it when one card is left. Whoever forgets and gets caught takes 2 cards.')) + r(A.I.coin, T('Second place pays half of the stake, third pays one, fourth pays one and a half, times the heat.')) + `<p class="note">${T('Empty seats are taken by computer players.')}</p>`);
  }

  // ---- партия
  const HS = Object.keys(M.LOOKS.hero), sleep = ms => new Promise(r => setTimeout(r, ms)); let mates = null;
  function bots(t, seed) { const r = M.seedOf ? root.HOT.rng(seed) : Math.random, h = HS.filter(x => x !== P.hero); return [1, 2, 3].map(() => ({ name: 'Player ' + (10000000 + Math.floor(r() * 9e7)), hero: h.splice(Math.floor(r() * h.length), 1)[0], bot: true, level: t.level })) }
  async function play(same, quick) {
    let t = M.table(P.table); if (!M.can(P, t)) { t = M.topTable(P); P.table = t.id; save() } S.wake(); S.play('tap'); clearInterval(tick);
    const seed = Math.floor(Math.random() * 2 ** 31); if (!same || !mates) mates = bots(t, seed); mates.forEach(b => b.level = t.level);
    if (!same && !quick) {
      const d = document.createElement('div'); d.className = 'veil seek'; const sl = p => `<span class="av" style="background:${A.heroBg(p.hero)}">${A.hero(p.hero, 'idle')}</span><b>${esc(p.name)}</b>`; let off = false;
      d.innerHTML = `<div class="sk"><h2>${T('Gathering the table')}</h2><div class="four"><i class="in">${sl({ hero: P.hero, name: P.nick })}</i><i></i><i></i><i></i></div><p>${T('Empty seats are taken by computer players')}</p><button class="soft" data-c>${T('Cancel')}</button></div>`; layer().innerHTML = ''; layer().append(d); d.querySelector('[data-c]').onclick = () => { off = true; d.remove(); home() };
      const q = d.querySelectorAll('.four i'); for (let i = 0; i < 3; i++) { await sleep(420 + Math.random() * 380); if (off) return; q[i + 1].innerHTML = sl(mates[i]); q[i + 1].classList.add('in'); S.play('pick') } await sleep(600); if (off) return;
    }
    G.start({ table: t, seed, cap: M.capFor(t, [P.coins]), players: [{ name: P.nick, hero: P.hero }].concat(mates), me: 0, wallet: P.coins, back: P.back, felt: P.felt, teach: P.games < 1, onSeat: seat, onQuit: quit, onEnd: (R, g) => end(t, R, g) });
  }
  function quit(stop) {
    const t = M.table(P.table), g = G.g, x = g ? g.x : 1, lose = t.stake ? Math.min(P.coins, Math.round(1.5 * t.stake * x)) : 0;
    const d = sheet(T('Leave the match?'), `<p>${lose ? T('You get the last place: {n} coins', { n: '−' + num(lose) }) : T('Nothing is lost at this table.')}</p><div class="two"><button class="soft" data-x>${T('Stay')}</button><button class="bad" id="lv">${T('Leave')}</button></div>`, 'ctr');
    d.querySelector('#lv').onclick = () => { if (G.g !== g || (g && g.over)) return d.close(); P.coins -= lose; P.games++; mates = null; save(); stop(); home() };
  }
  function end(t, R, g) {
    const r = M.settle(P, t, R, 0, now()); save(); S.play(r.won ? 'win' : 'lose'); if (r.won) S.buzz([40, 40, 40, 40, 120]);
    const ps = [{ name: P.nick, hero: P.hero }].concat(mates), gain = i => t.stake ? (i === R.winner ? Math.round(3 * t.stake * R.x * (1 - M.FEE)) : -Math.round(R.share[i] * t.stake * R.x)) : 0;
    const d = document.createElement('div'); d.className = 'veil end ' + (r.won ? 'w' : 'l'); const am = i => { const n = i === 0 ? r.gain : gain(i); return n ? `<em class="${n > 0 ? 'p' : 'm'}">${n > 0 ? '+' : '−'}${num(Math.abs(n))}</em>` : '<em></em>' };
    d.innerHTML = `<div class="eb">${r.won ? `<div class="conf">${Array.from({ length: 26 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 9) * .13}s;--c:${SEG[i % 7]};--r:${(i * 53) % 360}deg"></i>`).join('')}</div>` : ''}<span class="av top1" style="background:${A.heroBg(P.hero)}">${A.hero(P.hero, r.won ? 'happy' : 'sad')}</span><h2>${r.won ? T('You win!') : T({ 1: 'Second place', 2: 'Third place', 3: 'Fourth place' }[r.place])}</h2>
<div class="sum ${r.gain > 0 ? 'p' : r.gain < 0 ? 'm' : ''}">${r.gain ? A.I.coin : ''}<b id="sm">${r.gain ? '0' : T('Free table')}</b><small>×${R.x}</small></div>
<ol>${R.order.map((i, k) => `<li class="${i === 0 ? 'me' : ''}"><u>${k + 1}</u><span class="av" style="background:${A.heroBg(ps[i].hero)}">${A.hero(ps[i].hero, k ? 'idle' : 'happy')}</span><b>${esc(ps[i].name)}</b><small>${k ? g.players[i].hand.length : ''}</small>${am(i)}</li>`).join('')}</ol>
${r.first ? `<p class="bon">${T('First win of the day')} +${coin(r.first)}</p>` : ''}<p class="wal">${T('You have')} ${coin(P.coins)}</p>${r.fell ? `<p class="note">${T('Not enough for this table now. The free table is always open.')}</p>` : ''}
<div class="two"><button class="soft" id="hm">${T('Home')}</button><button class="go big" id="ag">${T('Play again')}</button></div>${r.fell && M.adsLeft(P, now()) ? `<button class="soft wide" id="ea">${A.I.play}+${coin(t.ad)}${T('for an ad')}</button>` : ''}</div>`;
    layer().innerHTML = ''; layer().append(d); if (r.gain) { const t0 = performance.now(), sm = d.querySelector('#sm'), f = x => { if (!sm.isConnected) return; const k = Math.min(1, (x - t0) / 900), v = r.gain * (1 - Math.pow(1 - k, 3)); sm.textContent = (v < 0 ? '−' : '+') + num(Math.abs(v)); if (k < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) }
    d.querySelector('#hm').onclick = () => { S.play('tap'); mates = null; G.stop(); home() }; d.querySelector('#ag').onclick = () => { layer().innerHTML = ''; play(true) };
    const e = d.querySelector('#ea'); if (e) e.onclick = () => ad(ok => { if (!ok) return; const c = M.adCoins(P, t, now()); save(); e.remove(); d.querySelector('.wal').innerHTML = T('You have') + ' ' + coin(P.coins); S.play('coin'); if (M.can(P, t)) { P.table = t.id; const n = d.querySelector('.note'); if (n) n.remove() } });
  }
  // «назад» на Android закрывает верхнее окно
  function back() { const v = [...layer().querySelectorAll('.veil')].pop(); if (v && v.close) return v.close(), true; if (!$('game').hidden) { if (!v) $('quit').click(); return true } return false }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !$('home').hidden && !layer().children.length) home() });
  root.APP = { get P() { return P }, home, rules, play, back, save, seat, wheel, looks, earn, settings, profile, end };
  home(); const l = $('boot'); if (l) l.remove();
  const cap = root.Capacitor && root.Capacitor.Plugins && root.Capacitor.Plugins.App; if (cap) cap.addListener('backButton', () => { if (!back()) cap.exitApp ? cap.exitApp() : 0 });
})(window);
