// created by Samuel 24.12.2026
// edited by Samuel 26.12.2026
// ===== Generátor plošinových máp =====
import { rng, clamp, hyp } from './util.js';
import { furnish } from './vnutro.js';
export const CELL = 2;
const S = 28, LW = 6, LH = 5, M = 14;
// pôdorys brány svetov alebo portálu v krajine A (rozmery podľa stavby v portal.js)
export const branaBox = (x, z, A, wp, k = 1) => { const S = Math.SQRT1_2, o = wp ? .9 * S : 0; return { x: x - o, z: z - o, c: S, s: S, hw: ([2.86, 2.57, 3.28][A] || 2.86) * k, hd: .53 * k }; };
export class Level {
  constructor(w, h) {
    this.w = w; this.h = h; const n = w * h;
    this.flag = new Uint8Array(n);      // 0 prázdno, 1 podlaha, 2 prekážka
    this.ht = new Float32Array(n); this.gx = new Float32Array(n); this.gz = new Float32Array(n);
    this.kind = new Uint8Array(n);      // 0 miestnosť, 1 schody, 2 most, 3 pódium
    this.room = new Int16Array(n).fill(-1); this.seen = new Uint8Array(n);
    this.rooms = []; this.props = []; this.back = [];
    this.flow = new Int16Array(n).fill(-1); this.flowQ = new Int32Array(n);
  }
  i(x, z) { const a = Math.floor(x / CELL), b = Math.floor(z / CELL); return a < 0 || b < 0 || a >= this.w || b >= this.h ? -1 : b * this.w + a; }
  cx(i) { return (i % this.w + .5) * CELL; } cz(i) { return (Math.floor(i / this.w) + .5) * CELL; }
  hAtI(i, x, z) { return this.ht[i] + this.gx[i] * (x - this.cx(i)) + this.gz[i] * (z - this.cz(i)); }
  hAt(x, z, def = 0) { const i = this.i(x, z); return i < 0 || !this.flag[i] ? def : this.hAtI(i, x, z); }
  // pevné stavby, ktoré nesedia na mriežku (brány a portály): natočené obdĺžniky { x, z, c, s, hw, hd }; bc: 1 = v políčku je kus stavby, 2 = políčkom sa nedá prejsť
  setBoxes(B) {
    this.box = B; if (!B.length) { this.bc = null; return; } const bc = this.bc = new Uint8Array(this.w * this.h);
    for (const b of B) { const R = Math.ceil((b.hw + 3) / CELL), a = Math.floor(b.x / CELL), d = Math.floor(b.z / CELL); for (let j = d - R; j <= d + R; j++) for (let i = a - R; i <= a + R; i++) { if (i < 0 || j < 0 || i >= this.w || j >= this.h) continue; const k = j * this.w + i, dx = this.cx(k) - b.x, dz = this.cz(k) - b.z, u = Math.abs(dx * b.c - dz * b.s), v = Math.abs(dx * b.s + dz * b.c); if (u < b.hw + .55 && v < b.hd + .55) bc[k] = 2; else if (!bc[k] && u < b.hw + 1.5 && v < b.hd + 1.5) bc[k] = 1; } }
  }
  inBox(x, z, m = 0) { for (const b of this.box) { const dx = x - b.x, dz = z - b.z; if (Math.abs(dx * b.c - dz * b.s) < b.hw + m && Math.abs(dx * b.s + dz * b.c) < b.hd + m) return true; } return false; }
  // voľné políčka, na ktoré sa z tohto miesta dá rovno vykročiť (keď bytosť stojí tesne pri bráne)
  exits(x, z) { const a = Math.floor(x / CELL), b = Math.floor(z / CELL), o = []; for (let j = b - 2; j <= b + 2; j++) for (let i = a - 2; i <= a + 2; i++) { if (i < 0 || j < 0 || i >= this.w || j >= this.h) continue; const k = j * this.w + i; if (this.flag[k] === 1 && this.bc[k] !== 2 && this.line(x, z, this.cx(k), this.cz(k), .2)) o.push(k); } return o.sort((p, q) => hyp(this.cx(p) - x, this.cz(p) - z) - hyp(this.cx(q) - x, this.cz(q) - z)); }
  ok(x, z, y) { const i = this.i(x, z); return i >= 0 && this.flag[i] === 1 && !(this.bc && this.bc[i] && this.inBox(x, z)) && Math.abs(this.hAtI(i, x, z) - y) < .85; }
  free(x, z, r, y) { return this.ok(x, z, y) && this.ok(x + r, z, y) && this.ok(x - r, z, y) && this.ok(x, z + r, y) && this.ok(x, z - r, y); }
  // posun s kĺzaním po stenách; vráti true, ak sa pohol
  move(e, dx, dz, r = .45) {
    const L = hyp(dx, dz), n = Math.max(1, Math.ceil(L / .4)); dx /= n; dz /= n; let mv = false;
    for (let k = 0; k < n; k++) {
      const y = this.hAt(e.x, e.z, e.y);
      if (this.free(e.x + dx, e.z + dz, r, y)) { e.x += dx; e.z += dz; mv = true; }
      else if (Math.abs(dx) > 1e-4 && this.free(e.x + dx, e.z, r, y)) { e.x += dx; mv = true; }
      else if (Math.abs(dz) > 1e-4 && this.free(e.x, e.z + dz, r, y)) { e.z += dz; mv = true; }
      else { // zaseknutý na hrane: skús bočné odsunutie, potom stačí stred
        const q = hyp(dx, dz) || 1, px = -dz / q * .2, pz = dx / q * .2; let ok = false;
        for (const s of [1, -1]) if (this.free(e.x + px * s + dx * .5, e.z + pz * s + dz * .5, r, y)) { e.x += px * s + dx * .5; e.z += pz * s + dz * .5; ok = mv = true; break; }
        if (!ok && !this.free(e.x, e.z, r, y) && this.ok(e.x + dx, e.z + dz, y)) { e.x += dx; e.z += dz; ok = mv = true; }
        if (!ok) break;
      }
    }
    e.y = this.hAt(e.x, e.z, e.y); return mv;
  }
  line(x0, z0, x1, z1, r = .55) { // priama chôdza
    const L = hyp(x1 - x0, z1 - z0), n = Math.ceil(L / .3); let y = this.hAt(x0, z0);
    for (let k = 1; k <= n; k++) { const x = x0 + (x1 - x0) * k / n, z = z0 + (z1 - z0) * k / n; if (!this.free(x, z, r, y)) return false; if (this.kr) for (const o of this.kr) if (hyp(x - o[0], z - o[1]) < o[2]) return false; y = this.hAt(x, z); }
    return true;
  }
  solid(i, x, z) { return this.flag[i] === 2 && Math.abs(this.cx(i) - x) < .8 && Math.abs(this.cz(i) - z) < .8; } // strela narazí do dekorácie, nie do okraja jej políčka
  shot(x0, z0, x1, z1) { // priama strela (cez prázdno sa strieľať dá)
    const L = hyp(x1 - x0, z1 - z0), n = Math.ceil(L / .15), y = this.hAt(x0, z0) + 1.2;
    for (let k = 1; k < n; k++) { const x = x0 + (x1 - x0) * k / n, z = z0 + (z1 - z0) * k / n, i = this.i(x, z); if (i >= 0 && (this.solid(i, x, z) || (this.flag[i] === 1 && this.ht[i] > y + .6) || (this.open && this.flag[i] === 2 && this.hAtI(i, x, z) > y + .6))) return false; }
    return true;
  }
  // trasa okolo kruhov (pevné veci úloh mimo mriežky); keď sa okolo nedá, nájde sa trasa bez nich
  pathOk(x0, z0, x1, z1, O) {
    if (!O.length) return this.path(x0, z0, x1, z1); const K = this._kc || (this._kc = new Uint8Array(this.flag.length)), l = [], s = this.i(x0, z0), g = this.i(x1, z1); let v = null;
    for (const o of O) { const R = o.solid + .1, a = Math.floor((o.x - R) / CELL), b = Math.floor((o.x + R) / CELL), c = Math.floor((o.z - R) / CELL), d = Math.floor((o.z + R) / CELL); for (let j = c; j <= d; j++) for (let i = a; i <= b; i++) { const k = j * this.w + i; if (i >= 0 && j >= 0 && i < this.w && j < this.h && k !== s && k !== g && hyp(this.cx(k) - o.x, this.cz(k) - o.z) < R) { K[k] = 1; l.push(k); } } }
    this.kc = K; this.kr = O.map(o => [o.x, o.z, Math.min(o.solid + .05, hyp(o.x - x0, o.z - z0) - .01, hyp(o.x - x1, o.z - z1) - .01)]); try { v = this.path(x0, z0, x1, z1); } finally { this.kc = this.kr = null; for (const k of l) K[k] = 0; } return v || this.path(x0, z0, x1, z1);
  }
  link(a, b) { // susedné bunky priechodné
    if (this.flag[a] !== 1 || this.flag[b] !== 1 || this.bc && (this.bc[a] === 2 || this.bc[b] === 2) || this.kc && (this.kc[a] || this.kc[b])) return false;
    const mx = (this.cx(a) + this.cx(b)) / 2, mz = (this.cz(a) + this.cz(b)) / 2;
    if (this.bc && (this.bc[a] || this.bc[b]) && (this.inBox(mx, mz, .5) || this.inBox((this.cx(a) + mx) / 2, (this.cz(a) + mz) / 2, .5) || this.inBox((this.cx(b) + mx) / 2, (this.cz(b) + mz) / 2, .5))) return false; // popri rohu brány
    return Math.abs(this.hAtI(a, mx, mz) - this.hAtI(b, mx, mz)) < .6;
  }
  flood(x, z, max, out = this.flow, stop = -1) { // pole vzdialeností, vráti počet políčok
    const w = this.w, q = this.flowQ; out.fill(-1); let s = this.i(x, z); if (s < 0) return 0; let a = 0, b = 0; q[b++] = s; out[s] = 0; if (this.bc && this.bc[s] === 2) for (const k of this.exits(x, z)) if (k !== s) { out[k] = 1; q[b++] = k; }
    while (a < b) { const c = q[a++], d = out[c]; if (c === stop) break; if (d >= max) continue; for (const o of [1, -1, w, -w]) { const n = c + o; if (n >= 0 && n < out.length && out[n] < 0 && this.link(c, n)) { out[n] = d + 1; q[b++] = n; } } }
    return b;
  }
  path(x0, z0, x1, z1) { // BFS z cieľa + vyhladenie
    let g = this.i(x1, z1); const s = this.i(x0, z0); if (s < 0) return null;
    if (this.bc && this.bc[s] === 2 && !this.line(x0, z0, x1, z1)) { const k = this.exits(x0, z0)[0]; if (k == null || k === s) return null; const q = this.path(this.cx(k), this.cz(k), x1, z1); return q && [{ x: this.cx(k), z: this.cz(k) }, ...q]; }
    if (g < 0 || this.flag[g] !== 1 || this.bc && this.bc[g] === 2 && this.inBox(x1, z1)) { g = this.near(x1, z1, 6, this.open ? this.reach : null); if (g < 0) g = this.near(x1, z1, 6); if (g < 0) return null; x1 = this.cx(g); z1 = this.cz(g); }
    if (this.line(x0, z0, x1, z1)) return [{ x: x1, z: z1 }];
    const D = this._pd || (this._pd = new Int16Array(this.flow.length)); this.flood(x1, z1, 9999, D, s); if (D[s] < 0) return null;
    const pts = []; let c = s; const w = this.w;
    while (D[c] > 0) { let best = -1; for (const o of [1, -1, w, -w]) { const n = c + o; if (D[n] === D[c] - 1 && this.link(c, n)) { best = n; if (pts.length && n - c === pts.dir) break; } } if (best < 0) break; pts.dir = best - c; c = best; pts.push({ x: this.cx(c), z: this.cz(c) }); }
    pts.push({ x: x1, z: z1 });
    const out = []; let p = { x: x0, z: z0 }, k = 0;
    while (k < pts.length) { let j = Math.min(pts.length - 1, k + 14); while (j > k && !this.line(p.x, p.z, pts[j].x, pts[j].z, .65)) j--; p = pts[j]; out.push(p); k = j + 1; }
    return out;
  }
  snap(e) { // presunie bytosť na najbližšie políčko, kam sa hráč dostane
    const reach = this.reach; if (!reach || reach[this.i(e.x, e.z)] === 1) return false; const a = Math.floor(e.x / CELL), b = Math.floor(e.z / CELL); let bd = 1e9, bk = -1; for (let j = b - 9; j <= b + 9; j++) for (let i = a - 9; i <= a + 9; i++) { if (i < 0 || j < 0 || i >= this.w || j >= this.h) continue; const k = j * this.w + i; if (reach[k] && this.flag[k] === 1) { const d = hyp(this.cx(k) - e.x, this.cz(k) - e.z); if (d < bd) { bd = d; bk = k; } } } if (bk < 0) return false; e.x = this.cx(bk); e.z = this.cz(bk); e.y = this.hAt(e.x, e.z); return true;
  }
  near(x, z, R = 6, ok = null) { const a = Math.floor(x / CELL), b = Math.floor(z / CELL); let best = -1, bd = 1e9; for (let j = b - R; j <= b + R; j++) for (let i = a - R; i <= a + R; i++) { if (i < 0 || j < 0 || i >= this.w || j >= this.h) continue; const k = j * this.w + i; if (this.flag[k] === 1 && !(this.bc && this.bc[k] === 2) && (!ok || ok[k])) { const d = hyp(this.cx(k) - x, this.cz(k) - z); if (d < bd) { bd = d; best = k; } } } return best; }
  rndIn(room, R, edge = 1) { for (let t = 0; t < 60; t++) { const x = (room.cx + R.range(-room.hw + edge, room.hw - edge) + .5) * CELL, z = (room.cz + R.range(-room.hh + edge, room.hh - edge) + .5) * CELL; const i = this.i(x, z); if (i >= 0 && this.room[i] === room.id && this.free(x, z, .8, this.hAt(x, z))) return { x, z }; } return { x: room.x, z: room.z }; }
  set(i, j, h, kind, room) { const k = j * this.w + i; this.flag[k] = 1; this.ht[k] = h; this.kind[k] = kind; this.room[k] = room; this.gx[k] = this.gz[k] = 0; return k; }
}
function carve(L, r, R) {
  const { cx, cz, hw, hh, shape } = r;
  for (let j = -hh; j <= hh; j++) for (let i = -hw; i <= hw; i++) {
    const u = Math.abs(i), v = Math.abs(j); let ok = true;
    if (shape === 'oct') ok = u + v <= hw + hh - Math.floor(Math.min(hw, hh) * .6);
    else if (shape === 'circ' || shape === 'ring') ok = hyp(i / (hw + .3), j / (hh + .3)) <= 1;
    else if (shape === 'cross') ok = u <= Math.max(3, hw * .45) || v <= Math.max(3, hh * .45);
    if (shape === 'ring' && u <= hw - 4 && v <= hh - 4 && hyp(i / (hw - 3.6), j / (hh - 3.6)) <= 1) ok = false;
    if (ok) L.set(cx + i, cz + j, r.h, 0, r.id);
  }
  if (r.dais) { // vyvýšené alebo znížené pódium so schodmi
    const a = r.dais.a, dh = r.dais.dh, n = 2;
    for (let j = -a; j <= a; j++) for (let i = -a; i <= a; i++) L.set(cx + i, cz + j, r.h + dh, 3, r.id);
    const g = dh / (n * CELL);
    for (const [sx, sz] of r.dais.sides) for (let k = 1; k <= n; k++) for (let o = -1; o <= 1; o++) {
      const i = cx + sx * (a + k) + (sz ? o : 0), j = cz + sz * (a + k) + (sx ? o : 0);
      const c = L.set(i, j, r.h + dh - dh * (k - .5) / n, 1, r.id); L.gx[c] = -sx * g; L.gz[c] = -sz * g;
    }
  }
}
function corridor(L, A, B, hw = 1) {
  const hor = A.gz === B.gz; if (hor ? A.cx > B.cx : A.cz > B.cz) [A, B] = [B, A];
  const c = Math.round(hor ? (A.cz + B.cz) / 2 : (A.cx + B.cx) / 2);
  const at = (t, o) => hor ? [t, c + o] : [c + o, t], a0 = hor ? A.cx : A.cz, b0 = hor ? B.cx : B.cz;
  let s = 0, e = 1e9; const ea = {}, eb = {};
  for (let o = -hw; o <= hw; o++) {
    let la = a0, fb = b0;
    for (let t = a0; t <= b0; t++) { const [i, j] = at(t, o), r = L.room[j * L.w + i]; if (r === A.id) la = t; if (r === B.id && t < fb) { fb = t; } }
    ea[o] = la; eb[o] = fb; s = Math.max(s, la + 1); e = Math.min(e, fb - 1);
  }
  const n = e - s + 1; if (n < 2) return false;
  const dh = B.h - A.h, flat = Math.abs(dh) < .01, ramp = flat ? 0 : Math.min(n, Math.max(2, Math.ceil(Math.abs(dh) / (CELL * .5)) + 1)), rs = s + Math.floor((n - ramp) / 2);
  if (!flat && Math.abs(dh) / (ramp * CELL) > .56) return false;
  for (let o = -hw; o <= hw; o++) {
    for (let t = ea[o] + 1; t < eb[o]; t++) {
      const [i, j] = at(t, o); let h = t < rs ? A.h : t >= rs + ramp ? B.h : A.h + dh * (t - rs + .5) / ramp;
      const isR = !flat && t >= rs && t < rs + ramp, id = -2;
      const k = L.set(i, j, h, isR ? 1 : 2, id); if (isR) { const g = dh / (ramp * CELL); if (hor) L.gx[k] = g; else L.gz[k] = g; }
    }
  }
  (L.corr || (L.corr = [])).push({ a: A.id, b: B.id, hor, c, s, e, hw, hA: A.h, hB: B.h, x: ((hor ? (s + e) / 2 : c) + .5) * CELL, z: ((hor ? c : (s + e) / 2) + .5) * CELL });
  return true;
}
const DIRS = [[1, 0], [-1, 0], [0, 1], [0, -1]];
export function genZone(seed, th, opt = {}) {
  for (let t = 0; t < 200; t++) { const L = tryGen(seed + t * 7919, th, opt); if (L) return L; }
  throw new Error('gen');
}
function tryGen(seed, th, opt) {
  const R = rng(seed), spineN = opt.spine || 10, nodes = new Map(), key = (x, z) => x + ',' + z, inb = (x, z) => x >= 0 && z >= 0 && x < LW && z < LH;
  // hlavná trasa
  let cur = [R.int(0, 1), R.int(0, LH - 1)]; const path = [cur], used = new Set([key(...cur)]);
  while (path.length < spineN) { const c = path[path.length - 1], nb = DIRS.map(d => [c[0] + d[0], c[1] + d[1]]).filter(p => inb(...p) && !used.has(key(...p))); if (!nb.length) return null; const n = R.pick(nb); path.push(n); used.add(key(...n)); }
  const L = new Level(LW * S + M * 2, LH * S + M * 2); L.seed = seed; L.th = th;
  const mk = (gx, gz, role, par) => { const r = { id: L.rooms.length, gx, gz, role, par, links: [], depth: par ? par.depth + 1 : 0 }; L.rooms.push(r); nodes.set(key(gx, gz), r); if (par) { par.links.push(r.id); r.links.push(par.id); } return r; };
  let prev = null; path.forEach((p, i) => { prev = mk(p[0], p[1], i === 0 ? 'start' : i === spineN - 1 ? 'boss' : i === spineN - 2 ? 'gate' : i === Math.floor(spineN / 2) ? 'wp' : 'normal', prev); });
  const spine = L.rooms.slice(), boss = spine[spineN - 1];
  // vetvy
  const branch = (len, role) => { for (let t = 0; t < 40; t++) { let p = R.pick(L.rooms.filter(r => !['boss', 'seal', 'relic', 'treasure'].includes(r.role))); const chain = []; let c = [p.gx, p.gz]; const loc = new Set(); for (let k = 0; k < len; k++) { const nb = DIRS.map(d => [c[0] + d[0], c[1] + d[1]]).filter(q => inb(...q) && !nodes.has(key(...q)) && !loc.has(key(...q))); if (!nb.length) break; c = R.pick(nb); loc.add(key(...c)); chain.push(c); } if (chain.length === len) { chain.forEach((q, k) => { p = mk(q[0], q[1], k === len - 1 ? role : 'normal', p); }); return true; } } return false; };
  for (let k = 0; k < 3; k++) if (!branch(k ? 2 : 1, 'seal') && !branch(1, 'seal')) return null;
  if (!branch(1, 'relic')) return null; if (!branch(1, 'treasure')) return null;
  branch(1, 'cursed'); branch(1, 'shrine');
  const norm = R.shuffle(L.rooms.filter(r => r.role === 'normal')); if (norm.length < 4) return null;
  if (!L.rooms.some(r => r.role === 'cursed')) norm.pop().role = 'cursed'; if (!L.rooms.some(r => r.role === 'shrine')) norm.pop().role = 'shrine';
  norm.slice(0, 2).forEach(r => r.role = 'ambush'); if (norm[2]) norm[2].role = 'traps';
  // tvary a výšky
  for (const r of L.rooms) {
    const big = r.role === 'boss'; r.shape = big ? R.pick(['circ', 'oct']) : r.role === 'start' || r.role === 'gate' ? 'oct' : R.pick(['rect', 'rect', 'oct', 'circ', 'cross', 'ring']);
    r.hw = big ? 11 : R.int(6, 9); r.hh = big ? 11 : R.int(6, 9); if (r.shape === 'ring') r.hw = r.hh = R.int(8, 10); if (r.shape === 'cross') { r.hw = R.int(7, 10); r.hh = R.int(7, 10); }
    r.cx = M + r.gx * S + S / 2 + (big ? 0 : R.int(-1, 1)); r.cz = M + r.gz * S + S / 2 + (big ? 0 : R.int(-1, 1));
    if (['seal', 'relic', 'treasure', 'shrine', 'wp', 'cursed'].includes(r.role) && (r.shape === 'ring')) r.shape = 'oct';
    const par = r.par; const bch = th.look && th.look.mode === 'beach', dh0 = big ? R.pick([2, 3]) : R.pick([-3, -2, -1.5, 0, 0, 1.5, 2, 3]); r.h = par ? bch ? clamp(par.h + dh0 * .34, 1, 4) : clamp(par.h + dh0, -4, 12) : 2;
    if (!big && r.shape !== 'ring' && r.shape !== 'cross' && Math.min(r.hw, r.hh) >= 7 && r.role !== 'start' && R.chance(r.role === 'seal' || r.role === 'relic' ? .95 : .55)) {
      const sides = R.shuffle(DIRS.slice()).slice(0, R.int(2, 4)); r.dais = { a: R.int(2, 3), dh: R.chance(.75) ? 1.6 : -1.6, sides }; if (r.role !== 'normal') r.dais.dh = 1.6; if (Math.min(r.hw, r.hh) < 8) r.dais.a = 2; if (bch) r.dais.dh = Math.abs(r.dais.dh);
    }
    r.x = (r.cx + .5) * CELL; r.z = (r.cz + .5) * CELL; carve(L, r, R);
  }
  for (const r of L.rooms) if (r.par && !corridor(L, r.par, r, r.role === 'boss' ? 1 : R.pick([1, 1, 2]))) return null;
  // okružné spojky
  let loops = 0; for (const r of R.shuffle(L.rooms.slice())) { if (loops >= 2) break; for (const d of DIRS) { const o = nodes.get(key(r.gx + d[0], r.gz + d[1])); if (o && !r.links.includes(o.id) && ![r.role, o.role].some(q => ['boss', 'seal', 'relic', 'treasure', 'gate'].includes(q)) && Math.abs(r.h - o.h) <= 4 && corridor(L, r, o, 1)) { r.links.push(o.id); o.links.push(r.id); loops++; break; } } }
  L.start = spine[0]; L.boss = boss; L.gate = L.corr.find(c => c.b === boss.id || c.a === boss.id); L.spine = spine.map(r => r.id);
  decorate(L, R, th);
  // kontrola prepojenia
  L.flood(L.start.x, L.start.z, 9999); for (const r of L.rooms) { const c = r.shape === 'ring' ? L.near(r.x + (r.hw - 2) * CELL, r.z) : L.i(r.x, r.z); if (L.flow[c] < 0) return null; }
  L.reach = Uint8Array.from(L.flow, v => v >= 0 ? 1 : 0);
  // pozadie vo voľných uzloch
  for (let gx = -1; gx <= LW; gx++) for (let gz = -1; gz <= LH; gz++) if (!nodes.has(key(gx, gz)) && (inb(gx, gz) ? R.chance(.75) : R.chance(.5))) L.back.push({ type: R.pick(th.back), x: (M + gx * S + S / 2 + R.int(-3, 3)) * CELL, z: (M + gz * S + S / 2 + R.int(-3, 3)) * CELL, s: R.range(.8, 1.35), r: R.pick([0, 1, 2, 3]) * Math.PI / 2 });
  furnish(L); // pevné zostavy vnútri miestností (vlastná náhoda, až po všetkých kontrolách)
  return L;
}
function decorate(L, R, th) {
  const w = L.w, nb8 = [1, -1, w, -w, w + 1, w - 1, -w + 1, -w - 1];
  const good = (k) => { if (L.flag[k] !== 1 || L.kind[k] !== 0) return false; for (const o of nb8) { const n = k + o; if (L.flag[n] === 2 || L.kind[n] === 1 || L.room[n] === -2 || L.kind[n] === 3) return false; } for (const o of [2, -2, 2 * w, -2 * w]) if (L.kind[k + o] === 1 || L.room[k + o] === -2) return false; return true; };
  for (const r of L.rooms) {
    const isB = r.role === 'boss', big = Math.max(r.hw, r.hh), cells = [];
    for (let j = -r.hh; j <= r.hh; j++) for (let i = -r.hw; i <= r.hw; i++) { const k = (r.cz + j) * w + r.cx + i; if (L.room[k] !== r.id || !good(k)) continue; const edge = [1, -1, w, -w].some(o => !L.flag[k + o]); cells.push([k, edge, i, j]); }
    const pil = th.props.slice(0, 2), oth = th.props; const step = R.pick([3, 4]);
    for (const [k, edge, i, j] of cells) {
      if (!good(k)) continue; const cen = Math.abs(i) < 3 && Math.abs(j) < 3; if (cen) continue; let ty = null;
      if (edge && (i + j * 2 + 200) % step === 0 && R.chance(.8)) ty = R.chance(.22) ? 'torch' : R.pick(pil);
      else if (!edge && !isB && R.chance(.035)) ty = R.pick(oth);
      if (ty) { L.flag[k] = 2; L.props.push({ type: ty, x: L.cx(k), z: L.cz(k), y: L.ht[k], r: R.int(0, 3) * Math.PI / 2 + (['palm', 'tree', 'bigtree', 'deadtree', 'coral', 'crystal'].includes(ty) ? R() * 6 : 0), s: R.range(.9, 1.15), k }); }
    }
  }
}
// ---- Mesto ----
export function genTown(seed, th) {
  const R = rng(seed), L = new Level(90, 90); L.seed = seed; L.th = th; L.town = true;
  const mk = (cx, cz, hw, hh, h, shape, role, gx, gz) => { const r = { id: L.rooms.length, cx, cz, hw, hh, h, shape, role, gx, gz, links: [], x: (cx + .5) * CELL, z: (cz + .5) * CELL }; L.rooms.push(r); carve(L, r, R); return r; };
  const q = th.look && th.look.mode === 'beach' ? .4 : 1; const c = mk(45, 45, 9, 9, 2, 'oct', 'start', 1, 1), n = mk(45, 25, 6, 6, 2 + 3 * q, 'circ', 'portal', 1, 0), e = mk(65, 45, 6, 6, 2 + 1.5 * q, 'oct', 'smith', 2, 1), s = mk(45, 65, 5, 5, 2 - 1.5 * q, 'circ', 'story', 1, 2), o = mk(25, 45, 6, 6, 2 + 1.5 * q, 'oct', 'shop', 0, 1);
  corridor(L, c, n, 1); corridor(L, c, e, 1); corridor(L, c, s, 1); corridor(L, c, o, 1); L.start = c; decorate(L, R, th); L.spots = { portal: n, smith: e, story: s, shop: o };
  for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, q = R.range(66, 88); L.back.push({ type: R.pick(th.back), x: 90 + Math.sin(a) * q, z: 90 + Math.cos(a) * q, s: R.range(.8, 1.4), r: R.int(0, 3) * Math.PI / 2 }); }
  furnish(L);
  return L;
}
