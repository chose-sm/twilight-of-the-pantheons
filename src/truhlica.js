// created by Samuel 27.12.2026
// ===== Vnútro otvorenej truhlice: dutá debna s doskami, zamatom a zvyškom pokladu, veko vystlané látkou =====
import { LM, box, cyl, ball } from './mesh.js'; import { rng } from './util.js';
// zo zavretej (plnej) debny odstráni vrchné plochy, aby bolo vidno dnu; od = kde v skladači debna začína
export function vydlab(b, s, od) {
  const out = { p: b.p.slice(0, od * 3), n: b.n.slice(0, od * 3), c: b.c.slice(0, od * 3), g: b.g.slice(0, od), l: b.l.slice(0, od) };
  for (let i = od; i < b.l.length; i += 3) { let hore = 1; for (let k = 0; k < 3; k++) if (b.n[(i + k) * 3 + 1] < .9 || b.p[(i + k) * 3 + 1] < .56 * s) hore = 0; if (hore) continue; for (let k = i; k < i + 3; k++) { for (let q = 0; q < 3; q++) { out.p.push(b.p[k * 3 + q]); out.n.push(b.n[k * 3 + q]); out.c.push(b.c[k * 3 + q]); } out.g.push(b.g[k]); out.l.push(b.l[k]); } }
  Object.assign(b, out);
}
const tm = (h, k) => ((h >> 16 & 255) * k << 16) | ((h >> 8 & 255) * k << 8) | (h & 255) * k;
export function vnutro(b, s, cc, latka, sd = 1) {
  const R = rng(sd * 131 + 7), B = (c, x, y, z, w, h, d, ry = 0, l = LM.wood, g = 0, rx = 0, rz = 0) => b.add(box(), c, [x * s, y * s, z * s], [w * s, h * s, d * s], [rx, ry, rz], g, l), W = cc.wood, X = .5, Z = .3, dn = .37;
  // horný okraj a rohové kovania
  for (const q of [1, -1]) { B(cc.iron, 0, .645, q * .345, 1.19, .03, .09, 0, LM.metal); B(cc.iron, q * .547, .645, 0, .094, .03, .6, 0, LM.metal); for (const e of [1, -1]) b.add(ball(0), cc.gold, [q * .545 * s, .665 * s, e * .345 * s], [.05 * s, .03 * s, .05 * s], [0, 0, 0], .1, LM.metal); }
  b.add(cyl(1, 10), cc.iron, [0, .665 * s, -.405 * s], [.075 * s, 1.14 * s, .075 * s], [0, 0, Math.PI / 2], 0, LM.metal);
  // steny z dosiek a dno
  for (let i = 0; i < 3; i++) { const y = dn + .045 + i * .09, k = .85 + i * .12; for (const q of [1, -1]) { B(tm(W, k * (.92 + R() * .16)), 0, y, q * (Z + .012), X * 2 + .04, .086, .03); B(tm(W, k * (.92 + R() * .16)), q * (X + .012), y, 0, .03, .086, Z * 2 + .04); } }
  B(tm(latka, .9), 0, dn, 0, X * 2 + .05, .03, Z * 2 + .05, 0, LM.cloth);
  for (const q of [1, -1]) for (const e of [1, -1]) B(tm(cc.iron, .8), q * (X - .02), .5, e * (Z - .02), .04, .27, .04, 0, LM.metal);
  // zamat prehodený cez okraj, zvyšné mince a drobnosti
  for (let i = 0; i < 7; i++) B(tm(latka, .8 + (i % 2) * .25), -.36 + i * .075, dn + .06 + Math.sin(i * 1.7) * .015, -.13 + Math.sin(i * 1.1) * .03, .09, .07, .3, .1, LM.cloth, 0, 0, i % 2 ? .3 : -.3);
  for (let i = 0; i < 26; i++) { const a = R() * 6.28, l = Math.sqrt(R()), x = .16 + Math.sin(a) * l * .29, z = .06 + Math.cos(a) * l * .19; b.add(cyl(1, 10), i % 4 ? 0xe8b840 : 0xffd870, [x * s, (dn + .03 + (1 - l) * .1 + R() * .015) * s, z * s], [.075 * s, .012 * s, .075 * s], [(R() - .5) * .8, R() * 3, (R() - .5) * .8], .3, LM.metal); }
  for (const [x, z, c] of [[-.2, .17, 0xe03048], [.02, .2, 0x3890f0], [.36, -.16, 0x30c878]]) b.add(ball(0), c, [x * s, (dn + .06) * s, z * s], [.075 * s, .06 * s, .075 * s], [.4, x * 9, .3], .5, LM.crystal);
}
// spodná strana veka (súradnice veka: os pántu vzadu)
export function vekoVnutro(b, s, cc, latka) {
  const B = (c, x, y, z, w, h, d, l = LM.wood, g = 0) => b.add(box(), c, [x * s, y * s, (z + .4) * s], [w * s, h * s, d * s], [0, 0, 0], g, l), W = cc.wood;
  for (const q of [1, -1]) { B(tm(W, .95), 0, -.014, q * .32, 1.1, .03, .1); B(tm(W, .85), q * .5, -.014, 0, .1, .03, .56); }
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) b.add(ball(0), tm(latka, .8 + ((i + j) % 2) * .16), [(-.375 + i * .15) * s, -.004 * s, (.4 - .204 + j * .136) * s], [.17 * s, .045 * s, .155 * s], [0, 0, 0], 0, LM.cloth);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) b.add(ball(0), cc.gold, [(-.3 + i * .15) * s, -.02 * s, (.4 - .136 + j * .136) * s], [.024 * s, .018 * s, .024 * s], [0, 0, 0], .1, LM.metal);
  for (const q of [1, -1]) B(cc.iron, q * .36, -.028, 0, .05, .014, .72, LM.metal);
}
