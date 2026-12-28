// created by Samuel 26.12.2026
// ===== Navigácia: cesta od hrdinu k cieľu po schodných miestach =====
// Hľadanie (A*) beží po kúskoch, najviac pár milisekúnd za snímku; cesty (L.roads) sú lacnejšie, okraje prekážok drahšie.
// Čiara sa za hrdinom stráca, pri návrate znova dorastá a po odbočení sa plynule prepočíta.
import { CELL } from './level.js'; import { BOSSES, ZONES } from './data.js'; import { Tr } from './jazyk.js'; import { hyp, clamp } from './util.js';
import * as Ulohy from './ulohy.js'; import * as Prekazky from './prekazky.js';

const now = () => performance.now();

// políčka pri cestách (raz na mapu)
export function roadMask(L) {
  if (L._road && L._roadN === (L.roads || []).length) return L._road;
  const m = L._road = new Uint8Array(L.w * L.h); L._roadN = (L.roads || []).length;
  for (const r of L.roads || []) for (let k = 1; k < r.length; k++) {
    const a = r[k - 1], b = r[k], n = Math.max(1, Math.ceil(hyp(b.x - a.x, b.z - a.z) / (CELL * .5)));
    for (let s = 0; s <= n; s++) { const i = Math.floor((a.x + (b.x - a.x) * s / n) / CELL), j = Math.floor((a.z + (b.z - a.z) * s / n) / CELL); for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) if (i + p >= 0 && j + q >= 0 && i + p < L.w && j + q < L.h) m[(j + q) * L.w + i + p] = 1; }
  }
  return m;
}

// A* s prerušením: start() a potom step(ms) kým nevráti true
export class Hladanie {
  constructor(L) {
    const n = L.w * L.h; this.L = L; this.g = new Float32Array(n); this.from = new Int32Array(n); this.seen = new Int32Array(n); this.shut = new Int32Array(n); this.run = 0;
    this.id = []; this.f = []; this.hug = new Int32Array(n);
  }
  push(id, f) { const I = this.id, F = this.f; let i = I.length; I.push(id); F.push(f); while (i) { const p = (i - 1) >> 1; if (F[p] <= f) break; I[i] = I[p]; F[i] = F[p]; i = p; } I[i] = id; F[i] = f; }
  pop() {
    const I = this.id, F = this.f, top = I[0], id = I.pop(), f = F.pop(), n = I.length; if (n) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= n) break; if (c + 1 < n && F[c + 1] < F[c]) c++; if (F[c] >= f) break; I[i] = I[c]; F[i] = F[c]; i = c; } I[i] = id; F[i] = f; } return top;
  }
  // cieľové políčko: najbližšie schodné (a dosiahnuteľné) k bodu
  target(x, z, R = 6) {
    const L = this.L, a = Math.floor(x / CELL), b = Math.floor(z / CELL); let best = -1, bd = 1e9;
    for (let j = b - R; j <= b + R; j++) for (let i = a - R; i <= a + R; i++) { if (i < 0 || j < 0 || i >= L.w || j >= L.h) continue; const k = j * L.w + i; if (L.flag[k] !== 1 || L.bc && L.bc[k] === 2 || L.reach && !L.reach[k]) continue; const d = hyp((i + .5) * CELL - x, (j + .5) * CELL - z); if (d < bd) { bd = d; best = k; } }
    return best;
  }
  start(sx, sz, gx, gz) {
    const L = this.L; this.road = roadMask(L); this.run++; this.id.length = this.f.length = 0; this.tx = gx; this.tz = gz;
    let s = L.i(sx, sz); if (s < 0 || L.flag[s] !== 1 || L.bc && L.bc[s] === 2) s = L.near(sx, sz, 4);
    const t = this.target(gx, gz); this.t = t; this.s = s; this.best = s; this.bd = 1e9; this.done = s < 0; this.found = false; this.n = 0;
    if (s < 0) return false; this.g[s] = 0; this.seen[s] = this.run; this.from[s] = -1; this.push(s, 0); return true;
  }
  // políčko pri stene je drahšie, čiara sa neotiera o rohy
  wall(k) {
    const L = this.L, w = L.w, f = L.flag;
    return f[k - 1] !== 1 || f[k + 1] !== 1 || f[k - w] !== 1 || f[k + w] !== 1 || f[k - w - 1] !== 1 || f[k - w + 1] !== 1 || f[k + w - 1] !== 1 || f[k + w + 1] !== 1;
  }
  step(ms = 2) {
    if (this.done) return true; const L = this.L, w = L.w, N = w * L.h, end = now() + ms, run = this.run, t = this.t, G = this.g, S = this.seen, C = this.shut, road = this.road;
    const tx = this.tx / CELL - .5, tz = this.tz / CELL - .5;
    const ti = t < 0 ? tx : t % w, tj = t < 0 ? tz : Math.floor(t / w);
    let k = 0;
    while (this.id.length) {
      if ((++k & 127) === 0 && now() > end) return false;
      const c = this.pop(); if (C[c] === run) continue; C[c] = run; this.n++;
      const ci = c % w, cj = (c - ci) / w, di = Math.abs(ci - ti), dj = Math.abs(cj - tj), h = Math.max(di, dj) + .414 * Math.min(di, dj);
      if (h < this.bd) { this.bd = h; this.best = c; }
      if (c === t) { this.found = true; break; }
      for (let q = 0; q < 8; q++) {
        const dx = DX[q], dz = DZ[q], n = c + dz * w + dx; if (n < 0 || n >= N || ci + dx < 0 || ci + dx >= w || C[n] === run) continue;
        if (q < 4 ? !L.link(c, n) : !(L.link(c, c + dx) && L.link(c + dx, n) && L.link(c, c + dz * w) && L.link(c + dz * w, n))) continue;
        if ((L.kind[c] === 1 || L.kind[n] === 1) && !ramp(L, c, n, q)) continue;
        const v = G[c] + (q < 4 ? 1 : 1.414) * (road[n] ? .62 : 1) * (this.wall(n) ? 1.7 : 1);
        if (S[n] === run && G[n] <= v) continue; S[n] = run; G[n] = v; this.from[n] = c;
        const a = Math.abs(ci + dx - ti), b = Math.abs(cj + dz - tj); this.push(n, v + (Math.max(a, b) + .414 * Math.min(a, b)) * .8);
      }
    }
    this.done = true; return true;
  }
  // body v metroch od hrdinu k cieľu (pri nedosiahnuteľnom k najbližšiemu dosiahnutému políčku)
  path() {
    const L = this.L, out = []; let c = this.found ? this.t : this.best; if (c < 0) return out;
    while (c >= 0) { out.push({ x: L.cx(c), z: L.cz(c), r: this.road[c] }); c = this.from[c]; }
    return out.reverse();
  }
}
// na schody sa vchádza len po smere stúpania (z boku by sa hrdina zasekol o hranu)
const ramp = (L, c, n, q) => { if (q >= 4) return false; if (L.kind[c] === 1 && L.kind[n] === 1) return true; const k = L.kind[c] === 1 ? c : n; return (Math.abs(L.gx[k]) >= Math.abs(L.gz[k])) === (q < 2); };
const DX = [1, -1, 0, 0, 1, 1, -1, -1], DZ = [0, 0, 1, -1, 1, -1, 1, -1];

// z políčok spraví hladkú čiaru s bodmi po ~1 m, ktorá nikde nevojde do prekážky
export function vyhlad(L, P, x0, z0) { const it = hladkanie(L, P, x0, z0); for (;;) { const r = it.next(); if (r.done) return r.value; } }
// to isté po kúskoch (medzi kúskami uplynie snímka)
export function* hladkanie(L, P, x0, z0) {
  if (!P.length) return new Float32Array(0); let t = now(); const due = () => now() - t > 1.6;
  const pts = [{ x: x0, z: z0, r: P[0].r }, ...P.slice(1)]; if (P.length === 1) pts.push(P[0]);
  // napnutie: preskočí zbytočné zlomy, ale neopustí cestu skratkou cez pole
  const key = [pts[0]]; let k = 0;
  while (k < pts.length - 1) {
    let j = Math.min(pts.length - 1, k + 9);
    for (; j > k + 1; j--) { const a = pts[k], b = pts[j]; let road = true; for (let q = k; q <= j; q++) if (!pts[q].r) { road = false; break; } if (road) { const n = Math.ceil(hyp(b.x - a.x, b.z - a.z) / CELL); let on = true; for (let s = 1; s < n && on; s++) { const i = L.i(a.x + (b.x - a.x) * s / n, a.z + (b.z - a.z) * s / n); on = i >= 0 && L._road[i] === 1; } if (!on) continue; } if (L.line(a.x, a.z, b.x, b.z, .75)) break; }
    key.push(pts[j]); k = j; if (due()) { yield; t = now(); }
  }
  const xs = [key[0].x], zs = [key[0].z];
  for (let q = 1; q < key.length; q++) { const a = key[q - 1], b = key[q], n = Math.max(1, Math.round(hyp(b.x - a.x, b.z - a.z))); for (let s = 1; s <= n; s++) { xs.push(a.x + (b.x - a.x) * s / n); zs.push(a.z + (b.z - a.z) * s / n); } }
  const m = xs.length;
  for (let p = 0; p < 4; p++) for (let i = 1; i < m - 1; i++) { if ((i & 31) === 0 && due()) { yield; t = now(); } const x = (xs[i - 1] + 2 * xs[i] + xs[i + 1]) / 4, z = (zs[i - 1] + 2 * zs[i] + zs[i + 1]) / 4; if (L.line(xs[i - 1], zs[i - 1], x, z, .5) && L.line(x, z, xs[i + 1], zs[i + 1], .5)) { xs[i] = x; zs[i] = z; } }
  const out = new Float32Array(m * 2); for (let i = 0; i < m; i++) { out[i * 2] = xs[i]; out[i * 2 + 1] = zs[i]; }
  return out;
}

// ---------- cieľ ----------
// staré zóny: najbližšia celá pečať, potom boss, potom portál ďalej (nič, čo hráč z pravidiel nevie)
function starySvet(g, c) {
  const U = g.uses, L = g.L, w = g.w; let seals = 0; for (const u of U) if (u.kind === 'seal' && !u.used) seals++;
  if (seals) {
    if (c.seal && !c.seal.used && c.L === L) return c.goal;
    const D = new Int16Array(L.w * L.h), keep = L._d || (L._d = D); L.flood(g.p.x, g.p.z, 9999, keep); let best = null, bd = 1e9;
    for (const u of U) if (u.kind === 'seal' && !u.used) { let i = L.i(u.x, u.z); if (i < 0 || keep[i] < 0) i = L.near(u.x, u.z, 4); const d = i >= 0 && keep[i] >= 0 ? keep[i] : 9000 + hyp(u.x - g.p.x, u.z - g.p.z); if (d < bd) { bd = d; best = u; } }
    c.seal = best; c.L = L; return c.goal = { x: best.x, z: best.z, label: Tr('Pečať času'), kind: 'seal' };
  }
  if (L.boss && !g.hero.done.includes(w.z)) return { x: L.boss.x, z: L.boss.z, label: Tr(BOSSES[ZONES[w.z].boss].name), kind: 'boss' };
  const e = U.find(u => u.kind === 'exit'); return e ? { x: e.x, z: e.z, label: Tr(e.label), kind: 'exit' } : null;
}
export function cielHry(g, c = {}) {
  if (g.w.town) return null;
  if (!g.w.open) return starySvet(g, c);
  return Ulohy.goal?.(g) || null;
}
// keď je cieľ za zatvorenou bránou: ktorý kraj drží cestu a čo ju otvára (úloha kraja, po nej jeho boss)
export function prekazka(g, G) {
  const L = g.L; let i = L.i(G.x, G.z), zg = i >= 0 && L.reg && L.reg[i] !== 255 ? L.reg[i] : g.w.z, z = 0;
  while (z < zg && !(L.blocks && L.blocks['z' + z + '_regiongate'] && L.blocks['z' + z + '_regiongate'].on)) z++;
  const st = Prekazky.taskState?.(g, z); if (st && st.done < st.need) return { text: st.text, at: st.targets || [] };
  const r = L.regs && L.regs[z] && L.regs[z].boss; return { text: Tr('Poraz: {0}', Tr(BOSSES[ZONES[z].boss].name)), at: r && !g.hero.done.includes(z) ? [{ x: (r.cx + .5) * CELL, z: (r.cz + .5) * CELL }] : [] };
}
const otvarace = (g, p) => p.at.filter(t => Number.isFinite(t.x) && Number.isFinite(t.z) && g.L.i(t.x, t.z) >= 0);
// čo sa otvorilo alebo zatvorilo, nech sa cesta prepočíta
function brany(g) {
  const h = g.hero; if (g.w.open) return (h.isl ? Object.keys(h.isl.done || {}).length * 100 + (h.isl.open || []).length : 0) + h.done.length * 10000 + (g.L.ver || 0) * 1e6;
  const s = h.seals[g.w.z]; return (g.L.barrier && g.L.barrier.closed ? 1 : 0) + (s ? s[0] + s[1] * 2 + s[2] * 4 : 0) * 2 + (h.done.includes(g.w.z) ? 16 : 0);
}

export class Navigacia {
  constructor() { this.L = null; this.pts = new Float32Array(0); this.n = 0; this.i = 0; this.x = 0; this.z = 0; this.goal = null; this.c = {}; this.job = null; this.t = 0; this.last = -9; this.gt = 0; this.ms = 0; this.maxMs = 0; this.ver = 0; this.cielFn = cielHry; }
  reset(L) { this.L = L; this.search = null; this.job = null; this.n = 0; this.pts = new Float32Array(0); this.i = 0; this.goal = null; this.c = {}; this.gt = 0; this.of = null; this.blocked = false; }
  get has() { return this.n > 1; }
  // každú snímku; budget v ms je strop na hľadanie
  update(g, dt, budget = 1.8) {
    const t0 = now(); if (g.L !== this.L) this.reset(g.L); this.t += dt; const p = g.p;
    if ((this.gt -= dt) <= 0) { this.gt = .25; this.goal = this.cielFn(g, this.c); this.sig = brany(g); }
    const G = this.goal;
    if (!G || g.boss) { this.n = 0; this.job = null; this.of = null; return this.spent(t0); }
    if (this.job) this.work(g, budget);
    else {
      const o = this.of, moved = !o || hyp(o.x - G.x, o.z - G.z) > 3 || o.sig !== this.sig; let off = 0;
      if (this.n > 1) off = this.track(p.x, p.z);
      const wait = this.t - this.last;
      if (moved && wait > .1 || off > 4.5 && wait > .4 || off > 2 && wait > 4 || this.blocked && wait > 2.5 || !this.n && wait > 1.5) this.begin(g);
    }
    if (this.n > 1) this.track(p.x, p.z);
    this.spent(t0);
  }
  spent(t0) { const d = now() - t0; this.ms += (d - this.ms) * .05; if (d > this.maxMs) this.maxMs = d; }
  begin(g) {
    const G = this.goal, L = this.L, S = this.search || (this.search = new Hladanie(L));
    this.job = { x: G.x, z: G.z, sig: this.sig, stage: 0, tries: null, k: 0, first: null };
    S.start(g.p.x, g.p.z, G.x, G.z);
  }
  work(g, budget) {
    const J = this.job, S = this.search, L = this.L;
    if (J.stage === 0) {
      if (!S.step(budget)) return;
      // ďaleko od cieľa = cesta je zatvorená: skús to, čo ju otvára, inak doveď po zavretú bránu
      const reached = S.found || S.best >= 0 && hyp(L.cx(S.best) - J.x, L.cz(S.best) - J.z) < 9;
      if (J.tries) { if (reached) { J.stage = 1; return; } if (J.k < J.tries.length) { const t = J.tries[J.k++]; S.start(g.p.x, g.p.z, t.x, t.z); return; } J.tries = null; J.k = 0; S.start(g.p.x, g.p.z, J.x, J.z); J.stage = 2; return; }
      if (!reached && g.w.open) { const p = prekazka(g, J); J.why = p.text; const tr = otvarace(g, p).sort((a, b) => hyp(a.x - g.p.x, a.z - g.p.z) - hyp(b.x - g.p.x, b.z - g.p.z)); if (tr.length) { J.blocked = true; J.tries = tr; const t = tr[J.k++]; S.start(g.p.x, g.p.z, t.x, t.z); return; } }
      J.blocked = !reached; J.stage = 1; return;
    }
    if (J.stage === 2) { if (!S.step(budget)) return; J.blocked = true; J.stage = 1; return; }
    const r = (J.smooth || (J.smooth = hladkanie(L, S.path(), g.p.x, g.p.z))).next(); if (!r.done) return; const pts = r.value;
    this.pts = pts; this.n = pts.length / 2; this.i = 0; this.of = { x: J.x, z: J.z, sig: J.sig }; this.blocked = !!J.blocked; this.why = J.blocked ? J.why : null; this.job = null; this.last = this.t; this.ver++;
  }
  // nájde miesto na čiare najbližšie k hrdinovi; vráti vzdialenosť od nej
  track(x, z) {
    const P = this.pts, n = this.n; let best = 0, bd = 1e9, bu = 0;
    const scan = (a, b) => { for (let k = a; k < b; k++) { const ax = P[k * 2], az = P[k * 2 + 1], dx = P[k * 2 + 2] - ax, dz = P[k * 2 + 3] - az, l = dx * dx + dz * dz, u = l ? clamp(((x - ax) * dx + (z - az) * dz) / l, 0, 1) : 0, d = hyp(ax + dx * u - x, az + dz * u - z); if (d < bd) { bd = d; best = k; bu = u; } } };
    const c = Math.floor(this.i); scan(Math.max(0, c - 40), Math.min(n - 1, c + 40)); if (bd > 4) scan(0, n - 1);
    this.i = best + bu; this.x = x; this.z = z; return bd;
  }
  // prvý bod čiary, ktorý sa kreslí za hrdinom (kúsok pred ním, aby sa neklepala)
  from() { return Math.min(this.n - 1, Math.floor(this.i + 2.5)); }
  left() { let d = 0; const P = this.pts; let ax = this.x, az = this.z; for (let k = this.from(); k < this.n; k++) { d += hyp(P[k * 2] - ax, P[k * 2 + 1] - az); ax = P[k * 2]; az = P[k * 2 + 1]; } return d; }
}
