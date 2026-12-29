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
  http.createServer((q, r) => {
    const u = new URL(q.url, 'http://x');
    if (q.method === 'POST') { let b = ''; q.on('data', d => b += d); q.on('end', async () => { try { const j = JSON.parse(b), v = await call(+u.searchParams.get('u'), u.pathname.slice(5), j); r.end(JSON.stringify({ v })) } catch (e) { r.statusCode = 400; r.end(JSON.stringify({ e: e.message })) } }); return }
    const f = path.join(ROOT, path.normalize(u.pathname)); fs.readFile(f, (e, d) => { if (e) { r.statusCode = 404; return r.end() } r.setHeader('Content-Type', T[path.extname(f)] || 'application/octet-stream'); r.end(d) });
  }).listen(+process.argv[2] || 8100, () => console.log('готов'));
})().catch(e => { console.error(e); process.exit(1) });
