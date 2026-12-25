// Pie or Lie: главный экран, магазин, лига, правила, итог партии, сохранение
(function (root) {
  'use strict';
  const A = root.ART, G = root.GAME, S = root.SND, M = root.META, Y = root.Monet, E = root.PIE, T = (k, v) => root.T(k, v), $ = id => document.getElementById(id), esc = G.esc, KEY = 'pie.v2';
  let P = M.fresh(); try { P = Object.assign(P, JSON.parse(localStorage.getItem(KEY) || '{}')) } catch (_) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(P)) } catch (_) {} };
  S.set(!!P.snd); addEventListener('pointerdown', () => S.wake(), { once: true }); Y.init();
  const LV = ['', 'Easy bots', 'Clever bots', 'Sharp bots'], now = () => Date.now();
  const COIN = '<svg class="coin" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#ffc22e" stroke="#2a1330" stroke-width="3"/><path d="M8 13h8l-1.5 4h-5zM8 12q0-3 4-4 4 1 4 4z" fill="#d98a12"/></svg>';
  const CUP = '<svg class="coin" viewBox="0 0 24 24"><path d="M5 3h14v6q0 7-7 7T5 9zM12 16v4M7 21h10" fill="#ffc22e" stroke="#2a1330" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M5 5H2q0 6 4 6M19 5h3q0 6-4 6" fill="none" stroke="#2a1330" stroke-width="3"/></svg>';
  const TIER = ['#c98a4b', '#b8652e', '#ff86b8', '#7fa8ff', '#ee4266', '#b57bff', '#ffc22e'];
  const badge = (t, s) => `<svg class="badge" viewBox="0 0 48 52" ${s ? `style="width:${s}px;height:${s * 1.08}px"` : ''}><path d="M4 6l20-4 20 4v22q0 16-20 22Q4 44 4 28z" fill="${TIER[t]}" stroke="#2a1330" stroke-width="4" stroke-linejoin="round"/><path d="M24 12l4 8 9 1-6.5 6 1.5 9-8-4-8 4 1.5-9-6.5-6 9-1z" fill="#fff6e6" stroke="#2a1330" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
  const logo = '<h1 class="logo" aria-label="Pie or Lie"><u>PIE</u> <span>or</span> <i>LIE</i></h1>';
  const I = { gear: '<svg viewBox="0 0 24 24"><path d="M4 7h9M19 7h1M4 17h1M11 17h9" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="7" r="3" fill="none" stroke="currentColor" stroke-width="3"/><circle cx="8" cy="17" r="3" fill="none" stroke="currentColor" stroke-width="3"/></svg>' };
  const N = root.NET, site = /(^|\.)github\.io$/.test(root.location.hostname) || Y.native();
  let last = null, challenge = null, tb = null, guest = '';
  try { const m = /[?&]c=([0-9a-z]+)\.([1-3])\.([1-4])/.exec(root.location.search); if (m) challenge = { seed: parseInt(m[1], 36) >>> 0, level: +m[2], place: +m[3] }; const q = /[?&]r=([a-z2-9]{6})/.exec(root.location.search); if (q) guest = q[1] } catch (_) {}

  const left = () => { const h = Math.max(1, Math.ceil((M.weekEnd(P.week) - now()) / 36e5)); return h > 48 ? T('{n} days left', { n: Math.floor(h / 24) }) : T('{n} h left', { n: h }) };
  function sheet(html, lock, cls) {
    const v = document.createElement('div'); v.className = 'veil'; v.innerHTML = `<div class="box ${cls || ''}" role="dialog" aria-modal="true">${html}</div>`;
    v.addEventListener('click', e => { if ((!lock && e.target === v) || e.target.closest('[data-x]')) v.remove() }); $('layer').append(v); return v;
  }
  const close = () => `<button data-x>${T('Close')}</button>`;
  function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; $('layer').append(d); setTimeout(() => d.remove(), 2400) }

  function home() {
    const r = M.roll(P, now()); if (r || P.week >= 0) save();
    const ids = Object.keys(A.HERO), k = ids.indexOf(P.hero), at = d => ids[(k + d) % ids.length], me = M.table(P, now()).find(x => x.me), tr = M.trial(P, now());
    $('home').innerHTML = `<div class="awn"></div><div class="top"><button class="pill" id="coins" aria-label="${T('Shop')}">${COIN}<b>${P.coins}</b></button><button class="pill" id="lv">${T(LV[P.level])}</button><button class="x" id="set" aria-label="${T('Settings')}">${I.gear}</button></div>
<div class="hd">${logo}${tr && !tr.used ? `<button class="day" id="day" aria-label="${T('Free throw today')}: ${A.THROW[tr.id].name}">${A.thr(tr.id)}<span>${T('Free today')}</span></button>` : ''}</div><div class="crowd">${A.hero(at(1), 'smug')}<button id="hero" aria-label="${T('Character')}">${A.hero(P.hero, 'happy')}</button>${A.hero(at(2), 'worry', '#fff6e6')}</div>
<div class="stack">${challenge ? `<p class="note">${T('Your friend took place {n} with these cards. Beat that!', { n: challenge.place })}</p>` : ''}<button class="big red" id="play">${challenge ? T('Take the challenge') : T('Play')}</button>
<button class="lg" id="league">${badge(P.tier)}<span><b>${T(M.LEAGUES[P.tier])}</b><small>${T('Place {n} of {m}', { n: me.place, m: M.SIZE })} · ${left()}</small></span><em>${CUP}${P.cups}</em></button>
<div class="${N.on() ? 'two' : 'stack'}">${N.on() ? `<button class="vio" id="fr">${T('Friends')}</button>` : ''}<button class="sun" id="shop">${T('Shop')}</button></div></div>`;
    if ($('fr')) $('fr').onclick = () => friends();
    $('play').onclick = () => play(); $('shop').onclick = $('coins').onclick = () => shop('throw'); $('hero').onclick = () => shop('hero'); $('league').onclick = league; $('set').onclick = settings;
    $('lv').onclick = () => { P.level = P.level % 3 + 1; save(); S.play('tap'); home() };
    if ($('day')) $('day').onclick = () => { P.gift = M.dayKey(now()); P.tryThr = tr.id; save(); S.play('coin'); toast(T('{x} is yours for the next match', { x: A.THROW[tr.id].name })); home() };
    if (r) weekEnd(r);
  }
  function settings() {
    const v = sheet(`<h2>${T('Settings')}</h2><button id="snd">${P.snd ? T('Sound on') : T('Sound off')}</button><button id="lng">${T('Language')}: ${root.I18N.LANGS[root.I18N.lang]}</button><button id="rul">${T('Rules')}</button>${Y.canBuy() && Y.native() ? `<button id="rst">${T('Restore purchases')}</button>` : ''}${close()}`);
    $('snd').onclick = () => { P.snd = P.snd ? 0 : 1; S.set(!!P.snd); save(); S.play('tap'); $('snd').textContent = P.snd ? T('Sound on') : T('Sound off') };
    $('lng').onclick = () => { v.remove(); langs() }; $('rul').onclick = () => { v.remove(); rules() };
    if ($('rst')) $('rst').onclick = async () => { for (const id of await Y.restore()) grant(id, true); save(); toast(T('Done')); home() };
  }
  function rules() {
    const li = (i, t) => `<li>${i}<span>${t}</span></li>`;
    sheet(`<h2>${T('Rules')}</h2><ul class="rules">${li(A.icon('cherry'), T('The round has an order, for example Cherry. Serve 1–3 cards face down and say they all match.'))}${li(A.hero('dill', 'worry'), T('Next player: serve too, or shout LIE! Watch the faces.'))}${li(A.thr('pie'), T('Caught lying? Push one button for each wrong card. Accused for nothing? Push one yourself.'))}${li('<span class="dome" style="--c:#ff5d7f;border:3px solid #2a1330;display:block;box-shadow:none"></span>', T('One of your six buttons hides a pie. Get pied and you are out. The last clean face wins.'))}${li(A.icon('gold'), T('The star fits any order.'))}${li(A.icon('flip'), T('Reverse: the turn goes back.'))}${li(A.icon('peek'), T('Peek: secretly see the last served cards.'))}${li(A.icon('swap'), T('New order: pick another filling.'))}</ul><p>${T('Serve your whole hand and be believed: one pushed button is fresh again. From round 4 every penalty is one button more.')}</p>${close()}`);
  }
  function langs() {
    const L = root.I18N, v = sheet(`<h2>${T('Language')}</h2><div class="two">${Object.keys(L.LANGS).filter(L.has).map(c => `<button data-l="${c}" lang="${c}" class="${c === L.lang ? 'sun' : ''}">${L.LANGS[c]}</button>`).join('')}</div>${close()}`);
    v.addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) L.set(b.dataset.l, () => { v.remove(); home() }) });
  }

  // магазин
  function shop(tab) {
    const v = sheet('', false, 'wide'), box = v.firstChild;
    const draw = () => {
      const kind = tab === 'hero' ? 'hero' : 'throw', list = kind === 'hero' ? M.HERO : M.THROW, cur = kind === 'hero' ? P.hero : P.thr, art = id => kind === 'hero' ? A.hero(id, 'idle') : A.thr(id), nm = id => (kind === 'hero' ? A.HERO : A.THROW)[id].name;
      const item = id => { const own = M.owns(P, kind, id); return `<button class="it ${id === cur ? 'sun' : ''} ${own ? '' : 'no'}" data-i="${id}">${art(id)}<b>${nm(id)}</b><small>${id === cur ? T('In use') : own ? T('Use') : COIN + list[id]}</small></button>` };
      const pack = p => p.once && (p.kind === 'noads' ? P.noads : P.starter) ? '' : `<button class="pk ${p.kind === 'starter' ? 'sun' : ''}" data-p="${p.id}">${p.kind === 'starter' ? A.hero('king', 'happy') + A.thr('cow') : p.kind === 'noads' ? '' : COIN}<span><b>${p.kind === 'coins' ? p.coins : p.kind === 'starter' ? T('Royal starter') : T('No ads')}</b>${p.kind === 'starter' ? `<small>King Cake, Flying Cow, ${p.coins} ${COIN}</small>` : p.kind === 'noads' ? `<small>${T('Removes ads between matches forever')}</small>` : ''}</span><em>${esc(Y.price(p))}</em></button>`;
      box.innerHTML = `<div class="shh"><h2>${T('Shop')}</h2><span class="pill">${COIN}<b>${P.coins}</b></span></div><div class="tabs" role="tablist">${[['throw', 'Throws'], ['hero', 'Characters'], ['coins', 'Coins']].map(([k, n]) => `<button role="tab" aria-selected="${k === tab}" data-tab="${k}" class="${T(n).length > 9 ? 'lng' : ''}">${T(n)}</button>`).join('')}</div>
${tab === 'coins' ? `<div class="stack">${Y.canReward() ? `<button class="pk" data-ad>${COIN}<span><b>+60</b><small>${T('Watch an ad')}</small></span></button>` : ''}${Y.PRODUCTS.map(pack).join('')}</div><p>${Y.canBuy() ? T('Only looks are for sale. Cups are won, never bought.') : T('Purchases work in the Android app. Here everything opens with coins from matches.')}</p>` : `<div class="items">${Object.keys(list).map(item).join('')}</div>${kind === 'throw' ? `<p>${T('When you catch a liar, everyone sees your throw.')}</p>` : ''}`}${close()}`;
    };
    draw();
    v.addEventListener('click', async e => {
      const q = s => e.target.closest(s); let b;
      if ((b = q('[data-tab]'))) { tab = b.dataset.tab; S.play('tap'); draw() }
      else if ((b = q('[data-i]'))) {
        const kind = tab === 'hero' ? 'hero' : 'throw', id = b.dataset.i;
        if (!M.owns(P, kind, id)) { if (!M.buy(P, kind, id)) { S.play('truth'); toast(T('{n} more coins needed', { n: M.price(kind, id) - P.coins })); return } S.play('clean') } else S.play('tap');
        if (kind === 'hero') P.hero = id; else P.thr = id; save(); draw(); home();
      } else if (q('[data-ad]')) { if (await Y.rewarded()) { P.coins += 60; save(); S.play('coin'); draw(); home() } }
      else if ((b = q('[data-p]'))) { if (!Y.canBuy()) return toast(T('Purchases work in the Android app')); if (await Y.buy(b.dataset.p)) { grant(b.dataset.p); save(); S.play('clean'); draw(); home() } }
    });
  }
  function grant(id, again) {
    const p = Y.PRODUCTS.find(x => x.id === id); if (!p) return;
    if (p.kind === 'noads') P.noads = 1; else if (p.kind === 'starter') { M.give(P, 'hero', p.hero); M.give(P, 'throw', p.thr); if (!again && !P.starter) P.coins += p.coins; P.starter = 1 } else if (!again) P.coins += p.coins;
  }

  function league() {
    M.roll(P, now()); const rows = M.table(P, now()), end = P.tier < M.LEAGUES.length - 1;
    const row = x => `<li class="${x.me ? 'me1' : ''} ${x.zone}"><i>${x.place}</i>${A.hero(x.hero, x.zone === 'up' ? 'happy' : x.zone === 'down' ? 'worry' : 'idle')}<b>${x.me ? T('You') : esc(x.name)}</b>${x.bot ? `<span class="bot">${T('BOT')}</span>` : ''}<em>${x.cups}</em></li>`;
    const v = sheet(`<div class="lgh">${badge(P.tier, 54)}<div><h2>${T(M.LEAGUES[P.tier])}</h2><small>${left()}</small></div></div><div class="steps">${M.LEAGUES.map((_, i) => `<span class="${i > P.tier ? 'dim' : ''}">${badge(i, 26)}</span>`).join('')}</div><p>${end ? T('Top {n} move up', { n: M.MOVE }) : T('This is the top league')}${P.tier ? '. ' + T('Last {n} drop down', { n: M.MOVE }) : ''}</p><ol class="tb">${rows.map(row).join('')}</ol><p class="sm">${T('Names marked BOT are computer players.')}</p>${close()}`, false, 'wide');
    const m = v.querySelector('.me1'), l = v.querySelector('.tb'); if (m && l) l.scrollTop = Math.max(0, m.offsetTop - l.offsetTop - 90);
  }
  function weekEnd(r) {
    S.play(r.to > r.from ? 'win' : 'clean');
    sheet(`<div style="display:grid;place-items:center">${badge(r.to, 90)}</div><h2>${r.to > r.from ? T('You moved up!') : r.to < r.from ? T('You dropped down') : T('Week finished')}</h2><p>${T('Place {n} of {m}', { n: r.place, m: M.SIZE })} · ${T(M.LEAGUES[r.to])}</p>${r.coins ? `<div class="gain">${COIN}+${r.coins}</div>` : ''}<button class="sun" data-x>${T('Next week')}</button>`);
  }

  // состав ботов идёт от зерна партии: у друга по ссылке те же соперники и те же карты
  function lineup(seed, level, used) {
    const r = E.rng(seed ^ 0x51ED270B), ids = Object.keys(A.HERO), thr = Object.keys(A.THROW), out = [];
    used = used || [P.hero]; while (out.length < 3) { const h = ids.splice(Math.floor(r() * ids.length), 1)[0], t = thr[Math.floor(r() * thr.length)], i = out.length; if (used.includes(h)) continue; out.push({ name: A.HERO[h].name, hero: h, thr: t, bot: true, level: Math.max(1, Math.min(3, level + (i === 2 && level === 1 ? 1 : i === 0 && level === 3 ? -1 : 0))) }) }
    return out;
  }
  function play(o) {
    S.play('tap'); const ch = challenge, seed = ch ? ch.seed : Math.floor(Math.random() * 4294967296), level = ch ? ch.level : P.level, bots = o && o.same && last ? last.bots : lineup(seed, level);
    const thr = P.tryThr || P.thr; last = { seed, level, bots, ch }; challenge = null;
    G.start({ seed, teach: P.games < 2, players: [{ name: T('You'), hero: P.hero, thr }].concat(bots), onEnd: end, onQuit: q => { const v = sheet(`<h2>${T('Leave the match?')}</h2>${P.risk ? `<p>${T('The {n} cups at stake will be lost.', { n: P.risk })}</p>` : ''}<div class="two"><button data-x>${T('Stay')}</button><button class="red" data-q>${T('Leave')}</button></div>`); v.querySelector('[data-q]').onclick = () => { P.risk = 0; save(); q(); home() } } });
  }
  async function share(text, url) { // в приложении — окно Android, на сайте — окно браузера, иначе копия в буфер
    if (Y.sheet()) return Y.sheet().share({ text, url }); if (navigator.share) return navigator.share({ text, url });
    await navigator.clipboard.writeText(text + ' ' + url); toast(T('Link copied'));
  }
  // стол с друзьями: net.js
  const person = () => ({ name: P.name || A.HERO[P.hero].name, hero: P.hero, thr: P.tryThr || P.thr });
  const fail = e => toast(e && /too_many/.test(e.message) ? T('Try again later') : T('No connection'));
  function friends(code) {
    const v = sheet(`<h2>${T('Play with friends')}</h2><label class="fl"><span>${T('Your name')}</span><input id="nm" maxlength="14" autocomplete="off" value="${esc(P.name || '')}" placeholder="${esc(A.HERO[P.hero].name)}"></label>
${code ? '' : `<button class="big red" id="mk">${T('New table')}</button>`}<label class="fl"><span>${T('Table code')}</span><input id="cd" class="cd" maxlength="8" autocomplete="off" autocapitalize="off" spellcheck="false" value="${code || ''}"></label><button class="${code ? 'big red' : 'sun'}" id="jn">${T('Join')}</button>${close()}`);
    const go = async f => { P.name = $('nm').value.replace(/[<>&"@\\\/]/g, '').trim().slice(0, 14); save(); v.querySelectorAll('button').forEach(b => b.disabled = true); let t; try { t = await f() } catch (e) { fail(e); t = null }
      if (typeof t === 'number') { toast(t === -1 ? T('There is no such table') : t === -2 ? T('This table is full') : T('The match has already begun')); t = null }
      if (!t) return v.querySelectorAll('button').forEach(b => b.disabled = false); v.remove(); sit(t) };
    if ($('mk')) $('mk').onclick = () => go(() => N.create(person(), P.level));
    $('jn').onclick = () => { const c = N.code($('cd').value); if (c.length < 6) return toast(T('There is no such table')); go(() => N.join(c, person())) };
  }
  const link = () => 'https://uyzo.github.io/kubiki/pie/?r=' + tb.id;
  function sit(t) {
    tb = t; let seen = t.st.playing ? 0 : t.st.gen; try { if (/github\.io$/.test(root.location.hostname)) root.history.replaceState(null, '', '?r=' + t.id) } catch (_) {}
    t.onLost = () => { if (tb !== t) return; const was = last && last.room; tb = null; clearUrl(); if (was) G.stop(); $('layer').innerHTML = ''; home(); toast(T('The table is closed')) };
    t.onChange = st => { if (tb !== t) return; if (st.playing && st.gen !== seen) { seen = st.gen; begin(st) } else if ($('lob')) paint() };
    if (t.st.playing) { seen = t.st.gen; begin(t.st) } else lobby();
  }
  const clearUrl = () => { try { if (/github\.io$/.test(root.location.hostname)) root.history.replaceState(null, '', root.location.pathname) } catch (_) {} };
  function away() { const t = tb; tb = null; if (last) last.room = 0; clearUrl(); if (t) t.leave() }
  function lobby() {
    if (!tb) return; if (last) last.room = 0; $('layer').innerHTML = '';
    const v = sheet(`<h2>${T('Play with friends')}</h2><div class="code" id="code" aria-label="${T('Table code')}">${tb.id.toUpperCase()}</div><div class="lob" id="lob"></div><p>${T('Empty seats go to bots.')}</p><button class="sun" id="inv">${T('Invite friends')}</button><div id="lgo"></div><button id="lv2">${T('Leave')}</button>`, true);
    $('inv').onclick = async () => { const t = T('Sit down at my Pie or Lie table! Code: {c}', { c: tb.id.toUpperCase() }), u = link(); try { await share(t, u) } catch (_) {} };
    $('lv2').onclick = () => { away(); v.remove(); home() }; paint();
  }
  function paint() {
    const st = tb.st, host = st.me === st.host, n = st.seats.length, bots = [0, 1, 2, 3].map(i => st.seats.find(x => x.seat === i));
    $('lob').innerHTML = bots.map(x => x ? `<div class="${x.gone ? 'dim' : ''}">${A.hero(A.HERO[x.hero] ? x.hero : 'crumb', 'happy')}<b>${x.seat === st.me ? T('You') : esc(x.name)}</b></div>` : `<div class="bt"><span>+</span><b class="bot">${T('BOT')}</b></div>`).join('');
    const h = host ? (n > 1 ? 'go' : 'wait') : 'host', g = $('lgo'); if (tb.trouble) g.dataset.k = ''; if (g.dataset.k === h) return; g.dataset.k = h;
    g.innerHTML = tb.trouble ? `<p>${T('No connection')}</p>` : h === 'go' ? `<button class="big red" id="st">${T('Play')}</button>` : `<p class="hi">${h === 'wait' ? T('Waiting for friends…') : T('The host will start the match')}</p>`;
    if ($('st')) $('st').onclick = () => { $('st').disabled = true; tb.start().catch(e => { fail(e); g.dataset.k = ''; paint() }) };
  }
  function begin(st) {
    const used = st.seats.map(x => x.hero), bots = lineup(st.seed, st.level, used), ps = [0, 1, 2, 3].map(i => { const x = st.seats.find(q => q.seat === i); return x ? { name: x.name, hero: A.HERO[x.hero] ? x.hero : 'crumb', thr: A.THROW[x.thr] ? x.thr : 'pie', bot: false, level: 2 } : bots.shift() });
    $('layer').innerHTML = ''; last = { seed: st.seed, level: st.level, bots: [], room: 1 }; challenge = null; S.play('deal');
    G.start({ seed: st.seed, me: st.me, net: tb.play(), teach: P.games < 2, players: ps, onEnd: end, onQuit: q => { const v = sheet(`<h2>${T('Leave the match?')}</h2><p>${T('A bot will play for you.')}</p><div class="two"><button data-x>${T('Stay')}</button><button class="red" data-q>${T('Leave')}</button></div>`); v.querySelector('[data-q]').onclick = () => { away(); q(); home() } } });
  }
  function end(r) {
    const fr = !!(tb && last && last.room); if (fr) tb.done();
    M.roll(P, now()); const f = M.finish(P, r.place, now()); delete P.tryThr; save(); S.play(r.place === 1 ? 'win' : 'lose'); const w = r.place === 1, ch = last.ch;
    const big = A.hero(P.hero, w ? 'happy' : 'worry', w ? '' : '#fff6e6');
    const v = sheet(`<div class="ehero">${big}</div><h2>${w ? T('Clean face! You win') : T('Place {n} of {m}', { n: r.place, m: 4 })}</h2>
${ch ? `<p>${r.place < ch.place ? T('You beat your friend!') : r.place === ch.place ? T('Same place as your friend') : T('Your friend did better')}</p>` : ''}
<div class="gain"><span>${CUP}+${f.gain}</span><span id="gc">${COIN}+${f.coins}</span></div>${f.doubled ? `<p class="hi">${T('The stake paid off: cups doubled!')}</p>` : f.lost ? `<p class="lo">${T('The stake is gone: −{n} cups', { n: f.lost })}</p>` : f.first ? `<p>${T('First win of the day')}</p>` : ''}
${f.can && !fr ? `<button class="stake" id="stake">${T('Double or nothing: stake {n}', { n: f.can })}&nbsp;${CUP}<small>${T('Finish 1st or 2nd in the next match')}</small></button>` : ''}
${Y.canReward() ? `<button id="ad2">${T('Watch an ad: double coins')}</button>` : ''}${fr ? `<button class="big red" id="toT">${T('Back to the table')}</button><div class="two" hidden>` : `<button class="big red" id="again">${w ? T('Play again') : T('Revenge!')}</button><div class="two"><button id="toHome">${T('Home')}</button>${site ? `<button id="dare">${T('Dare a friend')}</button>` : `<button id="toL">${T('League')}</button>`}`}</div>`, true);
    const go = async same => { v.remove(); await Y.afterWin(P.games, P.noads); play({ same }) };
    if (fr) $('toT').onclick = () => { v.remove(); G.stop(); home(); lobby() }; else { $('again').onclick = () => go(!w); $('toHome').onclick = () => { G.stop(); home() } } if ($('toL')) $('toL').onclick = league;
    if ($('stake')) $('stake').onclick = () => { if (M.stake(P, f)) { save(); S.play('coin'); go(false) } };
    if ($('ad2')) $('ad2').onclick = async () => { if (await Y.rewarded()) { P.coins += f.coins; save(); S.play('coin'); $('gc').innerHTML = COIN + '+' + f.coins * 2; $('ad2').remove() } };
    if ($('dare')) $('dare').onclick = async () => {
      const u = 'https://uyzo.github.io/kubiki/pie/?c=' + last.seed.toString(36) + '.' + last.level + '.' + r.place, t = T('I took place {n} in Pie or Lie. Same cards, same table. Can you beat me?', { n: r.place });
      try { await share(t, u) } catch (_) {}
    };
  }
  root.APP = { rules, home, play, shop, league, end, weekEnd, get P() { return P }, set P(x) { P = Object.assign(M.fresh(), x) }, get last() { return last }, set last(x) { last = x } };
  root.LV = LV; home();
  Y.onBack(() => { // верхнее окно закрываем, из партии спрашиваем, с главной выходим
    const v = [...document.querySelectorAll('#layer .veil')].pop(); if (v) { const x = v.querySelector('[data-x]'); if (x) x.click(); return true }
    if (!$('game').hidden) { $('quit').click(); return true } return false;
  }); if (guest && N.on()) friends(guest);
})(window);
