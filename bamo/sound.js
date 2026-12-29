// Bamo: звуки синтезируются на месте, без файлов
(function (root) {
  'use strict';
  let ac = null, on = true, vib = true;
  function ctx() { if (!ac) { const A = root.AudioContext || root.webkitAudioContext; if (A) try { ac = new A() } catch (_) {} } if (ac && ac.state === 'suspended') ac.resume().catch(() => {}); return ac }
  function tone(f, t, d, type, v, f2) {
    const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + t;
    o.type = type || 'triangle'; o.frequency.setValueAtTime(f, s); if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d);
    g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v || .16, s + .008); g.gain.exponentialRampToValueAtTime(.001, s + d); o.connect(g).connect(ac.destination); o.start(s); o.stop(s + d + .02);
  }
  function noise(t, d, f, v, f2) {
    const n = Math.floor(ac.sampleRate * d), b = ac.createBuffer(1, n, ac.sampleRate), c = b.getChannelData(0); for (let i = 0; i < n; i++) c[i] = Math.random() * 2 - 1;
    const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(), at = ac.currentTime + t; s.buffer = b; q.type = 'bandpass'; q.Q.value = .8; q.frequency.setValueAtTime(f, at); if (f2) q.frequency.exponentialRampToValueAtTime(f2, at + d);
    g.gain.setValueAtTime(v || .3, at); g.gain.exponentialRampToValueAtTime(.001, at + d); s.connect(q).connect(g).connect(ac.destination); s.start(at);
  }
  const S = {
    tap: () => tone(620, 0, .05, 'sine', .1), pick: () => tone(760, 0, .06, 'sine', .1, 980), no: () => tone(190, 0, .13, 'square', .05, 140),
    deal: () => noise(0, .07, 2600, .16), draw: () => noise(0, .1, 1500, .2, 2600), drop: n => { noise(0, .09, 900, .5, 320); tone(180 + (n || 0) * 70, 0, .1, 'triangle', .22, 90) },
    ice: () => [1760, 2217, 2637, 3520].forEach((f, i) => tone(f, i * .05, .3, 'sine', .07)), turn: () => tone(330, 0, .28, 'triangle', .15, 880), plus: () => { tone(260, 0, .12, 'sawtooth', .08); tone(196, .1, .2, 'sawtooth', .08) },
    heat: x => { noise(0, .7, 300, .5, 1800); const b = 196 * Math.pow(1.122, Math.log2(x || 2) * 2); [1, 1.25, 1.5, 2].forEach((k, i) => tone(b * k, .05 + i * .07, .32, 'sawtooth', .07)) },
    last: () => { tone(880, 0, .1, 'square', .08); tone(1175, .1, .22, 'square', .08) }, caught: () => { tone(420, 0, .14, 'square', .09); tone(280, .14, .26, 'square', .09, 170) },
    mine: () => { tone(660, 0, .08, 'sine', .12); tone(880, .08, .14, 'sine', .12) }, coin: () => { tone(988, 0, .07, 'square', .05); tone(1319, .07, .2, 'square', .05) }, tick: () => tone(1500, 0, .03, 'square', .03),
    win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * .1, .26, 'triangle', .2)), end2: () => [523, 659, 784].forEach((f, i) => tone(f, i * .1, .24, 'triangle', .18)), fling: () => noise(0, .28, 500, .22, 2400), splat: () => { noise(0, .16, 700, .6, 180); tone(150, 0, .16, 'triangle', .25, 60) }, splash: () => { noise(0, .4, 2600, .35, 600); noise(.08, .3, 1200, .25, 3000) }, love: () => [784, 988, 1319].forEach((f, i) => tone(f, i * .06, .2, 'sine', .12)), react: () => { tone(520, 0, .08, 'sine', .14, 900); tone(900, .07, .1, 'sine', .1) }, bell: () => [1047, 1047, 784].forEach((f, i) => tone(f, i * .16, .3, 'triangle', .2)), hurry: () => tone(988, 0, .06, 'square', .05), lose: () => [392, 349, 311, 233].forEach((f, i) => tone(f, i * .17, .3, 'triangle', .15))
  };
  // ---- музыка: своя, собирается на ходу из баса, аккордов и ударных. Две мелодии: спокойная в меню, бодрая в партии
  const MUS = {
    menu: { bpm: 92, ch: [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]], lead: [76, 0, 72, 0, 69, 0, 72, 74, 72, 0, 69, 0, 65, 0, 69, 0, 67, 0, 72, 0, 76, 0, 74, 72, 74, 0, 71, 0, 67, 0, 71, 0], kick: [0, 8], hat: [4, 12], vol: .5 },
    match: { bpm: 112, ch: [[50, 53, 57], [46, 50, 53], [53, 57, 60], [48, 52, 55]], lead: [74, 0, 0, 77, 0, 0, 74, 0, 72, 0, 0, 70, 0, 0, 69, 0, 72, 0, 0, 77, 0, 0, 76, 0, 72, 0, 74, 0, 72, 0, 67, 0], kick: [0, 6, 8, 14], hat: [2, 4, 6, 10, 12, 14], vol: .55 }
  };
  let mus = true, mood = '', bus = null, step = 0, at = 0, clock = 0; const hz = n => 440 * Math.pow(2, (n - 69) / 12);
  function osc(f, t, d, type, v, cut) { const o = ac.createOscillator(), g = ac.createGain(), q = ac.createBiquadFilter(); o.type = type; o.frequency.value = f; q.type = 'lowpass'; q.frequency.value = cut || 1800; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .015); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(q).connect(g).connect(bus); o.start(t); o.stop(t + d + .03) }
  let grain = null; function hiss(t, d, f, v) { if (!grain) { grain = ac.createBuffer(1, ac.sampleRate * .2, ac.sampleRate); const c = grain.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1 } const s = ac.createBufferSource(), q = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = grain; q.type = 'highpass'; q.frequency.value = f; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(q).connect(g).connect(bus); s.start(t); s.stop(t + d) }
  function beat(m, n, t, len) { // одна шестнадцатая доля; такт — 16, круг — 4 аккорда дважды: второй раз с мелодией
    const bar = n >> 4 & 3, k = n & 15, c = m.ch[bar], sing = n >> 6 & 1;
    if (m.kick.includes(k)) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .12); g.gain.setValueAtTime(.34, t); g.gain.exponentialRampToValueAtTime(.001, t + .16); o.connect(g).connect(bus); o.start(t); o.stop(t + .18) }
    if (k === 4 || k === 12) hiss(t, .11, 1800, m === MUS.match ? .13 : .06); if (m.hat.includes(k)) hiss(t, .035, 7000, .07);
    if ([0, 3, 6, 10, 12].includes(k)) osc(hz(c[0] - 12 + (k === 10 ? 7 : k === 12 ? 12 : 0)), t, len * 2.2, 'triangle', .2, 700);
    if ([2, 6, 10, 14].includes(k)) for (const x of c) osc(hz(x + 12), t, len * 1.6, 'sawtooth', .028, 1500);
    const l = m.lead[(n & 63) >> 1]; if (sing && !(n & 1) && l) osc(hz(l), t, len * 3.4, 'square', .042, 2300);
  }
  function pump() { const m = MUS[mood]; if (!m || !ac || ac.state !== 'running') return; const len = 60 / m.bpm / 4; if (at < ac.currentTime) at = ac.currentTime + .06; while (at < ac.currentTime + .35) { try { beat(m, step, at, len) } catch (_) {} at += len; step++ } }
  function song(k) { // k: menu, match или пусто — тишина
    if (k === mood && (clock || !k)) return; mood = k || ''; step = 0; at = 0; clearInterval(clock); clock = 0; if (bus) { const b = bus; try { b.gain.setTargetAtTime(0, ac.currentTime, .12) } catch (_) {} setTimeout(() => b.disconnect(), 700); bus = null }
    if (!mood || !mus || !ac || (root.document && root.document.hidden)) { if (mood) { hold = mood; mood = '' } return } bus = ac.createGain(); bus.gain.value = MUS[mood].vol; bus.connect(ac.destination); clock = setInterval(pump, 90); pump();
  }
  let hold = 'menu', quiet = 0; const music = k => { if (k) hold = k; song(quiet ? '' : hold) };
  if (root.document) { root.document.addEventListener('visibilitychange', () => { if (root.document.hidden) song(''); else music() }); const first = () => { if (ctx()) music() }; root.document.addEventListener('pointerdown', first); root.document.addEventListener('keydown', first) }
  root.SND = { play(n, a) { if (!on || !S[n] || !ctx()) return; try { S[n](a) } catch (_) {} }, set(v) { on = v }, vibro(v) { vib = v }, tune(v) { mus = v; if (!v) song(''); else music() }, music, hush(v) { quiet = v; music() }, get tuneNow() { return clock ? mood : '' }, wake: ctx, buzz(p) { if (vib && root.navigator.vibrate) try { root.navigator.vibrate(p) } catch (_) {} } };
})(window);
