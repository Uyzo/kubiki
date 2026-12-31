// Своя реклама: выключена до выхода игры, каждая вторая между партиями, не чаще двух в день, не для купивших «Без рекламы»
'use strict';
const ok = (c, m) => { if (!c) { console.error('ОШИБКА', m); process.exit(1) } }, fs = require('fs'), path = require('path');
let t = Date.UTC(2027, 0, 20, 9), log = [], fail = false, mem = {}; Date.now = () => t;
const W = { localStorage: { getItem: k => mem[k] || null, setItem: (k, v) => mem[k] = v }, location: { search: '' }, open: u => log.push(u), APP: { P: { conf: null } }, T: k => k,
  Capacitor: { isNativePlatform: () => true, Plugins: { AdMob: { prepareInterstitial: async () => { if (fail) throw 1 }, showInterstitial: async () => { log.push('google') } } } } }; W.window = W;
for (const f of ['monet.js', 'promo.js']) new Function('window', fs.readFileSync(path.join(__dirname, '..', f), 'utf8'))(W);
const Q = W.PROMO, real = Q.show; Q.show = async id => { log.push(id); const m = JSON.parse(mem['bamo.promo'] || '{}'), d = Math.floor(t / 864e5); m.n = m.d === d ? m.n + 1 : 1; m.d = d; mem['bamo.promo'] = JSON.stringify(m) };
const go = async (n, games = 20, noads = 0) => { for (let i = 0; i < n; i++) { t += 6 * 60000; await W.Monet.between(games, noads) } const r = log.join(); log = []; return r };
(async () => {
  ok(Object.values(Q.LIST).every(x => !x.on) && !Q.list().length && Q.menu() === '', 'своя реклама включена раньше выхода игры');
  ok(!Object.values(Q.LIST).some(x => /namoz/.test(x.app)), 'Next Salah в Bamo не рекламируем');
  ok(await go(4) === 'google,google,google,google', 'пока выключено, только Google');
  W.APP.P.conf = { promo: ['cubes', 'pie', 'petwo', 'чужое'] }; ok(Q.list().join() === 'cubes', 'с сервера включается только готовая игра'); ok(/Cubes: Exit/.test(Q.menu()) && /data-m="cubes"/.test(Q.menu()), 'строка в меню');
  ok(await go(4, 5) === '' && await go(4, 20, 1) === '', 'ни новичкам, ни купившим «Без рекламы»');
  ok(await go(6) === 'google,cubes,google,cubes,google,google', 'каждая вторая своя, не больше двух в день');
  t += 864e5; fail = true; ok(await go(3) === 'cubes,cubes', 'у Google пусто: своя, но в пределах дня'); fail = false;
  t += 864e5; Q.open('cubes'); ok(log[0] === 'https://play.google.com/store/apps/details?id=uz.uyzo.vyhod&referrer=utm_source%3Dbamo%26utm_medium%3Dhouse', 'ссылка в магазин ' + log[0]); log = [];
  ok(await go(3) === 'google,google,google', 'открытую игру месяц не показываем'); t += 31 * 864e5; ok(/cubes/.test(await go(2)), 'через месяц снова');
  for (const x of Object.values(Q.LIST)) if (x.dir) for (const e of ['.webm', '.jpg', '-icon.jpg']) ok(fs.existsSync(path.join(__dirname, '..', x.dir + e)), 'нет файла ' + x.dir + e);
  console.log('своя реклама в порядке');
})();
