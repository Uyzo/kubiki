// Окно «Написать разработчику» для всех игр на uyzo.github.io/kubiki.
// Отзыв уходит в ту же таблицу, что и в «Кубиках», с пометкой игры в начале текста: [Выход], [Квартал].
// Вход анонимный и общий для всех игр (ключ kubiki.auth), поэтому один человек — один игрок во всех играх.
(function () {
  'use strict';
  const SB = 'https://abdocsqqsrqruxtyvany.supabase.co', SBK = 'sb_publishable_oL6V51iL-aEhka9Q8QLMVg_h_bhFZbc';
  let auth = null, authP = null, game = '', kind = 'idea', root = null;

  async function sbFetch(path, body, token, method) {
    const ac = new AbortController(), t = setTimeout(() => ac.abort(), 9000);
    try {
      const r = await fetch(SB + path, { method: method || 'POST', signal: ac.signal, headers: { apikey: SBK, 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}) }, ...(method === 'GET' ? {} : { body: JSON.stringify(body || {}) }) });
      const txt = await r.text(); let j = null; try { j = txt ? JSON.parse(txt) : null } catch (e) {}
      if (!r.ok) { const err = new Error((j && (j.message || j.msg || j.error_description)) || ('HTTP ' + r.status)); err.status = r.status; err.code = j && (j.error_code || j.code); throw err }
      return j;
    } finally { clearTimeout(t) }
  }
  function keep(j) { auth = { at: j.access_token, rt: j.refresh_token, exp: j.expires_at || Math.floor(Date.now() / 1000) + (j.expires_in || 3600) }; try { localStorage.setItem('kubiki.auth', JSON.stringify(auth)) } catch (e) {} }
  async function token() {
    if (!auth) { try { const a = JSON.parse(localStorage.getItem('kubiki.auth') || 'null'); if (a && typeof a.at === 'string' && typeof a.rt === 'string') auth = a } catch (e) {} }
    if (auth && auth.exp > Date.now() / 1000 + 60) return auth.at;
    if (!authP) authP = (async () => {
      if (auth && auth.rt) { try { keep(await sbFetch('/auth/v1/token?grant_type=refresh_token', { refresh_token: auth.rt })); return auth.at } catch (e) { if (!e.status || e.status >= 500) throw e } }
      keep(await sbFetch('/auth/v1/signup', {})); return auth.at;
    })().finally(() => { authP = null });
    return authP;
  }
  const rpc = async (n, a) => sbFetch('/rest/v1/rpc/' + n, a, await token());

  function build() {
    const st = document.createElement('style');
    st.textContent = `.kfb{position:fixed;inset:0;z-index:50;background:rgba(21,18,15,.55);display:grid;place-items:end center;padding:12px;font:15px/1.35 Rubik,system-ui,sans-serif}
.kfb[hidden]{display:none}
.kfb .in{width:min(100%,420px);background:light-dark(#f4efe6,#15120f);color:light-dark(#2b2420,#f4ece2);border-radius:22px;padding:18px;display:flex;flex-direction:column;gap:10px;box-shadow:0 20px 50px rgba(0,0,0,.4)}
.kfb h2{margin:0;font-size:20px}.kfb p{margin:0;color:light-dark(#7a6c60,#a99a8b);font-size:14px}
.kfb .k{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;background:light-dark(#e8e0d3,#221d19);border-radius:12px;padding:3px}
.kfb button{font:inherit;font-weight:700;font-size:15px;min-height:44px;border-radius:12px;border:1.5px solid light-dark(#d9cfc2,#3a322c);background:light-dark(#fff,#241f1b);color:inherit;cursor:pointer}
.kfb .k button{border:0;background:none;min-height:38px;color:light-dark(#7a6c60,#a99a8b)}
.kfb .k button[aria-pressed=true]{background:light-dark(#fff,#241f1b);color:inherit}
.kfb textarea{font:inherit;width:100%;border-radius:12px;border:1.5px solid light-dark(#d9cfc2,#3a322c);padding:10px;background:light-dark(#fff,#241f1b);color:inherit;resize:vertical;min-height:120px;user-select:text;-webkit-user-select:text}
.kfb .m{min-height:20px;font-size:14px;font-weight:600}
.kfb .r{display:grid;grid-template-columns:1fr 1fr;gap:8px}.kfb .go{background:#ffc23d;border-color:#e0a100;color:#2b2420}`;
    document.head.append(st);
    root = document.createElement('div'); root.className = 'kfb'; root.hidden = true;
    // тексты переводит игра, если подключила i18n.js (window.T); иначе остаются по-русски
    const ph = window.T ? tr('Например: уровень 12 слишком сложный') : 'Например: непонятно, как выкупить участок; или: уровень 12 слишком сложный';
    root.innerHTML = `<div class="in" role="dialog" aria-label="${tr('Написать разработчику')}"><h2>💬 ${tr('Написать разработчику')}</h2>
<p>${tr('Идея, ошибка, что непонятно или что понравилось — всё читаю и учитываю в следующих версиях.')}</p>
<div class="k"><button data-v="idea" aria-pressed="true">💡 ${tr('Идея')}</button><button data-v="bug" aria-pressed="false">🐞 ${tr('Ошибка')}</button><button data-v="other" aria-pressed="false">💬 ${tr('Другое')}</button></div>
<textarea maxlength="980" placeholder="${ph}"></textarea>
<div class="m" role="status"></div><div class="r"><button data-x>${tr('Закрыть')}</button><button class="go" data-s>${tr('Отправить')}</button></div></div>`;
    document.body.append(root);
    const ta = root.querySelector('textarea'), m = root.querySelector('.m'), send = root.querySelector('[data-s]');
    root.addEventListener('click', e => { if (e.target === root) close() });
    root.querySelector('[data-x]').onclick = close;
    root.querySelector('.k').onclick = e => { const b = e.target.closest('button'); if (!b) return; kind = b.dataset.v; root.querySelectorAll('.k button').forEach(x => x.setAttribute('aria-pressed', x === b)) };
    // поле ввода не должно глотаться жестами игры
    ['pointerdown', 'touchstart', 'touchmove'].forEach(ev => root.addEventListener(ev, e => e.stopPropagation(), { passive: true }));
    send.onclick = async () => {
      const t = ta.value.trim(); if (t.length < 3) { m.textContent = tr('Напиши хотя бы пару слов 🙂'); return }
      send.disabled = true; m.textContent = tr('Отправляю…');
      try {
        await rpc('me'); await rpc('send_feedback', { p_kind: kind, p_body: '[' + game + '] ' + t });
        ta.value = ''; m.textContent = tr('Спасибо! Сообщение отправлено 🙌'); setTimeout(close, 1400);
      } catch (e) {
        m.textContent = e.code === 'PGRST202' ? tr('Отзывы скоро заработают — попробуй чуть позже.') : /too_many/.test(e.message) ? tr('На сегодня хватит — спасибо! Продолжим завтра.') : tr('Не получилось отправить: проверь интернет и попробуй ещё раз.');
      } finally { send.disabled = false }
    };
  }
  function tr(x) { return window.T ? window.T(x) : x }
  function close() { root.hidden = true }
  // общий доступ к серверу для игр (вызовы друзьям и т.п.)
  // вход (Bamo): http — запрос от имени текущего игрока, keep — запомнить нового, drop — забыть
  const drop = () => { auth = null; try { localStorage.removeItem('kubiki.auth') } catch (e) {} };
  window.KubikiSB = { rpc, token, keep, drop, url: SB, open: (path, body, method) => sbFetch(path, body, null, method), http: async (path, body, method) => sbFetch(path, body, await token(), method) };
  window.KubikiFB = { open(g) { game = g; if (!root) build(); root.querySelector('.m').textContent = ''; root.hidden = false; setTimeout(() => root.querySelector('textarea').focus(), 50) } };
})();
