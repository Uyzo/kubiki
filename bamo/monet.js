// Bamo: реклама и покупки. На Android работает через плагины Capacitor (@capacitor-community/admob, @capgo/native-purchases).
// В браузере — проба: вместо ролика заглушка, покупки выдаются без денег и об этом написано.
(function (root) {
  'use strict';
  // Сейчас стоят официальные тестовые блоки Google: показывают пробную рекламу и не платят. Перед магазином заменить на блоки из AdMob.
  const AD = { inter: 'ca-app-pub-3940256099942544/1033173712', reward: 'ca-app-pub-3940256099942544/5224354917', testing: true };
  // Реклама между партиями: первые 10 партий без неё, потом между партиями, но не чаще раза в 5 минут и не сразу после ролика за награду
  const INTER = { from: 11, every: 1, gap: 300000, after: 180000 };
  const cap = () => root.Capacitor && root.Capacitor.isNativePlatform && root.Capacitor.isNativePlatform() ? root.Capacitor : null, plug = n => { const c = cap(); return c && c.Plugins && c.Plugins[n] };
  let ready = false, n = 0, k = 0, lastI = 0, lastR = 0; const prices = {}, sums = {};
  async function init(ids) {
    const ads = plug('AdMob'), shop = plug('NativePurchases');
    if (ads && !ready) try { await ads.initialize({ initializeForTesting: AD.testing, maxAdContentRating: 'Teen' }); const c = await ads.requestConsentInfo(); if (c && c.isConsentFormAvailable && c.status === 'REQUIRED') await ads.showConsentForm(); ready = true } catch (_) {}
    if (shop) try { const r = await shop.getProducts({ productIdentifiers: ids, productType: 'inapp' }); for (const p of (r && r.products) || []) { const k = p.identifier || p.productIdentifier; prices[k] = p.priceString; sums[k] = +p.price || 0 } } catch (_) {}
  }
  async function rewarded() { const ads = plug('AdMob'); if (!ads) return null; try { await ads.prepareRewardVideoAd({ adId: AD.reward, isTesting: AD.testing }); const r = await ads.showRewardVideoAd(); lastR = Date.now(); return !!r } catch (_) { return false } }
  // каждая вторая реклама — своя игра студии (promo.js), и она же, если у Google рекламы не нашлось
  async function between(games, noads) {
    n++; const ads = plug('AdMob'), t = Date.now(); if (!ads || noads || games < INTER.from || n % INTER.every || t - lastI < INTER.gap || t - lastR < INTER.after) return;
    const own = root.PROMO && root.PROMO.next(t); if (own && ++k % 2 === 0) { lastI = t; await root.PROMO.show(own); lastI = Date.now(); return }
    try { await ads.prepareInterstitial({ adId: AD.inter, isTesting: AD.testing }); await ads.showInterstitial(); lastI = Date.now() } catch (_) { if (own) { k++; lastI = t; await root.PROMO.show(own); lastI = Date.now() } }
  }
  // номер оплаты — оплачено, false — нет; в браузере всегда «оплачено» (проба без денег). По номеру покупка не выдаётся дважды и не теряется при входе
  async function buy(id, once) { const shop = plug('NativePurchases'); if (!shop) return cap() ? false : 'w' + Date.now() + Math.floor(Math.random() * 1e4); try { const t = await shop.purchaseProduct({ productIdentifier: id, productType: 'inapp', isConsumable: !once }); return (t && t.transactionId) || false } catch (_) { return false } }
  async function restore() { const shop = plug('NativePurchases'); if (!shop) return []; try { await shop.restorePurchases(); const r = await shop.getPurchases({ productType: 'inapp' }); return ((r && r.purchases) || []).filter(x => ['PURCHASED', '1'].includes(String(x.purchaseState || ''))).map(x => x.productIdentifier || x.productId) } catch (_) { return [] } }
  root.Monet = { init, rewarded, between, buy, restore, native: () => !!cap(), plug, price: p => prices[p.id] || p.usd, sum: p => sums[p.id] || (cap() ? 0 : +p.usd.slice(1)), known: p => !cap() || !!prices[p.id] };
})(window);
