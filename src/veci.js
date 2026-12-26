// created by Samuel 26.12.2026
// ===== Veci na zemi: každý predmet leží ako to, čím je (rovnaký model ako jeho obrázok v inventári), a hľadanie miesta, kam smie dopadnúť =====
import * as T from 'three'; import { build, pkey } from './predmety.js';
// ako sa vec položí (otočenie) a aká je veľká na zemi (najdlhší vodorovný rozmer)
const FLAT = -Math.PI / 2, SIDE = Math.PI / 2;
const MAXT = 2600; // viac trojuholníkov vec na zemi nepotrebuje
const LAY = { sword: [0, 0, SIDE, 1.15], bow: [0, 0, SIDE, 1.2], staff: [0, 0, SIDE, 1.4], scythe: [0, 0, SIDE, 1.35], shield: [FLAT, 0, 0, .78], quiver: [FLAT, 0, .5, .85], orb: [0, 0, 0, .48], skull: [0, 0, 0, .46], helm: [0, 0, 0, .55], chest: [-.8, 0, 0, .8], gloves: [FLAT, 0, 0, .66], boots: [0, .5, 0, .6], amulet: [FLAT, 0, 0, .55], ring: [FLAT, 0, 0, .38] };
const GEO = {}, RAW = {}, M4 = new T.Matrix4(), E = new T.Euler();
// zjednodušenie zlúčením vrcholov v mriežke: poloha je spoločná pre celú bunku (bez trhlín), farba, vrstva a smer plochy ostávajú oddelené
function cluster(A, h, out) {
  const P = A.position, N = A.normal, C = A.color, n = P.length / 3, cell = new Int32Array(n), cells = new Map(), pos = [];
  for (let i = 0; i < n; i++) { const k = (Math.floor(P[i * 3] / h) + 512) + (Math.floor(P[i * 3 + 1] / h) + 512) * 1024 + (Math.floor(P[i * 3 + 2] / h) + 512) * 1048576; let c = cells.get(k); if (c === undefined) { cells.set(k, c = pos.length); pos.push([0, 0, 0, 0]); } cell[i] = c; const q = pos[c]; q[0] += P[i * 3]; q[1] += P[i * 3 + 1]; q[2] += P[i * 3 + 2]; q[3]++; }
  if (!out) { let m = 0; for (let i = 0; i < n; i += 3) if (cell[i] !== cell[i + 1] && cell[i + 1] !== cell[i + 2] && cell[i] !== cell[i + 2]) m++; return m; } // pri hľadaní mriežky stačí horný odhad
  const tris = [], seen = new Set(); for (let i = 0; i < n; i += 3) { const a = cell[i], b = cell[i + 1], c = cell[i + 2]; if (a === b || b === c || a === c) continue; const k = a < b && a < c ? a + '_' + b + '_' + c : b < c ? b + '_' + c + '_' + a : c + '_' + a + '_' + b; if (!seen.has(k)) { seen.add(k); tris.push(i); } }
  const attr = new Map(), key = (i) => { const x = N[i * 3], y = N[i * 3 + 1], z = N[i * 3 + 2], ax = Math.abs(x), ay = Math.abs(y), az = Math.abs(z), d = ax > ay && ax > az ? (x > 0 ? 0 : 1) : ay > az ? (y > 0 ? 2 : 3) : (z > 0 ? 4 : 5); return cell[i] + '|' + d + '|' + A.ml[i] + '|' + (C[i * 3] * 24 | 0) + '.' + (C[i * 3 + 1] * 24 | 0) + '.' + (C[i * 3 + 2] * 24 | 0); };
  const K = new Array(n); for (let i = 0; i < n; i++) { const k = K[i] = key(i); let q = attr.get(k); if (!q) attr.set(k, q = [0, 0, 0]); q[0] += N[i * 3]; q[1] += N[i * 3 + 1]; q[2] += N[i * 3 + 2]; }
  const R = { position: [], normal: [], color: [], glow: [], ml: [] }; for (const t of tris) for (let i = t; i < t + 3; i++) { const p = pos[cell[i]], m = attr.get(K[i]), l = Math.hypot(...m) || 1; R.position.push(p[0] / p[3], p[1] / p[3], p[2] / p[3]); R.normal.push(m[0] / l, m[1] / l, m[2] / l); R.color.push(C[i * 3], C[i * 3 + 1], C[i * 3 + 2]); R.glow.push(A.glow[i]); R.ml.push(A.ml[i]); }
  return R;
}
function lighten(g) {
  let t = g.attributes.position.count / 3; if (t <= MAXT) return g; const A = {}; for (const n in g.attributes) A[n] = g.attributes[n].array; let h = .012 * Math.sqrt(t / MAXT);
  for (let k = 0; k < 8 && (t = cluster(A, h)) > MAXT; k++) h *= Math.max(1.12, Math.sqrt(t / MAXT));
  const R = cluster(A, h, true), o = new T.BufferGeometry(); for (const n in R) o.setAttribute(n, new T.Float32BufferAttribute(R[n], g.attributes[n].itemSize)); g.dispose(); return o;
}
export const readyGeo = (it) => GEO[pkey(it)];
export function itemGeo(it) {
  const key = pkey(it); if (GEO[key]) return GEO[key]; const raw = RAW[key]; if (raw) { delete RAW[key]; return done(key, lighten(raw)); }
  const { k, b } = build(key, true), L = LAY[k], list = [b, ...b.sub]; for (const q of b.sub) q.cs = .1; // na zemi stačí hrubšia sieť ako na obrázku
  for (const q of list) q.mesh();
  const A = { position: [], normal: [], color: [], glow: [], ml: [] }; for (const q of list) for (const [n, v] of [['position', q.p], ['normal', q.n], ['color', q.c], ['glow', q.g], ['ml', q.l]]) for (let i = 0; i < v.length; i++) A[n].push(n === 'color' ? v[i] * .8 : n === 'glow' && v[i] !== .51 && v[i] !== .52 ? v[i] * .35 : v[i]); // na zemi je vec tlmenejšia než na obrázku a žiari len náznakom
  const g = new T.BufferGeometry(); for (const n in A) g.setAttribute(n, new T.Float32BufferAttribute(A[n], n === 'glow' || n === 'ml' ? 1 : 3));
  if (k === 'chest') g.scale(1, 1, .8); // pancier leží opretý dozadu, čelom ku kamere
  g.applyMatrix4(M4.makeRotationFromEuler(E.set(L[0], L[1], L[2], 'YXZ'))); g.computeBoundingBox(); let B = g.boundingBox; const s = L[3] / Math.max(B.max.x - B.min.x, B.max.z - B.min.z);
  g.translate(-(B.min.x + B.max.x) / 2, -B.min.y, -(B.min.z + B.max.z) / 2); g.scale(s, s, s); g.translate(0, .015, 0); if (g.attributes.position.count / 3 <= MAXT) return done(key, g); RAW[key] = g; return null; // zložitejší model sa zjednoduší až pri ďalšom volaní (v ďalšej snímke)
}
const done = (key, o) => { o.computeBoundingSphere(); o.computeBoundingBox(); return GEO[key] = o; };
// ---- miesto pre korisť: len tam, kam sa hrdina naozaj dostane ----
let REACH = null, RK = null; // RK = pre ktorú mapu a stav brány dosah platí
const level = (L, x, z, h, i) => { for (const [dx, dz] of [[.45, 0], [-.45, 0], [0, .45], [0, -.45]]) if (Math.abs(L.hAt(x + dx, z + dz, 99) - h - L.gx[i] * dx - L.gz[i] * dz) > .2) return false; return true; }; // nie cez hranu schodu či pódia
export function dropSpot(game, x, z, random) {
  const L = game.L, p = game.p; if (!REACH || REACH.length !== L.flag.length) { REACH = new Int16Array(L.flag.length); RK = null; } const home = L.flag[L.i(p.x, p.z)] === 1 ? p : L.start; const cl = !!(L.barrier && L.barrier.closed); if (!RK || RK.L !== L || RK.cl !== cl || REACH[L.i(home.x, home.z)] < 0) { L.flood(home.x, home.z, 9999, REACH); RK = { L, cl }; } // počas skoku ponad priepasť sa dosah meria od začiatku mapy
  const bar = L.barrier && L.barrier.cells, ok = (nx, nz, gap) => {
    const i = L.i(nx, nz); if (i < 0 || REACH[i] < 0 || L.flag[i] !== 1 || (bar && bar.includes(i))) return false; const h = L.hAtI(i, nx, nz); if (!L.free(nx, nz, .45, h) || !level(L, nx, nz, h, i)) return false;
    if (!gap) return true; if (L.boss && (L.boss.x - nx) ** 2 + (L.boss.z - nz) ** 2 < 6) return false; // uprostred arény sa po boji otvorí portál
    for (const u of game.uses) if ((u.x - nx) ** 2 + (u.z - nz) ** 2 < (u.kind === 'wp' || u.kind === 'portal' || u.kind === 'exit' ? 5.3 : 1.7)) return false; for (const d of game.drops) if (d.kind === 'item' && (d.x - nx) ** 2 + (d.z - nz) ** 2 < gap * gap) return false; return true;
  };
  // najprv blízko zdroja s odstupom od ostatných vecí, potom ďalej a tesnejšie; poistkou je miesto pod hrdinom
  let a = random * Math.PI * 2; for (const [gap, r0, r1] of [[.8, .6, 3.2], [.45, .5, 4.5], [0, 0, 7]]) for (let k = 0; k < 60; k++) { const r = r0 + (r1 - r0) * k / 60, nx = x + Math.sin(a) * r, nz = z + Math.cos(a) * r; a += 2.39996; if (ok(nx, nz, gap)) return { x: nx, z: nz }; }
  return { x: home.x, z: home.z };
}
