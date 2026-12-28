// created by Samuel 24.12.2026
// edited by Samuel 26.12.2026
// ===== Doplnky k realistickým telám (koruny, žiara, slnečný kotúč…) =====
import { LM, dk, ball, cone, tor } from './mesh.js';
import { Color } from 'three';
const TAU = Math.PI * 2, m0 = (s) => s.metal || 0xc0a040;
export function extra(b, where, s, j) {
  const E = (s.im.ex || []), m = s.metal || 0xc0a040, on = (n) => E.includes(n);
  if (where === 'head') {
    if (on('koruna')) for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, h = .1 + (i % 2) * .05; b.add(cone(5), m, [Math.sin(a) * .115 + (s.im.kx || 0), (s.im.ky || .27) + h * .4, Math.cos(a) * .13 + (s.im.kz || .02)], [.035, h, .03], [Math.cos(a) * .2, 0, -Math.sin(a) * .2], s.glow ? .35 : .1, LM.metal); }
    if (on('kotuc')) { const y = s.im.ky || .5, z = s.im.kz || -.03; b.add(ball(2), 0xffb030, [0, y, z], [.3, .3, .08], [0, 0, 0], 2); b.add(tor(.05), m, [0, y, z], .35, [0, 0, 0], .5, LM.metal); }
    if (on('hady')) for (let i = 0; i < 26; i++) { const a = i * 2.4, r = Math.sqrt(i / 26), th = .25 + r * 1.5, sx = Math.sin(th) * Math.sin(a), sy = Math.cos(th), sz = Math.sin(th) * Math.cos(a); if (sz > .45 && sy < .75) continue; let p = [sx * .085, .19 + sy * .11, .0 + sz * .1], v = [sx, sy * .8 + .25, sz]; const c = i % 3 ? 0x3f5a2a : 0x5a6a30, Q = []; for (let q = 0; q < 9; q++) { Q.push([p, v]); p = p.map((x, k) => x + v[k] * .026); v = [v[0] + Math.sin(i * 3 + q) * .28, v[1] - .13 + Math.cos(i + q * 1.25) * .18, v[2] + Math.cos(i * 2 + q * .85) * .24]; const l = Math.hypot(...v); v = v.map(x => x / l); } const M = Q.length - 1; // had: hladká trubica s hlavou a očami
      b.sheet((u, w) => { const t = w * M, k = Math.min(M - 1, t | 0), f = t - k, P = Q[k][0].map((x, n) => x + (Q[k + 1][0][n] - x) * f), V = Q[k][1], h = Math.hypot(V[0], V[2]) || 1, X = [V[2] / h, 0, -V[0] / h], Y = [V[1] * X[2], V[2] * X[0] - V[0] * X[2], -V[1] * X[0]], r = w > .97 ? .004 : w > .8 ? .016 + .009 * Math.sin((w - .8) / .17 * Math.PI) : .017 - w * .003, a = u * TAU, C = -Math.cos(a) * r * (w > .8 ? 1.25 : 1), S = Math.sin(a) * r; return [0, 1, 2].map(n => P[n] + X[n] * C + Y[n] * S); }, 7, 16, c, { wrap: 1, one: 1, l: LM.scales, c2: dk(c, 1.5) }); const E = Q[M - 1]; for (const g of [-1, 1]) b.add(cone(4), 0xffd040, [E[0][0] + g * .012 * E[1][2], E[0][1] + .017, E[0][2] - g * .012 * E[1][0]], .012, [0, 0, 0], 3); }
  }
  if (s.im.odev) odev(b, where, s.im);
  if (where === 'torso' && on('sarpa')) { const c = s.im.xc || s.cloth, sy = j.shL[1] - .87, sx = j.shL[0]; for (let L = 0; L < 3; L++) b.sheet((u, v) => { const a = u * TAU, h = (sy + .055) / 2, C = Math.cos(a), S = Math.sin(a), w = (v - .5) * (.2 + .02 * L), f = Math.sin(v * 16 + a * 2 + L) * .007, r = 1 + L * .035; return [C * (sx * .93) * r + w * .75, h + C * (h - .02) * r - w * .75 + f, S * (.135 + .02 * Math.abs(S)) * r + .01 + f - .02 * C]; }, 40, 8, dk(c, 1 - L * .12), { wrap: 1, th: .008, l: LM.cloth }); b.add(ball(1), m0(s), [sx * .7, sy + .04, .1], [.08, .08, .04], [0, 0, 0], .2, LM.metal); }
}
// ---- odev obyvateľov osád z geometrie: vlasy, šatky, brady, sukne, šaty, opasky ----
function odev(b, where, im) {
  const o = im.odev, zena = im.n === 'bohyna', T = new Color(im.tm == null ? 0xffffff : im.tm).multiplyScalar(im.br || 1);
  // farbu telo ešte stlmí svojím nádychom, preto sa vopred zosvetlí
  const K = (h) => { const c = new Color(h); c.r /= Math.max(.12, T.r); c.g /= Math.max(.12, T.g); c.b /= Math.max(.12, T.b); return c; };
  const plast = (f, nu, nv, c, la = LM.cloth) => b.sheet(f, nu, nv, K(c), { th: .007, l: la, wrap: 1 });
  if (where === 'head') {
    const [cy, cz, rx, ry, rz] = zena ? [.17, .022, .097, .128, .122] : [.168, -.018, .102, .128, .115];
    const kupola = (c, q, predok, zad, hrbol = 0) => plast((u, v) => { const a = u * TAU, ca = Math.cos(a), th = (.04 + v * .96) * (ca > 0 ? 1.62 - predok * ca : 1.62 - zad * ca), r = q * (1 + hrbol * Math.sin(a * 17 + v * 23) * Math.sin(v * 37 + a * 5) * Math.min(1, v * 4)); return [Math.sin(-a) * Math.sin(th) * rx * r, cy + Math.cos(th) * ry * r, cz + ca * Math.sin(th) * rz * r]; }, 34, 14, c);
    // závoj zozadu a po bokoch (tvár ostáva voľná)
    const zaves = (c, dole, sir) => plast((u, v) => { const a = 1.25 + u * (TAU - 2.5), t = v; return [Math.sin(-a) * rx * (1.04 + t * sir), cy + .012 - t * (cy + .012 - dole), cz + Math.cos(a) * rz * (1.04 + t * .2) - t * t * .012]; }, 22, 5, c);
    if (o.hlava === 'vlasy') kupola(o.hc, 1.05, .62, .75, .06);
    if (o.hlava === 'holy') kupola(o.hc, 1.0, .72, .55, .015);
    if (o.hlava === 'satka') { kupola(o.hc, 1.09, .66, .7, .012); zaves(o.hc, -.02, .42); b.add(tor(.07), K(o.pasik || 0x8a3a24), [0, cy + .058, cz + .002], [rx * 2.22, rz * 2.22, .2], [Math.PI / 2 - .14, 0, 0], 0, LM.cloth); }
    if (o.hlava === 'parochna') { kupola(o.hc, 1.1, .64, .72, .045); zaves(o.hc, -.01, .2); if (o.celenka) b.add(tor(.06), K(o.celenka), [0, cy + .055, cz + .004], [rx * 2.3, rz * 2.3, .09], [Math.PI / 2 - .1, 0, 0], .15, LM.metal); }
    if (o.brada != null) { b.add(ball(1), K(o.brada), [0, .072, .062], [.088, .095, .062], [0, 0, 0], 0, LM.fur); b.add(ball(1), K(o.brada), [0, .108, .086], [.062, .022, .03], [0, 0, 0], 0, LM.fur); }
  }
  if (where === 'torso') {
    // prierezy tela zdola nahor: [y, polomer x, polomer z, stred z]
    const rez = (R, y) => { let i = 0; while (i < R.length - 2 && y < R[i + 1][0]) i++; const a = R[i], c = R[i + 1], t = (a[0] - y) / (a[0] - c[0]); return [1, 2, 3].map(k => a[k] + (c[k] - a[k]) * t); };
    const rukav = (R, y0, y1, c, nv, lem) => { plast((u, v) => { const a = u * TAU, y = y0 + (y1 - y0) * v, [x, z, sz] = rez(R, y), f = 1 + Math.sin(a * 13) * .025 * v; return [Math.sin(-a) * x * f, y, sz + Math.cos(a) * z * f]; }, 30, nv, c); if (lem != null) plast((u, v) => { const a = u * TAU, y = y1 + .045 - v * .05, [x, z, sz] = rez(R, y); return [Math.sin(-a) * x * 1.05, y, sz + Math.cos(a) * z * 1.05]; }, 30, 1, lem); };
    const M = [[.45, .16, .15, .05], [.25, .145, .13, .045], [.12, .16, .135, .005], [-.05, .185, .17, 0], [-.3, .2, .19, 0], [-.6, .21, .2, 0]];
    const Z = [[.45, .152, .15, .055], [.25, .138, .118, .048], [.08, .162, .15, .02], [-.08, .178, .168, .01], [-.3, .18, .17, .01], [-.65, .19, .185, .01]];
    if (o.saty != null) { rukav(zena ? Z : M, zena ? .43 : .42, o.dlzka || -.56, o.saty, 12, o.lem); for (const x of [-1, 1]) b.sheet((u, v) => { const a = (v - .5) * 2.5; return [x * (.085 + u * .045), .4 + Math.cos(a) * (zena ? .17 : .16), (zena ? .045 : 0) + Math.sin(a) * .14]; }, 2, 10, K(o.saty), { th: .007, l: LM.cloth }); }
    if (o.sukna != null) rukav(M, .15, o.dlzka || -.22, o.sukna, 6, o.lem);
    if (o.pas != null) { plast((u, v) => { const a = u * TAU, y = .175 - v * .07, [x, z, sz] = rez(zena ? Z : M, y); return [Math.sin(-a) * x * 1.09, y, sz + Math.cos(a) * z * 1.09]; }, 30, 2, o.pas); b.sheet((u, v) => { const y = .14 - v * .36, [, z, sz] = rez(zena ? Z : M, y); return [(u - .5) * (.085 + v * .06), y, sz + z * 1.16 + .006]; }, 3, 6, K(o.pas), { th: .007, l: LM.cloth }); }
    if (o.golier != null) for (let i = 0; i < 2; i++) plast((u, v) => { const a = u * TAU, r = .075 + i * .038 + v * .036; return [Math.sin(-a) * r * 1.15, .555 - i * .03 - v * .04 - Math.max(0, Math.cos(a)) * .03 * (i + v), (zena ? .03 : 0) + Math.cos(a) * r * 1.2]; }, 30, 1, i ? 0x2a6a8a : o.golier, LM.metal);
  }
}
