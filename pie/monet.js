// Pie or Lie: реклама и покупки. В приложении для Android работает через плагины Capacitor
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
  // Продаём только вид и монеты. Кубки лиги, сила и случайные наборы не продаются.
  const PRODUCTS = [
    { id: 'pie_starter', kind: 'starter', hero: 'king', thr: 'cow', coins: 1000, once: true, title: 'Royal starter', fallback: '$1.99' },
    { id: 'pie_coins_1000', kind: 'coins', coins: 1000, title: '1000', fallback: '$0.99' },
    { id: 'pie_coins_2500', kind: 'coins', coins: 2500, title: '2500', fallback: '$1.99' },
    { id: 'pie_coins_7500', kind: 'coins', coins: 7500, title: '7500', fallback: '$4.99' },
    { id: 'pie_noads', kind: 'noads', once: true, title: 'No ads', fallback: '$2.99' }
  ];
  // Реклама между партиями: первые 5 партий без неё, потом после каждой 3-й и не чаще раза в 5 минут
  const INTER = { fromLevel: 6, everyWins: 3, minGapMs: 300000, afterRewardMs: 180000 };

  const cap = () => root.Capacitor && root.Capacitor.isNativePlatform && root.Capacitor.isNativePlatform() ? root.Capacitor : null;
  const plug = n => { const c = cap(); return c && c.Plugins && c.Plugins[n]; };
  const test = /[?&]adtest=1/.test(root.location ? root.location.search : '');
  let ready = false, wins = 0, lastInter = 0, lastReward = 0, prices = {};

  async function init() {
    const ads = plug('AdMob');
    if (ads && !ready) {
      try {
        await ads.initialize({ initializeForTesting: AD.testing });
        const ci = await ads.requestConsentInfo();
        if (ci && ci.isConsentFormAvailable && ci.status === 'REQUIRED') await ads.showConsentForm();
        ready = true;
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
  // реклама между партиями; первый параметр — сколько партий сыграно
  async function afterWin(level, noads) {
    wins++;
    if (noads || level < INTER.fromLevel || wins % INTER.everyWins) return;
    const now = Date.now();
    if (now - lastInter < INTER.minGapMs || now - lastReward < INTER.afterRewardMs) return;
    const ads = plug('AdMob');
    if (!ads) { if (test) { lastInter = now; await fakeAd('Реклама между уровнями'); } return; }
    try { await ads.prepareInterstitial({ adId: AD.interstitial, isTesting: AD.testing }); await ads.showInterstitial(); lastInter = Date.now(); } catch (_) {}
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
  root.Monet = { PRODUCTS, init, canReward, rewarded, afterWin, canBuy, price, buy, restore, native: () => !!cap(), sheet: () => plug('Share') || null,
    onBack(f) { const a = plug('App'); if (a) a.addListener('backButton', () => { if (!f()) a.exitApp() }) }, test };
})(this);
