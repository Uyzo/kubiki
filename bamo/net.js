// Bamo: живые соперники и лиги. Сервер (supabase/bamo.sql) хранит зерно партии и порядок ходов, карты каждый телефон считает сам.
(function (root) {
  'use strict';
  // Включается, когда bamo.sql загружен в Supabase. Для проверки свой сервер кладут в window.HOT_RPC
  const LIVE = false, on = () => LIVE || !!root.HOT_RPC, POLL = root.HOT_POLL || 0, LIMIT = root.HOT_LIMIT || 20000, GONE = Math.min(LIMIT, 7000), sleep = ms => new Promise(r => setTimeout(r, ms));
  const raw = (n, a) => root.HOT_RPC ? root.HOT_RPC(n, a) : root.KubikiSB ? root.KubikiSB.rpc(n, a) : Promise.reject(new Error('no_server'));
  let known = null; const rpc = async (n, a) => { if (!on()) throw new Error('off'); if (!known) known = raw('me', {}).catch(e => { known = null; throw e }); await known; return raw(n, a) };
  const int = (x, d) => Number.isInteger(x) ? x : d;
  // чужой ход приводим к понятному виду: что бы ни пришло, все телефоны поймут его одинаково
  const clean = m => ({ a: String(m && m.a), ids: Array.isArray(m && m.ids) ? m.ids.filter(Number.isInteger).slice(0, 12) : [], suit: int(m && m.suit, -1), on: int(m && m.on, -1) });
  function table(id, wallet) {
    const t = { id, st: null, onChange: null, onLost: null, dead: false, trouble: false }; let log = [], gen = 0, timer = 0, busy = false, again = false, game = null;
    const later = ms => { clearTimeout(timer); if (!t.dead) timer = setTimeout(poll, root.document && root.document.hidden ? 4000 : ms) };
    async function poll() {
      if (t.dead) return; if (busy) { again = true; return } busy = true; clearTimeout(timer);
      try {
        const s = await rpc('bamo_sync', { p_room: id, p_gen: gen, p_from: log.length, p_wallet: wallet() }); if (t.dead) return; if (!s) { t.dead = true; if (t.onLost) t.onLost(); return }
        t.trouble = false; if (s.gen !== gen) { gen = s.gen; log = [] } for (const x of s.moves || []) if (x.n === log.length) log.push({ s: x.s, m: clean(x.m) });
        t.st = s; t.zero = Date.now() - (s.t || 0) * 1000; if (game) { game.feed(); game.heard(s) } if (t.onChange) t.onChange(s);
      } catch (e) { t.trouble = true; if (t.onChange && t.st) t.onChange(t.st) }
      finally { busy = false; if (again) { again = false; poll() } else later(POLL || (game ? 750 : 1200)) }
    }
    // партия: очередь записей с сервера. ok(x) решает, подходит ли запись этому моменту; остальные все телефоны одинаково пропускают
    t.play = () => {
      const my = gen; let pos = 0, wait = null, tick = 0, sending = false, since = 0;
      const G = game = {
        feed() { while (wait && my === gen && pos < log.length) { const x = log[pos++]; if (!wait.ok(x)) continue; const w = wait; wait = null; clearInterval(tick); w.res(x) } },
        left: () => (LIMIT - Date.now() + since) / 1000,
        clock: () => (root.HOT_TIME || root.HOT.TIME) * 1000 - (Date.now() - (t.zero || Date.now())), finAt: 0,
        finish(me) { const n = Date.now(); if (n - G.finAt < 700 + me * 250) return; G.finAt = n; G.send(me, { a: 'stop' }, 1) },
        rx: {}, onReact: null, heard(s) { for (const x of s.seats) { const n = x.rn || 0, was = G.rx[x.seat]; G.rx[x.seat] = n; if (x.seat !== s.me && was != null && was !== n && G.onReact) G.onReact(x.seat, x.r, x.hero) } },
        react: r => { rpc('bamo_react', { p_room: id, p_r: r }).catch(() => {}) },
        behind: () => my === gen ? log.length - pos : 0,
        next(ok, idle) { return new Promise(res => { wait = { ok, res }; const t0 = since = Date.now(); clearInterval(tick); G.feed(); if (wait && idle) tick = setInterval(() => idle(Date.now() - t0), POLL || 400) }) },
        turn(a) { return G.next(x => x.m.a === 'stop' || (x.s === a && ['drop', 'draw', 'keep', 'auto'].includes(x.m.a)), dt => { const s = t.st && t.st.seats.find(x => x.seat === a); if (dt > (a === t.st.me ? LIMIT : !s || s.left ? 900 : s.gone ? GONE : LIMIT + 2500)) G.send(a, { a: 'auto' }, 1) }) },
        async send(s, m, once) { // ход встаёт в очередь или отпадает, если кто-то успел раньше
          if (sending) { if (once) return false; while (sending) await sleep(20) } if (t.dead || my !== gen || pos < log.length) return false; sending = true; const n = log.length;
          try { for (let k = 0; k < 30 && !t.dead && my === gen && log.length === n; k++) { try { await rpc('bamo_move', { p_room: id, p_gen: my, p_n: n, p_seat: s, p_move: m }); t.trouble = false; await poll(); if (log.length > n) break } catch (e) { t.trouble = true } if (once) break; await sleep(500) } } finally { sending = false } return log.length > n;
        },
        close() { clearInterval(tick); wait = null; if (game === G) game = null }
      }; return G;
    };
    t.start = async (tbl, pairs) => { await rpc('bamo_start', { p_room: id, p_tbl: tbl || null, p_pairs: pairs == null ? null : !!pairs }); await poll() };
    t.done = () => rpc('bamo_done', { p_room: id, p_gen: gen }).then(poll).catch(() => {}); t.report = s => rpc('bamo_report', { p_room: id, p_seat: s }).catch(() => {});
    t.leave = () => { if (t.dead) return Promise.resolve(); t.dead = true; clearTimeout(timer); if (game) game.close(); return rpc('bamo_leave', { p_room: id }).catch(() => {}) }; t.poll = poll;
    if (root.document) root.document.addEventListener('visibilitychange', () => { if (!root.document.hidden && !t.dead) poll() }); return t;
  }
  const M = root.META || (typeof require !== 'undefined' && require('./meta.js'));
  const who = P => ({ p_name: P.nick, p_hero: M.code(P), p_wallet: Math.floor(P.coins) });
  const NET = {
    on, clean, rpc, again() { known = null }, code: s => String(s || '').toLowerCase().replace(/[^a-z2-9]/g, '').slice(0, 6),
    async create(P, tbl, pairs) { const t = table(await rpc('bamo_create', { ...who(P), p_tbl: tbl, p_pairs: !!pairs }), () => Math.floor(P.coins)); await t.poll(); return t },
    async join(id, P) { const s = await rpc('bamo_join', { p_room: id, ...who(P) }); if (s < 0) return s; const t = table(id, () => Math.floor(P.coins)); await t.poll(); return t },
    async find(P, tbl, pairs) { const t = table(await rpc('bamo_find', { ...who(P), p_tbl: tbl, p_pairs: !!pairs }), () => Math.floor(P.coins)); await t.poll(); return t },
    score: (P, cups) => rpc('bamo_score', { p_name: P.nick, p_hero: M.code(P), p_cups: cups }), setup: () => rpc('bamo_setup', { p_region: String((root.navigator && root.navigator.language) || '').split('-')[1] || '' })
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = NET; else root.NET = NET;
})(typeof window !== 'undefined' ? window : globalThis);
