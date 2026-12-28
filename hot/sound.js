// Hot Four: звуки синтезируются на месте, без файлов
(function (root) {
  'use strict';
  let ac = null, on = true;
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
    win: () => [523, 659, 784, 1047, 784, 1047, 1319].forEach((f, i) => tone(f, i * .1, .26, 'triangle', .2)), lose: () => [392, 349, 311, 233].forEach((f, i) => tone(f, i * .17, .3, 'triangle', .15))
  };
  root.SND = { play(n, a) { if (!on || !S[n] || !ctx()) return; try { S[n](a) } catch (_) {} }, set(v) { on = v }, wake: ctx, buzz(p) { if (on && root.navigator.vibrate) try { root.navigator.vibrate(p) } catch (_) {} } };
})(window);
