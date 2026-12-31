// Bamo: вход и сохранение. Гость — безымянный игрок Supabase; почта или Google привязываются к нему же, поэтому друзья, лига и номер не теряются.
// Прогресс хранится на телефоне, а после входа ещё и на сервере (bamo_save, один слепок с номером rev).
(function (root) {
  'use strict';
  const N = root.NET, L = root.LIVE, M = root.META, S = root.SND, A = root.ART, T = (k, v) => root.T(k, v), U = () => root.UI, P = () => root.APP.P, $ = id => document.getElementById(id), SB = () => root.KubikiSB, K1 = 'bamo.pkce', GIFT = { coins: 500, box: 2 };
  const native = () => root.Monet && root.Monet.native(), BACK = () => native() ? 'uz.uyzo.bamo://auth' : location.origin + location.pathname, can = () => N.on() && SB() && SB().http;
  const say = { invalid_credentials: 'Wrong e-mail or password', email_exists: 'This e-mail already has an account. Sign in instead.', user_already_exists: 'This e-mail already has an account. Sign in instead.', weak_password: 'The password is too simple: at least 8 characters', email_address_invalid: 'Check the e-mail address', validation_failed: 'Check the e-mail address', over_email_send_rate_limit: 'Too many letters, try in an hour', over_request_rate_limit: 'Too many tries, wait a little', email_not_confirmed: 'Open the letter we sent and confirm the e-mail first' };
  const why = e => T(say[e && e.code] || (/too_many/.test(e && e.message) ? 'Too many tries, wait a little' : 'No connection, try again'));

  // ---- сохранение на сервере
  let dirty = false, busy = false, asked = false; const slim = p => { const o = Object.assign({}, p); delete o.acc; delete o.rev; return o }, sig = p => [p.games, p.coins, p.gems, (p.own || []).length, (p.buys || []).length].join();
  function take(p, data, rev) { const acc = p.acc, old = Object.assign({}, p); for (const k of Object.keys(p)) delete p[k]; Object.assign(p, M.fresh(Date.now()), data, { acc, rev }); if (acc) acc.sig = sig(p); const n = L.carry(p, old, Date.now()); A.setSkin(p.card); U().save(); dirty = n > 0; if ($('game').hidden) { $('layer').innerHTML = ''; root.APP.home() } if (n) setTimeout(() => push(true), 50) }
  async function push(force) {
    const p = P(); if (!can() || !p.acc || busy || (!dirty && !force) || (!force && !$('game').hidden && !document.hidden)) return; busy = true; dirty = false; const s = sig(p);
    try { const r = await N.rpc('bamo_save', { p_data: slim(p), p_rev: p.rev || 0 }); if (r.data) await choose(p, r); else { p.rev = r.rev; p.acc.at = Date.now(); p.acc.sig = s; keepLocal() } } catch (_) { dirty = true } finally { busy = false }
  }
  let quiet = false; const keepLocal = () => { quiet = true; U().save(); quiet = false }, touch = () => { if (!quiet) dirty = true };
  // на сервере другой прогресс: игрок выбирает, какой оставить. Пустой телефон и телефон, где с прошлого сохранения ничего не менялось, берут серверный молча.
  // Купленное за деньги переносится в любом случае (L.carry)
  function choose(p, r) {
    if (p.games < 3 || (p.rev && p.acc && p.acc.sig === sig(p))) { take(p, r.data, r.rev); return Promise.resolve() } if (asked) return Promise.resolve(); asked = true;
    const card = (q, t, id) => `<button class="rowb" id="${id}"><span class="av" style="background:${A.heroBg(M.code(q))}">${A.hero(M.code(q), 'idle')}</span><p><b>${T(t)}</b><small>${T('Matches')}: ${q.games || 0} · ${T('Wins')}: ${q.wins || 0}</small><span class="in1">${U().coin(q.coins || 0)}${U().gem(q.gems || 0)}</span></p></button>`;
    return new Promise(done => { const d = U().sheet(T('Which progress to keep?'), card(Object.assign(M.fresh(0), r.data), 'From the account', 'c1') + card(p, 'From this phone', 'c2') + `<p class="note">${T('The other one will be replaced.')} ${T('Purchases from both are kept.')}</p>`), end = () => { asked = false; d.onclose = null; d.remove(); done() }; d.onclose = () => { asked = false; dirty = true; done() };
      d.querySelector('#c1').onclick = () => { take(p, r.data, r.rev); end() }; d.querySelector('#c2').onclick = () => { p.rev = r.rev; L.carry(p, r.data, Date.now()); keepLocal(); dirty = true; if ($('game').hidden) root.APP.home(); end(); setTimeout(() => push(true), 50) } });
  }
  // вход получился: чей это игрок, что у него сохранено
  async function entered(kind, mail) {
    const p = P(), first = !p.accgift; p.acc = { kind, mail: mail || '' }; p.rev = 0; const r = await N.rpc('bamo_load', {}); if (r && r.data) await choose(p, r); else { p.rev = 0; await push(true) }
    if (first && !P().accgift) { P().accgift = 1; L.mail(P(), 'acc', {}, GIFT, Date.now(), 'acc') } dirty = true; U().save(); await push(true); S.play('win'); U().toast(T('Your progress is saved to the account')); root.APP.home();
  }

  // ---- почта и пароль
  const okMail = m => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m);
  async function create(mail, pass) { const u = await SB().http('/auth/v1/user', { email: mail, password: pass }, 'PUT'); if ((u.email || '').toLowerCase() === mail.toLowerCase()) return entered('email', mail); U().toast(T('Open the letter we sent and confirm the e-mail first')) }
  async function login(mail, pass) { SB().keep(await SB().open('/auth/v1/token?grant_type=password', { email: mail, password: pass })); N.again(); return entered('email', mail) }

  // ---- Google: страница входа в браузере телефона, обратно по адресу uz.uyzo.bamo://auth
  const b64 = a => btoa(String.fromCharCode(...new Uint8Array(a))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  async function google(plain) {
    const v = b64(crypto.getRandomValues(new Uint8Array(48))), c = b64(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(v))), q = 'provider=google&redirect_to=' + encodeURIComponent(BACK()) + '&code_challenge=' + c + '&code_challenge_method=s256&prompt=select_account'; localStorage.setItem(K1, JSON.stringify({ v, plain: !!plain, t: Date.now() }));
    // привязать к гостю; если этот Google уже чей-то аккаунт, вернёмся с ошибкой и войдём в него
    location.href = plain ? SB().url + '/auth/v1/authorize?' + q : (await SB().http('/auth/v1/user/identities/authorize?' + q + '&skip_http_redirect=true', null, 'GET')).url;
  }
  async function back(url) {
    let k = null; try { k = JSON.parse(localStorage.getItem(K1) || 'null') } catch (_) {} if (!k || Date.now() - k.t > 9e5) return; const u = new URL(String(url).replace(/^uz\.uyzo\.bamo:\/\/auth\/?/, 'https://x.test/')), g = n => u.searchParams.get(n) || new URLSearchParams(u.hash.slice(1)).get(n), code = g('code'), err = g('error_code') || g('error'); if (!code && !err) return; localStorage.removeItem(K1);
    try { if (err) { if (err === 'identity_already_exists' && !k.plain) return google(true); return U().toast(T('Google sign-in did not finish')) }
      const s = await SB().open('/auth/v1/token?grant_type=pkce', { auth_code: code, code_verifier: k.v }); SB().keep(s); N.again(); await entered('google', s.user && s.user.email) } catch (e) { U().toast(why(e)) }
  }

  // ---- окно
  const G = '<svg viewBox="0 0 48 48"><path fill="#4285F4" d="M45.100 24.500c0-1.600-.1-3.100-.4-4.500H24v8.500h11.800c-.5 2.800-2.100 5.100-4.400 6.700v5.500h7.100c4.200-3.800 6.600-9.500 6.600-16.200z"/><path fill="#34A853" d="M24 46c5.900 0 10.900-2 14.500-5.300l-7.100-5.500c-2 1.300-4.500 2.100-7.400 2.100-5.700 0-10.500-3.800-12.300-9H4.400v5.700C8 41.100 15.400 46 24 46z"/><path fill="#FBBC05" d="M11.700 28.300c-.4-1.300-.7-2.800-.7-4.300s.3-2.900.7-4.300V14H4.400C2.900 17 2 20.400 2 24s.9 7 2.400 10z"/><path fill="#EA4335" d="M24 10.700c3.200 0 6.100 1.100 8.400 3.300l6.300-6.300C34.900 4.200 29.900 2 24 2 15.400 2 8 6.900 4.400 14l7.300 5.700c1.800-5.200 6.600-9 12.300-9z"/></svg>';
  function account() {
    if (!can()) return U().sheet(T('Account'), `<p>${T('Sign-in with Google or e-mail will open once the server is on. Until then you play as a guest and the progress is kept on this phone.')}</p>`);
    const p = P(), d = U().sheet(T('Account'), ''), q = d.querySelector('.bd'); let work = false; const run = f => async () => { if (work) return; work = true; q.classList.add('wait'); try { await f() } catch (e) { S.play('no'); U().toast(why(e)) } work = false; q.classList.remove('wait') };
    if (p.acc) { q.innerHTML = `<div class="rowb"><span class="ic">${p.acc.kind === 'google' ? G : A.I.mail}</span><p><b class="el"></b><small>${T('Progress is saved to the account')}</small></p></div><button class="soft wide" id="so">${T('Sign out')}</button><button class="soft wide red" id="rm">${T('Delete account')}</button>`; q.querySelector('.el').textContent = p.acc.mail || 'Google';
      q.querySelector('#so').onclick = run(async () => { await push(true); if (dirty) return U().toast(T('No connection, try again')); SB().drop(); wipe() }) }
    else { q.innerHTML = `<p>${T('You play as a guest. Sign in so that coins, cards and purchases are not lost with the phone.')}</p>${p.accgift ? '' : `<div class="rowb hotb"><span class="ic">${A.box(GIFT.box)}</span><p><b>${T('A gift for signing in')}</b><span class="in1">${U().prize(GIFT)}</span></p></div>`}<button class="ggl" id="gg"><i>${G}</i>${T('Continue with Google')}</button><p class="or"><span>${T('or')}</span></p><form id="fm"><input id="em" type="email" autocomplete="email" placeholder="${T('E-mail')}" maxlength="120"><input id="pw" type="password" autocomplete="current-password" placeholder="${T('Password, at least 8 characters')}" maxlength="72"><div class="two"><button class="soft" type="button" id="in">${T('Sign in')}</button><button class="go" type="submit">${T('Create account')}</button></div></form><button class="lnk" id="fg">${T('Forgot the password?')}</button><p class="note">${T('Sign in with Apple will come with the iPhone version.')}</p><button class="lnk red" id="rm">${T('Delete my data')}</button>`;
      const val = () => { const m = q.querySelector('#em').value.trim(), w = q.querySelector('#pw').value; if (!okMail(m)) { U().toast(T('Check the e-mail address')); return null } if (w.length < 8) { U().toast(T('The password is too simple: at least 8 characters')); return null } return [m, w] }, shut = () => { d.onclose = null; d.remove() };
      q.querySelector('#fm').onsubmit = e => { e.preventDefault(); run(async () => { const v = val(); if (v) { await create(...v); if (P().acc) shut() } })() }; q.querySelector('#in').onclick = run(async () => { const v = val(); if (v) { await login(...v); shut() } }); q.querySelector('#gg').onclick = run(() => google());
      q.querySelector('#fg').onclick = run(async () => { const m = q.querySelector('#em').value.trim(); if (!okMail(m)) return U().toast(T('Write your e-mail above')); await SB().open('/auth/v1/recover?redirect_to=' + encodeURIComponent(PAGE), { email: m }); U().toast(T('We sent a letter with a link')) }) }
    q.querySelector('#rm').onclick = () => { const z = U().sheet(T('Delete everything?'), `<p>${T('Coins, gems, cards, looks, friends and the account will be erased for good. Purchases cannot be restored after this.')}</p><div class="two"><button class="soft" data-x>${T('Keep')}</button><button class="bad" id="yes">${T('Delete')}</button></div>`, 'ctr'); z.querySelector('#yes').onclick = run(async () => { await N.rpc('bamo_delete', {}); SB().drop(); wipe() }) };
  }
  // перед первой покупкой гостя: вход по желанию. true — можно платить, false — закрыл или пошёл входить
  function ask() {
    const p = P(); if (!can() || p.acc || p.buyask || (p.buys || []).length) return Promise.resolve(true);
    return new Promise(res => { let go = false; const d = U().sheet(T('Save your purchases'), `<p>${T('You play as a guest. Sign in so that coins, cards and purchases are not lost with the phone.')}</p>${p.accgift ? '' : `<div class="rowb hotb"><span class="ic">${A.box(GIFT.box)}</span><p><b>${T('A gift for signing in')}</b><span class="in1">${U().prize(GIFT)}</span></p></div>`}<button class="go big wide" id="as">${T('Sign in')}</button><button class="soft wide" id="ab">${T('Buy without signing in')}</button>`, 'ctr'); d.onclose = () => res(go);
      d.querySelector('#ab').onclick = () => { p.buyask = 1; U().save(); go = true; d.close() }; d.querySelector('#as').onclick = () => { S.play('tap'); d.close(); account() } });
  }
  const PAGE = 'https://uyzo.github.io/kubiki/bamo/account.html';
  function wipe() { const p = P(), snd = [p.snd, p.mus, p.vib]; for (const k of Object.keys(p)) delete p[k]; Object.assign(p, M.fresh(Date.now()), { nick: root.APP.nick() }); [p.snd, p.mus, p.vib] = snd; p.col = {}; p.colr = {}; dirty = false; N.again(); A.setSkin('classic'); keepLocal(); $('layer').innerHTML = ''; root.APP.home() }

  function start() {
    setInterval(() => push(), 45000); document.addEventListener('visibilitychange', () => { if (document.hidden) push() }); const app = root.Monet && root.Monet.plug('App');
    if (app) { app.addListener('appUrlOpen', e => { if (e && /^uz\.uyzo\.bamo:/.test(e.url)) back(e.url) }); if (app.getLaunchUrl) app.getLaunchUrl().then(e => { if (e && /^uz\.uyzo\.bamo:/.test(e.url)) back(e.url) }).catch(() => {}) }
    else if (/[?&#](code|error)=/.test(location.href) && localStorage.getItem(K1)) { const h = location.href; history.replaceState(null, '', location.pathname); back(h) }
    if (can() && P().acc) SB().http('/auth/v1/user', null, 'GET').then(u => { if (u && u.is_anonymous) { delete P().acc; return keepLocal() } return N.rpc('bamo_load', {}) }).then(r => { if (r && r.data && r.rev !== P().rev) return choose(P(), r) }).catch(() => {});
  }
  root.ACC = { account, ask, touch, push, start, can, back, wipe };
})(window);
