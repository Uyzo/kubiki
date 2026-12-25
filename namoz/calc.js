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
    tr: { name: 'Diyanet (Türkiye)', f: 18, i: 17, adj: { sunrise: -7, dhuhr: 5, asr: 4, maghrib: 7 } },
    mwl: { name: 'Muslim World League', f: 18, i: 17 },
    makkah: { name: 'Umm al-Qura (Makkah)', f: 18.5, i: 0, iv: 90, ramadanIv: 120 },
    egypt: { name: 'Egyptian Authority of Survey', f: 19.5, i: 17.5 },
    karachi: { name: 'Karachi', f: 18, i: 18 },
    bd: { name: 'Islamic Foundation (Bangladesh)', f: 18, i: 18, adj: { fajr: 2, maghrib: 2 } },
    isna: { name: 'ISNA (North America)', f: 15, i: 15 },
    moon: { name: 'Moonsighting Committee', lib: 'MoonsightingCommittee' },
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
    MA: 'morocco S', EH: 'morocco S', DZ: 'algeria S', TN: 'tunisia S', US: 'isna S', CA: 'isna S', GB: 'moon S', IE: 'moon S', FR: 'uoif S', DE: 'tr S', AT: 'tr S'
  };
  // Страны, чьё расписание сверено с официальным или общепринятым в этой стране (подробности в SVERKA.md)
  const CHECKED = { UZ: 1, KZ: 1, TJ: 1, RU: 1, TR: 1, SA: 1, EG: 1, PK: 1, MY: 1, ID: 1, MA: 1, DZ: 1, AE: 1, KW: 1, BD: 1 };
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

  // Время намазов на день. place: {lat, lon}; o: {method, madhab, tune:{fajr:±мин…}, fa, ia, hijri}
  // Результат — моменты времени в мс (UTC), округлённые до минуты.
  function times(place, d, o) {
    const M = METHODS[o.method] || METHODS.mwl;
    let p;
    if (M.lib) p = A.CalculationMethod[M.lib]();
    else {
      let iv = M.iv || 0;
      if (M.ramadanIv && hijri(d, o.hijri).m === 9) iv = M.ramadanIv;
      const c = o.method === 'custom';
      p = new A.CalculationParameters('Other', c ? +(o.fa || 18) : M.f, c ? +(o.ia || 17) : M.i, iv, M.m);
      Object.assign(p.methodAdjustments, M.adj || {});
      if (M.up) p.rounding = A.Rounding.Up;
      // Севернее 48° летом сумерки не кончаются: берём долю ночи по углу (угол/60)
      p.highLatitudeRule = Math.abs(place.lat) > 48 ? A.HighLatitudeRule.TwilightAngle : A.HighLatitudeRule.MiddleOfTheNight;
    }
    p.madhab = o.madhab === 'hanafi' ? A.Madhab.Hanafi : A.Madhab.Shafi;
    for (const n of NAMES) p.adjustments[n] = (o.tune && +o.tune[n]) || 0;
    // за 65° зимой нет восхода, летом заката: берём ближайшую широту, где они есть круглый год
    const lat = Math.max(-65, Math.min(65, place.lat));
    const t = new A.PrayerTimes(new A.Coordinates(lat, place.lon), new Date(d[0], d[1] - 1, d[2]), p);
    const r = {}; for (const n of NAMES) r[n] = t[n].getTime();
    return r;
  }

  const KAABA = [21.4225241, 39.8261818], rad = Math.PI / 180;
  function qibla(lat, lon) { // азимут от истинного севера и расстояние, км
    const a = lat * rad, b = KAABA[0] * rad, dl = (KAABA[1] - lon) * rad;
    const deg = (Math.atan2(Math.sin(dl), Math.cos(a) * Math.tan(b) - Math.sin(a) * Math.cos(dl)) / rad + 360) % 360;
    const h = Math.sin((b - a) / 2) ** 2 + Math.cos(a) * Math.cos(b) * Math.sin(dl / 2) ** 2;
    return { deg, km: 12742 * Math.asin(Math.sqrt(h)) };
  }
  return { NAMES, METHODS, COUNTRY, CHECKED, forCountry, parts, ymd, addDays, hijri, times, qibla };
});
