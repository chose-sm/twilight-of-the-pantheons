// Vygeneruje modely nástrojom Sculta a zabalí ich do src/sc_data.js. Spustenie: node tools/sculta/modely.mjs <cesta k sculta.mjs>
import fs from 'fs'; import { execFileSync } from 'child_process';
const CLI = process.argv[2], DIR = 'tools/sculta/formy/', f = (n) => +n.toFixed(4), L = (a) => '[' + a.map(p => '(' + p.map(f).join(',') + ')').join(',') + ']', loft = (s) => 'loft([' + s.map(([z, p]) => `(${f(z)},${L(p)})`).join(',') + '])', S = ' | smooth(angle=34)', { sin, cos, PI, sqrt } = Math;
const lerpT = (T, z) => { for (let i = 0; i < T.length - 1; i++) if (z <= T[i + 1][0]) { const k = (z - T[i][0]) / (T[i + 1][0] - T[i][0]); return T[i].map((v, j) => v + (T[i + 1][j] - v) * k); } return T[T.length - 1]; };
const M = {}; // meno: { up: 1 = Z-hore ako export, kód }
const blade = (R) => loft(R.map(([z, w, t]) => [z, [[0, w], [-t * .9, w * .45], [-t * .5, 0], [-t * .9, -w * .45], [0, -w], [t * .9, -w * .45], [t * .5, 0], [t * .9, w * .45]]]));
M.sword = { code: `
steel_b = ${blade([[.19, .05, .024], [.24, .056, .023], [.36, .046, .021], [.6, .05, .019], [.8, .065, .017], [.93, .065, .015], [1.05, .05, .012], [1.15, .026, .008], [1.22, .003, .003]])}${S}
trim_g = sweep([(-0.03,-0.022),(0.03,-0.022),(0.036,0),(0.03,0.022),(-0.03,0.022),(-0.036,0)], bezier([(0,-0.17,0.215),(0,-0.1,0.16),(0,0.1,0.16),(0,0.17,0.215)],segs=14))${S}
trim_e = sphere(0.032,segs=12,rings=8) | add(sphere(0.032,segs=12,rings=8),at=[(0,0,0)]) | move(0,0.175,0.218)
trim_f = sphere(0.032,segs=12,rings=8) | move(0,-0.175,0.218)
trim_c = revolve([(0,-0.235),(0.03,-0.228),(0.048,-0.2),(0.045,-0.175),(0.026,-0.155),(0.026,-0.14),(0,-0.14)],segs=18)${S}
grip_h = revolve([(0,-0.15),(0.024,-0.15)${[...Array(9)].map((_, i) => { const z = -.13 + i * .031; return `,(${f(.031 + .004 * sin(i / 8 * PI))},${f(z)}),(${f(.026 + .004 * sin(i / 8 * PI))},${f(z + .015)})`; }).join('')},(0.028,0.16),(0,0.16)],segs=14)${S}
` };
const cres = []; for (let i = 0; i <= 8; i++) { const t = i / 8; cres.push([.03 + t * .3, -.075 - .19 * t ** 2.2]); } for (let i = 1; i < 14; i++) { const a = -1 + i / 7; cres.push([.33 + .055 * (1 - a * a), .265 * a]); } for (let i = 8; i >= 0; i--) { const t = i / 8; cres.push([.03 + t * .3, .075 + .19 * t ** 2.2]); }
M.axe = { code: `
_w = extrude2d([(-0.036,0),(0.036,0),(0.026,0.27),(0.002,0.4),(-0.002,0.4),(-0.026,0.27)],0.5,1.2)
_c = extrude2d(${L(cres)},-0.1,0.1) | rot(90,0,90) | move(0,0,0.85)
steel_a = _c | intersect(_w)${S}
steel_z = _c | intersect(_w) | rot(0,0,180)${S}
trim_s = revolve([(0,0.74),(0.046,0.74),(0.056,0.755),(0.046,0.775),(0.05,0.85),(0.046,0.925),(0.056,0.945),(0.046,0.96),(0.03,0.99),(0.012,1.06),(0,1.08)],segs=16)${S}
trim_p = revolve([(0,-0.36),(0.03,-0.35),(0.044,-0.32),(0.03,-0.29),(0,-0.29)],segs=14)${S}
wood_h = revolve([(0,-0.3),(0.03,-0.3),(0.026,0),(0.029,0.4),(0.031,0.76),(0,0.76)],segs=12)${S}
grip_h = revolve([(0,-0.14)${[...Array(8)].map((_, i) => `,(0.037,${f(-.13 + i * .035)}),(0.031,${f(-.115 + i * .035)})`).join('')},(0,0.16)],segs=12)${S}
` };
const rib = (R) => loft(R.map(([z, w, t]) => [z, [[0, w], [-t * .35, w * .3], [-t, 0], [-t * .35, -w * .3], [0, -w], [t * .35, -w * .3], [t, 0], [t * .35, w * .3]]]));
M.spear = { code: `
steel_b = ${rib([[1.34, .022, .024], [1.39, .055, .024], [1.45, .078, .022], [1.53, .07, .02], [1.66, .04, .014], [1.76, .003, .003]])}${S}
trim_s = revolve([(0,1.16),(0.034,1.16),(0.038,1.175),(0.032,1.19),(0.03,1.3),(0.036,1.315),(0.026,1.335),(0.018,1.4),(0,1.4)],segs=14)${S}
trim_b = revolve([(0,-1.16),(0.012,-1.05),(0.03,-0.97),(0.036,-0.95),(0.03,-0.93),(0,-0.93)],segs=12)${S}
wood_h = cyl(0.0255,2.12,segs=10) | move(0,0,0.12)${S}
grip_h = revolve([(0,-0.2)${[...Array(12)].map((_, i) => `,(0.034,${f(-.19 + i * .034)}),(0.028,${f(-.174 + i * .034)})`).join('')},(0,0.22)],segs=12)${S}
` };
// ---- prilby: Z hore, tvár smerom -y
const HR = [[-.2, .16, .2, .175], [-.12, .184, .216, .2], [0, .211, .226, .224], [.07, .217, .229, .24], [.14, .206, .218, .228], [.2, .17, .182, .188], [.245, .112, .12, .124], [.27, .05, .054, .056], [.278, .008, .008, .008]];
const ring = (z, d, n = 36) => { const [, a, b, c] = lerpT(HR, z); return [...Array(n)].map((_, i) => { const q = i / n * 2 * PI, y = sin(q); return [cos(q) * Math.max(.004, a - d), (y < 0 ? y * Math.max(.004, b - d) : y * Math.max(.004, c - d)) + .015]; }); };
const zs = [-.2, -.16, -.12, -.06, 0, .035, .07, .105, .14, .17, .2, .225, .245, .26, .27, .278], hull = (d, from, to, dz = 0) => loft([[from, ring(Math.max(-.2, from), d)], ...zs.filter(z => z > from + .005 && z < to - .003).map(z => [z, ring(z + dz, d)]), [to, ring(to + dz, d)]]);
const front = (x, z, o = 0) => { const [, a, b] = lerpT(HR, z); return -(b + o) * sqrt(Math.max(0, 1 - (x / (a + o)) ** 2)) + .015; };
const eye = [[.03, .03], [.048, .066], [.085, .082], [.125, .076], [.152, .05], [.128, .024], [.085, .008], [.05, .004]], mx = (P) => P.map(([x, z]) => [-x, z]).reverse(), dense = (P) => P.flatMap((p, i) => { const q = P[(i + 1) % P.length]; return [p, [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]]; });
const cutY = (P, a = -.4, b = 0) => `(extrude2d(${L(P)},${-b},${-a}) | rot(90,0,0))`, rim = (P, r = .0058) => { const n = P.length, q = []; for (let i = 0; i < n; i++) for (const t of [0, .33, .67]) { const g = (k) => P[(i + k + n) % n], c = [0, 1].map(e => { const a = g(-1)[e], b = g(0)[e], d = g(1)[e], h = g(2)[e]; return .5 * (2 * b + (d - a) * t + (2 * a - 5 * b + 4 * d - h) * t * t + (3 * b - a - 3 * d + h) * t ** 3); }); q.push([c[0], front(c[0], c[1], .002), c[1]]); } return `tube(${L(q)},r=${r})`; };
M.corinth = { up: 1, code: `
_in = ${hull(.015, -.26, .262, .012)}
trim_h = ${hull(0, -.2, .278)} | cut(_in) | cut(${cutY(eye)}) | cut(${cutY(mx(eye))}) | cut(${cutY([[-.05, -.3], [.05, -.3], [.03, -.12], [.034, .02], [.018, .03], [.02, -.045], [0, -.075], [-.02, -.045], [-.018, .03], [-.034, .02], [-.03, -.12]])}) | cut(cyl(0.1,1,segs=24,axis=x),at=[(0,0.09,-0.24)])${S}
gold_a = ${rim(eye)}${S}
gold_b = ${rim(mx(eye))}${S}
gold_c = tube(${L([...Array(13)].map((_, i) => { const x = -.17 + i / 12 * .34, z = .125 - (x / .17) ** 2 * .03 - Math.max(0, .03 - Math.abs(x)) * .9; return [x, front(x, z, .001), z]; }))},r=0.008)${S}
gold_d = tube(${L([...Array(25)].map((_, i) => { const q = -.22 + i / 24 * (PI + .44), [, a, , c] = lerpT(HR, .02); const y = sin(q); return [cos(q) * (a + .002), (y < 0 ? y * .226 : y * (c + .002)) + .015, .035 - Math.max(0, y) * .05]; }))},r=0.007)${S}
` };
const dome = [[-.02, 0], [.03, 0], [.07, 0]], cheekP = [[-.17, .03], [-.05, .035], [-.03, -.03], [-.055, -.1], [-.1, -.165], [-.155, -.17], [-.185, -.11], [-.165, -.05]];
M.galea = { up: 1, code: `
_in = ${hull(.013, -.26, .262, .012)}
_hull = ${hull(0, -.2, .278)} | cut(_in)
trim_h = _hull | cut(box(1,1,0.4),at=[(0,0,-0.18)])${S}
_side = extrude2d(${L(cheekP)},-0.4,0.4) | rot(90,0,90)
trim_c = ${hull(-.006, -.2, .278)} | cut(${hull(.007, -.26, .262, .012)}) | intersect(_side)${S}
_n = extrude2d(${L([...Array(19)].map((_, i) => { const q = -.1 + i / 18 * (PI + .2); return [cos(q) * .3, sin(q) * .36 + .01]; }).concat([...Array(19)].map((_, i) => { const q = PI + .1 - i / 18 * (PI + .2); return [cos(q) * .2, sin(q) * .225 + .015]; })))},-0.007,0.007)
trim_n = _n | rot(-14,0,0) | move(0,0,0.005)${S}
gold_v = extrude2d(${L([...Array(17)].map((_, i) => { const q = PI + .15 + i / 16 * (PI - .3); return [cos(q) * .245, sin(q) * .3 + .02]; }).concat([...Array(17)].map((_, i) => { const q = 2 * PI - .15 - i / 16 * (PI - .3); return [cos(q) * .208, sin(q) * .22 + .02]; })))},-0.008,0.008) | rot(6,0,0) | move(0,0,0.075)${S}
gold_r = tube(${L([...Array(33)].map((_, i) => { const q = i / 32 * 2 * PI, y = sin(q); return [cos(q) * .216, (y < 0 ? y * .23 : y * .232) + .015, .032]; }))},r=0.009)${S}
gold_k = box(0.05,0.12,0.03) | bevel(top_rim,0.008) | move(0,0.015,0.283)${S}
gold_p = sphere(0.022,segs=10,rings=6) | move(0.212,0.03,0.0)
gold_q = sphere(0.022,segs=10,rings=6) | move(-0.212,0.03,0.0)
` };
// ---- štíty (tvár smeruje +z)
const dish = (o, r) => [[0, .235 + o], [.1, .228 + o], [.2, .206 + o], [.29, .172 + o], [r, .145 + o]], star = (n, a, b, r = 0) => [...Array(n * 2)].map((_, i) => { const q = i / n * PI + r, k = i % 2 ? b : a; return [cos(q) * k, sin(q) * k]; });
M.shield = { code: `
cloth_f = revolve([${dish(0, .35).map(p => '(' + p.map(f) + ')').join(',')},(0.35,0.12),(0,0.12)],segs=36)${S}
trim_r = revolve([(0.335,0.13),(0.342,0.158),(0.365,0.17),(0.395,0.166),(0.415,0.148),(0.418,0.128),(0.4,0.112),(0.335,0.112)],segs=40)${S}
_o = revolve([${dish(.011, .345).map(p => '(' + p.map(f) + ')').join(',')},(0.345,0.1),(0,0.1)],segs=36)
trim_s = extrude2d(${L(star(8, .3, .095))},0.05,0.4) | intersect(_o)${S}
trim_c = torus(0.318,0.01,segs=36,rings=6) | move(0,0,0.158)${S}
trim_b = revolve([(0,0.292),(0.04,0.286),(0.07,0.265),(0.085,0.235),(0.1,0.232),(0.104,0.2),(0,0.2)],segs=24)${S}
gold_n = sphere(0.012,segs=8,rings=5) | move(0.38,0,0.168) | radial(16,r=0)
` };
const arc = (h, n = 10) => { const P = []; for (let i = 0; i <= n; i++) { const a = -.62 + i / n * 1.24; P.push([sin(a) * (.56 + h), cos(a) * (.56 + h) - .4]); } return P; }, plate = (a, b) => L([...arc(a), ...arc(b).reverse()]), sc = (a, b, z0, z1) => `(extrude2d(${plate(b, a)},${z0},${z1}) | rot(-90,0,0) | scale(1,-1,1) | scale(1,-1,1))`;
M.scutum = { code: `
_p = extrude2d(${plate(0, .022)},-0.52,0.52) | rot(90,0,0)
_q = extrude2d(${plate(-.004, .036)},-0.54,0.54) | rot(90,0,0)
cloth_f = _p | rot(0,0,0)${S}
trim_e = _q | cut(box(0.59,0.97,2))${S}
_e = extrude2d(${plate(.01, .032)},-0.5,0.5) | rot(90,0,0)
_z = extrude2d(${L([[.015, 0], [.05, .16], [.015, .15], [.03, .4], [0, .47], [-.03, .4], [-.015, .15], [-.05, .16], [-.015, 0], [-.05, -.16], [-.015, -.15], [-.03, -.4], [0, -.47], [.03, -.4], [.015, -.15], [.05, -.16]])},-0.5,0.5)
_x = extrude2d(${L([[.06, .035], [.2, .2], [.17, .06], [.27, .1], [.2, 0], [.27, -.1], [.17, -.06], [.2, -.2], [.06, -.035]])},-0.5,0.5)
trim_z = _z | intersect(_e)${S}
trim_w = _x | intersect(_e)${S}
trim_y = _x | rot(0,0,180) | intersect(_e)${S}
trim_b = revolve([(0,0.265),(0.04,0.258),(0.075,0.235),(0.09,0.2),(0.12,0.196),(0.124,0.15),(0,0.15)],segs=24)${S}
` };
// ---- stĺp a truhlica
const flute = (r, n = 20, k = 5) => { const P = []; for (let i = 0; i < n; i++) for (let j = 0; j < k; j++) { const q = (i + j / k) / n * 2 * PI, d = 1 - .085 * sin(j / k * PI) ** .7; P.push([cos(q) * r * d, sin(q) * r * d]); } return P; };
M.column = { up: 1, code: `
stone_p = box(1.5,1.5,0.3) | bevel(all,0.03) | move(0,0,0.15)
stone_t = revolve([(0,0.3),(0.68,0.3),(0.72,0.36),(0.7,0.43),(0.62,0.46),(0.58,0.5),(0.6,0.55),(0.63,0.59),(0.6,0.65),(0.53,0.68),(0,0.68)],segs=28)${S}
light_s = ${loft([[.66, flute(.535)], [1.6, flute(.53)], [3, flute(.505)], [4.45, flute(.455)]])}${S}
trim_n = revolve([(0,4.42),(0.47,4.42),(0.49,4.45),(0.47,4.48),(0.46,4.5),(0.48,4.53),(0.46,4.56),(0.5,4.64),(0.6,4.76),(0.68,4.85),(0.7,4.92),(0.66,4.97),(0,4.97)],segs=28)${S}
stone_a = box(1.5,1.5,0.22) | bevel(all,0.03) | move(0,0,5.08)
stone_b = box(1.34,1.34,0.24) | bevel(all,0.025) | move(0,0,5.31)
` };
M.chest = { up: 1, code: `
_g = box(1.06,0.66,0.44)
wood_f = box(1.12,0.72,0.5) | bevel(all,0.012) ${[-.125, 0, .125].map(z => `| cut(pipe(2,1.99,0.02),at=[(0,0,${z})]) | cut(box(1.2,0.03,0.018),at=[(0,-0.365,${z}),(0,0.365,${z})]) | cut(box(0.03,0.8,0.018),at=[(0.565,0,${z}),(-0.565,0,${z})])`).join(' ')} | move(0,0,0.37)
iron_b = box(1.2,0.8,0.09) | bevel(all,0.018) | move(0,0,0.095)
iron_t = box(1.19,0.79,0.07) | bevel(all,0.016) | move(0,0,0.62)
iron_v = box(0.1,0.79,0.52) | bevel(vertical,0.014) | add(box(0.1,0.79,0.52) | bevel(vertical,0.014),at=[(0,0,0)]) | move(0.36,0,0.36)
iron_w = box(0.1,0.79,0.52) | bevel(vertical,0.014) | move(-0.36,0,0.36)
iron_f = sphere(0.075,segs=12,rings=8) | move(0,0,0.05) | add(sphere(0.075,segs=12,rings=8),at=[(0.001,0,0.05)]) | move(0.5,-0.32,0)
iron_g = sphere(0.075,segs=12,rings=8) | move(-0.5,-0.32,0.05)
iron_h = sphere(0.075,segs=12,rings=8) | move(0.5,0.32,0.05)
iron_i = sphere(0.075,segs=12,rings=8) | move(-0.5,0.32,0.05)
gold_n = sphere(0.018,segs=8,rings=5) | add(sphere(0.018,segs=8,rings=5),at=[(0,0,0.16),(0,0,0.32),(0.72,0,0),(0.72,0,0.16),(0.72,0,0.32)]) | move(-0.36,-0.4,0.2)
` };
const half = (ry, rz, n = 16) => [...Array(n + 1)].map((_, i) => { const q = i / n * PI; return [cos(q) * ry, sin(q) * rz]; });
const lid = (d, x0, x1) => `extrude2d(${L(half(.37 + d, .27 + d))},${x0},${x1}) | rot(90,0,90)`;
M.lid = { up: 1, code: `
wood_l = ${lid(0, -.56, .56)}${S}
iron_a = ${lid(.022, .31, .41)}${S}
iron_b = ${lid(.022, -.41, -.31)}${S}
iron_c = ${lid(.02, .54, .6)}${S}
iron_d = ${lid(.02, -.6, -.54)}${S}
iron_r = box(1.19,0.79,0.05) | bevel(all,0.014) | move(0,0,0.02)
gold_k = box(0.2,0.06,0.24) | bevel(vertical,0.02) | move(0,-0.4,-0.02)
gold_o = torus(0.05,0.013,segs=16,rings=8) | rot(90,0,0) | move(0,-0.435,-0.03)${S}
gold_n = sphere(0.018,segs=8,rings=5) | add(sphere(0.018,segs=8,rings=5),at=[(0.72,0,0)]) | move(-0.36,-0.3,0.2)
` };
await import('./dalsie.mjs').then(m => m.pridaj(M, { L, f, S, loft, flute, lerpT }));
const only = process.argv.slice(3), out = {}, st = [];
for (const k in M) {
  if (only.length && !only.includes(k)) continue; const src = DIR + k + '.sculta', glb = DIR + k + '.glb'; fs.writeFileSync(src, M[k].code.trim() + '\n'); let log = ''; const t = Date.now();
  try { log = execFileSync('node', [CLI, 'eval', '--strict', '--scene', '--out', glb, src], { encoding: 'utf8', stdio: 'pipe' }); } catch (e) { console.log('CHYBA', k, ((e.stdout || '') + (e.stderr || '')).slice(0, 700)); continue; }
  const b = fs.readFileSync(glb), jl = b.readUInt32LE(12), j = JSON.parse(b.subarray(20, 20 + jl)), bin = b.subarray(28 + jl), acc = (i) => { const a = j.accessors[i], v = j.bufferViews[a.bufferView], n = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4 }[a.type], C = { 5126: ['readFloatLE', 4], 5123: ['readUInt16LE', 2], 5125: ['readUInt32LE', 4], 5121: ['readUInt8', 1] }[a.componentType], sr = v.byteStride || n * C[1], o = (v.byteOffset || 0) + (a.byteOffset || 0), r = []; for (let x = 0; x < a.count; x++) for (let c = 0; c < n; c++) r.push(bin[C[0]](o + x * sr + c * C[1])); return r; };
  const parts = []; let tris = 0; const mn = [9, 9, 9], mx2 = [-9, -9, -9];
  const mul = (a, c) => { const r = Array(16).fill(0); for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) for (let q = 0; q < 4; q++) r[x * 4 + y] += a[q * 4 + y] * c[x * 4 + q]; return r; }, I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  const loc = (n) => { if (n.matrix) return n.matrix; const [x, y, z, w] = n.rotation || [0, 0, 0, 1], s = n.scale || [1, 1, 1], t2 = n.translation || [0, 0, 0]; return [(1 - 2 * (y * y + z * z)) * s[0], 2 * (x * y + z * w) * s[0], 2 * (x * z - y * w) * s[0], 0, 2 * (x * y - z * w) * s[1], (1 - 2 * (x * x + z * z)) * s[1], 2 * (y * z + x * w) * s[1], 0, 2 * (x * z + y * w) * s[2], 2 * (y * z - x * w) * s[2], (1 - 2 * (x * x + y * y)) * s[2], 0, ...t2, 1]; };
  const walk = (i, P, nm) => { const n = j.nodes[i], W = mul(P, loc(n)), name = n.name || nm; if (n.mesh != null) for (const p of j.meshes[n.mesh].primitives) { const ps = acc(p.attributes.POSITION), ns = acc(p.attributes.NORMAL), ix = p.indices == null ? ps.map((_, q) => q).slice(0, ps.length / 3) : acc(p.indices), A = [], B = [], fx = (x, y, z) => M[k].up ? [x, y, z] : [x, -z, y]; for (let q = 0; q < ps.length; q += 3) { const [x, y, z] = [ps[q], ps[q + 1], ps[q + 2]], [u, v, w] = [ns[q], ns[q + 1], ns[q + 2]]; const g = fx(W[0] * x + W[4] * y + W[8] * z + W[12], W[1] * x + W[5] * y + W[9] * z + W[13], W[2] * x + W[6] * y + W[10] * z + W[14]), h = fx(W[0] * u + W[4] * v + W[8] * w, W[1] * u + W[5] * v + W[9] * w, W[2] * u + W[6] * v + W[10] * w), l = Math.hypot(...h) || 1; g.forEach((c, e) => { mn[e] = Math.min(mn[e], c); mx2[e] = Math.max(mx2[e], c); A.push(Math.round(c * (M[k].q || 5000))); B.push(Math.round(h[e] / l * 120)); }); } parts.push({ m: name.split('_')[0], p: Buffer.from(Int16Array.from(A).buffer).toString('base64'), n: Buffer.from(Int8Array.from(B).buffer).toString('base64'), i: Buffer.from(Uint16Array.from(ix).buffer).toString('base64') }); tris += ix.length / 3; } for (const c of n.children || []) walk(c, W, name); };
  for (const r of j.scenes[j.scene || 0].nodes) walk(r, I, ''); out[k] = parts; st.push([k, parts.length + ' dielov', tris + ' troj.', (Date.now() - t) + ' ms', 'od ' + mn.map(v => v.toFixed(2)), 'do ' + mx2.map(v => v.toFixed(2)), [...new Set(parts.map(p => p.m))].join('/')].join(' | '));
}
console.log(st.join('\n')); if (!only.length) { const js = 'export const SC = ' + JSON.stringify(out) + ';\n'; fs.writeFileSync('src/sc_data.js', js); console.log('sc_data.js', (js.length / 1024).toFixed(0) + ' kB'); }
