// created by Samuel 26.12.2026
// edited by Samuel 31.12.2026
// ===== Ostrov po sektoroch: terén, voda, porast a scény sa stavajú po kúskoch okolo hrdinu a ďaleko za ním sa uvoľňujú =====
// Všetko je čistá funkcia polohy a semienka: poradie stavby nemá vplyv a susedné sektory na seba sedia bez švov.
import * as T from 'three';
import { CELL } from './level.js';
import { GX } from './gx.js';
import { ZONES } from './data.js';
import { TER } from './ostrov.js';
import { LOOKS } from './looks.js';
import { rng, clamp, lerp, TAU } from './util.js';
import { vnoise, fbm, terrainMat, waterMat } from './terrain.js';
import { plantGeo, tuftGeo, rockGeo, rockSh, smallGeo, heapGeo, bigGeo, unhang } from './nature.js';
import { G, Z as SCENY, VEG, geoOf, vegGeo, pal, merge } from './okolie.js';
import { propGeo, LEAFY, uP, uCam, PB, box, cyl } from './models.js';
import { LM } from './mesh.js';
import { sitesFor, sitesPrepare } from './mesta3d.js'; import { rast, RAST, pripravRast } from './rastliny.js';

const SC = 16, SM = SC * CELL, Q = SC * 3, PAD = 7, NH = Q + 1 + 2 * PAD, OF = [.25, 1, 1.75];
const ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const ridge = (x, y) => { let v = 0, a = .6; for (let k = 0; k < 3; k++) { const q = 1 - Math.abs(vnoise(x, y) * 2 - 1); v += a * q * q; x = x * 2.1 + 5.3; y = y * 2.1 + 3.7; a *= .5; } return v; };
const vx = (I) => { const c = Math.floor(I / 3); return c * CELL + OF[I - c * 3]; };
const lin = (c) => new T.Color(c);
// vzhľad oblasti na ostrove: ako zóna, len cesty sú udupaná zem a pri Níle je druhou vrstvou tráva
const REGY = [[
  { ...LOOKS[0], b: 'grass', p: 'gravel', tb: 0x8a9452, tp: 0xac8e66 },
  { ...LOOKS[1], p: 'gravel', tp: 0x8a7e70 },
  { ...LOOKS[2], p: 'gravel', tp: 0x9c6c54, expo: (LOOKS[2].expo || 1) * 1.08 },
  { ...LOOKS[3], p: 'slab' },
  { ...LOOKS[4], expo: (LOOKS[4].expo || 1) * 1.1, p: 'gravel', tp: 0x78625e },
], [ // Grécko
  { ...LOOKS[5], p: 'gravel', tp: 0xa39a86 },
  { ...LOOKS[6], p: 'gravel', tp: 0x7c7060 },
  { ...LOOKS[7], p: 'gravel', tp: 0xa89a80 },
  { ...LOOKS[8], expo: (LOOKS[8].expo || 1) * 1.08, p: 'gravel', tp: 0x807c78 },
  { ...LOOKS[9], p: 'slab' },
], [ // Rím: cesty sú dláždené
  { ...LOOKS[10], expo: (LOOKS[10].expo || 1) * 1.06, p: 'gravel' },
  { ...LOOKS[11], p: 'gravel', tp: 0x7c7462 },
  { ...LOOKS[12], p: 'slab' },
  { ...LOOKS[13], p: 'slab', tb: 0x9a7a5c },
  { ...LOOKS[14], expo: (LOOKS[14].expo || 1) * 1.05, p: 'slab', tb: 0x74685e, tp: 0x94846c },
]];
// práve stavaná krajina: jej vzhľad, prvá zóna a oblasť s vlastnou farbou vody
let REG = REGY[0], LAND, BZ = 0, DRUHA = 2; const krajina = (L) => { const a = L.act || 0; REG = REGY[a]; LAND = LANDY[a]; BZ = a * 5; DRUHA = [2, 3, 4][a]; };
// kopce a skaly mimo schodnej plochy: [zvlnenie, skalné steny, terasy, duny, hrebene]
const LANDE = [(x, z, d) => ss(0, 6, d) * (.3 + fbm(x * .07, z * .07) * 3.4),
  (x, z, d) => { const h = ss(.1, 3.5, d) * (2.5 + fbm(x * .05 + 9, z * .05) * 8), k = h / 1.8; return (Math.floor(k) + ss(.55, 1, k - Math.floor(k))) * 1.8 + (vnoise(x * .45, z * .45) - .5) * ss(0, 1, d); },
  (x, z, d) => { const h = ss(.1, 3, d) * (1.5 + fbm(x * .045 + 4, z * .045) * 8), k = h / 2.4; return (Math.floor(k) + ss(.7, 1, k - Math.floor(k))) * 2.4 + (vnoise(x * .3, z * .3) - .5) * .8 * ss(0, 1, d); },
  (x, z, d) => { const q = (x * .8 + z * .45) * .13 + fbm(x * .04, z * .04) * 7, s = Math.sin(q), a = Math.pow(.5 + .5 * Math.sin(q + .5 * s), 1.7); return ss(0, 7, d) * (.3 + a * 3.6); },
  (x, z, d) => ss(.1, 3.5, d) * (.5 + ridge(x * .11, z * .11) * 7.5)];
// pobrežie, lesné pahorky, vápencové stupne, rozoklané skaly podsvetia, štíty Olympu | sopka, pahorky, mierne vŕšky mesta, stupne, trhliny
const LANDY = [LANDE, [LANDE[0], (x, z, d) => ss(0, 6, d) * (.4 + fbm(x * .06 + 2, z * .06) * 5.5), LANDE[1], LANDE[4], (x, z, d) => ss(.1, 4, d) * (.8 + ridge(x * .07 + 3, z * .07) * 10)], [LANDE[4], (x, z, d) => ss(0, 6, d) * (.4 + fbm(x * .06 + 7, z * .06) * 5.5), LANDE[0], LANDE[2], LANDE[4]]];
const BIG = ['figa', 'kaktus', 'tree', 'olive', 'cypress', 'palm', 'deadtree'];

// ---------- hrubé polia po políčkach (raz pri vstupe) ----------
function coarse(L) { krajina(L);
  const W = L.w, H = L.h, n = W * H, ter = L.ter || new Uint8Array(n), floor = new Uint8Array(n), bridge = new Uint8Array(n), water = new Float32Array(n), town = new Uint8Array(n), green = new Float32Array(n);
  for (const s of L.sites || []) { const r = (s.r || 30) + 8, ci = Math.floor(s.x / CELL), cj = Math.floor(s.z2 / CELL), q = Math.ceil(r / CELL); for (let j = Math.max(0, cj - q); j <= Math.min(H - 1, cj + q); j++) for (let i = Math.max(0, ci - q); i <= Math.min(W - 1, ci + q); i++) if (((i - ci) ** 2 + (j - cj) ** 2) * 4 < r * r) town[j * W + i] = 1; }
  const moat = new Uint8Array(n); for (const b of Object.values(L.blocks || {})) if (b.cf === 0) for (const c of b.cells) moat[c] = 1;
  const gates = new Uint8Array(n); for (const b of Object.values(L.blocks || {})) if (b.cf === 2) for (const c of b.cells) gates[c] = 1;
  const set = (k) => { const t = ter[k], f = L.flag[k]; floor[k] = bridge[k] = water[k] = 0;
    if (t === TER.bridge) { bridge[k] = 1; water[k] = 1; } else if (f === 1 || gates[k] || f === 2 && town[k] && t !== TER.wall && t !== TER.river) floor[k] = 1; else if (!L.reg || L.reg[k] === 255 || t === TER.river) water[k] = 1;
    green[k] = t === TER.green ? 1 : 0; };
  for (let k = 0; k < n; k++) set(k);
  // najbližšie políčko danej množiny (dva prechody) a vzdialenosť k nemu v políčkach
  const nearest = (in_) => { const id = new Int32Array(n).fill(-1), D = new Float32Array(n).fill(1e9); for (let k = 0; k < n; k++) if (in_(k)) { id[k] = k; D[k] = 0; }
    const tr = (i, j, k, a, b) => { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= W || y >= H) return; const s = id[y * W + x]; if (s < 0) return; const u = i - s % W, v = j - (s / W | 0), d = Math.sqrt(u * u + v * v); if (d < D[k]) { D[k] = d; id[k] = s; } };
    for (let j = 0; j < H; j++) { for (let i = 0; i < W; i++) { const k = j * W + i; tr(i, j, k, -1, 0); tr(i, j, k, 0, -1); tr(i, j, k, -1, -1); tr(i, j, k, 1, -1); } for (let i = W - 1; i >= 0; i--) tr(i, j, j * W + i, 1, 0); }
    for (let j = H - 1; j >= 0; j--) { for (let i = W - 1; i >= 0; i--) { const k = j * W + i; tr(i, j, k, 1, 0); tr(i, j, k, 0, 1); tr(i, j, k, 1, 1); tr(i, j, k, -1, 1); } for (let i = 0; i < W; i++) tr(i, j, j * W + i, -1, 0); }
    return { id, D }; };
  const nf = nearest(k => floor[k]).id, dw = nearest(k => water[k] > 0).D, road = nearest(k => ter[k] === TER.road).D;
  const blur = (A, r) => { const t = new Float32Array(n), o = new Float32Array(n), q = 2 * r + 1; for (let j = 0; j < H; j++) { const y = j * W; let s = 0; for (let i = -r; i <= r; i++) s += A[y + clamp(i, 0, W - 1)]; for (let i = 0; i < W; i++) { t[y + i] = s / q; s += A[y + Math.min(W - 1, i + r + 1)] - A[y + Math.max(0, i - r)]; } } for (let i = 0; i < W; i++) { let s = 0; for (let j = -r; j <= r; j++) s += t[clamp(j, 0, H - 1) * W + i]; for (let j = 0; j < H; j++) { o[j * W + i] = s / q; s += t[Math.min(H - 1, j + r + 1) * W + i] - t[Math.max(0, j - r) * W + i]; } } return o; };
  const reg = new Uint8Array(n); for (let k = 0; k < n; k++) { let r = L.reg ? L.reg[k] - BZ : 0; if (r > 4) { const s = nf[k]; r = s >= 0 && L.reg ? L.reg[s] - BZ : 0; } reg[k] = r > 4 ? 0 : r; }
  const Wr = [0, 1, 2, 3, 4].map(r => { const a = new Float32Array(n); for (let k = 0; k < n; k++) a[k] = reg[k] === r ? 1 : 0; return blur(blur(a, 5), 5); });
  // výšky prekážok z mapy (pohoria, skaly, duny) a vyhladená výška schodnej plochy
  const B = new Float32Array(n), M = new Float32Array(n), O = new Float32Array(n), Om = new Float32Array(n); let mn = 1e9;
  for (let k = 0; k < n; k++) { if (floor[k]) { B[k] = L.ht[k]; M[k] = 1; if (dw[k] < 4 && L.ht[k] < mn && ter[k] !== TER.ford) mn = L.ht[k]; } if (!floor[k] && !water[k] && ter[k] !== TER.wall) { O[k] = L.ht[k]; Om[k] = 1; } }
  const bb = blur(blur(B, 7), 7), bm = blur(blur(M, 7), 7), base = new Float32Array(n); for (let k = 0; k < n; k++) base[k] = bm[k] > 1e-4 ? bb[k] / bm[k] : .5;
  const ob = blur(O, 1), om = blur(Om, 1), obh = new Float32Array(n); for (let k = 0; k < n; k++) obh[k] = om[k] > 1e-4 ? ob[k] / om[k] : base[k];
  // koľko metrov je za bodom (v smere od kamery) k schodnej ploche: taký vysoký kus tu nič nezakryje
  const cam = new Float32Array(n); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = j * W + i; cam[k] = floor[k] || bridge[k] ? 0 : Math.min(i && j ? cam[k - W - 1] + 2.83 : 60, j ? cam[k - W] + 3 : 60, i ? cam[k - 1] + 3 : 60); }
  const wl = (mn > 1e8 ? .5 : mn) - .7;
  // hladina po políčkach: more má wl, rieka a priekopy kopírujú výšku krajiny
  const lv = new Float32Array(n), lm = new Float32Array(n); for (let k = 0; k < n; k++) { if (water[k]) { lv[k] = ter[k] === TER.river || ter[k] === TER.bridge || L.blocks && moat[k] ? Math.max(wl, base[k] - .55) : wl; lm[k] = 1; } }
  const l1 = blur(blur(lv, 4), 4), l2 = blur(blur(lm, 4), 4), level = new Float32Array(n); for (let k = 0; k < n; k++) level[k] = l2[k] > 1e-4 ? l1[k] / l2[k] : wl;
  for (let k = 0; k < n; k++) if (ter[k] === TER.ford) level[k] = Math.max(wl, L.ht[k] + .06); // brod: tenká vrstva vody len na ňom, nevylieva sa na breh
  const wf = blur(water, 1); for (let k = 0; k < n; k++) if (floor[k]) wf[k] = 0;
  return { W, H, set, ter, floor, bridge, water, wf, nf, dw, reg, Wr, base, obh, cam, road, green: blur(green, 2), level, wl };
}

// chyba jedného kusu nesmie zastaviť sektor ani hernú slučku: zapíše sa raz do konzoly a kus sa vynechá
const warned = new Set();
const fail = (what, e) => { if (!warned.has(what)) { warned.add(what); console.error('Ostrov – ' + what + ':', e); } };
const skus = (what, fn) => { try { return fn(); } catch (e) { fail(what, e); return null; } };

export function ostrovSvet(view, g, M) {
  const T0 = performance.now();
  const L = g.L, C = coarse(L), W = C.W, H = C.H, wl = C.wl, seed = L.seed || 1;
  const hw = W * CELL, hh = H * CELL, group = new T.Group(); group.userData.cells = [];
  const cs = (A, x, z) => { let a = x / CELL - .5, b = z / CELL - .5; a = a < 0 ? 0 : a > W - 1.001 ? W - 1.001 : a; b = b < 0 ? 0 : b > H - 1.001 ? H - 1.001 : b; const i = a | 0, j = b | 0, f = a - i, t = b - j, k = j * W + i, p = A[k] + (A[k + 1] - A[k]) * f; return p + (A[k + W] + (A[k + W + 1] - A[k + W]) * f - p) * t; };
  // najbližší schodný bod: vzdialenosť a jeho výška (vážený priemer susedov, aby nevznikali hrany)
  let nd = 0, ne = 0;
  const near = (x, z) => { const i = clamp(Math.floor(x / CELL), 0, W - 1), j = clamp(Math.floor(z / CELL), 0, H - 1); let dm = 1e9, sw = 0, se = 0;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const u = i + a, v = j + b; if (u < 0 || v < 0 || u >= W || v >= H) continue; const s = C.nf[v * W + u]; if (s < 0) continue; const x0 = (s % W) * CELL, z0 = (s / W | 0) * CELL, px = x < x0 ? x0 : x > x0 + CELL ? x0 + CELL : x, pz = z < z0 ? z0 : z > z0 + CELL ? z0 + CELL : z, d = Math.sqrt((x - px) * (x - px) + (z - pz) * (z - pz)), w = 1 / (d * d * d * d + 1e-6); if (d < dm) dm = d; sw += w; se += w * L.hAtI(s, px, pz); }
    if (!sw) { dm = 40; ne = wl + 1; } else ne = se / sw; nd = dm; };
  const height = (x, z) => { const i = Math.floor(x / CELL), j = Math.floor(z / CELL), inn = i >= 0 && j >= 0 && i < W && j < H, k = j * W + i;
    if (inn && C.floor[k]) { nd = 0; const y = L.hAtI(k, x, z); return C.ter[k] === TER.ford ? Math.min(y, cs(C.level, x, z) - .09) : y; }
    near(x, z); let d = nd; if (inn && JAZ.size) { const y = JAZ.get(k); if (y !== undefined) return lerp(ne, y - .3, ss(0, 1.1, d)); }
    // ďalej od kraja sa vzdialenosť vyhladí: v kútoch zálivov by inak na osi medzi dvoma brehmi ostala ostrá ryha
    if (d > .4) { const e0 = ne; let q = 0; for (const [a, b] of [[1.7, 0], [-1.7, 0], [0, 1.7], [0, -1.7]]) { near(x + a, z + b); q += nd; } nd = d; ne = e0; d = lerp(d, (q + d) / 5, ss(.4, 1.8, d)); }
    const off = Math.max(0, -x, -z, x - hw, z - hh), lv = off > 0 ? wl : cs(C.level, x, z); if (inn && C.bridge[k]) return lv - 1.1;
    let e = ne; if (d > 3) e = lerp(e, cs(C.base, x, z), ss(3, 14, d));
    const wf = off > 0 ? 1 : ss(.3, .7, cs(C.wf, x, z)), n1 = vnoise(x * .11, z * .11), n2 = vnoise(x * .37 + 40, z * .37);
    let yl = e, yw = e;
    if (wf < 1) { let r = 0; for (let q = 0; q < 5; q++) { const w = cs(C.Wr[q], x, z); if (w > .01) r += w * LAND[q](x, z, d); } const cap = e + .35 + cs(C.cam, x, z) * .75 + n2 * .5, top = Math.max(cs(C.obh, x, z), e) + r * .35; yl = lerp(e, Math.min(top, cap) + (n2 - .5) * .7, ss(0, 1.7, d)); }
    if (wf > 0) { const u = ss(0, 1.2 + n1 * 2.2, d); yw = lerp(e, lv - .35, u) - Math.min(2.2, Math.max(0, d - 2.5) * .18) - Math.min(4, off * .1) + (n2 - .5) * .4 * u; }
    return yl + (yw - yl) * wf; };
  // pod jazierkom je zem rovná a o kúsok nižšie, aby ju bolo vidno len cez vodu
  const JAZ = new Map(); for (const p of L.props) if (p.type === 'jazero') { const i = Math.floor(p.x / CELL), j = Math.floor(p.z / CELL); for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) JAZ.set((j + b) * W + i + a, p.y); }
  const dist = (x, z) => { const i = Math.floor(x / CELL), j = Math.floor(z / CELL); if (i >= 0 && j >= 0 && i < W && j < H && C.floor[j * W + i]) return 0; near(x, z); return nd; };
  const hf = new Float32Array(hw * hh).fill(wl - 8);
  let darks = null; // tienenie pod predmetmi práve stavaného sektora
  const F = { L, lk: REG[0], wl, hw, hh, hf, h: height, d: dist, sl: (x, z) => Math.hypot(height(x + .6, z) - height(x - .6, z), height(x, z + .6) - height(x, z - .6)) / 1.2, bk: () => 0,
    at: (x, z, c) => c === 1 ? ss(1.6, .7, cs(C.road, x, z)) : c === 0 ? cs(C.green, x, z) : 1, dark: (x, z, r, a) => { if (darks) darks.push(x, z, r, a); } };
  L._F = F;

  // ---------- materiály ----------
  const tmat = terrainMat({ lk: REG[0], wl }, uP, uCam, REG);
  const wbase = waterMat({ lk: REG[0], hw: SM + 2, hh: SM + 2, wl }, null), WU = wbase.uniforms; WU.sz.value.set(SM + 2, SM + 2); WU.dc2.value.set(REG[DRUHA].deep ?? REG[0].deep ?? 0x0b3a48); WU.sc2.value.set(REG[DRUHA].shal ?? REG[0].shal ?? 0x4a9490);
  const WS = 16;
  const wmat = (tex, x, z) => { const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, lights: true, vertexShader: wbase.vertexShader, fragmentShader: wbase.fragmentShader }); m.uniforms = { ...WU, hm: { value: tex }, org: { value: new T.Vector2(x - 1, z - 1) } }; return m; };
  const idx = []; for (let j = 0; j < Q; j++) for (let i = 0; i < Q; i++) { const o = j * (Q + 1) + i; idx.push(o, o + Q + 1, o + Q + 2, o, o + Q + 2, o + 1); }

  // ---------- zoznamy podľa sektorov ----------
  const nx = Math.ceil(W / SC), nz = Math.ceil(H / SC), key = (a, b) => (a + 64) * 1024 + b + 64, by = (list) => { const m = new Map(); for (const p of list || []) { const k = key(Math.floor(p.x / SM), Math.floor((p.z2 ?? p.z) / SM)); let a = m.get(k); if (!a) m.set(k, a = []); a.push(p); } return m; };
  const props = by(L.props), back = by(L.back), pois = L.poi || [], sites = L.sites || [];

  const secs = new Map();
  const dispose1 = (S) => { if (!S.group) return; group.remove(S.group); for (const o of S.group.children) { if (o.isInstancedMesh) o.dispose(); else if (o.userData.own) o.geometry.dispose(); if (o.userData.wm) { o.userData.wm.dispose(); o.userData.tex.dispose(); } } S.group = null; };

  // ---------- stavba jedného sektora po krokoch ----------
  function* build(S) {
    const si = S.i, sj = S.j, x0 = si * SM, z0 = sj * SM, x1 = x0 + SM, z1 = z0 + SM, R = rng((seed * 31 + (si + 64) * 7919 + (sj + 64) * 104729) >>> 0), grp = new T.Group();
    // 1. výšky s presahom (kvôli normálam a zatieneniu)
    const Hs = new Float32Array(NH * NH), Ds = new Float32Array(NH * NH), I0 = si * Q - PAD, J0 = sj * Q - PAD, X = new Float32Array(NH), Zs = new Float32Array(NH); for (let i = 0; i < NH; i++) { X[i] = vx(I0 + i); Zs[i] = vx(J0 + i); }
    let lo = 1e9, hi = -1e9;
    for (let j = 0; j < NH; j++) { for (let i = 0; i < NH; i++) { const y = height(X[i], Zs[j]), k = j * NH + i; Hs[k] = y; Ds[k] = nd; if (y < lo) lo = y; if (y > hi) hi = y; } if (j % 6 === 5) yield; }
    // rovnomerná výšková mapa 1 m: voda, odraz
    const at = (arr, I) => arr[I], seg = (v, base) => { const c = Math.floor(v / CELL), r = v - c * CELL; let I = c * 3, f; if (r < .25) { I -= 1; f = (r + .25) / .5; } else if (r < 1) f = (r - .25) / .75; else if (r < 1.75) { I += 1; f = (r - 1) / .75; } else { I += 2; f = (r - 1.75) / .5; } return [clamp(I - base, 0, NH - 2), f]; };
    const hAt = (x, z) => { const [i, f] = seg(x, I0), [j, t] = seg(z, J0), k = j * NH + i; return lerp(lerp(at(Hs, k), at(Hs, k + 1), f), lerp(at(Hs, k + NH), at(Hs, k + NH + 1), f), t); };
    let ltop = wl; for (let j = 0; j <= 8; j++) for (let i = 0; i <= 8; i++) ltop = Math.max(ltop, cs(C.level, x0 + i * 4, z0 + j * 4));
    const sea = hi < wl - 3.5, wet = lo < ltop + .2;
    const wn = SM + 2, hm = wet ? new Uint16Array(wn * wn * 2) : null;
    for (let j = 0; j < wn; j++) { const z = z0 - .5 + j, mz = Math.floor(z); for (let i = 0; i < wn; i++) { const x = x0 - .5 + i, y = sea ? wl - 8 : hAt(x, z), mx = Math.floor(x), yw = sea ? y : y - (cs(C.level, x, z) - wl); if (mx >= 0 && mz >= 0 && mx < hw && mz < hh) hf[mz * hw + mx] = yw; if (hm) { const k = (j * wn + i) * 2; hm[k] = T.DataUtils.toHalfFloat(yw); hm[k + 1] = T.DataUtils.toHalfFloat(cs(C.Wr[DRUHA], x, z)); } } }
    yield;
    darks = [];
    const extra = [], bins = new Map(), stat = [], used = new Map(), Mx = new T.Matrix4(), q = new T.Quaternion(), e = new T.Euler(), P = new T.Vector3(), V = new T.Vector3();
    const mark = (x, z, r) => { for (let i = Math.floor((x - r) / 8); i <= Math.floor((x + r) / 8); i++) for (let j = Math.floor((z - r) / 8); j <= Math.floor((z + r) / 8); j++) { const k = i * 4096 + j, a = used.get(k); if (a) a.push(x, z, r); else used.set(k, [x, z, r]); } };
    const occ = (x, z, r) => { for (let i = Math.floor((x - r) / 8); i <= Math.floor((x + r) / 8); i++) for (let j = Math.floor((z - r) / 8); j <= Math.floor((z + r) / 8); j++) { const a = used.get(i * 4096 + j); if (a) for (let k = 0; k < a.length; k += 3) if ((a[k] - x) * (a[k] - x) + (a[k + 1] - z) * (a[k + 1] - z) < (a[k + 2] + r) * (a[k + 2] + r)) return true; } return false; };
    const put = (geo, mat, x, y, z, s, ry, o = {}) => { if (!geo) return new T.Matrix4(); Mx.compose(P.set(x, y, z), q.setFromEuler(e.set(o.rx || 0, ry, o.rz || 0)), Array.isArray(s) ? V.set(...s) : V.setScalar(s));
      if (mat === M.PROPM && !o.c && !o.one) { stat.push([geo, Mx.clone()]); return Mx; } const k = geo.uuid + (mat === M.PROPM ? 'p' : 'l'); let b = bins.get(k); if (!b) bins.set(k, b = { geo, mat, sh: o.sh, m: [], c: [] }); const m = Mx.clone(); b.m.push(m); b.c.push(o.c ? o.c.clone() : null); return m; };
    const mats = { prop: M.PROPM, leaf: M.LEAFM };
    const rAt = (x, z) => { let r = R(), q = 0; for (; q < 4; q++) { r -= cs(C.Wr[q], x, z); if (r < 0) break; } return q; }; // oblasť náhodne podľa váh: porast sa na hraniciach premieša
    const main = (() => { let b = 0, bw = -1; for (let r = 0; r < 5; r++) { const w = cs(C.Wr[r], x0 + SM / 2, z0 + SM / 2); if (w > bw) { bw = w; b = r; } } return b; })();
    const PAL = [], palOf = (r) => PAL[r] || (PAL[r] = pal(LOOKS[BZ + r], ZONES[BZ + r].th));
    const inS = (x, z) => x >= x0 && x < x1 && z >= z0 && z < z1;
    // osady, úlohy a brány: tam rozhádzaný porast nepatrí
    for (const s of sites) { const r = s.r || 30; if (s.x + r > x0 && s.x - r < x1 && s.z2 + r > z0 && s.z2 - r < z1) mark(s.x, s.z2, r); }
    for (const p of pois) if (p.x > x0 - 8 && p.x < x1 + 8 && p.z2 > z0 - 8 && p.z2 < z1 + 8 && p.kind !== 'camp') mark(p.x, p.z2, Math.max(2.5, p.r || 0));
    const terAt = (x, z) => { const i = Math.floor(x / CELL), j = Math.floor(z / CELL); return i < 0 || j < 0 || i >= W || j >= H ? 0 : C.ter[j * W + i]; };
    try { // ozdoby sektora: keby zlyhali, terén a voda sa postavia aj tak
    // 2. osady
    { const lk = REG[main]; skus('stavby osád', () => sitesFor(F, { R: rng((seed + si * 911 + sj * 3571) >>> 0), put, mesh: (o) => extra.push(o), occ, mark, mats, lk, L, pal: palOf(main) }, { x0, z0, x1, z1 })); }
    yield;
    // 3. pevné prekážky z mapy
    for (const p of props.get(key(si, sj)) || []) { const r = C.reg[L.i(p.x, p.z)] || 0, t = p.type, m3 = RAST[t] && rast(RAST[t][0]); if (m3) { put(m3.geo, m3.mat, p.x, p.y - .06, p.z, p.s * RAST[t][1], p.r, { sh: 1 }); mark(p.x, p.z, t === 'jazero' ? 3 : 1); F.dark(p.x, p.z, t === 'jazero' ? 4.6 : t === 'figa' ? 2.6 : 1.7, .42); if (t === 'jazero') for (let n = 0; n < 26; n++) { const a = R() * TAU, l = 3.5 + R() * R() * 3, qx = p.x + Math.sin(a) * l, qz = p.z + Math.cos(a) * l; if (dist(qx, qz) > .3) continue; put(n % 6 ? tuftGeo(REG[0].gc, 0x66803c) : plantGeo('bush', n % 3, REG[0].gc), M.LEAFM, qx, height(qx, qz) - .02, qz, n % 6 ? R.range(.8, 1.5) : R.range(.35, .6), R() * 6, { sh: n % 6 ? 0 : 1 }); } continue; } put(propGeo(t, ZONES[BZ + r].th), LEAFY(t) ? M.LEAFM : M.PROPM, p.x, p.y - (LEAFY(t) ? .05 : .02), p.z, p.s, p.r, { sh: 1, one: 1 }); mark(p.x, p.z, 1); F.dark(p.x, p.z, 1.9, .5); }
    for (const p of back.get(key(si, sj)) || []) { const t = p.type; if (t === 'rock') continue; if (t === 'palm') { const m3 = rast('palma'); put(m3.geo, m3.mat, p.x, Math.max(height(p.x, p.z), wl - .7) - .2, p.z, p.s * 1.35, p.r, { sh: 1 }); mark(p.x, p.z, 1.5); continue; } const s = p.s * (t === 'pyramid' || t === 'volcano' ? 2.3 : ['crystalbig', 'obelisk', 'gear'].includes(t) ? 2.4 : LEAFY(t) ? 1.5 : 1.45), r = C.reg[Math.max(0, L.i(p.x, p.z))] || 0; put(propGeo(t, ZONES[BZ + r].th), LEAFY(t) ? M.LEAFM : M.PROPM, p.x, Math.max(height(p.x, p.z), wl - .7) - .25 * s, p.z, s, p.r, { sh: 1, one: 1 }); mark(p.x, p.z, 4 * p.s); }
    // mosty a chrámové múry
    { const wood = new PB({ dl: LM.wood }), stone = new PB({ dl: LM.stone }), c = new T.Color();
      for (let j = sj * SC; j < sj * SC + SC; j++) for (let i = si * SC; i < si * SC + SC; i++) { if (i < 0 || j < 0 || i >= W || j >= H) continue; const k = j * W + i, x = (i + .5) * CELL, z = (j + .5) * CELL;
        if (C.bridge[k]) { const solid = (n) => C.floor[n] || C.bridge[n], alongX = solid(k - 1) && solid(k + 1), y0 = L.ht[k];
          for (let s = 0; s < 5; s++) { const f = s * .4 - .8, v = 0x8a6c48 + (((k + s * 5) % 3) - 1) * 0x0a0806; wood.add(box(), v, [alongX ? x + f : x, y0 - .07, alongX ? z : z + f], alongX ? [.37, .12, 2.02] : [2.02, .12, .37]); }
          [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([a, b]) => { if (solid(k + b * W + a)) return; const u = a * .92, v = b * .92; wood.add(cyl(1, 7), 0x6a5236, [x + u, y0 - .9, z + v], [.22, 2.9, .22]); wood.add(box(), 0x7a5e40, [x + u, y0 + .46, z + v], a ? [.11, .11, 2] : [2, .11, .11]); }); }
        else if (C.ter[k] === TER.wall && L.flag[k] !== 1) { const y0 = cs(C.base, x, z), h = clamp(cs(C.cam, x, z) * .8 + 1, 1.1, 4.4), lk = REG[C.reg[k]], v = .92 + ((k * 13 + (k / W | 0) * 7) % 9) * .02;
          stone.add(box(), c.set(lk.tr).multiplyScalar(1.25 * v), [x, y0 + h / 2 - .3, z], [1.98, h + .6, 1.98]); stone.add(box(), c.set(lk.tr).multiplyScalar(1.6 * v), [x, y0 + h + .1, z], [2.1, .24, 2.1]); if ((i + j) % 2 === 0 && h > 2) stone.add(box(), c.set(lk.tr).multiplyScalar(1.4), [x, y0 + h + .42, z], [1.1, .42, 1.1]); mark(x, z, 1.4); } }
      for (const b of [wood, stone]) if (!b.empty) stat.push([b.geo(), new T.Matrix4()]); }
    yield;
    // 4. scény okolia: veľké zostavy mimo schodnej plochy, kamera za nimi nemá zem, ktorú by zakryli
    const rock = lin(0), rockC = (lk, a = 1.05, b = 1.5) => rock.set(lk.tr).multiplyScalar(R.range(a, b));
    const quiet = (x, z, r) => cs(C.road, x, z) * CELL < r + 1.5;
    const paved = (x, z) => { const t = terAt(x, z); return t === TER.paving || t === TER.wall || t === TER.bridge || cs(C.road, x, z) < 1.1; };
    { let got = 0, land = 0;
      for (let t = 0; t < 70 && got < 7; t++) { if (t % 12 === 11) yield;
        const x = x0 + R() * SM, z = z0 + R() * SM, r_ = rAt(x, z), set = SCENY[BZ + r_], d = dist(x, z); if (d < .7 || d > 14) continue; const y = height(x, z); const sunk = y < ne - 1.3; /* jama hlboko pod okrajom: suchý kus by v nej len čudne stál */
        const water = y < cs(C.level, x, z) - .25; if (sunk && !water) continue; let name, sc = R.range(.9, 1.1);
        if (water) { if (!set.water || d > 7 || R() < .5) continue; name = R.pick(set.water); }
        else if (!land && t < 25 && R() < .09) { const q = R.pick(set.land); name = q[0]; sc = q[1] * .8; land = 1; }
        else name = R.pick(d > 2.5 && R() < .55 ? set.tall : set.mid);
        const def = G[name]; if (!def) continue; const r = def[0] * sc, h = def[1] * sc;
        if (occ(x, z, r * .75) || quiet(x, z, r)) continue; let ok = true; for (let a = 0; a < 6 && ok; a++) { const u = x + Math.sin(a * 1.047) * r * .85, v = z + Math.cos(a * 1.047) * r * .85; if (dist(u, v) < .25) ok = false; else if (!water && Math.abs(height(u, v) - y) > 2.2) ok = false; } if (!ok) continue;
        if (!water && cs(C.cam, x, z) < Math.min(h * .8, 6)) continue;
        const gx = dist(x + 1.5, z) - dist(x - 1.5, z), gz = dist(x, z + 1.5) - dist(x, z - 1.5), ry = Math.atan2(-gx, -gz) + R.range(-.25, .25), Y = water ? cs(C.level, x, z) - .04 : y - .08;
        const geo = skus('scéna ' + name, () => geoOf(name, R.int(0, 1), palOf(r_))); if (!geo) continue; stat.push([geo, new T.Matrix4().compose(P.set(x, Y, z), q.setFromEuler(e.set(0, ry, 0)), V.setScalar(sc))]); mark(x, z, r * .85); if (!water) F.dark(x, z, r * 1.25, .42); got++;
        if (got % 3 === 0) yield;
      } }
    yield;
    // 5. skaly, stromy a kry mimo cesty
    const unh = [];
    for (let gj = 0, z = z0 + 1.3; z < z1; z += 2.6, gj++) { for (let x = x0 + 1.3; x < x1; x += 2.6) {
      const px = x + R.range(-1.15, 1.15), pz = z + R.range(-1.15, 1.15), d = dist(px, pz); if (d < .25 || d > 24 || terAt(px, pz) === TER.wall) continue; const y = height(px, pz), un = cs(C.level, px, pz) - y, r_ = rAt(px, pz), lk = REG[r_], g0 = lk.big, cl = fbm(px * .09 + 3, pz * .09, 2);
      if (d < 1.9) { // okraj: z neho má byť vidno, že sa tam nedá ísť
        if (un < .05 && !occ(px, pz, .5) && R() < .62) { if (g0.bush && R() < .35) put(plantGeo(r_ === 0 ? 'bush' : 'dry', R.int(0, 2), r_ === 0 ? lk.gc : 0), M.LEAFM, px, y - .06, pz, R.range(.7, 1.2), R() * 6, { sh: 1 }); else { const s = R.range(.4, 1); put(rockSh(R.int(0, 3), 6), M.PROPM, px, y + s * .05, pz, s, R() * 6, { sh: 1, c: rockC(lk), rx: R() * .4 }); if (R() < .4) put(heapGeo('ring'), M.PROPM, px, y, pz, s, R() * 6, { c: rockC(lk, 1, 1.5) }); F.dark(px, pz, s * 1.8, .4); } }
        else if (un >= .05 && un < .7 && g0.reed && R() < .4 * cl) put(plantGeo('reed', R.int(0, 2), 0), M.LEAFM, px, y - .08, pz, R.range(.7, 1.1), R() * 6, { sh: 1 });
        continue; }
      const wr = (g0.rock || 0) * (.35 + cl) * (un > 0 ? .25 : 1), dry = un < -.15 ? 1 : 0, rv = R() * 9; let t = null, acc = 0;
      for (const [nm, w] of [['rock', wr], ['bush', (g0.bush || 0) * 1.5 * dry * cl], ['tree', (g0.tree || 0) * dry], ['olive', (g0.olive || 0) * dry], ['cypress', (g0.cypress || 0) * dry], ['palm', (g0.palm || 0) * dry * (cl > .45 ? 2 : .4) * (r_ === 0 ? ss(34, 8, cs(C.dw, px, pz) * CELL) * 2 + .25 : 1)], ['figa', r_ === 0 ? dry * (cl > .5 ? .16 : .03) : r_ === 3 ? dry * .05 : 0], ['kaktus', r_ === 2 ? dry * .22 : r_ === 4 ? dry * .16 : 0], ['deadtree', (g0.deadtree || 0) * dry], ['reed', (g0.reed || 0) * (un > -.35 && un < .5 ? 2.2 : 0) * (cl > .42 ? 1.5 : 0)], ['cart', un < -.3 && d < 6 ? .06 : 0], ['wreck', r_ === 0 && un > -.6 && un < .8 && d > 6 ? .1 : 0]]) { acc += w; if (rv < acc) { t = nm; break; } }
      if (!t) continue;
      if (t === 'rock') { const big = R() < .3 && d > 3, s = big ? R.range(1.4, 3.1) : R.range(.4, 1.2); if (occ(px, pz, s * .6)) continue; const tall = big && R() < .55; if (big && cs(C.cam, px, pz) < s * 1.1) continue; put(rockSh((tall ? 8 : 0) + R.int(0, 3), big ? 14 : 6, tall ? 1.7 : 1), M.PROPM, px, y + s * (tall ? .4 : .02), pz, s, R() * 6, { sh: 1, c: rockC(lk), rx: R.range(-.15, .15) }); mark(px, pz, s); F.dark(px, pz, s * 1.7, .45); if (d < 9) put(heapGeo('ring'), M.PROPM, px, y, pz, s * (tall ? .85 : 1), R() * 6, { c: rockC(lk, 1, 1.5) }); }
      else if (t === 'cart' || t === 'wreck') { if (occ(px, pz, 4) || quiet(px, pz, 2)) continue; put(bigGeo(t), M.PROPM, px, Math.max(y, wl - .4), pz, 1, R() * 6, { sh: 1, one: 1, rz: t === 'wreck' ? .16 : 0 }); mark(px, pz, t === 'wreck' ? 6 : 2.5); }
      else { const tr = BIG.includes(t), s = t === 'bush' ? R.range(.8, 1.7) : t === 'reed' ? R.range(.7, 1.1) : R.range(.9, 1.35); if (occ(px, pz, tr ? 1.1 : .5)) continue; const nm = t === 'bush' && r_ && R() < .5 ? 'dry' : t, m3 = RAST[t] && rast(RAST[t][0]), geo = m3 ? m3.geo : plantGeo(nm, R.int(0, 2), nm === 'bush' || nm === 'tree' ? lk.gc : 0), m = m3 ? put(m3.geo, m3.mat, px, y - .08, pz, s * (t === 'palm' ? .92 : 1), R() * 6, { sh: 1 }) : put(geo, M.LEAFM, px, y - .08, pz, s, R() * 6, { sh: 1 }); if (tr) unh.push([geo, m]); mark(px, pz, tr ? 1.1 : .5); F.dark(px, pz, tr ? 1.6 : 1.1 * s, .38); }
    } if (gj % 3 === 2) yield; }
    // koruny nesmú visieť nad hlavami
    { const FU = { d: dist }; for (const [geo, m] of unh) if (!unhang(FU, L, geo, m)) m.makeScale(0, 0, 0); }
    yield;
    // 6. drobnosti, tráva a polia (idú aj na schodnú plochu, nič neblokujú)
    for (let gj = 0, z = z0 + .75; z < z1; z += 1.5, gj++) { for (let x = x0 + .75; x < x1; x += 1.5) {
      const px = x + R.range(-.7, .7), pz = z + R.range(-.7, .7), d = dist(px, pz); if (d > 12) continue; const y = height(px, pz), un = cs(C.level, px, pz) - y; if (un > 1.6 || terAt(px, pz) === TER.wall || terAt(px, pz) === TER.bridge) continue; const r_ = rAt(px, pz), lk = REG[r_], sm = lk.small, road = paved(px, pz), cl = fbm(px * .16 + 11, pz * .16, 2);
      if (sm.pebble && R() < .1 * sm.pebble * (cl > .5 ? 2 : .6)) for (let n = R.int(1, 3); n > 0; n--) { const qx = px + R.range(-.6, .6), qz = pz + R.range(-.6, .6), s = R.range(.05, .15) * (R() < .12 ? 1.9 : 1); put(rockGeo(20 + R.int(0, 1), 1, .8), M.PROPM, qx, height(qx, qz) + s * .2, qz, s, R() * 6, { c: rockC(lk) }); }
      if (un > -.5 && un < .4) { if (sm.shell && R() < .06) put(smallGeo('shell', R.int(0, 1)), M.PROPM, px, y + .01, pz, R.range(.25, .5), R() * 6, { rx: R() * .4, one: 1 }); }
      if (sm.bone && un < 0 && !road && R() < .012 * sm.bone) put(smallGeo('bone', R.int(0, 1)), M.PROPM, px, y, pz, R.range(.8, 1.2), R() * 6, { sh: 1, one: 1 });
      if (road || un > -.2) continue;
      const green = r_ === 0 || r_ === 3 ? cs(C.green, px, pz) : 0, gr = green > .05 ? .08 + green * .8 : lk.grass || (r_ === 2 ? .12 : .08), cc = gr < .3 ? (cl > .6 ? 1.4 : 0) : .2 + cl;
      if (R() < Math.min(.9, gr * cc * (d > .3 ? 1.1 : .5))) for (let n = R.int(1, 3); n > 0; n--) { const qx = px + R.range(-.7, .7), qz = pz + R.range(-.7, .7); put(tuftGeo(lk.gc, gr < .3 ? 0xb0a060 : 0x66803c), M.LEAFM, qx, height(qx, qz), qz, R.range(.6, 1.1) * (d > .3 ? 1.35 : .85), R() * 6); }
    } if (gj % 3 === 2) yield; }
    // trsy vyššej trávy, kríky a kamene po lúkach a púšti (nič neblokujú, cesty ostanú čisté)
    for (let gj = 0, z = z0 + 1.6; z < z1; z += 3.2, gj++) { for (let x = x0 + 1.6; x < x1; x += 3.2) { const px = x + R.range(-1.4, 1.4), pz = z + R.range(-1.4, 1.4), cl = fbm(px * .075 + 21, pz * .075 + 8, 3), rr = R(), qq = R(); if (dist(px, pz) > 0 || paved(px, pz) || cs(C.road, px, pz) < 1.6 || occ(px, pz, .6) || height(px, pz) < cs(C.level, px, pz) + .2) continue;
      const r_ = rAt(px, pz), zel = BZ || r_ === 0 || r_ === 3 ? cs(C.green, px, pz) : 0, lk = REG[r_], hust = ss(.4, .68, cl); if (rr > .1 + hust * .62) continue;
      if (zel > .35) { for (let n = R.int(5, 9); n > 0; n--) { const a = R() * TAU, l = Math.sqrt(R()) * 1.35, qx = px + Math.sin(a) * l, qz = pz + Math.cos(a) * l; put(tuftGeo(lk.gc, qq < .25 ? 0xc8b860 : 0x66803c), M.LEAFM, qx, height(qx, qz) - .02, qz, R.range(1, 1.75) * (1.15 - l * .3), R() * 6); } if (qq > .72) put(plantGeo('bush', R.int(0, 2), lk.gc), M.LEAFM, px, height(px, pz) - .05, pz, R.range(.45, .8), R() * 6, { sh: 1 }); else if (qq > .5) put(heapGeo('flora', qq > .61 ? 0xf4d060 : 0xe8f0f8), M.LEAFM, px, height(px, pz), pz, R.range(1, 1.5), R() * 6); }
      else { if (qq < .42) { put(plantGeo('dry', R.int(0, 2), 0), M.LEAFM, px, height(px, pz) - .05, pz, R.range(.5, .95), R() * 6, { sh: 1 }); for (let n = R.int(1, 3); n > 0; n--) { const qx = px + R.range(-1, 1), qz = pz + R.range(-1, 1); put(tuftGeo(lk.gc, 0xb0a060), M.LEAFM, qx, height(qx, qz) - .02, qz, R.range(.8, 1.25), R() * 6); } } else if (qq < .8) for (let n = R.int(2, 5); n > 0; n--) { const qx = px + R.range(-.9, .9), qz = pz + R.range(-.9, .9), s = R.range(.12, .34); put(rockSh(R.int(0, 3), 6), M.PROPM, qx, height(qx, qz) + s * .08, qz, s, R() * 6, { sh: 1, c: rockC(lk) }); } else put(heapGeo('rubble'), M.PROPM, px, height(px, pz), pz, R.range(.9, 1.5), R() * 6, { c: rockC(lk, 1, 1.4) }); }
    } if (gj % 3 === 2) yield; }
    // polia pri Níle: riadky mladého obilia v obdĺžnikoch
    for (let gz = Math.floor(z0 / 9); gz * 9 < z1; gz++) for (let gx = Math.floor(x0 / 12); gx * 12 < x1; gx++) { const cx = gx * 12 + 6, cz = gz * 9 + 4.5; if (vnoise(gx * 7.7 + 3, gz * 5.3) < .56) continue; if (cs(C.Wr[0], cx, cz) < .8 || cs(C.dw, cx, cz) * CELL > 28 || cs(C.green, cx, cz) < .7) continue;
      for (let v = -3; v <= 3; v += 1.2) for (let u = -5; u <= 5; u += .8) { const px = cx + u + R.range(-.15, .15), pz = cz + v + R.range(-.1, .1); if (!inS(px, pz) || dist(px, pz) > 0 || cs(C.road, px, pz) < 1.5 || terAt(px, pz) !== TER.green || occ(px, pz, .2)) continue; put(tuftGeo(0x8aac3a, 0xc8b860), M.LEAFM, px, height(px, pz) - .02, pz, R.range(.8, 1.05), R() * 6); } }
    yield;
    // 7. kôpky, byliny a plochá kresba zeme
    for (let z = z0 + 1.2; z < z1; z += 2.4) for (let x = x0 + 1.2; x < x1; x += 2.4) { const px = x + R.range(-.9, .9), pz = z + R.range(-.9, .9), rr = R(), qq = R(), d = dist(px, pz); if (d > 7 || paved(px, pz)) continue; const y = height(px, pz), un = cs(C.level, px, pz) - y; if (un > -.12) continue; const r_ = rAt(px, pz), lk = REG[r_], dt = lk.det, cl = fbm(px * .13 + 31, pz * .13 + 5, 2); let acc = 0;
      for (const n in dt) { const [w, c] = [].concat(dt[n]); acc += w * .09 * (cl > .5 ? 1.7 : .4); if (rr < acc) { const hard = n === 'rubble' || n === 'shards'; put(heapGeo(n, c || 0), hard ? M.PROPM : M.LEAFM, px, y, pz, .75 + qq * .6, qq * 40, n === 'rubble' ? { c: rockC(lk, 1, 1.4) } : hard ? { one: 1 } : {}); break; } } }
    yield;
    for (let z = z0 + 2.1; z < z1; z += 4.2) for (let x = x0 + 2.1; x < x1; x += 4.2) { const px = x + R.range(-1.4, 1.4), pz = z + R.range(-1.4, 1.4); if (occ(px, pz, .5)) continue; const r_ = rAt(px, pz), set = SCENY[BZ + r_], y = height(px, pz); if (y < cs(C.level, px, pz) + .25 || dist(px, pz) > 2 || terAt(px, pz) === TER.wall) continue;
      if (R() < .4) { const kind = R.pick(set.vlow), d = VEG[kind] || VEG[kind.split(':')[0]]; if (d[1] <= .9 || kind.startsWith('papyrus') && dist(px, pz) > .5) { const geo = skus('bylina ' + kind, () => vegGeo(kind, 0, LOOKS[BZ + r_], palOf(r_))); for (let n = R.int(1, 3); n; n--) { const qx = px + R.range(-1, 1), qz = pz + R.range(-1, 1); put(geo, M.LEAFM, qx, height(qx, qz) - .05, qz, R.range(.55, .9) * d[2], R() * 6); } } }
      let flat = true; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (Math.abs(height(px + a, pz + b) - y) > .05) flat = false; if (flat && R() < .4) { const nm = R.pick(set.gr); if (!(nm === 'slabs' && r_ !== 3 && cs(C.road, px, pz) > 1.5)) put(skus('kresba ' + nm, () => geoOf(nm, R.int(0, 1), palOf(r_))), M.PROPM, px, y, pz, R.range(.75, 1.15), R() * TAU); } }
    yield;
    } catch (e) { fail('ozdoby sektora', e); }
    // ---------- terén ----------
    if (!sea) {
      const n = NH * NH, box_ = (r) => { const t = new Float32Array(n), o = new Float32Array(n), w = 2 * r + 1; for (let j = 0; j < NH; j++) { let s = 0; for (let i = -r; i <= r; i++) s += Hs[j * NH + clamp(i, 0, NH - 1)]; for (let i = 0; i < NH; i++) { t[j * NH + i] = s / w; s += Hs[j * NH + Math.min(NH - 1, i + r + 1)] - Hs[j * NH + Math.max(0, i - r)]; } } for (let i = 0; i < NH; i++) { let s = 0; for (let j = -r; j <= r; j++) s += t[clamp(j, 0, NH - 1) * NH + i]; for (let j = 0; j < NH; j++) { o[j * NH + i] = s / w; s += t[Math.min(NH - 1, j + r + 1) * NH + i] - t[Math.max(0, j - r) * NH + i]; } } return o; };
      const b1 = box_(2), b2 = box_(6); yield;
      const V1 = Q + 1, pos = new Float32Array(V1 * V1 * 3), nor = new Float32Array(V1 * V1 * 3), att = new Uint8Array(V1 * V1 * 4), rw = new Uint8Array(V1 * V1 * 4);
      for (let j = 0; j < V1; j++) { for (let i = 0; i < V1; i++) {
        const I = i + PAD, J = j + PAD, k = J * NH + I, o = j * V1 + i, x = X[I], z = Zs[J], y = Hs[k], d = Ds[k]; pos[o * 3] = x; pos[o * 3 + 1] = y; pos[o * 3 + 2] = z;
        const gx = (Hs[k + 1] - Hs[k - 1]) / (X[I + 1] - X[I - 1]), gz = (Hs[k + NH] - Hs[k - NH]) / (Zs[J + 1] - Zs[J - 1]), l = 1 / Math.sqrt(gx * gx + 1 + gz * gz); nor[o * 3] = -gx * l; nor[o * 3 + 1] = l; nor[o * 3 + 2] = -gz * l;
        const w0 = cs(C.Wr[0], x, z), w1 = cs(C.Wr[1], x, z), w2 = cs(C.Wr[2], x, z), w3 = cs(C.Wr[3], x, z); rw[o * 4] = w0 * 255; rw[o * 4 + 1] = w1 * 255; rw[o * 4 + 2] = w2 * 255; rw[o * 4 + 3] = w3 * 255;
        const n1 = fbm(x * .06, z * .06, 3), n2 = vnoise(x * .22, z * .22 + 40);
        let bwt = d > 0 ? ss(.5, .72, n1 * .45 + n2 * .5 + ss(0, 3, d) * .1) : ss(.54, .74, n1 * .5 + n2 * .55);
        if (w0 > .02) { const g0 = cs(C.green, x, z); let gr = ss(.45, .72, g0 * .75 + n1 * .3 + n2 * .12 - .08) * Math.min(1, g0 * 2.5); const fx = Math.floor(x / 12), fz = Math.floor(z / 9); if (!d && g0 > .7 && vnoise(fx * 7.7 + 3, fz * 5.3) >= .56 && x - fx * 12 > .5 && x - fx * 12 < 11.5 && z - fz * 9 > .7 && z - fz * 9 < 8.3) gr = .85; bwt = lerp(bwt, gr, w0); }
        const rd = cs(C.road, x + (n1 - .5) * 3.4, z + (n2 - .5) * 3.4) * CELL; let pw = ss(3.4, 1.4, rd + (n2 - .5) * 2.4) * (.75 + n1 * .25);
        if (terAt(x, z) === TER.paving && !sites.some(q => (x - q.x) ** 2 + (z - q.z2) ** 2 < (q.r + 6) ** 2)) pw = .85 + n1 * .15;
        for (const s of sites) { const r = (s.r || 30) * .8, u = x - s.x, v = z - s.z2; if (u * u + v * v < r * r) pw = Math.max(pw, ss(r, r * .6, Math.sqrt(u * u + v * v) + (n2 - .5) * 7) * (.45 + n1 * .5)); }
        if (d > 0 && rd > 2) pw = Math.max(ss(1.4, .1, d) * ss(.4, .6, n2) * .45, 0);
        let ao = clamp(1 - Math.max(0, b1[k] - y) * .6 - Math.max(0, b2[k] - y) * .2, .35, 1);
        for (let q = 0; q < darks.length; q += 4) { const u = x - darks[q], v = z - darks[q + 1], r = darks[q + 2]; if (u < r && u > -r && v < r && v > -r) { const dd = Math.sqrt(u * u + v * v); if (dd < r) { const edge = Math.min(1, Math.min(darks[q] - x0, x1 - darks[q], darks[q + 1] - z0, z1 - darks[q + 1]) / r + .5); ao *= 1 - darks[q + 3] * (1 - ss(r * .35, r, dd)) * Math.max(0, edge); } } }
        att[o * 4] = clamp(bwt, 0, 1) * 255; att[o * 4 + 1] = clamp(pw, 0, 1) * 255; att[o * 4 + 2] = ao * 255; att[o * 4 + 3] = Math.min(255, d * 16);
      } if (j % 8 === 7) yield; }
      const g_ = new T.BufferGeometry(); g_.setAttribute('position', new T.BufferAttribute(pos, 3)); g_.setAttribute('normal', new T.BufferAttribute(nor, 3)); g_.setAttribute('at', new T.BufferAttribute(att, 4, true)); g_.setAttribute('rw', new T.BufferAttribute(rw, 4, true)); g_.setIndex(idx); g_.boundingSphere = new T.Sphere(new T.Vector3(x0 + SM / 2, (lo + hi) / 2, z0 + SM / 2), Math.hypot(SM * .71, (hi - lo) / 2) + 1);
      const m = new T.Mesh(g_, tmat); m.receiveShadow = m.castShadow = true; m.renderOrder = .5; m.userData.own = 1; grp.add(m);
    }
    if (wet) { const tex = new T.DataTexture(hm, wn, wn, T.RGFormat, T.HalfFloatType); tex.minFilter = tex.magFilter = T.LinearFilter; tex.needsUpdate = true; const pg = new T.PlaneGeometry(SM, SM, WS, WS).rotateX(-Math.PI / 2), pa = pg.attributes.position; for (let v = 0; v < pa.count; v++) { const x = x0 + SM / 2 + pa.getX(v), z = z0 + SM / 2 + pa.getZ(v); pa.setXYZ(v, x, (sea || x < 0 || z < 0 || x > hw || z > hh ? wl : cs(C.level, x, z)) + .02, z); } pg.computeBoundingSphere();
      const m = new T.Mesh(pg, wmat(tex, x0, z0)); m.userData.own = 1; m.renderOrder = 1; m.receiveShadow = true; m.userData.wm = m.material; m.userData.tex = tex; grp.add(m); }
    yield;
    // ---------- predmety: inštancie a zliate kusy (po dávkach, aby žiadny krok nebol dlhý) ----------
    for (const b of bins.values()) { const m = new T.InstancedMesh(b.geo, b.mat, b.m.length), col = b.c.some(Boolean), c = new T.Color(1, 1, 1); b.m.forEach((v, i) => { m.setMatrixAt(i, v); if (col) m.setColorAt(i, b.c[i] || c.setRGB(1, 1, 1)); }); if (col) m.material = b.mat === M.PROPM ? M.PROPC : M.LEAFC; m.castShadow = !!b.sh; if (b.geo.userData.tien) m.customDepthMaterial = b.geo.userData.tien; m.receiveShadow = true; m.computeBoundingSphere(); m.userData.det = !!b.geo.userData.det; grp.add(m); }
    yield;
    { // ploché a drobné kusy zvlášť (dajú sa na nízkej kvalite vypnúť), ostatné po blokoch
      for (const det of [0, 1]) { let part = [], cnt = 0; const flush = () => { if (!part.length) return; const geo = merge(part), m = new T.Mesh(geo, M.PROP1); m.castShadow = !det; m.receiveShadow = true; m.userData.own = 1; m.userData.det = !!det; grp.add(m); part = []; cnt = 0; };
        for (const [geo, mx, own] of stat) { if (!!geo.userData.det !== !!det) continue; part.push([geo, mx]); cnt += geo.attributes.position.count; if (cnt > 9000) { flush(); yield; } void own; } flush(); yield; } }
    for (const o of extra) grp.add(o);
    darks = null;
    grp.traverse(o => { o.matrixAutoUpdate = false; o.updateMatrix(); if (o.userData.det) o.visible = view.ql > 1; }); grp.updateMatrixWorld(true);
    grp.userData.b = new T.Sphere(new T.Vector3(x0 + SM / 2, (Math.max(lo, wl) + Math.max(hi, wl)) / 2, z0 + SM / 2), Math.hypot(SM * .75, (Math.max(hi, wl) - Math.max(lo, wl)) / 2 + 5));
    if (S.group) dispose1(S); S.group = grp; group.add(grp);
  }

  // ---------- riadenie: čo stavať a čo pustiť ----------
  const want = []; let job = null, stale = true;
  const sec = (i, j) => { const k = key(i, j); let s = secs.get(k); if (!s) secs.set(k, s = { i, j, k, group: null }); return s; };
  const dRect = (i, j, x, z) => Math.hypot(Math.max(i * SM - x, 0, x - (i + 1) * SM), Math.max(j * SM - z, 0, z - (j + 1) * SM));
  const run = (S, t1) => { if (!job || job.S !== S) job = { S, it: build(S), n: 0 }; while (true) { const t = performance.now(), d = skus('sektor', () => job.it.next().done), now = performance.now(); if (d === null) { S.group = S.group || new T.Group(); S.group.userData.b = new T.Sphere(); if (!S.group.parent) group.add(S.group); job = null; stale = true; return true; } if (now - t > 8 && stats.slow.length < 60) stats.slow.push([job.n, Math.round(now - t), t1 === Infinity ? 1 : 0]); job.n++; if (d) { job = null; stale = true; return true; } if (now > t1) return false; } };
  const scan = (px, pz, r) => { want.length = 0; for (let j = Math.floor((pz - r) / SM); j <= Math.floor((pz + r) / SM); j++) for (let i = Math.floor((px - r) / SM); i <= Math.floor((px + r) / SM); i++) { if (i < -3 || j < -3 || i > nx + 2 || j > nz + 2) continue; const d = dRect(i, j, px, pz); if (d > r) continue; const s = secs.get(key(i, j)); if (!s || !s.group) want.push([d, i, j]); } want.sort((a, b) => a[0] - b[0]); };
  let lx = g.p.x, lz = g.p.z, vX = 0, vZ = 0;
  const stats = { built: 0, freed: 0, ms: 0, max: 0, gap: 0, slow: [] };
  function sync() { const c = group.userData.cells; c.length = 0; for (const s of secs.values()) if (s.group) c.push(s.group); }
  function stream(px, pz, dt, budget) {
    const t0 = performance.now(), rl = view.ql > 1 ? 50 : 44;
    if (dt > 0) { const a = Math.min(1, dt * 3); let u = (px - lx) / dt, v = (pz - lz) / dt; if (Math.hypot(u, v) > 30) u = v = 0; vX += (u - vX) * a; vZ += (v - vZ) * a; } lx = px; lz = pz;
    // diera tesne pri hrdinovi (skok bránou, teleport): dostavať hneď
    scan(px, pz, 30); if (want.length) { stats.gap += want.length; for (const [, i, j] of want) { const s = sec(i, j); run(s, Infinity); stats.built++; } }
    else if (redo.length && (!job || job.S === redo[0])) { if (run(redo[0], t0 + budget)) { redo.shift(); stats.built++; } }
    else { if (!job) { scan(px + vX * 2.5, pz + vZ * 2.5, rl); if (!want.length) scan(px, pz, rl); }
      const t1 = t0 + budget; if (job) { if (run(job.S, t1)) stats.built++; } else if (want.length) { if (run(sec(want[0][1], want[0][2]), t1)) stats.built++; } }
    // uvoľnenie vzdialených (najviac jeden za snímku)
    for (const s of secs.values()) if (!S.hold && dRect(s.i, s.j, px, pz) > rl + 34 && (!job || job.S !== s)) { dispose1(s); secs.delete(s.k); stats.freed++; stale = true; break; }
    const ms = performance.now() - t0; stats.ms += ms; if (ms > stats.max) stats.max = ms;
    if (stale) { stale = false; sync(); if (view.ly.mir.F) view.ly.mir.collect(); }
  }

  // ---------- ovzdušie podľa miesta ----------
  const wAt = (x, z) => { const w = REG.map((_, r) => cs(C.Wr[r], x, z)), s = w.reduce((a, b) => a + b, 0) || 1; return w.map(v => v / s); };
  const blend = (w) => { const out = { ...REG[0] }, col = (get) => { const c = new T.Color(0, 0, 0), t = new T.Color(); for (let r = 0; r < 5; r++) if (w[r]) { t.set(get(REG[r])); c.r += t.r * w[r]; c.g += t.g * w[r]; c.b += t.b * w[r]; } return c.getHex(); }, num = (get) => w.reduce((a, v, r) => a + v * get(REG[r]), 0);
    for (const k of ['sun', 'fog', 'fogC', 'tb', 'deep', 'shal']) out[k] = col(l => l[k] ?? 0x000000); out.deep = col(l => l.deep ?? REG[0].deep); out.shal = col(l => l.shal ?? REG[0].shal); out.sky = [col(l => l.sky[0]), col(l => l.sky[1])]; for (const k of ['si', 'env', 'far', 'fogV', 'expo', 'lift']) out[k] = num(l => l[k]); out.sunDir = [0, 1, 2].map(i => num(l => l.sunDir[i])); out.refl = 0; out.mode = 'beach'; out.th = col2(w); return out; };
  const col2 = (w) => { const c = new T.Color(0, 0, 0), t = new T.Color(); for (let r = 0; r < 5; r++) if (w[r]) { t.set(ZONES[BZ + r].th.torch); c.r += t.r * w[r]; c.g += t.g * w[r]; c.b += t.b * w[r]; } return c; };
  const AIR = ZONES.slice(BZ, BZ + 5).map(z => z.th.air);

  // obloha pre odlesky: jedna scéna a materiál, mení sa len farba a mapa sa prepočíta po skokoch zmesi
  const sky = new T.Scene(), skyM = new T.ShaderMaterial({ side: T.BackSide, uniforms: { a: { value: new T.Color() }, b: { value: new T.Color() }, g: { value: new T.Color() }, s: { value: new T.Vector3() }, c: { value: new T.Color() } }, vertexShader: 'varying vec3 v; void main(){v=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 v; uniform vec3 a,b,g,s,c; void main(){vec3 d=normalize(v); vec3 k=mix(b,a,smoothstep(0.,.6,d.y)); k=mix(g,k,smoothstep(-.12,.06,d.y)); k+=c*pow(max(dot(d,s),0.),24.)*3.; gl_FragColor=vec4(k,1.);}' });
  const skyG = new T.SphereGeometry(50, 32, 20); sky.add(new T.Mesh(skyG, skyM)); const envs = []; let envR = 0;
  const environment = (lk, w) => { const U = skyM.uniforms; U.a.value.set(lk.sky[0]); U.b.value.set(lk.sky[1]); U.g.value.set(lk.tb).multiplyScalar(.45); U.s.value.set(...lk.sunDir).normalize(); U.c.value.set(lk.sun); return view.pmrem.fromScene(sky, .03); };
  // mapy odleskov všetkých oblastí sa spočítajú vopred: prepočet za chôdze by zakaždým prekladal shader a zasekol snímku
  const makeEnvs = () => { for (let r = 0; r < 5; r++) envs[r] = environment(blend([0, 1, 2, 3, 4].map(q => q === r ? 1 : 0))); };
  let lkW = null, lk = null;
  function atmo(px, pz, t, force) {
    const w = wAt(px, pz), q = w.map(v => Math.round(v * 24) / 24);
    if (force || !lkW || q.some((v, i) => v !== lkW[i])) {
      lkW = q; const s = q.reduce((a, b) => a + b, 0) || 1; lk = blend(q.map(v => v / s)); S.lk = lk; view.lk = lk;
      const fc = lin(lk.fog), sc = view.sc; sc.fog.color.copy(fc); sc.fog.near = 26; sc.fog.far = lk.far; if (sc.background) sc.background.copy(fc); else sc.background = fc.clone(); sc.environmentIntensity = lk.env;
      view.hemi.color.set(lk.sky[0]).lerp(new T.Color(0xffffff), .35); view.hemi.groundColor.set(lk.tb).multiplyScalar(.5); view.hemi0 = view.hemi.intensity = lk.env * .9; view.sun.color.set(lk.sun); view.sun.intensity = lk.si;
      const sd = GX.sunD.value.set(...lk.sunDir).normalize(); GX.sunC.value.set(lk.sun).multiplyScalar(lk.si); { const U = view.ly.m.uniforms; U.ex.value = lk.expo || 1; U.li.value = lk.lift || 0; } view.shc.k = 0; view.ly.post.fogV = lk.fogV; view.ly.post.m2.uniforms.fc.value.set(lk.fogC).multiplyScalar(.65); view.tcol.copy(lk.th);
      WU.dc.value.set(REG[0].deep ?? 0x0b3a48); WU.sc.value.set(REG[0].shal ?? 0x4a9490); WU.sky.value.set(lk.sky[0]); WU.sk2.value.set(lk.sky[1]); WU.sd.value.copy(sd); WU.sn.value.set(lk.sun).multiplyScalar(lk.si); WU.en.value = lk.env; WU.fc.value.set(lk.fog); WU.fr.value.set(30, lk.far);
    }
    if (w[envR] < .42 || force) envR = w.indexOf(Math.max(...w)); if (envs[envR]) view.sc.environment = envs[envR].texture;
    // častice vo vzduchu: náhodne podľa váh, takže sa na hranici miešajú
    let r = Math.random(), i = 0; for (; i < 4; i++) { r -= w[i]; if (r < 0) break; } view.air = AIR[i]; S.region = w.indexOf(Math.max(...w));
  }

  // vzorky všetkých druhov materiálu, aby sa shadery preložili už pod načítacou obrazovkou
  const dummy = new T.Group();
  { const gg = plantGeo('bush', 0, 0), rg = rockGeo(0, 3), m4 = new T.Matrix4().makeScale(.001, .001, .001).setPosition(g.p.x, g.p.y, g.p.z);
    for (const [geo, mat, col] of [...pripravRast().map(q => [q.geo, q.mat, 0]), [gg, M.LEAFM, 0], [gg, M.LEAFC, 1], [rg, M.PROPM, 0], [rg, M.PROPC, 1]]) { const m = new T.InstancedMesh(geo, mat, 1); m.setMatrixAt(0, m4); if (col) m.setColorAt(0, new T.Color(1, 1, 1)); m.castShadow = m.receiveShadow = true; if (geo.userData.tien) m.customDepthMaterial = geo.userData.tien; m.computeBoundingSphere(); dummy.add(m); }
    const mg = merge([[geoOf('cl_sut', 0, pal(LOOKS[0], ZONES[0].th)), m4]]), mm = new T.Mesh(mg, M.PROP1); mm.castShadow = mm.receiveShadow = true; mm.userData.own = 1; dummy.add(mm); group.add(dummy); }
  // drahé tvary porastu vopred, aby sa nestavali počas chôdze
  for (let v = 0; v < 3; v++) { for (const r of [0, 1, 2, 3, 4]) { plantGeo('bush', v, r ? 0 : REG[r].gc); plantGeo('dry', v, 0); } for (const n of BZ ? ['olive', 'cypress', 'tree', 'reed', 'deadtree'] : ['palm', 'reed', 'deadtree']) plantGeo(n, v, 0); }
  for (let v = 0; v < 4; v++) { rockSh(v, 6); rockSh(v, 14); rockSh(8 + v, 14, 1.7); }
  for (let r = 0; r < 5; r++) { const P = pal(LOOKS[BZ + r], ZONES[BZ + r].th), st = SCENY[BZ + r]; const names = new Set([...st.tall, ...st.mid, ...(st.water || []), ...st.gr, ...st.land.map(q => q[0])]); for (const n of names) for (let v = 0; v < 2; v++) if (G[n]) skus('scéna ' + n, () => geoOf(n, v, P)); for (const kind of st.vlow) skus('bylina ' + kind, () => vegGeo(kind, 0, LOOKS[BZ + r], P)); }

  // zmena mapy za behu (hrádza cez priekopu): prepíše dotknuté políčka a prestaví ich sektory (starý sa drží, kým nie je nový hotový)
  let ver = L.ver; const was = {}; for (const id in L.blocks || {}) was[id] = !!L.blocks[id].on;
  const redo = [];
  function remap() { ver = L.ver; for (const id in L.blocks || {}) { const b = L.blocks[id]; if (!!b.on === was[id]) continue; was[id] = !!b.on; if (b.cf === 2) continue;
      for (const c of b.cells) { C.set(c); C.nf[c] = C.floor[c] ? c : C.nf[c - 1]; C.wf[c] = C.water[c]; const x = (c % W + .5) * CELL, z = ((c / W | 0) + .5) * CELL; for (let j = Math.floor((z - 6) / SM); j <= Math.floor((z + 6) / SM); j++) for (let i = Math.floor((x - 6) / SM); i <= Math.floor((x + 6) / SM); i++) { const s = secs.get(key(i, j)); if (s && s.group && !redo.includes(s)) redo.push(s); } } } }

  // modely pevných prekážok vopred: prvý výskyt stĺpa či sochy by inak počas chôdze zasekol desiatky ms
  for (const p of L.props) { const r = C.reg[L.i(p.x, p.z)] || 0; skus('prekážka ' + p.type, () => propGeo(p.type, ZONES[BZ + r].th)); }

  const S = { group, F, lk: null, region: 0, stats, C, secs,
    update(g_, dt) { const p = g_.scene && view.foc || g_.p; S.hold = !!g_.scene; if (L.ver !== ver) remap(); stream(p.x, p.z, dt, 3); atmo(p.x, p.z, view.time, false); },
    // zmena mapy za behu (otvorená hrádza, spadnutá brána): prestaví sektory okolo bodu
    dispose() { for (const s of secs.values()) dispose1(s); secs.clear(); job = null; for (const o of dummy.children) { if (o.isInstancedMesh) o.dispose(); else o.geometry.dispose(); } group.clear(); tmat.dispose(); wbase.dispose(); skyM.dispose(); skyG.dispose(); for (const e of envs) e.dispose(); envs.length = 0; view.sc.environment = view.env && view.env.texture; },
    init() { skus('príprava osád', () => sitesPrepare(L, REG[0], pal(LOOKS[0], ZONES[0].th))); makeEnvs(); atmo(g.p.x, g.p.z, 0, true); scan(g.p.x, g.p.z, view.ql > 1 ? 50 : 44); for (const [, i, j] of want) { run(sec(i, j), Infinity); stats.built++; } sync(); stale = false; stats.entry = Math.round(performance.now() - T0); },
  };
  return S;
}
