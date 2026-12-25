// «Кубики»: реклама и покупки. В приложении для Android работает через плагины Capacitor
// (@capacitor-community/admob и @capgo/native-purchases), на сайте — без рекламы и покупок.
// Для проверки на сайте: ?adtest=1 — вместо рекламы 2 секунды заглушки, покупки «проходят» без денег.
(function (root) {
  'use strict';
  // Идентификаторы рекламы. Сейчас стоят официальные тестовые блоки Google: они всегда показывают
  // пробную рекламу и не платят. Перед выходом в магазин заменить на блоки из аккаунта AdMob и testing: false.
  const AD = {
    interstitial: 'ca-app-pub-3940256099942544/1033173712',
    rewarded: 'ca-app-pub-3940256099942544/5224354917',
    testing: true
  };
  // Товары в Google Play Console (Монетизация → Товары в приложении), идентификаторы должны совпасть. Оба — навсегда.
  const PRODUCTS = [
    { id: 'kubiki_noads', kind: 'noads', icon: '🚫', title: 'Без рекламы', note: 'Убирает рекламу между партиями навсегда. Реклама за награду остаётся по желанию', fallback: '$2.99' },
    { id: 'kubiki_themes', kind: 'themes', icon: '🎨', title: 'Все оформления', note: 'Откроются сразу, без заданий', fallback: '$1.99' }
  ];
  // Реклама между партиями: только в классике, с 4-й партии, после каждой 3-й и не чаще раза в 4 минуты.
  // Никогда: посреди партии, в задании дня, сразу после нового рекорда.
  const INTER = { fromGame: 4, everyGames: 3, minGapMs: 240000, afterRewardMs: 120000 };

  const cap = () => root.Capacitor && root.Capacitor.isNativePlatform && root.Capacitor.isNativePlatform() ? root.Capacitor : null;
  const plug = n => { const c = cap(); return c && c.Plugins && c.Plugins[n]; };
  const test = /[?&]adtest=1/.test(root.location ? root.location.search : '');
  let ads = null, since = 0, lastInter = 0, lastReward = 0, prices = {}, privacy = false;

  async function init() {
    const a = plug('AdMob');
    if (a && !ads) {
      let ok = true;
      try { // сначала согласие (Европа, Великобритания, Швейцария), потом реклама
        let ci = await a.requestConsentInfo();
        if (ci && ci.isConsentFormAvailable && ci.status === 'REQUIRED') ci = await a.showConsentForm() || ci;
        privacy = !!ci && ci.privacyOptionsRequirementStatus === 'REQUIRED';
        if (ci && ci.canRequestAds === false) ok = false;
      } catch (_) {}
      if (ok) try { await a.initialize({ initializeForTesting: AD.testing, maxAdContentRating: 'ParentalGuidance' }); ads = a; } catch (_) {}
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
      const d = root.document.createElement('div'); d.id = 'fakeAd';
      d.style.cssText = 'position:fixed;inset:0;z-index:99;background:#111;color:#fff;display:grid;place-items:center;font:700 20px system-ui;text-align:center;padding:20px';
      d.textContent = text + ' · тест, 2 сек'; root.document.body.appendChild(d);
      setTimeout(() => { d.remove(); res(); }, 2000);
    });
  }
  const canReward = () => !!(ads || test);
  // Показать полноэкранную рекламу и дождаться, пока её закроют. Плагин сам этого не ждёт:
  // если рекламу закрыть раньше времени, его промис не завершится никогда, поэтому слушаем события.
  function full(show, ev) {
    return new Promise(res => {
      const hs = []; let earned = false, done = false;
      const end = v => { if (done) return; done = true; hs.forEach(h => Promise.resolve(h).then(x => x && x.remove && x.remove()).catch(() => {})); res(v); };
      if (ev.reward) hs.push(ads.addListener(ev.reward, () => { earned = true }));
      hs.push(ads.addListener(ev.dismissed, () => setTimeout(() => end(earned ? 'ok' : 'skip'), 50)));
      hs.push(ads.addListener(ev.failed, () => end('fail')));
      Promise.resolve(show()).catch(() => end('fail'));
    });
  }
  // реклама за награду: 'ok' — досмотрели, можно выдать; 'skip' — закрыли раньше; 'fail' — не загрузилась
  async function rewarded() {
    if (!ads) { if (!test) return 'fail'; await fakeAd('Реклама за награду'); lastReward = Date.now(); return 'ok'; }
    try { await ads.prepareRewardVideoAd({ adId: AD.rewarded, isTesting: AD.testing }); } catch (_) { return 'fail'; }
    const r = await full(() => ads.showRewardVideoAd(), { reward: 'onRewardedVideoAdReward', dismissed: 'onRewardedVideoAdDismissed', failed: 'onRewardedVideoAdFailedToShow' });
    if (r !== 'fail') lastReward = Date.now();
    return r;
  }
  // можно ли сейчас показать рекламу между партиями; games — сколько партий сыграно, record — партия кончилась рекордом
  function due(o, now) {
    return !o.noads && o.games >= INTER.fromGame && since >= INTER.everyGames && !o.record &&
      now - lastInter >= INTER.minGapMs && now - lastReward >= INTER.afterRewardMs;
  }
  // вызывать перед новой партией после законченной; завершается, когда рекламу закрыли
  async function between(o) {
    since++;
    if (!due(o, Date.now()) || !(ads || test)) return false;
    if (!ads) { since = 0; lastInter = Date.now(); await fakeAd('Реклама между партиями'); return true; }
    try {
      // долго не грузится — не задерживаем игрока
      const ready = await Promise.race([ads.prepareInterstitial({ adId: AD.interstitial, isTesting: AD.testing }).then(() => true), new Promise(r => setTimeout(() => r(false), 4000))]);
      if (!ready) return false;
      const r = await full(() => ads.showInterstitial(), { dismissed: 'interstitialAdDismissed', failed: 'interstitialAdFailedToShow' });
      if (r === 'fail') return false;
      since = 0; lastInter = Date.now(); return true;
    } catch (_) { return false; }
  }
  const canBuy = () => !!(plug('NativePurchases') || test);
  const price = p => prices[p.id] || p.fallback;
  // покупка: true — оплачено, товар можно выдать
  async function buy(id) {
    const p = PRODUCTS.find(x => x.id === id); if (!p) return false;
    const shop = plug('NativePurchases');
    if (!shop) return test;
    try {
      const t = await shop.purchaseProduct({ productIdentifier: id, productType: 'inapp', isConsumable: false });
      return !!(t && t.transactionId);
    } catch (_) { return false; }
  }
  // купленное раньше (после переустановки или на новом телефоне); null — магазин не ответил
  async function restore() {
    const shop = plug('NativePurchases'); if (!shop) return null;
    try {
      await shop.restorePurchases();
      const r = await shop.getPurchases({ productType: 'inapp' });
      return ((r && r.purchases) || []).filter(x => ['PURCHASED', '1'].includes(String(x.purchaseState || ''))).map(x => x.productIdentifier || x.productId);
    } catch (_) { return null; }
  }
  // Google требует дать возможность изменить согласие на рекламу там, где его спрашивали
  const canPrivacy = () => !!(privacy && plug('AdMob'));
  const openPrivacy = () => plug('AdMob').showPrivacyOptionsForm().catch(() => {});
  root.Monet = { PRODUCTS, INTER, init, canReward, rewarded, between, due, canBuy, price, buy, restore, canPrivacy, openPrivacy, plug, native: () => !!cap(), test };
})(typeof window !== 'undefined' ? window : globalThis);
