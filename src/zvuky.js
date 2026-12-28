// created by Samuel 26.12.2026
// edited by Samuel 26.12.2026
// ===== Zvuky skladané po vzorkách: kameň, sklo, kov, drevo, voda, hlas. make(názov, vzorkovanie, variant) -> [ľavý, pravý] =====
const TAU = Math.PI * 2;

// plátno zvuku: vrstvy sa pripočítavajú do dvoch kanálov, na konci sa vyrovná špička
function mk(sr, dur, seed) {
  let s = (seed * 2654435761) >>> 0 || 1; const rnd = () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  const n = Math.ceil(sr * dur), L = new Float32Array(n), R = new Float32Array(n);
  const R_ = (a, b) => a + rnd() * (b - a), q = [], later = (f) => (...a) => { q.push(() => f(...a)); }; // vrstvy sa len zapíšu do radu, počíta sa po kúskoch
  const gains = (pan = 0) => [Math.cos((pan + 1) * Math.PI / 4) * 1.414, Math.sin((pan + 1) * Math.PI / 4) * 1.414];
  // obálka: nábeh a (s), potom exponenciálny pád s časovou konštantou tau
  const env = (t, d, a, tau) => (t < a ? t / a : Math.exp(-(t - a) / tau)) * Math.min(1, (d - t) / .012);

  // tlmená sínusovka (jeden vlastný tón kameňa, kovu, skla); f2 = kam sa za čas glide zošmykne
  function tone(t0, f, amp, tau, o = {}) {
    const d = o.d || Math.min(dur - t0, tau * 6), a = o.a || .002, i0 = t0 * sr | 0, m = Math.min(n - i0, d * sr | 0), [gl, gr] = gains(o.pan); let ph = o.ph == null ? 0 : o.ph; const f2 = o.f2 || f, gk = o.glide || d, vib = o.vib || 0, vf = o.vf || 5;
    for (let i = 0; i < m; i++) {
      const t = i / sr, fr = (f2 === f ? f : f2 + (f - f2) * Math.exp(-t / (gk * .33))) * (vib ? 1 + vib * Math.sin(TAU * vf * t) : 1); ph += fr / sr;
      let v; const x = ph % 1; if (o.saw) v = 2 * x - 1; else v = Math.sin(TAU * ph);
      v *= amp * env(t, d, a, tau); L[i0 + i] += v * gl; R[i0 + i] += v * gr;
    }
  }

  // filtrovaný šum; f -> f2 posúva filter, mod(t) mení hlasitosť
  function noise(t0, d, amp, o = {}) {
    const i0 = Math.max(0, t0 * sr | 0), m = Math.min(n - i0, d * sr | 0), a = o.a || .002, tau = o.tau || d * .35, ty = o.ty || 'bp', q = o.q || .8, f = o.f || 1000, f2 = o.f2 || f, st = o.stereo ? 2 : 1, [gl, gr] = gains(o.pan);
    for (let ch = 0; ch < st; ch++) {
      let b0, b1, b2, a1, a2, x1 = 0, x2 = 0, y1 = 0, y2 = 0;
      for (let i = 0; i < m; i++) {
        const t = i / sr;
        if (!(i & 63)) { const fc = Math.min(sr * .45, f * Math.pow(f2 / f, t / d)), w = TAU * fc / sr, al = Math.sin(w) / (2 * q), c = Math.cos(w), a0 = 1 + al; if (ty === 'lp') { b0 = (1 - c) / 2 / a0; b1 = (1 - c) / a0; b2 = b0; } else if (ty === 'hp') { b0 = (1 + c) / 2 / a0; b1 = -(1 + c) / a0; b2 = b0; } else { b0 = al / a0; b1 = 0; b2 = -al / a0; } a1 = -2 * c / a0; a2 = (1 - al) / a0; }
        const x = rnd() * 2 - 1, y = b0 * x + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y;
        let v = y * amp * env(t, d, a, tau); if (o.mod) v *= o.mod(t);
        if (st === 2) (ch ? R : L)[i0 + i] += v; else { L[i0 + i] += v * gl; R[i0 + i] += v * gr; }
      }
    }
  }

  const T_ = later(tone), N_ = later(noise);

  // úder predmetu: sada vlastných tónov v pomeroch daných materiálom
  function ring(t0, f, ratios, amp, tau, o = {}) { ratios.forEach((r, i) => T_(t0, f * r * R_(.99, 1.01), amp / (1 + i * (o.fall == null ? .45 : o.fall)), tau / (1 + i * (o.damp == null ? .35 : o.damp)), { pan: o.pan, ph: rnd(), a: o.a })); }
  // drobné úlomky: náhodné krátke ťuky, hustota časom klesá
  function grains(t0, t1, count, o) { for (let i = 0; i < count; i++) { const u = Math.pow(rnd(), o.pow || 1.6), t = t0 + u * (t1 - t0), k = 1 - u * (o.fade == null ? .75 : o.fade), f = o.f0 * Math.pow(o.f1 / o.f0, rnd()), pan = R_(-.7, .7); if (rnd() < (o.pitched || 0)) T_(t, f, o.amp * k * R_(.3, 1), o.tau * R_(.6, 1.6), { pan, ph: rnd(), a: .001 }); else N_(t, o.len || .05, o.amp * k * R_(.4, 1.3) * (o.nk || 2), { f, q: o.q || 3, tau: o.tau * .7, pan, a: .001 }); } }
  // nasýtenie: pridá vyššie harmonické, takže hlboký úder počuť aj na malých reproduktoroch
  function drive(k) { const g = 1 / Math.tanh(k); for (const c of [L, R]) for (let i = 0; i < n; i++) c[i] = Math.tanh(c[i] * k) * g; }
  // dozvuk siene: štyri tlmené spätné väzby
  // každá spätná väzba je samostatný krok, aby dlhý zvuk pri skladaní na pozadí nezdržal snímku
  function hall(mix, len = .7, damp = .45, from = 0) {
    [0, 1].forEach((ch) => { let dry, wet; q.push(() => { dry = (ch ? R : L).slice(); wet = new Float32Array(n); });
      for (const ms of ch ? [31.7, 43.3, 58.1, 71.9] : [29.3, 41.1, 55.7, 67.3]) q.push(() => { const D = ms * sr / 1000 | 0, buf = new Float32Array(D), fb = Math.pow(.001, ms / 1000 / (len * 2)); let p = 0, lp = 0; for (let i = from * sr | 0; i < n; i++) { const y = buf[p]; lp += (y - lp) * (1 - damp); buf[p] = dry[i] + lp * fb; p = (p + 1) % D; wet[i] += y; } });
      q.push(() => { const c = ch ? R : L; for (let i = 0; i < n; i++) c[i] += wet[i] * mix * .28; });
    });
  }
  function done(peak = 1) {
    // odstráni jednosmernú zložku a infrazvuk pod 22 Hz, ktorý len berie hlasitosť
    const k = 1 - TAU * 22 / sr; let mx = 0; for (const c of [L, R]) { let px = 0, py = 0; for (let i = 0; i < n; i++) { const x = c[i], y = x - px + k * py; px = x; py = y; c[i] = y; const a = Math.abs(y); if (a > mx) mx = a; } }
    const g = peak / (mx || 1), fo = Math.min(n, sr * .06 | 0); for (const c of [L, R]) { for (let i = 0; i < n; i++) c[i] *= g; for (let i = 0; i < fo; i++) c[n - 1 - i] *= i / fo; } return [L, R];
  }
  return { L, R, q, rnd, R_, tone: T_, noise: N_, ring, grains, drive: later(drive), hall, done };
}

const STONE = [1, 1.48, 2.21, 3.27, 4.9], CLAY = [1, 1.73, 2.6, 3.9], METAL = [1, 2.27, 3.6, 5.4, 8.1], BELL = [.5, 1, 1.19, 1.5, 2, 2.74, 3.76], COIN = [1, 1.47, 2.09, 2.86], GLASS = [1, 1.63, 2.35], WOOD = [1, 2.4, 4.6];

// hlas netvora: zúbkovaný tón hlasiviek s chvením, prefiltrovaný tromi dutinami
function voice(sr, K, t0, d, f0, f1, amp, o = {}) {
  const m = d * sr | 0, src = new Float32Array(m); let ph = 0, j = 1, jt = 1;
  for (let i = 0; i < m; i++) { const u = i / m; if (!(i % 240)) jt = 1 + (K.rnd() - .5) * (o.rough || .22); j += (jt - j) * .02; ph += f0 * Math.pow(f1 / f0, u) * j / sr; const x = ph % 1; src[i] = (x < .6 ? x / .6 : (1 - x) / .4) * 2 - 1 + (K.rnd() - .5) * (o.breath || .5); }
  return (F) => K.q.push(() => {
    const L = K.L, R = K.R, i0 = t0 * sr | 0;
    F.forEach(([fa, fb, q, g], k) => {
      let x1 = 0, x2 = 0, y1 = 0, y2 = 0, b0, a1, a2;
      for (let i = 0; i < m && i0 + i < L.length; i++) {
        const u = i / m; if (!(i & 63)) { const w = TAU * (fa + (fb - fa) * u) / sr, al = Math.sin(w) / (2 * q), a0 = 1 + al; b0 = al / a0; a1 = -2 * Math.cos(w) / a0; a2 = (1 - al) / a0; }
        const x = src[i], y = b0 * (x - x2) - a1 * y1 - a2 * y2; x2 = x1; x1 = x; y2 = y1; y1 = y;
        const e = Math.min(1, i / (sr * (o.a || .08))) * Math.min(1, (1 - u) * 2.2), v = y * g * e * amp * (1 + (o.growl || 0) * Math.sin(TAU * 27 * i / sr));
        L[i0 + i] += v * (1 - k * .08); R[i0 + i] += v * (.84 + k * .08);
      }
    });
  });
}

// ťažká kamenná brána: skĺzavanie po krokoch (zadrháva a povoľuje), dunenie a na konci dosadnutie
function grind(K, t0, d) {
  let next = 0, lv = 0, tg = .5; const jerk = (t) => { if (t > next) { next = t + K.R_(.045, .13); tg = K.R_(.25, 1); } lv += (tg - lv) * .004; return lv * Math.min(1, t / .35) * Math.min(1, (d - t) / .25); };
  K.noise(t0, d, 1.5, { ty: 'lp', f: 300, f2: 210, q: 1.1, tau: 99, mod: jerk, stereo: 1 }); K.noise(t0, d, 1.3, { f: 620, f2: 470, q: 2.2, tau: 99, mod: jerk }); K.noise(t0, d, .5, { f: 1500, f2: 1100, q: 3, tau: 99, mod: jerk, pan: .3 });
  K.tone(t0, 41, .5, 99, { d, a: .5, vib: .03, vf: 7 }); K.tone(t0, 57, .25, 99, { d, a: .5, vib: .04, vf: 11 });
  K.grains(t0, t0 + d, 90, { f0: 160, f1: 1900, amp: .2, tau: .03, pow: 1, fade: .2 });
  for (let k = 0; k < 7; k++) { const t = t0 + .2 + k * (d - .4) / 7 + K.R_(-.08, .08); K.ring(t, K.R_(88, 130), STONE, .28, .1, { pan: K.R_(-.5, .5) }); K.noise(t, .09, .7, { f: 450, q: 1.2 }); }
}
function slam(K, t, amp = 1) { K.tone(t, 96, amp, .32, { f2: 34, glide: .25 }); K.ring(t, 78, STONE, amp * .5, .4); K.noise(t, .5, amp * 1.6, { ty: 'lp', f: 700, f2: 90, tau: .14, stereo: 1 }); K.noise(t, .05, amp * .8, { ty: 'hp', f: 1800, tau: .012 }); K.grains(t + .08, t + .9, 26, { f0: 200, f1: 2600, amp: amp * .12, tau: .025 }); }

// pečať času: prasknutie, hlboký úder, kameň a krištáľ sa rozletia, sutina, dlhý hlboký dozvuk; w rastie s poradím
function seal(K, n) {
  const w = [.78, .9, 1.06][n - 1], T = .17;
  for (const [t, a] of [[0, .5], [.075, .7], [.13, .45]]) { K.noise(t, .045, a * 1.3, { ty: 'hp', f: 1500, tau: .009 }); K.noise(t, .09, a * 1.6, { f: K.R_(900, 1500), q: 4, tau: .022 }); K.tone(t, K.R_(260, 340), a * .35, .03, { f2: 120 }); }
  // úder
  K.tone(T, 78 - n * 5, 1.5 * w, .42 + n * .16, { f2: 31 - n * 2, glide: .5, a: .004 }); K.tone(T, 122, .55 * w, .2, { f2: 52, glide: .2 }); K.noise(T, .5, 2.6 * w, { ty: 'lp', f: 1500, f2: 110, q: .9, tau: .13, stereo: 1 }); K.noise(T, .06, 2.4, { f: 2600, q: .6, tau: .018 }); K.noise(T, .6, 2.6, { f: 760, f2: 300, q: .9, tau: .15, stereo: 1 });
  for (let i = 0; i < 2 + n; i++) K.ring(T + i * K.R_(.012, .06), K.R_(72, 118), STONE, .46 * w, .38 + n * .08, { pan: K.R_(-.5, .5), damp: .5 });
  // telo v 120–500 Hz: vyššie harmonické úderu a dunenie, aby tiaž niesli aj malé reproduktory; hlbiny ostávajú
  for (const [f, a, d] of [[156, 1, .36], [233, .7, .28], [311, .5, .22], [419, .34, .16]]) K.tone(T, f - n * 7, a * w, d + n * .08, { f2: (f - n * 7) * .62, glide: .35, a: .004, ph: K.rnd() });
  K.noise(T, 1.1 + n * .35, 4.6 * w, { f: 300, f2: 170, q: 1.3, a: .01, tau: .3 + n * .08, stereo: 1 }); K.noise(T + .1, 2 + n * .6, 2.4 * w, { f: 200, f2: 135, q: 1.6, a: .15, tau: .6 + n * .18, mod: (t) => .7 + .3 * Math.sin(t * 7.3) * Math.sin(t * 2.9), stereo: 1 });
  // krištáľ
  K.noise(T, .5, .9, { ty: 'hp', f: 3200, tau: .09, stereo: 1 }); for (let i = 0; i < 26 + n * 8; i++) K.tone(T + Math.pow(K.rnd(), 2) * .55, K.R_(1100, 6800), K.R_(.04, .13), K.R_(.02, .16), { pan: K.R_(-.8, .8), ph: K.rnd() });
  // padajúce kusy a sutina
  for (let i = 0; i < 3 + n * 2; i++) { const t = T + .28 + Math.pow(K.rnd(), 1.3) * (.9 + n * .3), a = K.R_(.3, .65) * w; K.ring(t, K.R_(150, 420), STONE, a * .9, .1, { pan: K.R_(-.7, .7) }); K.tone(t, K.R_(75, 110), a * .7, .08, { f2: 45 }); K.noise(t, .07, a * 3, { f: K.R_(500, 1400), q: 1.4, tau: .028, pan: K.R_(-.6, .6) }); }
  K.grains(T + .15, T + 1.3 + n * .4, 70 + n * 34, { f0: 300, f1: 3800, amp: .27 * w, tau: .024, pitched: .25 });
  // dlhý hlboký dozvuk
  const tail = 2.6 + n * .75; K.noise(T + .05, tail, 2.1 * w, { ty: 'lp', f: 150, f2: 55, q: .8, a: .09, tau: tail * .28, mod: (t) => .72 + .28 * Math.sin(t * 5.3) * Math.sin(t * 2.1), stereo: 1 });
  K.tone(T, 36.7, .55 * w, tail * .3, { d: tail, a: .12 }); K.tone(T, 49.3, .3 * w, tail * .26, { d: tail, a: .12 }); K.tone(T, 73.6, .2 * w, tail * .2, { d: tail, a: .2, vib: .01, vf: 3 });
}

const S = {
  // ---- boj ----
  hit: [.32, (K) => { K.tone(0, K.R_(150, 185), .8, .045, { f2: 62, glide: .07 }); K.noise(0, .1, 2.2, { ty: 'lp', f: K.R_(1500, 2100), f2: 300, tau: .022, a: .001 }); K.noise(0, .06, 4.2, { f: K.R_(1600, 2500), q: .9, tau: .012, a: .0005 }); K.noise(.004, .14, 3, { f: K.R_(480, 700), q: 2, tau: .032 }); K.ring(.002, K.R_(230, 290), WOOD, .4, .032); K.tone(0, K.R_(300, 350), .55, .035, { f2: 165, glide: .06 }); K.noise(0, .11, 3, { f: 290, f2: 190, q: 1.2, tau: .03, a: .001 }); }, 4],
  swing: [.28, (K) => { K.noise(0, .26, 2.2, { f: K.R_(380, 520), f2: K.R_(1500, 2100), q: 1.7, a: .11, tau: .05 }); K.noise(.02, .22, .8, { ty: 'lp', f: 500, a: .1, tau: .045 }); }, 3],
  cphys: [.4, (K) => { K.noise(0, .36, 2.4, { f: 260, f2: 1200, q: 1.5, a: .15, tau: .07, stereo: 1 }); K.tone(.06, 110, .35, .08, { f2: 70, a: .05 }); }, 2],
  bow: [.42, (K) => { const f = K.R_(108, 168), w = K.R_(.7, 1.2), c = K.R_(1500, 2600); K.ring(0, f, [1, 2.01, 3.03, 4.1], .42 * w, K.R_(.055, .1), { fall: .6 }); K.noise(0, .018, .7, { f: c, q: 1.1, tau: .004, a: .0008 }); K.noise(K.R_(.008, .022), K.R_(.14, .24), K.R_(.6, 1), { f: c, f2: c * .38, q: 1.7, a: K.R_(.025, .045), tau: .05 }); K.tone(0, K.R_(76, 98), .45, .035, { f2: 55 }); }, 8],
  meteor: [1.1, (K) => { const f = K.R_(62, 84); K.tone(0, f, .9, .2, { f2: 34, glide: .22, a: .004 }); K.noise(0, .6, 1.7, { ty: 'lp', f: K.R_(480, 760), f2: 70, q: .7, tau: .14, a: .004, stereo: 1 }); K.noise(.01, .4, .7, { f: 260, f2: 130, q: 1, tau: .1, a: .006, stereo: 1 }); K.grains(.08, .7, 16, { f0: 160, f1: 1100, amp: .05, tau: .02 }); }, 3],
  cfire: [.8, (K) => { K.noise(0, .75, 2.6, { ty: 'lp', f: 350, f2: 1700, q: 1, a: .14, tau: .18, stereo: 1, mod: (t) => .7 + .3 * Math.sin(t * 61) * Math.sin(t * 17) }); K.noise(0, .5, .7, { f: 500, f2: 2600, q: 1.2, a: .12, tau: .1 }); K.grains(.05, .6, 26, { f0: 1600, f1: 5200, amp: .16, tau: .008, len: .015, pow: 1 }); K.tone(0, 72, .55, .2, { f2: 46, a: .05 }); }, 3],
  ccold: [.8, (K) => { K.noise(0, .55, 1.1, { f: 3200, f2: 1800, q: .8, a: .06, tau: .14, stereo: 1 }); for (let i = 0; i < 16; i++) K.ring(Math.pow(K.rnd(), 1.5) * .3, K.R_(900, 2700), GLASS, K.R_(.05, .14), K.R_(.04, .16), { pan: K.R_(-.7, .7) }); K.grains(0, .35, 24, { f0: 1800, f1: 5000, amp: .16, tau: .007, len: .012 }); K.tone(0, 120, .4, .09, { f2: 62, a: .01 }); }, 3],
  clight: [.55, (K) => { let v = 0, nx = 0; const crk = (t) => { if (t > nx) { nx = t + K.R_(.004, .022); v = K.rnd() < .7 ? K.R_(.3, 1) : .05; } return v; }; K.noise(0, .42, 2.6, { f: 2300, q: .7, a: .002, tau: .13, mod: crk, stereo: 1 }); K.noise(0, .38, 1.6, { f: 700, f2: 320, q: 3, tau: .1, mod: (t) => .5 + .5 * Math.sign(Math.sin(TAU * 96 * t)) }); K.noise(0, .03, 1.3, { f: 2800, tau: .006, a: .0004 }); K.tone(0, 130, .5, .06, { f2: 50 }); }, 3],
  cpois: [.7, (K) => { for (let i = 0; i < 17; i++) { const t = Math.pow(K.rnd(), 1.2) * .4, f = K.R_(160, 620); K.tone(t, f, K.R_(.15, .45), K.R_(.015, .04), { f2: f * K.R_(1.5, 2.3), glide: .07, pan: K.R_(-.6, .6), a: .006 }); } K.noise(0, .55, 1.5, { f: 900, f2: 280, q: 2.5, a: .05, tau: .14, stereo: 1, mod: (t) => .5 + .5 * Math.abs(Math.sin(t * 47)) }); }, 3],
  boom: [1.5, (K) => { K.tone(0, K.R_(96, 115), 1.2, .24, { f2: 32, glide: .3 }); K.noise(0, .8, 3, { ty: 'lp', f: 1400, f2: 80, q: .9, tau: .17, stereo: 1 }); K.noise(0, .05, 1, { f: 2200, q: .7, tau: .012, a: .0005 }); K.ring(.004, K.R_(70, 95), STONE, .3, .18); K.tone(0, K.R_(180, 210), .65, .14, { f2: 115, glide: .2 }); K.tone(0, K.R_(285, 330), .35, .09, { f2: 180, glide: .15 }); K.noise(0, .7, 2.6, { f: 330, f2: 150, q: 1.1, tau: .16, a: .003, stereo: 1 }); K.grains(.09, 1.1, 34, { f0: 200, f1: 2400, amp: .11, tau: .022 }); K.noise(.05, 1.4, .9, { ty: 'lp', f: 130, f2: 60, a: .08, tau: .35, stereo: 1 }); K.drive(1.5); }, 3],
  hurt: [.4, (K, sr) => { K.tone(0, K.R_(120, 145), .8, .05, { f2: 58, glide: .08 }); K.noise(0, .14, 2.4, { ty: 'lp', f: 900, f2: 200, tau: .035, a: .001 }); K.noise(0, .08, 2.6, { f: 1300, f2: 700, q: 1, tau: .02, a: .001 }); voice(sr, K, .015, K.R_(.19, .25), K.R_(155, 180), K.R_(95, 115), 3, { a: .012, rough: .1, breath: .7 })([[620, 450, 5, 1], [1150, 900, 7, .55]]); }, 3],
  death: [3.2, (K, sr) => { K.tone(0, 130, 1, .1, { f2: 46, glide: .15 }); K.noise(0, .3, 2.2, { ty: 'lp', f: 800, f2: 120, tau: .07 }); voice(sr, K, .02, 1.1, 150, 62, 1, { a: .03, rough: .15, breath: .8 })([[560, 330, 6, 1], [1000, 720, 8, .5]]); slam(K, .62, .75); K.tone(.6, 55, .5, .8, { f2: 36, glide: 2, d: 2.5, a: .05 }); K.tone(.6, 82.4, .2, .7, { f2: 55, glide: 2, d: 2.4, a: .1 }); for (const t of [1.25, 1.55, 2.25, 2.6]) K.tone(t, 62, .45, .09, { f2: 38, a: .012 }); K.hall(.35, 1.1, .6); }, 1],
  roll: [.45, (K) => { K.noise(0, .3, 1.4, { f: 700, f2: 1500, q: .8, a: .07, tau: .07, stereo: 1, mod: (t) => .6 + .4 * Math.sin(t * 90) * Math.sin(t * 37) }); K.grains(.05, .34, 22, { f0: 600, f1: 3200, amp: .12, tau: .01, len: .02, pow: 1 }); K.tone(.16, 105, .6, .045, { f2: 62 }); K.noise(.16, .1, 1.3, { ty: 'lp', f: 600, tau: .028 }); }, 3],
  // ---- korisť a predmety ----
  gold: [.55, (K) => { let t = 0; for (let i = 0; i < 4; i++) { K.ring(t, K.R_(2100, 3200), COIN, .4 * (1 - i * .14), K.R_(.035, .09), { pan: K.R_(-.4, .4), damp: .2 }); K.noise(t, .012, .7, { ty: 'hp', f: 5000, tau: .002, a: .0003 }); t += K.R_(.028, .07); } }, 4],
  pick: [.4, (K) => { K.noise(0, .14, 1.3, { f: 900, f2: 2300, q: .9, a: .04, tau: .035 }); K.tone(.055, 175, .7, .03, { f2: 100 }); K.noise(.055, .06, 1.6, { ty: 'lp', f: 900, tau: .015 }); K.ring(.07, 880, [1, 1.5, 2.02], .14, .1); }, 2],
  equip: [.6, (K) => { for (const [t, f, a] of [[0, 920, .4], [.075, 1340, .3], [.1, 760, .22]]) { K.ring(t, f * K.R_(.95, 1.05), METAL, a, .09, { fall: .3 }); K.noise(t, .018, 1.2, { f: 3800, q: 1.4, tau: .004, a: .0004 }); } K.noise(.02, .22, .9, { f: 520, f2: 380, q: 2, a: .05, tau: .06, mod: (t) => .5 + .5 * Math.sin(t * 260) }); K.tone(.09, 120, .5, .045, { f2: 75 }); }, 2],
  orb: [.9, (K) => { for (const [f, a] of [[330, .35], [495, .25], [660, .2], [990, .08]]) K.tone(0, f, a, .2, { a: .13, vib: .006, vf: 6, pan: K.R_(-.4, .4) }); K.noise(0, .6, .5, { f: 1200, f2: 4200, q: 1.4, a: .2, tau: .12, stereo: 1 }); K.hall(.4, .6); }, 2],
  flask: [1, (K) => { K.tone(0, 320, .6, .018, { f2: 700, glide: .04 }); K.noise(0, .03, 1.2, { f: 1400, q: 2, tau: .006 }); for (let i = 0; i < 3; i++) { const t = .11 + i * .16 + K.R_(-.012, .012), f = 190 + i * 45; K.tone(t, f, .8, .045, { f2: f * 2.3, glide: .12, a: .015 }); K.noise(t, .12, .9, { f: f * 3.2, f2: f * 5, q: 5, a: .02, tau: .035 }); K.tone(t + .05, 90, .35, .03, {}); } K.noise(.55, .35, .25, { ty: 'hp', f: 3000, a: .05, tau: .08 }); }, 2],
  legend: [3.4, (K) => { K.tone(0, 65.4, .8, .6, { f2: 49, glide: 1.2, a: .006 }); K.noise(0, .4, 1.2, { ty: 'lp', f: 500, f2: 80, tau: .09 }); K.ring(0, 130.8, BELL, .4, 1, { fall: .2, damp: .25 }); [523.3, 784, 1046.5, 1318.5, 1568].forEach((f, i) => K.ring(.14 + i * .085, f, [1, 2.01, 2.76], .2, .55 - i * .05, { pan: (i % 2 ? 1 : -1) * .5 })); K.noise(.1, 1.8, .2, { ty: 'hp', f: 6000, a: .5, tau: .45, stereo: 1, mod: (t) => .5 + .5 * Math.sin(t * 40) * Math.sin(t * 13) }); K.hall(.55, 1.5, .3); }, 1],
  chest: [1.6, (K) => { for (const t of [0, .06]) { K.ring(t, t ? 1150 : 830, METAL, .25, .045); K.noise(t, .02, 1.3, { f: 2800, q: 1.2, tau: .004, a: .0004 }); } let nx = 0, v = 0; const creak = (t) => { if (t > nx) { nx = t + .011 + t * .02 + K.R_(0, .006); v = 1; } v *= .986; return v; }; K.noise(.12, .55, 7, { f: 420, f2: 780, q: 7, a: .05, tau: .4, mod: creak }); K.noise(.12, .55, 3, { f: 1150, f2: 1700, q: 6, a: .05, tau: .35, mod: creak }); K.ring(.68, 118, WOOD, .7, .09); K.noise(.68, .12, 1.8, { ty: 'lp', f: 700, tau: .03 }); [1568, 2093, 2637, 3136].forEach((f, i) => K.ring(.74 + i * .055, f * K.R_(.99, 1.01), COIN, .09, .18, { pan: K.R_(-.6, .6) })); K.hall(.22, .7, .4, .6); }, 1],
  urn: [1, (K) => { K.noise(0, .05, 2, { ty: 'hp', f: 1200, tau: .01, a: .0004 }); K.tone(0, K.R_(190, 240), .6, .04, { f2: 110 }); K.noise(0, .16, 2.2, { f: 1100, f2: 600, q: .9, tau: .04 }); for (let i = 0; i < 4; i++) K.ring(K.R_(0, .03), K.R_(520, 1100), CLAY, .28, .05, { pan: K.R_(-.4, .4) }); for (let i = 0; i < 8; i++) { const t = K.R_(.09, .5); K.ring(t, K.R_(900, 2400), CLAY, K.R_(.08, .2), .028, { pan: K.R_(-.7, .7) }); K.noise(t, .025, .8, { f: K.R_(1500, 3500), q: 2, tau: .006 }); } K.grains(.04, .75, 36, { f0: 700, f1: 4500, amp: .11, tau: .011, len: .025 }); }, 3],
  smith: [1.4, (K) => { K.tone(0, 160, .7, .04, { f2: 80 }); K.noise(0, .03, 2, { f: 3000, q: .8, tau: .006, a: .0004 }); K.ring(0, 523, [1, 2.26, 3.59, 5.53, 8.23], .5, .38, { fall: .15, damp: .2 }); K.ring(0, 529, [1, 2.27], .2, .3); K.grains(.01, .3, 14, { f0: 3000, f1: 8000, amp: .08, tau: .008, len: .012 }); K.hall(.18, .6, .3); }, 2],
  node: [1.3, (K) => { K.ring(0, 587.3, [1, 2.01, 2.76], .4, .28); K.ring(.085, 880, [1, 2.01, 2.76], .32, .36); K.tone(0, 146.8, .3, .2, { a: .01 }); K.hall(.35, .9, .35); }, 1],
  err: [.3, (K) => { for (const t of [0, .1]) { K.ring(t, 118, WOOD, .7, .045); K.noise(t, .05, 1.2, { ty: 'lp', f: 700, tau: .012 }); } }, 1],
  ui: [.09, (K) => { K.ring(0, K.R_(560, 620), WOOD, .6, .012); K.noise(0, .012, .7, { f: 2400, q: 1.2, tau: .003, a: .0004 }); }, 1],
  lvl: [3.2, (K) => { K.tone(0, 98, .7, .25, { f2: 62, glide: .4 }); K.noise(0, .25, 1.6, { ty: 'lp', f: 600, f2: 100, tau: .06 }); [392, 493.9, 587.3, 784].forEach((f, i) => K.ring(i * .11, f, [1, 2.01, 2.76, 4.1], .34, .6, { pan: (i - 1.5) * .25 })); for (const f of [196, 246.9, 293.7, 392]) for (const d of [.996, 1.004]) K.tone(.3, f * d, .1, .8, { a: .35, d: 2.6, vib: .007, vf: 5.2, pan: d > 1 ? .5 : -.5 }); K.ring(.44, 987.8, [1, 2.01, 2.76], .3, .8); K.hall(.45, 1.3, .35); }, 1],
  // ---- svet ----
  portal: [2, (K) => { K.noise(0, 1.25, 1.9, { f: 240, f2: 1900, q: 2.4, a: .5, tau: .24, stereo: 1, mod: (t) => .65 + .35 * Math.sin(TAU * (5 + t * 7) * t) }); K.noise(.35, 1.1, 1, { f: 1500, f2: 260, q: 2, a: .2, tau: .3, stereo: 1 }); K.tone(0, 44, .7, .4, { f2: 92, glide: 1.4, a: .28, d: 1.6 }); for (const [f, a] of [[196, .16], [294, .11], [441, .07]]) K.tone(.05, f * .75, a, .4, { f2: f, glide: 1, a: .35, d: 1.7, vib: .03, vf: 6.5, pan: K.R_(-.6, .6) }); for (let i = 0; i < 18; i++) { const f = K.R_(300, 900); K.tone(K.R_(.1, 1), f, K.R_(.04, .12), .03, { f2: f * 1.7, glide: .08, pan: K.R_(-.8, .8), a: .008 }); } K.hall(.35, .9, .4); }, 2],
  boss: [4.2, (K) => { slam(K, 0, 1.1); for (const [t, a] of [[.62, .8], [.98, .65], [1.34, 1]]) { K.tone(t, 92, a, .2, { f2: 52, glide: .1 }); K.ring(t, 66, [1, 1.59, 2.14, 2.3], a * .4, .28); K.noise(t, .18, a * 1.5, { ty: 'lp', f: 900, f2: 150, tau: .04 }); } for (const [f, a] of [[55, .34], [55.4, .28], [82.4, .22], [110, .1], [116.5, .08]]) for (let h = 1; h <= 7; h++) K.tone(1.34, f * h, a * 1.7 / Math.pow(h, .65) / (1 + h * h * .03), .9, { a: .25 + h * .05, d: 2.7, vib: .004, vf: 4.5, pan: f > 60 ? .35 : -.35, ph: K.rnd() }); K.drive(1.3); K.hall(.3, 1.4, .55); }, 1],
  roar: [1.7, (K, sr) => { const f = K.R_(68, 92), d = K.R_(1.05, 1.3); voice(sr, K, 0, d, f * 1.25, f * .7, 2.2, { growl: .35, rough: .35, breath: .9, a: .11 })([[320, 260, 4, 1], [720, 560, 5, .8], [1350, 1000, 6, .4], [2500, 1900, 6, .18]]); voice(sr, K, .03, d, f * .63, f * .36, 1.3, { growl: .25, rough: .3, a: .14 })([[260, 200, 3, 1], [600, 480, 4, .5]]); K.noise(0, d, .6, { f: 700, f2: 400, q: .7, a: .15, tau: d * .3, stereo: 1 }); K.tone(0, f * .5, .45, .35, { f2: f * .3, a: .09 }); K.drive(1.6); K.hall(.3, .9, .5); }, 3],
  bossdie: [5.5, (K, sr) => { slam(K, 0, 1); voice(sr, K, .08, 2.1, 118, 38, 3, { growl: .4, rough: .3, breath: .8, a: .1 })([[450, 240, 4, 1], [900, 520, 5, .6], [1900, 900, 6, .25]]); K.noise(.3, 3.4, 1.8, { ty: 'lp', f: 420, f2: 60, a: .4, tau: .9, mod: (t) => .7 + .3 * Math.sin(t * 9) * Math.sin(t * 3.7), stereo: 1 }); K.grains(.4, 3, 110, { f0: 180, f1: 2800, amp: .13, tau: .025, pitched: .2 }); slam(K, 1.95, 1.15); K.ring(2.05, 98, BELL, .42, 1.5, { fall: .2, damp: .2 }); K.tone(2, 36.7, .5, 1.1, { d: 3.3, a: .1 }); K.hall(.3, 1.8, .5); }, 1],
  charge: [2.45, (K) => { const up = (t) => Math.pow(Math.min(1, t / 2.1), 1.6) * Math.min(1, (2.4 - t) / .28) * (.72 + .28 * Math.sin(TAU * (4 + t * 3.5) * t)); K.noise(0, 2.4, 2.6, { ty: 'lp', f: 110, f2: 950, q: 1.6, a: .05, tau: 99, mod: up, stereo: 1 }); K.noise(0, 2.4, .7, { f: 300, f2: 2400, q: 4, a: .05, tau: 99, mod: up }); K.tone(0, 40, .8, 99, { f2: 92, glide: 7, d: 2.3, a: 1.7 }); K.tone(0, 80.5, .3, 99, { f2: 185, glide: 7, d: 2.3, a: 1.9 }); }, 1],
  seal1: [5, (K) => { seal(K, 1); K.drive(1.7); K.hall(.22, 1.3, .55, .1); }, 1],
  seal2: [5.8, (K) => { seal(K, 2); K.drive(1.85); K.hall(.25, 1.5, .55, .1); }, 1],
  // tretia pečať: po rozbití sa so škripotom odsunie brána svätyne
  seal3: [6, (K) => { seal(K, 3); K.drive(1.7); K.hall(.25, 1.6, .55, .1); }, 1],
  // kamenná brána k bohovi klesá 4 s a dosadne; zvlášť od pečate, aby sa pri pauze zastavila spolu s obrazom
  gate: [6.1, (K) => { grind(K, .05, 3.9); slam(K, 4, 1); K.tone(4, 36.7, .45, .6, { a: .01 }); K.drive(1.7); K.hall(.25, 1.6, .55, .1); }, 1],
  // ---- úlohy ostrova ----
  // stavidlové koleso: drevená západka cvaká, hriadeľ škrípe, reťaz zahrká
  koleso: [1.3, (K) => { for (let i = 0; i < 6; i++) { const t = .06 + i * .15 + K.R_(-.015, .015); K.ring(t, K.R_(150, 190), WOOD, .55, .04); K.noise(t, .02, 1.4, { f: 1900, q: 1.5, tau: .004, a: .0004 }); } let nx = 0, v = 0; const creak = (t) => { if (t > nx) { nx = t + .014 + K.R_(0, .012); v = 1; } v *= .985; return v; }; K.noise(0, 1.05, 5, { f: 380, f2: 560, q: 6, a: .08, tau: .7, mod: creak }); K.ring(.95, 96, STONE, .5, .12); K.tone(.95, 90, .5, .08, { f2: 50 }); }, 3],
  // voda odteká: hukot, bublanie a kvapky
  voda: [3.6, (K) => { K.noise(0, 3.4, 1.5, { f: 900, f2: 260, q: .8, a: .5, tau: 1.3, stereo: 1, mod: (t) => .75 + .25 * Math.sin(t * 13) * Math.sin(t * 4.1) }); K.noise(0, 3.2, 1.1, { ty: 'lp', f: 500, f2: 140, a: .4, tau: 1.4, stereo: 1 }); for (let i = 0; i < 60; i++) { const t = .15 + Math.pow(K.rnd(), 1.1) * 2.8, f = K.R_(220, 900); K.tone(t, f, K.R_(.04, .16), K.R_(.012, .035), { f2: f * K.R_(1.4, 2.2), glide: .05, a: .004, pan: K.R_(-.7, .7) }); } K.hall(.2, .9, .4); }, 1],
  // pád kamenného kvádra s bronzom a drevom
  pad: [2.6, (K) => { slam(K, .02, 1.15); K.ring(.04, 310, METAL, .3, .5); for (let i = 0; i < 9; i++) { const t = .12 + Math.pow(K.rnd(), 1.3) * .8; K.ring(t, K.R_(120, 380), i % 3 ? STONE : WOOD, K.R_(.2, .5), .09, { pan: K.R_(-.7, .7) }); K.noise(t, .06, 1.6, { f: K.R_(500, 1500), q: 1.4, tau: .02 }); } K.grains(.2, 1.8, 60, { f0: 250, f1: 3000, amp: .18, tau: .022 }); K.drive(1.6); K.hall(.25, 1.2, .5, .08); }, 1],
  // kľúč: kovové cinknutie a krátky jas
  kluc: [1.7, (K) => { for (const [t, f] of [[0, 1180], [.09, 1570], [.19, 2090]]) { K.ring(t, f, COIN, .3, .14); K.noise(t, .012, .8, { ty: 'hp', f: 5000, tau: .002, a: .0003 }); } [523.3, 784, 1046.5].forEach((f, i) => K.ring(.28 + i * .07, f, [1, 2.01, 2.76], .2, .4, { pan: (i - 1) * .5 })); K.hall(.4, 1, .3); }, 1],
  // úder do nosného piliera praskne kameň
  stlp: [1.4, (K) => { for (const t of [0, .07]) { K.noise(t, .04, 1.8, { ty: 'hp', f: 1600, tau: .008 }); K.noise(t, .1, 2, { f: K.R_(800, 1300), q: 3.5, tau: .025 }); } K.tone(.01, 92, .9, .18, { f2: 40, glide: .25 }); K.ring(.01, 110, STONE, .5, .22); K.grains(.1, 1, 34, { f0: 300, f1: 3200, amp: .17, tau: .02 }); K.noise(.05, 1, .9, { ty: 'lp', f: 320, f2: 120, tau: .25, stereo: 1 }); }, 3],
  // zrkadlo: bronzový čap sa otočí a zacvakne
  zrkadlo: [.9, (K) => { K.noise(0, .42, 2.2, { f: 700, f2: 1300, q: 3, a: .08, tau: .2, mod: (t) => .5 + .5 * Math.sin(t * 190) }); for (const t of [.42, .47]) { K.ring(t, t < .45 ? 620 : 930, METAL, .4, .12, { fall: .3 }); K.noise(t, .015, 1.2, { f: 3200, q: 1.3, tau: .003, a: .0004 }); } K.tone(.43, 130, .5, .05, { f2: 70 }); }, 3],
  // lúč dopadol: sklenený akord
  luc: [2.2, (K) => { for (const [f, a] of [[392, .28], [587.3, .22], [784, .18], [1174.7, .1]]) K.tone(0, f, a, .55, { a: .18, vib: .004, vf: 5, pan: K.R_(-.5, .5) }); for (let i = 0; i < 12; i++) K.ring(Math.pow(K.rnd(), 1.4) * .7, K.R_(1500, 3600), GLASS, K.R_(.03, .08), K.R_(.08, .25), { pan: K.R_(-.8, .8) }); K.noise(0, 1.3, .35, { f: 1800, f2: 4800, q: 1.2, a: .4, tau: .3, stereo: 1 }); K.hall(.4, 1.2, .3); }, 1],
  // oheň duší vzplanie
  ohen: [2, (K) => { K.noise(0, 1.6, 2.4, { ty: 'lp', f: 250, f2: 1500, q: 1, a: .22, tau: .5, stereo: 1, mod: (t) => .7 + .3 * Math.sin(t * 57) * Math.sin(t * 15) }); K.grains(.1, 1.5, 40, { f0: 1400, f1: 5000, amp: .14, tau: .008, len: .015, pow: 1 }); K.tone(0, 65, .6, .35, { f2: 49, a: .06 }); for (const [f, a] of [[220, .12], [330, .08]]) K.tone(.2, f * .9, a, .5, { f2: f, glide: .9, a: .3, vib: .02, vf: 5.5, pan: K.R_(-.6, .6) }); K.hall(.3, .9); }, 2],
  // Veľká brána: prstenec sa roztočí, tri údery zvonov a otvorenie priechodu
  velkabrana: [6.4, (K) => { grind(K, .05, 2.4); for (const [t, f] of [[.6, 98], [1.4, 130.8], [2.2, 196]]) { K.ring(t, f, BELL, .45, 1.1, { fall: .2, damp: .25 }); K.tone(t, f * .5, .5, .3, { f2: f * .4 }); } slam(K, 2.9, 1); K.noise(2.9, 2.6, 1.8, { f: 260, f2: 2100, q: 2.2, a: .5, tau: .9, stereo: 1, mod: (t) => .65 + .35 * Math.sin(TAU * (4 + t * 3) * t) }); for (const [f, a] of [[196, .18], [294, .13], [392, .1], [587.3, .06]]) K.tone(3, f, a, 1.3, { a: .5, d: 3.2, vib: .012, vf: 5, pan: K.R_(-.6, .6) }); K.drive(1.6); K.hall(.35, 1.7, .4, .09); }, 1],
};

export const VARIANTS = (n) => (S[n] ? S[n][2] : 0);
export const NAMES = Object.keys(S);
// po krokoch: každé next() spočíta jednu vrstvu; posledné vráti hotové kanály
export function* steps(name, sr, v = 0) {
  const [dur, f] = S[name], K = mk(sr, dur, 977 + v * 131 + name.length * 37 + name.charCodeAt(0) * 7 + name.charCodeAt(name.length - 1));
  f(K, sr); for (const job of K.q) { job(); yield; } return K.done();
}
export function make(name, sr, v = 0) { const it = steps(name, sr, v); let r; do r = it.next(); while (!r.done); return r.value; }
