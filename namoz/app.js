// «Время намаза»: экраны и настройки. Всё хранится на телефоне (localStorage 'namoz.v1'), сервера нет.
(function () {
  'use strict';
  const $ = id => document.getElementById(id), T = window.T, I = window.I18N, C = window.Calc, M = window.Monet;
  const P5 = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'], ALL = C.NAMES;
  const NAME = { fajr: T('Фаджр'), sunrise: T('Восход'), dhuhr: T('Зухр'), asr: T('Аср'), maghrib: T('Магриб'), isha: T('Иша') };
  const now = () => Date.now() + skew; let skew = 0; // skew — только для снимков экрана (?now=2026-12-25T10:00Z)
  const KEY = 'namoz.v1';
  const S = Object.assign({ v: 1, born: Date.now(), place: null, method: '', madhab: '', tune: {}, fa: 18, ia: 17, hijri: 0, h24: null, theme: 'auto', rem: { fajr: 1, sunrise: 0, dhuhr: 1, asr: 1, maghrib: 1, isha: 1 }, sound: 'soft', pre: 0, done: {}, z: { i: 0, n: 0, d: '', t: 0 } }, read());
  function read() { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch (_) { return {} } }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (_) {} };
  const cap = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform() ? window.Capacitor : null;
  const N = cap && cap.Plugins.Namoz; // свой плагин: напоминания, компас, примерное место (native/NamozPlugin.java)
  { const q = new URLSearchParams(location.search).get('now'); if (q && !cap) skew = Date.parse(q) - Date.now() }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const icon = (n, c) => `<svg class="i ${c || ''}"><use href="#i-${n}"/></svg>`;

  // ---------- расчёт ----------
  const auto = () => C.forCountry(S.place && S.place.cc);
  const opts = () => ({ method: S.method || auto().method, madhab: S.madhab || auto().madhab, tune: S.tune, fa: S.fa, ia: S.ia, hijri: S.hijri });
  const day = d => C.times(S.place, d, opts());
  const h24 = () => S.h24 != null ? S.h24 : !/^h1[12]$/.test(new Intl.DateTimeFormat(navigator.language || 'ru', { hour: 'numeric' }).resolvedOptions().hourCycle || 'h23');
  function hm(ms) { const p = C.parts(ms, S.place.tz), m = String(p.minute).padStart(2, '0'); return h24() ? String(p.hour).padStart(2, '0') + ':' + m : (p.hour % 12 || 12) + ':' + m }
  const ampm = ms => h24() ? '' : ' ' + (I.lang === 'ar' ? ['ص', 'م'] : ['AM', 'PM'])[+(C.parts(ms, S.place.tz).hour >= 12)];
  const full = ms => hm(ms) + ampm(ms);
  function nextOf(t) { // ближайшее событие после момента t: сегодня или завтра
    const d = C.ymd(t, S.place.tz);
    for (const k of [-1, 0, 1, 2]) { const x = day(C.addDays(d, k)); for (const n of ALL) if (x[n] > t) return { n, t: x[n], k } }
  }
  const left = ms => { const m = Math.max(0, Math.ceil(ms / 6e4)), h = Math.floor(m / 60); return h ? T('{h} ч {m} мин', { h, m: m % 60 }) : T('{m} мин', { m }) };
  const dateObj = d => new Date(Date.UTC(d[0], d[1] - 1, d[2]));
  const dayLabel = d => { const s = I.df({ weekday: 'long', day: 'numeric', month: 'long' }).format(dateObj(d)); return s.charAt(0).toUpperCase() + s.slice(1) };
  const hijriLabel = d => { const h = C.hijri(d, S.hijri); return h.d + ' ' + I.hmonth(h.m) + ' ' + h.y };

  // ---------- сегодня ----------
  let shift = 0, tab = 'today';
  const SKY = { night: ['#0b1430', '#22305c'], dawn: ['#25305f', '#8d5468'], day: ['#175488', '#3f86b8'], asr: ['#24567f', '#a5692c'], dusk: ['#38295c', '#a8513f'] };
  function phase(t, x) {
    if (t < x.fajr || t >= x.isha) return 'night'; if (t < x.sunrise) return 'dawn'; if (t < x.asr) return 'day'; if (t < x.maghrib) return 'asr'; return 'dusk';
  }
  function drawArc(x, t) { // путь солнца: горизонт, точки намазов и солнце сейчас
    const mid = (x.sunrise + x.maghrib) / 2, a = Math.min(t, x.fajr) , D = 864e5, from = mid - D / 2;
    const px = ms => 8 + 344 * Math.min(1, Math.max(0, (ms - from) / D)), base = Math.cos(Math.PI * 2 * (x.sunrise - mid) / D);
    const py = ms => 46 - 34 * (Math.cos(Math.PI * 2 * (ms - mid) / D) - base) / (1 + Math.abs(base));
    let p = ''; for (let i = 0; i <= 60; i++) { const ms = from + D * i / 60; p += (i ? 'L' : 'M') + px(ms).toFixed(1) + ' ' + py(ms).toFixed(1) }
    const dots = ALL.map(n => `<circle cx="${px(x[n]).toFixed(1)}" cy="${py(x[n]).toFixed(1)}" r="4" fill="${x[n] <= t ? '#ffffff88' : '#fff'}"/>`).join('');
    const up = t > x.sunrise && t < x.maghrib;
    $('arc').innerHTML = `<path d="M0 46H360" stroke="#fff" stroke-opacity=".35" stroke-dasharray="3 5"/><path d="${p}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>${dots}<circle cx="${px(t).toFixed(1)}" cy="${py(t).toFixed(1)}" r="${up ? 11 : 8}" fill="${up ? '#ffd35c' : '#dfe7ff'}" stroke="#00000033" stroke-width="2"/>`;
    $('arc').style.transform = I.rtl ? 'scaleX(-1)' : '';
  }
  const dkey = d => d.join('-');
  function today() {
    if (!S.place) return cityPicker(true);
    const t = now(), d0 = C.ymd(t, S.place.tz), d = C.addDays(d0, shift), x = day(d), nx = nextOf(t), x0 = day(d0), ph = SKY[phase(t, x0)];
    $('sky').style.setProperty('--s1', ph[0]); $('sky').style.setProperty('--s2', ph[1]);
    $('cityN').textContent = S.place.name; $('next').textContent = NAME[nx.n]; $('ntime').textContent = hm(nx.t); if (!h24()) { const a = document.createElement('small'); a.textContent = ampm(nx.t).trim(); $('ntime').appendChild(a) } $('left').textContent = T('через {t}', { t: left(nx.t - t) });
    drawArc(x0, t); bars();
    $('dG').textContent = shift ? dayLabel(d) : T('Сегодня') + ', ' + I.df({ day: 'numeric', month: 'long' }).format(dateObj(d)); $('dH').textContent = hijriLabel(d);
    const dk = S.done[dkey(d)] || {}, past = d => shift < 0 || (shift === 0 && d <= t);
    $('rows').innerHTML = ALL.map((n, i) => {
      const p = past(x[n]), cur = !shift && x[n] <= t && n !== 'sunrise' && (i === 5 || t < x[ALL[i + 1]]);
      const tick = n === 'sunrise' || !p ? '<span class="b"></span>' : `<button class="b ${dk[n] ? 'on' : ''}" data-done="${n}" aria-pressed="${!!dk[n]}" aria-label="${esc(T('Отметить прочитанный намаз'))}: ${esc(NAME[n])}"><span class="tick">${icon('ok')}</span></button>`;
      return `<div class="row ${p && !cur ? 'past' : ''} ${cur ? 'now' : ''}"><span class="n">${esc(NAME[n])}</span><span class="v">${full(x[n])}</span>${tick}<button class="b ${S.rem[n] ? 'on' : ''}" data-rem="${n}" aria-pressed="${!!S.rem[n]}" aria-label="${esc(T('Напоминание'))}: ${esc(NAME[n])}">${icon(S.rem[n] ? 'bell' : 'bello')}</button></div>`;
    }).join('');
    // Рамадан: сухур и ифтар; за 60 дней до него — отсчёт
    const h = C.hijri(d, S.hijri); let r = '';
    if (h.m === 9) r = `<div class="card ram"><div><small>${esc(T('Сухур до'))}</small><b><bdi dir="ltr">${full(x.fajr)}</bdi></b></div><div><small>${esc(T('Ифтар'))}</small><b><bdi dir="ltr">${full(x.maghrib)}</bdi></b></div></div>`;
    else if (!shift) for (let i = 1; i <= 60; i++) { const q = C.hijri(C.addDays(d, i), S.hijri); if (q.m === 9 && q.d === 1) { r = `<div class="card ram"><div><small>${esc(T('Дней до Рамадана'))}</small><b>${i}</b></div><div><small>${esc(T('Начало по расчёту'))}</small><b>${esc(I.df({ day: 'numeric', month: 'long' }).format(dateObj(C.addDays(d, i))))}</b></div></div>`; break } }
    $('ram').innerHTML = h.m === 9 ? r : ''; $('soon').innerHTML = h.m === 9 ? '' : r;
    const m = opts().method; $('src').textContent = m === 'custom' ? T('Свой метод') : C.METHODS[m].name;
    warns();
  }
  let st = null; // состояние напоминаний от телефона
  function warns() {
    let w = '';
    if (N && st && Object.values(S.rem).some(Boolean)) {
      if (!st.notif) w = warn('Напоминания выключены.', 'Включить', 'notif');
      else if (!st.exact) w = warn('Напоминание может опоздать. Разрешите точное время.', 'Разрешить', 'exact');
      else if (!st.battery && !S.batt) w = warn('Экономия заряда может остановить напоминания.', 'Настроить', 'battery');
    }
    if ($('warns').innerHTML !== w) $('warns').innerHTML = w;
  }
  const warn = (t, b, a) => `<div class="warn"><p>${esc(T(t))}</p><button class="btn" data-w="${a}">${esc(T(b))}</button></div>`;

  // ---------- месяц ----------
  let mShift = 0;
  function month() {
    if (!S.place) return; const t = now(), d0 = C.ymd(t, S.place.tz), f = new Date(Date.UTC(d0[0], d0[1] - 1 + mShift, 1)), y = f.getUTCFullYear(), m = f.getUTCMonth() + 1, n = new Date(Date.UTC(y, m, 0)).getUTCDate();
    const wd = I.df({ weekday: 'short' }), title = I.df({ month: 'long', year: 'numeric' }).format(f); let r = '', ram = false;
    for (let i = 1; i <= n; i++) { const d = [y, m, i], x = day(d), on = dkey(d) === dkey(d0), hj = C.hijri(d, S.hijri), w = dateObj(d).getUTCDay(); if (hj.m === 9) ram = true;
      r += `<tr class="${on ? 'on' : ''} ${w === 5 ? 'fri' : ''}"><td>${i} ${esc(wd.format(dateObj(d)))}</td>${ALL.map(k => `<td>${hm(x[k])}</td>`).join('')}</tr>` }
    const h1 = C.hijri([y, m, 1], S.hijri), h2 = C.hijri([y, m, n], S.hijri);
    $('t-month').innerHTML = `<div class="day"><button data-m="-1" aria-label="${esc(T('Предыдущий месяц'))}">${icon('l', 'flip')}</button><div><b>${esc(title.charAt(0).toUpperCase() + title.slice(1))}</b><small>${esc(I.hmonth(h1.m) + (h1.m !== h2.m ? ' – ' + I.hmonth(h2.m) : '') + ' ' + h2.y)}</small></div><button data-m="1" aria-label="${esc(T('Следующий месяц'))}">${icon('r', 'flip')}</button></div><p class="mut cent" style="margin:0 0 8px">${esc(S.place.name)}</p><div class="card"><table><thead><tr><th></th>${ALL.map(k => `<th>${esc(NAME[k])}</th>`).join('')}</tr></thead><tbody>${r}</tbody></table></div>${ram ? `<p class="mut cent">${esc(T('Начало Рамадана объявляет муфтият. Если дата другая, сдвиньте календарь в настройках.'))}</p>` : ''}`;
    // названия намазов в шапке: одной строкой, уменьшая шрифт; если и так не влезли, пусть переносятся
    const tb = $('t-month').querySelector('table'), th = [...tb.querySelectorAll('th')], W = tb.parentNode.clientWidth; let fz = 11.5;
    if (W) { tb.style.width = 'auto'; for (; fz >= 9; fz -= .5) { th.forEach(e => { e.style.whiteSpace = 'nowrap'; e.style.fontSize = fz + 'px' }); if (tb.offsetWidth <= W) break } if (fz < 9) th.forEach(e => { e.style.whiteSpace = ''; e.style.fontSize = '10px' }); tb.style.width = '' }
  }

  // ---------- кибла ----------
  let head = null, comp = false, qstop = null;
  function dial() {
    if (!S.place) return; const q = C.qibla(S.place.lat, S.place.lon), rot = head == null ? 0 : -head, d = Math.round(q.deg);
    const off = head == null ? 999 : Math.abs(((q.deg - head + 540) % 360) - 180), ok = off < 4;
    let ticks = ''; for (let i = 0; i < 360; i += 15) ticks += `<path d="M160 22v${i % 90 ? 8 : 14}" transform="rotate(${i} 160 160)" stroke="var(--mut)" stroke-width="2"/>`;
    $('dial').innerHTML = `<circle cx="160" cy="160" r="146" fill="var(--card)" stroke="${ok ? 'var(--acc)' : 'var(--line)'}" stroke-width="${ok ? 8 : 3}"/><g id="needle" style="transform-origin:160px 160px;transform:rotate(${rot}deg)">${ticks}${[[0, 'N'], [90, 'E'], [180, 'S'], [270, 'W']].map(([a, l]) => `<text x="160" y="56" text-anchor="middle" font-size="18" font-weight="700" fill="${a ? 'var(--mut)' : '#c0392b'}" transform="rotate(${a} 160 160)">${l}</text>`).join('')}<g transform="rotate(${q.deg} 160 160)"><path d="M160 66l17 40h-34z" fill="var(--acc)"/><path d="M160 106v54" stroke="var(--acc)" stroke-width="5"/><rect x="146" y="112" width="28" height="28" rx="3" fill="var(--ink)"/><path d="M146 121h28" stroke="#e0b252" stroke-width="4"/></g></g><circle cx="160" cy="160" r="7" fill="var(--ink)"/>${head == null ? '' : '<path d="M160 2l8 14h-16z" fill="var(--ink)"/>'}`;
    $('qdeg').textContent = d + '°'; $('qkm').textContent = T('До Каабы {km} км', { km: Math.round(q.km).toLocaleString(I.lang === 'ru' ? 'ru' : 'en') });
    $('qmsg').textContent = head == null ? T('Градусы от севера по часовой стрелке') : ok ? T('Вы смотрите на киблу') : T('Поворачивайтесь, пока стрелка не встанет вверх');
    $('qhint').textContent = comp ? T('Держите телефон ровно, подальше от металла и магнитов. Если стрелка врёт, опишите телефоном восьмёрку.') : T('Компас не отвечает. Найдите направление по градусам.');
  }
  async function compass(on) {
    if (!on) { if (qstop) qstop(); qstop = null; head = null; return }
    if (qstop || !S.place) return;
    let last = 0; const set = h => { if (h == null || isNaN(h)) return; comp = true; head = (h + 360) % 360; if (Date.now() - last > 80) { last = Date.now(); dial() } };
    if (N) { const l = await N.addListener('heading', e => set(e.deg)); try { await N.compassStart({ lat: S.place.lat, lon: S.place.lon }) } catch (_) {} qstop = () => { N.compassStop(); l && l.remove && l.remove() } }
    else { const f = e => { if (e.absolute && e.alpha != null) set(360 - e.alpha) }; window.addEventListener('deviceorientationabsolute', f); qstop = () => window.removeEventListener('deviceorientationabsolute', f) }
    if (tab !== 'qibla') compass(false);
  }

  // ---------- зикр ----------
  const Z = [['سُبْحَانَ ٱللَّٰهِ', 'СубханАллах', 33], ['ٱلْحَمْدُ لِلَّٰهِ', 'Альхамдулиллях', 33], ['ٱللَّٰهُ أَكْبَرُ', 'Аллаху акбар', 34]];
  function zikr() { const z = S.z, d = dkey(C.ymd(now(), S.place && S.place.tz)); if (z.d !== d) { z.d = d; z.t = 0 } const c = Z[z.i]; $('zA').textContent = c[0]; $('zT').textContent = T(c[1]) + ' · ' + c[2]; $('zN').textContent = z.n; $('zS').textContent = T('Сегодня всего: {n}', { n: z.t }) }
  $('tap').onclick = () => { const z = S.z; zikr(); z.n++; z.t++; let v = 15; if (z.n >= Z[z.i][2]) { z.i = (z.i + 1) % 3; z.n = 0; v = 60 } if (N) N.vibrate({ ms: v }); else if (navigator.vibrate) navigator.vibrate(v); save(); zikr() };
  $('zR').onclick = () => { S.z.i = 0; S.z.n = 0; save(); zikr() };

  // ---------- настройки ----------
  const sel = (k, v, list) => `<select data-s="${k}">${list.map(([a, b]) => `<option value="${esc(a)}" ${String(a) === String(v) ? 'selected' : ''}>${esc(b)}</option>`).join('')}</select>`;
  const row = (n, r, s) => `<div class="row"><span class="n">${esc(n)}${s ? `<small>${esc(s)}</small>` : ''}</span>${r}</div>`;
  const step = (k, v) => `<span class="step"><button data-st="${k}" data-d="-1" aria-label="−">−</button><b>${v > 0 ? '+' + v : v}</b><button data-st="${k}" data-d="1" aria-label="+">+</button></span>`;
  function more() {
    if (!S.place) return; const a = auto(), o = opts(), cust = o.method === 'custom', nm = k => k === 'custom' ? T('Свой метод') : C.METHODS[k].name, t = Date.now();
    let h = `<h1>${esc(T('Настройки'))}</h1><h2>${esc(T('Напоминания'))}</h2><div class="card">` + row(T('Звук'), sel('sound', S.sound, [['soft', T('Мягкий сигнал')], ['system', T('Звук телефона')], ['vibro', T('Только вибрация')], ['silent', T('Без звука')]]))
      + row(T('Напомнить заранее'), sel('pre', S.pre, [[0, T('Нет')], ...[5, 10, 15, 20, 30].map(n => [n, T('за {n} мин', { n })])]))
      + (N ? row(T('Проверить напоминание'), `<button class="btn sec" data-a="test">${esc(T('Проверить'))}</button>`) : '') + '</div>';
    h += `<h2>${esc(T('Расчёт времени'))}</h2><div class="card">` + row(T('Город'), `<button class="btn sec" data-a="city">${esc(S.place.name)}</button>`)
      + row(T('Метод'), sel('method', S.method, [['', T('По стране') + ': ' + nm(a.method)], ...Object.keys(C.METHODS).map(k => [k, nm(k)])]))
      + (cust ? row(T('Угол Фаджра'), sel('fa', S.fa, Array.from({ length: 23 }, (_, i) => 10 + i / 2).map(x => [x, x + '°']))) + row(T('Угол Иши'), sel('ia', S.ia, Array.from({ length: 23 }, (_, i) => 10 + i / 2).map(x => [x, x + '°']))) : '')
      + row(T('Время Асра'), sel('madhab', o.madhab, [['hanafi', T('Ханафитский')], ['shafi', T('Шафиитский, маликитский, ханбалитский')]])) + '</div>';
    h += `<p class="mut" style="margin:0 4px 8px">${esc(!S.method && C.CHECKED[S.place.cc] ? T('Расчёт сверен с расписанием вашей страны.') : T('Для вашей страны мы ещё не сверили расчёт.'))} ${esc(T('Сравните время с расписанием своей мечети и, если нужно, поправьте минуты.'))}</p>`;
    h += `<h2>${esc(T('Поправки в минутах'))}</h2><div class="card">` + ALL.map(k => row(NAME[k], step('t.' + k, S.tune[k] || 0))).join('') + row(T('Дата хиджры, дней'), step('hijri', S.hijri), hijriLabel(C.ymd(now(), S.place.tz))) + '</div>';
    h += `<h2>${esc(T('Вид'))}</h2><div class="card">` + row(T('Язык'), sel('lang', I.lang, Object.entries(I.LANGS))) + row(T('Формат времени'), sel('h24', h24() ? 1 : 0, [[1, '24:00'], [0, '12:00 AM']])) + row(T('Оформление'), sel('theme', S.theme, [['auto', T('Как в телефоне')], ['light', T('Светлое')], ['dark', T('Тёмное')]])) + '</div>';
    if (M.on()) { h += `<h2>${esc(T('Реклама'))}</h2><div class="card">` + (S.noads ? row(T('Реклама выключена. Спасибо!'), '') : row(T('Без рекламы навсегда'), `<button class="btn" data-a="buy">${esc(M.price())}</button>`)
      + (S.adfree > t ? row(T('Реклама выключена до {d}', { d: I.df({ day: 'numeric', month: 'long' }).format(S.adfree) }), '') : row(T('Неделя без рекламы'), `<button class="btn sec" data-a="reward">${esc(T('Посмотреть ролик'))}</button>`)) + row(T('Вернуть покупку'), `<button class="btn sec" data-a="restore">${esc(T('Проверить'))}</button>`))
      + '</div>' + (S.noads ? '' : `<p class="mut" style="margin:0 4px 8px">${esc(T('Рядом с временем намаза рекламы нет: за 10 минут до него и 30 минут после.'))}</p>`) }
    h += `<h2>${esc(T('О приложении'))}</h2><div class="card">` + row(T('Местоположение'), '', T('Остаётся на телефоне. Мы его не получаем и никому не передаём.')) + (M.native() ? row(T('Согласие на рекламу'), `<button class="btn sec" data-a="consent">${esc(T('Изменить'))}</button>`) : '')
      + `<a class="row" style="color:inherit" href="https://uyzo.github.io/kubiki/namoz/privacy.html#${I.lang === 'ru' ? 'ru' : I.lang === 'uz' ? 'uz' : 'en'}" target="_blank" rel="noopener"><span class="n">${esc(T('Политика конфиденциальности'))}</span></a>` + row(T('Источники'), '', 'GeoNames (CC BY 4.0), adhan (MIT)') + '</div>';
    const m = $('main').scrollTop; $('t-more').innerHTML = h; if (tab === 'more') $('main').scrollTop = m;
    if (M.on() && !S.noads) M.loadPrice().then(p => { const b = p && document.querySelector('[data-a=buy]'); if (b) b.textContent = p });
  }
  $('t-more').addEventListener('change', e => {
    const k = e.target.dataset.s, v = e.target.value; if (!k) return;
    if (k === 'lang') return I.set(v);
    if (k === 'pre' || k === 'fa' || k === 'ia') S[k] = +v; else if (k === 'h24') S.h24 = v === '1'; else S[k] = v;
    changed(); more();
  });
  $('t-more').addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return; const s = b.dataset.st, a = b.dataset.a;
    if (s) { const d = +b.dataset.d; if (s === 'hijri') S.hijri = Math.max(-2, Math.min(2, S.hijri + d)); else { const k = s.slice(2); S.tune[k] = Math.max(-60, Math.min(60, (S.tune[k] || 0) + d)) } changed(); return more() }
    if (a === 'city') return cityPicker();
    if (a === 'test') { if (!(st && st.notif)) st = await N.requestNotif(); if (!st.notif) return N.openApp(); await N.testIn({ sec: 60 }); return toast(T('Закройте приложение. Напоминание придёт через минуту.')) }
    if (a === 'consent') return M.privacy();
    if (a === 'buy' || a === 'reward' || a === 'restore') { b.disabled = true; const ok = await (a === 'buy' ? M.buy() : a === 'reward' ? M.rewarded() : M.restore()); if (!ok) toast(a === 'restore' ? T('Покупка не найдена.') : T('Не получилось. Попробуйте позже.')); more(); tick() }
  });

  // ---------- город ----------
  let CT = null;
  function cities() { // список городов грузим, только когда он нужен
    if (CT) return Promise.resolve(CT);
    return new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'data/cities.js'; s.onerror = rej; s.onload = () => { const D = window.CITIES;
      CT = D.rows.split('\n').map(l => { const a = l.split(';'); return { n: a[0], ru: a[1], ar: a[2], q: fold(a.slice(0, 4).join('|')), lat: +a[4], lon: +a[5], cc: D.cc[a[6]], tz: D.tz[a[7]] } }); res(CT) }; document.head.appendChild(s) });
  }
  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u0306\u0308-\u036f\u0640\u064b-\u065f'’‘ʻʼ`-]/g, '').normalize('NFC').replace(/ё/g, 'е').replace(/ı/g, 'i');
  const CYR = { ru: 1, kk: 1, ky: 1, tg: 1, tt: 1 };
  const show = c => (I.lang === 'ar' && c.ar) || (CYR[I.lang] && c.ru) || c.n;
  let rn = null; const country = cc => { try { rn = rn || new Intl.DisplayNames([I.lang, 'en'], { type: 'region' }); return rn.of(cc) } catch (_) { return cc } };
  function choose(c) { S.place = { name: show(c), n: c.n, lat: c.lat, lon: c.lon, cc: c.cc, tz: c.tz }; $('sheet').hidden = true; shift = mShift = 0; changed(); go(tab); ask() }
  async function cityPicker(first) {
    const sh = $('sheet'); sh.hidden = false; bars();
    sh.innerHTML = `<div class="in"><h1>${esc(first ? T('Выберите свой город') : T('Город'))}</h1>${N || navigator.geolocation ? `<button class="btn" id="geo">${esc(T('Определить по местоположению'))}</button><p class="mut" style="margin:8px 0 0">${esc(T('Место определяется примерно, остаётся на телефоне и никуда не отправляется.'))}</p>` : ''}<input type="search" id="q" autocomplete="off" placeholder="${esc(T('Найти город'))}" aria-label="${esc(T('Найти город'))}"><div id="list"></div>${first ? '' : `<button class="btn sec" id="cx" style="margin:10px 0">${esc(T('Закрыть'))}</button>`}</div>`;
    if ($('cx')) $('cx').onclick = () => { sh.hidden = true; bars() };
    const L = await cities(), tz = Intl.DateTimeFormat().resolvedOptions().timeZone, near = L.filter(c => c.tz === tz); let hits = [];
    const home = near.length ? near[0].cc : '', top = near.concat(L.filter(c => c.cc === home && c.tz !== tz)).slice(0, 30);
    const list = () => { const q = fold($('q').value.trim());
      if (!q) hits = top.length ? top : L.slice(0, 30);
      else { const a = [], b = []; for (const c of L) { const i = ('|' + c.q).indexOf('|' + q); if (i >= 0) a.push(c); else if (q.length > 2 && c.q.includes(q)) b.push(c); if (a.length > 40) break } hits = a.sort((x, y) => (y.cc === home) - (x.cc === home)).concat(b).slice(0, 40) }
      $('list').innerHTML = hits.map((c, i) => `<button data-i="${i}">${esc(show(c))} <small>${esc(country(c.cc))}</small></button>`).join('') || `<p class="mut">${esc(T('Ничего не нашлось. Попробуйте ближайший большой город.'))}</p>` };
    $('q').oninput = list; list();
    $('list').onclick = e => { const b = e.target.closest('button'); if (b) choose(hits[+b.dataset.i]) };
    if ($('geo')) $('geo').onclick = async () => {
      $('geo').disabled = true; let p = null;
      try { p = N ? await N.locate() : await new Promise((r, j) => navigator.geolocation.getCurrentPosition(g => r({ lat: g.coords.latitude, lon: g.coords.longitude }), j, { enableHighAccuracy: false, timeout: 15000, maximumAge: 36e5 })) } catch (_) {}
      if ($('geo')) $('geo').disabled = false; if (!p || p.lat == null) return toast(T('Не удалось определить место. Выберите город из списка.'));
      // название и метод — по ближайшему городу; координаты округляем до ~1 км; пояс — ближайшего города
      let best = null, bd = 1e9; const k = Math.cos(p.lat * Math.PI / 180); for (const c of L) { const dx = Math.abs(c.lon - p.lon), d = (c.lat - p.lat) ** 2 + (Math.min(dx, 360 - dx) * k) ** 2; if (d < bd) { bd = d; best = c } }
      choose(Object.assign({}, best, { lat: Math.round(p.lat * 100) / 100, lon: Math.round(p.lon * 100) / 100 }));
    };
  }

  // ---------- напоминания: расписание на 400 дней вперёд отдаём телефону ----------
  let schedT = null;
  function schedule() { clearTimeout(schedT); schedT = setTimeout(sendSchedule, 400) }
  function buildSchedule(days) {
    const t = Date.now(), d0 = C.ymd(t, S.place.tz), ev = [];
    for (let i = 0; i < days; i++) { const x = day(C.addDays(d0, i)); for (const n of ALL) if (S.rem[n]) { if (x[n] > t) ev.push([x[n], n]); if (S.pre && n !== 'sunrise' && x[n] - S.pre * 6e4 > t) ev.push([x[n] - S.pre * 6e4, n + '-']) } }
    ev.sort((a, b) => a[0] - b[0]); return ev;
  }
  async function sendSchedule() {
    if (!N || !S.place) return; const L = {}, city = S.place.name;
    for (const n of ALL) { L[n] = [NAME[n] + ', {t}', (n === 'sunrise' ? T('Время Фаджра закончилось') : T('Наступило время намаза')) + ' · ' + city]; L[n + '-'] = [T('{p} через {n} мин', { p: NAME[n], n: S.pre }), city] }
    L.test = [T('Напоминания работают'), T('Так придёт напоминание о намазе')];
    try { st = await N.setSchedule({ events: buildSchedule(400), labels: L, tz: S.place.tz, h24: h24(), sound: S.sound, channel: T('Время намаза') }); warns() } catch (e) { console.error('schedule', e) }
  }
  async function ask() { if (!N || !Object.values(S.rem).some(Boolean)) return; st = await N.status(); if (!st.notif && !S.asked) { S.asked = 1; save(); st = await N.requestNotif() } warns() }
  $('warns').addEventListener('click', async e => {
    const b = e.target.closest('[data-w]'); if (!b) return; const w = b.dataset.w;
    if (w === 'notif') { st = await N.requestNotif(); if (!st.notif) await N.openApp() } else if (w === 'exact') await N.openExact(); else { S.batt = 1; save(); await N.openBattery() } warns();
  });
  document.addEventListener('visibilitychange', async () => { if (document.hidden) return compass(false); if (N) { st = await N.status(); warns() } go(tab) });

  // ---------- общее ----------
  let toastT; function toast(s) { const t = $('toast'); t.textContent = s; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true }, 5000) }
  function changed() { save(); theme(); schedule() }
  const mq = matchMedia('(prefers-color-scheme:dark)');
  function theme() { document.documentElement.toggleAttribute('data-dark', S.theme === 'dark' || (S.theme === 'auto' && mq.matches)); bars() }
  // Полосы сверху и снизу: на старых WebView Android сам отступает от краёв, и там виден фон окна. Красим его в цвет неба и меню.
  let barsKey = ''; function bars() {
    const b = cap && cap.Plugins.SystemBars; if (!b) return; const css = getComputedStyle(document.documentElement), v = n => css.getPropertyValue(n).trim(), d = document.documentElement.hasAttribute('data-dark');
    const sky = tab === 'today' && $('sheet').hidden, top = (sky && $('sky').style.getPropertyValue('--s1').trim()) || v('--bg'), bottom = $('sheet').hidden ? v('--card') : v('--bg'), k = [top, bottom, sky, d].join(); if (k === barsKey) return; barsKey = k;
    N.bars({ top, bottom }).catch(() => {}); b.setStyle({ bar: 'StatusBar', style: sky || d ? 'DARK' : 'LIGHT' }).catch(() => {}); b.setStyle({ bar: 'NavigationBar', style: d ? 'DARK' : 'LIGHT' }).catch(() => {});
  }
  mq.addEventListener('change', theme);
  const draw = { today, month, qibla: () => { compass(true); dial() }, zikr, more };
  function go(t) { const ch = t !== tab; tab = t; for (const k in draw) $('t-' + k).hidden = k !== t; document.querySelectorAll('nav button').forEach(b => { b.classList.toggle('on', b.dataset.tab === t); b.setAttribute('aria-current', b.dataset.tab === t ? 'page' : 'false') }); if (t !== 'qibla') compass(false); if (ch) $('main').scrollTop = 0; theme(); draw[t](); tick() }
  // Длинные подписи меню («Impostazioni», «Налаштування») чуть уменьшаем, чтобы не обрезались
  function fitNav() { const b = $('nav'), a = [...b.querySelectorAll('span')]; for (let s = 12; s >= 8.5; s -= .5) { a.forEach(e => { e.style.fontSize = s + 'px'; e.style.fontWeight = 600 }); if (a.every(e => e.scrollWidth <= e.clientWidth)) break } a.forEach(e => { e.style.fontWeight = '' }) } // меряем жирным: так выглядит выбранная вкладка
  window.addEventListener('resize', fitNav); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNav);
  $('nav').onclick = e => { const b = e.target.closest('button'); if (b) { shift = mShift = 0; go(b.dataset.tab) } };
  $('city').onclick = () => cityPicker(); $('dPrev').onclick = () => { shift--; today() }; $('dNext').onclick = () => { shift++; today() };
  $('t-month').onclick = e => { const b = e.target.closest('[data-m]'); if (b) { mShift += +b.dataset.m; month() } };
  $('rows').onclick = e => {
    const b = e.target.closest('button'); if (!b) return; const n = b.dataset.rem, q = b.dataset.done;
    if (n) { S.rem[n] = S.rem[n] ? 0 : 1; changed(); ask() }
    if (q) { const k = dkey(C.addDays(C.ymd(now(), S.place.tz), shift)), o = S.done[k] = S.done[k] || {}; if (o[q]) delete o[q]; else o[q] = 1; const ks = Object.keys(S.done); if (ks.length > 400) delete S.done[ks[0]]; save() }
    today();
  };
  $('shareB').onclick = async () => {
    const d = C.addDays(C.ymd(now(), S.place.tz), shift), x = day(d), text = S.place.name + '\n' + dayLabel(d) + '\n\n' + ALL.map(n => NAME[n] + ' ' + full(x[n])).join('\n') + '\n\nhttps://play.google.com/store/apps/details?id=uz.uyzo.namoz';
    try { if (N) await N.share({ text }); else if (navigator.share) await navigator.share({ text }); else { await navigator.clipboard.writeText(text); toast(T('Расписание скопировано')) } } catch (_) {}
  };
  function near() { if (!S.place) return []; const d = C.ymd(now(), S.place.tz), r = []; for (const k of [-1, 0, 1]) { const x = day(C.addDays(d, k)); for (const n of P5) r.push(x[n]) } return r }
  function tick() { if (S.place) M.tick(now(), near()) }
  let lastD = ''; setInterval(() => { if (document.hidden || !S.place) return; const d = dkey(C.ymd(now(), S.place.tz)); if (d !== lastD) { if (lastD) schedule(); lastD = d } if (tab === 'today' && !shift) today(); tick() }, 5000);
  window.__n = { S, C, buildSchedule, nextOf, day, choose, cities, go, near }; // для проверок
  M.init(S, save); save(); I.apply(document); theme(); fitNav(); go('today'); if (S.place) { schedule(); ask() }
})();
