// created by Samuel 26.12.2026
// edited by Samuel 31.12.2026
// ===== Okolie tretieho dejstva: Rím (Pompeje, háj Diany, Fórum brán, Koloseum, Trón času a ostrov na Tibere) =====
// Scény sa skladajú okolo okrajov schodnej plochy; vysoké stoja len tam, kde nezakryjú hrdinu (kamera hľadí zo smeru +x +z).
import * as T from 'three';
import { PB, LM, entMat, box, cyl, ball, cone, tor, dk } from './mesh.js';
import { sc } from './sc.js';
import { rockGeo, plantGeo, heapGeo } from './nature.js';
import { LOOKS } from './looks.js';
import { TX } from './terrain.js';
import { CELL } from './level.js';
import { rng, TAU, clamp } from './util.js';

const GC = {}, G = (k, f) => GC[k] || (GC[k] = f());
// tieň zložitých stavieb hádže len pár kvádrov [x, y, z, š, v, h] (rovnaký spôsob ako pri porastoch v nature.js: prepne sa rozsah kreslenia)
let cele = 0; // pre ostrov sa scény zlučujú do jednej siete, tieňové kvádre by v nej bolo vidno
function lite(g, list) {
  if (cele) return g;
  const p = []; for (const [x, y, z, w, h, d] of list) { const q = new T.BoxGeometry(w, h, d).toNonIndexed().translate(x, y, z); p.push(...q.attributes.position.array); q.dispose(); }
  const n = g.attributes.position.count, m = p.length / 3, o = new T.BufferGeometry(); for (const k in g.attributes) { const a = g.attributes[k], b = new Float32Array((n + m) * a.itemSize); b.set(a.array); if (k === 'position') b.set(p, n * 3); o.setAttribute(k, new T.BufferAttribute(b, a.itemSize)); }
  o.setDrawRange(0, n); o.userData.vis = { start: 0, count: n }; o.userData.sh = { start: n, count: m }; o.computeBoundingSphere(); return o;
}
const built = (f, dl = LM.stone, seed = 1) => { const b = new PB({ dl }); f(b, rng(seed * 131 + 17)); return b.geo(); };
// riedky prstenec: bežný má 576 trojuholníkov, na drobnosti stačí zlomok
const lt = (r, a = TAU) => G('lt' + r + a, () => { const g = new T.TorusGeometry(.5, r, 5, a < 4 ? 10 : 16, a).toNonIndexed(); g.userData.t = { k: 'x' }; return g; });
const S = LM.stone, W = LM.wood, ME = LM.metal, CL = LM.cloth, BO = LM.bone, NO = LM.none;
const M = (col, o = {}) => ({ stone: col, light: dk(col, 1.18), trim: o.trim || dk(col, .8), gold: o.gold || 0xd8b050, iron: 0x3a3030 });

// ---- základné diely ----
const bx = (b, c, x, y, z, w, h, d, ry = 0, l = S, rx = 0, rz = 0, gl = 0) => b.add(box(), c, [x, y, z], [w, h, d], [rx, ry, rz], gl, l);
const cy = (b, c, x, y, z, r, h, l = S, n = 8, t = 1, rx = 0, rz = 0) => b.add(cyl(t, n), c, [x, y, z], [r * 2, h, r * 2], [rx, 0, rz], 0, l);
const bl = (b, c, x, y, z, sx, sy, sz, l = S, gl = 0, d = -2, ry = 0) => b.add(ball(d), c, [x, y, z], [sx, sy, sz], [0, ry, 0], gl, l);
// múr z kvádrov: zubatý vrch, okná v holes = [[x0, x1, y0, y1]]
function wall(b, R, x0, x1, z, h, th, cols, holes = [], jag = .35, y0 = 0, l = S) {
  const rows = Math.ceil(h / .42);
  for (let j = 0; j < rows; j++) {
    const y = y0 + j * .42 + .21; for (let x = x0 - (j % 2) * .4; x < x1 - .05;) {
      const w = R.range(.7, 1.1), a = Math.max(x0, x), e = Math.min(x1, x + w), cx = (a + e) / 2; x += w; if (e - a < .1) continue;
      const top = h * (1 - jag * (.5 + .5 * Math.sin(cx * 1.9 + h * 7)) * (.6 + R() * .6)); if (y - y0 > top) continue;
      let seg = [[a, e]]; for (const q of holes) if (y - y0 > q[2] - .15 && y - y0 < q[3] + .15) seg = seg.flatMap(([m, n]) => n <= q[0] || m >= q[1] ? [[m, n]] : [[m, q[0]], [q[1], n]].filter(v => v[1] - v[0] > .1));
      const c = R.pick(cols), dz = R.range(-.025, .025); for (const [m, n] of seg) bx(b, c, (m + n) / 2, y, z + dz, n - m - .03, .4, th, 0, l);
    }
  }
}
// kanelovaný stĺp s pätkou; h = výška drieku, cap = hlavica
function col(b, x, y, z, h, r, c, cap = true, rz = 0) {
  if (rz) { sc(b, 'shaft', M(c), [x, y, z], [r, h, r]); return; }
  bx(b, dk(c, .85), x, y + .12, z, r * 1.7, .24, r * 1.7); sc(b, 'shaft', M(c), [x, y + .22, z], [r, h, r]);
  if (cap) { cy(b, c, x, y + h + .3, z, r * .55, .16, S, 8, 1.3); bx(b, dk(c, 1.1), x, y + h + .47, z, r * 1.6, .18, r * 1.6); }
}
// valený oblúk: piliere a klenáky
function arch(b, x, y, z, span, sh, th, c, c2, missing = 0, w = .55) {
  const rr = span / 2; for (const s of [-1, 1]) { bx(b, c, x + s * (rr + w / 2), y + sh / 2, z, w, sh, th); bx(b, c2, x + s * (rr + w / 2), y + sh + .07, z, w + .16, .16, th + .14); bx(b, c2, x + s * (rr + w / 2), y + .12, z, w + .2, .26, th + .16); }
  const n = Math.max(7, Math.round(span * 3)); for (let i = 0; i < n - missing; i++) { const a = Math.PI - (i + .5) / n * Math.PI; bx(b, i % 2 ? c : c2, x + Math.cos(a) * (rr + w * .42), y + sh + .12 + Math.sin(a) * (rr + w * .42), z, w * .9, Math.PI * (rr + w * .42) / n * .93, th * (i === (n >> 1) ? 1.15 : 1), 0, S, 0, a); }
}
// strecha zo žliabkovaných škridiel od odkvapu (z1) po hrebeň (z0)
function roof(b, x0, x1, z0, y0, z1, y1, c, c2, hole = 0) {
  const nu = Math.max(8, Math.round((x1 - x0) * 8)); b.sheet((u, v) => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * v + Math.abs(Math.sin(u * nu * Math.PI / 2)) * .07 + (v > .5 && u > 1 - hole ? -(u - 1 + hole) * 1.5 : 0), z0 + (z1 - z0) * v], nu, 4, c, { c2, l: S, th: .03 });
  for (let x = x0; x <= x1; x += .7) bx(b, 0x4a3226, x, (y0 + y1) / 2 - .09, (z0 + z1) / 2, .1, .12, Math.hypot(z1 - z0, y1 - y0), 0, W, Math.atan2(y0 - y1, z1 - z0));
}
// plachta s previsom a pruhmi
function cloth(b, x0, x1, y, z0, z1, drop, c1, c2, l = CL) {
  const n = Math.max(3, Math.round((x1 - x0) / .3)); for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, e = x0 + (x1 - x0) * (i + 1) / n, c = i % 2 ? c1 : c2; b.sheet((u, v) => [a + (e - a) * u, y - drop * v - Math.sin(v * Math.PI) * .09, z0 + (z1 - z0) * v], 1, 5, c, { l }); b.sheet((u, v) => [a + (e - a) * u, y - drop - v * (.16 + .1 * Math.sin(u * Math.PI)), z1 + .01], 2, 1, c, { l }); }
}
const amphora = (b, x, y, z, s, c = 0xa8603a, rz = 0) => { const a = Math.sin(rz), k = Math.cos(rz), at = (h) => [x - a * h * s, y + k * h * s, z]; const p = (h, sx, sy, cc, d = -2) => { const q = at(h); bl(b, cc, q[0], q[1], q[2], sx * s, sy * s, sx * s, NO, 0, d); }; p(.34, .42, .6, c, -1); p(.62, .3, .24, c); p(.8, .16, .24, c); p(.92, .24, .07, dk(c, .7)); for (const sd of [-1, 1]) b.add(lt(.12), dk(c, .8), [x + sd * .15 * s - a * .7 * s, y + k * .7 * s, z], .24 * s, [0, 0, rz], 0, NO); };
// trámy a polená
const beam = (b, c, x, y, z, len, th, ry, rz = 0, l = W) => bx(b, c, x, y, z, len, th, th, ry, l, 0, rz);
const flame = (b, x, y, z, r, h, c = 0xff7a20) => { for (const [ox, oz, k] of [[0, 0, 1], [.14, .08, .65], [-.12, .1, .55], [.02, -.13, .6]]) b.sheet((u, v) => { const a = -u * TAU, q = r * k * Math.sin(Math.min(1, v * .8 + .2) * Math.PI) * (1 + .15 * Math.sin(a * 3 + v * 7 + ox * 30)); return [x + ox + Math.sin(a) * q + Math.sin(v * 3 + ox * 20) * .06 * v, y + v * h * k, z + oz + Math.cos(a) * q]; }, 8, 6, c, { wrap: 1, one: 1, l: LM.fire, glow: 2.4 }); };
// drapovaná socha bez tváre (figúry, bohovia)
function figure(b, x, y, z, h, c, ry = 0) {
  const s = h / 1.8; b.sheet((u, v) => { const a = -u * TAU, r = (.34 - .17 * v + .05 * Math.sin(a * 7) * (1 - v)) * s; return [x + Math.sin(a) * r, y + v * 1.35 * s, z + Math.cos(a) * r * .75]; }, 16, 4, c, { wrap: 1, one: 1, l: S });
  bl(b, c, x, y + 1.34 * s, z, .52 * s, .34 * s, .3 * s); bl(b, c, x, y + 1.66 * s, z, .27 * s, .32 * s, .28 * s);
  for (const sd of [-1, 1]) cy(b, c, x + sd * .29 * s * Math.cos(ry), y + 1.05 * s, z - sd * .29 * s * Math.sin(ry), .06 * s, .65 * s, S, 6, .8, 0, sd * .22);
}

// ---- Pompeje ----
function domus(v) {
  return lite(built((b, R) => {
    const P = v ? [0x8a624e, 0x805a48, 0x926a56] : [0x70625e, 0x665854, 0x7a6a66], red = [0x8a3428, 0x7c2c24];
    wall(b, R, -2.3, 2.3, -1.3, 3.1, .34, P, [[-1.6, -.7, 1.1, 2.3], [.6, 1.5, 0, 2.2]], .3);
    wall(b, R, -2.3, 2.3, -1.11, .9, .06, red, [[.5, 1.6, 0, 1]], .1);
    for (const x of [-2.3, 2.3]) { b.m = new T.Matrix4().makeRotationY(Math.PI / 2).setPosition(x, 0, 0); wall(b, R, -1.3, 1.1, 0, x < 0 ? 2.7 : 1.7, .32, P, [[-.5, .4, 1, 2]], .55); b.m = null; }
    bx(b, 0x5a4a46, 0, -.9, -.2, 4.9, 1.8, 2.7);
    roof(b, -2.4, -.1 + v * .6, -1.55, 3.0, -.1, 2.35, 0xa04a30, 0x7a3020, .3);
    beam(b, 0x2a1c16, .6, 1.2, -.2, 2.9, .17, .5, .55); beam(b, 0x2a1c16, -.7, .5, .5, 2.4, .15, -.4, -.3); beam(b, 0x35221a, 1.2, 2.45, -.9, 2.1, .14, 1.45, .12);
    for (let i = 0; i < 26; i++) bx(b, R.pick([0xa04a30, 0x8c7c78, 0x6a5a56]), R.range(-2, 2), R.range(.02, .2), R.range(-.6, 1.3), R.range(.12, .4), R.range(.06, .2), R.range(.12, .35), R() * 3, S, R.range(-.4, .4));
    bl(b, 0x2a201c, -.9, .05, .2, 2, .45, 1.6, S); for (let i = 0; i < 7; i++) bl(b, 0xff6a18, -.9 + R.range(-.7, .7), .22, .2 + R.range(-.5, .5), .12, .07, .12, NO, 1.8, -2);
    amphora(b, 1.8, 0, .7, 1); amphora(b, 1.35, .14, 1.05, .9, 0xb87048, 1.4);
  }, S, 3 + v), [[0, 1.3, -1.3, 4.6, 2.6, .34], [-2.3, 1.1, -.1, .32, 2.2, 2.4], [2.3, .6, -.1, .32, 1.2, 2.4], [-1.2, 2.75, -.8, 2.3, .12, 1.4]]);
}
const odliatky = (v) => built((b, R) => {
  const c = 0xbdb4ac, c2 = 0xa59c96; bl(b, 0x6a6264, 0, -.1, 0, 2.5, .34, 1.8);
  const body = (x, z, ry, curl) => { const ca = Math.cos(ry), sa = Math.sin(ry), at = (l, w, y) => [x + ca * l + sa * w, y, z - sa * l + ca * w]; const p = (l, w, y, sx, sy, sz, cc = c) => { const q = at(l, w, y); b.add(ball(0), cc, q, [sx, sy, sz], [0, ry, 0], 0, S); };
    p(0, 0, .19, .62, .28, .34); p(.33, .02, .22, .42, .3, .36, c2); p(.66, curl * .1, .24, .24, .24, .24); p(-.36, curl * .08, .14, .5, .19, .2); p(-.72, curl * .32, .12, .42, .15, .15, c2); p(-.3, -curl * .22, .13, .46, .16, .16); p(.3, .26 * curl, .13, .13, .13, .42, c2); p(.55, .34 * curl, .12, .36, .11, .12); };
  if (v === 0) { body(-.1, -.3, .25, 1); body(.15, .35, 2.9, -.6); }
  else if (v === 1) { body(.2, .1, -.7, 1); figure(b, -.65, -.45, -.25, 1.5, c2, .5); }
  else { figure(b, -.3, -.15, 0, 1.45, c); figure(b, .25, -.3, .12, 1.25, c2); body(.3, .55, .1, -1); }
  for (let i = 0; i < 8; i++) bl(b, 0x756c6c, R.range(-1.2, 1.2), .03, R.range(-.8, .8), R.range(.2, .5), R.range(.08, .2), R.range(.2, .5), S, 0, -2);
}, S, 11 + v);
const forum = () => built((b, R) => {
  const c = 0x8c8078; bx(b, 0x605450, 0, -.2, 0, 6.4, .6, 1.8); bx(b, 0x6c605a, 0, -1.2, 0, 6, 1.6, 1.5); bx(b, 0x726660, 0, .14, .1, 6.2, .14, 1.4);
  for (let i = 0; i < 4; i++) { const x = -2.5 + i * 1.66, h = [3.2, 3.2, 1.9, 1.1][i]; col(b, x, .2, -.1, h, .72, c, i < 2); }
  bx(b, c, -1.68, 3.9, -.1, 2.6, .42, .8); bx(b, 0x8a3428, -1.68, 4.2, -.1, 2.4, .18, .7); bx(b, c, -2.2, 4.45, -.1, 1.3, .32, .95, 0, S, 0, .06);
  col(b, .9, .42, .72, 2, .55, c, false, 1); b.m = new T.Matrix4().makeRotationZ(Math.PI / 2).setPosition(2.9, .42, .8); sc(b, 'shaft', M(c), [0, 0, 0], [.6, 1.7, .6]); b.m = null;
  for (let i = 0; i < 9; i++) bx(b, R.pick([c, 0x8c7e76, 0x6a5e58]), R.range(.2, 3), R.range(.25, .4), R.range(.1, .7), R.range(.2, .5), R.range(.18, .35), R.range(.2, .45), R() * 3, S, R.range(-.5, .5));
}, S, 21);
const obluk = () => built((b, R) => {
  const c = 0x827470, c2 = 0x948680; arch(b, 0, 0, 0, 2.5, 2.6, 1.15, c, c2, 0, .85);
  bx(b, c2, 0, 4.82, 0, 4.6, .24, 1.4); wall(b, R, -2.1, 2.1, 0, 1.05, 1.05, [c, 0x968680], [], .75, 4.94);
  bx(b, 0x6a5450, 0, 4.55, .6, 1.8, .34, .08); for (let i = 0; i < 5; i++) bx(b, 0xc89848, -.68 + i * .34, 4.55, .66, .14, .18, .03, 0, ME);
  for (const s of [-1, 1]) { col(b, s * 2.02, .1, .72, 2.55, .42, c2); bx(b, c, s * 1.7, -1, 0, 1.3, 2, 1.4); }
  for (let i = 0; i < 12; i++) bx(b, R.pick([c, c2, 0x6a5e58]), R.range(-2.6, 2.6), R.range(0, .2), R.range(.8, 1.7), R.range(.2, .7), R.range(.15, .4), R.range(.2, .5), R() * 3, S, R.range(-.3, .3));
}, S, 31);
const pult = () => built((b, R) => {
  const red = 0x7a3226, m = 0x9a8e86; bx(b, red, 0, .45, 0, 2.5, .9, .7); bx(b, m, 0, .96, 0, 2.66, .12, .86); bx(b, red, -1.05, .45, -.7, .5, .9, .8); bx(b, m, -1.05, .96, -.7, .66, .12, .9);
  for (let i = 0; i < 3; i++) { cy(b, 0x3a2a24, -.55 + i * .7, 1.04, .02, .24, .06, NO, 8); cy(b, 0x1a100c, -.55 + i * .7, 1.075, .02, .17, .02, NO, 8); }
  for (let i = 0; i < 9; i++) bx(b, R.pick([0xc89848, 0x3f6a6a, 0xd8ccc0]), -1 + i * .25, .45 + (i % 2) * .16, .36, .17, .17, .03, 0, S);
  wall(b, R, -1.6, 1.6, -1.35, 1.9, .26, [0xa89088, 0x98807a], [], .7);
  amphora(b, 1.55, 0, -.4, 1.15); amphora(b, 1.75, 0, .2, .95, 0xb87048); amphora(b, -1.7, .16, .5, 1, 0x9a5838, -1.35); amphora(b, .9, 1.02, -.05, .55);
  for (let i = 0; i < 9; i++) bl(b, R.pick([0xa8603a, 0x8a4a30]), R.range(.4, 1.9), .03, R.range(.5, 1), .16, .05, .12, NO, 0, -2, R() * 6);
}, S, 41);
const ohen = () => built((b, R) => {
  bl(b, 0x2c2220, 0, -.05, 0, 1.9, .5, 1.6); for (let i = 0; i < 8; i++) { const a = i * 2.4; beam(b, i % 3 ? 0x241610 : 0x3a2418, Math.sin(a) * .3, .18 + i * .05, Math.cos(a) * .3, R.range(1, 1.9), .13, a, R.range(-.4, .4)); }
  for (let i = 0; i < 14; i++) bl(b, 0xff6a18, R.range(-.6, .6), R.range(.12, .28), R.range(-.55, .55), .13, .08, .13, NO, 2, -2); flame(b, -.2, .2, .1, .22, .85); flame(b, .4, .15, -.2, .16, .55);
}, W, 51);
const lavopad = () => built((b, R) => {
  for (let i = 0; i < 7; i++) { const x = (i - 3) * .55, h = 3.6 - Math.abs(i - 3) * .55 + R() * .7, z = -.55 - (i % 2) * .3; b.sheet((u, v) => { const a = -u * TAU, r = (.66 - v * v * .5) * (1 + .22 * Math.sin(a * 3 + v * 11 + i * 2) + .12 * Math.sin(a * 5 - v * 23 + i)); return [x + Math.sin(a) * r * (1 + (1 - v) * .35), -12 + v * (h + 12), z + Math.cos(a) * r]; }, 9, 9, R.pick([0x3a2e2c, 0x4a3a36]), { wrap: 1, one: 1, l: S, th: 0 }); }
  for (const s of [-1, 1]) bl(b, 0x2a201e, s * .55, 2.9, .05, .5, .8, .6);
}, S, 61);
const popol = (v) => built((b, R) => { // popol a črepy naplocho
  for (let i = 0; i < 9; i++) bl(b, R.pick([0x4a4240, 0x554c48, 0x3a3432]), R.range(-.7, .7), 0, R.range(-.7, .7), R.range(.15, .4), R.range(.03, .07), R.range(.12, .35), S, 0, -2, R() * 6);
  for (let i = 0; i < 10; i++) bx(b, v ? R.pick([0xa04a30, 0x8a3a26]) : R.pick([0x2a1c16, 0x3a2820]), R.range(-.9, .9), .035, R.range(-.9, .9), v ? .2 : R.range(.3, .8), .035, v ? .14 : .08, R() * 6, v ? S : W);
}, S, 71 + v);
// ---- háj Diany ----
const tholos = () => lite(built((b, R) => {
  const c = 0xb8c4d4, c2 = 0x8c96a8; cy(b, c2, 0, -.55, 0, 2.55, 1.5, S, 16); cy(b, c, 0, .28, 0, 2.3, .18, S, 16); cy(b, c2, 0, .1, 0, 2.55, .2, S, 16);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + .39, x = Math.sin(a) * 1.9, z = Math.cos(a) * 1.9, broken = i === 1 || i === 2, front = i === 0 || i === 7; col(b, x, .36, z, broken ? (i === 1 ? .8 : 1.7) : front ? 2.5 : 2.5, .46, c, !broken); }
  for (let i = 0; i < 8; i++) { if (i >= 0 && i <= 2) continue; const a = (i + .5) / 8 * TAU + .39; bx(b, c, Math.sin(a) * 1.76, 3.46, Math.cos(a) * 1.76, 1.55, .3, .55, a); bx(b, c2, Math.sin(a) * 1.78, 3.68, Math.cos(a) * 1.78, 1.65, .14, .7, a); }
  const dome = (a, q) => [Math.sin(a) * Math.cos(q) * 1.95, 3.72 + Math.sin(q) * .8, Math.cos(a) * Math.cos(q) * 1.95];
  b.sheet((u, v) => dome(2.7 + u * 3, v * (1.05 - .5 * Math.abs(Math.sin(u * 9)) * u)), 16, 5, 0x8aa8a4, { l: S, c2: 0xa4c0bc, th: .04 });
  for (let i = 0; i < 6; i++) b.sheet((u, v) => dome(2.7 + i * .6 + (u - .5) * .07, v * 1.35), 1, 7, 0xc0cad6, { l: S, th: .09 });
  bx(b, c2, 0, .62, -.3, .9, .5, .6); figure(b, 0, .86, -.3, 1.5, 0xd4dcea); b.add(tor(.09, Math.PI * 1.25), 0xcfe0ff, [0, 2.55, -.3], .55, [0, 0, -2.5], 1.6, NO);
  for (let i = 0; i < 6; i++) bx(b, c, R.range(1, 2.8), .1, R.range(1.4, 2.8), R.range(.25, .6), R.range(.2, .4), R.range(.25, .5), R() * 3, S, R.range(-.4, .4));
}, S, 81), [...[0, 3, 4, 5, 6, 7].map(i => [Math.sin(i / 8 * TAU + .39) * 1.9, 1.7, Math.cos(i / 8 * TAU + .39) * 1.9, .4, 2.8, .4]), [-1.1, 3.55, -.9, 2.2, .3, 1.6], [0, .1, 0, 3.6, .4, 3.6]]);
const oltar = () => built((b, R) => {
  const c = 0x98a2b4, wd = 0x5a4632; bx(b, c, 0, -.3, 0, 2.2, .9, 1.5); bx(b, 0xb4bece, 0, .25, 0, 1.7, .24, 1.05); bx(b, c, 0, .6, 0, 1.3, .5, .72); bx(b, 0xc4ceda, 0, .92, 0, 1.55, .16, .9);
  b.add(tor(.13, Math.PI * 1.3), 0xd8e8ff, [0, 1.62, -.18], 1.05, [0, 0, -2.6], 1.5, NO);
  for (const s of [-1, 1]) { cy(b, c, s * .55, 1.12, .12, .09, .24, ME, 6, 1.4); flame(b, s * .55, 1.24, .12, .09, .34, 0x9ac8ff); }
  for (let i = 0; i < 5; i++) bl(b, R.pick([0xa83a40, 0xd8b050, 0x7a4a80]), -.25 + i * .12, 1.06, .18 + R.range(-.1, .1), .13, .12, .13, NO);
  bx(b, 0x8a2a30, 0, 1.01, .16, .55, .03, .7, 0, CL); bx(b, 0x8a2a30, 0, .78, .47, .55, .45, .03, 0, CL);
  for (const s of [-1, 1]) { cy(b, wd, s * 1.35, .9, -.1, .07, 1.9, W, 6); bl(b, 0xd8d0b8, s * 1.35, 1.98, -.02, .26, .34, .24, BO); for (const q of [-1, 1]) { beam(b, 0xc8bc9c, s * 1.35 + q * .26, 2.28, -.05, .55, .055, 0, q * .8, BO); beam(b, 0xc8bc9c, s * 1.35 + q * .42, 2.55, -.05, .3, .045, 0, q * 1.35, BO); beam(b, 0xc8bc9c, s * 1.35 + q * .2, 2.45, -.05, .26, .04, 0, q * 1.5, BO); } }
}, S, 91);
const tabor = (v) => built((b, R) => { // lovecký prístrešok s kožami
  const wd = 0x6a5038; for (const s of [-1, 1]) for (const z of [-.8, .8]) cy(b, wd, s * 1.3, z < 0 ? .8 : .45, z, .075, z < 0 ? 2.6 : 1.9, W, 6);
  b.sheet((u, q) => [-1.5 + u * 3, 2.05 - q * .7 - Math.sin(u * Math.PI) * .14 - Math.sin(q * Math.PI) * .08, -.95 + q * 1.9], 8, 5, v ? 0x9a7a54 : 0x6a7a5a, { l: LM.fur, c2: v ? 0x7a5a3c : 0x54634a });
  beam(b, wd, 0, 1.0, -.82, 2.7, .09, 0); for (let i = 0; i < 3; i++) b.sheet((u, q) => [-1.05 + i * .8 + u * .55 + Math.sin(q * 3 + i) * .04, 1.0 - q * (.75 - .1 * Math.sin(u * Math.PI)), -.78], 3, 4, R.pick([0x8a6440, 0x70523a, 0xa08860]), { l: LM.fur });
  for (let i = 0; i < 4; i++) { beam(b, 0x5a4430, 1.65 + i * .09, .75, .2 + i * .12, 1.7, .045, 0, 1.45 + i * .04); b.add(cone(4), 0xc0c8d0, [1.55 + i * .09, 1.66, .2 + i * .12], [.1, .24, .05], [0, 0, .1], 0, ME); }
  bx(b, wd, -.4, .24, -.1, 1.1, .46, .6, .2, W); bl(b, 0x8a7a5a, .6, .2, .3, .6, .42, .5, CL); for (let i = 0; i < 4; i++) beam(b, wd, -1.9, .14 + i * .14, .55, .9 - i * .1, .15, 1.3 + R() * .2);
}, W, 101 + v);
const mostik = () => built((b, R) => { // drevené mólo s lampášom; vrch v y = .35, vybieha do +z od brehu
  const wd = 0x6a5236; for (let i = 0; i < 13; i++) bx(b, R.pick([0x7a603e, 0x6a5236, 0x5c482e]), R.range(-.05, .05), .32 + R.range(-.02, .02), -i * .34, 1.7, .09, .3, R.range(-.04, .04), W);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) cy(b, wd, s * .9, -.6, -.2 - i * 1.3, .11, 2.4 + (i % 2) * .2, W, 6);
  for (const s of [-1, 1]) beam(b, wd, s * .72, .2, -2.1, 4.4, .13, Math.PI / 2);
  cy(b, wd, -.9, 1, -4.1, .09, 1.7, W, 6); beam(b, wd, -.65, 1.82, -4.1, .6, .07, 0); bx(b, 0x3a3030, -.4, 1.52, -4.1, .24, .36, .24, 0, ME); bx(b, 0xffd080, -.4, 1.52, -4.1, .18, .26, .26, 0, NO, 0, 0, 2.2); bx(b, 0xffd080, -.4, 1.52, -4.1, .26, .26, .18, 0, NO, 0, 0, 2.2);
  cy(b, 0xc4b088, .9, .5, -4.1, .16, .22, CL, 8); amphora(b, .55, .36, -3.6, .7);
}, W, 111);
const galera = () => built((b, R) => { // potopená cisárska loď z jazera Nemi
  const wd = 0x54402c, wd2 = 0x6e5438, br = 0x4c8a7a, gold = 0xc89848;
  for (const s of [-1, 1]) b.sheet((u, v) => { const t = u * 2 - 1, k = Math.sqrt(Math.max(0, 1 - t * t * t * t)); return [t * 3.8, .12 + v * (1.05 + t * t * .7), s * k * (.55 + v * .85)]; }, 22, 4, wd, { l: W, c2: wd2, th: .05 });
  for (const q of [.55, 1]) for (const s of [-1, 1]) for (let i = 0; i < 11; i++) { const t = (i - 5) / 5.6, k = Math.sqrt(1 - t * t * t * t); bx(b, q > .7 ? gold : 0x8a3428, t * 3.8, .14 + q * (1.05 + t * t * .7), s * (k * (.55 + q * .85) + .05), .72, .11, .09, Math.atan2(s * 2 * t * t * t * 1.4 / k, 3.8), q > .7 ? ME : W); }
  for (let i = 0; i < 8; i++) bx(b, wd, -2.8 + i * .8, .78, 0, .62, .08, 2.1 - Math.abs(i - 3.5) * .2, 0, W, 0, i === 5 ? .2 : 0);
  cy(b, wd2, -.5, 2.3, 0, .12, 3.2, W, 8, .7, 0, -.22); beam(b, wd2, -.25, 3.2, 0, 2.2, .1, Math.PI / 2 - .2, .12);
  b.sheet((u, v) => [-.25 + .05 + Math.sin(v * 2) * .25, 3.15 - v * (1.6 - .5 * Math.sin(u * 9) * Math.sin(u * 9)) , (u - .5) * 2], 10, 5, 0xc8bca0, { l: CL });
  b.sheet((u, v) => [3.75 + Math.sin(v * 2.6) * .5, 1.6 + v * 1.35 - v * v * .25, (u - .5) * .18 * (1 - v)], 2, 8, gold, { l: ME, th: .06 }); bl(b, gold, 4.1, 2.9, 0, .34, .3, .26, ME);
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { bl(b, br, -2 + i * 1.7, .9, s * 1.33, .34, .36, .26, ME); b.add(lt(.14), gold, [-2 + i * 1.7, .78, s * 1.46], .24, [0, 0, 0], 0, ME); }
  for (let i = 0; i < 4; i++) beam(b, wd, -2.4 + i * 1.3, .25, 1.9, 1.8, .07, -1.25, -.25);
}, W, 121);
const akvadukt = (dry) => lite(built((b, R) => {
  const c = dry ? 0xc4a886 : 0x98a0aa, c2 = dry ? 0xd8c4a4 : 0xb0b8c4;
  for (let i = 0; i < 3; i++) { const x = (i - 1) * 2.75; arch(b, x, .3, 0, 2.15, 2.1, .9, c, c2, 0, .3); for (const s of [-1, 1]) bx(b, c, x + s * 1.22, -1, 0, .66, 2.8, 1.05); }
  bx(b, c2, 0, 4.05, 0, 8.4, .26, 1.15); for (const s of [-1, 1]) wall(b, R, -4.2, s > 0 ? 2.4 : 4.2, s * .42, .7, .24, [c, c2], [], .2, 4.18);
  wall(b, R, -4.3, -3.6, 0, 3.8, .95, [c], [], .1, .2); wall(b, R, 3.6, 4.3, 0, 3.2, .95, [c], [], .4, .2);
  if (!dry) bx(b, 0x6ac8d8, -.9, 4.35, 0, 6.4, .06, .6, 0, LM.crystal, 0, 0, .6);
  for (let i = 0; i < 14; i++) bx(b, R.pick([c, c2]), R.range(1.5, 5), R.range(0, .25), R.range(-1, 1), R.range(.25, .7), R.range(.18, .4), R.range(.25, .6), R() * 3, S, R.range(-.5, .5));
}, S, 131), [...[-3.95, -1.37, 1.37, 3.95].map(x => [x, 1.3, 0, .66, 3, .9]), [0, 3.75, 0, 8.4, .9, 1.1]]);
const paprad = (tint) => built((b, R) => {
  for (let i = 0; i < 9; i++) { const a = i * 2.39996, L = R.range(.55, .95), ca = Math.sin(a), sa = Math.cos(a), H = R.range(.35, .7); b.sheet((u, v) => { const r = v * L, w = .14 * Math.sin(Math.PI * Math.min(1, v * .9 + .08)) * (1 - .35 * Math.abs(Math.sin(v * 22))) * (u * 2 - 1); return [ca * r - sa * w, Math.sin(v * 2.2) * H, sa * r + ca * w]; }, 2, 9, R.pick([tint, dk(tint, 1.25), dk(tint, .8)]), { l: NO, one: 1, c2: dk(tint, 1.4) }); }
}, NO, 141);
const lekna = () => built((b, R) => {
  for (let i = 0; i < 8; i++) { const x = R.range(-1.4, 1.4), z = R.range(-1.4, 1.4), r = R.range(.18, .4), a0 = R() * 6; b.sheet((u, v) => { const a = a0 + u * 5.6; return [x + Math.sin(a) * r * v, .02 + v * v * .03, z + Math.cos(a) * r * v]; }, 10, 1, R.pick([0x3a7a52, 0x4a8a5c, 0x2f6a48]), { l: NO, one: 1 }); if (i % 3 === 0) { bl(b, 0xd8dce8, x, .07, z, .15, .08, .15, NO, 0, -2); bl(b, 0xd8b860, x, .12, z, .06, .05, .06, NO, 0, -3); } }
}, NO, 151);
const kmen = () => built((b, R) => {
  const c = 0x5a4634; cy(b, c, 0, .26, 0, .28, 2.9, LM.wood, 8, .8, 0, Math.PI / 2); for (const s of [-1, 1]) cy(b, 0x9a8060, s * 1.46, .26, 0, s < 0 ? .25 : .2, .04, W, 8, 1, 0, Math.PI / 2); beam(b, c, .5, .55, .25, .9, .13, -1, .6); beam(b, c, -.8, .5, -.2, .6, .1, 1.3, .9);
  for (let i = 0; i < 12; i++) bl(b, R.pick([0x4a7a48, 0x5c8a50]), R.range(-1.2, 1.2), .5 - R() * .1, R.range(-.15, .2), R.range(.2, .5), .1, .25, NO, 0, -2, R() * 6);
  for (let i = 0; i < 6; i++) { const x = R.range(-1.2, 1.2), h = R.range(.12, .3); cy(b, 0xd8d0c0, x, h / 2, .42, .035, h, NO, 4); bl(b, 0x9ad0ff, x, h, .42, .18, .09, .18, NO, 1.2, -1); }
}, W, 161);
// ---- Fórum tisícich brán ----
const brana = (v) => built((b, R) => {
  const c = v ? 0x8a7ca0 : 0xc0b2bc, c2 = v ? 0x6e6088 : 0x9c8ea0, pc = v ? 0xffc060 : 0xb060ff;
  bx(b, c2, 0, -.15, 0, 3.8, .7, 1.4); bx(b, c, 0, .28, 0, 3.4, .18, 1.2);
  arch(b, 0, .35, 0, 1.9, 2.3, .7, c, c2, 0, .55);
  b.sheet((u, q) => { const x = (u - .5) * 1.92; return [x, .38 + q * (2.3 + Math.sqrt(Math.max(0, .92 - x * x))), 0]; }, 12, 8, pc, { l: LM.portal, glow: 1.25, th: .012 });
  bx(b, c2, 0, 4.2, 0, 3.3, .26, .9); b.tri3([-1.55, 4.33, .3], [1.55, 4.33, .3], [0, 5.05, .3], c); b.tri3([1.55, 4.33, -.3], [-1.55, 4.33, -.3], [0, 5.05, -.3], c);
  for (const s of [-1, 1]) { beam(b, c2, s * .82, 4.72, 0, 1.75, .14, 0, -s * .43, S); col(b, s * 1.55, .36, .5, 2.45, .34, c); }
  b.add(lt(.14), 0xd8a848, [0, 4.6, .33], .36, [0, 0, 0], .5, ME); bl(b, pc, 0, 4.6, .33, .16, .16, .1, NO, 2.6);
}, S, 171 + v);
const janus = () => built((b, R) => {
  const c = 0xc8bcc4, c2 = 0x8c7e98, g = 0xd8a848; bx(b, c2, 0, -.2, 0, 1.6, .8, 1.6); bx(b, c, 0, .35, 0, 1.25, .3, 1.25); bx(b, c, 0, 1.4, 0, .8, 1.8, .66); bx(b, c2, 0, 2.38, 0, 1.0, .18, .86);
  cy(b, c, 0, 2.62, 0, .22, .32, S, 8); bl(b, c, 0, 3.06, 0, .66, .7, .6);
  for (const s of [-1, 1]) { const Z = s * .29; bl(b, c, 0, 3.0, Z, .4, .5, .16); bl(b, c, 0, 3.04, s * .39, .09, .2, .12); bx(b, c, 0, 3.16, s * .37, .36, .07, .09); for (const q of [-1, 1]) bl(b, 0xffc860, q * .09, 3.09, s * .365, .07, .045, .05, NO, 2.4, -1); bl(b, c2, 0, 2.77, s * .31, .34, .34, .18); }
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; bl(b, g, Math.sin(a) * .34, 3.37, Math.cos(a) * .32, .15, .15, .15, ME, 0, -1); }
  bx(b, g, 0, 1.55, .35, .09, .9, .04, 0, ME); b.add(lt(.14), g, [0, 2.1, .35], .28, [0, 0, 0], .4, ME); bx(b, g, .1, 1.2, .35, .18, .09, .04, 0, ME);
}, S, 181);
const kluc = () => built((b, R) => { // obrovský kľúč zapichnutý do skaly
  const g = 0xd8a848; b.m = new T.Matrix4().makeRotationZ(.22);
  cy(b, g, 0, 2.2, 0, .22, 4.2, ME, 8); for (const y of [.9, 3.5, 4.1]) cy(b, dk(g, .75), 0, y, 0, .32, .18, ME, 8);
  b.add(tor(.11), g, [0, 5.05, 0], 1.75, [0, 0, 0], 0, ME); b.add(tor(.08), dk(g, .8), [0, 5.05, 0], 1.05, [0, 0, 0], 0, ME); bl(b, 0xb060ff, 0, 5.05, 0, .42, .42, .24, NO, 2.4);
  for (const [y, w] of [[.45, 1.0], [.95, .6], [1.4, .85]]) bx(b, g, w / 2 + .1, y, 0, w, .28, .2, 0, ME);
  b.m = null; for (let i = 0; i < 8; i++) b.add(cyl(.6, 5), R.pick([0x6e6288, 0x8a7c9c]), [R.range(-.7, .7), .1, R.range(-.6, .6)], [R.range(.4, .9), R.range(.6, 1.4), R.range(.4, .9)], [R.range(-.4, .4), R() * 3, R.range(-.4, .4)], 0, S);
}, ME, 191);
const rostra = () => built((b, R) => {
  const c = 0xbcb0bc, br = 0xb08848; bx(b, 0x8c7e98, 0, -.25, 0, 4.2, .9, 1.7); bx(b, c, 0, .72, 0, 3.8, 1.04, 1.4); bx(b, 0x8c7e98, 0, 1.3, 0, 4.1, .16, 1.65);
  for (let i = 0; i < 3; i++) { const x = -1.25 + i * 1.25; bx(b, br, x, .68, .84, .3, .3, .36, 0, ME); b.add(cone(4), br, [x, .62, 1.18], [.26, .5, .16], [Math.PI / 2, 0, 0], 0, ME); for (const s of [-1, 1]) { beam(b, br, x + s * .24, .82, .88, .36, .08, -s * .6, s * .35, ME); } b.add(lt(.14, Math.PI), br, [x, .9, .9], .42, [0, 0, 0], 0, ME); }
  for (let i = 0; i < 11; i++) { const x = -1.85 + i * .37; cy(b, c, x, 1.62, .7, .055, .5, S, 6); } bx(b, c, 0, 1.92, .7, 3.95, .1, .16);
  col(b, -1.5, 1.38, -.3, 2.2, .42, c); col(b, 1.5, 1.38, -.3, 1.2, .42, c, false);
  figure(b, .1, 1.38, -.3, 1.65, 0xd8ccd4); b.add(cone(4), br, [-1.5, 4.45, -.3], [.9, .5, .3], [0, 0, 0], 0, ME); bl(b, br, -1.5, 4.8, -.3, .22, .34, .22, ME);
}, S, 201);
const kolonada = () => built((b, R) => {
  const c = 0xc4b8c4; bx(b, 0x8c7e98, 0, -.2, 0, 6.2, .5, 1.7); bx(b, c, 0, .12, 0, 6, .16, 1.5);
  for (let i = 0; i < 5; i++) { const x = -2.6 + i * 1.3, h = i === 3 ? 1.3 : 2.8; col(b, x, .16, 0, h, .5, c, i !== 3); }
  bx(b, c, -1.3, 3.5, 0, 3.1, .3, .65); bx(b, 0xd8a848, -1.3, 3.7, 0, 3.1, .1, .7, 0, ME); bx(b, c, -1.3, 3.88, 0, 3.3, .24, .8); bx(b, c, 2.6, 3.5, 0, .9, .3, .65, 0, S, 0, -.12);
  for (let i = 0; i < 4; i++) bx(b, c, R.range(.2, 2.6), .35, R.range(.4, 1), R.range(.3, .7), .3, .4, R() * 3, S, R.range(-.4, .4));
}, S, 211);
const ostrov = (cl, v) => built((b, R) => { // odtrhnutý kus sveta vznášajúci sa vo vesmíre
  const c = cl[0], c2 = cl[1]; b.sheet((u, q) => { const a = -u * TAU, r = 2.4 * (1 - q * q * .92) * (1 + .22 * Math.sin(a * 3 + v * 2 + q * 5) + .12 * Math.sin(a * 7 + q * 11)); return [Math.sin(a) * r, -q * (3.2 + .8 * Math.sin(a * 2 + v)) - .1, Math.cos(a) * r]; }, 18, 6, c, { wrap: 1, one: 1, l: S, c2: c });
  cy(b, c2, 0, -.14, 0, 2.3, .28, S, 16); cy(b, c, 0, .02, 0, 1.9, .1, S, 16);
  if (v === 0) { for (const [x, z, h] of [[-1, -.6, 2.6], [.2, -1.1, 2.6], [1.3, -.4, 1.2]]) col(b, x, .05, z, h, .44, c2, h > 2); bx(b, c2, -.4, 3.2, -.85, 1.9, .28, .6, .4); }
  else if (v === 1) { arch(b, 0, .05, -.3, 1.5, 1.8, .6, c2, c, 0, .45); b.sheet((u, q) => [(u - .5) * 1.5, .1 + q * 2.4, -.3], 6, 6, 0xb060ff, { l: LM.portal, glow: 1.3 }); }
  else { for (let i = 0; i < 6; i++) bx(b, c2, -.8 + i * .32, .1 + i * .2, .5 - i * .3, 1.2, .2, .42, .3); col(b, 1.2, .05, -.8, 1.6, .44, c2, false); }
}, S, 221 + v);
// ---- Koloseum ----
const stan = (v) => built((b, R) => { // stan légie so štítmi a kopijami
  const c = v ? 0xc4a478 : 0xa87c58, c2 = dk(c, .8), red = 0x9a2a20;
  for (const s of [-1, 1]) { b.sheet((u, q) => [s * (.08 + q * 1.4), 2.05 - q * 1.55 - Math.sin(q * Math.PI) * .1 * (1 + Math.sin(u * 9) * .4), -1.3 + u * 2.6], 8, 5, c, { l: CL, c2 }); b.sheet((u, q) => [s * 1.48, .5 - q * .6, -1.3 + u * 2.6], 3, 1, c2, { l: CL }); }
  b.tri3([-1.48, .5, -1.3], [1.48, .5, -1.3], [0, 2.05, -1.3], c2); b.tri3([1.48, .5, -1.3], [0, 2.05, -1.3], [-1.48, .5, -1.3], c2); b.tri3([1.48, .5, -1.3], [-1.48, .5, -1.3], [-1.48, -.2, -1.3], c2);
  for (const s of [-1, 1]) b.tri3([s * 1.48, .5, 1.28], [s * .5, -.05, 1.3], [s * .07, 2.02, 1.3], c);
  b.tri3([-1.4, -.1, -1.28], [1.4, -.1, -1.28], [0, 1.9, -1.28], 0x2a1810);
  beam(b, 0x5a3a20, 0, 2.1, 0, 2.9, .09, Math.PI / 2); for (const z of [-1.36, 1.36]) { cy(b, 0x5a3a20, 0, 1, z, .06, 2.3, W, 6); b.add(cone(5), 0xd8b050, [0, 2.26, z], [.14, .24, .14], [0, 0, 0], .2, ME); }
  for (let i = 0; i < 3; i++) sc(b, 'scutum', { cloth: red, trim: 0xd8b050, gold: 0xd8b050 }, [1.8, .42, -.8 + i * .75], .95, 0, ME);
  for (let i = 0; i < 3; i++) { beam(b, 0x6a4a2a, -1.85 + (i - 1) * .05, 1, .4 + (i - 1) * .24, 2.1, .05, 0, 1.45 + (i - 1) * .14); b.add(cone(4), 0xc0c8d0, [-1.73 + i * .02, 2.15, .4 + (i - 1) * .24], [.11, .28, .05], [0, 0, -.12], 0, ME); }
  bx(b, 0x6a4a2a, -1.8, .2, -.75, .7, .4, .5, .3, W);
}, CL, 241 + v);
const ohnisko = () => built((b, R) => {
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; bl(b, 0x8a7a68, Math.sin(a) * .5, .06, Math.cos(a) * .5, .3, .22, .26, S, 0, -1, a); }
  for (let i = 0; i < 4; i++) beam(b, 0x3a2416, Math.sin(i * 1.6) * .14, .2, Math.cos(i * 1.6) * .14, .75, .1, i * 1.6 + 1.57, .45); flame(b, 0, .12, 0, .26, .95);
  for (const [x, z, a] of [[-1.3, .2, 1.4], [1.1, -.8, -.7]]) cy(b, 0x6a4a2a, x, .2, z, .2, 1.3, W, 8, 1, Math.PI / 2, 0);
  cy(b, 0x4a4a52, 0, 1.15, 0, .02, 1.4, ME, 4, 1, 0, Math.PI / 2); for (const s of [-1, 1]) beam(b, 0x4a3020, s * .7, .55, 0, 1.25, .06, 0, Math.PI / 2 - s * .08); bl(b, 0x3a3438, 0, .9, 0, .44, .36, .44, ME);
}, W, 251);
const balista = () => built((b, R) => {
  const wd = 0x7a5630, ir = 0x5a5a62; for (const s of [-1, 1]) { beam(b, wd, s * .55, .14, 0, 2.3, .2, Math.PI / 2); b.add(lt(.12), wd, [s * .74, .38, -.6], [.76, .76, .9], [0, Math.PI / 2, 0], 0, W); for (let i = 0; i < 3; i++) beam(b, wd, s * .74, .38, -.6, .72, .06, Math.PI / 2, i * TAU / 6); }
  beam(b, wd, 0, .38, -.6, 1.7, .09, 0); cy(b, wd, 0, .7, .1, .14, 1.1, W, 8); beam(b, wd, 0, 1.35, 0, 2.4, .22, Math.PI / 2, 0); bx(b, dk(wd, .8), 0, 1.5, .9, 1.3, .52, .34, 0, W);
  for (const s of [-1, 1]) { cy(b, 0xc4b088, s * .45, 1.5, .9, .13, .62, CL, 8); cy(b, ir, s * .45, 1.84, .9, .16, .08, ME, 8); beam(b, wd, s * .95, 1.5, .72, 1.1, .11, s * .42); beam(b, 0xd8ccb0, s * .76, 1.5, .1, 1.75, .025, -s * 1.02, 0, CL); }
  beam(b, ir, 0, 1.52, .25, 2, .06, Math.PI / 2, 0, ME); b.add(cone(4), 0xc0c8d0, [0, 1.52, 1.36], [.15, .34, .15], [Math.PI / 2, 0, 0], 0, ME);
  for (let i = 0; i < 4; i++) bl(b, 0x8a7a68, 1.25 + (i % 2) * .34, .18 + (i === 3 ? .3 : 0), -.2 + (i % 3) * .3, .36, .36, .36, S);
}, W, 261);
const tropaion = () => built((b, R) => { // víťazný stĺp so zbrojou porazených
  const wd = 0x6a4a2a, br = 0xc89848; bx(b, 0xa88c6c, 0, -.3, 0, 1.6, 1.1, 1.6); bx(b, 0xc4a882, 0, .36, 0, 1.2, .24, 1.2); cy(b, wd, 0, 1.7, 0, .11, 2.6, W, 8); beam(b, wd, 0, 2.55, 0, 1.5, .1, 0);
  bl(b, br, 0, 2.35, 0, .7, .8, .46, ME); bl(b, br, 0, 2.98, 0, .4, .4, .4, ME); bx(b, 0x9a2a20, 0, 3.26, -.02, .08, .24, .46, 0, CL);
  for (let i = 0; i < 6; i++) bx(b, 0x7a5434, -.25 + i * .1, 1.83, .14, .08, .36, .05, 0, CL, -.2);
  for (const s of [-1, 1]) { b.add(cyl(1, 14), 0x9a2a20, [s * .76, 2.4, .1], [.8, .09, .8], [Math.PI / 2, 0, s * .2], 0, CL); b.add(lt(.09), br, [s * .76, 2.4, .15], .76, [0, 0, 0], 0, ME); bl(b, br, s * .76, 2.4, .18, .2, .2, .12, ME); beam(b, 0x6a4a2a, s * .5, 1.5, -.15, 3, .05, 0, s * 1.0); b.add(cone(4), 0xc0c8d0, [s * 1.35, 2.78, -.15], [.12, .32, .06], [0, 0, -s * .57], 0, ME); }
  sc(b, 'galea', { trim: br, gold: br }, [-.35, .5, .48], .55, 0, ME); for (let i = 0; i < 2; i++) { beam(b, 0x6a4a2a, .2 + i * .15, .54 + i * .06, .42 + i * .08, 1, .05, .5 - i * .9); b.add(cyl(1, 8), 0x9a2a20, [.35 - i * .2, .52 + i * .1, .5 - i * .06], [.5, .06, .5], [.2 - i * .3, 0, .15], 0, CL); }
}, ME, 271);
const klietka = () => built((b, R) => {
  const ir = 0x5a565c, fr = 0x3a363c; bx(b, 0x8c7458, 0, -.2, 0, 2.6, .8, 1.9); bx(b, 0xa88c6c, 0, .26, 0, 2.4, .16, 1.7);
  for (const x of [-1.06, 1.06]) for (const z of [-.72, .72]) { bx(b, fr, x, 1.22, z, .17, 1.8, .17, 0, ME); bl(b, ir, x, 2.3, z, .2, .2, .2, ME); }
  for (const y of [.44, 1.5, 2.1]) { for (const z of [-.72, .72]) if (!(z > 0 && y < 1.6)) bx(b, fr, 0, y, z, 2.2, .11, .11, 0, ME); for (const x of [-1.06, 1.06]) bx(b, fr, x, y, 0, .11, .11, 1.5, 0, ME); }
  for (let i = 1; i < 10; i++) for (const z of [-.72, .72]) if (!(z > 0 && i > 3 && i < 7)) cy(b, ir, -1.06 + i * .212, 1.27, z, .045, 1.68, ME, 4); for (let i = 1; i < 7; i++) for (const x of [-1.06, 1.06]) cy(b, ir, x, 1.27, -.72 + i * .206, .045, 1.68, ME, 4);
  for (let i = 0; i < 6; i++) bx(b, fr, -.9 + i * .36, 2.16, 0, .09, .07, 1.55, 0, ME);
  b.m = new T.Matrix4().makeRotationY(-1.9).setPosition(-.34, 0, .76); for (let i = 0; i < 4; i++) cy(b, ir, .08 + i * .21, 1.02, 0, .045, 1.34, ME, 4); for (const y of [.44, 1.04, 1.68]) bx(b, fr, .4, y, 0, .76, .1, .08, 0, ME); b.m = null;
  bl(b, 0xd8d0b8, .5, .48, -.1, .28, .24, .32, BO); for (let i = 0; i < 6; i++) beam(b, 0xc8c0a8, R.range(-.8, .5), .39, R.range(-.4, .4), .45, .06, R() * 3, 0, BO);
}, ME, 281);
const cvicisko = () => built((b, R) => { // cvičné koly a stojan so zbraňami
  const wd = 0x7a5630; for (const [x, z] of [[-1.2, 0], [.1, -.5], [1.2, .2]]) { cy(b, wd, x, .8, z, .13, 1.7, W, 8); cy(b, 0xc4b088, x, 1.25, z, .2, .5, CL, 8, .9); beam(b, wd, x, 1.35, z, .85, .09, R() * 3); b.add(lt(.16), 0x5a3a20, [x, 1.66, z], .28, [Math.PI / 2, 0, 0], 0, CL); }
  for (const x of [-.7, .7]) cy(b, wd, x, .5, .85, .06, 1.1, W, 6); beam(b, wd, 0, 1, .85, 1.6, .09, 0);
  ['sword', 'sword', 'spear'].forEach((k, i) => sc(b, k, { steel: 0xb8c0c8, trim: 0xc89848, wood: wd, grip: 0x3a2c28 }, [-.45 + i * .45, k === 'spear' ? .2 : .5, .93], k === 'spear' ? .8 : .85, 0, ME));
  sc(b, 'shield', { cloth: 0x9a2a20, trim: 0xd8b050, gold: 0xd8b050 }, [1.55, .45, .75], .9, 0, ME);
}, W, 291);
const orol = () => built((b, R) => {
  const g = 0xe0b050; bx(b, 0xa88c6c, 0, -.1, 0, .8, .6, .8); cy(b, 0x5a3a20, 0, 1.8, 0, .07, 3.4, W, 8);
  for (let i = 0; i < 3; i++) b.add(lt(.2), g, [0, 2.2 + i * .34, .08], .28, [0, 0, 0], 0, ME);
  beam(b, g, 0, 3.15, 0, .9, .09, 0, 0, ME); bx(b, 0x9a2a20, 0, 2.72, .06, .72, .72, .03, 0, CL); bx(b, g, 0, 2.34, .07, .76, .07, .04, 0, ME);
  bl(b, g, 0, 3.62, 0, .26, .42, .24, ME); bl(b, g, 0, 3.9, .08, .16, .17, .2, ME); b.add(cone(4), g, [0, 3.89, .22], [.07, .16, .07], [1.9, 0, 0], 0, ME);
  for (const s of [-1, 1]) for (let i = 0; i < 6; i++) beam(b, i % 2 ? g : dk(g, .82), s * (.2 + i * .075), 3.6 + i * .1, -.02, .52 - i * .04, .07, 0, s * (.55 + i * .13), ME);
  b.add(lt(.1), g, [0, 3.4, 0], .5, [0, 0, 0], 0, ME);
}, ME, 301);
const trosky = (kind) => built((b, R) => { // drobné trosky zbraní na zemi mimo cesty
  for (let i = 0; i < 6; i++) bx(b, kind ? R.pick([0xc8b4c4, 0x8c7e98]) : R.pick([0xb09068, 0x8c7050]), R.range(-.8, .8), .06, R.range(-.8, .8), R.range(.15, .45), R.range(.1, .24), R.range(.15, .4), R() * 3, S, R.range(-.4, .4));
  if (!kind) { beam(b, 0x6a4a2a, .1, .05, .2, 1.5, .05, R() * 3); b.sheet((u, v) => { const a = u * 3.9, r = v * .34; return [-.4 + Math.sin(a) * r, .05 + v * v * .08, -.3 + Math.cos(a) * r]; }, 7, 2, 0x8a3a24, { l: W, one: 1 }); bl(b, 0x7a7a82, .5, .1, -.4, .26, .2, .3, ME); }
}, S, 311 + kind);
// ---- Trón času ----
const gearGeo = (n, r, th, c, c2) => G('gear' + [n, r, th, c], () => built((b) => { // koleso v rovine xy, os z
  b.add(tor(.09), c, [0, 0, 0], [r * 1.85, r * 1.85, th * 5], [0, 0, 0], 0, ME); b.add(tor(.07), c2, [0, 0, 0], [r * 1.45, r * 1.45, th * 3.5], [0, 0, 0], 0, ME);
  for (let i = 0; i < n; i++) { const a = i / n * TAU; bx(b, c, Math.cos(a) * r, Math.sin(a) * r, 0, r * .17, r * TAU / n * .55, th, 0, ME, 0, a); }
  for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; bx(b, c2, Math.cos(a) * r * .48, Math.sin(a) * r * .48, 0, r * .82, r * .09, th * .6, 0, ME, 0, a); }
  b.add(cyl(1, 8), c, [0, 0, 0], [r * .34, th * 1.5, r * .34], [Math.PI / 2, 0, 0], 0, ME); bl(b, 0xffd060, 0, 0, th * .7, r * .13, r * .13, r * .08, NO, 2.2);
}, ME));
const stojan = () => built((b, R) => { // kamenný rám, v ktorom sa točia kolesá (os v y = 2.3)
  const c = 0x6a6078, c2 = 0x8a7e94; bx(b, c, 0, -.35, -.1, 4.2, 1.1, 1.5); bx(b, c2, 0, .3, -.1, 3.8, .22, 1.3);
  for (const x of [-.6, .6]) { bx(b, c, x, 1.35, -.45, .34, 2.1, .34, 0, S, 0, x * .12); } bx(b, c2, 0, 2.3, -.42, 1.7, .34, .3); cy(b, 0xc89a40, 0, 2.3, -.15, .14, .6, ME, 8, 1, Math.PI / 2);
  for (const x of [-2, 2]) { col(b, x, .3, -.4, 2.9, .4, c2); bl(b, 0xffb840, x, 4.1, -.4, .32, .42, .32, LM.crystal, 1.8); }
}, S, 321);
const cifernik = () => built((b, R) => { // vežové hodiny s rímskymi číslicami; stred v y = 3.2
  const st = 0x6a6078, g = 0xc89a40; bx(b, st, 0, -.2, 0, 2.4, .9, 1.2); bx(b, st, 0, .9, -.1, 1, 1.5, .6); bx(b, 0x8a7e94, 0, 1.7, -.1, 1.5, .2, .8);
  b.add(cyl(1, 14), 0xd8cca8, [0, 3.2, -.08], [3, .24, 3], [Math.PI / 2, 0, 0], 0, BO); b.add(tor(.1), g, [0, 3.2, .06], 3.05, [0, 0, 0], 0, ME); b.add(tor(.03), 0x3a2c28, [0, 3.2, .07], 1.9, [0, 0, 0], 0, ME);
  const N = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'], D = 0x241a1a;
  N.forEach((s, i) => { const a = i / 12 * TAU, ca = Math.cos(a), sa = Math.sin(a), cx = sa * 1.18, cy0 = 3.2 + ca * 1.18; const w = [...s].reduce((q, ch) => q + (ch === 'I' ? .07 : .13), 0); let x = -w / 2;
    for (const ch of s) { const d = ch === 'I' ? .07 : .13, u = x + d / 2; x += d; const st2 = (lx, rz) => bx(b, D, cx + ca * (u + lx), cy0 - sa * (u + lx), .06, .032, .24, .03, 0, NO, 0, -a + rz); if (ch === 'I') st2(0, 0); else if (ch === 'V') { st2(-.028, .22); st2(.028, -.22); } else { st2(0, .42); st2(0, -.42); } } });
  b.add(cone(4), g, [0, 4.95, -.05], [.5, .6, .3], [0, 0, 0], .2, ME);
}, S, 331);
const rucicky = () => G('rucicky', () => built((b) => { bx(b, 0x3a2420, 0, .45, 0, .1, 1.05, .05, 0, ME); b.add(cone(4), 0x3a2420, [0, 1.05, 0], [.24, .28, .05], [0, 0, 0], 0, ME); bx(b, 0xc89a40, .3, 0, .06, .75, .12, .05, 0, ME); bl(b, 0xc89a40, 0, 0, .1, .22, .22, .12, ME); }, ME));
const armilaBase = () => built((b) => { const st = 0x6a6078, g = 0xc89a40; bx(b, st, 0, -.3, 0, 2, 1.1, 2); bx(b, 0x8a7e94, 0, .36, 0, 1.55, .24, 1.55); cy(b, st, 0, 1.1, 0, .25, 1.3, S, 8, .6); b.add(tor(.06, Math.PI), g, [0, 3.0, 0], 2.9, [0, 0, Math.PI], 0, ME); cy(b, g, 0, 1.7, 0, .09, .35, ME, 8); }, S, 341);
const armilaRings = () => G('armR', () => built((b) => { const g = 0xd8a848; b.add(tor(.045), g, [0, 0, 0], 2.5, [0, 0, 0], 0, ME); b.add(tor(.045), dk(g, .8), [0, 0, 0], 2.3, [0, Math.PI / 2, 0], 0, ME); b.add(tor(.06), g, [0, 0, 0], 2.1, [1.15, 0, 0], 0, ME); cy(b, dk(g, .7), 0, 0, 0, .035, 2.7, ME, 4, 1, 0, .4); bl(b, 0xffc040, 0, 0, 0, .55, .55, .55, LM.crystal, 1.8); }, ME));
const kyvBase = () => built((b) => { const st = 0x6a6078, c2 = 0x8a7e94; bx(b, st, 0, -.35, 0, 3.6, 1.1, 1.1); for (const x of [-1.4, 1.4]) { col(b, x, .2, 0, 3.4, .42, c2); } bx(b, st, 0, 4.25, 0, 3.5, .36, .7); bx(b, 0xc89a40, 0, 4.5, 0, 3.1, .14, .5, 0, ME); }, S, 351);
const kyvadlo = () => G('kyv', () => built((b) => { const g = 0xc89a40; cy(b, g, 0, -1.45, 0, .045, 2.9, ME, 6); b.add(cyl(1, 14), g, [0, -3, 0], [.95, .16, .95], [Math.PI / 2, 0, 0], 0, ME); b.add(lt(.12), dk(g, .75), [0, -3, 0], .95, [0, 0, 0], 0, ME); bl(b, 0xffd060, 0, -3, .12, .26, .26, .12, NO, 1.6); }, ME));
const hodiny = () => built((b, R) => { const st = 0x6a6078; bx(b, st, 0, -.35, 0, 2.6, 1.1, 2.6); bx(b, 0x8a7e94, 0, .32, 0, 2.1, .24, 2.1); sc(b, 'hourglass', { gold: 0xc89a40, trim: 0x8a6a38, glass: 0xffe0a8 }, [0, .44, 0], 1.75, { glass: .55 }); for (let i = 0; i < 9; i++) bl(b, 0xd8b060, R.range(-1.3, 1.3), .46, R.range(-1.3, 1.3), R.range(.25, .7), R.range(.07, .2), R.range(.25, .6), S, .1, -2); }, S, 361);
const hlavaBoha = (v) => built((b, R) => { // odhryznutá hlava zhltnutého boha
  const c = v ? 0x9a8c9c : 0xb8a878; b.m = new T.Matrix4().makeRotationFromEuler(new T.Euler(v ? .2 : -.15, 0, v ? -.55 : .4)).setPosition(0, .9, 0);
  bl(b, c, 0, .1, 0, 2, 2.3, 1.9, S, 0, 1); bl(b, c, 0, -.62, .42, 1.2, .8, .9, S); bl(b, c, 0, .05, .95, .26, .7, .34, S); bx(b, c, 0, .45, .82, 1.4, .2, .34); for (const s of [-1, 1]) { bl(b, 0x2a2028, s * .4, .26, .86, .36, .18, .16, NO); bl(b, c, s * .4, .26, .86, .2, .13, .2, S); bl(b, c, s * 1.0, .1, 0, .3, .6, .42, S); }
  bx(b, dk(c, .75), 0, -.5, .9, .62, .11, .14); for (let i = 0; i < 34; i++) { const a = i * 2.39996, y = .5 + (i % 7) * .11, r = Math.sqrt(Math.max(.05, 1 - Math.pow((y - .1) / 1.2, 2))); bl(b, i % 3 ? c : dk(c, .85), Math.sin(a) * r, y, Math.cos(a) * r * .95 - .12, .46, .42, .46, S, 0, -2); }
  for (let i = 0; i < 13; i++) bl(b, 0xd8a848, Math.sin(i / 13 * TAU) * .92, .86 + (i % 2) * .08, Math.cos(i / 13 * TAU) * .88, .2, .34, .2, ME, 0, -2);
  b.m = null; for (let i = 0; i < 9; i++) bx(b, c, R.range(-1.7, 1.7), R.range(0, .2), R.range(-1, 1.6), R.range(.2, .6), R.range(.15, .4), R.range(.2, .5), R() * 3, S, R.range(-.6, .6));
}, S, 371 + v);
// ---- ostrov na Tibere ----
const stanok = (v) => lite(built((b, R) => {
  const wd = 0x7a5630, P = [[0xb83a2c, 0xe8dcc0], [0x2c6a8a, 0xe8dcc0], [0xc88a2a, 0x7a3050]][v];
  for (const x of [-1.25, 1.25]) { cy(b, wd, x, 1.05, -.7, .07, 2.5, W, 6); cy(b, wd, x, .9, .55, .07, 2.2, W, 6); }
  cloth(b, -1.4, 1.4, 2.34, -.85, .85, .45, P[0], P[1]);
  bx(b, wd, 0, .8, .15, 2.4, .1, .85, 0, W); for (const x of [-1.05, 1.05]) bx(b, dk(wd, .8), x, .38, .15, .12, .76, .7, 0, W); bx(b, P[0], 0, .55, .59, 2.2, .45, .03, 0, CL);
  if (v === 0) for (let k = 0; k < 3; k++) { bx(b, 0x8a6a40, -.75 + k * .75, .93, .15, .62, .16, .62, 0, W); for (let i = 0; i < 7; i++) bl(b, [0xc83a28, 0xd89030, 0x6a8a30][k], -.75 + k * .75 + R.range(-.2, .2), 1.05 + (i > 4 ? .1 : 0), .15 + R.range(-.2, .2), .17, .17, .17, NO, 0, -3); }
  else if (v === 1) { for (let i = 0; i < 4; i++) amphora(b, -.85 + i * .56, .86, .1 + (i % 2) * .2, .55 + (i % 2) * .15, i % 2 ? 0xb87048 : 0x9a5838); for (let i = 0; i < 5; i++) bl(b, 0xd8a85a, -.8 + i * .4, .91, .42, .28, .12, .18, NO); }
  else { for (let i = 0; i < 6; i++) cy(b, R.pick([0x8a2a5a, 0x2c6a8a, 0xc8a040, 0x4a7a3a]), -.85 + i * .34, .93, .12, .12, .66, CL, 8, 1, Math.PI / 2); for (let i = 0; i < 3; i++) bl(b, 0xd8b050, -.5 + i * .5, .95, .46, .2, .2, .2, ME); }
  amphora(b, -1.6, 0, .4, 1); bx(b, wd, 1.6, .24, .35, .48, .48, .48, .4, W); bl(b, 0xc8a870, 1.55, .28, -.35, .5, .56, .45, CL); beam(b, wd, 0, 2.3, -.72, 2.55, .07, 0);
}, W, 381 + v), [[0, 2.15, 0, 2.8, .08, 1.7], [0, .5, .15, 2.4, .8, .8]]);
const vila = (v) => lite(built((b, R) => {
  const P = v === 0 ? [0xe0bc94, 0xd4ae86] : v === 1 ? [0xc88468, 0xbc785c] : [0xe8d4b0, 0xdcc6a0], red = [0x9a4030, 0x8a3428], w = v === 2 ? 2.1 : 2.6, h = v === 1 ? 3.7 : 2.9;
  bx(b, 0x8c7a68, 0, -1, -.2, w * 2 + .3, 2.1, 3.1); bx(b, P[0], 0, h / 2, -.2, w * 2, h, 2.8); bx(b, red[0], 0, .34, -.2, w * 2 + .08, .68, 2.88); bx(b, P[1], 0, h - .06, -.2, w * 2 + .14, .14, 2.94);
  const win = (x, y) => { bx(b, 0x1c120e, x, y, 1.2, .62, .8, .06, 0, NO); bx(b, 0xd8ccc0, x, y + .47, 1.24, .86, .13, .14); bx(b, 0xd8ccc0, x, y - .46, 1.26, .86, .11, .18); for (const s of [-1, 1]) bx(b, 0x6a4228, x + s * .4, y, 1.24, .15, .8, .06, 0, W); };
  if (v === 1) for (const x of [-1.5, 0, 1.5]) win(x, 2.5); else for (const x of [-1.4, 1.4]) win(x, 1.45);
  for (const x of [-w, w]) { bx(b, 0x1c120e, x, 1.5, -.2, .06, .8, .6, 0, NO); bx(b, 0xd8ccc0, x, 1.97, -.2, .14, .13, .86); }
  for (let i = 0; i < 7; i++) bx(b, P[1], R.range(-w + .3, w - .3), R.range(.8, h - .3), 1.2, R.range(.3, .6), .2, .05);
  bx(b, 0xd8ccc0, 0, 1.74, 1.24, 1.14, .16, .14); bx(b, 0x6a4228, 0, .82, 1.22, .86, 1.64, .1, 0, W); b.add(lt(.14), 0xd8b050, [.22, .85, 1.3], .14, [0, 0, 0], 0, ME);
  for (const s of [-1, 1]) roof(b, -w - .25, w + .25, -.2, h + 1.05, -.2 + s * 1.75, h + .02, 0xb0563a, 0x94442c);
  for (const x of [-w, w]) { b.tri3([x, h, 1.3], [x, h, -1.7], [x, h + 1.05, -.2], P[0]); b.tri3([x, h, -1.7], [x, h, 1.3], [x, h + 1.05, -.2], P[0]); }
  beam(b, 0xc8a878, 0, h + 1.13, -.2, w * 2 + .6, .14, 0, 0, S);
  if (v === 0) cloth(b, -1, 1, 2.3, 1.36, 2.2, .35, 0xb83a2c, 0xe8dcc0);
  if (v === 2) { for (const x of [-1.6, 1.6]) col(b, x, 0, 2.1, 1.9, .34, 0xd8ccc0); beam(b, 0x7a5630, 0, 2.6, 2.1, 3.8, .14, 0); }
  for (const s of [-1, 1]) { amphora(b, s * (w - .35), 0, 1.65, .9); }
  if (v === 1) for (let i = 0; i < 5; i++) bl(b, R.pick([0x4a7a3a, 0x5a8a44]), -1.5 + i * .1, 2.02, 1.42, .3, .24, .2, NO);
}, S, 391 + v), [[0, v === 1 ? 1.85 : 1.45, -.2, v === 2 ? 4.2 : 5.2, v === 1 ? 3.7 : 2.9, 2.8], [0, (v === 1 ? 3.7 : 2.9) + .4, -.2, v === 2 ? 4.4 : 5.4, .7, 2]]);
const lodka = () => built((b, R) => {
  const wd = 0x7a5630; for (const s of [-1, 1]) b.sheet((u, v) => { const t = u * 2 - 1, k = 1 - t * t * t * t; return [t * 1.7, -.05 + v * (.5 + t * t * .3) + (1 - v) * t * t * .2, s * k * (.25 + v * .45)]; }, 14, 3, wd, { l: W, c2: 0x9a7448, th: .03 });
  for (const s of [-1, 1]) for (let i = 0; i < 7; i++) { const t = (i - 3) / 3.6, k = 1 - t * t * t * t; beam(b, 0xb83a2c, t * 1.7, .48 + t * t * .3, s * (k * .7 + .02), .5, .09, Math.atan2(s * 4 * t * t * t * .7, 1.7), t * .32); }
  for (const x of [-.7, .1, .8]) bx(b, 0x8a6a40, x, .3, 0, .22, .07, 1.15, 0, W);
  for (const s of [-1, 1]) beam(b, 0x9a7a50, -.1 * s, .55, s * .35, 2.5, .06, s * .35, .08); bl(b, 0xc8a870, .9, .34, 0, .5, .36, .55, CL); amphora(b, -1, .05, 0, .65);
}, W, 401);
const fontana = () => built((b, R) => {
  const c = 0xd4c8bc, c2 = 0xb0a294; cy(b, c2, 0, -.4, 0, 2, 1, S, 16); b.add(tor(.1), c, [0, .35, 0], [3.7, 3.7, 3.2], [Math.PI / 2, 0, 0], 0, S); cy(b, 0x4ab0c0, 0, .22, 0, 1.68, .08, NO, 16);
  cy(b, c, 0, .7, 0, .25, 1.2, S, 8, .75); cy(b, c, 0, 1.36, 0, .72, .16, S, 16, 1.3); cy(b, 0x6ac8d8, 0, 1.45, 0, .76, .03, NO, 16); figure(b, 0, 1.45, 0, 1.25, c);
  for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; b.sheet((u, v) => { const r = .78 + v * .48, w = (u - .5) * .1; return [Math.sin(a) * r - Math.cos(a) * w, 1.44 - v * v * 1.15, Math.cos(a) * r + Math.sin(a) * w]; }, 2, 7, 0x9ae0f0, { l: LM.crystal, glow: .7 }); }
}, S, 411);
const pergola = () => lite(built((b, R) => {
  const c = 0xd4c8bc, wd = 0x7a5630; for (const x of [-1.6, 1.6]) for (const z of [-.8, .8]) col(b, x, 0, z, 1.9, .3, c, false);
  for (const z of [-.8, .8]) beam(b, wd, 0, 2.22, z, 3.7, .12, 0); for (let i = 0; i < 6; i++) beam(b, wd, -1.55 + i * .62, 2.34, 0, 2, .08, Math.PI / 2);
  for (let i = 0; i < 90; i++) bl(b, R.pick([0x4a7a34, 0x5c8a3c, 0x6c9a44]), R.range(-1.85, 1.85), 2.44 + R.range(-.1, .14), R.range(-1.05, 1.05), R.range(.3, .52), .09, R.range(.3, .52), NO, 0, -3, R() * 6);
  for (let i = 0; i < 9; i++) { const x = R.range(-1.6, 1.6), z = R.pick([-.95, .95]); for (let k = 0; k < 6; k++) bl(b, 0x6a3a78, x + Math.sin(k * 2.4) * .06 * (1 - k / 7), 2.14 - k * .055, z + Math.cos(k * 2.4) * .05, .11, .11, .11, NO, 0, -3); }
  bx(b, wd, 0, .5, -.15, 1.7, .1, .7, 0, W); for (const x of [-.7, .7]) bx(b, wd, x, .24, -.15, .1, .48, .55, 0, W); for (const z of [-.72, .42]) bx(b, wd, 0, .28, z, 1.6, .08, .26, 0, W); amphora(b, .35, .55, -.1, .4); cy(b, 0xd8b050, -.3, .62, -.1, .09, .12, ME, 8, 1.3);
}, W, 421), [...[-1.6, 1.6].flatMap(x => [-.8, .8].map(z => [x, 1.1, z, .3, 2.2, .3])), [0, 2.44, 0, 3.2, .06, 1.6]]);
const pradlo = () => built((b, R) => { // bielizeň na šnúre; LM.none sa vo vetre hýbe
  for (const x of [-1.8, 1.8]) cy(b, 0x6a4a2a, x, .9, 0, .07, 2.2, LM.wood, 6); beam(b, 0xc8b890, 0, 1.9, 0, 3.6, .025, 0, 0, NO);
  [0xe8e0d0, 0xb84a34, 0xd8d0c0, 0x3a6a8a, 0xe0c890].forEach((c, i) => { const x = -1.55 + i * .65, w = R.range(.4, .55), h = R.range(.6, 1.05); b.sheet((u, v) => [x + u * w, 1.89 - v * h, Math.sin(u * 9 + i) * .05 * v], 5, 4, c, { l: NO }); });
}, W, 431);
const zahon = (c) => built((b, R) => {
  for (let i = 0; i < 16; i++) { const x = R.range(-.8, .8), z = R.range(-.8, .8), h = R.range(.16, .42); cy(b, 0x4a7a30, x, h / 2, z, .012, h, NO, 4); bl(b, 0x5a8a38, x + .05, h * .45, z, .22, .04, .11, NO, 0, -3, R() * 6); bl(b, R.pick(c), x, h, z, .13, .09, .13, NO, .12, -3); bl(b, 0xffd860, x, h + .04, z, .055, .055, .055, NO, .3, -3); }
}, NO, 441 + (c[0] & 15));

// ---- pilier pod scénou nad priepasťou ----
const pilier = (v) => G('pil' + v, () => built((b, R) => {
  b.sheet((u, q) => { const a = -u * TAU, r = (.86 + q * .3 * Math.sin(q * 2.4 + v)) * (1 + .13 * Math.sin(a * 5 + v * 3 + q * 9) + .09 * Math.sin(a * 11 + q * 23 + v)); return [Math.sin(a) * r, -q * 1 - (q < .01 ? 0 : .02), Math.cos(a) * r]; }, 22, 10, 0xb0a8a4, { wrap: 1, one: 1, l: S, c2: 0x6a6462, th: 0 });
  b.sheet((u, q) => { const a = u * TAU, r = q * (.86) * (1 + .13 * Math.sin(-a * 5 + v * 3) + .09 * Math.sin(-a * 11 + v)); return [Math.sin(-a) * r, q > .99 ? 0 : (1 - q) * .008 + .012 * Math.sin(a * 3 + q * 7 + v), Math.cos(a) * r]; }, 22, 5, 0x9c9490, { wrap: 1, one: 1, l: S, th: 0 });
}, S, 451 + v));

// ===== pohyblivé veci: otáčanie, kyvadlo, vznášanie (osvetlený materiál ako ostatné rekvizity) =====
const AN = {};
const ROT = { zL: 'float a=tt*.28+ph;', zR: 'float a=-tt*.45+ph;', y: 'float a=tt*.22+ph;', sw: 'float a=sin(tt*1.45+ph*.3)*.5;', bob: 'float a=tt*.09*(1.+fract(ph))+ph;' };
function anim(m) {
  if (AN[m]) return AN[m]; const mat = entMat(0, 0, true), ob = mat.onBeforeCompile, plane = m === 'y' || m === 'bob' ? 'xz' : 'xy';
  mat.onBeforeCompile = (s, r) => {
    ob(s, r); const h = `\n#ifdef USE_INSTANCING\n float ph=instanceMatrix[3].x*.73+instanceMatrix[3].z*.41;\n#else\n float ph=0.;\n#endif\n ${ROT[m]} mat2 rm=mat2(cos(a),sin(a),-sin(a),cos(a));\n`;
    s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>${h} objectNormal.${plane}=rm*objectNormal.${plane};`).replace('#include <begin_vertex>', `#include <begin_vertex>\n transformed.${plane}=rm*transformed.${plane};${m === 'bob' ? ' transformed.y+=sin(tt*.55+ph)*.45;' : ''}`);
  };
  mat.customProgramCacheKey = () => 'rim' + m; return AN[m] = mat;
}
// ---- drobný život: vtáky, motýle, svetlušky, iskry, piesok; jeden roj = jedna geometria, pohyb počíta shader ----
let swarmMat = null;
const swarmM = () => swarmMat || (swarmMat = new T.ShaderMaterial({ fog: true, side: T.DoubleSide, uniforms: { ...T.UniformsUtils.clone(T.UniformsLib.fog), tt: TX.time }, vertexShader: `attribute vec3 hm; attribute vec4 an; varying vec3 vC; attribute vec3 color; uniform float tt;
#include <fog_pars_vertex>
void main(){ float ph=an.x, R=an.y, v=an.z, k=an.w, t=tt*v+ph; vec3 p=position, c=hm; vC=color;
 if(k<.5){ // let dokola s mávaním krídel
  c+=vec3(cos(t)*R, sin(t*1.7)*R*.16, sin(t)*R); p.y+=abs(p.x)*sin(tt*(v*7.+4.)+ph*9.)*.6; float s=sin(t), q=cos(t); p.xz=vec2(p.x*q-p.z*s, p.x*s+p.z*q); }
 else if(k<1.5){ // motýľ
  c+=vec3(sin(t)*R+sin(t*2.3)*R*.4, sin(t*3.1)*.22, cos(t*1.3)*R); p.y+=abs(p.x)*sin(tt*17.+ph*9.)*1.3; float h=atan(cos(t)+.9*cos(t*2.3), -1.3*sin(t*1.3)), s=sin(h), q=cos(h); p.xz=vec2(p.x*q+p.z*s, -p.x*s+p.z*q); }
 else if(k<2.5){ // svetluška
  c+=vec3(sin(t)*R, sin(t*1.9+ph)*.45, cos(t*.8+ph*2.)*R); float g=pow(.5+.5*sin(tt*2.2+ph*5.),3.); p*=.35+g; vC*=.3+g*1.4; }
 else { // k=3 stúpajúce iskry, k=4 padajúci piesok
  float u=fract(tt*v*.12+ph*.159); float d=k<3.5?1.:-1.; c+=vec3(sin(u*9.+ph)*R*.35*(k<3.5?1.:.1), d*u*R*2.6, cos(u*7.+ph)*R*.35*(k<3.5?1.:.1)); p*=sin(u*3.1416)*1.2; }
 vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(c+p,1.); gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`, fragmentShader: `varying vec3 vC;
#include <fog_pars_fragment>
void main(){ gl_FragColor=vec4(vC,1.);
#include <fog_fragment>
}` }));
// kind: 'bird','moth','fly','ember','sand'
function swarm(kind, col, n, spread, ylo, yhi, seed = 1) {
  return G('sw' + [kind, col, n, spread, seed], () => {
    const R = rng(seed * 57 + n), pos = [], cl = [], hm = [], an = [], C = new T.Color(), K = { bird: 0, moth: 1, fly: 2, ember: 3, sand: 4 }[kind];
    for (let i = 0; i < n; i++) {
      const x = R.range(-spread, spread), z = R.range(-spread, spread), y = R.range(ylo, yhi), ph = R() * 20, rad = K === 0 ? R.range(1.8, 4) : K >= 3 ? R.range(.8, 1.4) : R.range(.5, 1.4), v = K === 0 ? R.range(.35, .6) : K === 1 ? R.range(.5, .9) : K === 2 ? R.range(.35, .9) : R.range(.6, 1.2);
      let tri; if (K === 0) tri = [[0, 0, .07], [-.3, 0, -.03], [-.03, 0, -.05], [0, 0, .07], [.03, 0, -.05], [.3, 0, -.03], [0, .03, .14], [-.035, 0, -.14], [.035, 0, -.14]];
      else if (K === 1) tri = [[0, 0, .03], [-.14, 0, .09], [-.1, 0, -.09], [0, 0, .03], [.1, 0, -.09], [.14, 0, .09]];
      else { const s = K === 2 ? .045 : K === 3 ? .055 : .035, h = K === 4 ? s * 4 : s; tri = [[-s, 0, 0], [0, h, 0], [0, 0, s], [s, 0, 0], [0, h, 0], [0, 0, -s], [-s, 0, 0], [0, -h, 0], [0, 0, -s], [s, 0, 0], [0, -h, 0], [0, 0, s]]; }
      C.set(col[i % col.length]); if (K >= 2) C.multiplyScalar(3.2);
      for (const p of tri) { pos.push(...p); cl.push(C.r, C.g, C.b); hm.push(x, y, z); an.push(ph, rad, v, K); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(cl, 3)); g.setAttribute('hm', new T.Float32BufferAttribute(hm, 3)); g.setAttribute('an', new T.Float32BufferAttribute(an, 4));
    g.boundingSphere = new T.Sphere(new T.Vector3(0, (ylo + yhi) / 2, 0), spread * 1.5 + 6); g.userData.det = 1; return g;
  });
}
const det = (k, f) => G(k, () => { const g = f(); g.userData.det = 1; return g; });

// ---- druhé kolo: dav duchov, dlhé hľadisko, lávový prúd, orientačné body, zhluky a dlažby ----
// priehľadní diváci: tóga s ramenami, hlava, ruky, sediaci aj stojaci; ph = fáza pohybu
function divaci(list, seed) {
  const R = rng(seed), b = new PB(), ph = [], UP = new T.Vector3(0, 1, 0), Q = new T.Quaternion(), E = new T.Euler(), V = new T.Vector3();
  const limb = (c, a, e, r) => { V.set(e[0] - a[0], e[1] - a[1], e[2] - a[2]); const l = V.length(); E.setFromQuaternion(Q.setFromUnitVectors(UP, V.normalize())); b.add(cyl(.6, 4), c, [(a[0] + e[0]) / 2, (a[1] + e[1]) / 2, (a[2] + e[2]) / 2], [r * 2, l, r * 2], [E.x, E.y, E.z], 0, NO); };
  for (const [x, y, z, ry] of list) {
    const n0 = b.p.length / 3, stand = R.chance(.28), H = stand ? .72 : .44, k = R.range(.92, 1.12), c = R.pick([0xb8c8e8, 0xd8d4ec, 0x9ab4d0, 0xc8b8d8, 0xe0e8f0]), pose = R();
    b.m = new T.Matrix4().makeRotationY(ry + R.range(-.25, .25)).setPosition(x, y, z).multiply(new T.Matrix4().makeScale(k, k, k));
    b.sheet((u, v) => { const a = -u * TAU, w = stand ? .2 - .09 * Math.sin(v * 2.6) + .07 * v * v : .17 - .04 * Math.sin(v * 3) + .08 * v * v, f = 1 + .09 * Math.sin(a * 6) * (1 - v); return [Math.sin(a) * w * f, v * H, Math.cos(a) * w * .62 * f]; }, 9, 3, c, { wrap: 1, one: 1, l: NO });
    bl(b, c, 0, H, 0, .48, .15, .24, NO, 0, -3); bl(b, c, 0, H + .2, 0, .19, .23, .2, NO, 0, -3);
    for (const s of [-1, 1]) { const sh = [s * .21, H - .02, 0]; if (pose < .16 || pose < .34 && s > 0) { const el = [s * .34, H + .12, .04]; limb(c, sh, el, .05); limb(c, el, [s * .3, H + .42, .06], .04); } else { const el = [s * .27, H - .26, .06]; limb(c, sh, el, .05); limb(c, el, [s * .08, stand ? H - .3 : .1, .24], .04); } }
    if (!stand) b.sheet((u, v) => [(u - .5) * .36, v < .5 ? .08 : .08 - (v - .5) * .66, v < .5 ? v * .62 : .31], 1, 4, c, { l: NO, th: .05 });
    b.m = null; const p = R() * 20; for (let i = n0; i < b.p.length / 3; i++) ph.push(p);
  }
  const g = b.geo(); g.setAttribute('ph', new T.Float32BufferAttribute(ph, 1)); g.boundingSphere.radius += .5; return g;
}
let ghostMat = null, lavaMat = null;
const ghostM = () => ghostMat || (ghostMat = new T.ShaderMaterial({ transparent: true, depthWrite: false, fog: true, uniforms: { ...T.UniformsUtils.clone(T.UniformsLib.fog), tt: TX.time }, vertexShader: `attribute float ph; attribute vec3 color; varying vec3 vC,vN,vV; varying float vA; uniform float tt;
#include <fog_pars_vertex>
void main(){ vec3 p=position; float c=pow(max(0.,sin(tt*.7+ph*3.)),6.); p.x+=sin(tt*1.3+ph)*.035; p.y+=sin(tt*2.1+ph*2.)*.018+c*.09; vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(p,1.); vN=normalize(mat3(modelViewMatrix)*mat3(instanceMatrix)*normal); vV=-mvPosition.xyz; vC=color; vA=.85+.15*sin(tt*1.7+ph*5.); gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`, fragmentShader: `varying vec3 vC,vN,vV; varying float vA;
#include <fog_pars_fragment>
void main(){ float e=1.-abs(dot(normalize(vN),normalize(vV))); gl_FragColor=vec4(vC*(.34+e*e*.9),(.42+e*.4)*vA);
#include <fog_fragment>
}` }));
// láva: zvislé pruhy tečú dolu, na nich plávajú tmavé kusy kôry
const lavaM = () => lavaMat || (lavaMat = new T.ShaderMaterial({ side: T.DoubleSide, fog: true, uniforms: { ...T.UniformsUtils.clone(T.UniformsLib.fog), tt: TX.time }, vertexShader: `varying vec2 q;
#include <fog_pars_vertex>
void main(){ q=vec2(position.x+instanceMatrix[3].x,position.y); vec4 mvPosition=modelViewMatrix*instanceMatrix*vec4(position,1.); gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`, fragmentShader: `varying vec2 q; uniform float tt;
#include <fog_pars_fragment>
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){ float w=n(vec2(q.x*2.,q.y*.5+tt*.5))*.5; float s=n(vec2(q.x*6.+w,q.y*.55+tt*1.5))*.65+n(vec2(q.x*13.-w,q.y*1.3+tt*2.6))*.35; float k=n(vec2(q.x*3.4+w*2.,q.y*.7+tt*.75)); float crust=smoothstep(.6,.74,k);
 vec3 c=mix(vec3(.75,.09,.01),vec3(2.6,.7,.06),smoothstep(.3,.62,s)); c=mix(c,vec3(4.2,2.3,.5),smoothstep(.66,.85,s)); c=mix(c,vec3(.07,.025,.015),crust*.95); c+=vec3(1.4,.35,.02)*smoothstep(.5,.58,k)*(1.-crust); gl_FragColor=vec4(c,1.);
#include <fog_fragment>
}` }));
const tok = () => G('tok', () => built((b) => { b.sheet((u, v) => [(u - .5) * (.8 + v * .9) + Math.sin(v * 7) * .12, 3.15 - v * 13, .14 + Math.pow(v, .5) * .9 + Math.sin(u * Math.PI) * .25], 8, 16, 0xff6a10, { l: NO, one: 1 }); b.sheet((u, v) => { const a = u * TAU; return [Math.sin(a) * v * .55, 3.19 - v * v * .04, Math.cos(a) * v * .45 - .25]; }, 12, 2, 0xff6a10, { l: NO, one: 1 }); }, NO));
// dlhé zakrivené hľadisko: stred oblúka je pred ním (+z), rady stúpajú smerom von
const RAD = 20;
const arcAt = (th, t) => [Math.sin(th) * (RAD + t * .78), RAD - Math.cos(th) * (RAD + t * .78)];
const hladisko = (span) => G('hlad' + span, () => lite(built((b, R) => {
  const c = 0xc8a880, c2 = 0xb09068, c3 = 0x8c7050, n = Math.ceil(span * RAD / 1.7);
  for (let i = 0; i < n; i++) {
    const th = -span / 2 + (i + .5) * span / n, w = span / n, aisle = i % 5 === 2;
    for (let t = 0; t < 5; t++) { const y = .5 + t * .62; const [px, pz] = arcAt(th, t); bx(b, t % 2 ? c : c2, px, (y - 2.4) / 2, pz, w * (RAD + t * .78) * 1.02, y + 2.4, .8, -th); bx(b, c3, ...((q) => [q[0], y + .06, q[1]])(arcAt(th, t - .46)), w * (RAD + t * .78), .12, .12, -th); }
    const [ax, az] = arcAt(th, 5.3); b.m = new T.Matrix4().makeRotationY(-th).setPosition(ax, 0, az); const W2 = w * (RAD + 4.1);
    bx(b, c3, 0, 1, -.1, W2, 6.8, .5); if (i % 2 === 0) arch(b, 0, 3.5, .12, W2 * .7, .9, .45, c, c2, 0, .22); else { bx(b, 0x9a2a20, 0, 4.6, .18, W2 * .42, 1.7, .04, 0, CL); bx(b, 0xd8b050, 0, 4.9, .22, .3, .3, .03, 0, ME, 0, .78); beam(b, 0x4a3020, 0, 5.47, .2, W2 * .55, .08, 0); }
    if (i % 7 !== 5) bx(b, c, 0, 5.72, 0, W2 * 1.02, .3, .75); b.m = null;
    if (aisle) for (let t = 0; t < 5; t++) { const [px, pz] = arcAt(th, t - .25); bx(b, c3, px, .5 + t * .62 + .18, pz, .6, .26, .4, -th); }
  }
  for (const s of [-1, 1]) { const [x, z] = arcAt(s * (span / 2 + .02), 2.4); b.m = new T.Matrix4().makeRotationY(-s * span / 2).setPosition(x, 0, z); bx(b, c2, 0, .9, 0, .55, 6.6, 4.6); col(b, 0, 4.2, 1.7, 1.6, .4, c); b.m = null; }
}, S, 471), Array.from({ length: 6 }, (_, i) => { const th = -span / 2 + (i + .5) * span / 6, [x, z] = arcAt(th, 3.2); return [x, 1.3, z, span * RAD / 6, 3.6, 2.8]; })));
const dav = (span) => G('dav' + span, () => { const R = rng(477), l = []; for (let t = 0; t < 5; t++) { const n = Math.floor(span * (RAD + t * .78) / .62); for (let i = 0; i < n; i++) { if (R.chance(.14)) continue; const th = -span / 2 + (i + .5) * span / n, [x, z] = arcAt(th, t - .08); l.push([x + R.range(-.08, .08), .5 + t * .62, z, -th]); } } return divaci(l, 479); });

// ---- orientačný bod zóny ----
function bod(zi) {
  return built((b, R) => {
    if (zi === 0) { const c = 0x8c8078; bx(b, 0x6c605a, 0, -.6, 0, 7.4, 2.6, 4.6); bx(b, 0x7c706a, 0, .85, 0, 6.8, .34, 4.1); for (let i = 0; i < 4; i++) bx(b, c, 0, .85 - i * .34, 2.3 + i * .34, 3, .34, .36); for (let i = 0; i < 5; i++) { const x = -2.8 + i * 1.4; col(b, x, 1, 1.2, i === 4 ? 2.6 : 5.2, .95, c, i !== 4); if (i % 2 === 0) col(b, x, 1, -1.3, i === 2 ? 3.4 : 5.2, .95, c, i !== 2); }
      bx(b, c, -.7, 7.2, 1.2, 4.9, .55, 1.2); bx(b, 0x8a3428, -.7, 7.6, 1.2, 4.9, .25, 1.1); b.tri3([-3.2, 7.75, 1.75], [1.8, 7.75, 1.75], [-.7, 9.3, 1.75], c); b.tri3([1.8, 7.75, .65], [-3.2, 7.75, .65], [-.7, 9.3, .65], c); for (const s of [-1, 1]) beam(b, 0x9a8a80, -.7 + s * 1.3, 8.6, 1.2, 3, .28, 0, -s * .55, S); wall(b, R, -3, 3, -1.9, 4.6, .5, [0x70625e, 0x665854], [[-.7, .7, 0, 2.6]], .45, 1); }
    else if (zi === 1) { const c = 0xc4d0e0, c2 = 0x8c96a8; cy(b, c2, 0, -.4, 0, 2.6, 2, S, 16); cy(b, c, 0, .75, 0, 2.1, .3, S, 16); bx(b, c2, 0, 1.6, 0, 2.2, 1.4, 2.2); bx(b, c, 0, 2.4, 0, 2.6, .24, 2.6); figure(b, 0, 2.5, 0, 5.4, c);
      b.add(tor(.075, Math.PI * 1.35), 0xd8e8ff, [0, 7.9, -.5], 3, [0, 0, -2.7], 1.5, NO); b.add(tor(.035, Math.PI * .9), 0xd8b050, [1.35, 5.6, .35], 3.4, [0, 0, -1.4], 0, ME); beam(b, 0xd8d0c0, 1.35, 5.6, .35, 3.1, .04, 0, 1.73, NO); for (const s of [-1, 1]) { cy(b, c2, s * 1.8, 1.4, 1.2, .14, 1.4, S, 8); flame(b, s * 1.8, 2.1, 1.2, .24, .8, 0x9ac8ff); } }
    else if (zi === 2) { const c = 0xc0b2bc, c2 = 0x9c8ea0; bx(b, c2, 0, -.6, 0, 8.6, 2.6, 2.8); arch(b, 0, .7, 0, 4.2, 4.6, 1.5, c, c2, 0, 1.3); b.sheet((u, q) => { const x = (u - .5) * 4.2; return [x, .75 + q * (4.6 + Math.sqrt(Math.max(0, 4.4 - x * x))), 0]; }, 16, 12, 0xb060ff, { l: LM.portal, glow: 1.3, th: .012 }); bx(b, c2, 0, 8.55, 0, 7.6, .6, 1.9); bx(b, c, 0, 9.2, 0, 6.6, .7, 1.5);
      for (const s of [-1, 1]) { col(b, s * 3.5, .7, 1.15, 6.6, .85, c); bl(b, c, s * .55, 10.35, 0, 1.5, 1.7, 1.5, S, 0, -1); bl(b, 0xffc860, s * 1.22, 10.55, .3, .16, .12, .16, NO, 2.2, -2); bl(b, c2, s * .9, 9.85, 0, .8, .7, .9); } for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; bl(b, 0xd8a848, Math.sin(a) * .9, 11.15, Math.cos(a) * .7, .34, .4, .34, ME); } }
    else if (zi === 3) { const c = 0xc4a882, br = 0xc89848; bx(b, 0xa88c6c, 0, -.4, 0, 4, 1.8, 4); bx(b, c, 0, 1.2, 0, 3, 1.4, 3); bx(b, br, 0, 2, 0, 3.3, .2, 3.3, 0, ME); figure(b, 0, 2.1, 0, 5.6, c);
      bl(b, br, 0, 7.45, .05, .95, .85, 1, ME, 0, -1); bx(b, 0x9a2a20, 0, 8.1, -.05, .18, .6, 1.2, 0, CL); cy(b, br, 1.55, 5.4, .3, .09, 7.4, ME, 6); b.add(cone(4), br, [1.55, 9.6, .3], [.45, 1.1, .2], [0, 0, 0], 0, ME); b.add(cyl(1, 14), 0x9a2a20, [-1.45, 4.6, .5], [2.2, .2, 2.2], [Math.PI / 2, 0, -.2], 0, CL); b.add(tor(.06), br, [-1.45, 4.6, .63], 2.1, [0, 0, 0], 0, ME); bl(b, br, -1.45, 4.6, .68, .55, .55, .3, ME); }
    else if (zi === 4) { const st = 0x6a6078; bx(b, st, 0, -.5, 0, 4.6, 2, 3); bx(b, 0x8a7e94, 0, .65, 0, 4, .3, 2.6); for (const x of [-1.7, 1.7]) col(b, x, .8, .6, 6, .9, 0x8a7e94); bx(b, st, 0, 7.9, 0, 4.8, .7, 1.8); bx(b, st, 0, 4, -.5, 2.8, 6.4, .8); sc(b, 'hourglass', { gold: 0xc89a40, trim: 0x8a6a38, glass: 0xffe0a8 }, [0, 8.3, 0], 1.7, { glass: .6 }); }
    else { const c = 0xd8ccc0; bx(b, 0xb0a294, 0, -.4, 0, 3.4, 1.8, 3.4); bx(b, c, 0, .8, 0, 2.4, .8, 2.4); col(b, 0, 1.1, 0, 6.6, 1.7, c); for (let i = 0; i < 22; i++) { const a = i * .9; bx(b, 0xb0a294, Math.sin(a) * .9, 1.7 + i * .27, Math.cos(a) * .9, .5, .16, .12, a); } figure(b, 0, 8.3, 0, 2, 0xc89848); }
  }, S, 481 + zi);
}
// ---- zhluky pri okrajoch: v 0, 1 vyššie (do 1.6 m), v 2 nízke (pod 0.9 m) na strane ku kamere ----
const STONE = [[0x8c8078, 0x726660], [0x98a2b4, 0x747c88], [0xc4b8c4, 0x8c7e98], [0xc4a882, 0xa08660], [0x8a7e94, 0x6a6078], [0xd4c8bc, 0xb0a294]];
const zhluk = (zi, v) => G('zh' + zi + v, () => built((b, R) => {
  const [c, c2] = STONE[zi], wd = 0x7a5630, at = () => [R.range(-1.2, 1.2), R.range(-.9, .9)];
  const drum = (x, z, lay) => { if (lay) { const a = R() * 3; b.m = new T.Matrix4().makeRotationY(a).setPosition(x, .28, z); cy(b, c, 0, 0, 0, .28, .72, S, 8, 1, 0, Math.PI / 2); b.m = null; } else cy(b, c, x, .2, z, .32, .4, S, 8); };
  const stub = (x, z, h) => { bx(b, c2, x, .12, z, .74, .24, .74, .2); b.add(cyl(.9, 8), c, [x, .24 + h / 2, z], [.52, h, .52], [0, 0, 0], 0, S); b.add(cone(5), c2, [x + .06, .3 + h, z], [.45, .24, .45], [.2, 1, .15], 0, S); };
  const crate = (x, z, s, a) => { bx(b, 0x8a6a40, x, s / 2, z, s, s, s, a, W); for (const y of [.12, .88]) bx(b, 0x5a3c22, x, s * y, z, s + .05, s * .1, s + .05, a, W); };
  const barrel = (x, z) => { b.add(cyl(.8, 8), 0x7a5630, [x, .24, z], [.62, .48, .62], [Math.PI, 0, 0], 0, W); b.add(cyl(.8, 8), 0x7a5630, [x, .66, z], [.62, .36, .62], [0, 0, 0], 0, W); for (const y of [.18, .68]) cy(b, 0x3a3030, x, y, z, .32, .07, ME, 8); };
  const sack = (x, z) => { bl(b, 0xc4a878, x, .24, z, .52, .55, .46, CL); bl(b, 0xa88c60, x, .55, z, .16, .14, .16, CL); };
  const pot = (x, z, s) => amphora(b, x, 0, z, s, R.pick([0xa8603a, 0xb87048, 0x9a5838]));
  const blocks = (n, cc = c) => { for (let i = 0; i < n; i++) { const [x, z] = at(); bx(b, R.pick([cc, c2]), x, R.range(.05, .14), z, R.range(.2, .55), R.range(.12, .3), R.range(.18, .4), R() * 3, S, R.range(-.3, .3)); } };
  const crystal = (x, z, col2, h) => { for (let i = 0; i < 5; i++) b.add(cone(4), col2, [x + R.range(-.28, .28), h * .3, z + R.range(-.28, .28)], [.2, h * R.range(.5, 1), .2], [R.range(-.4, .4), R(), R.range(-.4, .4)], 1.1, NO); };
  const fern = (x, z, t) => { for (let i = 0; i < 7; i++) { const a = i * 2.4 + R(), L = R.range(.35, .6), ca = Math.sin(a), sa = Math.cos(a); b.sheet((u, q) => { const r = q * L, wq = .1 * Math.sin(Math.PI * Math.min(1, q * .9 + .08)) * (u * 2 - 1); return [x + ca * r - sa * wq, Math.sin(q * 2.2) * .4, z + sa * r + ca * wq]; }, 1, 5, R.pick([t, dk(t, 1.25)]), { l: NO, one: 1 }); } };
  if (zi === 0) {
    if (v === 0) { wall(b, R, -1.2, .7, -.6, 1.5, .28, [0x8a624e, 0x805a48], [], .6); pot(.95, -.3, 1); pot(1.2, .3, .75); drum(-.6, .4); blocks(6, 0x8a3a26); }
    else if (v === 1) { stub(-.6, -.2, 1.05); drum(.4, -.5, 1); drum(.8, .35, 1); drum(-.1, .6); beam(b, 0x2a1c16, .1, .45, -.1, 2, .14, .6, .3); blocks(7); }
    else { drum(-.5, 0, 1); pot(.6, .2, .6); pot(.9, -.3, .5); blocks(10, 0x8a3a26); bl(b, 0x8a8486, 0, 0, 0, 2, .2, 1.4); }
  } else if (zi === 1) {
    if (v === 0) { bx(b, c2, -.3, .1, -.2, .6, .2, .6); cy(b, c, -.3, .55, -.2, .13, .7, S, 8); bx(b, c, -.3, .98, -.2, .5, .16, .5); bx(b, 0xcfe4ff, -.3, 1.18, -.2, .24, .24, .24, 0, NO, 0, 0, 1.6); b.add(cone(4), c2, [-.3, 1.44, -.2], [.62, .3, .62], [0, .785, 0], 0, S); fern(.7, .1, 0x4a8a5a); fern(-1, .4, 0x3a7a62); bl(b, c2, .5, .14, -.6, .8, .45, .6); }
    else if (v === 1) { cy(b, 0x5a4634, 0, .22, -.3, .22, 1.9, W, 8, .8, 0, Math.PI / 2); cy(b, 0x6a5038, -1.1, .55, .3, .07, 1.2, W, 6); bl(b, 0xd8d0b8, -1.1, 1.2, .34, .22, .28, .2, BO); for (const q of [-1, 1]) { beam(b, 0xc8bc9c, -1.1 + q * .24, 1.45, .3, .48, .05, 0, q * .8, BO); beam(b, 0xc8bc9c, -1.1 + q * .38, 1.68, .3, .26, .04, 0, q * 1.35, BO); } fern(.6, .4, 0x4a8a5a); fern(1.1, -.2, 0x2f6a48); }
    else { fern(-.7, 0, 0x4a8a5a); fern(.2, .5, 0x3a7a62); fern(.8, -.3, 0x2f6a48); bl(b, c2, -.1, .1, -.3, .9, .4, .7); for (let i = 0; i < 5; i++) { const x = .4 + R.range(-.35, .35), z = .4 + R.range(-.3, .3), h = R.range(.08, .2); cy(b, 0xd8d0c0, x, h / 2, z, .03, h, NO, 4); bl(b, 0xb08a70, x, h, z, .13, .07, .13, NO); } }
  } else if (zi === 2) {
    if (v === 0) { stub(-.5, -.2, 1.2); drum(.5, -.3, 1); drum(.3, .55); blocks(6); crystal(1, .3, 0xb060ff, .7); }
    else if (v === 1) { bx(b, c, -.2, .2, -.3, 1.7, .36, .5, .25, S, 0, .12); b.tri3([-.9, .05, .4], [.5, .05, .55], [-.15, .75, .3], c2); b.tri3([.5, .05, .55], [-.9, .05, .4], [-.15, .75, .3], c2); crystal(.95, -.2, 0x9a70ff, 1.3); crystal(-1, .1, 0xb060ff, .6); blocks(5); }
    else { drum(-.6, 0, 1); drum(.5, .3); crystal(.6, -.4, 0xb060ff, .7); blocks(9); }
  } else if (zi === 3) {
    if (v === 0) { crate(-.6, -.3, .66, .2); barrel(.3, -.4); barrel(.85, 0); sack(.15, .45); sack(-.9, .35); }
    else if (v === 1) { for (const x of [-.8, .8]) cy(b, wd, x, .55, -.3, .06, 1.2, W, 6); beam(b, wd, 0, 1.08, -.3, 1.8, .09, 0); for (let i = 0; i < 4; i++) { beam(b, 0x6a4a2a, -.55 + i * .36, .8, -.18, 1.6, .045, 0, 1.45 - i * .02); b.add(cone(4), 0xc0c8d0, [-.46 + i * .36, 1.66, -.18], [.1, .24, .05], [0, 0, -.1], 0, ME); } sc(b, 'scutum', { cloth: 0x9a2a20, trim: 0xd8b050, gold: 0xd8b050 }, [-1.1, .42, .2], .9, 0, ME); barrel(1.15, .2); sack(.2, .5); }
    else { sack(-.8, 0); sack(-.45, .25); sack(-.65, .1); crate(.5, -.2, .46, .5); beam(b, 0x6a4a2a, .1, .06, .5, 1.6, .05, .4); b.add(cone(4), 0xc0c8d0, [.95, .08, .14], [.1, .3, .05], [Math.PI / 2, 0, 1.2], 0, ME); bl(b, 0xc89848, .8, .16, .35, .34, .3, .36, ME); bx(b, 0x9a2a20, .8, .34, .35, .06, .12, .34, 0, CL); }
  } else if (zi === 4) {
    const gear = (x, y, z, r, rx) => { b.m = new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, R() * 3, 0)).setPosition(x, y, z); b.add(cyl(1, 14), 0xa8823c, [0, 0, 0], [r * 1.7, .12, r * 1.7], [0, 0, 0], 0, ME); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; bx(b, 0xa8823c, Math.cos(a) * r, 0, Math.sin(a) * r, r * .28, .11, r * .3, -a, ME); } cy(b, 0x6a4a28, 0, .08, 0, r * .25, .12, ME, 8); b.m = null; };
    if (v === 0) { gear(-.4, .12, 0, .8, 0); gear(-.3, .34, .1, .5, .12); gear(.8, .6, -.4, .6, 1.25); crystal(.7, .4, 0xffc040, .8); blocks(4); }
    else if (v === 1) { stub(-.7, -.2, 1.1); bx(b, c2, .5, .25, -.2, .8, .5, .8); cy(b, 0xc89a40, .5, .54, -.2, .34, .08, ME, 8); b.tri3([.5, .57, -.45], [.5, .57, .05], [.5, .95, .05], 0xc89a40); b.tri3([.5, .57, .05], [.5, .57, -.45], [.5, .95, .05], 0xc89a40); gear(.1, .1, .6, .45, 0); blocks(5); }
    else { gear(-.5, .09, 0, .65, .08); gear(.6, .08, .25, .4, -.1); crystal(.4, -.45, 0xffc040, .6); blocks(8); }
  } else {
    if (v === 0) { barrel(-.7, -.3); barrel(-.15, -.45); crate(.6, -.25, .6, .3); sack(.2, .25); sack(-.65, .35); pot(1.15, .3, .8); }
    else if (v === 1) { bx(b, wd, 0, .46, -.2, 1.7, .1, .5, 0, W); for (const x of [-.7, .7]) bx(b, dk(wd, .8), x, .22, -.2, .1, .44, .42, 0, W); pot(-1.15, .1, 1); pot(1.1, -.1, .9); for (let i = 0; i < 3; i++) { const x = -.5 + i * .5; cy(b, 0xa8603a, x, .14, .45, .17, .28, S, 8, 1.3); bl(b, 0x4a7a30, x, .42, .45, .42, .34, .42, NO, 0, -3); bl(b, [0xe86a4a, 0xf0d8c0, 0x9a6ad8][i], x, .6, .45, .2, .14, .2, NO, .1, -3); } }
    else { for (let i = 0; i < 3; i++) { const x = -.8 + i * .75, z = R.range(-.3, .3); cy(b, 0xc4a060, x, .14, z, .26, .28, CL, 8, 1.25); for (let k = 0; k < 4; k++) bl(b, R.pick([0xc83a28, 0xd89030, 0x6a8a30]), x + R.range(-.14, .14), .32, z + R.range(-.14, .14), .16, .16, .16, NO, 0, -3); } pot(.2, .55, .55); sack(-.3, -.55); }
  }
}, S, 501 + zi * 3 + v));
// dlažba uprostred miestnosti: štvorec 8 × 8, tlmený, bez kruhov
const dlazba = (zi) => G('dl' + zi, () => built((b, R) => {
  const P = [[0x4a403c, 0x8c7c72, 0x7a4238], [0x5a6470, 0x9aa4b0, 0x5c7a62], [0x6a5c80, 0xc4b8c4, 0xb8965c], [0x8c6844, 0xc8a878, 0x8a4434], [0x4a4058, 0x8a7a80, 0xa8864c], [0x7c726a, 0xa49c92, 0x86604e]][zi];
  const t = (x, z, w, d, c, a = 0) => bx(b, c, x, 0, z, w, .012 + R() * .004, d, a, S);
  for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) { const m = Math.max(Math.abs(i), Math.abs(j)); if (R.chance(m > 3 ? .14 : .07)) continue; const x = i * .72, z = j * .72;
    if (m === 5) { t(x, z, .66, .66, P[0]); if ((i + j) & 1) t(x, z, .3, .3, P[1]); }
    else if (m === 4) t(x, z, .68, .68, P[1]);
    else if (zi === 1) t(x + R.range(-.08, .08), z + R.range(-.08, .08), R.range(.4, .62), R.range(.4, .62), (i * 3 + j) % 4 ? P[1] : P[2], R.range(-.4, .4));
    else if (zi === 3) t(x, z, .7, .34, (i + j) & 1 ? P[1] : P[0]);
    else t(x, z, .66, .66, m <= 1 ? (i === 0 || j === 0 ? P[2] : P[0]) : (i + j) & 1 ? P[0] : P[1]); }
}, S, 531 + zi));
// ploché nerovnosti: vypadnuté dosky, škáry, nános
const platne = (zi, v) => G('pl' + zi + v, () => built((b, R) => {
  const [c, c2] = STONE[zi].map(q => dk(q, zi === 5 ? .5 : .72)); for (let i = 0; i < 6; i++) bx(b, R.pick([c, c2, dk(c2, .8)]), R.range(-1.3, 1.3), .01, R.range(-1.3, 1.3), R.range(.16, .4), .05 + R() * .03, R.range(.14, .3), R() * 3, S); // tmavšie a menšie než podlaha, nech nevyzerajú ako papiere
  for (let i = 0; i < 9; i++) bx(b, dk(c2, .55), R.range(-1.5, 1.5), .012, R.range(-1.5, 1.5), R.range(.3, .9), .014, .035, R() * 3, S);
  for (let i = 0; i < 14; i++) bl(b, R.pick([c, c2]), R.range(-1.4, 1.4), .02, R.range(-1.4, 1.4), R.range(.08, .2), R.range(.04, .1), R.range(.08, .18), S, 0, -3, R() * 6);
  if (zi === 1 || zi === 5) for (let i = 0; i < 12; i++) bl(b, R.pick([0x3a5a34, 0x46683a]), R.range(-1.3, 1.3), .012, R.range(-1.3, 1.3), R.range(.1, .2), .03, R.range(.08, .16), NO, 0, -3, R() * 6);
}, S, 541 + zi * 2 + v));

// ===== rozmiestnenie =====
export function scenyRim(F, api) {
  const { R, put, occ, mark, mats, lk, L } = api, zi = L.town ? 5 : clamp(LOOKS.indexOf(lk) - 10, 0, 4), cliff = lk.mode === 'cliff', beach = lk.mode === 'beach', w = L.w, D = .7071;
  // okrajové políčka so smerom von
  const edge = []; for (let k = 0; k < L.flag.length; k++) {
    if (!L.flag[k]) continue; let nx = 0, nz = 0; const i = k % w, j = k / w | 0; if (i < 3 || j < 3 || i >= w - 3 || j >= L.h - 3) continue;
    for (let a = -2; a <= 2; a++) for (let c = -2; c <= 2; c++) if (!L.flag[k + c * w + a]) { const q = a * a + c * c; nx += a / q; nz += c / q; }
    const l = Math.hypot(nx, nz); if (l > .6 && (!L.flag[k + 1] || !L.flag[k - 1] || !L.flag[k + w] || !L.flag[k - w])) edge.push({ x: L.cx(k), z: L.cz(k), y: L.ht[k], nx: nx / l, nz: nz / l });
  }
  R.shuffle(edge);
  const backs = L.back.filter(p => p.type !== 'rock');
  const inB = (x, z) => x > 3 && z > 3 && x < F.hw - 3 && z < F.hh - 3;
  const clear = (x, z, r) => { if (F.d(x, z) < .2) return false; for (let k = 0; k < 10; k++) { const a = k / 10 * TAU; if (F.d(x + Math.cos(a) * r, z + Math.sin(a) * r) < .2) return false; } return true; };
  // nič vysoké nesmie stáť medzi kamerou a schodnou plochou: z pohľadu kamery vec zakrýva pás dlhý asi .85 × výška
  const seen = (x, z, fy, top, r) => { const h = top - fy; if (h < 1.1) return true; const len = h * .85 + .4; for (let t = 0; t <= len; t += .6) for (const o of [-r * .8, 0, r * .8]) { const px = x - D * (t + r * .5) + D * o, pz = z - D * (t + r * .5) - D * o, c = L.i(px, pz); if (c >= 0 && L.flag[c] && L.ht[c] < top - .9) return false; } return true; };
  const floorNear = (x, z) => { const c = L.near(x, z, 12); return c < 0 ? null : L.ht[c]; };
  const backFree = (x, z, r) => !backs.some(p => Math.hypot(p.x - x, p.z - z) < r + 5.5 * p.s);
  const groundMin = (x, z, r) => Math.min(F.h(x, z), F.h(x + r * .7, z), F.h(x - r * .7, z), F.h(x, z + r * .7), F.h(x, z - r * .7));
  const buried = (x, z, r, y) => [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r], [r * .7, r * .7], [-r * .7, -r * .7], [r * .7, -r * .7], [-r * .7, r * .7]].some(([a, b]) => F.h(x + a, z + b) - y > 1.3);
  const placed = [], sunk = (x, z, r, fy) => cliff ? fy - .12 : beach ? Math.max(groundMin(x, z, r * .5), F.wl - .25) : Math.min(groundMin(x, z, r), fy);
  const piers = (x, z, r, y) => { if (!cliff) return; const c = lk.tp || lk.tr, k = C.set(c).multiplyScalar(R.range(1.1, 1.35)); put(pilier(R.int(0, 2)), mats.prop, x, y - .2, z, [r, y + 12, r], R() * 6, { c: k }); };
  const C = new T.Color();
  // diely: k kľúč geometrie, f stavba, r polomer, h výška, gap odstup od okraja, q koľko najviac, sp najmenší rozostup rovnakých, mat, sh, extra(x, y, z, ry, s)
  function scatter(list, budget) {
    let n = 0, turn = 0; const cnt = list.map(() => 0);
    for (const e of edge) {
      if (n >= budget) break;
      for (let t = 0; t < list.length; t++) {
        const idx = (turn + t) % list.length, P = list[idx]; if (cnt[idx] >= P.q) continue;
        const s = R.range(.92, 1.08), r = P.r * s; let off = 1.15 + (P.gap || 0) + r + R() * (P.jit == null ? .8 : P.jit);
        // k vode sa ide po normále, kým nie je dosť hlboko; mólo začína presne na brehu
        if (P.water || P.shore) { off = 1.5; const lim = P.water ? F.wl - .35 : F.wl + .2; while (off < 17 && F.h(e.x + e.nx * off, e.z + e.nz * off) > lim) off += .5; if (off >= 17) continue; if (P.water) off += r * .7; }
        const x = e.x + e.nx * off, z = e.z + e.nz * off;
        if (!inB(x, z) || occ(x, z, r * .85) || !backFree(x, z, r)) continue;
        if (placed.some(p => p[2] === P && Math.hypot(p[0] - x, p[1] - z) < (P.sp || 12))) continue;
        if (!clear(x, z, r)) continue;
                if (P.dry && beach && F.h(x, z) < F.wl - .2) continue;
        if (P.water && !(F.h(x, z) < F.wl - .25 && F.h(x + r * .7, z) < F.wl && F.h(x - r * .7, z) < F.wl)) continue;
        const fy = e.y, y = P.water || P.shore ? F.wl - (P.sink || 0) : sunk(x, z, r, fy); if (!cliff && !P.water && !P.shore && (fy - y > 2.2 || y - fy > .9)) continue;
        if (!seen(x, z, fy, y + P.h * s, r) || !cliff && buried(x, z, r, y)) continue;
        const ry = P.free ? R() * TAU : Math.atan2(-e.nx, -e.nz) + (P.turn || 0) + R.range(-.18, .18);
        put(G(P.k, P.f), P.mat || mats.prop, x, y + (P.dy || 0), z, s, ry, { sh: P.sh == null ? 1 : P.sh });
        if (!P.water && !P.shore && !P.noPier) piers(x, z, r * 1.08, y);
        if (P.extra) P.extra(x, y, z, ry, s);
        mark(x, z, r); placed.push([x, z, P]); cnt[idx]++; n++; turn = idx + 1; break;
      }
    }
  }
  // bod vo vlastných súradniciach dielu -> do sveta
  const loc = (x, z, ry, s, lx, lz) => [x + (Math.cos(ry) * lx + Math.sin(ry) * lz) * s, z + (-Math.sin(ry) * lx + Math.cos(ry) * lz) * s];
  const P = (k, f, r, h, q, o = {}) => ({ k, f, r, h, q, ...o });
  // drobné skupinky popri okraji (mimo cesty)
  function fill(list, chance, lo = .5, hi = 1.6) {
    for (const e of edge) {
      if (!R.chance(chance)) continue; const p = R.pick(list), off = 1 + R.range(lo, hi), x = e.x + e.nx * off + R.range(-.5, .5), z = e.z + e.nz * off + R.range(-.5, .5);
      if (!inB(x, z) || F.d(x, z) < (p.min || .45) || occ(x, z, p.r || .4)) continue;
      const fy = e.y, gy = F.h(x, z), y = p.water ? F.wl : cliff ? fy - .1 : gy; if (p.water ? gy > F.wl - .25 : !cliff && Math.abs(gy - fy) > 1.8) continue; if (beach && !p.water && gy < F.wl - .1) continue;
      if (cliff && gy < fy - .8 && !p.float) continue;
      const s = R.range(.75, 1.15); if (p.h && !seen(x, z, fy, y + p.h * s, p.r)) continue;
      put(p.g(), p.mat || mats.prop, x, y + (p.dy || 0), z, s, R() * TAU, { sh: p.sh }); mark(x, z, p.r || .4);
    }
  }
  // roje a hmyz: po miestnostiach
  function life(kind, colr, n, spread, ylo, yhi, per, at = .7) {
    for (const r of L.rooms) if (R.chance(per)) { const a = R() * TAU, x = r.x + Math.cos(a) * r.hw * CELL * at, z = r.z + Math.sin(a) * r.hh * CELL * at; put(swarm(kind, colr, n, spread, ylo, yhi, 1 + (r.id % 3)), swarmM(), x, r.h, z, 1, 0); }
  }
  // ploché ozdoby podlahy: nízke, tlmené, len na rovnej zemi a mimo stredu, kde padajú znamenia
  function floor(f, per, lift = 0) {
    for (const r of L.rooms) for (let t = 0; t < per; t++) {
      const x = r.x + R.range(-r.hw + 1.5, r.hw - 1.5) * CELL, z = r.z + R.range(-r.hh + 1.5, r.hh - 1.5) * CELL, c = L.i(x, z); if (c < 0 || L.flag[c] !== 1 || L.kind[c] === 1 || L.room[c] !== r.id) continue;
      const y = L.hAtI(c, x, z); if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => Math.abs(L.hAt(x + a, z + b, -99) - y) > .02) || occ(x, z, .6)) continue;
      put(f(), mats.prop, x, y + lift, z, R.range(.7, 1.1), R() * TAU);
    }
  }
  // veľké siluety ďalej od cesty
  function far(f, step, d0, d1, chance, yo, h, rad, o = {}) {
    for (let gz = 6; gz < F.hh - 6; gz += step) for (let gx = 6; gx < F.hw - 6; gx += step) {
      const x = gx + R.range(-step * .3, step * .3), z = gz + R.range(-step * .3, step * .3), d = F.d(x, z); if (d < d0 || d > d1 || !R.chance(chance) || occ(x, z, rad) || !backFree(x, z, rad) || !clear(x, z, rad)) continue;
      const fy = floorNear(x, z); if (fy == null) continue; const y = o.water ? F.wl : yo(x, z, fy); if (o.water && F.h(x, z) > F.wl - .4) continue; const s = R.range(.85, 1.2);
      if (!seen(x, z, fy, y + h * s, rad) || !cliff && !o.water && buried(x, z, rad, y)) continue; const v = f(), ry = o.face ? Math.PI / 4 + R.range(-.6, .6) : R() * TAU; put(v[0], v[1] || mats.prop, x, y, z, s, ry, { sh: o.sh }); if (o.extra) o.extra(x, y, z, ry, s);
      if (o.pier) piers(x, z, rad * o.pier, y); mark(x, z, rad);
    }
  }

  // vznášajúce sa balvany nad priepasťou
  function rubble(tint, step, chance) {
    for (let gz = 6; gz < F.hh - 6; gz += step) for (let gx = 6; gx < F.hw - 6; gx += step) {
      const x = gx + R.range(-3, 3), z = gz + R.range(-3, 3), d = F.d(x, z); if (d < 3 || d > 16 || !R.chance(chance) || occ(x, z, 1.5)) continue; const fy = floorNear(x, z); if (fy == null) continue;
      const c = C.set(tint).multiplyScalar(R.range(.9, 1.3)); for (let i = 0; i < 4; i++) put(rockGeo(1 + i, 2, .9), anim('bob'), x + R.range(-2, 2), fy - R.range(.8, 3.5), z + R.range(-2, 2), R.range(.12, .55), R() * 6, { sh: 0, c });
    }
  }
  // orientačný bod: veľká stavba tam, odkiaľ ju vidno z čo najviac miestností
  {
    const H = [9.6, 11, 11.6, 10.4, 11, 10.6][zi], c = [];
    for (let gz = 10; gz < F.hh - 10; gz += 4) for (let gx = 10; gx < F.hw - 10; gx += 4) {
      const d = F.d(gx, gz); if (d < 3.6 || d > 15 || occ(gx, gz, 3) || !clear(gx, gz, 3.6)) continue; const fy = floorNear(gx, gz); if (fy == null) continue; const y = cliff ? fy - 2.2 : beach ? Math.max(F.h(gx, gz), F.wl - .4) : F.h(gx, gz);
      if (!seen(gx, gz, fy, y + H, 3.2) || !cliff && buried(gx, gz, 3.4, y)) continue; let sum = 0; for (const r of L.rooms) { const q = Math.hypot(r.x - gx, r.z - gz); if (q < 48) sum += 1 - q / 60; } c.push([sum, gx, gz, y]);
    }
    c.sort((a, b) => b[0] - a[0]); const got = [];
    for (const [, x, z, y] of c) { if (got.length >= 3) break; if (got.some(q => Math.hypot(q[0] - x, q[1] - z) < 55)) continue; const ry = Math.PI / 4;
      put(G('bod' + zi, () => bod(zi)), mats.prop, x, y, z, 1, ry, { sh: 1 }); piers(x, z, 4.2, y); mark(x, z, 5); got.push([x, z]);
      if (zi === 4) { put(gearGeo(20, 3.4, .4, 0x8a6a38, 0x6a5030), anim('zL'), x - 2, y + 5, z - 2.4, 1, ry); put(gearGeo(14, 2.3, .4, 0x9a7a48, 0x8a6a38), anim('zR'), x + 2.6, y + 2.8, z - 1.2, 1, ry); put(G('cifernik', cifernik), mats.prop, x + .2, y - .4, z + .2, 1.85, ry); put(rucicky(), anim('zR'), x + .2, y + 5, z + .5, 1.85, ry, { sh: 0 }); }
    }
  }
  // Koloseum: dlhé hľadiská po obvode, obrátené dnu k aréne
  if (zi === 3) {
    const done = [];
    for (const span of [1.15, .75, .5]) for (const e of edge) {
      if (done.length >= 7) break; if (e.nx + e.nz > -.2) continue;
      for (let off = 4; off <= 10; off += 1.5) {
        const x = e.x + e.nx * off, z = e.z + e.nz * off, ry = Math.atan2(-e.nx, -e.nz); if (!inB(x, z) || done.some(q => Math.hypot(q[0] - x, q[1] - z) < 24)) break;
        const pts = []; for (let i = 0; i <= 6; i++) for (const t of [-.5, 2.5, 5.4]) { const [lx, lz] = arcAt(-span / 2 + i * span / 6, t), q = loc(x, z, ry, 1, lx, lz); pts.push([q[0], q[1], t]); }
        const fy = e.y, y = Math.min(F.h(x, z), fy); if (fy - y > 2.4) continue;
        if (!pts.every(([px, pz, t]) => inB(px, pz) && F.d(px, pz) > (t < 0 ? .9 : 1.2) && !occ(px, pz, .3) && F.h(px, pz) - y < .9 + Math.max(0, t) * .62 && seen(px, pz, fy, y + 1.2 + t * .9, .8))) continue;
        put(hladisko(span), mats.prop, x, y, z, 1, ry, { sh: 1 }); put(dav(span), ghostM(), x, y, z, 1, ry, { sh: 0 }); for (const [px, pz] of pts) mark(px, pz, 1.3); done.push([x, z]); break;
      }
    }
  }
  if (zi === 0) { // Pompeje v popole
    scatter([
      P('dom0', () => domus(0), 2.7, 3.9, 9, { sp: 14 }), P('forum', forum, 2.6, 4.6, 7, { sp: 16 }), P('odl0', () => odliatky(0), 1.3, .6, 6), P('lavopad', lavopad, 1.7, 3.4, 8, { noPier: 1, extra: (x, y, z, ry, s) => put(tok(), lavaM(), x, y, z, s, ry) }),
      P('pult', pult, 1.9, 2.1, 6), P('dom1', () => domus(1), 2.7, 3.9, 9, { sp: 14 }), P('obluk', obluk, 2.7, 6, 5, { sp: 20, sh: 1 }), P('odl2', () => odliatky(2), 1.3, 1.5, 5), P('ohen', ohen, 1, .9, 9, { sp: 9, free: 1 }), P('odl1', () => odliatky(1), 1.3, 1.4, 5),
    ], 60);
    fill([{ g: () => det('pop0', () => popol(0)), r: .7, min: .6 }, { g: () => det('pop1', () => popol(1)), r: .7, min: .6 }, { g: () => det('amf', () => built((b) => { amphora(b, -.2, 0, 0, 1); amphora(b, .25, .12, .2, .85, 0xb87048, 1.4); amphora(b, .1, 0, -.35, .7, 0x9a5838); }, NO)), r: .5, h: .9 }], .3, .2, 1.1);
    floor(() => det('popf0', () => popol(0)), 2);
    far(() => [G('lavopad', lavopad), null], 17, 4, 20, .5, (x, z, fy) => fy - 4.5, 3.4, 1.8, { face: 1, extra: (x, y, z, ry, s) => put(tok(), lavaM(), x, y, z, s, ry) });
    far(() => R.chance(.5) ? [G('dom0', () => domus(0)), null] : [G('forum', forum), null], 14, 4, 18, .55, (x, z, fy) => fy - R.range(2.5, 6), 4.6, 2.8, { face: 1, pier: 1 });
    life('ember', [0xff7a20, 0xffa030], 22, 5, -6, -2, .8, 1.15);
  } else if (zi === 1) { // háj Diany
    scatter([
      P('tholos', tholos, 2.7, 5, 4, { sp: 26, dry: 1 }), P('galera', galera, 3.6, 4.2, 4, { water: 1, sink: .35, sp: 22, noPier: 1, free: 1, gap: .4 }), P('oltar', oltar, 1.6, 2.8, 7, { dry: 1 }), P('mostik', mostik, .9, 2, 8, { shore: 1, sp: 10 }),
      P('tabor0', () => tabor(0), 1.9, 2.3, 4, { dry: 1 }), P('akv', () => akvadukt(0), 3.6, 5, 4, { sp: 26, turn: 0 }), P('tabor1', () => tabor(1), 1.9, 2.3, 4, { dry: 1 }), P('kmen', kmen, 1.4, .9, 8, { turn: Math.PI / 2 }), P('lekna', lekna, 1.6, .2, 20, { water: 1, sp: 6, free: 1, sh: 0, noPier: 1 }),
    ], 70);
    fill([{ g: () => det('paprad', () => paprad(0x4a8a5a)), mat: mats.leaf, r: .5 }, { g: () => det('paprad2', () => paprad(0x3a7a62)), mat: mats.leaf, r: .5 }, { g: () => det('huby', () => built((b, r) => { for (let i = 0; i < 7; i++) { const x = r.range(-.45, .45), z = r.range(-.3, .3), h = r.range(.08, .24); cy(b, 0xd8d0c0, x, h / 2, z, .035, h, NO, 4); bl(b, r.pick([0xb08a70, 0x8c6a5a]), x, h, z, .17, .09, .17, NO, 0, -2); } }, NO)), r: .6 }], .55, .1, 2.4);
    fill([{ g: () => det('lekna', lekna), water: 1, r: 1.3, sh: 0 }], .3, 2, 6);
    far(() => [G('akv', () => akvadukt(0)), null], 19, 6, 22, .5, (x, z) => Math.max(F.h(x, z), F.wl - .3), 5, 3.6, { face: 1 });
    far(() => [G('tholos', tholos), null], 23, 7, 22, .55, (x, z) => Math.max(F.h(x, z), F.wl - .3), 5, 2.7);
    life('fly', [0xc8f080, 0x9ae8d0], 14, 4, .4, 2.6, .9); life('moth', [0xe8f0ff, 0xb8d0f0], 4, 2, .7, 1.7, .5, .5);
  } else if (zi === 2) { // Fórum tisícich brán
    scatter([
      P('brana0', () => brana(0), 2, 5.1, 8, { sp: 13 }), P('janus', janus, 1, 3.5, 8), P('kolonada', kolonada, 3.2, 4.1, 6, { sp: 18 }), P('kluc', kluc, 1.3, 6, 5, { sp: 20 }),
      P('rostra', rostra, 2.4, 5, 4, { sp: 22 }), P('brana1', () => brana(1), 2, 5.1, 8, { sp: 13 }), P('obl2', () => built((b) => sc(b, 'arch', M(0xc0b2bc, { trim: 0xd8a848 }))), 3, 5, 4, { sp: 24 }),
    ], 50);
    fill([{ g: () => det('trosk1', () => trosky(1)), r: .7, min: .5 }], .2, .2, 1.1);
    const cl = [0x7c7088, 0xb4a8b8];
    for (let v = 0; v < 3; v++) far(() => [G('ostrov' + v, () => ostrov(cl, v)), null], 17, 4, 22, .5, (x, z, fy) => fy - R.range(1, 4.5), 3.5, 2.6, { face: 1 });
    rubble(0x8a7c9a, 9, .7);
    life('fly', [0xc090ff, 0xffd080], 10, 5, .5, 3.5, .6, 1);
  } else if (zi === 3) { // Krvavé Koloseum
    scatter([
      P('stan0', () => stan(0), 1.9, 2.4, 6, { sp: 8 }), P('tropaion', tropaion, 1.2, 3.4, 6), 
      P('balista', balista, 1.7, 1.9, 5), P('ohnisko', ohnisko, 1.6, 1.3, 7, { free: 1, noPier: 1 }), P('cvic', cvicisko, 1.9, 1.8, 6), P('klietka', klietka, 1.5, 2.1, 5), P('orol', orol, .8, 4.2, 6), P('stan1', () => stan(1), 1.9, 2.4, 6, { sp: 8 }),
    ], 60);
    fill([{ g: () => det('trosk0', () => trosky(0)), r: .8, min: .5 }], .3, .2, 1.6);
    far(() => R.chance(.5) ? [G('stan0', () => stan(0)), null] : [G('stan1', () => stan(1)), null], 7, 3, 14, .5, (x, z) => F.h(x, z), 2.4, 1.9, { face: 1, sh: 1 });
    life('bird', [0x2a1c16, 0x3a2a1e], 4, 3, 5.5, 7.5, .35, 1); life('fly', [0x8a6a3a], 8, 5, .2, 2.2, .35);
  } else if (zi === 4) { // Trón času
    const gA = () => gearGeo(18, 1.55, .26, 0xc89a40, 0x8a6a38), gB = () => gearGeo(11, .9, .22, 0x9a7a48, 0xc89a40);
    scatter([
      P('stroj', stojan, 2.5, 4.4, 7, { sp: 15, extra: (x, y, z, ry, s) => { const a = loc(x, z, ry, s, 0, .12), b = loc(x, z, ry, s, 1.75, -.05), c = loc(x, z, ry, s, -1.65, .2); put(gA(), anim('zL'), a[0], y + 2.3 * s, a[1], s, ry); put(gB(), anim('zR'), b[0], y + 1.55 * s, b[1], s, ry); put(gB(), anim('zR'), c[0], y + 1.2 * s, c[1], s * .8, ry); } }),
      P('cifernik', cifernik, 1.7, 5.2, 6, { sp: 16, free: 0, extra: (x, y, z, ry, s) => { const a = loc(x, z, ry, s, 0, .17); put(rucicky(), anim('zR'), a[0], y + 3.2 * s, a[1], s, ry, { sh: 0 }); } }),
      P('hodiny', hodiny, 1.6, 4.6, 3, { sp: 30 }), P('armila', armilaBase, 1.5, 4.5, 6, { extra: (x, y, z, ry, s) => put(armilaRings(), anim('y'), x, y + 3 * s, z, s, ry) }),
      P('hlava0', () => hlavaBoha(0), 2, 2.4, 4, { sp: 18 }), P('kyv', kyvBase, 2, 4.7, 6, { sp: 14, extra: (x, y, z, ry, s) => put(kyvadlo(), anim('sw'), x, y + 4.1 * s, z, s, ry) }), P('hlava1', () => hlavaBoha(1), 2, 2.4, 4, { sp: 18 }),
    ], 50);
    for (const [n, r, c] of [[20, 3.4, 0x8a6a38], [14, 2.3, 0x6a5a4a]]) far(() => [gearGeo(n, r, .4, c, dk(c, .75)), anim(n > 15 ? 'zL' : 'zR')], 12, 4, 20, .6, (x, z, fy) => fy - R.range(1.5, 5), r, r, { face: 1, sh: 0 });
    far(() => [G('cifernik', cifernik), null], 21, 5, 20, .6, (x, z, fy) => fy - R.range(1.5, 5), 4.6, 1.8, { pier: 1.2 });
    rubble(0x7a6c86, 10, .55);
    life('sand', [0xffc860, 0xe0a040], 24, 4, 1, 3, .8, 1.15); life('fly', [0xffc040], 8, 5, .5, 3.5, .5, 1);
  } else { // ostrov na Tibere
    scatter([
      P('stanok0', () => stanok(0), 1.8, 2.5, 4, { dry: 1, sp: 7 }), P('vila0', () => vila(0), 3, 4.3, 3, { dry: 1, sp: 12 }), P('fontana', fontana, 2.2, 3, 2, { dry: 1, sp: 30 }), P('stanok1', () => stanok(1), 1.8, 2.5, 3, { dry: 1, sp: 7 }), P('akv1', () => akvadukt(1), 3.6, 5, 4, { sp: 20 }),
      P('vila1', () => vila(1), 3, 5, 3, { dry: 1, sp: 12 }), P('mostik', mostik, .9, 2, 5, { shore: 1, sp: 12, extra: (x, y, z, ry, s) => { const q = loc(x, z, ry, s, 1.8, -3.2); if (F.h(q[0], q[1]) < F.wl - .2) put(G('lodka', lodka), mats.prop, q[0], F.wl - .1, q[1], s, ry + 1.57, { sh: 1 }); } }),
      P('pergola', pergola, 2.1, 2.7, 3, { dry: 1 }), P('pradlo', pradlo, 1.9, 2.1, 3, { dry: 1, mat: mats.leaf }), P('lodka', lodka, 1.8, 1, 5, { water: 1, sink: .1, free: 1, sp: 12, noPier: 1 }),
    ], 46);
    fill([{ g: () => det('zah0', () => zahon([0xe86a4a, 0xf0d8c0])), mat: mats.leaf, r: .8 }, { g: () => det('zah1', () => zahon([0x9a6ad8, 0xf0f0ff])), mat: mats.leaf, r: .8 }], .25, .2, 2);
    far(() => [G('vila' + (0), () => vila(0)), null], 13, 4, 20, .5, (x, z) => Math.max(F.h(x, z), F.wl - .3), 4.3, 3, { face: 1 });
    far(() => [G('akv1', () => akvadukt(1)), null], 17, 6, 22, .6, (x, z) => Math.max(F.h(x, z), F.wl - .3), 5, 3.6, { face: 1 });
    far(() => [G('lodka', lodka), null], 11, 4, 18, .6, () => F.wl - .1, 1, 1.8, { water: 1 });
    life('moth', [0xf0c040, 0xf0f0f0, 0xe87840], 5, 2.5, .6, 1.8, 1, .55); life('bird', [0xb0aca8, 0x8a8890], 5, 4, 5, 7, .9, .8);
  }
  // zhluky po celom obvode miestností a drobnosti, čo z nich vedú dnu
  const HP = [['shards', 0], ['flora', 0xe4ecff], ['rubble', 0], ['dry', 0xb0985c], ['rubble', 0], ['flora', 0xf0b0b8]][zi];
  const heap = (x, z, y, k) => { const n = k || HP[0]; put(heapGeo(n, k ? 0 : HP[1]), n === 'rubble' || n === 'shards' ? mats.prop : mats.leaf, x, y, z, R.range(.7, 1.15), R() * TAU); };
  const onFloor = (x, z) => { const c = L.i(x, z); return c >= 0 && L.flag[c] === 1 && L.kind[c] !== 1 ? F.h(x, z) : null; };
  const anchors = [], gap = zi === 5 ? 9 : 7.5;
  for (const e of edge) {
    if (anchors.some(a => Math.hypot(a[0] - e.x, a[1] - e.z) < gap)) continue; anchors.push([e.x, e.z]);
    // nízke veci a drť tesne pri okraji (po zemi sa dá chodiť, nič neblokujú)
    for (let k = 0; k < 2; k++) { const t = R.range(-2.6, 2.6), x = e.x - e.nz * t + e.nx * R.range(0, .7), z = e.z + e.nx * t + e.nz * R.range(0, .7), y = onFloor(x, z); if (y != null) heap(x, z, y, k ? 'rubble' : null); }
    if (R.chance(.5)) { const t = R.range(-2, 2), x = e.x + e.nx * .45 - e.nz * t, z = e.z + e.nz * .45 + e.nx * t, y = onFloor(x, z); if (y != null) put(rockGeo(20 + R.int(0, 1), 1, .8), mats.prop, x, y + .08, z, R.range(.14, .26), R() * 6, { c: C.set(lk.tr).multiplyScalar(1.2) }); }
    // zhluk za hranou
    for (let t = 0; t < 4; t++) {
      const off = 1.6 + t * .5 + R() * .3, tx = R.range(-1, 1), x = e.x + e.nx * off - e.nz * tx, z = e.z + e.nz * off + e.nx * tx;
      if (!inB(x, z) || occ(x, z, 1) || !backFree(x, z, .5) || !clear(x, z, .9)) continue;
      const fy = e.y, y = cliff ? fy - .1 : beach ? Math.max(F.h(x, z), F.wl - .05) : F.h(x, z); if (!cliff && (beach && F.h(x, z) < F.wl - .15 || Math.abs(y - fy) > 1.7)) continue;
      const hi = seen(x, z, fy, y + 1.6, 1.2), v = hi ? R.int(0, 1) : 2;
      put(zhluk(zi, zi === 5 ? (hi ? 0 : 2) : v), mats.prop, x, y, z, R.range(1.15, 1.4), Math.atan2(-e.nx, -e.nz) + R.range(-.4, .4), { sh: hi && v === 0 ? 1 : 0 }); piers(x, z, 1.7, y); mark(x, z, 1.4); break;
    }
    // nízka zostava (do 0,5 m) tesne pri okraji vnútri
    if (zi !== 5 && anchors.length % 2) { const x = e.x - e.nx * .35, z = e.z - e.nz * .35, y = onFloor(x, z); if (y != null && !occ(x, z, .3)) put(zhluk(zi, 2), mats.prop, x, y - .04, z, R.range(.5, .62), Math.atan2(-e.nx, -e.nz) + R.range(-.3, .3), { sh: 0 }); }
    // porast: spáleniská, háj, cvičisko, mesto
    const veg = [[['deadtree', 1, 3.4]], [['cypress', 1, 5], ['tree', 0, 4.4], ['bush', 0, 1.2], ['cypress', 2, 5], ['bush', 1, 1.2]], [], [['bush', 2, 1.1], ['cypress', 1, 5]], [], [['cypress', 1, 5], ['bush', 0, 1.2], ['olive', 1, 3]]][zi];
    if (veg.length) for (let k = 0, n = zi === 1 ? 7 : zi === 5 ? 2 : 1; k < n; k++) {
      if (zi !== 1 && !R.chance(.5)) continue; const off = R.range(2.2, 6), t = R.range(-3.5, 3.5), x = e.x + e.nx * off - e.nz * t, z = e.z + e.nz * off + e.nx * t; if (!inB(x, z) || occ(x, z, .7) || F.d(x, z) < 1) continue;
      const y = F.h(x, z); if (cliff ? y < e.y - 1.2 : beach && F.wl - y > -.1) continue; let [p, pv, h] = R.pick(veg); if (!seen(x, z, e.y, y + h, .9)) { if (zi === 0 || zi === 3) continue; p = 'bush'; pv = 0; }
      put(plantGeo(p, pv, p === 'bush' || p === 'tree' ? lk.gc : 0), mats.leaf, x, y - .08, z, R.range(.75, 1.1), R() * 6, { sh: p === 'bush' ? 0 : 1 }); mark(x, z, .8);
    }
  }
  // okolo stojacich predmetov
  for (const p of L.props) if (R.chance(.45)) { const a = R() * TAU, x = p.x + Math.cos(a) * 1.25, z = p.z + Math.sin(a) * 1.25, y = onFloor(x, z); if (y != null && Math.abs(y - p.y) < .1) heap(x, z, y); }
  // stredy miestností: jedna dlažba a ploché nerovnosti okolo
  for (const r of L.rooms) {
    let floor8 = 0;
    for (const W8 of [8, 6, 4.4]) { const y = onFloor(r.x, r.z); if (y == null) break; const h = W8 / 2; let ok = true, top = y; for (let a = -h; a <= h + .01 && ok; a += h / 3) for (let c = -h; c <= h + .01; c += h / 3) { const q = onFloor(r.x + a, r.z + c); if (q == null || Math.abs(q - y) > .12) { ok = false; break; } top = Math.max(top, q); } if (ok) { put(dlazba(zi), mats.prop, r.x, top + .006, r.z, W8 / 8, 0); floor8 = h + 1; break; } }
    const n = Math.round(r.hw * r.hh / 6);
    for (let i = 0; i < n; i++) { const x = r.x + R.range(-r.hw + 1, r.hw - 1) * CELL, z = r.z + R.range(-r.hh + 1, r.hh - 1) * CELL; if (Math.max(Math.abs(x - r.x), Math.abs(z - r.z)) < floor8 + 1) continue; const y = onFloor(x, z); if (y == null || [[1.5, 0], [-1.5, 0], [0, 1.5], [0, -1.5]].some(([a, c]) => Math.abs((onFloor(x + a, z + c) ?? -99) - y) > .08)) continue;
      put(platne(zi, zi === 5 ? i & 1 : R.int(0, 1)), mats.prop, x, y + .012, z, R.range(.8, 1.2), R() * TAU); if (R.chance(.5)) heap(x + R.range(-1, 1), z + R.range(-1, 1), y); }
  }
}

// ===== tie isté stavby pre otvorený ostrov: meno: [polomer, výška, null, varianty] =====
const o = (r, h, ...f) => [r, h, null, (v) => { cele = 1; try { return f[v % f.length](); } finally { cele = 0; } }];
export const RIMSKE = {
  r_dom: o(2.7, 3.9, () => domus(0), () => domus(1)), r_forum: o(2.6, 4.6, forum), r_odliatky: o(1.3, 1.5, () => odliatky(1), () => odliatky(2)), r_pult: o(1.9, 2.1, pult), r_obluk: o(2.7, 6, obluk), r_tholos: o(2.7, 5, tholos), r_lod: o(3.6, 4.2, galera), r_oltar: o(1.6, 2.8, oltar), r_tabor: o(1.9, 2.3, () => tabor(0), () => tabor(1)),
  r_akvadukt: o(3.6, 5, () => akvadukt(0), () => akvadukt(1)), r_kmen: o(1.4, .9, kmen), r_brana: o(2, 5.1, () => brana(0), () => brana(1)), r_janus: o(1, 3.5, janus), r_kolonada: o(3.2, 4.1, kolonada), r_kluc: o(1.3, 6, kluc), r_rostra: o(2.4, 5, rostra), r_stan: o(1.9, 2.4, () => stan(0), () => stan(1)), r_tropaion: o(1.2, 3.4, tropaion),
  r_balista: o(1.7, 1.9, balista), r_ohnisko: o(1.6, 1.3, ohnisko), r_cvicisko: o(1.9, 1.8, cvicisko), r_klietka: o(1.5, 2.1, klietka), r_orol: o(.8, 4.2, orol), r_cifernik: o(1.7, 5.2, cifernik), r_hodiny: o(1.6, 4.6, hodiny), r_hlava: o(2, 2.4, () => hlavaBoha(0), () => hlavaBoha(1)), r_stanok: o(1.8, 2.5, () => stanok(0), () => stanok(1)),
  r_vila: o(3, 4.6, () => vila(0), () => vila(1)), r_fontana: o(2.2, 3, fontana), r_pergola: o(2.1, 2.7, pergola), r_lodka: o(1.8, 1, lodka), r_kopa0: o(1.3, .9, () => zhluk(0, 0), () => zhluk(0, 1)), r_kopa1: o(1.3, .9, () => zhluk(1, 0), () => zhluk(1, 1)), r_kopa2: o(1.3, .9, () => zhluk(2, 0), () => zhluk(2, 1)), r_kopa3: o(1.3, .9, () => zhluk(3, 0), () => zhluk(3, 1)), r_kopa4: o(1.3, .9, () => zhluk(4, 0), () => zhluk(4, 1)),
};
