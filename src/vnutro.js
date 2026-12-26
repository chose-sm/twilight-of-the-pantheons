// created by Samuel 26.12.2026
// ===== Vnútro miestností: pevné zostavy, medzi ktorými sa chodí a bojuje =====
// furnish(L) volá level.js na konci úspešného generovania: vlastná náhoda, pridáva len do L.props a flag = 2.
// vnGeo(type, th) volá propGeo z models.js pre typy 'vn.<kus>.<variant>.<zem>'.
import * as T from 'three';
import { PB, LM, box, cyl, cone, ball, tor, dk } from './mesh.js';
import { sc } from './sc.js';
import { ZONES, ACTS } from './data.js';
import { rng, clamp, TAU } from './util.js';

const C = 2;
// ---------- kusy: každý sa zmestí do jedného políčka (2 × 2 m), dlhé presahujú len nízko do susedného zaznačeného ----------
let ST, WO, ME, CL, BO, NO; // vrstvy materiálov sa čítajú až pri stavbe: modul sa môže vyhodnotiť skôr než mesh.js
const bx = (b, c, x, y, z, w, h, d, ry = 0, l = ST, rx = 0, rz = 0, g = 0) => b.add(box(), c, [x, y, z], [w, h, d], [rx, ry, rz], g, l);
const cy = (b, c, x, y, z, r, h, l = ST, n = 9, t = 1, rx = 0, rz = 0) => b.add(cyl(t, n), c, [x, y, z], [r * 2, h, r * 2], [rx, 0, rz], 0, l);
const bl = (b, c, x, y, z, sx, sy, sz, l = ST, g = 0, d = -2, ry = 0) => b.add(ball(d), c, [x, y, z], [sx, sy, sz], [0, ry, 0], g, l);
const jar = (b, c, x, z, s, y = 0, tip = 0) => { const pr = [[.1, 0], [.21, .12], [.26, .34], [.18, .54], [.085, .64], [.125, .74]]; const M = new T.Matrix4().makeRotationZ(tip).setPosition(x, y, z), old = b.m; b.m = M; b.sheet((u, w) => { const q = w * (pr.length - 1), i = Math.min(pr.length - 2, q | 0), f = q - i, r = (pr[i][0] + (pr[i + 1][0] - pr[i][0]) * f) * s, a = -u * TAU; return [Math.sin(a) * r, (pr[i][1] + (pr[i + 1][1] - pr[i][1]) * f) * s, Math.cos(a) * r]; }, 10, 7, c, { wrap: 1, one: 1, l: ST }); b.m = old; };
const rubble = (b, R, c, c2, n, rx, rz, s = .2) => { for (let i = 0; i < n; i++) { const q = s * R.range(.4, 1.5); bx(b, R.pick([c, c2]), R.range(-rx, rx), q * .25, R.range(-rz, rz), q * R.range(.8, 1.8), q * .7, q, R() * 3, ST, R.range(-.4, .4), R.range(-.4, .4)); } };
const flame = (b, c, x, y, z, s) => { for (let i = 0; i < 3; i++) b.add(cone(5), c, [x + Math.sin(i * 2.1) * s * .25, y + s * (.45 - i * .07), z + Math.cos(i * 2.1) * s * .25], [s * (.55 - i * .12), s * (1.1 - i * .2), s * (.55 - i * .12)], [0, i, 0], 2.4, LM.fire); };
const brazier = (b, P, x, z) => { cy(b, P.iron, x, .42, z, .06, .84, ME, 6); cy(b, P.iron, x, .04, z, .26, .08, ME, 8); cy(b, P.gold, x, .9, z, .3, .18, ME, 10, 1.5); flame(b, P.tc, x, .96, z, .46); };
const crate = (b, P, x, z, s, ry, y = 0) => { bx(b, P.wood, x, y + s / 2, z, s, s, s, ry, WO); for (const k of [.08, .92]) bx(b, P.wd, x, y + s * k, z, s * 1.07, s * .1, s * 1.07, ry, WO); };
const barrel = (b, P, x, z) => { cy(b, P.wood, x, .22, z, .26, .44, WO, 10, 1.22); cy(b, P.wood, x, .64, z, .317, .4, WO, 10, .82); for (const y of [.14, .72]) cy(b, P.iron, x, y, z, .31, .07, ME, 10); };
const sack = (b, c, x, z, s = 1) => { bl(b, c, x, .22 * s, z, .52 * s, .5 * s, .44 * s, CL, 0, -1); bl(b, dk(c, .8), x, .5 * s, z, .17 * s, .14 * s, .17 * s, CL); };
const wheel = (b, c, x, y, z, r, rz = 0) => { b.add(tor(.09), c, [x, y, z], r * 2, [0, Math.PI / 2, rz], 0, WO); for (let i = 0; i < 4; i++) bx(b, c, x, y, z, .06, r * 1.9, .07, 0, WO, i * .785 + rz); cy(b, c, x, y, z, .09, .16, WO, 8, 1, 0, Math.PI / 2); };
const stele = (b, P, R, x, z, h) => { const t = R.range(-.12, .12); bx(b, P.st, x, h / 2, z, .48, h, .2, R.range(-.2, .2), ST, 0, t); cy(b, P.st, x - t * h / 2, h, z, .24, .2, ST, 12, 1, Math.PI / 2); bx(b, P.dk, x - t * h * .3, h * .7, z + .11, .24, .05, .02); bx(b, P.dk, x - t * h * .25, h * .55, z + .11, .3, .05, .02); };

const PIECES = {
  // zvyšok múru z kvádrov, výška klesá jedným smerom
  wall(b, R, P, v) { const h = [1.9, 1.3, .75, .5][v]; bx(b, P.dk, 0, .12, 0, 1.95, .24, .7); let y = .24; for (let r = 0; y < h; r++, y += .34) { let x = -.95 + (r & 1) * .2; while (x < .9) { const w = Math.min(.95 - x, R.range(.36, .7)); if (w < .15) break; const top = h - (x + .95) * (h - .4) * .45; if (y < top) bx(b, R.chance(.25) ? P.dk : R.pick([P.st, P.lt]), x + w / 2, y + .17, R.range(-.02, .02), w - .03, .32, .52); x += w; } } if (v === 0) bx(b, P.tr, -.6, h + .05, 0, .7, .14, .62); rubble(b, R, P.st, P.dk, 6, .9, .8); },
  // roh chrámu: stĺp s kusom kladia
  pillar(b, R, P, v) { bx(b, P.dk, 0, .14, 0, 1.3, .28, 1.3); const h = v ? 2.2 : 3.3; if (P.eg) { cy(b, P.st, 0, .28 + h / 2, 0, .36, h, ST, 14, .86); for (const y of [.55, h - .2, h]) cy(b, P.tr, 0, y, 0, .39, .1); if (!v) { cy(b, P.lt, 0, h + .46, 0, .34, .36, ST, 14, 1.55); bx(b, P.lt, 0, h + .74, 0, 1, .2, 1); } } else { cy(b, P.lt, 0, .42, 0, .5, .24, ST, 16, .9); cy(b, P.st, 0, .5 + h / 2, 0, .34, h, ST, 16, .85); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; bx(b, P.lt, Math.sin(a) * .31, .5 + h * .48, Math.cos(a) * .31, .07, h * .92, .05, a); } if (!v) { cy(b, P.lt, 0, h + .65, 0, .3, .3, ST, 16, 1.6); bx(b, P.lt, 0, h + .9, 0, .98, .22, .98); bx(b, P.tr, .25, h + 1.14, 0, 1.3, .26, .7, .1); } } if (v) { b.add(cone(5), P.st, [.05, h + .62, 0], [.5, .34, .5], [.2, 1, .25], 0, ST); } rubble(b, R, P.st, P.lt, 7, .9, .9); },
  // spadnuté kladie / bubny stĺpa: leží nízko pozdĺž +x
  drums(b, R, P, v) { if (v) { bx(b, P.lt, .1, .28, 0, 1.7, .42, .55, .12, ST, 0, .12); bx(b, P.tr, .1, .53, 0, 1.6, .1, .58, .12, ST, 0, .12); bx(b, P.st, -.55, .14, .55, .55, .28, .42, -.4); } else for (let i = 0; i < 3; i++) { const x = -.62 + i * .62; cy(b, i % 2 ? P.lt : P.st, x, .32, R.range(-.14, .14), .32, .52, ST, 14, 1, 0, Math.PI / 2 + R.range(-.2, .2)); } rubble(b, R, P.st, P.lt, 7, .9, .8); },
  well(b, R, P) { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; bx(b, i % 2 ? P.st : P.lt, Math.sin(a) * .64, .36, Math.cos(a) * .64, .36, .72, .24, a); } cy(b, 0x10303a, 0, .46, 0, .55, .04, NO, 16); for (const s of [-1, 1]) bx(b, P.wd, s * .68, 1.2, 0, .12, 1.7, .12, 0, WO); cy(b, P.wood, 0, 1.75, 0, .08, 1.5, WO, 8, 1, 0, Math.PI / 2); for (const s of [-1, 1]) bx(b, P.c1, s * .42, 2.2, 0, .95, .07, 1.15, 0, CL, 0, -s * .45); cy(b, P.iron, .15, 1.35, 0, .015, .8, ME, 4); cy(b, P.wood, .15, .9, 0, .13, .2, WO, 8, 1.2); jar(b, P.clay, .72, .6, .75); },
  cart(b, R, P, v) { const burnt = P.z === 10, wc = burnt ? 0x2e201a : P.wood; bx(b, wc, 0, .56, 0, 1.5, .1, .9, 0, WO); for (const z of [-.45, .45]) bx(b, burnt ? 0x221814 : P.wd, 0, .76, z, 1.55, .32, .07, 0, WO); bx(b, wc, -.76, .76, 0, .07, .32, .9, 0, WO); for (const z of [-.54, .54]) wheel(b, wc, -.3, .4, z * 1.02, .4); bx(b, wc, .95, .3, .2, .9, .07, .07, 0, WO, 0, -.4); bx(b, wc, .95, .3, -.2, .9, .07, .07, 0, WO, 0, -.4); if (burnt) { for (let i = 0; i < 6; i++) bx(b, 0x1c1410, R.range(-.5, .5), .72, R.range(-.3, .3), .55, .08, .1, R() * 3, WO, 0, R.range(-.4, .4)); for (let i = 0; i < 5; i++) bl(b, 0xff6a1a, R.range(-.6, .6), .65, R.range(-.3, .3), .1, .07, .1, NO, 1.6); } else if (v) { for (let i = 0; i < 3; i++) jar(b, P.clay, -.4 + i * .42, R.range(-.15, .15), .8, .6); } else { crate(b, P, -.35, 0, .46, .2, .6); sack(b, P.sk, .3, .1, .9); sack(b, P.sk, .25, -.2, .8); } },
  stall(b, R, P, v) { bx(b, P.wood, 0, .42, .2, 1.6, .84, .6, 0, WO); bx(b, P.wd, 0, .87, .2, 1.75, .08, .74, 0, WO); for (const x of [-.85, .85]) { bx(b, P.wd, x, 1.05, -.5, .09, 2.1, .09, 0, WO); bx(b, P.wd, x, .95, .55, .09, 1.9, .09, 0, WO); } for (let i = 0; i < 6; i++) bx(b, i % 2 ? P.c1 : P.c2, -.77 + i * .308, 2.06, .02, .308, .05, 1.28, 0, CL, .16); for (let i = 0; i < 5; i++) { const x = -.62 + i * .31; if (v) jar(b, P.clay, x, .2, .45, .91); else for (let k = 0; k < 3; k++) bl(b, R.pick([0xc83a28, 0xd89030, 0x7a9a30, 0xe0c060]), x + R.range(-.08, .08), .97, .2 + R.range(-.16, .16), .15, .14, .15, NO, 0, -3); } crate(b, P, -.55, -.55, .42, .3); sack(b, P.sk, .5, -.55, .9); },
  jars(b, R, P, v) { if (v) { bx(b, P.wood, 0, .5, -.3, 1.6, .08, .5, 0, WO); for (const x of [-.75, .75]) bx(b, P.wd, x, .25, -.3, .09, .5, .45, 0, WO); for (let i = 0; i < 4; i++) jar(b, i % 2 ? P.clay : P.clay2, -.54 + i * .36, -.3, .58, .54); } else { jar(b, P.clay2, -.5, -.4, 1.35); bx(b, P.tr, -.5, .48, -.4, .5, .08, .5, .78); } jar(b, P.clay, .35, -.15, 1.15); jar(b, P.clay2, .7, .45, .8); jar(b, P.clay, -.35, .35, .9, .22, 1.45); crate(b, P, -.75, .4, .34, .5); rubble(b, R, P.clay, P.clay2, 6, .9, .9, .1); },
  crates(b, R, P, v) { crate(b, P, -.4, -.3, .72, .2); crate(b, P, -.38, -.28, .46, -.35, .72); crate(b, P, .48, -.4, .55, -.1); barrel(b, P, .5, .3); if (v) { barrel(b, P, -.15, .45); sack(b, P.sk, -.7, .5); } else { sack(b, P.sk, -.45, .48, 1.1); sack(b, P.sk, -.05, .6, .9); } },
  sarco(b, R, P, v) { bx(b, P.dk, 0, .12, 0, 1.9, .24, 1.2); bx(b, P.st, 0, .5, 0, 1.6, .54, .82); bx(b, P.gold, 0, .72, 0, 1.64, .08, .86, 0, ME); const open = v ? .34 : 0; bx(b, P.lt, open * .6, .88, open, 1.7, .2, .9, open * .5); bl(b, P.gold, -.45 + open * .6, 1.05, open, .36, .24, .34, ME, 0, -1); bx(b, P.c1, .12 + open * .6, 1.02, open, .9, .1, .44, open * .5, CL); for (let i = 0; i < 4; i++) { const x = -.66 + i * .44; jar(b, P.lt, x, .78, .42); bl(b, [P.tr, P.gold, P.c1, P.lt][i], x, .36, .78, .2, .2, .2, ST, 0, -1); } },
  altar(b, R, P, v) { bx(b, P.dk, 0, .1, 0, 1.9, .2, 1.3); bx(b, P.st, 0, .28, 0, 1.5, .18, 1); bx(b, P.lt, 0, .66, 0, 1, .6, .62); bx(b, P.st, 0, 1.02, 0, 1.3, .14, .82); bx(b, P.c1, 0, 1.11, 0, .5, .04, .86, 0, CL); bx(b, P.c1, 0, .78, .43, .5, .66, .03, 0, CL); if (v) { cy(b, P.gold, 0, 1.22, 0, .26, .18, ME, 12, 1.5); flame(b, P.tc, 0, 1.28, 0, .42); } else { b.add(tor(.13), P.gold, [0, 1.52, 0], .62, [0, 0, 0], .3, ME); cy(b, P.gold, 0, 1.18, 0, .12, .14, ME, 8); } brazier(b, P, -.8, .66); brazier(b, P, .8, .66); for (const x of [-.45, .45]) { cy(b, 0xe8dcc0, x, 1.2, .2, .035, .2, NO, 6); flame(b, P.tc, x, 1.3, .2, .14); } },
  bench(b, R, P, v) { for (const x of [-.6, .6]) bx(b, P.dk, x, .22, .1, .24, .44, .46); bx(b, P.lt, 0, .5, .1, 1.7, .14, .58); if (v) { bx(b, P.st, 0, .86, -.2, 1.7, .5, .12, 0, ST, -.12); jar(b, P.clay, .6, .12, .5, .57); } else { bx(b, P.c1, -.35, .59, .1, .6, .05, .62, 0, CL); bl(b, 0xc8a048, .42, .66, .1, .26, .22, .26, ME, 0, -1); } jar(b, P.clay2, -.85, -.5, .9); },
  tent(b, R, P, v) { const c = P.z === 11 ? 0x7a5a38 : v ? P.c1 : 0xc8b488, l = P.z === 11 ? LM.fur : CL; b.sheet((u, w) => { const s = u * 2 - 1; return [s * .92 * (1 - w * .02), (1.55 - .1 * Math.sin(w * Math.PI)) * (1 - Math.abs(s)) + .03, -.85 + w * 1.5]; }, 8, 5, c, { l, th: .03 }); for (const z of [-.85, .65]) { bx(b, P.wd, 0, .8, z, .08, 1.6, .08, 0, WO); } b.tri3([-.92, .02, -.85], [.92, .02, -.85], [0, 1.55, -.85], dk(c, .7), 0, l); b.tri3([-.92, .02, .65], [-.35, .02, .66], [-.02, 1.52, .65], c, 0, l); b.tri3([.35, .02, .66], [.92, .02, .65], [.02, 1.52, .65], c, 0, l); bx(b, P.c2, 0, 1.66, -.85, .36, .24, .03, 0, CL); bx(b, P.wd, 0, .95, .88, 1.3, .08, .08, 0, WO); for (const x of [-.6, .6]) bx(b, P.wd, x, .5, .88, .09, 1, .09, 0, WO); for (let i = 0; i < 4; i++) { const x = -.42 + i * .28; cy(b, P.wood, x, .8, .9, .025, 1.55, WO, 5, 1, -.06); b.add(cone(4), 0xc0c8d0, [x, 1.68, .85], [.1, .24, .05], [0, 0, 0], 0, ME); } },
  cage(b, R, P, v) { bx(b, P.wd, 0, .1, 0, 1.7, .2, 1.4, 0, WO); for (const x of [-.78, .78]) for (const z of [-.62, .62]) bx(b, P.iron, x, .95, z, .13, 1.6, .13, 0, ME); for (const y of [.26, 1.72]) { for (const z of [-.62, .62]) bx(b, P.iron, 0, y, z, 1.6, .1, .1, 0, ME); for (const x of [-.78, .78]) bx(b, P.iron, x, y, 0, .1, .1, 1.3, 0, ME); } for (let i = 1; i < 8; i++) { const x = -.78 + i * .195; cy(b, P.iron, x, .98, -.62, .033, 1.5, ME, 4); if (!v || i < 3 || i > 5) cy(b, P.iron, x, .98, .62, .033, 1.5, ME, 4); } for (let i = 1; i < 6; i++) for (const x of [-.78, .78]) cy(b, P.iron, x, .98, -.62 + i * .207, .033, 1.5, ME, 4); for (let i = 0; i < 4; i++) bx(b, P.iron, -.54 + i * .36, 1.76, 0, .08, .06, 1.34, 0, ME); bl(b, 0xd8d0b8, .25, .34, -.1, .26, .22, .3, BO); for (let i = 0; i < 7; i++) bx(b, 0xc8c0a8, R.range(-.6, .6), .24, R.range(-.45, .45), .42, .06, .06, R() * 3, BO); },
  hull(b, R, P, v) { const L = 2.9; for (const s of [-1, 1]) b.sheet((u, w) => { const t = u * 2 - 1, k = Math.pow(Math.max(0, 1 - t * t * .85), .6), a = w * 1.45; return [t * L / 2 + .5, Math.max(.02, (1 - Math.cos(a)) * (.95 + .5 * t * t)), s * Math.sin(a) * .7 * k]; }, 12, 5, v ? P.wd : P.wood, { l: WO, th: .07, c2: P.wd }); for (let i = 0; i < 5; i++) { const x = -.6 + i * .55; for (const s of [-1, 1]) bx(b, P.wd, x, .62, s * .5, .09, i > 2 ? 1.25 : .8, .09, 0, WO, s * .45); bx(b, P.wood, x, .3, 0, .22, .06, .9, 0, WO); } cy(b, P.wd, -.2, 1.25, 0, .09, 2.3, WO, 7, .8, 0, .3); b.sheet((u, w) => [-.55 + u * .9 - w * .2, 2.1 - w * 1.1 - .1 * Math.sin(u * 3) * w, .08 + Math.sin(u * 3.1) * .25], 6, 6, P.c1, { l: CL, th: .02 }); b.add(tor(.15), P.wd, [1.95, 1.3, 0], .5, [0, 0, -.6], 0, WO); rubble(b, R, P.wood, P.wd, 6, 1, .9, .16); },
  obelisk(b, R, P, v) { bx(b, P.dk, -.55, .3, 0, .85, .6, .85); bx(b, P.st, -.55, .75, 0, .6, .34, .6, .2, ST, 0, .15); const tilt = v ? .08 : -.05; b.add(cyl(.66, 4), P.lt, [.75, .34, .12], [.72, 1.9, .72], [0, .2, Math.PI / 2 + tilt], 0, ST); b.add(cone(4), P.gold, [1.9, .34 + tilt, -.12], [.48, .48, .48], [0, .2, -Math.PI / 2 + tilt], .2, ME); for (let i = 0; i < 6; i++) bx(b, P.tr, .1 + i * .24, .62 - i * .012, .16 - i * .045, .09, .03, .26, .2); rubble(b, R, P.lt, P.st, 8, 1, .9); },
  ribs(b, R, P, v) { const c = 0xd8d0b4, c2 = 0xb0a488; bl(b, c, -.7, .38, 0, .72, .62, .66, BO, 0, 0); bx(b, c, -1.02, .2, 0, .4, .2, .38, 0, BO); for (const s of [-1, 1]) { bl(b, 0x1a120c, -.92, .48, s * .17, .16, .18, .16, NO); b.add(cone(5), c2, [-.6, .74, s * .34], [.17, .6, .17], [s * .7, 0, .5], 0, BO); } for (let i = 0; i < 6; i++) { const x = -.2 + i * .34, h = (v ? 1.15 : .8) * (1 - i * .09); cy(b, c2, x, .14, 0, .1, .28, BO, 6, 1, 0, Math.PI / 2); for (const s of [-1, 1]) b.sheet((u, w) => [x + (w - .5) * .07 * (1 - u * .7) + u * u * .15, Math.sin(u * 2.2) * h, s * (.12 + Math.sin(u * 2.7) * .55 * (1 - i * .06))], 7, 1, c, { l: BO, th: .06 }); } rubble(b, R, c, c2, 9, 1.2, .9, .12); },
  wreck(b, R, P, v) { const gear = (x, y, z, r, rx, ry) => { const old = b.m; b.m = new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, 0, 'YXZ')).setPosition(x, y, z); b.add(tor(.13), P.gold, [0, 0, 0], r * 2, [0, 0, 0], 0, ME); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; bx(b, P.gold, Math.cos(a) * r * 1.14, Math.sin(a) * r * 1.14, 0, r * .24, r * .2, .14, 0, ME, 0, a); } for (let i = 0; i < 3; i++) bx(b, 0x7a5a28, 0, 0, 0, r * 2, .09, .09, 0, ME, 0, i * 1.047); cy(b, P.iron, 0, 0, 0, r * .2, .22, ME, 8, 1, Math.PI / 2); b.m = old; }; gear(-.1, .78, -.35, .78, -.18, .15); gear(.62, .14, .4, .5, -Math.PI / 2 + .12, .7); if (v) { sc(b, 'hourglass', { stone: P.st, light: P.lt, trim: P.gold, gold: P.gold, iron: P.iron, glass: 0xffe0a8 }, [-.7, 0, .5], .72, { glass: .6 }); } else { gear(-.72, .5, .38, .34, .25, -.8); bx(b, P.iron, .7, .7, -.55, .09, 1.5, .09, 0, ME, 0, -.3); cy(b, P.gold, .93, 1.4, -.55, .2, .08, ME, 12, 1, Math.PI / 2); } for (let i = 0; i < 8; i++) bl(b, 0xffd060, R.range(-.9, .9), .06, R.range(-.9, .9), .1, .08, .1, NO, 1.2, -3); },
  camp(b, R, P, v) { for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; bl(b, P.dk, .1 + Math.sin(a) * .42, .09, .1 + Math.cos(a) * .42, .24, .18, .22, ST); } for (let i = 0; i < 3; i++) bx(b, P.wd, .1, .14, .1, .72, .11, .11, i * 1.05, WO, 0, .12); flame(b, P.tc, .1, .1, .1, .52); for (const a of [0, 2.1, 4.2]) bx(b, P.wd, .1 + Math.sin(a) * .28, .7, .1 + Math.cos(a) * .28, .05, 1.45, .05, 0, WO, -Math.cos(a) * .36, Math.sin(a) * .36); cy(b, P.iron, .1, .7, .1, .18, .24, ME, 10, 1.25); cy(b, P.wood, -.65, .16, -.55, .16, .9, WO, 8, 1, 0, Math.PI / 2); if (v) { sack(b, P.sk, .7, -.6); jar(b, P.clay, -.75, .6, .8); } else { bx(b, P.c1, -.6, .06, .55, .5, .1, .9, .5, CL); bl(b, P.c2, -.78, .14, .9, .3, .2, .3, CL, 0, -1); } },
  graves(b, R, P, v) { stele(b, P, R, -.55, -.3, v ? 1.35 : .95); stele(b, P, R, .25, -.5, v ? .7 : 1.45); stele(b, P, R, .65, .25, .7); bx(b, P.dk, -.3, .09, .45, .62, .18, .95, R.range(-.2, .2)); bx(b, P.st, -.3, .22, .5, .46, .09, .78, .1); bl(b, 0xc8c0a8, .35, .12, .7, .24, .22, .28, BO); for (const x of [-.85, .85]) { cy(b, 0xe8dcc0, x, .14, .6, .05, .28, NO, 6); flame(b, P.tc, x, .26, .6, .2); } },
  fountain(b, R, P, v) { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; bx(b, P.lt, Math.sin(a) * .78, .26, Math.cos(a) * .78, .52, .5, .22, a); } cy(b, 0x2a6a80, 0, .34, 0, .72, .05, NO, 20); cy(b, P.st, 0, .7, 0, .16, .9, ST, 10); cy(b, P.lt, 0, 1.18, 0, .46, .16, ST, 16, 1.6); cy(b, 0x5ab0c8, 0, 1.27, 0, .66, .03, NO, 16); if (v) bl(b, P.tr, 0, 1.55, 0, .34, .52, .34, ST, 0, -1); else for (let i = 0; i < 4; i++) b.add(cone(4), P.gold, [Math.sin(i * 1.57) * .1, 1.55, Math.cos(i * 1.57) * .1], [.14, .5, .14], [Math.cos(i * 1.57) * .4, 0, -Math.sin(i * 1.57) * .4], 0, ME); for (let i = 0; i < 4; i++) bx(b, 0x8ad0e0, Math.sin(i * 1.57 + .5) * .6, .8, Math.cos(i * 1.57 + .5) * .6, .04, .9, .04, 0, NO, 0, 0, .25); },
  desk(b, R, P, v) { bx(b, P.wd, 0, .72, 0, 1.5, .1, .76, 0, WO); for (const x of [-.65, .65]) bx(b, P.wood, x, .35, 0, .12, .68, .66, 0, WO); for (let i = 0; i < 6; i++) cy(b, i % 2 ? 0xe8dcc0 : 0xd0bc90, R.range(-.6, .6), .82, R.range(-.25, .25), .06, .4, CL, 8, 1, 0, Math.PI / 2 + (i % 3 - 1) * .5); bx(b, P.c1, .3, .78, .1, .36, .03, .46, .4, CL); cy(b, P.gold, -.55, 1.0, -.2, .1, .36, ME, 8, .5); flame(b, P.tc, -.55, 1.18, -.2, .18); for (let k = 0; k < 2; k++) { const y = .3 + k * .62; bx(b, P.wd, .05, y, -.72, 1.6, .08, .34, 0, WO); for (let i = 0; i < 7; i++) cy(b, i % 3 ? 0xd8c8a0 : P.c2, -.62 + i * .22, y + .14, -.72, .07, .34, CL, 8, 1, Math.PI / 2); } for (const x of [-.78, .88]) bx(b, P.wood, x, .78, -.72, .1, 1.55, .38, 0, WO); if (v) { sc(b, 'hourglass', { stone: P.st, light: P.lt, trim: P.gold, gold: P.gold, iron: P.iron, glass: 0xffe0a8 }, [.75, 0, .55], .5, { glass: .5 }); } else jar(b, P.clay, .75, .55, .9); },
  trophy(b, R, P, v) { bx(b, P.dk, 0, .18, 0, 1.1, .36, 1.1); bx(b, P.st, 0, .46, 0, .8, .2, .8); bx(b, P.wd, 0, 1.55, 0, .13, 2, .13, 0, WO); bx(b, P.wd, 0, 2.02, 0, 1.15, .09, .09, 0, WO); bx(b, P.c1, 0, 1.55, .02, .9, .82, .05, 0, CL); bx(b, P.gold, 0, 1.55, .06, .26, .26, .02, 0, ME, 0, .785); b.add(ball(-1), P.gold, [0, 2.62, 0], [.34, .3, .36], [0, 0, 0], 0, ME); bx(b, P.c1, 0, 2.82, 0, .07, .2, .4, 0, CL); const shield = (x, y, z, r, c) => { cy(b, c, x, y, z, r, .09, CL, 14, 1, Math.PI / 2 - .25); cy(b, P.gold, x, y + .02, z + .07, r * .3, .08, ME, 10, 1, Math.PI / 2 - .25); }; shield(-.45, .75, .48, .36, P.c1); shield(.48, .7, .46, .32, v ? P.c2 : P.tr); for (const s of [-1, 1]) { cy(b, P.wood, s * .62, 1.05, -.1, .025, 1.9, WO, 5, 1, 0, s * .3); b.add(cone(4), 0xc0c8d0, [s * .36, 2, -.1], [.1, .28, .05], [0, 0, s * .3], 0, ME); } },
  boulders(b, R, P, v) { for (const [x, z, s] of [[-.35, -.25, 1.15], [.45, .05, .75], [-.1, .55, .5]]) { bl(b, R.pick([P.rk, dk(P.rk, .8)]), x, s * .3, z, s, s * R.range(.6, .9), s * R.range(.7, 1), ST, 0, -1, R() * 6); bl(b, P.moss, x - .05, s * .66, z, s * .6, s * .14, s * .5, NO, 0, -2, R() * 6); } for (let i = 0; i < 16; i++) { const x = R.range(-.95, .95), z = R.range(-.95, .95), h = R.range(.18, .5); bx(b, P.moss, x, h / 2, z, .035, h, .09, R() * 3, NO, R.range(-.35, .35), R.range(-.35, .35)); } if (v) for (let i = 0; i < 6; i++) b.add(cone(4), P.tc, [.6 + R.range(-.25, .25), .3, -.6 + R.range(-.2, .2)], [.2, R.range(.4, .95), .2], [R.range(-.4, .4), R(), R.range(-.4, .4)], 1.1, NO); },
  shrooms(b, R, P, v) { const c = v ? 0x8a5aa8 : 0x6a7ab8; for (const [x, z, h, r] of [[-.35, -.2, 1.35, .52], [.4, .1, .85, .38], [-.1, .55, .45, .24], [.55, -.55, .55, .26]]) { cy(b, 0xd0c8b8, x, h / 2, z, r * .22, h, NO, 8, .7); bl(b, c, x, h, z, r * 2, r * .9, r * 2, NO, 0, -1); for (let i = 0; i < 6; i++) { const a = R() * TAU, q = R.range(.2, .75) * r; bl(b, 0xd8f0ff, x + Math.sin(a) * q, h + r * .42 * Math.sqrt(1 - (q / r) ** 2), z + Math.cos(a) * q, .09, .05, .09, NO, .7, -3); } } for (let i = 0; i < 4; i++) { const a = i * 1.6 + .4; cy(b, 0x4a3528, Math.sin(a) * .55, .09, Math.cos(a) * .55, .08, .9, WO, 6, .4, Math.PI / 2 * Math.cos(a), -Math.PI / 2 * Math.sin(a)); } },
  brazier(b, R, P) { bx(b, P.dk, 0, .12, 0, 1.2, .24, 1.2); bx(b, P.st, 0, .34, 0, .8, .2, .8); cy(b, P.lt, 0, .76, 0, .16, .66, ST, 8, .8); cy(b, P.gold, 0, 1.22, 0, .44, .3, ME, 14, 1.6); flame(b, P.tc, 0, 1.3, 0, .8); for (let i = 0; i < 4; i++) bl(b, P.tr, Math.sin(i * 1.57 + .78) * .5, .34, Math.cos(i * 1.57 + .78) * .5, .2, .22, .2, ST, 0, -1); },
};

// ---------- zem pod zostavou: nízke veci (do 25 cm), ktoré ju viažu s podlahou; neblokujú ----------
function ground(b, R, P, k) {
  const scat = (n, f) => { for (let i = 0; i < n; i++) { const a = R() * TAU, r = .5 + Math.pow(R(), .7) * 1.5; f(Math.sin(a) * r, Math.cos(a) * r); } };
  if (k === 1) { scat(26, (x, z) => { for (let j = 0; j < 4; j++) { const h = R.range(.1, .26); bx(b, R.pick([P.moss, dk(P.moss, 1.3)]), x + R.range(-.1, .1), h / 2, z + R.range(-.1, .1), .03, h, .07, R() * 3, NO, R.range(-.4, .4), R.range(-.4, .4)); } }); scat(14, (x, z) => bl(b, R.pick([0xe8e0f0, 0xe0c860, 0xc88ab0]), x, .09, z, .09, .06, .09, NO, 0, -3)); scat(8, (x, z) => bl(b, P.rk, x, .04, z, .18, .1, .16, ST, 0, -3)); }
  else if (k === 2) { scat(16, (x, z) => bx(b, R.pick([P.clay, P.clay2]), x, .03, z, R.range(.1, .26), .035, R.range(.08, .18), R() * 3)); scat(8, (x, z) => bl(b, P.rk, x, .05, z, .2, .12, .17, ST, 0, -3)); }
  else if (k === 3) { bx(b, P.c1, 0, .022, .55, 2.3, .022, 1.9, 0, CL); bx(b, P.c2, 0, .03, .55, 1.95, .022, 1.55, 0, CL); bx(b, P.c1, 0, .038, .55, 1.7, .022, 1.3, 0, CL); for (let i = 0; i < 12; i++) bx(b, P.c2, -1.05 + i * .19, .02, 1.58, .05, .02, .2, 0, CL); scat(10, (x, z) => bx(b, P.st, x, .05, z, .2, .1, .16, R() * 3)); }
  else if (k === 4) { scat(9, (x, z) => bx(b, R.pick([P.st, P.dk, P.rk]), x, .04, z, R.range(.14, .3), .08, R.range(.12, .24), R() * 3, ST, R.range(-.18, .18), R.range(-.18, .18))); scat(14, (x, z) => bx(b, P.st, x, .07, z, .16, .13, .13, R() * 3, ST, R.range(-.5, .5))); }
  else if (k === 5) { scat(12, (x, z) => bl(b, R.pick([0x4a4446, 0x5a5254, 0x3a3436]), x, 0, z, R.range(.2, .45), .1, R.range(.18, .4), ST, 0, -2, R() * 6)); scat(14, (x, z) => bx(b, R.pick([0x2a1c16, 0x3a2820, 0x8a3a26]), x, .05, z, R.range(.25, .7), .07, .08, R() * 3, WO)); scat(6, (x, z) => bl(b, 0xff6a1a, x, .06, z, .08, .05, .08, NO, 1.4, -3)); }
  else if (k === 6) { scat(18, (x, z) => bx(b, R.pick([0xd0c8ac, 0xb0a890]), x, .035, z, R.range(.2, .5), .055, .06, R() * 3, BO)); scat(5, (x, z) => bl(b, 0xd8d0b4, x, .09, z, .22, .18, .26, BO)); scat(12, (x, z) => bx(b, P.dk, x, .05, z, .18, .1, .15, R() * 3)); }
  else { scat(22, (x, z) => bx(b, R.pick([P.st, P.lt, P.dk]), x, .06, z, R.range(.1, .34), R.range(.07, .15), R.range(.08, .26), R() * 3, ST, R.range(-.3, .3), R.range(-.3, .3))); scat(4, (x, z) => cy(b, P.lt, x, .09, z, .16, .14, ST, 10)); }
}

// ---------- farby zóny ----------
const ZEM = [2, 4, 0, 4, 2, 0, 1, 4, 6, 4, 5, 1, 4, 2, 0], ZEMT = [2, 1, 4];
const CLOTHS = [[0x2f6a8a, 0xd8c49a], [0x3a5a9a, 0xc09a40], [0x9a2a1c, 0xd8a040], [0x2f5fa0, 0xe8d8a0], [0x6a2a6a, 0xc07040], [0x2a5a7a, 0xc8d0c8], [0x5a3a7a, 0x8aa878], [0xa8382a, 0xe8e0d0], [0x1f5a48, 0x8a8a7a], [0x3a4a8a, 0xe8c860], [0x8a2a1c, 0xb8905a], [0x3a6a58, 0xc8d0e0], [0x6a3a8a, 0xd8b060], [0x9a2018, 0xd8b050], [0x5a2a6a, 0xe0b040], [0x2f7a86, 0xe0c890], [0xa8442a, 0xe0d8c0], [0x8a2a20, 0xd8c090]];
const zone = (th) => { let z = ZONES.findIndex(q => q.th === th); if (z >= 0) return z; z = ACTS.findIndex(a => a.th === th); return z < 0 ? 0 : 15 + z; };
const CACHE = {};
export function vnGeo(type, th) {
  ({ stone: ST, wood: WO, metal: ME, cloth: CL, bone: BO, none: NO } = LM);
  const [, name, v, g] = type.split('.'), z = zone(th), k = type + '|' + z; if (CACHE[k]) return CACHE[k];
  const lk = th.look || {}, st = dk(lk.tr || th.wall, 1.12), [c1, c2] = CLOTHS[z];
  const P = { z, eg: z < 5 || z === 15, st, lt: dk(lk.tp || th.fc, 1.2), dk: dk(st, .66), rk: dk(lk.tr || th.wall, .95), tr: dk(th.trim, .6), tc: th.torch, gold: 0xa8883c, iron: 0x4a4448, wood: z === 10 ? 0x4a3226 : 0x7a5434, wd: z === 10 ? 0x2e2018 : 0x503620, clay: 0xb4663a, clay2: 0x9a7a50, sk: 0xc0a878, c1, c2, sand: dk(lk.tp || th.fc, 1.05), moss: z === 6 ? 0x3f7a62 : z === 8 ? 0x3a6a4a : z === 4 ? 0x8a6a40 : 0x5a8a3a };
  const b = new PB({ dl: ST }), R = rng(z * 97 + name.length * 31 + name.charCodeAt(0) * 7 + +v * 13);
  if (name !== 'none') PIECES[name](b, R, P, +v);
  if (g !== 'x') ground(b, R, P, +g);
  return CACHE[k] = b.geo();
}

// ---------- zostavy: [dx, dz, typ, natočenie (štvrtotáčky), mierka]; prvý kus nesie zem; 'w.' = kus odtiaľto ----------
const P4 = (t, v, dx = 0, dz = 0, rot = 0, s = 1) => [dx, dz, t, rot, s, v];
const GROUPS = {
  temple: () => [P4('w.pillar', 0), P4('w.pillar', 1, 1, 0), P4('w.drums', 1, 2, 0), P4('w.pillar', 1, 0, 1, 1, .9), P4('w.drums', 0, 0, 2, 1)],
  ruin: () => [P4('w.wall', 0), P4('w.wall', 1, 1, 0), P4('w.wall', 2, 2, 0), P4('w.drums', 1, 0, 1, 1)],
  lowwall: () => [P4('w.wall', 1), P4('w.wall', 3, 1, 0), P4('urnbig', 0, -1, 0)],
  well: () => [P4('w.well', 0), P4('w.cart', 1, 1, 0), P4('w.jars', 0, 0, 1)],
  market: () => [P4('w.stall', 0), P4('w.stall', 1, 1, 0), P4('w.crates', 0, 2, 0), P4('w.jars', 1, -1, 0)],
  sarco: () => [P4('w.sarco', 0), P4('w.jars', 0, 1, 0), P4('torch', 0, -1, 0), P4('w.sarco', 1, 0, 1)],
  altar: () => [P4('w.altar', 0), P4('torch', 0, -1, 0), P4('torch', 0, 1, 0), P4('w.bench', 1, 0, 1, 2)],
  shrine: () => [P4('w.altar', 1), P4('w.pillar', 1, -1, 0), P4('w.pillar', 0, 1, 0)],
  statues: (z) => [P4(STAT[z], 0), P4('torch', 0, -1, 0), P4(STAT[z], 0, 1, 0, 0, .82), P4('w.bench', 0, 0, 1)],
  tree: (z) => [P4('w.bench', 1), P4(TREE[z], 0, 0, -1), P4(TREE[z], 0, 1, -1, 1, .75), P4('w.jars', 0, 1, 0)],
  tent: () => [P4('w.tent', 0), P4('w.camp', 0, 1, 0), P4('weaponrack', 0, -1, 0), P4('w.crates', 1, 0, -1)],
  camp: () => [P4('w.camp', 1), P4('w.crates', 1, 1, 0), P4('w.tent', 1, -1, 0)],
  cages: () => [P4('w.cage', 0), P4('w.cage', 1, 1, 0), P4('w.crates', 0, 0, 1), P4('torch', 0, -1, 0)],
  cart: () => [P4('w.cart', 0), P4('w.crates', 0, 1, 0), P4('w.drums', 0, 0, 1)],
  ship: () => [P4('w.hull', 0), P4('none', 0, 1, 0), P4('w.crates', 1, -1, 0), P4('anchor', 0, 0, 1)],
  obelisk: () => [P4('w.obelisk', 0), P4('none', 0, 1, 0), P4('w.wall', 3, 0, 1), P4('torch', 0, -1, 0)],
  bones: () => [P4('w.ribs', 0), P4('none', 0, 1, 0), P4('skullpile', 0, -1, 0), P4('w.graves', 1, 0, 1)],
  graves: () => [P4('w.graves', 0), P4('w.graves', 1, 1, 0), P4('deadtree', 0, 0, -1)],
  wreck: () => [P4('w.wreck', 0), P4('w.wreck', 1, 1, 0), P4('hourglass', 0, 0, 1), P4('w.drums', 1, -1, 0)],
  crystals: () => [P4('crystal', 0), P4('w.boulders', 1, 1, 0), P4('crystal', 0, 0, 1, 1, .7)],
  rocks: (z) => [P4('w.boulders', 0), P4('w.boulders', 1, 1, 0), P4(TREE[z], 0, 0, -1, 0, .85)],
  shrooms: () => [P4('w.shrooms', 0), P4('w.shrooms', 1, 1, 0), P4('mushroom', 0, 0, 1), P4('tree', 0, -1, 0, 0, .85)],
  fountain: () => [P4('w.fountain', 0), P4('w.bench', 0, 1, 0), P4('w.bench', 1, -1, 0), P4('cypress', 0, 0, -1)],
  scrolls: () => [P4('w.desk', 0), P4('w.desk', 1, 1, 0), P4('w.brazier', 0, -1, 0), P4('w.crates', 0, 0, 1)],
  trophy: () => [P4('w.trophy', 0), P4('w.trophy', 1, 1, 0, 0, .85), P4('weaponrack', 0, -1, 0), P4('w.bench', 0, 0, 1)],
  gates: () => [P4('gate', 0), P4('w.pillar', 1, 2, 0), P4('w.drums', 0, 1, 1), P4('w.brazier', 0, -2, 0)],
  ash: () => [P4('ashman', 0), P4('ashman', 0, 1, 0, 1, .9), P4('w.wall', 2, 0, -1), P4('w.jars', 0, -1, 0)],
  fire: () => [P4('w.brazier', 0), P4('w.drums', 1, 1, 0), P4('lavarock', 0, 0, 1)],
  stores: () => [P4('w.jars', 1), P4('w.crates', 1, 1, 0), P4('w.jars', 0, 0, 1)],
};
const STAT = ['pharst', 'jackalst', 'lionst', 'pharst', 'setst', 'hecatest', 'hecatest', 'athenast', 'jackalst', 'zeusst', 'marsst', 'stagst', 'augst', 'marsst', 'augst', 'pharst', 'athenast', 'augst'];
const TREE = ['palm', 'palm', 'deadtree', 'palm', 'deadtree', 'deadtree', 'tree', 'olive', 'deadtree', 'cypress', 'deadtree', 'tree', 'cypress', 'cypress', 'deadtree', 'palm', 'olive', 'cypress'];
// jednotlivé miesta a mestá
const SETS = [
  ['ship', 'stores', 'tree', 'well', 'ruin', 'statues', 'market'], ['sarco', 'statues', 'temple', 'stores', 'graves', 'lowwall'], ['altar', 'statues', 'temple', 'ruin', 'trophy', 'cages', 'fire'], ['obelisk', 'statues', 'temple', 'sarco', 'fountain', 'stores'], ['bones', 'crystals', 'cart', 'ruin', 'rocks', 'tent'],
  ['ship', 'stores', 'cart', 'temple', 'well', 'lowwall'], ['tree', 'shrooms', 'rocks', 'altar', 'statues', 'ruin'], ['temple', 'statues', 'fountain', 'tree', 'stores', 'ruin'], ['graves', 'bones', 'shrine', 'crystals', 'temple', 'cages'], ['temple', 'statues', 'altar', 'crystals', 'fountain', 'ruin'],
  ['cart', 'ash', 'well', 'ruin', 'market', 'temple', 'fire'], ['tree', 'rocks', 'statues', 'tent', 'altar', 'camp'], ['temple', 'gates', 'statues', 'scrolls', 'ruin', 'trophy'], ['tent', 'cages', 'trophy', 'cart', 'statues', 'stores', 'camp'], ['wreck', 'scrolls', 'temple', 'crystals', 'shrine', 'ruin'],
  ['market', 'well', 'tree', 'stores'], ['tent', 'tree', 'stores', 'camp'], ['market', 'fountain', 'tree', 'stores'],
];
// do arény len jeden rad políčok pri stene
const EDGE = [['w.wall', 2], ['w.pillar', 1], ['w.brazier', 0], ['w.jars', 0], ['w.trophy', 0], ['w.drums', 0]];

const BLOCK = 2;
export function furnish(L) {
  const th = L.th, z = zone(th), R = rng((L.seed ^ 0x2f6e2b1) + z * 101), w = L.w, id = (i, j) => j * w + i, set = SETS[z];
  const zem = z < 15 ? ZEM[z] : ZEMT[z - 15];
  // chodby: políčka miestnosti, ktoré s nimi susedia, sú vchody
  const doors = L.rooms.map(() => []);
  for (let k = 0; k < L.flag.length; k++) if (L.room[k] >= 0 && L.flag[k]) for (const o of [1, -1, w, -w]) if (L.room[k + o] === -2 && L.flag[k + o]) { doors[L.room[k]].push([k % w, k / w | 0]); break; }
  // priechodnosť celej mapy od štartu: všetko voľné dosiahnuteľné a kryté spojitými štvorcami 2 × 2, aby prešli aj veľké príšery
  const Q = new Int32Array(L.flag.length), D = new Uint8Array(L.flag.length), D2 = new Uint8Array(L.flag.length), s0 = L.i(L.start.x, L.start.z);
  // výškové napojenie susedov sa nemení, stačí ho spočítať raz (bit 1: k +1, bit 2: k +w)
  const H = new Uint8Array(L.flag.length), F = L.flag;
  for (let c = 0; c < F.length - w; c++) if (F[c]) { if (F[c + 1] && Math.abs(L.hAtI(c, L.cx(c) + 1, L.cz(c)) - L.hAtI(c + 1, L.cx(c) + 1, L.cz(c))) < .6) H[c] |= 1; if (F[c + w] && Math.abs(L.hAtI(c, L.cx(c), L.cz(c) + 1) - L.hAtI(c + w, L.cx(c), L.cz(c) + 1)) < .6) H[c] |= 2; }
  const reach = () => { D.fill(0); let a = 0, n = 0; Q[n++] = s0; D[s0] = 1; let q; while (a < n) { const c = Q[a++]; q = c + 1; if (!D[q] && F[q] === 1 && H[c] & 1) { D[q] = 1; Q[n++] = q; } q = c - 1; if (!D[q] && F[q] === 1 && H[q] & 1) { D[q] = 1; Q[n++] = q; } q = c + w; if (!D[q] && F[q] === 1 && H[c] & 2) { D[q] = 1; Q[n++] = q; } q = c - w; if (!D[q] && F[q] === 1 && H[q] & 2) { D[q] = 1; Q[n++] = q; } } return n; };
  const okB = (c) => F[c] === 1 && F[c + 1] === 1 && F[c + w] === 1 && F[c + w + 1] === 1 && (H[c] & 3) === 3 && (H[c + w] & 1) === 1;
  const wide = () => { D.fill(0); D2.fill(0); let a = 0, n = 0; for (const c of [s0, s0 - 1, s0 - w, s0 - w - 1]) if (okB(c)) { Q[n++] = c; D[c] = 1; break; } while (a < n) { const c = Q[a++]; D2[c] = D2[c + 1] = D2[c + w] = D2[c + w + 1] = 1; let q = c + 1; if (!D[q] && okB(q)) { D[q] = 1; Q[n++] = q; } q = c - 1; if (!D[q] && okB(q)) { D[q] = 1; Q[n++] = q; } q = c + w; if (!D[q] && okB(q)) { D[q] = 1; Q[n++] = q; } q = c - w; if (!D[q] && okB(q)) { D[q] = 1; Q[n++] = q; } } return D2; };
  const lo = Math.max(0, L.flag.indexOf(1)), hi = L.flag.lastIndexOf(1) + 1, covNow = Uint8Array.from(wide()); let count = reach();
  for (const r of L.rooms) {
    const boss = r.role === 'boss', town = !!L.town, keep = r.role === 'start' || r.role === 'shrine' || r.role === 'relic' || r.role === 'seal' ? 4 : 3;
    const x0 = r.cx - r.hw - 1, x1 = r.cx + r.hw + 1, z0 = r.cz - r.hh - 1, z1 = r.cz + r.hh + 1;
    const cells = []; for (let j = z0; j <= z1; j++) for (let i = x0; i <= x1; i++) if (L.room[id(i, j)] === r.id && L.flag[id(i, j)]) cells.push(id(i, j));
    // chránené miesta: stred s okolím, vchody a priamy pruh od nich do stredu, schody a pódium
    const lock = new Set();
    for (const k of cells) {
      const i = k % w, j = k / w | 0; let bad = Math.hypot(i - r.cx, j - r.cz) <= keep + .3; // voľný kruh okolo stredu (tam hra kladie brány, pečate, truhlice)
      for (const [di, dj] of doors[r.id]) { if (bad) break; if (Math.max(Math.abs(i - di), Math.abs(j - dj)) <= 2) bad = true; else { const ax = r.cx - di, az = r.cz - dj, t = clamp(((i - di) * ax + (j - dj) * az) / (ax * ax + az * az || 1), 0, 1); if (Math.hypot(i - di - ax * t, j - dj - az * t) <= 1.1) bad = true; } }
      for (let b = -2; b <= 2 && !bad; b++) for (let a = -2; a <= 2; a++) { const q = id(i + a, j + b); if (L.flag[q] && (L.kind[q] === 1 || L.kind[q] === 3)) { bad = true; break; } }
      if (bad) lock.add(k);
    }
    const free = (k) => L.room[k] === r.id && L.flag[k] === 1;
    const mine = new Set(), doorC = doors[r.id].map(([i, j]) => id(i, j));
    const near = (i, j, d) => { for (let b = -d; b <= d; b++) for (let a = -d; a <= d; a++) if (mine.has(id(i + a, j + b))) return true; return false; };
    const atWall = (k) => [1, -1, w, -w, w + 1, w - 1, 1 - w, -1 - w].some(o => !L.flag[k + o]);
    const tryPut = (list) => { // list: [k, ...]; vráti true, ak sa nič neuzavrelo
      for (const k of list) L.flag[k] = BLOCK;
      // lacná miestna kontrola najprv: pri novej prekážke nesmie ostať škára široká jedno políčko
      for (const k of list) for (let b = -2; b <= 2; b++) for (let a = -2; a <= 2; a++) { const c = k + b * w + a; if (covNow[c] && L.flag[c] === 1 && !okB(c) && !okB(c - 1) && !okB(c - w) && !okB(c - w - 1)) { for (const q of list) L.flag[q] = 1; return false; } }
      let ok = reach() === count - list.length && doorC.every(free);
      let cov = null; if (ok) { cov = wide(); for (let c = lo; c < hi; c++) if (covNow[c] && L.flag[c] === 1 && !cov[c]) { ok = false; break; } }
      if (!ok) { for (const k of list) L.flag[k] = 1; return false; }
      covNow.set(cov); count -= list.length; for (const k of list) mine.add(k); return true;
    };
    const usable = (i, j) => { const k = id(i, j); return free(k) && L.kind[k] === 0 && !lock.has(k) && !near(i, j, 2); };
    const push = (i, j, type, ry, s) => { const k = id(i, j); L.props.push({ type, x: (i + .5) * C, z: (j + .5) * C, y: L.ht[k], r: ry, s, k, vn: 1 }); };
    const tname = (p, first) => p[2].startsWith('w.') || p[2] === 'none' ? `vn.${p[2] === 'none' ? 'none' : p[2].slice(2)}.${p[5]}.${first ? zem : 'x'}` : p[2];

    if (boss) { // len pri vonkajšej stene, stred arény ostáva voľný
      let n = 0; const order = R.shuffle(cells.filter(atWall));
      for (const k of order) { if (n >= 9) break; const i = k % w, j = k / w | 0; if (!usable(i, j) || !tryPut([k])) continue; const [t, v] = EDGE[(n + z) % EDGE.length]; push(i, j, `vn.${t.slice(2)}.${v}.x`, Math.round(Math.atan2(r.cx - i, r.cz - j) / (Math.PI / 2)) * Math.PI / 2, R.range(.92, 1.05)); n++; }
      continue;
    }
    const want = town ? (r.role === 'start' ? 3 : 2) : r.role === 'traps' ? 2 : clamp(Math.round(cells.length / 40), 3, 5);
    const bag = R.shuffle(set.slice()); let made = 0;
    for (let g = 0; g < want + 3 && made < want; g++) {
      const name = bag[g % bag.length], spec = GROUPS[name](z);
      // miesta od stredu von: stred miestnosti má pôsobiť zaplnene; prvé kolo rozloží zostavy do rôznych strán
      const cand = []; for (let t = 0; t < 90; t++) { const k = cells[Math.floor(R() * cells.length)], i = k % w, j = k / w | 0; if (usable(i, j)) cand.push([Math.hypot(i - r.cx, j - r.cz) + R() * 3, i, j, R.int(0, 3)]); }
      cand.sort((a, b) => a[0] - b[0]); let done = false;
      for (const min of [Math.min(spec.length, 3), 2, 1]) {
        if (done) break;
        for (const [, i, j, q] of cand.slice(0, 24)) {
          const cs = Math.round(Math.cos(q * Math.PI / 2)), sn = Math.round(Math.sin(q * Math.PI / 2)), got = [];
          for (const p of spec) { const a = i + p[0] * cs + p[1] * sn, b = j - p[0] * sn + p[1] * cs; if (usable(a, b) && !got.some(g2 => g2.a === a && g2.b === b)) got.push({ a, b, p }); else if (p === spec[0]) break; }
          // dlhý kus bez druhej polovice by trčal do voľnej cesty
          if (spec[1] && spec[1][2] === 'none' && !got.some(g2 => g2.p === spec[1])) continue;
          if (got.length < min || got[0].p !== spec[0] || !tryPut(got.map(g2 => id(g2.a, g2.b)))) continue;
          got.forEach((g2, n) => push(g2.a, g2.b, tname(g2.p, n === 0), (q + g2.p[3]) * Math.PI / 2 + (['palm', 'tree', 'olive', 'cypress', 'deadtree', 'crystal'].includes(g2.p[2]) ? R() * 6 : 0), g2.p[4] * R.range(.95, 1.05)));
          done = true; made++; break;
        }
      }
    }
  }
  // dosah sa prepočíta; postava, ktorá by zo starej pozície stála v novej prekážke, sa pri prvom pohybe presunie vedľa
  L.flood(L.start.x, L.start.z, 9999); L.reach = Uint8Array.from(L.flow, v => v >= 0 ? 1 : 0);
  const proto = Object.getPrototypeOf(L), inside = (self, x, z2) => { const k = self.i(x, z2); return k >= 0 && self.flag[k] === BLOCK && !(self.barrier && self.barrier.cells.includes(k)); };
  L.move = function (e, dx, dz, r) { if (inside(this, e.x, e.z)) this.snap(e); return proto.move.call(this, e, dx, dz, r); };
  L.path = function (ax, az, bx2, bz2) { if (inside(this, ax, az)) { const e = { x: ax, z: az }; this.snap(e); ax = e.x; az = e.z; } return proto.path.call(this, ax, az, bx2, bz2); };
}
