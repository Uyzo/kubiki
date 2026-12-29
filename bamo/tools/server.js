// Проверочный сервер: раздаёт игру и выполняет функции из supabase/*.sql на настоящем PostgreSQL. Боевую базу не трогает.
// PGURL=postgres://… node bamo/tools/server.js [порт] ; игрок отличается по ?u=1…9
'use strict';
const http = require('http'), fs = require('fs'), path = require('path'), { Pool } = require('pg'), ROOT = path.join(__dirname, '..', '..');
const SQL = fs.readFileSync(path.join(ROOT, 'supabase', 'bamo.sql'), 'utf8'), ARGS = { me: [] };
for (const m of SQL.matchAll(/create or replace function public\.(bamo_\w+)\(([^)]*)\)/g)) ARGS[m[1]] = m[2].split(',').map(x => x.trim().split(' ')[0]).filter(Boolean);
const uid = u => '00000000-0000-4000-8000-' + String(u).padStart(12, '0');
async function setup(pool) {
  const q = s => pool.query(s), f = n => fs.readFileSync(path.join(ROOT, 'supabase', n), 'utf8');
  await q(`do $$ begin create role anon; exception when duplicate_object then null; end $$; do $$ begin create role authenticated; exception when duplicate_object then null; end $$;
    create schema if not exists auth; create table if not exists auth.users (id uuid primary key);
    create or replace function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('app.uid', true), '')::uuid $$; grant usage on schema auth, public to anon, authenticated; grant execute on function auth.uid() to anon, authenticated;`);
  await q(f('schema.sql')); await q(SQL); await q(SQL); // второй раз: файл можно запускать повторно
}
function rpc(pool) { // как PostgREST: роль authenticated и личность игрока на одну транзакцию
  return async (user, name, args) => {
    const c = await pool.connect();
    try { await c.query('begin'); if (user) await c.query("select set_config('app.uid', $1, true)", [uid(user)]); await c.query('set local role ' + (user ? 'authenticated' : 'anon'));
      const k = ARGS[name], r = await c.query(`select public.${name}(${k.map((x, i) => x + ' => $' + (i + 1)).join(', ')}) as r`, k.map(x => (x === 'p_move' || x === 'p_data') ? JSON.stringify(args[x]) : args[x])); await c.query('commit'); const v = r.rows[0].r; return v === '' ? null : v }
    catch (e) { await c.query('rollback'); throw e } finally { c.release() }
  };
}
module.exports = { setup, rpc, uid };
if (require.main === module) (async () => {
  const pool = new Pool({ connectionString: process.env.PGURL }); await setup(pool); for (let i = 1; i <= 9; i++) await pool.query('insert into auth.users values ($1) on conflict do nothing', [uid(i)]);
  const call = rpc(pool), T = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
  // вход понарошку: те же адреса и ответы, что у Supabase Auth, люди живут в памяти
  const people = {}; let last = 100; const card = n => ({ id: uid(n), email: people[n].email || '', is_anonymous: !people[n].email }), sess = n => ({ access_token: 'u' + n, refresh_token: 'r' + n, expires_in: 3600, user: card(n) }), bad = (code, error_code, msg) => Object.assign(new Error(msg || error_code), { status: code, error_code });
  async function auth(p, b, me, how) {
    if (p === '/signup') { const n = ++last; people[n] = b.email ? { email: b.email, pass: b.password } : {}; await pool.query('insert into auth.users values ($1)', [uid(n)]); return sess(n) }
    if (p === '/user' && how === 'GET') { if (!people[me]) throw bad(401, 'no_authorization'); return card(me) }
    if (p === '/user' && how === 'PUT') { if (!people[me]) throw bad(401, 'no_authorization'); if (Object.values(people).some(x => x.email === b.email)) throw bad(422, 'email_exists'); if (b.password.length < 8) throw bad(422, 'weak_password'); people[me] = { email: b.email, pass: b.password }; return card(me) }
    if (p === '/token?grant_type=password') { const n = Object.keys(people).find(k => people[k].email === b.email && people[k].pass === b.password); if (!n) throw bad(400, 'invalid_credentials'); return sess(n) }
    if (p === '/token?grant_type=refresh_token') return sess(+b.refresh_token.slice(1)); throw bad(404, 'not_found');
  }
  http.createServer((q, r) => {
    const u = new URL(q.url, 'http://x'); if (u.pathname.startsWith('/auth/v1/') || u.pathname.startsWith('/rest/v1/rpc/')) { let b = ''; const me = +(/^Bearer u(\d+)$/.exec(q.headers.authorization || '') || [])[1] || 0; q.on('data', d => b += d); return q.on('end', async () => { try { const j = b ? JSON.parse(b) : {}, v = u.pathname.startsWith('/auth') ? await auth(q.url.slice(8), j, me, q.method) : await call(me, u.pathname.slice(13), j); r.end(JSON.stringify(v)) } catch (e) { r.statusCode = e.status || 400; r.end(JSON.stringify({ message: e.message, error_code: e.error_code })) } }) }
    if (q.method === 'POST') { let b = ''; q.on('data', d => b += d); q.on('end', async () => { try { const j = JSON.parse(b), v = await call(+u.searchParams.get('u'), u.pathname.slice(5), j); r.end(JSON.stringify({ v })) } catch (e) { r.statusCode = 400; r.end(JSON.stringify({ e: e.message })) } }); return }
    const f = path.join(ROOT, path.normalize(u.pathname)); fs.readFile(f, (e, d) => { if (e) { r.statusCode = 404; return r.end() } r.setHeader('Content-Type', T[path.extname(f)] || 'application/octet-stream'); r.end(/fb\.js$|account\.html$/.test(f) ? String(d).replace(/https:\/\/\w+\.supabase\.co/, '') : d) });
  }).listen(+process.argv[2] || 8100, () => console.log('готов'));
})().catch(e => { console.error(e); process.exit(1) });
