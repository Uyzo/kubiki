// Pie or Lie: экран партии. Правила — engine.js, здесь только показ и ввод.
(function (root) {
  'use strict';
  const E = root.PIE, A = root.ART, S = root.SND, T = (k, v) => root.T(k, v), $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const FN = { cherry: 'Cherry', lemon: 'Lemon', berry: 'Blueberry', gold: 'Golden: fits any order', flip: 'Reverse', peek: 'Peek', swap: 'New order' };
  const DOME = ['#ff5d7f', '#ffd447', '#5bd0c4', '#7fa8ff', '#b98bff', '#ffa24d'];
  const UI = { menu: '<svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>', help: '<svg viewBox="0 0 24 24"><path d="M8 9q0-5 4-5t4 4q0 3-4 5v2M12 19.500v.5" stroke="currentColor" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>' };
  let g = null, run = 0, opts = null, sel = [], want = null, fast = 1, mood = [], say = [], msg = '', shown = null, ME = 0, net = null, face = 0, since = 0;
  const FACES = ['idle', 'smug', 'worry', 'happy'], LIMIT = 30; // за столом с друзьями: лицо выбираешь сам, на ход 30 секунд

  const sleep = ms => new Promise(r => setTimeout(r, ms / fast));
  const card = (c, x = '') => `<${x.includes('data-i') ? 'button' : 'div'} class="card ${E.SPECIAL[c] ? 'sp' : c === 'gold' ? 'gold' : ''} ${x.replace(/data-i.*/, '')}" ${(x.match(/data-i.*/) || [''])[0]}>${A.icon(c)}</${x.includes('data-i') ? 'button' : 'div'}>`;
  const back = '<div class="card back"></div>';
  const dots = p => `<span class="dots" role="img" aria-label="${esc(T('{n} buttons left', { n: p.pressed.filter(x => !x).length }))}">${p.pressed.map(x => `<i class="${x ? 'p' : ''}"></i>`).join('')}</span>`;
  const throwOf = i => opts.players[i].thr || 'pie';
  const faceOf = i => A.hero(opts.players[i].hero, g.over && g.outs[g.outs.length - 1] === i ? 'happy' : mood[i] || 'idle', opts.players[i].sp);
  const bubble = i => say[i] ? `<div class="say ${say[i].lie ? 'lie' : ''}">${say[i].h}</div>` : '';

  function draw() {
    const me = g.players[ME], L = E.legal(g), my = want && want.k === 'turn' && g.turn === ME;
    const seat = p => `<div class="seat ${E.actor(g) === p.i ? 'on' : ''} ${p.out ? 'out' : ''}" data-s="${p.i}">${bubble(p.i)}${faceOf(p.i)}<div class="tag"><b>${esc(p.name)}</b><small>${p.bot ? '<span class="bot">' + T('BOT') + '</span>' : ''}${p.out ? T('Out') : '<svg viewBox="0 0 12 14" width="10" height="12"><rect x="1" y="1" width="10" height="12" rx="2.5" fill="#ee4266" stroke="#2a1330" stroke-width="2"/></svg>' + p.hand.length}</small>${p.out ? '' : dots(p)}</div></div>`;
    const pile = shown ? shown.cards.map((c, i) => card(c, (E.good(c, shown.order) ? 'fine' : 'bad') + ' rv')).join('') : g.last ? Array(g.last.n).fill(back).join('') : '';
    const special = my && sel.length === 1 && L.special.includes(sel[0]) ? me.hand[sel[0]] : null;
    let acts;
    if (me.out) acts = net ? `<button class="one" disabled>${T('Wait…')}</button>` : `<button class="one sun" id="skip">${T('Skip to the end')}</button>`;
    else if (special) acts = `<button class="sun ${g.phase === 'decide' ? 'one' : ''}" id="use">${T(FN[special])}</button>` + (g.phase === 'decide' ? '' : `<button id="serve">${T('Serve face down')}</button>`);
    else if (my && L.believe) acts = `<button id="believe">${T('I believe it')}</button><button class="red" id="lie">${T('LIE!')}</button>`;
    else acts = `<button class="sun ${L.call && my ? '' : 'one'}" id="serve" ${my && sel.length && sel.length <= 3 && L.serve ? '' : 'disabled'}>${my ? sel.length ? T('Serve {n}', { n: sel.length }) : T('Pick 1–3 cards') : T('Wait…')}</button>` + (my && L.call ? `<button class="red" id="lie">${T('LIE!')}</button>` : '');
    $('game').innerHTML = `<div class="awn"></div>
<div class="top"><button class="x" id="quit" aria-label="${T('Leave the match')}">${UI.menu}</button><span class="pill ${g.hot ? 'hot' : ''}">${g.hot ? T('Hot oven: +1 button') : T('Round {n}', { n: g.round })}</span><button class="x" id="help" aria-label="${T('Rules')}">${UI.help}</button></div>
<div class="seats">${[1, 2, 3].map(d => seat(g.players[(ME + d) % 4])).join('')}</div>
<div class="table"><div class="order" id="order">${A.icon(g.order)}<span><small>${T('Order')}</small>${T(FN[g.order])}</span></div><div class="pile">${pile}</div><div class="msg" role="status">${msg}</div></div>
<div class="me"><div class="row">${net && !me.out ? `<button class="mine pick ${E.actor(g) === ME ? 'on' : ''}" id="face" aria-label="${T('Character')}">` : `<div class="mine ${E.actor(g) === ME ? 'on' : ''}">`}${bubble(ME)}${faceOf(ME)}${dots(me)}${net && !me.out ? '</button>' : '</div>'}<div class="hand">${me.hand.map((c, i) => card(c, `${E.good(c, g.order) ? 'ok' : ''} data-i="${i}" aria-pressed="${sel.includes(i)}" aria-label="${esc(T(FN[c]))}"`)).join('')}</div></div><div class="acts">${acts}</div>${my && net ? `<i class="tm" style="animation-duration:${LIMIT}s;animation-delay:-${((Date.now() - since) / 1000).toFixed(1)}s"></i>` : ''}</div>`;
    const on = (id, f) => { const b = $(id); if (b) b.onclick = f };
    $('game').querySelectorAll('.hand .card').forEach(b => b.onclick = () => { const i = +b.dataset.i; S.play('tap'); if (sel.includes(i)) sel = sel.filter(x => x !== i); else { if (E.SPECIAL[me.hand[i]] || (sel.length === 1 && E.SPECIAL[me.hand[sel[0]]])) sel = []; sel = sel.concat(i).slice(-3) } draw() });
    on('face', () => { face = (face + 1) % FACES.length; mood[ME] = FACES[face]; S.play('tap'); draw() });
    on('serve', () => give(Object.assign({ a: 'serve', idx: sel.slice() }, net ? { f: face } : {}))); on('lie', () => give({ a: 'call' })); on('believe', () => give({ a: 'believe' }));
    on('use', () => { const i = sel[0]; if (me.hand[i] === 'swap') askOrder(i); else give({ a: 'special', i }) });
    on('quit', () => opts.onQuit(() => stop())); on('help', () => root.APP.rules()); on('skip', () => { fast = 40; $('skip').disabled = true });
  }
  function give(m) { if (!want) return; const w = want; want = null; sel = []; S.play('tap'); w.res(m) }
  const ask = k => new Promise(res => { want = { k, res } });
  function askOrder(i) {
    const v = document.createElement('div'); v.className = 'veil';
    v.innerHTML = `<div class="box"><h2>${T('New order')}</h2><div class="two">${E.FILL.filter(f => f !== g.order).map(f => `<button data-f="${f}" style="display:grid;place-items:center;gap:4px;padding:12px;font-size:16px">${A.icon(f).replace('class="ic"', 'class="ic" style="width:64px;height:64px"')}${T(FN[f])}</button>`).join('')}</div></div>`;
    v.onclick = e => { const b = e.target.closest('[data-f]'); if (b) { v.remove(); give({ a: 'special', i, arg: b.dataset.f }) } else if (e.target === v) v.remove() };
    $('layer').append(v);
  }
  const nm = i => i === ME ? T('You') : esc(g.players[i].name);
  // лицо бота после подачи: слабые боты плохо скрывают враньё, сильные держат лицо
  function poker(i, lying) {
    const lv = g.players[i].level, r = Math.random();
    mood[i] = lying ? (r < [0, .7, .42, .15][lv] ? 'worry' : r < .85 ? 'smug' : 'idle') : (r < [0, .08, .16, .15][lv] ? 'worry' : r < .5 ? 'smug' : 'idle');
  }

  const mine = e => e.who === ME; let mv = null;
  async function show(ev, id) {
    for (const e of ev) {
      if (id !== run) return;
      if (e.t === 'deal') {
        await sleep(250); shown = null; say = []; sel = []; mood = mood.map((m, i) => g.players[i].out ? m : 'idle'); msg = e.turn === ME ? T('You start') : T('{p} starts', { p: nm(e.turn) }); S.play('deal'); draw(); $('order').classList.add('turn');
        if (e.round === E.HOT) { msg = T('Hot oven! Every penalty is one button more'); draw() } await sleep(900);
      } else if (e.t === 'serve') {
        say = []; say[e.who] = { h: `${e.n} × ${A.icon(e.order)}` }; S.play('serve'); if (g.players[e.who].bot) poker(e.who, !g.last.cards.every(c => E.good(c, g.last.order))); else if (net) mood[e.who] = FACES[(mv && mv.f) | 0] || 'idle';
        msg = e.left === 0 ? T('{p}: last cards! Believe it or not?', { p: nm(e.who) }) : ''; shown = null; draw(); await sleep(!mine(e) ? 900 : 550);
      } else if (e.t === 'call') {
        say = []; say[e.who] = { h: T('LIE!'), lie: 1 }; mood[e.who] = 'angry'; mood[e.on] = 'worry'; msg = !mine(e) ? T('{p} calls the lie', { p: nm(e.who) }) : T('You call the lie'); S.play('lie'); S.buzz(40); draw(); await sleep(950); if (id !== run) return;
        shown = { cards: e.cards, order: e.order }; mood[e.who] = e.lie ? 'happy' : 'shock'; mood[e.on] = e.lie ? 'shock' : 'happy';
        msg = e.lie ? T('{p} lied with {n}', { p: nm(e.on), n: e.fakes }) : !mine(e) ? T('It was true! {p} pays', { p: nm(e.who) }) : T('It was true! You pay'); draw(); S.play(e.lie ? 'liar' : 'truth');
        const st = document.createElement('div'); st.className = 'stamp'; st.innerHTML = `<b class="${e.lie ? '' : 'ok'}">${e.lie ? T('LIAR!') : T('TRUE!')}</b>`; $('order').append(st);
        await sleep(1900);
      } else if (e.t === 'peek') {
        say = []; say[e.who] = { h: A.icon('peek') }; mood[e.who] = 'think'; msg = !mine(e) ? T('{p} peeked under the cards', { p: nm(e.who) }) : T('Only you see this'); draw();
        if (mine(e)) { shown = { cards: e.cards, order: g.last.order }; draw() } await sleep(!mine(e) ? 900 : 1500);
      } else if (e.t === 'swap') { say = []; say[e.who] = { h: A.icon(e.order) + ' !' }; msg = T('{p} changed the order', { p: nm(e.who) }); S.play('truth'); draw(); $('order').classList.add('turn'); await sleep(950) }
      else if (e.t === 'flip') { say = []; say[e.who] = { h: A.icon('flip') }; msg = T('Reverse! Back to {p}', { p: nm(e.turn) }); S.play('serve'); draw(); await sleep(950) }
      else if (e.t === 'clean') { say = []; mood[e.who] = 'happy'; msg = e.fixed >= 0 ? T('Clean plate! {p}: one button is fresh again', { p: nm(e.who) }) : T('Clean plate for {p}!', { p: nm(e.who) }); S.play('clean'); draw(); await sleep(1500) }
      else if (e.t === 'over') { shown = null; say = []; draw(); await sleep(500) }
    }
  }

  // пирогомёт: шесть кнопок того, кто попался
  function machine() {
    const w = g.press.who, p = g.players[w], v = document.createElement('div'); v.className = 'veil'; v.id = 'pom'; const free = p.pressed.filter(x => !x).length;
    v.innerHTML = `<div class="in"><h2>${w !== ME ? T('{p} pushes the button', { p: nm(w) }) : T('Push a button!')}</h2><div class="pill" id="odds">${T('Pie chance: 1 in {n}', { n: free })}</div><div class="st">${A.hero(opts.players[w].hero, 'worry')}</div>
<div class="mach">${DOME.map((c, i) => `<button class="dome ${p.pressed[i] ? 'dn' : ''}" style="--c:${c}" data-b="${i}" ${p.pressed[i] || w !== ME ? 'disabled' : ''} aria-label="${esc(T('Button {n}', { n: i + 1 }))}"></button>`).join('')}</div></div>`;
    v.querySelector('.mach').onclick = e => { const b = e.target.closest('.dome'); if (b && !b.disabled) give({ a: 'press', b: +b.dataset.b }) };
    $('layer').append(v); return v;
  }
  async function presses(id) {
    const w = g.press.who, v = machine(); let rest = [];
    while (g.phase === 'press' && g.press.who === w && id === run) {
      const left = g.press.left; v.querySelector('h2').textContent = (w !== ME ? T('{p} pushes the button', { p: g.players[w].name }) : T('Push a button!')) + (left > 1 ? ' ×' + left : '');
      const m = await move(w, 'press', id);
      if (id !== run) break; if (!m || m.a !== 'press' || g.players[w].pressed[m.b] !== false) continue;
      const from = g.press.from, d = v.querySelector(`[data-b="${m.b}"]`), st = v.querySelector('.st'); v.querySelectorAll('.dome').forEach(b => b.disabled = true);
      d.classList.add('dn'); S.play('click'); S.buzz(20); st.classList.add('shake'); S.play('drum'); await sleep(760); st.classList.remove('shake');
      const ev = E.press(g, m.b), hit = ev[0].t === 'splat';
      if (hit) {
        const th = A.THROW[throwOf(from)], f = document.createElement('div'); f.className = 'fly'; f.innerHTML = A.thr(throwOf(from)); d.classList.remove('dn'); d.classList.add('hit'); st.append(f); S.play('fly');
        const side = (from - ME + 4) % 2 ? 1 : -1; await (f.animate ? f.animate([{ transform: `translate(${side * 260}px,150px) scale(2.2) rotate(${side * -400}deg)` }, { transform: `translate(${side * 90}px,-120px) scale(1.5) rotate(${side * -160}deg)`, offset: .55 }, { transform: 'none' }], { duration: Math.max(1, 460 / fast), easing: 'ease-in' }).finished.catch(() => {}) : 0);
        opts.players[w].sp = th.c; f.remove(); st.innerHTML = A.hero(opts.players[w].hero, 'shock', th.c) + `<div class="boom">${th.w}</div>`; v.classList.add('quake'); S.play('splat'); S.buzz([60, 40, 120]);
        v.querySelector('h2').textContent = w !== ME ? T('{p} is out!', { p: g.players[w].name }) : T('You got pied!'); $('odds') && ($('odds').textContent = from !== ME ? T('Thrown by {p}', { p: g.players[from].name }) : T('Nice throw!')); await sleep(1900);
      } else {
        S.play('safe'); st.innerHTML = A.hero(opts.players[w].hero, 'happy'); const n = g.players[w].pressed.filter(x => !x).length; v.querySelector('#odds').textContent = T('Phew! Next time 1 in {n}', { n }); await sleep(950);
        if (ev[0].left > 0) { st.innerHTML = A.hero(opts.players[w].hero, 'worry'); if (w === ME) v.querySelectorAll('.dome:not(.dn)').forEach(b => b.disabled = false) }
      }
      rest = ev.slice(1);
    }
    v.remove(); return rest;
  }

  // чей-то ход: бот думает здесь, человек за этим телефоном нажимает, друг присылает. У всех телефонов ходы и случайные числа одинаковы
  async function move(a, k, id) {
    const bot = () => E.think(E.view(g, a), g.br);
    if (g.players[a].bot) { await sleep(k === 'press' ? 850 : 650 + Math.random() * 900); return id === run ? bot() : null }
    if (!net) return ask(k);
    since = Date.now(); const nx = net.next(a); let m;
    if (a === ME) {
      const p = ask(k); if (k === 'turn') draw(); const w = want;
      m = await Promise.race([p.then(x => ({ own: x })), nx]); if (id !== run) return null;
      if (m && m.own) { draw(); net.send(a, m.own); m = await nx } else if (want === w) { want = null; sel = []; document.querySelectorAll('#layer .veil:not(#pom)').forEach(x => x.remove()) }
    } else m = await nx;
    if (id !== run || !m) return null;
    fast = net.behind() > 1 ? 25 : root.PIE_FAST || 1; mv = m;
    return m.a === 'auto' ? bot() : m;
  }
  async function start(o) {
    opts = o; net = o.net || null; ME = o.me || 0; face = 0; mv = null; const id = ++run; fast = 1; sel = []; say = []; shown = null; want = null; $('layer').innerHTML = ''; o.players.forEach(p => delete p.sp);
    g = E.create({ seed: o.seed, players: o.players }); mood = g.players.map(() => 'idle'); $('home').hidden = true; $('game').hidden = false; msg = ''; draw();
    await show([{ t: 'deal', order: g.order, turn: g.turn, round: 1 }], id);
    const tips = Object.assign(o.teach ? { serve: 1, call: 1 } : {}, net ? { face: 1 } : {});
    while (!g.over && id === run) {
      const a = E.actor(g); let ev;
      if (g.phase === 'press') ev = await presses(id);
      else if (a === ME && !g.players[a].out) {
        const L = E.legal(g); msg = L.believe ? msg : L.call ? T('Serve, or call the lie') : T('Serve cards. Lying is allowed!'); const p = move(a, 'turn', id); draw();
        if (L.call && tips.call && !tips.face) { tips.call = 0; tip(T('Look at their face. Nervous? Shout LIE! If you are wrong, you push a button.')) } else if (tips.face) { tips.face = 0; tip(T('Tap your character to pick a face before you serve. Friends will see it.')) } else if (tips.serve) { tips.serve = 0; tip(T('Pick 1–3 cards and serve them face down as {f}. Wrong ones too, if you dare.', { f: T(FN[g.order]) })) }
        const m = await p; if (id !== run) return; if (!m || m.a === 'press') continue; msg = ''; ev = E.act(g, m); if (!ev) continue; if (m.a === 'special' && ev[0].t === 'peek') { await show(ev, id); continue } shown = null;
      } else {
        draw(); const m = await move(a, 'turn', id); if (id !== run) return; if (!m || m.a === 'press') continue; ev = E.act(g, m); if (!ev) continue;
      }
      await show(ev, id);
    }
    if (id !== run) return;
    const place = g.outs.slice().reverse().indexOf(ME) + 1; fast = 1; o.onEnd({ place, winner: g.outs[g.outs.length - 1], rounds: g.round, seed: o.seed });
  }
  function tip(t) { const d = document.createElement('div'); d.className = 'tip'; d.textContent = t; $('game').querySelector('.table').append(d) }
  function stop() { run++; want = null; if (net) { net.close(); net = null } $('layer').innerHTML = ''; $('game').hidden = true; $('home').hidden = false }
  root.GAME = { start, stop, esc, FN, UI, get g() { return g }, give, get want() { return want }, speed(x) { fast = x } };
})(window);
