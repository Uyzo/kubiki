// «Время намаза»: расчёт времени, выбор метода по стране, хиджра, кибла.
// Положение солнца считает библиотека adhan (MIT, vendor/adhan.js). Здесь — углы и поправки в минутах,
// сверенные с официальными расписаниями: см. tests/check-times.js и store/SVERKA.md.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./vendor/adhan.js'));
  else root.Calc = factory(root.adhan);
})(typeof self !== 'undefined' ? self : this, function (A) {
  'use strict';
  const NAMES = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  // f, i — угол солнца под горизонтом для утреннего и ночного намаза; iv — ночной через N минут после вечернего;
  // m — вечерний по углу; adj — поправки в минутах, как в официальных календарях (к полудню, закату и т. д.).
  const METHODS = {
    uz: { name: 'Oʻzbekiston musulmonlari idorasi', f: 15.45, i: 15, adj: { dhuhr: 5, maghrib: 3 } },
    kz: { name: 'ҚМДБ (Қазақстан)', f: 15, i: 15, adj: { sunrise: -3, dhuhr: 3, asr: 3, maghrib: 3 } },
    tj: { name: 'Маркази исломии Тоҷикистон', f: 18, i: 0, iv: 90, adj: { fajr: -2, sunrise: -2, dhuhr: 15, maghrib: 8, isha: 9 } },
    ru: { name: 'ДУМ РФ (Россия)', f: 18, i: 15, adj: { sunrise: -5, dhuhr: 5, maghrib: 5 } },
    rt: { name: 'ДУМ РТ (Татарстан)', f: 18, i: 15, adj: { asr: 1, maghrib: 1 } },
    tr: { name: 'Diyanet (Türkiye)', f: 18, i: 17, adj: { sunrise: -7, dhuhr: 5, asr: 4, maghrib: 7 } },
    mwl: { name: 'Muslim World League', f: 18, i: 17 },
    makkah: { name: 'Umm al-Qura (Makkah)', f: 18.5, i: 0, iv: 90, ramadanIv: 120 },
    egypt: { name: 'Egyptian Authority of Survey', f: 19.5, i: 17.5 },
    karachi: { name: 'Karachi', f: 18, i: 18 },
    bd: { name: 'Islamic Foundation (Bangladesh)', f: 18, i: 18, adj: { fajr: 2, maghrib: 2 } },
    isna: { name: 'ISNA (North America)', f: 15, i: 15 },
    moon: { name: 'Moonsighting Committee', lib: 'MoonsightingCommittee' },
    uk: { name: 'London Unified Timetable', lib: 'MoonsightingCommittee' },
    tehran: { name: 'Tehran', f: 17.7, i: 14, m: 4.5 },
    dubai: { name: 'Dubai', f: 18.2, i: 18.2, adj: { sunrise: -3, dhuhr: 3, asr: 3, maghrib: 3 } },
    kuwait: { name: 'Kuwait', f: 18, i: 17.5 },
    qatar: { name: 'Qatar', f: 18, i: 0, iv: 90 },
    jakim: { name: 'JAKIM (Malaysia)', f: 18, i: 18, adj: { fajr: 2, dhuhr: 3, asr: 1, maghrib: 1, isha: 1 } },
    kemenag: { name: 'Kemenag (Indonesia)', f: 20, i: 18, adj: { fajr: 3, sunrise: -2, dhuhr: 4, asr: 3, maghrib: 3, isha: 2 } },
    muis: { name: 'MUIS (Singapore)', f: 20, i: 18, adj: { dhuhr: 1 }, up: true },
    morocco: { name: 'Habous (Maroc)', f: 19, i: 17, adj: { sunrise: -3, dhuhr: 5, maghrib: 5 } },
    algeria: { name: 'Algérie', f: 18, i: 17, adj: { maghrib: 3 } },
    tunisia: { name: 'Tunisie', f: 18, i: 18 },
    jordan: { name: 'Jordan', f: 18, i: 18, adj: { maghrib: 5 } },
    uoif: { name: 'Musulmans de France (12°)', f: 12, i: 12 },
    custom: { name: '', f: 18, i: 17 }
  };
  // Страна → метод и мазхаб для аср (H — ханафитский: тень вдвое длиннее). Остальные: mwl, S.
  const COUNTRY = {
    UZ: 'uz H', KZ: 'kz H', TJ: 'tj H', KG: 'mwl H', TM: 'mwl H', RU: 'ru S', TR: 'tr S', AZ: 'tehran S', IR: 'tehran S',
    SA: 'makkah S', YE: 'makkah S', EG: 'egypt S', SD: 'egypt S', LY: 'egypt S', SY: 'egypt S', LB: 'egypt S', PS: 'egypt S', IQ: 'egypt S',
    JO: 'jordan S', AE: 'dubai S', KW: 'kuwait S', QA: 'qatar S', BH: 'makkah S', OM: 'jordan S',
    PK: 'karachi H', AF: 'karachi H', IN: 'karachi H', BD: 'bd H', NP: 'karachi H', LK: 'karachi S', MM: 'karachi H', CN: 'mwl H',
    MY: 'jakim S', BN: 'jakim S', ID: 'kemenag S', SG: 'muis S', TH: 'mwl S', PH: 'mwl S',
    MA: 'morocco S', EH: 'morocco S', DZ: 'algeria S', TN: 'tunisia S', US: 'isna S', CA: 'isna S', GB: 'uk S', IE: 'moon S', FR: 'uoif S', DE: 'tr S', AT: 'tr S'
  };
  // Страны, чьё расписание сверено с официальным или общепринятым в этой стране (подробности в SVERKA.md)
  const CHECKED = { UZ: 1, KZ: 1, TJ: 1, RU: 1, TR: 1, SA: 1, EG: 1, PK: 1, MY: 1, ID: 1, MA: 1, DZ: 1, AE: 1, KW: 1, BD: 1, IR: 1, IN: 1, GB: 1, DE: 1 };
  // Татарстан считает по-своему: смотрим, к какому городу место ближе, к татарстанскому (первый список) или к соседнему
  const RT = ['55.79,49.12 55.74,52.42 55.64,51.82 54.9,52.32 55.84,48.52 54.54,52.8 55.76,52.04 54.6,52.45 55.37,50.64 55.32,52.07 54.86,53.08 54.43,50.81 54.4,53.25 55.9,52.31 54.97,48.29 56.52,52.99 56.09,49.88 55.73,53.1 55.83,48.72 56.19,50.89 54.94,48.83 54.97,49.03 55.71,51.41 55.4,49.55',
    '54.33,48.39 56.13,47.25 56.64,47.89 54.21,49.62 56.11,47.48 56.09,54.26 54.48,53.47 56.48,53.8 54.61,53.71 54.11,54.12 55.87,48.36 55.51,47.49 56.45,52.22 56.23,51.06 56.63,47.8 55.91,53.93 54.15,48.39'].map(l => l.split(' ').map(c => c.split(',').map(Number)));
  function tatarstan(p) {
    if (p.cc !== 'RU' || p.lat < 53.95 || p.lat > 56.7 || p.lon < 47.2 || p.lon > 54.3) return false;
    const near = l => Math.min(...l.map(c => Math.hypot(c[0] - p.lat, (c[1] - p.lon) * 0.57)));
    return near(RT[0]) < near(RT[1]);
  }
  const forPlace = p => p && tatarstan(p) ? { method: 'rt', madhab: 'hanafi' } : forCountry(p && p.cc);
  const forCountry = cc => { const [method, m] = (COUNTRY[cc] || 'mwl S').split(' '); return { method, madhab: m === 'H' ? 'hanafi' : 'shafi' }; };

  const fmtCache = {};
  function parts(ms, tz) { // дата и время в часовом поясе города
    const k = tz || ''; const f = fmtCache[k] || (fmtCache[k] = new Intl.DateTimeFormat('en-US', { timeZone: tz || undefined, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }));
    const o = {}; for (const p of f.formatToParts(ms)) if (p.type !== 'literal') o[p.type] = +p.value;
    return o;
  }
  const ymd = (ms, tz) => { const p = parts(ms, tz); return [p.year, p.month, p.day]; };
  const addDays = (d, n) => { const t = new Date(Date.UTC(d[0], d[1] - 1, d[2] + n)); return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()]; };

  // Хиджра: календарь Умм аль-Кура с ручным сдвигом на 1–2 дня (начало месяца в стране объявляет муфтият)
  let hf; function hijri(d, shift) {
    const t = Date.UTC(d[0], d[1] - 1, d[2] + (shift || 0), 12);
    try {
      hf = hf || new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { timeZone: 'UTC', year: 'numeric', month: 'numeric', day: 'numeric' });
      const o = {}; for (const p of hf.formatToParts(t)) o[p.type] = parseInt(p.value, 10);
      if (o.year > 1300 && o.month && o.day) return { y: o.year, m: o.month, d: o.day };
    } catch (_) {}
    // запасной вариант — табличный календарь
    let l = Math.floor(t / 864e5) + 2440588 - 1948440 + 10632; const n = Math.floor((l - 1) / 10631); l = l - 10631 * n + 354;
    const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
    l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const m = Math.floor((24 * l) / 709); return { y: 30 * n + j - 30, m, d: l - Math.floor((709 * m) / 24) };
  }

  // Дата → минуты между двумя соседними точками, по дню года (точки — число месяца и месяц)
  const doy = (m, d) => Math.round((Date.UTC(2027, m - 1, d) - Date.UTC(2027, 0, 1)) / 864e5);
  function lerp(xs, ys, x) {
    if (x <= xs[0]) return ys[0];
    for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (x - xs[i - 1]) / (xs[i] - xs[i - 1]);
    return ys[ys.length - 1];
  }
  // Лондон: на сколько минут единое расписание отличается от Moonsighting Committee (утренний, ночной); восход на 3 минуты раньше
  const UK_X = [0, 14, 31, 45, 59, 73, 90, 104, 120, 134, 151, 160, 170, 181, 195, 212, 226, 243, 257, 273, 287, 304, 318, 334, 348, 365];
  const UK_F = [1, 0, -2, -3, -5, -6, 1, 5, 3, 0, -4, -6, -3, -1, 0, 2, 4, 4, 0, 3, 1, -3, -5, -5, -3, 1];
  const UK_I = [4, 7, 10, 8, 7, 5, 6, 6, 6, 4, 5, 6, 2, -3, -2, -1, 1, 2, 3, 3, 4, 5, 6, 6, 3, 4];
  // Diyanet севернее 45°: летом сумерки укорачивают. Минуты от утреннего до восхода и от вечернего до ночного
  // по календарям Diyanet на 2027 год для Мюнхена, Кёльна и Стокгольма; между широтами — по прямой.
  const TR_X = [[3, 25], [4, 5], [4, 15], [4, 25], [5, 5], [5, 15], [5, 25], [6, 5], [6, 15], [6, 25], [7, 5], [7, 15], [7, 25], [8, 5], [8, 15], [8, 25], [9, 5], [9, 15], [9, 25]].map(a => doy(a[0], a[1]));
  const TR_LAT = [48.14, 50.94, 59.33];
  const TR_F = [
    [100, 103, 109, 117, 117, 106, 99, 96, 97, 100, 101, 105, 112, 122, 119, 111, 105, 101, 98],
    [106, 112, 119, 120, 108, 97, 90, 86, 84, 83, 85, 88, 95, 104, 114, 122, 113, 108, 104],
    [138, 144, 125, 107, 96, 86, 77, 70, 65, 65, 68, 74, 83, 93, 103, 116, 132, 143, 135]];
  const TR_I = [
    [87, 90, 94, 100, 108, 104, 96, 91, 88, 86, 84, 85, 91, 102, 103, 96, 91, 87, 85],
    [92, 96, 102, 108, 98, 88, 80, 76, 74, 74, 75, 78, 84, 93, 105, 105, 98, 94, 91],
    [119, 123, 109, 95, 86, 76, 69, 62, 58, 58, 61, 66, 73, 82, 91, 106, 126, 122, 116]];
  // Не гаснут ли сумерки в эту ночь: опускается ли солнце к полуночи на 18° (ms — момент полуночи)
  function whiteNight(lat, ms) {
    const n = (ms - Date.UTC(2000, 0, 1, 12)) / 864e5, r = Math.PI / 180, g = (357.529 + 0.98560028 * n) * r;
    const l = (280.459 + 0.98564736 * n + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * r;
    return 90 - lat - Math.asin(Math.sin(23.437 * r) * Math.sin(l)) / r < 18;
  }
  const north = (T, lat, x) => lerp(TR_LAT, T.map(y => lerp(TR_X, y, x)), lat);

  // Время намазов на день. place: {lat, lon}; o: {method, madhab, tune:{fajr:±мин…}, fa, ia, hijri}
  // Результат — моменты времени в мс (UTC), округлённые до минуты.
  function times(place, d, o) {
    const M = METHODS[o.method] || METHODS.mwl, trNorth = o.method === 'tr' && place.lat > 45;
    let p;
    if (M.lib) p = A.CalculationMethod[M.lib]();
    else {
      let iv = M.iv || 0;
      if (M.ramadanIv && hijri(d, o.hijri).m === 9) iv = M.ramadanIv;
      const c = o.method === 'custom';
      p = new A.CalculationParameters('Other', c ? +(o.fa || 18) : M.f, c ? +(o.ia || 17) : trNorth ? 16 : M.i, iv, M.m);
      Object.assign(p.methodAdjustments, M.adj || {});
      if (M.up) p.rounding = A.Rounding.Up;
      // Севернее 48° летом сумерки не кончаются: берём долю ночи по углу (угол/60)
      p.highLatitudeRule = Math.abs(place.lat) > 48 && !trNorth && o.method !== 'rt' ? A.HighLatitudeRule.TwilightAngle : A.HighLatitudeRule.MiddleOfTheNight;
    }
    p.madhab = o.madhab === 'hanafi' ? A.Madhab.Hanafi : A.Madhab.Shafi;
    // за 65° зимой нет восхода, летом заката: берём ближайшую широту, где они есть круглый год (у Diyanet — 62°)
    const lat = Math.max(-65, Math.min(trNorth ? 62 : 65, place.lat));
    const t = new A.PrayerTimes(new A.Coordinates(lat, place.lon), new Date(d[0], d[1] - 1, d[2]), p);
    const r = {}; for (const n of NAMES) r[n] = t[n].getTime();
    const x = doy(d[1], d[2]), min = v => Math.round(v) * 6e4;
    if (o.method === 'uk') { r.fajr += min(lerp(UK_X, UK_F, x)); r.sunrise -= min(3); r.isha += min(lerp(UK_X, UK_I, x)); }
    if (o.method === 'rt') {
      // ДУМ РТ: полуденный в 12:00 по Москве; пока сумерки не гаснут (в Казани 5 мая – 8 августа), утренний за 2 часа до восхода, ночной через 90 минут после заката
      const msk = Date.UTC(d[0], d[1] - 1, d[2], 9); if (msk > r.dhuhr && msk - r.dhuhr < 36e5) r.dhuhr = msk; // вдали от Татарстана не трогаем
      const noon = (r.sunrise + r.maghrib) / 2;
      if (whiteNight(lat, noon - 432e5)) r.fajr = r.sunrise - min(120);
      if (whiteNight(lat, noon + 432e5)) r.isha = r.maghrib + min(90);
    }
    if (trNorth && x >= TR_X[0] && x <= TR_X[TR_X.length - 1]) {
      r.fajr = Math.max(r.fajr, r.sunrise - min(north(TR_F, lat, x)));
      r.isha = Math.min(r.isha, r.maghrib + min(north(TR_I, lat, x)));
    }
    for (const n of NAMES) r[n] += min((o.tune && +o.tune[n]) || 0);
    return r;
  }

  const KAABA = [21.4225241, 39.8261818], rad = Math.PI / 180;
  function qibla(lat, lon) { // азимут от истинного севера и расстояние, км
    const a = lat * rad, b = KAABA[0] * rad, dl = (KAABA[1] - lon) * rad;
    const deg = (Math.atan2(Math.sin(dl), Math.cos(a) * Math.tan(b) - Math.sin(a) * Math.cos(dl)) / rad + 360) % 360;
    const h = Math.sin((b - a) / 2) ** 2 + Math.cos(a) * Math.cos(b) * Math.sin(dl / 2) ** 2;
    return { deg, km: 12742 * Math.asin(Math.sqrt(h)) };
  }
  return { NAMES, METHODS, COUNTRY, CHECKED, forCountry, forPlace, parts, ymd, addDays, hijri, times, qibla };
});
