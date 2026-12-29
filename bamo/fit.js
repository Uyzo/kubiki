// Bamo: длинные слова других языков. Мелкие подписи ужимаются, пока не войдут; в письме справа налево числа со знаком остаются слева направо
(function (root) {
  'use strict';
  const d = root.document, SEL = '.side b,.nav b,.tb-c small,.tb-c em,.tb-c b,.pay,.seg button,.fre em,.nick,.fr b,.psx b,.sheet h2,.two .go,.two .soft,.lvs b,.got b', seen = new WeakMap(), NUM = /[+−×-]?\$?\d+(?:[\u00a0\u202f ]\d{3})*(?:[.,:]\d+)?%?(?:\s?[\/–]\s?\d+(?:[\u00a0\u202f ]\d{3})*)?/g;
  const over = e => { const p = e.parentNode; return e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline' || (p && p.nodeName === 'BUTTON' && e.offsetWidth > p.clientWidth - 3) };
  function fit(e) { const t = e.textContent + e.clientWidth; if (!e.offsetParent || seen.get(e) === t) return; e.style.fontSize = ''; let f = parseFloat(getComputedStyle(e).fontSize), n = 0; while (over(e) && f > 8 && n++ < 24) { f -= .5; e.style.fontSize = f + 'px' } seen.set(e, e.textContent + e.clientWidth) }
  const rtl = () => d.documentElement.dir === 'rtl';
  function iso(n) { if (n.nodeType === 3) { const s = n.nodeValue; if (/\d/.test(s) && !s.includes('\u2066') && !/^\s*\d+\s*$/.test(s) && !(n.parentNode && /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(n.parentNode.nodeName)) && !(n.parentNode && n.parentNode.closest('svg'))) { const q = s.replace(NUM, m => /^\d+$/.test(m) ? m : '\u2066' + m + '\u2069'); if (q !== s) n.nodeValue = q } } else if (n.nodeType === 1) for (const c of n.childNodes) iso(c) }
  function run(n) { if (n.nodeType !== 1) return; if (n.matches(SEL)) fit(n); for (const e of n.querySelectorAll(SEL)) fit(e) }
  new MutationObserver(l => { const r = rtl(); for (const m of l) { if (m.type === 'characterData') { if (r) iso(m.target); continue } for (const n of m.addedNodes) { if (r) iso(n); run(n.nodeType === 1 ? n : m.target) } } }).observe(d.documentElement, { childList: true, subtree: true, characterData: true });
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(() => run(d.body)); root.FIT = { iso, run };
})(window);
