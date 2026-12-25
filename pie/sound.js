// Pie or Lie: звуки синтезируются на месте, без файлов
(function (root) {
  'use strict';
  let ac = null, on = true;
  function ctx() { if (!ac) { const A = root.AudioContext || root.webkitAudioContext; if (A) try { ac = new A() } catch (_) {} } if (ac && ac.state === 'suspended') ac.resume().catch(() => {}); return ac }
  function tone(f, t, d, type, v, f2) {
    const a = ac, o = a.createOscillator(), g = a.createGain(), s = a.currentTime + t;
    o.type = type || 'triangle'; o.frequency.setValueAtTime(f, s); if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d);
    g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(v || .16, s + .01); g.gain.exponentialRampToValueAtTime(.001, s + d); o.connect(g).connect(a.destination); o.start(s); o.stop(s + d + .02);
  }
  function noise(t, d, f, v, f2) {
    const a = ac, n = Math.floor(a.sampleRate * d), b = a.createBuffer(1, n, a.sampleRate), c = b.getChannelData(0); for (let i = 0; i < n; i++) c[i] = Math.random() * 2 - 1;
    const s = a.createBufferSource(), q = a.createBiquadFilter(), g = a.createGain(), at = a.currentTime + t; s.buffer = b; q.type = 'bandpass'; q.Q.value = .9; q.frequency.setValueAtTime(f, at); if (f2) q.frequency.exponentialRampToValueAtTime(f2, at + d);
    g.gain.setValueAtTime(v || .3, at); g.gain.exponentialRampToValueAtTime(.001, at + d); s.connect(q).connect(g).connect(a.destination); s.start(at);
  }
  const S = {
    tap: () => tone(520, 0, .06, 'square', .05), serve: () => noise(0, .16, 1400, .22, 500), deal: () => { for (let i = 0; i < 5; i++) noise(i * .06, .07, 2200, .14) },
    lie: () => { tone(300, 0, .16, 'sawtooth', .14, 620); tone(620, .14, .28, 'sawtooth', .14, 520) }, truth: () => { tone(520, 0, .12); tone(780, .11, .2) }, liar: () => { tone(330, 0, .16, 'square', .08); tone(220, .16, .34, 'square', .08, 140) },
    drum: () => { for (let i = 0; i < 9; i++) noise(i * .075, .06, 240 + i * 18, .34) }, click: () => { noise(0, .04, 900, .5); tone(140, 0, .09, 'square', .12) }, safe: () => { tone(660, 0, .09); tone(990, .08, .18) },
    fly: () => tone(300, 0, .34, 'sine', .14, 1300), splat: () => { noise(0, .34, 700, .9, 120); tone(150, 0, .24, 'sine', .4, 50) }, clean: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .07, .16)),
    win: () => [523, 523, 659, 784, 659, 1047].forEach((f, i) => tone(f, i * .12, .24, 'triangle', .2)), lose: () => [392, 349, 311, 262].forEach((f, i) => tone(f, i * .17, .26, 'triangle', .16)), coin: () => { tone(988, 0, .07, 'square', .06); tone(1319, .07, .22, 'square', .06) }
  };
  root.SND = { play(n) { if (!on || !ctx() || !S[n]) return; try { S[n]() } catch (_) {} }, set(v) { on = v }, wake: ctx, buzz(p) { if (on && root.navigator.vibrate) try { root.navigator.vibrate(p) } catch (_) {} } };
})(window);
