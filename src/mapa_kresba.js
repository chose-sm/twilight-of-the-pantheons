// created by Samuel 28.12.2026
// ===== Maľovaná mapa sveta: reliéf ostrovov, more s plytčinami, drobné stavby a mraky nad neobjavenými krajinami =====
import { rng, clamp } from './util.js'; import { noise } from './mapa_ostrov.js'; import { EGYPT } from './mapa_egypt.js';

const TAU = Math.PI * 2, sm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const fbm = (x, y, o = 4) => { let a = .5, s = 0, n = 0; for (let k = 0; k < o; k++) { s += a * noise(x, y); n += a; x = x * 2.03 + 17.3; y = y * 2.03 + 9.1; a *= .5; } return s / n; };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
export const GW = 200, GH = 165;

// ---------- tvary ostrovov (mriežka 200 × 165; Rím a Grécko sú náčrty pre ďalšie verzie) ----------
// land = obrysy, ridge = hrebene hôr [x, y, x, y, šírka], river = rieky, wood = lesy [x, y, polomer]
const TVAR = {
  1: {
    land: [[34, 30, 58, 14, 88, 20, 104, 8, 134, 12, 160, 26, 166, 42, 148, 50, 136, 48, 128, 62, 140, 76, 134, 90, 118, 86, 108, 92, 124, 100, 142, 104, 140, 116, 126, 116, 130, 130, 120, 138, 110, 124, 106, 142, 94, 146, 90, 126, 78, 134, 68, 128, 72, 112, 58, 104, 64, 92, 48, 84, 40, 66, 24, 56],
      [66, 154, 96, 151, 128, 155, 126, 162, 94, 161, 68, 161], [152, 66, 166, 62, 172, 72, 160, 78], [164, 92, 176, 90, 178, 100, 168, 103], [150, 126, 162, 122, 168, 132, 156, 138], [178, 116, 188, 118, 184, 128, 176, 124], [172, 46, 184, 42, 188, 54, 178, 58], [18, 76, 30, 80, 32, 94, 22, 92], [28, 106, 40, 104, 44, 116, 32, 118]],
    ridge: [[52, 34, 84, 40, 9], [84, 40, 96, 70, 8], [118, 28, 112, 42, 9], [82, 112, 112, 112, 6]], river: [[88, 48, 66, 62, 44, 62], [112, 44, 126, 40, 140, 47]], wood: [[60, 74, 16], [142, 34, 14], [96, 26, 12], [122, 72, 12], [92, 134, 10]],
    low: [186, 176, 122], hi: [214, 200, 146], wd: [110, 134, 78],
  },
  2: {
    land: [[22, 28, 42, 12, 72, 8, 98, 16, 108, 28, 94, 38, 98, 54, 116, 70, 134, 84, 150, 92, 170, 98, 180, 112, 168, 118, 158, 112, 152, 122, 160, 136, 150, 150, 138, 148, 142, 132, 134, 118, 114, 106, 92, 96, 76, 80, 66, 62, 52, 48, 34, 50, 20, 42],
      [92, 142, 112, 138, 128, 142, 122, 156, 104, 156, 90, 150], [26, 74, 40, 70, 46, 84, 42, 104, 30, 108, 22, 92], [30, 56, 40, 56, 40, 66, 30, 66], [66, 98, 74, 96, 76, 104, 68, 106]],
    ridge: [[36, 22, 76, 16, 9], [72, 44, 96, 70, 8], [96, 70, 132, 96, 8], [32, 80, 34, 98, 6]], river: [[34, 32, 62, 34, 98, 30], [84, 56, 80, 68, 72, 74]], wood: [[58, 40, 12], [104, 88, 13], [150, 102, 11], [90, 48, 10], [148, 140, 8]],
    low: [182, 160, 104], hi: [212, 188, 134], wd: [104, 122, 66],
  },
};
const segD = (x, y, a, b, c, d) => { const u = c - a, v = d - b, t = clamp(((x - a) * u + (y - b) * v) / (u * u + v * v || 1), 0, 1); return Math.hypot(x - a - u * t, y - b - v * t); };
const inPoly = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 2; i < P.length; j = i, i += 2) if (P[i + 1] > y !== P[j + 1] > y && x < (P[j] - P[i]) * (y - P[i + 1]) / (P[j + 1] - P[i + 1]) + P[i]) c = !c; return c; };
function blur(f, n) { const t = new Float32Array(f.length); for (; n > 0; n--) { for (let k = 0; k < f.length; k++) { const i = k % GW; t[k] = (f[k] * 2 + (i ? f[k - 1] : 0) + (i < GW - 1 ? f[k + 1] : 0)) / 4; } for (let k = 0; k < f.length; k++) f[k] = (t[k] * 2 + (k >= GW ? t[k - GW] : 0) + (k < f.length - GW ? t[k + GW] : 0)) / 4; } return f; }
const grid = () => ({ land: new Float32Array(GW * GH), mt: new Float32Array(GW * GH), wood: new Float32Array(GW * GH), riv: new Float32Array(GW * GH) });
const done = (G) => { blur(G.land, 2); blur(G.mt, 3); blur(G.wood, 4); blur(G.riv, 1); return G; };
const TVARY = {};
function* tvar(i) {
  if (TVARY[i]) return TVARY[i]; const T = TVAR[i], G = grid();
  for (let y = 0; y < GH; y++) { yield; for (let x = 0; x < GW; x++) {
    const k = y * GW + x, X = x + (fbm(x / 9 + i * 31, y / 9, 3) - .5) * 13, Y = y + (fbm(x / 9, y / 9 + i * 47, 3) - .5) * 13; if (!T.land.some(P => inPoly(P, X, Y))) continue; G.land[k] = 1;
    for (const r of T.ridge) G.mt[k] = Math.max(G.mt[k], 1 - sm(r[4] * .35, r[4], segD(X, Y, r[0], r[1], r[2], r[3])));
    for (const w of T.wood) G.wood[k] = Math.max(G.wood[k], 1 - sm(w[2] * .5, w[2], Math.hypot(X - w[0], Y - w[1])));
    for (const r of T.river) for (let q = 0; q + 3 < r.length; q += 2) if (segD(X, Y, r[q], r[q + 1], r[q + 2], r[q + 3]) < .9) G.riv[k] = 1;
  } }
  return TVARY[i] = done(G);
}
// Egypt: skutočný ostrov hráča (alebo uložený vzor, keď ešte nie je vytvorený)
const EG = new WeakMap(); let vzor = null;
export function trieda(t) { return t === 0 ? 0 : t === 4 || t === 8 || t === 9 ? 2 : t === 5 || t === 11 ? 3 : t === 2 ? 4 : 1; }
function egypt(L) {
  if (L && L.ter && L.w === GW * 2 && L.h === GH * 2) { if (!EG.has(L)) EG.set(L, zMriezky((x, y) => trieda(L.ter[y * 2 * L.w + x * 2]))); return EG.get(L); }
  if (!vzor) { const a = new Uint8Array(100 * 83); let k = 0; for (const m of EGYPT.matchAll(/(\d*)([a-e])/g)) for (let n = +(m[1] || 1); n > 0; n--) a[k++] = m[2].charCodeAt(0) - 97; vzor = zMriezky((x, y) => a[(y >> 1) * 100 + (x >> 1)]); } return vzor;
}
function zMriezky(f) { const G = grid(); for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const k = y * GW + x, c = f(x, y); if (!c) continue; G.land[k] = 1; if (c === 2) G.riv[k] = 1; else if (c === 3) G.mt[k] = 1; else if (c === 4) G.wood[k] = 1; } return done(G); }
const FARBY = [{ low: [214, 180, 116], hi: [238, 212, 154], wd: [140, 156, 84] }, TVAR[1], TVAR[2]];
const at = (f, x, y) => { if (x < 0 || y < 0 || x >= GW - 1 || y >= GH - 1) return 0; const i = x | 0, j = y | 0, u = x - i, v = y - j, k = j * GW + i; return (f[k] * (1 - u) + f[k + 1] * u) * (1 - v) + (f[k + GW] * (1 - u) + f[k + GW + 1] * u) * v; };

// ---------- reliéf (po bodoch) ----------
function* dist(m, w, h, inside) { // vzdialenosť od pobrežia, dva prechody
  const D = new Float32Array(w * h), I = 1e6; for (let k = 0; k < D.length; k++) D[k] = m[k] > .5 === inside ? I : 0;
  for (let y = 1; y < h; y++, y & 31 ? 0 : yield) for (let x = 1; x < w - 1; x++) { const k = y * w + x; D[k] = Math.min(D[k], D[k - 1] + 1, D[k - w] + 1, D[k - w - 1] + 1.414, D[k - w + 1] + 1.414); }
  for (let y = h - 2; y >= 0; y--, y & 31 ? 0 : yield) for (let x = w - 2; x > 0; x--) { const k = y * w + x; D[k] = Math.min(D[k], D[k + 1] + 1, D[k + w] + 1, D[k + w + 1] + 1.414, D[k + w - 1] + 1.414); }
  return D;
}
// B: ostrovy na mape { i, G, x, y, w, h } v bodoch plátna (ľavý horný roh a rozmer)
function* relief(W, H, B) {
  const q = Math.min(1, 1300 / W), w = Math.round(W * q), h = Math.round(H * q), n = w * h, land = new Float32Array(n), mt = new Float32Array(n), wd = new Float32Array(n), rv = new Float32Array(n), own = new Uint8Array(n), hg = new Float32Array(n), S = H * q / 745;
  for (const b of B) { const sx = GW / (b.w * q), sy = GH / (b.h * q), x0 = Math.max(0, b.x * q | 0), x1 = Math.min(w, (b.x + b.w) * q | 0), y0 = Math.max(0, b.y * q | 0), y1 = Math.min(h, (b.y + b.h) * q | 0);
    for (let y = y0; y < y1; y++, y & 3 ? 0 : yield) for (let x = x0; x < x1; x++) { const gx = (x - b.x * q) * sx + (noise(x / (9 * S), y / (9 * S)) - .5) * 2.6 + (noise(x / (3.5 * S), y / (3.5 * S)) - .5) * .9, gy = (y - b.y * q) * sy + (noise(x / (9 * S) + 50, y / (9 * S)) - .5) * 2.6, l = at(b.G.land, gx, gy); if (l < .02) continue; const k = y * w + x; land[k] = Math.max(land[k], l); own[k] = b.i; mt[k] = at(b.G.mt, gx, gy); wd[k] = at(b.G.wood, gx, gy); rv[k] = at(b.G.riv, gx, gy); } }
  const di = yield* dist(land, w, h, true), dout = yield* dist(land, w, h, false);
  for (let y = 0; y < h; y++, y & 3 ? 0 : yield) for (let x = 0; x < w; x++) { const k = y * w + x; if (land[k] <= .5) continue; const u = x / S, v = y / S, r = 1 - Math.abs(noise(u / 13 + 7, v / 13) * 2 - 1), r2 = 1 - Math.abs(noise(u / 5.5, v / 5.5 + 3) * 2 - 1);
    hg[k] = sm(0, 9 * S, di[k]) * 3 + fbm(u / 34, v / 34, 3) * 7 + mt[k] * (4 + r * 12 + r2 * 5) + (own[k] ? fbm(u / 9, v / 9, 2) * 2 : Math.sin(u / 5 + v / 11 + noise(u / 24, v / 24) * 14) * .55 * (1 - mt[k])) - sm(.12, .5, rv[k]) * 3 - (own[k] ? 0 : 0); }
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x2 = c.getContext('2d'), im = x2.createImageData(w, h), o = im.data;
  for (let y = 0; y < h; y++, y & 3 ? 0 : yield) for (let x = 0; x < w; x++) {
    const k = y * w + x, u = x / S, v = y / S; let col;
    if (land[k] > .5) {
      const F = FARBY[own[k]], hx = hg[k + 1] - hg[k - 1], hy = (hg[k + w] || 0) - (hg[k - w] || 0), nz = 2.4 / S, sh = (hx * .62 + hy * .62 + nz * .9) / Math.hypot(hx, hy, nz), g = fbm(u / 26 + 90, v / 26, 3), m = mt[k];
      col = mix(F.low, F.hi, sm(.3, .7, g)); col = mix(col, F.wd, sm(.15, .7, wd[k]) * (.55 + noise(u / 4, v / 4) * .4)); col = mix(col, own[k] === 1 ? [158, 150, 134] : own[k] === 2 ? [150, 128, 100] : [170, 124, 78], sm(.2, .65, m) * .85);
      if (own[k] === 1) col = mix(col, [246, 247, 246], sm(17, 22, hg[k]) * .9);
      col = mix([242, 224, 176], col, sm(1, 7 * S, di[k])); const r = sm(.2, .42, rv[k]); if (!own[k] && !r) col = mix(col, [112, 146, 72], sm(.02, .2, rv[k]) * .7);
      const l = .34 + sh * .8 + (noise(u / 1.7, v / 1.7) - .5) * .07; col = mix(col, [52, 132, 146], r); const L = r > .5 ? 1 : l; col = [col[0] * L + (L > 1 ? 6 : 0), col[1] * L, col[2] * L * (L < .9 ? 1.05 : 1)];
      col = mix([92, 62, 34], col, sm(0, 1.8, di[k]));
    } else {
      const d = dout[k] / S, n1 = fbm(u / 70, v / 70, 3), n2 = noise(u / 7, v / 2.6) - .5, n3 = noise(u / 22 + 9, v / 9) - .5; col = mix([112, 196, 188], [44, 128, 146], sm(2, 26, d + n1 * 10)); col = mix(col, [22, 78, 108], sm(20, 95, d + n1 * 40)); col = mix(col, [12, 46, 74], sm(80, 260, d + n1 * 90));
      const f = Math.max(0, 1 - Math.abs(d - 5 - n3 * 5) / 1.5) * .5 + Math.max(0, 1 - Math.abs(d - 12 - n3 * 9) / 1.3) * .26, l = 1 + n2 * .11 + n3 * .1; col = [col[0] * l, col[1] * l, col[2] * l]; col = mix(col, [238, 248, 240], f + (n2 > .36 ? .1 : 0) + (1 - sm(0, 2.4, d)) * .75);
      const s = y > 5 * S && x > 4 * S ? land[k - Math.round(5 * S) * w - Math.round(4 * S)] : 0; if (s > .5) col = mix(col, [10, 40, 56], .3);
    }
    // stmavnuté okraje mapy
    const e = 1 - .42 * sm(.62, 1.12, Math.hypot((x / w - .5) * 1.75, (y / h - .5) * 1.75)); o[k * 4] = col[0] * e; o[k * 4 + 1] = col[1] * e; o[k * 4 + 2] = col[2] * e; o[k * 4 + 3] = 255;
  }
  x2.putImageData(im, 0, 0); return c;
}
function* mraky(W, H, B, V) { // mraky nad zamknutými ostrovmi: husté v strede, roztrhané na okrajoch
  const q = Math.min(1, 720 / W), w = Math.round(W * q), h = Math.round(H * q), S = H * q / 745, c = document.createElement('canvas'); c.width = w; c.height = h; const x2 = c.getContext('2d'), im = x2.createImageData(w, h), o = im.data;
  const den = (x, y) => { let m = 0; for (const b of B) m = Math.max(m, 1 - Math.hypot((x / q - b.x - b.w / 2) / (b.w * .62), (y / q - b.y - b.h / 2) / (b.h * .66))); if (m <= 0) return 0; for (const b of V) m = Math.min(m, Math.max(0, Math.hypot((x / q - b.x - b.w / 2) / (b.w * .5), (y / q - b.y - b.h / 2) / (b.h * .5)) - .92) * 2); if (m <= 0) return 0; const u = x / S, v = y / S; return sm(.36, .74, fbm(u / 62 + 4, v / 44 + 8, 5) * 1.15 - .31 + Math.min(.4, m * 1.15)) * sm(0, .3, m); };
  for (let y = 0; y < h; y++, y & 3 ? 0 : yield) for (let x = 0; x < w; x++) { const a = den(x, y); if (a < .01) continue; const s = clamp(.5 + (a - den(x - 5 * S, y - 7 * S)) * 1.5, 0, 1), t = mix([150, 172, 190], [252, 250, 242], s * .75 + a * .25), k = (y * w + x) * 4; o[k] = t[0]; o[k + 1] = t[1]; o[k + 2] = t[2]; o[k + 3] = a * 222; }
  x2.putImageData(im, 0, 0); return c;
}

// ---------- drobné stavby (jednotky: výška približne 1–2) ----------
const path = (x, p) => { x.beginPath(); for (let i = 0; i < p.length; i += 2) x[i ? 'lineTo' : 'moveTo'](p[i], p[i + 1]); x.closePath(); };
const fil = (x, p, c) => { path(x, p); x.fillStyle = c; x.fill(); };
const tien = (x, w, h = .3) => { x.save(); x.translate(w * .28, .06); x.scale(w, h); const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, 'rgba(40,22,8,.55)'); g.addColorStop(1, 'rgba(40,22,8,0)'); x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore(); };
const stlpy = (x, a, b, t, d, n, c1, c2) => { fil(x, [a, t, b, t, b, d, a, d], '#5b4630'); const s = (b - a) / n; for (let i = 0; i <= n; i++) { const u = a + i * s, r = s * .2; x.fillStyle = c1; x.fillRect(u - r, t, r * 1.1, d - t); x.fillStyle = c2; x.fillRect(u + r * .1, t, r * .9, d - t); } };
const IK = {
  pyramid(x) { fil(x, [.1, 0, 1, .02, 1.9, .34, .7, .3], 'rgba(50,28,8,.38)'); fil(x, [-1, 0, 0, -1.25, .28, .26], '#ffdf8e'); fil(x, [0, -1.25, 1, 0, .28, .26], '#94602a'); path(x, [-1, 0, 0, -1.25, 1, 0, .28, .26]); x.lineWidth = .05; x.strokeStyle = '#5b3512'; x.stroke(); x.lineWidth = .025; x.strokeStyle = 'rgba(110,70,24,.45)'; for (let k = 1; k < 7; k++) { const t = k / 7; x.beginPath(); x.moveTo(-t, -1.25 * (1 - t)); x.lineTo(.28 * t, -1.25 + 1.51 * t); x.lineTo(t, -1.25 * (1 - t)); x.stroke(); } fil(x, [-.13, -1.09, 0, -1.27, .13, -1.09, .036, -1.05], '#fff0b4'); },
  sphinx(x) { tien(x, 1.5); x.fillStyle = '#c99a55'; x.beginPath(); x.moveTo(-1.1, .1); x.lineTo(-1.1, -.12); x.lineTo(-.5, -.15); x.lineTo(-.45, -.5); x.quadraticCurveTo(.3, -.62, .95, -.4); x.quadraticCurveTo(1.15, -.1, 1.1, .1); x.closePath(); x.fill(); fil(x, [-.8, -.3, -.72, -.88, -.5, -1.02, -.25, -.88, -.12, -.3], '#e6bd74'); fil(x, [-.62, -.42, -.6, -.82, -.38, -.82, -.36, -.42], '#b07c40'); x.fillStyle = '#e8c581'; x.fillRect(-1.1, -.12, .6, .1); },
  obelisk(x) { fil(x, [0, 0, .12, 0, .8, .3, .62, .3], 'rgba(50,28,8,.35)'); fil(x, [-.13, 0, -.08, -1.35, 0, -1.55, 0, .05], '#f1d08a'); fil(x, [.13, 0, .08, -1.35, 0, -1.55, 0, .05], '#a87a40'); },
  egchram(x) { tien(x, 1.4); fil(x, [-1, 0, -.88, -.8, -.25, -.8, -.18, 0], '#ecc983'); fil(x, [.18, 0, .25, -.8, .88, -.8, 1, 0], '#d3a45c'); fil(x, [-.2, 0, -.2, -.5, .2, -.5, .2, 0], '#6b4422'); fil(x, [-.3, -.5, .3, -.5, .3, -.62, -.3, -.62], '#e0b870'); x.fillStyle = '#2f7f8c'; x.fillRect(-.9, -.85, .68, .08); x.fillRect(.22, -.85, .68, .08); },
  palm(x, r) { x.save(); x.scale(r ? -1 : 1, 1); tien(x, .6, .18); x.lineCap = 'round'; x.strokeStyle = '#7a4f28'; x.lineWidth = .11; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-.12, -.5, .1, -.95); x.stroke(); for (const [a, b, c] of [[-.75, -.72, '#48702f'], [.85, -.7, '#3b5f29'], [-.55, -1.3, '#6d9540'], [.65, -1.3, '#527d34'], [.1, -1.5, '#7ba548'], [-.35, -.5, '#3b5f29'], [.5, -.48, '#34541f']]) { x.fillStyle = c; x.beginPath(); x.moveTo(.1, -.95); x.quadraticCurveTo((a + .1) / 2, Math.min(b, -.95) - .22, a, b); x.quadraticCurveTo((a + .1) / 2, (b - .95) / 2, .1, -.95); x.fill(); } x.restore(); },
  temple(x) { tien(x, 1.4); fil(x, [-1.1, 0, 1.1, 0, 1.1, -.12, -1.1, -.12], '#c9bb98'); stlpy(x, -.92, .92, -.78, -.12, 6, '#fffaf0', '#bcae90'); fil(x, [-1.06, -.78, 1.06, -.78, 1.06, -.9, -1.06, -.9], '#f3ead3'); fil(x, [-1.1, -.9, 0, -1.32, 0, -.9], '#fff8e6'); fil(x, [0, -1.32, 1.1, -.9, 0, -.9], '#cdbd99'); },
  olive(x, r) { tien(x, .5, .16); x.strokeStyle = '#5f4527'; x.lineWidth = .1; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -.35); x.stroke(); for (const [a, b, q, c] of [[.12, -.5, .4, '#46602f'], [-.2, -.55, .36, '#5f7d3e'], [-.02, -.78, .34, '#7d9a52'], [-.14, -.88, .16, '#9db56c']]) { x.fillStyle = c; x.beginPath(); x.arc(r ? -a : a, b, q, 0, TAU); x.fill(); } },
  cypress(x) { tien(x, .45, .14); x.fillStyle = '#3f5c30'; x.beginPath(); x.moveTo(0, -1.4); x.bezierCurveTo(.36, -.7, .3, 0, 0, 0); x.bezierCurveTo(-.3, 0, -.36, -.7, 0, -1.4); x.fill(); x.fillStyle = '#668548'; x.beginPath(); x.moveTo(0, -1.36); x.bezierCurveTo(-.05, -.7, -.04, -.1, -.1, -.05); x.bezierCurveTo(-.3, -.1, -.32, -.7, 0, -1.36); x.fill(); },
  colosseum(x) { tien(x, 1.7); x.fillStyle = '#8b6a42'; x.beginPath(); x.ellipse(0, -.78, 1.1, .34, 0, 0, TAU); x.fill(); x.fillStyle = '#5c4228'; x.beginPath(); x.ellipse(0, -.74, .8, .22, 0, 0, TAU); x.fill(); const g = x.createLinearGradient(-1.1, 0, 1.1, 0); g.addColorStop(0, '#f6e2b6'); g.addColorStop(1, '#a37c4c'); x.fillStyle = g; x.beginPath(); x.moveTo(-1.1, -.95); x.quadraticCurveTo(-.98, -.62, -.4, -.48); x.quadraticCurveTo(.1, -.4, .5, -.32); x.lineTo(1.08, -.22); x.lineTo(1.08, -.1); x.bezierCurveTo(.7, .22, -.7, .22, -1.1, -.1); x.closePath(); x.fill(); x.fillStyle = '#5a3c20'; for (let r = 0; r < 2; r++) for (let k = -4; k <= (r ? 4 : 0); k++) { const u = k * .22, v = r ? .02 : -.32; x.beginPath(); x.ellipse(u, v - Math.abs(k) * .024, .065, .11, 0, 0, TAU); x.fill(); } },
  aqueduct(x) { tien(x, 1.7, .2); fil(x, [-1.5, 0, -1.5, -.72, 1.5, -.72, 1.5, 0], '#dcc08c'); x.fillStyle = '#6e5230'; for (let k = 0; k < 6; k++) { const u = -1.38 + k * .47; x.beginPath(); x.moveTo(u, .01); x.lineTo(u, -.3); x.arc(u + .17, -.3, .17, Math.PI, 0); x.lineTo(u + .34, .01); x.fill(); } x.fillStyle = '#f7e6bc'; x.fillRect(-1.55, -.78, 3.1, .1); },
  sopka(x) { fil(x, [-1.5, .1, -.35, -1.3, .35, -1.3, 1.6, .1], '#6f5640'); fil(x, [-1.5, .1, -.35, -1.3, -.05, -1.24, -.3, .1], '#b08a62'); fil(x, [-.35, -1.3, 0, -1.2, .35, -1.3, .12, -.8, 0, -.95, -.14, -.6], '#e2662c'); for (const [a, b, r, o] of [[.05, -1.5, .22, .7], [.22, -1.8, .3, .6], [.5, -2.1, .36, .45], [.9, -2.3, .4, .3]]) { x.fillStyle = `rgba(214,206,200,${o})`; x.beginPath(); x.arc(a, b, r, 0, TAU); x.fill(); } },
  mesto(x) { tien(x, 1.2, .24); for (const [a, b, w, h] of [[-.7, -.12, .45, .4], [.35, -.16, .5, .46], [-.25, 0, .5, .5], [.75, .04, .4, .34], [-.95, .06, .4, .32]]) { fil(x, [a, b, a, b - h, a + w * .55, b - h, a + w * .55, b], '#f6deA4'); fil(x, [a + w * .55, b, a + w * .55, b - h, a + w, b - h, a + w, b], '#b88a50'); x.fillStyle = '#6b4422'; x.fillRect(a + w * .18, b - h * .45, w * .16, h * .45); } },
};
function ikona(x, n, X, Y, s, r) { x.save(); x.translate(X, Y); x.scale(s, s); x.lineJoin = 'round'; if (n === 'pyramid' || n === 'sphinx' || n === 'egchram' || n === 'mesto') { const g = x.createRadialGradient(0, -.2, 0, 0, -.2, 1.7); g.addColorStop(0, 'rgba(120,72,26,.42)'); g.addColorStop(1, 'rgba(120,72,26,0)'); x.fillStyle = g; x.fillRect(-1.7, -1.9, 3.4, 3.4); } IK[n](x, r); x.restore(); }
export function lod(x, X, Y, s) { x.save(); x.translate(X, Y); x.scale(s, s); x.fillStyle = 'rgba(8,34,50,.35)'; x.beginPath(); x.ellipse(.1, .42, 1.3, .2, 0, 0, TAU); x.fill(); x.strokeStyle = 'rgba(236,248,242,.55)'; x.lineWidth = .06; x.beginPath(); x.moveTo(-1.9, .5); x.quadraticCurveTo(-1.2, .3, -.9, .4); x.stroke();
  const g = x.createLinearGradient(0, 0, 0, .5); g.addColorStop(0, '#a8703c'); g.addColorStop(1, '#4e2f18'); x.fillStyle = g; x.beginPath(); x.moveTo(-1.05, -.12); x.quadraticCurveTo(-.7, .5, 0, .46); x.quadraticCurveTo(.8, .44, 1.2, -.35); x.quadraticCurveTo(.8, .05, 0, .05); x.quadraticCurveTo(-.7, .05, -1.05, -.12); x.fill(); x.strokeStyle = '#50331a'; x.lineWidth = .07; x.beginPath(); x.moveTo(0, .1); x.lineTo(0, -1.35); x.stroke();
  const p = x.createLinearGradient(-.7, 0, .8, 0); p.addColorStop(0, '#fff7e0'); p.addColorStop(1, '#cfae78'); x.fillStyle = p; x.beginPath(); x.moveTo(-.68, -1.2); x.quadraticCurveTo(.1, -1.05, .7, -1.2); x.quadraticCurveTo(.95, -.7, .62, -.2); x.quadraticCurveTo(0, -.02, -.6, -.2); x.quadraticCurveTo(-.4, -.7, -.68, -1.2); x.fill(); x.fillStyle = 'rgba(166,48,34,.8)'; x.fillRect(-.12, -1.12, .24, 1); x.restore(); }
export function ruzica(x, X, Y, r) {
  x.save(); x.translate(X, Y); x.shadowColor = 'rgba(0,18,30,.6)'; x.shadowBlur = r * .14; x.shadowOffsetY = r * .05; for (const [q, w] of [[.78, .035], [.68, .015]]) { x.strokeStyle = '#d9b36a'; x.lineWidth = r * w; x.beginPath(); x.arc(0, 0, r * q, 0, TAU); x.stroke(); }
  for (let k = 0; k < 32; k++) { x.save(); x.rotate(k * TAU / 32); x.fillStyle = '#e6c889'; x.fillRect(-r * .008, -r * .78, r * .016, r * (k % 4 ? .05 : .1)); x.restore(); }
  for (const [o, l, a, b] of [[1, .6, '#c99b52', '#6d4520'], [0, 1, '#ffe9b4', '#a86f2e']]) for (let k = 0; k < 4; k++) { x.save(); x.rotate(k * Math.PI / 2 + o * Math.PI / 4); fil(x, [0, -r * l, r * .14, -r * .14, 0, 0], b); fil(x, [0, -r * l, -r * .14, -r * .14, 0, 0], a); x.restore(); }
  x.fillStyle = '#7e2a20'; x.beginPath(); x.arc(0, 0, r * .07, 0, TAU); x.fill(); x.restore();
}
function ram(x, W, H) { const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#f3d38c'); g.addColorStop(.5, '#a87632'); g.addColorStop(1, '#e8c274'); x.strokeStyle = 'rgba(20,12,4,.75)'; x.lineWidth = 12; x.strokeRect(6, 6, W - 12, H - 12); x.strokeStyle = g; x.lineWidth = 3; x.strokeRect(7, 7, W - 14, H - 14); x.lineWidth = 1; x.strokeRect(13, 13, W - 26, H - 26); x.fillStyle = g; for (const [a, b] of [[13, 13], [W - 13, 13], [13, H - 13], [W - 13, H - 13]]) { x.save(); x.translate(a, b); x.rotate(Math.PI / 4); x.fillRect(-7, -7, 14, 14); x.fillStyle = '#5f1f18'; x.fillRect(-3, -3, 6, 6); x.restore(); } }
// stavby na ostrovoch: [názov, x, y, veľkosť] v podieloch mriežky; nájde sa najbližšie voľné miesto
const STAVBY = [
  [['mesto', .25, .7, 1.15], ['egchram', .215, .33, 1.1], ['pyramid', .47, .25, 1.75], ['pyramid', .54, .3, 1.05], ['mesto', .55, .68, 1], ['sphinx', .63, .58, 1.1], ['egchram', .76, .4, 1.2], ['obelisk', .82, .48, 1.1], ['obelisk', .3, .4, .9], ['pyramid', .66, .76, .9]],
  [['temple', .64, .5, 1.35], ['temple', .3, .4, 1], ['temple', .5, .69, .95], ['temple', .76, .22, .9], ['mesto', .56, .42, .8]],
  [['colosseum', .4, .4, 1.45], ['aqueduct', .27, .27, 1], ['temple', .48, .24, .9], ['sopka', .68, .6, 1.05], ['mesto', .54, .5, .85], ['temple', .78, .82, .8]],
];
const STROM = ['palm', 'olive', 'cypress'];
function* stavby(x, b, u) {
  const { G } = b, R = rng(77 + b.i), M = [], free = (i, j, c) => { for (const [a, d] of [[0, 0], [c, 0], [-c, 0], [0, c], [0, -c], [c, c], [-c, -c], [c, -c], [-c, c]]) if (at(G.land, i + a, j + d) < .9 || at(G.mt, i + a, j + d) > .3 || at(G.riv, i + a, j + d) > .1) return false; return true; }, px = (i, j) => [b.x + i / GW * b.w, b.y + j / GH * b.h];
  for (const [n, fx, fy, s] of STAVBY[b.i]) { yield; let best = null, bd = 1e9; for (const c of [5, 3, 1.5]) { for (let j = 4; j < GH - 4; j += 2) for (let i = 4; i < GW - 4; i += 2) { const d = Math.hypot(i - fx * GW, j - fy * GH); if (d < bd && d < 26 && free(i, j, c) && M.every(m => Math.hypot(m[1] - i, (m[2] - j) * 1.5) > 8 * (m[3] + s) * .72)) { bd = d; best = [n, i, j, s]; } } if (best) break; } if (best) M.push(best); }
  const T = []; for (let k = 0; k < 2600 && T.length < (b.i ? 120 : 74); k++) { const i = R.range(4, GW - 4), j = R.range(4, GH - 4), w = at(G.wood, i, j), v = at(G.riv, i, j); if (at(G.land, i, j) < .97 || v > .1 || at(G.mt, i, j) > .25 || R.range(0, 1) > w * .9 + .05 + (b.i ? 0 : v * 6)) continue; if (M.some(m => Math.hypot(m[1] - i, (m[2] - j + 3) * 1.1) < 8.5 * m[3]) || T.some(t => Math.hypot(t[1] - i, t[2] - j) < 3)) continue; T.push([b.i === 1 && k % 4 === 0 ? 'cypress' : b.i === 2 && k % 3 === 0 ? 'olive' : STROM[b.i], i, j, R.range(.36, .52), k % 2]); }
  for (const [n, i, j, s, r] of [...M, ...T].sort((a, c) => a[2] - c[2])) { yield; const [X, Y] = px(i, j); ikona(x, n, X, Y, s * u, r); }
}
const nove = (W, H) => { const c = document.createElement('canvas'); c.width = Math.round(W); c.height = Math.round(H); return c; };
// poloha ostrovov na mape sveta: stred a výška (podiel šírky a výšky)
export const OSTROVY = [{ x: .515, y: .685, h: .6 }, { x: .805, y: .34, h: .6 }, { x: .2, y: .335, h: .57 }];
// Hotové mapy sa pamätajú. Nová sa maľuje po kúskoch (najviac ms za snímku), aby hra ani okno nezasekli.
const SKLAD = new Map();
function uloha(k, W, H, f) {
  let u = SKLAD.get(k); if (u && (u.W !== W || u.H !== H)) { SKLAD.delete(k); u = null; }
  if (!u) { const c = nove(W, H); u = { W, H, c, ok: false, it: f(c.getContext('2d')), step(ms) { const t = performance.now() + ms; while (!this.ok) { if (this.it.next().done) { this.ok = true; this.it = null; } else if (performance.now() > t) break; } return this.ok; } }; }
  SKLAD.delete(k); SKLAD.set(k, u); while (SKLAD.size > 5) SKLAD.delete(SKLAD.keys().next().value); return u;
}
const zv = (b, d) => ({ ...b, x: b.x * d, y: b.y * d, w: b.w * d, h: b.h * d });
// W, H: rozmer v bodoch stránky, d: hustota obrazovky; vráti úlohu { c: plátno, ok, step(ms) }
export function svetMapa(W, H, d, open, L) {
  open = open.map(Boolean);
  return uloha('svet' + open + (L ? L.seed : ''), Math.round(W * d), Math.round(H * d), function* (c) {
    const s = Math.min(1, W / H / 1.75), B = []; for (const [i, o] of OSTROVY.entries()) { const h = o.h * H * s, w = h * GW / GH; B.push({ i, G: i ? yield* tvar(i) : egypt(L), x: o.x * W - w / 2, y: o.y * H - h / 2, w, h }); }
    c.scale(d, d); c.imageSmoothingQuality = 'high'; c.drawImage(yield* relief(W * d, H * d, B.map(b => zv(b, d))), 0, 0, W, H);
    c.setLineDash([1, 9]); c.lineCap = 'round'; c.lineWidth = 3; c.strokeStyle = 'rgba(255,240,196,.8)'; for (const p of [[.655, .6, .7, .56, .72, .5], [.63, .22, .5, .12, .37, .24]]) { c.beginPath(); c.moveTo(p[0] * W, p[1] * H); c.quadraticCurveTo(p[2] * W, p[3] * H, p[4] * W, p[5] * H); c.stroke(); } c.setLineDash([]);
    for (const b of B) yield* stavby(c, b, b.h * .044);
    lod(c, W * .49, H * .17, H * .027); lod(c, W * .87, H * .74, H * .034); lod(c, W * .27, H * .8, H * .03);
    const Z = B.filter(b => !open[b.i]); if (Z.length) c.drawImage(yield* mraky(W * d, H * d, Z.map(b => zv(b, d)), B.filter(b => open[b.i]).map(b => zv(b, d))), 0, 0, W, H);
    ruzica(c, W * .085, H * .82, H * .1); ram(c, W, H);
  });
}
export function ostrovMapa(W, H, d, act, places) {
  return uloha('ostrov' + act, Math.round(W * d), Math.round(H * d), function* (c) {
    const w = W * .92, h = H * .94, b = { i: act, G: yield* tvar(act), x: (W - w) / 2, y: (H - h) / 2, w, h };
    c.scale(d, d); c.imageSmoothingQuality = 'high'; c.drawImage(yield* relief(W * d, H * d, [zv(b, d)]), 0, 0, W, H); yield* stavby(c, b, H * .04);
    c.setLineDash([2, 10]); c.lineCap = 'round'; for (const [q, s] of [[6, 'rgba(255,240,196,.5)'], [3.4, 'rgba(110,30,16,.9)']]) { c.lineWidth = q; c.strokeStyle = s; c.beginPath(); places.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](p[0] * W, p[1] * H)); c.stroke(); } c.setLineDash([]); for (const p of places) { c.fillStyle = '#7e2a20'; c.strokeStyle = '#ffe9b4'; c.lineWidth = 2; c.beginPath(); c.arc(p[0] * W, p[1] * H, 7, 0, TAU); c.fill(); c.stroke(); }
    ruzica(c, W * .925, H * .87, H * .075); lod(c, W * .06, H * .14, H * .03); ram(c, W, H);
  });
}
