// Twoleaf: реклама за награду и разовые покупки. Рекламы, которая выскакивает сама, в игре нет.
// В приложении для Android работает через плагины Capacitor (@capacitor-community/admob и @capgo/native-purchases).
// Для проверки на сайте: ?adtest=1 — вместо рекламы 3 секунды заглушки, покупки «проходят» без денег.
(function (root) {
  'use strict';
  // Официальный тестовый блок Google: показывает пробную рекламу и не платит. Перед выходом в магазин заменить на свой.
  const AD = { rewarded: 'ca-app-pub-3940256099942544/5224354917', testing: true };
  // Товары в Google Play Console (Монетизация → Товары в приложении), идентификаторы должны совпасть.
  const PRODUCTS = [
    { id: 'pet_coins_500', kind: 'coins', coins: 500, fallback: '$0.99' },
    { id: 'pet_coins_1500', kind: 'coins', coins: 1500, fallback: '$1.99' },
    { id: 'pet_coins_5000', kind: 'coins', coins: 5000, fallback: '$4.99' },
    { id: 'pet_set_winter', kind: 'set', set: 'winter', fallback: '$1.99' },
    { id: 'pet_set_royal', kind: 'set', set: 'royal', fallback: '$1.99' },
    { id: 'pet_set_space', kind: 'set', set: 'space', fallback: '$2.99' }
  ];
  const cap = () => root.Capacitor && root.Capacitor.isNativePlatform && root.Capacitor.isNativePlatform() ? root.Capacitor : null;
  const plug = n => { const c = cap(); return c && c.Plugins && c.Plugins[n] };
  const test = /[?&]adtest=1/.test(root.location ? root.location.search : '');
  let ready = false, prices = {};

  async function init() {
    const shop = plug('NativePurchases');
    if (shop) try {
      const r = await shop.getProducts({ productIdentifiers: PRODUCTS.map(p => p.id), productType: 'inapp' });
      for (const p of (r && r.products) || []) prices[p.identifier || p.productIdentifier] = p.priceString;
    } catch (_) {}
  }
  // согласие на рекламу спрашиваем не при запуске, а когда игрок сам захотел посмотреть ролик
  async function initAds(ads) {
    if (ready) return;
    await ads.initialize({ initializeForTesting: AD.testing });
    try { const ci = await ads.requestConsentInfo(); if (ci && ci.isConsentFormAvailable && ci.status === 'REQUIRED') await ads.showConsentForm() } catch (_) {}
    ready = true;
  }
  function fakeAd() {
    return new Promise(res => {
      const d = root.document.createElement('div');
      d.style.cssText = 'position:fixed;inset:0;z-index:99;background:#111;color:#fff;display:grid;place-items:center;font:700 20px system-ui';
      d.textContent = 'AD · test · 3 s'; root.document.body.appendChild(d); setTimeout(() => { d.remove(); res(true) }, 3000);
    });
  }
  const canReward = () => !!(plug('AdMob') || test);
  async function rewarded() { // true — досмотрели, награду можно выдать
    const ads = plug('AdMob'); if (!ads) return test ? fakeAd() : false;
    try { await initAds(ads); await ads.prepareRewardVideoAd({ adId: AD.rewarded, isTesting: AD.testing }); return !!(await ads.showRewardVideoAd()) } catch (_) { return false }
  }
  const canBuy = () => !!(plug('NativePurchases') || test);
  const price = p => prices[p.id] || p.fallback;
  async function buy(id) {
    const p = PRODUCTS.find(x => x.id === id), shop = plug('NativePurchases'); if (!p) return false;
    if (!shop) return test;
    try { const t = await shop.purchaseProduct({ productIdentifier: id, productType: 'inapp', isConsumable: p.kind === 'coins' }); return !!(t && t.transactionId) } catch (_) { return false }
  }
  async function restore() { // наборы, купленные раньше
    const shop = plug('NativePurchases'); if (!shop) return [];
    try {
      await shop.restorePurchases(); const r = await shop.getPurchases({ productType: 'inapp' });
      return ((r && r.purchases) || []).filter(x => ['PURCHASED', '1'].includes(String(x.purchaseState || ''))).map(x => x.productIdentifier || x.productId);
    } catch (_) { return [] }
  }
  root.Monet = { PRODUCTS, init, canReward, rewarded, canBuy, price, buy, restore, native: () => !!cap(), plug, test };
})(window);
