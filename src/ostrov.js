// created by Samuel 26.12.2026
// edited by Samuel 31.12.2026
// ===== Krajina ako jeden otvorený ostrov: logika mapy (bez grafiky, beží aj v Node) =====
import { rng, clamp, lerp, hyp } from './util.js';
import { Level, CELL, branaBox } from './level.js';
import { ZONES } from './data.js';
import { planSite } from './mesta.js';
import { KRAJE, TER } from './ostrov_kraje.js';

export const IW = 400, IH = 330;
export { TER };
// záznam kraja podľa čísla zóny (0–14)
export const regOf = (L, z) => L.regs[z - (L.zb || 0)];
const sm = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };

// overené semená (spare) ako posledná záchrana: hra sa musí spustiť vždy
export function genIsland(seed, act = 0) {
  seed = Number.isFinite(+seed) ? Math.floor(Math.abs(+seed)) : 0; const C = KRAJE[act] || KRAJE[0];
  // pevný počet pokusov (nie čas): to isté semeno musí na každom počítači dať ten istý ostrov
  const one = (s) => { try { return tryIsland(s, C); } catch (e) { console.error(e); return null; } };
  for (let t = 0; t < (act ? 24 : 12); t++) { const L = one(seed + t * 7907); if (L) return L; }
  for (const s of C.spare) { const L = one(s); if (L) return L; }
  return tryIsland(C.spare[0], C);
}
function tryIsland(seed, C) {
  const { ground: GROUND, seeds: SEEDS, hb: HB, ha: HA, sites: SITES, tasks: TASKS, zb: ZB, act: ACT } = C;
  const R = rng(seed), W = IW, H = IH, N = W * H, L = new Level(W, H); L.seed = seed; L.open = true; L.act = ACT; L.zb = ZB; L.th = ZONES[ZB].th;
  L.reg = new Uint8Array(N).fill(255); const ter = L.ter = new Uint8Array(N), F = L.flag, reg = L.reg;
  const h2 = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(seed | 0, 2246822519) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
  const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); const a = h2(i, j), b = h2(i + 1, j), c = h2(i, j + 1), d = h2(i + 1, j + 1); return a + (b - a) * f + (c - a) * g + (a - b - c + d) * f * g; };
  const fbm = (x, y, o = 3) => { let a = .5, s = 0, n = 0; for (let k = 0; k < o; k++) { s += a * vn(x, y); n += a; x = x * 2.03 + 17.3; y = y * 2.03 + 9.1; a *= .5; } return s / n; };
  const inb = (i, j) => i >= 0 && j >= 0 && i < W && j < H, K = (i, j) => j * W + i, NB = [1, -1, W, -W];
  const S = SEEDS.map(([x, y]) => [x + R.int(-9, 9), y + R.int(-9, 9)]);
  // ---------- ostrov a kraje ----------
  { const land = [], WX = [], WY = [], wt = [.9, 1, 1, 1, 1];
    for (let j = 7; j < H - 7; j++) for (let i = 7; i < W - 7; i++) {
      if (C.zem) { if (Math.min(i, j, W - 1 - i, H - 1 - j) < 8 + fbm(i / 15 + 70, j / 15, 3) * 8 || !C.zem(i, j, fbm)) continue; } else {
      const d = hyp((i - 200) / 180, (j - 165) / 144) + (fbm(i / 44, j / 44, 4) - .5) * 1.0 + (fbm(i / 13, j / 13, 2) - .5) * .2;
      let near = 1e9; for (const [x, y] of S) near = Math.min(near, hyp(i - x, j - y));
      if (d > .99 && near > 34 + fbm(i / 17 + 5, j / 17, 3) * 30 || Math.min(i, j, W - 1 - i, H - 1 - j) < 5 + fbm(i / 15 + 70, j / 15, 3) * 16) continue; }
      land.push(K(i, j)); WX.push(i + (fbm(i / 38 + 40, j / 38, 3) - .5) * 64); WY.push(j + (fbm(i / 38, j / 38 + 40, 3) - .5) * 64);
    }
    // kraje sa vyvážia: primalý dostane väčšiu váhu a rozdelí sa znova
    for (let it = 0; it < (ACT ? 14 : 7); it++) {
      const n = [0, 0, 0, 0, 0]; for (let q = 0; q < land.length; q++) { let b = 0, bd = 1e9; for (let r = 0; r < 5; r++) { const D = hyp(WX[q] - S[r][0], WY[q] - S[r][1]) * wt[r]; if (D < bd) { bd = D; b = r; } } reg[land[q]] = b; n[b]++; }
      let ok = true; for (let r = 0; r < 5; r++) if (n[r] < C.min) { wt[r] *= n[r] < C.min - 3000 ? .9 : .95; ok = false; } if (ok) break;
    }
    for (const k of land) { F[k] = 1; ter[k] = GROUND[reg[k]]; }
  }
  // len jeden súvislý ostrov
  const comp = (ok, from) => { const seen = new Uint8Array(N), q = new Int32Array(N); let a = 0, b = 0; for (const s of from) if (!seen[s]) { seen[s] = 1; q[b++] = s; } while (a < b) { const c = q[a++]; for (const o of NB) { const n = c + o; if (n >= 0 && n < N && !seen[n] && ok(c, n)) { seen[n] = 1; q[b++] = n; } } } return seen; };
  let pevnina; { const main = pevnina = comp((c, n) => F[n] === 1, [K(...S[0])]); if (!ACT) for (let k = 0; k < N; k++) if (F[k] && !main[k]) { F[k] = 0; reg[k] = 255; ter[k] = 0; } }
  // vzdialenostné polia (kroky po mriežke)
  const dist = (src, max = 255) => { const D = new Uint8Array(N).fill(max), q = new Int32Array(N); let a = 0, b = 0; for (let k = 0; k < N; k++) if (src(k)) { D[k] = 0; q[b++] = k; } while (a < b) { const c = q[a++], d = D[c] + 1; if (d >= max) continue; for (const o of NB) { const n = c + o; if (n >= 0 && n < N && D[n] > d) { D[n] = d; q[b++] = n; } } } return D; };
  const bd = dist((k) => reg[k] !== 255 && NB.some(o => reg[k + o] !== 255 && reg[k + o] !== reg[k]), 120);
  const sd = dist((k) => reg[k] === 255, 120);
  // hory medzi krajmi
  const mount = new Uint8Array(N);
  const block = (k, t = TER.rock) => { F[k] = 2; ter[k] = t; };
  for (let k = 0; k < N; k++) if (reg[k] !== 255) { const i = k % W, j = k / W | 0; if (bd[k] < 2 + fbm(i / 11, j / 11, 2) * 6 - 1) { block(k); mount[k] = 1; } }
  // z každého kraja len jeho súvislá časť (odrezané výbežky sú hory)
  { const main = comp((c, n) => reg[n] === reg[c] && !mount[n], S.map(p => K(...p))); for (let k = 0; k < N; k++) if (reg[k] !== 255 && !mount[k] && !main[k]) { block(k); mount[k] = 1; } }
  const cells = [[], [], [], [], []]; for (let k = 0; k < N; k++) if (reg[k] !== 255 && !mount[k]) cells[reg[k]].push(k);
  if (cells.some(c => c.length < C.minc)) return null;
  // skaly a duny vnútri krajov
  for (let k = 0; k < N; k++) if (F[k] === 1) {
    const i = k % W, j = k / W | 0, r = reg[k]; if (sd[k] < 3) { ter[k] = TER.sand; continue; }
    let rock = false;
    if (C.skaly) { const q = C.skaly(r, i, j, fbm); rock = q[0]; ter[k] = q[1]; }
    else if (r === 0) { rock = fbm(i / 13 + 7, j / 13, 3) > .76; if (fbm(i / 30, j / 30 + 3, 3) < .45) ter[k] = TER.sand; }
    else if (r === 1) { const v = fbm(i / 27 + 3, j / 27 + 11, 3); rock = Math.abs(v - .5) < .022 && fbm(i / 16 + 9, j / 16, 2) > .4 || fbm(i / 9, j / 9 + 5, 2) > .8; if (v < .44) ter[k] = TER.sand; }
    else if (r === 2) { rock = fbm(i / 15 + 21, j / 15, 3) > .69; if (fbm(i / 24, j / 24 + 8, 3) > .56) ter[k] = TER.sand; }
    else if (r === 3) { rock = fbm(i / 12, j / 12 + 31, 3) > .77; if (fbm(i / 26 + 5, j / 26, 3) < .42) ter[k] = TER.green; }
    else { const u = (i + j * .55) / 34, v = (j - i * .55) / 8, q = fbm(u, v, 2); rock = q > .73; if (q > .6) ter[k] = TER.dune; }
    if (rock) block(k, r === 4 && !ACT ? TER.dune : TER.rock);
  }
  // jazierka v púšti so zeleňou okolo
  for (const z of C.oazy) for (let n = 0; n < 3; n++) { const c = cells[z][R() * cells[z].length | 0], i = c % W, j = c / W | 0; if (bd[c] < 16 || sd[c] < 14) continue; const r = 2.5 + R() * 3; for (let y = j - 10; y <= j + 10; y++) for (let x = i - 10; x <= i + 10; x++) { if (!inb(x, y)) continue; const k = K(x, y); if (reg[k] !== z || mount[k]) continue; const d = hyp(x - i, (y - j) * 1.25) + (fbm(x / 4, y / 4, 2) - .5) * 4; if (d < r) { F[k] = 0; ter[k] = TER.river; } else if (d < r + 5) { if (F[k] === 2) F[k] = 1; ter[k] = d < r + 1.2 ? TER.sand : TER.green; } } }
  // ---------- pomôcky na umiestňovanie ----------
  const placed = []; // [i, j, polomer]
  const free = (i, j, rad) => { for (let n = 0; n < placed.length; n++) { const q = placed[n], dx = i - q[0], dy = j - q[1], r = q[2] + rad; if (dx * dx + dy * dy < r * r) return false; } return true; };
  const landDisc = (i, j, r, z) => { if (!inb(i, j) || reg[K(i, j)] !== z) return false; const k = K(i, j); return bd[k] > r + 1 && sd[k] > r && ter[k] !== TER.river; };
  // vzorkovanie: najlepšie z voľných miest v kraji z; rad = odstup od ostatných, clr = odstup od hraníc a mora
  const pick = (z, rad, clr, score) => { for (let pass = 0; pass < 4; pass++) { let best = null, bs = -1e9; const C = cells[z]; for (let t = 0; t < 700; t++) { const c = C[R() * C.length | 0], i = c % W, j = c / W | 0; if (!landDisc(i, j, clr, z) || !free(i, j, rad)) continue; const s = score ? score(i, j) + R() * 6 : R(); if (s > bs) { bs = s; best = [i, j]; } } if (best) return best; rad *= .75; clr = Math.max(2, clr - 2); } return null; };
  const disc = (ci, cj, r, f) => { const q = Math.ceil(r); for (let j = cj - q; j <= cj + q; j++) for (let i = ci - q; i <= ci + q; i++) if (inb(i, j)) { const d = hyp(i - ci, j - cj); if (d <= r) f(K(i, j), i, j, d); } };
  const inArena = new Uint8Array(N);
  const clearing = (ci, cj, r, t) => disc(ci, cj, r, (k) => { if (reg[k] === 255 || mount[k] || inArena[k]) return; F[k] = 1; if (t !== undefined) ter[k] = t; else if (ter[k] === TER.rock || ter[k] === TER.wall) ter[k] = GROUND[reg[k]]; });
  const M = (i) => (i + .5) * CELL;
  L.poi = []; L.sites = []; L.roads = []; L.blocks = {}; const flat = []; // [i, j, r, plynulý okraj]
  const poi = (id, kind, z, p, o = {}) => { const q = { id, kind, z, x: M(p[0]), z2: M(p[1]), r: 2.4, ry: 0, n: 0, ...o }; L.poi.push(q); return q; };
  // ---------- priesmyky ----------
  const pass = [], inPass = new Uint8Array(N);
  for (let z = 0; z < 4; z++) {
    const [ax, ay] = S[z], [bx, by] = S[z + 1], mx = (ax + bx) / 2, my = (ay + by) / 2; let best = null, v = 1e9;
    for (let k = 0; k < N; k++) if (reg[k] === z && NB.some(o => reg[k + o] === z + 1)) { const i = k % W, j = k / W | 0; if (sd[k] < C.hrd || !pevnina[k]) continue; const D = hyp(i - mx, j - my); if (D < v) { v = D; best = [i, j]; } }
    if (!best) return null;
    const hor = Math.abs(bx - ax) > Math.abs(by - ay), s = Math.sign(hor ? bx - ax : by - ay) || 1, at = (t, o) => hor ? [best[0] + t * s, best[1] + o] : [best[0] + o, best[1] + t * s];
    pass.push({ z, hor, s, at, c: best });
  }
  for (const P of pass) {
    const { z, at } = P;
    // steny po bokoch, aby sa brána nedala obísť
    for (let t = -10; t <= 10; t++) for (let o = -9; o <= 9; o++) { const [i, j] = at(t, o), k = K(i, j); if (Math.abs(o) <= 2) inPass[k] = 1; if (Math.abs(o) > 2) { if (Math.abs(t) <= 3 + (Math.abs(o) < 6 ? 2 : 0)) { if (reg[k] === 255) reg[k] = t <= 0 ? z : z + 1; block(k); mount[k] = 1; } } else { reg[k] = t <= 0 ? z : z + 1; F[k] = 1; ter[k] = TER.road; mount[k] = 0; } }
    for (const [t, q] of [[-13, z], [13, z + 1]]) { const [i, j] = at(t, 0); disc(i, j, 5, (k) => { reg[k] = q; F[k] = 1; ter[k] = GROUND[q]; mount[k] = 0; }); placed.push([i, j, 8]); }
    const cells = []; for (let t = 0; t <= 1; t++) for (let o = -2; o <= 2; o++) cells.push(K(...at(t, o)));
    const id = 'z' + z + '_regiongate'; L.blocks[id] = { cells, cf: 2 };
    poi(id, 'regiongate', z, at(0, 0), { r: 6, ry: P.hor ? Math.PI / 2 * P.s : P.s > 0 ? 0 : Math.PI, hor: P.hor, w: 5 * CELL });
    P.a = at(-13, 0); P.b = at(13, 0); placed.push([...at(0, 0), 14]); flat.push([...at(0, 0), 8, 12]);
  }
  // ---------- mesto pri pobreží ----------
  let city = S[0].slice();
  if (ACT) { let bs = -1e9; const q = pass[0].a, c0 = cells[0]; for (let t = 0; t < 6000; t++) { const c = c0[R() * c0.length | 0], i = c % W, j = c / W | 0; if (!landDisc(i, j, 27, 0) || !free(i, j, 26)) continue; const s = Math.min(hyp(i - q[0], j - q[1]), 90) * .5 - sd[c] * 1.2 + R() * 5; if (s > bs) { bs = s; city = [i, j]; } } if (bs === -1e9) return null; }
  if (ACT) placed.push([city[0], city[1], 32]); // chrám aj všetko ostatné musí stáť bokom od mesta
  else { let bs = -1e9; for (let t = 0; t < 6000; t++) { const i = S[0][0] + R.int(-90, 60), j = S[0][1] + R.int(-40, 90); if (!landDisc(i, j, 27, 0) || !free(i, j, 26)) continue; const s = (j - i) * .6 - sd[K(i, j)] * 1.4 + R() * 5; if (s > bs) { bs = s; city = [i, j]; } } if (bs === -1e9) return null; }
  const entry = [city, pass[0].b, pass[1].b, pass[2].b, pass[3].b];
  // ---------- chrámy bohov ----------
  const temple = [];
  for (let z = 0; z < 5; z++) {
    const e = entry[z], x = z < 4 ? pass[z].a : e, far = (i, j) => Math.min(hyp(i - e[0], j - e[1]), hyp(i - x[0], j - x[1]), 95) + (z === 0 ? -Math.abs(hyp(i - city[0], j - city[1]) - 85) * .4 : 0) + Math.min(bd[K(i, j)], 30) * .5;
    let p = null; for (const c of [22, 19, 17]) { p = pick(z, c, c, far); if (p && landDisc(p[0], p[1], 16, z) && free(p[0], p[1], 17)) break; p = null; } if (!p) return null;
    temple.push(p); placed.push([p[0], p[1], 23]);
  }
  // rieka v prvom kraji: z hôr medzi mestom a chrámom do mora
  const river = [];
  {
    const t = temple[0], mx = (city[0] + t[0]) / 2, my = (city[1] + t[1]) / 2; let dx = t[0] - city[0], dy = t[1] - city[1]; const D = hyp(dx, dy) || 1; dx /= D; dy /= D;
    // kolmica na spojnicu mesto–chrám, oboma smermi až po hory alebo more
    const arm = (s) => { const pts = []; let x = mx, y = my, a = Math.atan2(dx * s, -dy * s); const a0 = a; for (let k = 0; k < 60; k++) { x += Math.cos(a) * 4; y += Math.sin(a) * 4; const i = x | 0, j = y | 0; if (!inb(i, j)) break; pts.push([x, y]); const q = K(i, j); if (reg[q] === 255 || mount[q] || reg[q] !== 0) break; a += (R() - .5) * .8; a = a0 + clamp(a - a0, -.9, .9); } return pts; };
    const A = arm(1), B = arm(-1), line = [...A.reverse(), [mx, my], ...B];
    for (let k = 1; k < line.length; k++) for (let q = 0; q < 4; q++) { const x = lerp(line[k - 1][0], line[k][0], q / 4), y = lerp(line[k - 1][1], line[k][1], q / 4), w = 2.1 + fbm(x / 9, y / 9, 2) * 2.4; river.push([x | 0, y | 0]); disc(x | 0, y | 0, w, (c) => { if (reg[c] !== 0 || mount[c]) return; if (pass.some(P => hyp(c % W - P.a[0], (c / W | 0) - P.a[1]) < 9)) return; F[c] = 0; ter[c] = TER.river; }); }
  }
  clearing(city[0], city[1], 26, TER.green); placed.push([city[0], city[1], 30]);
  // ---------- chrám: aréna, obvodový múr, chodba so závorou a bránou ----------
  const arenas = [];
  for (let z = 0; z < 5; z++) {
    const [ci, cj] = temple[z], e = entry[z], hor = Math.abs(e[0] - ci) > Math.abs(e[1] - cj), s = Math.sign(hor ? e[0] - ci : e[1] - cj) || 1, moat = z === 0 && !ACT;
    const at = (t, o) => hor ? [ci + t * s, cj + o] : [ci + o, cj + t * s];
    disc(ci, cj, moat ? 18 : 15, (k, i, j, d) => {
      if (reg[k] === 255) reg[k] = z; mount[k] = 0; const t = (hor ? i - ci : j - cj) * s, o = hor ? j - cj : i - ci, cor = t > 0 && Math.abs(o) <= 1;
      if (d <= 11.3) { F[k] = 1; ter[k] = TER.paving; inArena[k] = 1; } else if (cor) { F[k] = 1; ter[k] = TER.paving; inArena[k] = 2; }
      else if (moat && d > 13.2) { F[k] = 0; ter[k] = TER.river; inArena[k] = 3; } else { F[k] = 2; ter[k] = TER.wall; inArena[k] = 3; }
    });
    // chodba von z chrámu
    for (let t = 12; t <= 23; t++) for (let o = -3; o <= 3; o++) { const [i, j] = at(t, o); if (!inb(i, j)) continue; const k = K(i, j); mount[k] = 0; if (reg[k] === 255) reg[k] = z; if (Math.abs(o) <= 1) { F[k] = 1; ter[k] = TER.paving; inArena[k] = 2; } else if (t <= 18) { if (moat) { if (t >= 14) { F[k] = 0; ter[k] = TER.river; } else { F[k] = 2; ter[k] = TER.wall; } } else { F[k] = 2; ter[k] = TER.wall; } inArena[k] = 3; } }
    const bar = []; for (let o = -1; o <= 1; o++) bar.push(K(...at(12, o)));
    const gate = []; for (let t = moat ? 14 : 15; t <= (moat ? 18 : 16); t++) for (let o = -1; o <= 1; o++) gate.push(K(...at(t, o)));
    const id = 'z' + z + '_bossgate', gp = at(moat ? 16 : 15, 0), ry = hor ? Math.PI / 2 * s : s > 0 ? 0 : Math.PI;
    L.blocks[id] = { cells: gate, cf: moat ? 0 : 2, ter: moat ? TER.river : TER.paving };
    poi(id, 'bossgate', z, gp, { r: 4.5, ry, hor, w: 3 * CELL, len: moat ? 5 * CELL : 2 * CELL, causeway: moat });
    const front = at(27, 0); clearing(front[0], front[1], 6); placed.push([front[0], front[1], 8]);
    const [bi, bj] = at(12, 0); arenas.push({ z, c: [ci, cj], at, hor, s, ry, front, bar: { cells: bar, x: M(bi), z: M(bj), hor, w: 3 * CELL, closed: false } });
    flat.push([ci, cj, 19, 16]); flat.push([front[0], front[1], 6, 10]);
  }
  // veľká brána na východnom pobreží posledného kraja
  let great;
  if (ACT < 2) { let bs = -1e9; for (let k = 0; k < N; k += 3) if (reg[k] === 4 && F[k] === 1) { const i = k % W, j = k / W | 0; if (!landDisc(i, j, 7, 4) || !free(i, j, 8)) continue; const s = (ACT ? hyp(i - entry[4][0], j - entry[4][1]) * 1.2 : i * 1.5) - sd[k] * 2 + R(); if (s > bs) { bs = s; great = [i, j]; } } if (!great) return null; }
  if (great) { clearing(great[0], great[1], 7, TER.paving); placed.push([great[0], great[1], 11]); flat.push([great[0], great[1], 8, 10]);
  poi('z4_greatgate', 'greatgate', 4, great, { r: 5, ry: -Math.PI / 2 }); }
  // ---------- osady ----------
  const sitePos = [];
  for (let z = 0; z < 5; z++) for (let n = 0; n < SITES[z].length; n++) {
    const [id, kind, name, r, druh] = SITES[z][n], rc = r / CELL, e = entry[z], t = temple[z]; let p = z === 0 && !n ? city : null;
    if (!p) { p = pick(z, rc + 6, rc + 2, z === 0 ? (i, j) => Math.min(hyp(i - city[0], j - city[1]), 75) - sd[K(i, j)] * .8 : (i, j) => -Math.abs(hyp(i - e[0], j - e[1]) - hyp(e[0] - t[0], e[1] - t[1]) * .5) * .5 - Math.abs(hyp(i - t[0], j - t[1]) - hyp(e[0] - t[0], e[1] - t[1]) * .55) * .5); if (!p) return null; placed.push([p[0], p[1], rc + 5]); clearing(p[0], p[1], rc + 1); }
    disc(p[0], p[1], rc - 1, (k) => { if (F[k] === 1) ter[k] = TER.paving; }); flat.push([p[0], p[1], rc + 1, 12]);
    const x = M(p[0]), zz = M(p[1]), Q = (a, l) => ({ x: x + Math.sin(a) * l, z: zz + Math.cos(a) * l }), q = r * .45;
    const site = { id, kind, z, x, z2: zz, r, name, ...(druh ? { druh } : {}), spots: { portal: Q(Math.PI, q), shop: Q(-Math.PI / 2, q), smith: Q(Math.PI / 2, q), story: Q(0, q), stash: Q(Math.PI * .8, q * .8), people: [] } };
    for (let k = 0; k < (kind === 'city' ? 12 : kind === 'town' ? 6 : 3); k++) site.spots.people.push(Q(k * 2.4 + .7, r * (.2 + .5 * ((k * .37) % 1))));
    L.sites.push(site); sitePos.push({ p, site });
    placed.push([p[0], p[1], rc + 3]);
  }
  // ---------- miesta úloh, pokladov a táborov ----------
  const targets = [[], [], [], [], []]; // [bod, je to hlavná cesta]
  const spot = (z, rad, clr, score) => { const p = pick(z, rad, clr, score); if (!p) return null; placed.push([p[0], p[1], rad]); return p; };
  for (let z = 0; z < 5; z++) {
    const e = entry[z], A = arenas[z], T = targets[z], sp = sitePos.filter(q => q.site.z === z), town = sp[z === 0 ? 1 : 0];
    const out = (q, d) => { let x = q.p[0], y = q.p[1], dx = e[0] - x, dy = e[1] - y; const D = hyp(dx, dy) || 1; return [x + Math.round(dx / D * d), y + Math.round(dy / D * d)]; };
    // brány svetov: vstup do kraja, osada, pred svätyňou
    let w0 = z === 0 ? [city[0], city[1] - 12] : pass[z - 1].at(17, 0), w1 = town.site.kind === 'town' || z === 0 ? [town.p[0], town.p[1] - (town.site.r / CELL * .45 | 0)] : [town.p[0], town.p[1] - 4];
    let w2 = null; for (let t = 0; t < 40 && !w2; t++) { const q = A.at(27 + (t / 8 | 0) * 2, (t % 2 ? 1 : -1) * (5 + t % 8)); if (inb(...q) && reg[K(...q)] === z && !mount[K(...q)] && F[K(...q)]) w2 = q; } if (!w2) w2 = A.front;
    // brána sveta musí stáť na súši svojho kraja (pri pobreží by sa mohla ocitnúť v mori)
    const dry = (q) => { for (let r = 0; r < 40; r++) for (let a = 0; a < (r ? 16 : 1); a++) { const i = Math.round(q[0] + Math.cos(a / 16 * 6.2832) * r), j = Math.round(q[1] + Math.sin(a / 16 * 6.2832) * r); if (inb(i, j) && reg[K(i, j)] === z && !mount[K(i, j)] && !inArena[K(i, j)]) return [i, j]; } return q; };
    [w0, w1, w2] = [w0, w1, w2].map(dry);
    [w0, w1, w2].forEach((q, n) => { clearing(q[0], q[1], 3); placed.push([q[0], q[1], 6]); poi('z' + z + '_wp_' + n, 'wp', z, q, { n, r: 3 }); });
    T.push([w0, 2], [w1, 2], [w2, 2], [A.front, 2]);
    // úloha kraja
    const { kind, n: cnt, ako, krok, cl, breh } = TASKS[z], got = [];
    for (let n = 0; n < cnt; n++) {
      let p;
      if (kind === 'pillar') { for (let d = 8; d < 14 && !p; d++) { const q = A.at(20, n ? -d : d); if (inb(...q) && reg[K(...q)] === z && !mount[K(...q)]) p = q; } if (!p) return null; }
      else if (kind === 'mirror') { // reťaz zrkadiel: od otvorenej krajiny k bráne pyramídy
        const prev = got[n - 1] || A.at(17, 6), want = n ? 30 : 24; p = pick(z, 4, 4, (i, j) => -Math.abs(hyp(i - prev[0], j - prev[1]) - want) + Math.min(10, got.reduce((a, q) => Math.min(a, hyp(i - q[0], j - q[1])), 99) * .3) - hyp(i - A.c[0], j - A.c[1]) * .08); if (!p) return null; }
      else if (ako === 'rad') { const prev = got[n - 1] || A.front; p = pick(z, 7, 5, (i, j) => -Math.abs(hyp(i - prev[0], j - prev[1]) - (n ? krok : krok + 4)) * 1.5 + Math.min(krok, got.reduce((a, q) => Math.min(a, hyp(i - q[0], j - q[1])), 99)) + hyp(i - A.c[0], j - A.c[1]) * .15); if (!p) return null; }
      else if (ako === 'okolo') { p = pick(z, 8, 5, (i, j) => Math.min(got.reduce((a, q) => Math.min(a, hyp(i - q[0], j - q[1])), 99), krok) - Math.abs(hyp(i - A.front[0], j - A.front[1]) - krok) * .8); if (!p) return null; }
      else if (ako === 'stred') { for (const c of [cl + 2, cl]) { p = pick(z, c, c, (i, j) => -Math.abs(hyp(i - A.front[0], j - A.front[1]) - krok) * 2); if (p) break; } if (!p) return null; }
      else if (ako === 'cesta') { p = pick(z, 7, 5, (i, j) => -Math.abs(hyp(i - A.front[0], j - A.front[1]) - krok) * 2 - Math.abs(hyp(i - e[0], j - e[1]) - 20) * .2); if (!p) return null; }
      else { const want = kind === 'tomb' ? 60 : krok; p = pick(z, 8, 5, (i, j) => Math.min(got.reduce((a, q) => Math.min(a, hyp(i - q[0], j - q[1])), 99), want) + Math.min(hyp(i - e[0], j - e[1]), 40) * .3 + (breh ? -Math.min(sd[K(i, j)], 40) * .9 : 0) + (kind === 'wheel' ? -Math.min(river.reduce((a, q) => Math.min(a, hyp(i - q[0], j - q[1])), 99), 30) * .9 : 0)); if (!p) return null; }
      got.push(p); placed.push([p[0], p[1], 7]); clearing(p[0], p[1], cl); flat.push([p[0], p[1], cl, 8]); if (ako === 'stred') placed.push([p[0], p[1], cl + 1]);
      poi('z' + z + '_' + kind + '_' + (n + 1), kind, z, p, { n: n + 1, r: kind === 'pillar' ? 2.6 : 2.4, ry: Math.atan2(A.c[0] - p[0], A.c[1] - p[1]) }); T.push([p, 1]);
    }
    // voľná dráha lúča medzi zrkadlami
    if (kind === 'mirror') { const ch = [...got, A.at(15, 0)]; for (let n = 1; n < ch.length; n++) { const a = ch[n - 1], b = ch[n], d = hyp(b[0] - a[0], b[1] - a[1]); for (let t = 0; t <= d; t++) clearing(Math.round(lerp(a[0], b[0], t / d)), Math.round(lerp(a[1], b[1], t / d)), 1.2); } }
    if (z === 4 && !ACT) for (let n = 0; n < 3; n++) { const p = spot(z, 6, 4, (i, j) => -Math.abs(hyp(i - got[n][0], j - got[n][1]) - 22)); if (!p) return null; clearing(p[0], p[1], 3); poi('z4_stele_' + (n + 1), 'stele', z, p, { n: n + 1 }); T.push([p, 0]); }
    const extra = (kind, id, rad, clr, rr, o, score) => { const p = spot(z, rad, clr, score); if (!p) return false; clearing(p[0], p[1], rr); flat.push([p[0], p[1], rr, 6]); poi(id, kind, z, p, o); T.push([p, 0]); return true; };
    const hidden = (i, j) => Math.min(hyp(i - e[0], j - e[1]), 70) - Math.min(sd[K(i, j)], bd[K(i, j)], 20);
    const P = 'z' + z + '_';
    if (!extra('relic', P + 'relic', 9, 4, 4, { r: 2.8 }, hidden) || !extra('gold', P + 'gold', 9, 4, 4, {}, hidden) || !extra('cursed', P + 'cursed', 11, 6, 6, { r: 2.8 }) || !extra('shrine', P + 'shrine', 9, 4, 4, { r: 2.6 })) return null;
    for (let n = 0; n < 4; n++) if (!extra('questspot', P + 'questspot_' + (n + 1), ACT ? 8 : 10, ACT ? 5 : 6, 4, { n: n + 1, r: 4 })) return null;
    for (let n = 0; n < 3; n++) if (!extra('named', P + 'named_' + (n + 1), ACT ? 7 : 11, ACT ? 4 : 5, 4, { n: n + 1, r: 8 }, (i, j) => Math.min(hyp(i - e[0], j - e[1]), 60) * .2)) return null;
    const chests = R.int(7, 9); for (let n = 0; n < chests; n++) extra('chest', P + 'chest_' + (n + 1), 7, 2, 2, { n: n + 1 }, n % 2 ? (i, j) => -Math.min(sd[K(i, j)], bd[K(i, j)], F[K(i, j)] ? 20 : 0) : undefined);
    if (ACT) for (let n = L.poi.filter(q => q.kind === 'chest' && q.z === z).length; n < 6; n++) if (!extra('chest', P + 'chest_x' + n, 4, 2, 2, { n: 20 + n })) return null;
    // tábory majú vlastné rozostupy: medzi sebou aspoň 24 m, ďaleko od osád a brán svetov, pri pokladoch smú byť
    { const C = cells[z], mine = [], W3 = L.poi.filter(q => q.z === z && ['wp', 'questspot', 'regiongate', 'greatgate'].includes(q.kind)); for (let t = 0; t < 6000 && mine.length < 22; t++) { const c = C[R() * C.length | 0], i = c % W, j = c / W | 0; if (F[c] !== 1 || reg[c] !== z || inArena[c] || bd[c] < 4 || sd[c] < 3 || mine.some(q => hyp(i - q[0], j - q[1]) < 12) || sp.some(q => hyp(i - q.p[0], j - q.p[1]) < q.site.r / CELL + 13) || W3.some(q => hyp(M(i) - q.x, M(j) - q.z2) < 22) || hyp(i - A.c[0], j - A.c[1]) < 22 || hyp(i - e[0], j - e[1]) < 14) continue; mine.push([i, j]); clearing(i, j, 3); poi(P + 'camp_' + mine.length, 'camp', z, [i, j], { n: mine.length, r: 10 }); if (mine.length % 3 === 1) T.push([[i, j], 0]); } }
    for (const q of sp) T.push([q.p, 2]);
  }
  // osady si postaví modul miest (ulice, domy ako prekážky, miesta obyvateľov)
  for (const q of L.sites) planSite(L, rng(seed + q.z * 31 + q.r), q);
  // ---------- cesty a chodníky ----------
  const cost = new Float32Array(N), from = new Int32Array(N), heap = [], HK = [];
  const push = (k, v) => { let i = heap.length; heap.push(k); HK.push(v); while (i) { const p = i - 1 >> 1; if (HK[p] <= v) break; heap[i] = heap[p]; HK[i] = HK[p]; i = p; } heap[i] = k; HK[i] = v; };
  const pop = () => { const top = heap[0], k = heap.pop(), v = HK.pop(), n = heap.length; if (n) { let i = 0; while (true) { let c = i * 2 + 1; if (c >= n) break; if (c + 1 < n && HK[c + 1] < HK[c]) c++; if (HK[c] >= v) break; heap[i] = heap[c]; HK[i] = HK[c]; i = c; } heap[i] = k; HK[i] = v; } return top; };
  const rough = new Float32Array(N); for (let k = 0; k < N; k++) if (reg[k] !== 255) rough[k] = 1 + fbm((k % W) / 9 + 50, (k / W | 0) / 9, 2) * 5;
  const locked = new Uint8Array(N); for (const b of Object.values(L.blocks)) for (const c of b.cells) locked[c] = 1;
  const DIR = [1, -1, W, -W, W + 1, W - 1, 1 - W, -1 - W], DG = [[0, 2], [1, 2], [0, 3], [1, 3]];
  // hard: núdzový druhý pokus, smie prerúbať aj skalný masív vnútri kraja a prekážku v osade
  let hard = false; const open = (n, z) => reg[n] === z && (!mount[n] || hard) && inArena[n] !== 3 && inArena[n] !== 1 && !locked[n];
  const net = new Uint8Array(N), route = (z, start, main, goal) => {
    const s = K(...start); if (!goal && net[s] === z + 1) return true; cost.fill(1e9); heap.length = 0; HK.length = 0; cost[s] = 0; from[s] = -1; push(s, 0); let end = -1;
    while (heap.length) { const c = pop(); if (goal ? goal(c) : net[c] === z + 1) { end = c; break; } for (let d = 0; d < 8; d++) { const n = c + DIR[d]; if (!open(n, z)) continue; if (d > 3 && !(open(c + DIR[DG[d - 4][0]], z) && open(c + DIR[DG[d - 4][1]], z))) continue; let w = rough[n]; if (F[n] !== 1) { if (ter[n] === TER.paving && !hard) continue; w += ter[n] === TER.river ? 14 : ter[n] === TER.paving ? 200 : mount[n] ? 90 : 30; } else if (ter[n] === TER.road || ter[n] === TER.bridge) w = 1; if (d > 3) w *= 1.41; const v = cost[c] + w; if (v < cost[n]) { cost[n] = v; from[n] = c; push(n, v); } } }
    if (end < 0) return false;
    const line = []; for (let c = end; c >= 0; c = from[c]) line.push(c);
    // vyhladená stopa (priemer susedných bodov), po nej sa maľuje cesta aj vyrúbava chodník
    const P = line.map((c, q) => { let x = 0, y = 0, n = 0; const h = Math.min(4, q, line.length - 1 - q); for (let t = q - h; t <= q + h; t++) { x += line[t] % W; y += line[t] / W | 0; n++; } return [x / n, y / n]; });
    const paint = (x, y, rad, mark) => { for (let j = Math.floor(y - rad); j <= y + rad + 1; j++) for (let i = Math.floor(x - rad); i <= x + rad + 1; i++) { if (hyp(i - x, j - y) > rad) continue; const k = K(i, j); if (reg[k] !== z || mount[k] && !hard || inArena[k] === 3 || inArena[k] === 1 || locked[k] || ter[k] === TER.paving && !(hard && F[k] !== 1)) continue; mount[k] = 0; if (ter[k] === TER.river || ter[k] === TER.bridge) ter[k] = TER.bridge; else if (mark) ter[k] = TER.road; else if (F[k] !== 1) ter[k] = GROUND[z]; F[k] = 1; } };
    for (let q = 0; q < P.length; q++) for (let t = 0; t < (q + 1 < P.length ? 3 : 1); t++) { const x = t ? lerp(P[q][0], P[q + 1][0], t / 3) : P[q][0], y = t ? lerp(P[q][1], P[q + 1][1], t / 3) : P[q][1]; paint(x, y, main ? 1.25 : .8, main); }
    for (const c of line) { net[c] = z + 1; if (F[c] !== 1) paint(c % W, c / W | 0, .5, main); }
    if (main) { const pts = []; for (let q = 0; q < P.length; q += 4) pts.push({ x: M(P[q][0]), z: M(P[q][1]) }); const l = P[P.length - 1]; pts.push({ x: M(l[0]), z: M(l[1]) }); pts.reverse(); if (pts.length > 2) L.roads.push(pts); }
    return true;
  };
  for (let z = 0; z < 5; z++) {
    const first = z === 0 ? [city[0], city[1]] : pass[z - 1].b; net[K(...first)] = z + 1;
    const T = targets[z].slice(); if (z < 4) T.unshift([pass[z].a, 2]); if (z === 4 && great) T.push([great, 2]);
    T.sort((a, b) => b[1] - a[1] || hyp(a[0][0] - first[0], a[0][1] - first[1]) - hyp(b[0][0] - first[0], b[0][1] - first[1]));
    for (const [p, m] of T) { const main = m === 2 || m === 1 && (z !== 1 || ACT); if (route(z, p, main)) continue; hard = true; const ok = route(z, p, main); hard = false; if (!ok && m) return null; }
  }
  // dva brody cez rieku
  { const wet = river.filter(([i, j]) => ter[K(i, j)] === TER.river && !inArena[K(i, j)]); L.fords = []; for (const f of [.24, .76]) { const p = wet[wet.length * f | 0]; if (!p) continue; disc(p[0], p[1], 5.5, (k) => { if (ter[k] === TER.river && !inArena[k] && reg[k] === 0) { F[k] = 1; ter[k] = TER.ford; } }); L.fords.push({ x: M(p[0]), z: M(p[1]) }); } }
  // kraje sa smú dotýkať len v priesmykoch
  const seal = () => { for (let k = W; k < N - W; k++) if (F[k] === 1) for (const o of [1, W]) { const n = k + o; if (F[n] === 1 && reg[n] !== reg[k] && !(inPass[k] && inPass[n])) { const q = inPass[k] || !inPass[n] && reg[n] > reg[k] ? n : k; block(q); mount[q] = 1; if (q === k) break; } } };
  seal();
  // ---------- žiadne odrezané vrecká ----------
  {
    const flow = () => comp((c, n) => F[n] === 1 || locked[n] === 1, [K(...city)]);
    let main = flow();
    // k odrezanému miestu sa najprv prekope chodník; po každom sa dosah prepočíta, lebo jeden chodník často vráti celý kraj
    const lost = new Uint8Array(5);
    for (const q of L.poi) { const k = L.i(q.x, q.z2); if (q.kind === 'camp' || main[k] || lost[q.z]) continue; hard = true; const ok = route(q.z, [k % W, k / W | 0], false, c => main[c] === 1); hard = false; if (ok) { seal(); main = flow(); } else lost[q.z] = 1; }
    for (let k = 0; k < N; k++) if (F[k] === 1 && !main[k] && !locked[k]) block(k);
    for (const q of L.poi) { const k = L.i(q.x, q.z2); if (q.kind === 'camp') continue; if (!main[k]) return null; }
    L.poi = L.poi.filter(q => q.kind !== 'camp' || main[L.i(q.x, q.z2)]);
  }
  // ---------- výšky ----------
  const ht = L.ht, base = new Float32Array(N);
  for (let j = 0; j < H; j += 1) for (let i = 0; i < W; i++) {
    const k = K(i, j); if (reg[k] === 255) continue;
    let s = 0, b = 0, a = 0; for (let r = 0; r < 5; r++) { const d = hyp(i - S[r][0], j - S[r][1]) + 8, w = 1 / (d * d * d * d); s += w; b += w * HB[r]; a += w * HA[r]; }
    let v = b / s + a / s * (fbm(i / 33 + 60, j / 33, 3) - .5) * 2.6;
    if (ter[k] === TER.dune) v += Math.max(0, fbm((i + j * .55) / 34, (j - i * .55) / 8, 2) - .55) * 9;
    base[k] = lerp(.5, v, sm(1, 18, sd[k]));
  }
  for (const [ci, cj, r, edge] of flat) { const hc = base[K(ci, cj)] || 2; disc(ci, cj, r + edge, (k, i, j, d) => { if (reg[k] !== 255) base[k] = lerp(hc, base[k], sm(r, r + edge, d)); }); }
  const walk = (k) => F[k] === 1 || locked[k] === 1;
  for (let it = 0; it < 3; it++) { for (let k = W; k < N - W; k++) if (walk(k)) for (const o of [-1, -W]) if (walk(k + o)) base[k] = clamp(base[k], base[k + o] - .45, base[k + o] + .45); for (let k = N - W - 1; k >= W; k--) if (walk(k)) for (const o of [1, W]) if (walk(k + o)) base[k] = clamp(base[k], base[k + o] - .45, base[k + o] + .45); }
  const wd = dist((k) => walk(k), 9);
  for (let k = 0; k < N; k++) {
    const i = k % W, j = k / W | 0, t = ter[k];
    if (walk(k)) ht[k] = base[k] - (t === TER.ford ? .12 : 0);
    else if (reg[k] === 255) ht[k] = -2.2;
    else if (t === TER.river) ht[k] = base[k] - 1.3;
    else if (t === TER.wall) ht[k] = base[k] + 4.5; else if (F[k] === 2 && t === TER.paving) ht[k] = base[k]; // stavby osád (mesta.js) stoja na rovine
    else if (F[k] === 2) ht[k] = base[k] + (mount[k] ? 2.5 + Math.min(wd[k], 7) * 1.1 + fbm(i / 7, j / 7, 2) * 5 : t === TER.dune ? 1 + Math.min(wd[k], 4) * .8 : 1.2 + Math.min(wd[k], 5) * .9 + fbm(i / 5, j / 5, 2) * 2);
    else ht[k] = base[k];
  }
  for (let k = W; k < N - W; k++) if (walk(k)) { const g = (o) => { const a = walk(k + o), b = walk(k - o); return clamp(a && b ? (ht[k + o] - ht[k - o]) / (2 * CELL) : a ? (ht[k + o] - ht[k]) / CELL : b ? (ht[k] - ht[k - o]) / CELL : 0, -.3, .3); }; L.gx[k] = g(1); L.gz[k] = g(W); }
  for (const A of arenas) A.bar.y = ht[A.bar.cells[1]];
  // ---------- rastlinstvo a ruiny ako prekážky ----------
  const PR = C.pr, SAM = C.sam;
  const keep = dist((k) => net[k] > 0 || locked[k] === 1, 6);
  for (const q of L.poi) disc(Math.floor(q.x / CELL), Math.floor(q.z2 / CELL), q.kind === 'camp' ? 4 : 5, (k) => keep[k] = 0);
  for (const { p, site } of sitePos) disc(p[0], p[1], site.r / CELL + 2, (k) => keep[k] = 0);
  for (let k = W; k < N - W; k++) {
    const z = reg[k]; if (z === 255 || F[k] !== 1 || keep[k] < 2 || inArena[k] || ter[k] === TER.road || ter[k] === TER.bridge || ter[k] === TER.ford) continue;
    const i = k % W, j = k / W | 0, grove = fbm(i / 11 + 80, j / 11, 3) > .66, ruin = h2(i + 900, j) < .004;
    if (!(ruin || h2(i, j + 900) < (grove ? .16 : SAM[z])) || ![1, -1, W, -W, W + 1, W - 1, 1 - W, -1 - W].every(o => F[k + o] === 1)) continue;
    const ty = R.pick(PR[z][ruin ? 1 : 0]); F[k] = 2; L.props.push({ type: ty, x: L.cx(k), z: L.cz(k), y: ht[k], r: R() * 6.28, s: R.range(.9, 1.2), k });
  }
  // jazierka: potrebujú rovné voľné miesto 7 × 7 políčok, obsadia stredných 9
  { const at = [0, 0, 0, 0, 0], MAX = C.jaz, put = []; for (let t = 0; t < 9000; t++) {
    const i = 5 + (h2(t, 4711) * (W - 10) | 0), j = 5 + (h2(t, 9173) * (H - 10) | 0), k = K(i, j), z = reg[k]; if (z > 4 || at[z] >= MAX[z] || keep[k] < 4 || inArena[k] || put.some(q => hyp(q[0] - i, q[1] - j) < 34)) continue;
    let ok = true; for (let b = -3; b <= 3 && ok; b++) for (let a = -3; a <= 3; a++) { const o = K(i + a, j + b); if (F[o] !== 1 || ter[o] === TER.road || ter[o] === TER.bridge || ter[o] === TER.ford || Math.abs(ht[o] - ht[k]) > .55) { ok = false; break; } } if (!ok) continue;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) F[K(i + a, j + b)] = 2; at[z]++; put.push([i, j]); L.props.push({ type: 'jazero', x: L.cx(k), z: L.cz(k), y: ht[k], r: h2(i, j) * 6.28, s: 1, k }); } L.jazera = put.length; }
  // ---------- miestnosti (kraje a arény), ktoré čaká zvyšok hry ----------
  const bb = [0, 1, 2, 3, 4].map(() => [W, H, 0, 0]);
  for (let k = 0; k < N; k++) if (F[k] === 1 && reg[k] !== 255) { const b = bb[reg[k]], i = k % W, j = k / W | 0; L.room[k] = reg[k]; if (i < b[0]) b[0] = i; if (j < b[1]) b[1] = j; if (i > b[2]) b[2] = i; if (j > b[3]) b[3] = j; }
  for (let z = 0; z < 5; z++) { const b = bb[z], cx = b[0] + b[2] >> 1, cz = b[1] + b[3] >> 1; L.rooms.push({ id: z, role: 'region', cx, cz, hw: b[2] - b[0] >> 1, hh: b[3] - b[1] >> 1, h: ht[K(...S[z])], shape: 'rect', x: M(S[z][0]), z: M(S[z][1]), links: [], depth: z, reg: z + ZB }); }
  L.barriers = []; const gates = [], bosses = [];
  for (const A of arenas) {
    const id = 5 + A.z, [ci, cj] = A.c, room = { id, role: 'boss', cx: ci, cz: cj, hw: 11, hh: 11, h: ht[K(ci, cj)], shape: 'circ', x: M(ci), z: M(cj), links: [], depth: 9, reg: A.z + ZB };
    L.rooms.push(room); bosses.push(room); disc(ci, cj, 11.3, (k) => { if (F[k]) L.room[k] = id; });
    const [a, b] = [A.at(12, 0), A.at(19, 0)]; gates.push({ a: A.z, b: id, hor: A.hor, c: A.hor ? a[1] : a[0], s: Math.min(A.hor ? a[0] : a[1], A.hor ? b[0] : b[1]), e: Math.max(A.hor ? a[0] : a[1], A.hor ? b[0] : b[1]), hw: 1, x: (M(a[0]) + M(b[0])) / 2, z: (M(a[1]) + M(b[1])) / 2 });
    L.barriers.push(A.bar);
  }
  L.regs = [0, 1, 2, 3, 4].map(z => { const w = L.poi.find(q => q.id === 'z' + z + '_wp_0'); return { z: z + ZB, x: M(S[z][0]), z2: M(S[z][1]), th: ZONES[z + ZB].th, name: ZONES[z + ZB].name, boss: bosses[z], gate: gates[z], start: { x: w.x, z: w.z2 }, dep: z + ZB - 1 }; });
  if (ZB) cislaKrajov(L, ZB);
  L.corr = gates; L.spine = []; const s = L.regs[0].start; L.start = { ...L.rooms[0], x: s.x, z: s.z }; L.boss = bosses[0]; L.gate = gates[0]; L.barrier = L.barriers[0];
  L.ver = 0;
  L.refresh = () => { L.flood(L.regs[0].start.x, L.regs[0].start.z, 32000); L.reach = Uint8Array.from(L.flow, v => v >= 0 ? 1 : 0); L.ver++; };
  L.cellBlock = (id, on) => { const b = L.blocks[id]; if (!b) return; for (const c of b.cells) { F[c] = on ? b.cf : 1; if (b.ter !== undefined) ter[c] = on ? b.ter : TER.paving; L.room[c] = on ? -1 : L.reg[c] - ZB; } b.on = !!on; L.refresh(); };
  // brána svetov je pevná stavba: keby zatarasila úzky priechod, ostrov sa nedá prejsť a postaví sa iný
  {
    const o = []; for (const id in L.blocks) for (const c of L.blocks[id].cells) { o.push([c, F[c]]); F[c] = 1; }
    L.setBoxes(L.poi.filter(q => q.kind === 'wp').map(q => branaBox(q.x, q.z2, ACT, true))); const s = L.regs[0].start; L.flood(s.x, s.z + 2.5, 32000);
    const vidno = (x, z) => { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) { const k = L.i(x + i * CELL, z + j * CELL); if (k >= 0 && L.flow[k] >= 0) return true; } return false; };
    const ok = L.poi.every(q => q.kind === 'camp' || vidno(q.x, q.z2)) && L.regs.every(r => vidno(r.boss.x, r.boss.z)); L.setBoxes([]); for (const [c, v] of o) F[c] = v; if (!ok) return null;
  }
  L.refresh(); L.reachAll = L.reach;
  return L;
}
// Grécko a Rím: kraje, brány a miesta dostanú čísla podľa celej hry (5–14)
function cislaKrajov(L, zb) {
  const id = (s) => s.replace(/^z(\d)_/, (_, n) => 'z' + (+n + zb) + '_'), reg = L.reg; for (let k = 0; k < reg.length; k++) if (reg[k] !== 255) reg[k] += zb;
  for (const l of [L.poi, L.sites]) for (const q of l) { q.id = id(q.id); q.z += zb; }
  L.blocks = Object.fromEntries(Object.entries(L.blocks).map(([k, b]) => [id(k), b]));
}
