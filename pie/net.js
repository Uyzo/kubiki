// Pie or Lie: стол с друзьями. Сервер (supabase/006_pie.sql) хранит зерно партии и порядок ходов, карты каждый телефон считает сам.
// Опрос раз в секунду с небольшим: ходы редкие, постоянное соединение не нужно.
(function (root) {
  'use strict';
  // Включается, когда 006_pie.sql загружен в Supabase. Для проверки: ?friends=1 или свой сервер в window.PIE_RPC
  const LIVE = false, LIMIT = root.PIE_LIMIT || 30000, GONE = 9000;
  const on = () => LIVE || !!root.PIE_RPC || /[?&]friends=1/.test(root.location ? root.location.search : '');
  const raw = (n, a) => root.PIE_RPC ? root.PIE_RPC(n, a) : root.KubikiSB ? root.KubikiSB.rpc(n, a) : Promise.reject(new Error('no_server'));
  let known = null; // запись игрока на сервере заводится один раз за запуск
  const rpc = async (n, a) => { if (!known) known = raw('me').catch(e => { known = null; throw e }); await known; return raw(n, a) };
  const int = (x, d) => Number.isInteger(x) ? x : d;
  // чужой ход приводим к понятному виду: что бы ни пришло, все телефоны поймут его одинаково
  const clean = m => ({ a: String(m && m.a), idx: Array.isArray(m && m.idx) ? m.idx.filter(Number.isInteger).slice(0, 3) : [], i: int(m && m.i, -1), arg: typeof (m && m.arg) === 'string' ? m.arg : '', b: int(m && m.b, -1), f: Math.max(0, Math.min(3, int(m && m.f, 0))) });

  function table(id) {
    const t = { id, st: null, onChange: null, onLost: null, dead: false, trouble: false }; let log = [], gen = 0, timer = 0, busy = false, again = false, game = null;
    const later = ms => { clearTimeout(timer); if (!t.dead) timer = setTimeout(poll, root.document && root.document.hidden ? 5000 : ms) };
    async function poll() {
      if (t.dead) return; if (busy) { again = true; return } busy = true; clearTimeout(timer);
      try {
        const s = await rpc('pie_sync', { p_room: id, p_gen: gen, p_from: log.length }); if (t.dead) return;
        if (!s) { t.dead = true; if (t.onLost) t.onLost(); return }
        t.trouble = false; if (s.gen !== gen) { gen = s.gen; log = [] }
        for (const x of s.moves || []) if (x.n === log.length) log.push({ s: x.s, m: clean(x.m) });
        t.st = s; if (game) game.feed(); if (t.onChange) t.onChange(s);
      } catch (e) { t.trouble = true; if (t.onChange && t.st) t.onChange(t.st) }
      finally { busy = false; if (again) { again = false; poll() } else later(root.PIE_POLL || (game ? 1100 : 1800)) }
    }
    // связь партии со столом: game.js просит следующий ход и отправляет свои
    t.play = () => {
      const my = gen; let pos = 0, wait = null, tick = 0, sending = 0;
      const G = game = {
        feed() { while (wait && my === gen && pos < log.length) { const x = log[pos++]; if (x.s !== wait.a) continue; const w = wait; wait = null; clearInterval(tick); w.res(x.m) } },
        behind: () => my === gen ? log.length - pos : 0,
        next(a) {
          return new Promise(res => {
            wait = { a, res }; const t0 = Date.now(); clearInterval(tick); G.feed(); if (!wait) return;
            tick = setInterval(() => { // молчит слишком долго: за него ходит компьютер
              const seat = t.st && t.st.seats.find(x => x.seat === a), dt = Date.now() - t0;
              if (dt > (a === t.st.me ? LIMIT : seat && seat.left ? 900 : seat && seat.gone ? GONE : LIMIT + 3000)) G.send(a, { a: 'auto' }, 1);
            }, root.PIE_POLL || 1000);
          });
        },
        async send(a, m, once) {
          while (sending) { if (once) return; await new Promise(r => setTimeout(r, 20)) } // прошлый ход ещё подтверждается
          if (t.dead || my !== gen || pos < log.length || !wait || wait.a !== a) return; sending = 1; const n = log.length;
          try { for (let k = 0; k < 30 && !t.dead && my === gen && log.length === n; k++) { // сеть моргнула — повторяем, пока ход не встанет в очередь
            try { await rpc('pie_move', { p_room: id, p_gen: my, p_n: n, p_seat: a, p_move: m }); t.trouble = false; await poll(); if (log.length > n) break } catch (e) { t.trouble = true; if (once) break }
            if (once) break; await new Promise(r => setTimeout(r, 700)) } } finally { sending = 0 }
        },
        close() { clearInterval(tick); wait = null; if (game === G) game = null }
      };
      return G;
    };
    t.start = async () => { await rpc('pie_start', { p_room: id }); await poll() };
    t.done = () => rpc('pie_done', { p_room: id, p_gen: gen }).then(poll).catch(() => {});
    t.leave = () => { t.dead = true; clearTimeout(timer); if (game) game.close(); return rpc('pie_leave', { p_room: id }).catch(() => {}) };
    t.poll = poll;
    if (root.document) root.document.addEventListener('visibilitychange', () => { if (!root.document.hidden) poll() });
    return t;
  }
  const NET = {
    on, clean, code: s => String(s || '').toLowerCase().replace(/[^a-z2-9]/g, '').slice(0, 6),
    async create(p, level) { const t = table(await rpc('pie_create', { p_name: p.name, p_hero: p.hero, p_thr: p.thr, p_level: level })); await t.poll(); return t },
    // число меньше нуля: −1 нет стола, −2 нет мест, −3 партия уже идёт
    async join(id, p) { const s = await rpc('pie_join', { p_room: id, p_name: p.name, p_hero: p.hero, p_thr: p.thr }); if (s < 0) return s; const t = table(id); await t.poll(); return t }
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = NET; else root.NET = NET;
})(typeof window !== 'undefined' ? window : globalThis);
