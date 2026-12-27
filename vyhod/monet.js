// «Выход»: реклама и покупки. В приложении для Android работает через плагины Capacitor
// (@capacitor-community/admob и @capgo/native-purchases), на сайте — без рекламы и покупок.
// Для проверки на сайте: ?adtest=1 — вместо рекламы 3 секунды заглушки, покупки «проходят» без денег.
(function (root) {
  'use strict';
  // Идентификаторы рекламы. Сейчас стоят официальные тестовые блоки Google: они всегда показывают
  // пробную рекламу и не платят. Перед выходом в магазин заменить на блоки из аккаунта AdMob.
  const AD = {
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
    rewarded: 'ca-app-pub-3940256099942544/5224354917',
    testing: true
  };
  // Товары в Google Play Console (Монетизация → Товары в приложении), идентификаторы должны совпасть.
  const PRODUCTS = [
    { id: 'vyhod_noads', kind: 'noads', title: 'Без рекламы', note: 'Убирает рекламу между уровнями навсегда. Реклама за награду остаётся по желанию', fallback: '$2.99' },
    { id: 'vyhod_coins_500', kind: 'coins', coins: 500, title: '500 🪙', note: 'Около 30 подсказок', fallback: '$0.99' },
    { id: 'vyhod_coins_1500', kind: 'coins', coins: 1500, title: '1500 🪙', note: 'Выгоднее на 50%', fallback: '$1.99' },
    { id: 'vyhod_coins_5000', kind: 'coins', coins: 5000, title: '5000 🪙', note: 'Самый выгодный', fallback: '$4.99' }
  ];
  // Реклама между уровнями: не раньше 10-го уровня, не чаще раза в 3 минуты и только после каждого 3-го пройденного уровня
  const INTER = { fromLevel: 10, everyWins: 3, minGapMs: 180000, afterRewardMs: 90000 };
  // Своя реклама вместо каждой второй рекламы между уровнями: только в приложении для Android (или на сайте с ?adtest=1),
  // никогда — тем, кто купил «Без рекламы». Сейчас ведёт на закрытый тест Next Salah.
  // выключить или заменить ссылку на страницу магазина, когда Next Salah выйдет в Google Play
  const HOUSE_ADS = { nextSalah: true };
  // голос для рекламы Next Salah: добавить файл ads/voice/<код языка>.ogg и строку вида voices: { uz: 'ads/voice/uz.ogg' } —
  // подписи пойдут по длине файла; язык без файла остаётся с подписями и музыкой
  const HOUSE = {
    nextSalah: { name: 'Next Salah', icon: 'ads/next-salah.png', video: 'ads/next-salah.webm', music: 'ads/next-salah-music.ogg', voices: {}, pitch: 'Точное время намаза и напоминания', url: 'https://play.google.com/apps/testing/uz.uyzo.namoz' }
  };

  const cap = () => root.Capacitor && root.Capacitor.isNativePlatform && root.Capacitor.isNativePlatform() ? root.Capacitor : null;
  const plug = n => { const c = cap(); return c && c.Plugins && c.Plugins[n]; };
  const test = /[?&]adtest=1/.test(root.location ? root.location.search : '');
  let ready = false, wins = 0, inters = 0, lastInter = 0, lastReward = 0, prices = {};

  async function init() {
    const ads = plug('AdMob');
    if (ads && !ready) {
      try { await ads.initialize({ initializeForTesting: AD.testing }); ready = true; } catch (_) {}
      // окно согласия (Европа и т. п.); ошибка здесь не должна выключать рекламу
      try {
        const ci = await ads.requestConsentInfo();
        if (ci && ci.isConsentFormAvailable && ci.status === 'REQUIRED') await ads.showConsentForm();
      } catch (_) {}
    }
    const shop = plug('NativePurchases');
    if (shop) {
      try {
        const r = await shop.getProducts({ productIdentifiers: PRODUCTS.map(p => p.id), productType: 'inapp' });
        for (const p of (r && r.products) || []) prices[p.identifier || p.productIdentifier] = p.priceString;
      } catch (_) {}
    }
  }
  function fakeAd(text) { // заглушка для ?adtest=1
    return new Promise(res => {
      const d = root.document.createElement('div');
      d.style.cssText = 'position:fixed;inset:0;z-index:99;background:#111;color:#fff;display:grid;place-items:center;font:700 20px system-ui;text-align:center;padding:20px';
      d.textContent = text + ' · тест, 3 сек'; root.document.body.appendChild(d);
      setTimeout(() => { d.remove(); res(true); }, 3000);
    });
  }
  const canReward = () => !!(plug('AdMob') || test);
  // реклама за награду: true — досмотрели и награду можно выдать
  async function rewarded() {
    const ads = plug('AdMob');
    if (!ads) return test ? fakeAd('Реклама за награду') : false;
    try {
      await ads.prepareRewardVideoAd({ adId: AD.rewarded, isTesting: AD.testing });
      const item = await ads.showRewardVideoAd();
      lastReward = Date.now();
      return !!item;
    } catch (_) { return false; }
  }
  // своя реклама: карточка на весь экран, «Открыть» ведёт в Google Play, ✕ закрывает сразу
  function houseAd(h) {
    if (root.NSAd && h === HOUSE.nextSalah) return root.NSAd.show(h); // анимированная сцена из ads/next-salah.js
    const d = root.document, T = root.T || (s => s);
    return new Promise(res => {
      if (!d.getElementById('houseCss')) {
        const st = d.createElement('style'); st.id = 'houseCss';
        st.textContent = '.house{position:fixed;inset:0;z-index:95;background:rgba(21,18,15,.82);display:grid;place-items:center;padding:20px}' +
          '.house .hc{position:relative;width:min(100%,340px);background:#2b2420;color:#f4ece2;border-radius:24px;padding:46px 22px 22px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px;box-shadow:0 24px 60px rgba(0,0,0,.5)}' +
          '.house .tag{position:absolute;top:14px;left:14px;font-size:12px;font-weight:700;letter-spacing:.04em;padding:3px 8px;border-radius:8px;background:#ffc23d;color:#2b2420}' +
          '.house .hx{position:absolute;top:6px;right:6px;width:44px;min-height:44px;padding:0;border:0;background:none;color:#f4ece2;font-size:22px}' +
          '.house img,.house .ic{width:104px;height:104px;border-radius:24px;box-shadow:0 8px 20px rgba(0,0,0,.4);background:#1f3b34;display:grid;place-items:center;font-size:54px}' +
          '.house b{font-size:24px;font-weight:800}.house p{margin:0 0 6px;color:#c9b9a6}.house .go{width:100%}';
        d.head.appendChild(st);
      }
      const w = d.createElement('div'); w.className = 'house'; w.setAttribute('role', 'dialog');
      const c = d.createElement('div'); c.className = 'hc';
      const tag = d.createElement('span'); tag.className = 'tag'; tag.textContent = T('Реклама');
      const x = d.createElement('button'); x.className = 'hx'; x.textContent = '✕'; x.setAttribute('aria-label', T('Закрыть'));
      const img = d.createElement('img'); img.src = h.icon; img.alt = ''; img.width = img.height = 104;
      img.onerror = () => { const i = d.createElement('div'); i.className = 'ic'; i.textContent = '🕌'; img.replaceWith(i); };
      const nm = d.createElement('b'); nm.textContent = h.name;
      const p = d.createElement('p'); p.textContent = T(h.pitch);
      const go = d.createElement('button'); go.className = 'go'; go.textContent = T('Открыть');
      const close = () => { w.remove(); res(); };
      x.onclick = close;
      go.onclick = () => { try { root.open(h.url, '_blank'); } catch (_) {} close(); };
      c.append(tag, x, img, nm, p, go); w.appendChild(c); d.body.appendChild(w);
    });
  }
  const houseOn = () => HOUSE_ADS.nextSalah && (!!cap() || test);
  // реклама между уровнями; вызывать после победы перед следующим уровнем; true — реклама была показана
  async function afterWin(level, noads) {
    wins++;
    if (noads || level < INTER.fromLevel || wins % INTER.everyWins) return;
    const now = Date.now();
    if (now - lastInter < INTER.minGapMs || now - lastReward < INTER.afterRewardMs) return;
    const ads = plug('AdMob');
    if (!ads && !test) return;
    inters++;
    // каждая вторая реклама между уровнями — своя (Next Salah)
    if (houseOn() && inters % 2 === 0) { await houseAd(HOUSE.nextSalah); lastInter = Date.now(); return true; }
    if (!ads) { lastInter = now; await fakeAd('Реклама между уровнями'); return true; }
    try { await ads.prepareInterstitial({ adId: AD.interstitial, isTesting: AD.testing }); await ads.showInterstitial(); lastInter = Date.now(); return true; } catch (_) { return false; }
  }
  const canBuy = () => !!(plug('NativePurchases') || test);
  const price = p => prices[p.id] || p.fallback;
  // покупка: true — оплачено, товар можно выдать
  async function buy(id) {
    const p = PRODUCTS.find(x => x.id === id); if (!p) return false;
    const shop = plug('NativePurchases');
    if (!shop) return test ? root.confirm('Тестовая покупка «' + p.title + '» без денег?') : false;
    try {
      const t = await shop.purchaseProduct({ productIdentifier: id, productType: 'inapp', isConsumable: p.kind === 'coins' });
      return !!(t && t.transactionId);
    } catch (_) { return false; }
  }
  // вернуть «Без рекламы» после переустановки
  async function restore() {
    const shop = plug('NativePurchases'); if (!shop) return [];
    try {
      await shop.restorePurchases();
      const r = await shop.getPurchases({ productType: 'inapp' });
      return ((r && r.purchases) || []).filter(x => ['PURCHASED', '1'].includes(String(x.purchaseState || ''))).map(x => x.productIdentifier || x.productId);
    } catch (_) { return []; }
  }
  // показать свою рекламу сразу — только для проверки: в приложении или с ?adtest=1, пока реклама включена
  const showHouse = () => houseOn() ? houseAd(HOUSE.nextSalah) : Promise.resolve();
  root.Monet = { PRODUCTS, INTER, HOUSE_ADS, init, canReward, rewarded, afterWin, canBuy, price, buy, restore, showHouse, native: () => !!cap(), test };
})(this);
