// «Время намаза»: спокойная реклама и одна покупка. Работает только в приложении для Android
// (плагины @capacitor-community/admob и @capgo/native-purchases); на сайте рекламы и покупок нет.
// Правила: один баннер внизу, под меню. Он не закрывает время намаза и исчезает за 10 минут до намаза и до 30 минут после.
// Полноэкранной рекламы нет. Ролик — только по нажатию, за неделю без рекламы. Первые сутки после установки рекламы нет.
// Проверка на сайте: ?adtest=1 — серая полоса вместо баннера, ролик 3 секунды, покупка без денег.
(function (root) {
  'use strict';
  // Официальные тестовые блоки Google. Перед выходом в магазин заменить на свои из AdMob и поставить testing: false.
  const AD = { banner: 'ca-app-pub-3940256099942544/9214589741', rewarded: 'ca-app-pub-3940256099942544/5224354917', testing: true };
  const PRODUCT = { id: 'namoz_noads', fallback: '$2.99' }; // тот же идентификатор в Play Console → Товары в приложении
  const QUIET_BEFORE = 10 * 6e4, QUIET_AFTER = 30 * 6e4, FIRST_DAY = 864e5, WEEK = 7 * 864e5;
  const cap = () => root.Capacitor && root.Capacitor.isNativePlatform && root.Capacitor.isNativePlatform() ? root.Capacitor : null;
  const plug = n => { const c = cap(); return c && c.Plugins && c.Plugins[n] };
  const test = /[?&]adtest=1/.test(root.location ? root.location.search : '');
  let S, save, ready = false, starting = null, shown = false, busy = false, price = null;

  const off = now => S.noads || (S.adfree || 0) > now;                                   // куплено или неделя за ролик
  const quiet = (now, prayers) => prayers.some(t => now > t - QUIET_BEFORE && now < t + QUIET_AFTER); // около намаза
  const allowed = (now, prayers) => !off(now) && now - (S.born || now) > (test ? -1 : FIRST_DAY) && !quiet(now, prayers);

  function pad(h) { root.document.documentElement.style.setProperty('--ad', h + 'px') }
  async function start() { // согласие и запуск AdMob — только когда реклама впервые понадобилась
    const ads = plug('AdMob'); if (!ads) return false;
    if (ready) return true;
    return starting = starting || (async () => {
      try {
        await ads.initialize({ initializeForTesting: AD.testing, maxAdContentRating: 'General' });
        let ci = await ads.requestConsentInfo();
        if (ci && ci.isConsentFormAvailable && ci.status === 'REQUIRED') ci = await ads.showConsentForm();
        if (ci && ci.canRequestAds === false) return false;
        ads.addListener('bannerAdSizeChanged', i => pad(shown && i && i.height ? i.height + 8 : 0)); // 8 px, чтобы не нажать случайно
        return ready = true;
      } catch (_) { return false } finally { starting = null }
    })();
  }
  // Вызывается при каждом обновлении экрана: показать или убрать баннер
  async function tick(now, prayers) {
    const want = allowed(now, prayers); if (busy || want === shown) return; busy = true;
    try {
      if (test && !cap()) { let b = root.document.getElementById('adtest'); if (!b) { b = root.document.createElement('div'); b.id = 'adtest'; b.textContent = 'AD'; root.document.body.appendChild(b) } b.hidden = !want; shown = want; pad(want ? 58 : 0) }
      else if (want) { if (await start()) { shown = true; await plug('AdMob').showBanner({ adId: AD.banner, adSize: 'ADAPTIVE_BANNER', position: 'BOTTOM_CENTER', margin: 0, isTesting: AD.testing }) } }
      else { shown = false; pad(0); await plug('AdMob').removeBanner() }
    } catch (_) { shown = false; pad(0) }
    busy = false;
  }
  async function rewarded() { // ролик по желанию → неделя без рекламы
    let ok = false;
    if (test && !cap()) ok = await new Promise(r => setTimeout(() => r(true), 3000));
    else if (await start()) try { const a = plug('AdMob'); await a.prepareRewardVideoAd({ adId: AD.rewarded, isTesting: AD.testing }); ok = !!(await a.showRewardVideoAd()) } catch (_) {}
    if (ok) { S.adfree = Date.now() + WEEK; save() } return ok;
  }
  async function loadPrice() {
    const s = plug('NativePurchases'); if (!s || price) return price;
    try { const r = await s.getProducts({ productIdentifiers: [PRODUCT.id], productType: 'inapp' }); price = r.products[0].priceString } catch (_) {} return price;
  }
  async function buy() {
    let ok = false; const s = plug('NativePurchases');
    if (!s) ok = test; else try { const t = await s.purchaseProduct({ productIdentifier: PRODUCT.id, productType: 'inapp', isConsumable: false }); ok = !!(t && t.transactionId) && (t.purchaseState == null || String(t.purchaseState) === '1' || t.purchaseState === 'PURCHASED') } catch (_) {}
    if (ok) { S.noads = 1; save() } return ok;
  }
  async function restore() {
    const s = plug('NativePurchases'); if (!s) return false;
    try {
      await s.restorePurchases(); const r = await s.getPurchases({ productType: 'inapp' });
      const ok = ((r && r.purchases) || []).some(x => (x.productIdentifier || x.productId) === PRODUCT.id && ['PURCHASED', '1'].includes(String(x.purchaseState || '')));
      if (ok) { S.noads = 1; save() } return ok;
    } catch (_) { return false }
  }
  const privacy = async () => { try { await start(); await plug('AdMob').showPrivacyOptionsForm() } catch (_) {} };
  root.Monet = { init(s, f) { S = s; save = f }, tick, off, quiet, allowed, rewarded, buy, restore, loadPrice, privacy, price: () => price || PRODUCT.fallback, on: () => !!cap() || test, native: () => !!cap() };
})(typeof window !== 'undefined' ? window : globalThis);
