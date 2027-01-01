// created by Samuel 26.12.2026
// edited by Samuel 31.12.2026
// ===== Osady ostrova: pôdorys (ulice, námestia, hradby, domy) ako zakázané políčka a zoznam stavieb na kreslenie =====
// planSite(L, R, site) volá generátor ostrova. Tu nie je nič o kreslení (to je v mesta3d.js, obyvatelia v mesta_ludia.js).
import { rng, hyp, clamp } from './util.js';
import { CELL } from './level.js';
export { sitesFor, sitesPrepare } from './mesta3d.js';

// hodnoty L.ter generátora (ostrov.js)
const TER_RIEKA = 4, TER_DLAZBA = 7;
// značky políčok počas plánovania: 0 voľná zem, 1 ulica (nesmie sa zastavať), 2 stavba, 3 voda
const FREE = 0, STREET = 1, BUILT = 2, WATER = 3;
const DIR = [[0, 1], [1, 0], [0, -1], [-1, 0]]; // smer čelnej strany: 0 +z, 1 +x, 2 -z, 3 -x

// polomer návrhu v políčkach; menší site.r veci na okraji jednoducho vynechá
export const NAVRH = { city: 28, town: 17, village: 12 };
// o koľko políčok smie osada presiahnuť polomer od generátora (ten okolo necháva voľno)
const PRESAH = { city: 4, town: 3, village: 3 };

// grécke a rímske osady: pôdorys, podľa ktorého sa stavajú (ostatné mestečká majú vlastný, antický)
const PODORYS = { delfy: 'heliopolis', rim: 'heliopolis', zatoka: 'rybari', prievoz: 'rybari', nemi: 'rybari', uhliari: 'ohen', hodina: 'ohen', utecenci: 'karavana' };
export function druhOsady(site) {
  if (site.druh) return PODORYS[site.druh] || 'antika';
  if (site.kind === 'city') return 'heliopolis';
  const n = (site.name || '').toLowerCase() + ' ' + (site.id || '').toLowerCase();
  if (/set|maat/.test(n)) return 'setmaat';
  if (/men|nefer/.test(n)) return 'mennefer';
  if (/ryb|fish/.test(n)) return 'rybari';
  if (/karav|caravan/.test(n)) return 'karavana';
  if (/oh|fire|posl|camp/.test(n)) return 'ohen';
  if (site.kind === 'town') return site.z >= 3 ? 'mennefer' : 'setmaat';
  return site.z === 0 ? 'rybari' : site.z === 2 ? 'karavana' : 'ohen';
}

export function planSite(L, _R, site) {
  const typ = druhOsady(site), R = rng(((L.seed || 1) * 31 + (site.z || 0) * 977 + (site.kind === 'city' ? 5 : site.kind === 'town' ? 7 : 11)) >>> 0);
  const W = L.w, H = L.h, cx = Math.floor(site.x / CELL), cz = Math.floor(site.z2 / CELL);
  const rad = Math.max(8, site.r ? Math.round(site.r / CELL) + PRESAH[site.kind] : NAVRH[site.kind]), M = rad + 8, S = 2 * M + 1;
  const tag = new Uint8Array(S * S), inside = (i, j) => Math.abs(i) <= M && Math.abs(j) <= M && cx + i >= 1 && cz + j >= 1 && cx + i < W - 1 && cz + j < H - 1;
  const at = (i, j) => (j + M) * S + i + M, gi = (i, j) => (cz + j) * W + cx + i;
  const items = [], spots = { people: [] }, gates = [], walk = [], trees = [];

  const room0 = L.room[gi(0, 0)];
  // miesta, ktoré generátor dal dovnútra osady (brána svetov a iné), ostanú voľné
  const keep = new Uint8Array(S * S), pois = (L.poi || []).map(q => ({ kind: q.kind, i: Math.floor(q.x / CELL) - cx, j: Math.floor(q.z2 / CELL) - cz })).filter(q => hyp(q.i, q.j) < rad);
  for (const q of pois) for (let j = q.j - 2; j <= q.j + 2; j++) for (let i = q.i - 2; i <= q.i + 2; i++) if (inside(i, j)) { keep[at(i, j)] = 1; tag[at(i, j)] = STREET; }

  // natočenie návrhu: prístav a voda patria na návrhovú stranu „-u“ (západ); hľadá sa smer, kde je okolo osady najviac vody
  const wet = [0, 0, 0, 0]; // západ, juh, východ, sever
  for (let k = 0; k < 4; k++) for (let d = rad - 6; d <= rad + 8; d++) for (let s = -14; s <= 14; s++) {
    const [i, j] = [[-d, s], [s, d], [d, s], [s, -d]][k]; if (inside(i, j) && !L.flag[gi(i, j)]) wet[k]++;
  }
  const fix = { w: 0, s: 1, e: 2, n: 3 }[site.water];
  let rot = fix != null ? fix : wet.indexOf(Math.max(...wet));
  if (fix == null && wet[rot] < 40) rot = 0;
  // otočenie o násobok 90°: (u,v) návrhu -> (i,j) sveta
  const tr = (u, v) => rot === 0 ? [u, v] : rot === 1 ? [v, -u] : rot === 2 ? [-u, -v] : [-v, u];
  const inv = (i, j) => rot === 0 ? [i, j] : rot === 1 ? [-j, i] : rot === 2 ? [-i, -j] : [j, -i];
  const face = (f) => { const [i, j] = tr(DIR[f][0], DIR[f][1]); return DIR.findIndex(d => d[0] === i && d[1] === j); };

  for (let j = -M; j <= M; j++) for (let i = -M; i <= M; i++) {
    if (!inside(i, j)) continue; const d = hyp(i, j); if (d > rad + 6) continue; const k = gi(i, j);
    if (d > rad) continue;
    if (!L.flag[k] && d > rad * .62) { tag[at(i, j)] = WATER; continue; } // voda a brehy na okraji ostávajú
    L.flag[k] = 1; L.kind[k] = 0;
    if (L.room[k] < 0 && room0 >= 0) L.room[k] = room0;
    if (L.reg && L.reg[k] === 255) L.reg[k] = site.z;
    if (L.ter && d < rad - .5) L.ter[k] = TER_DLAZBA;
  }
  if (L.props) L.props = L.props.filter(p => hyp(p.x / CELL - cx, p.z / CELL - cz) > rad);

  // ---- nástroje; všetko v súradniciach návrhu (u doprava, v dole), políčka ----
  const P = (i, j) => ({ x: (cx + i + .5) * CELL, z: (cz + j + .5) * CELL });
  const PU = (u, v) => { const [i, j] = tr(u, v); return P(i, j); };
  const rectW = (u, v, w, h) => { const [a, b] = tr(u, v), [c, d] = tr(u + w - 1, v + h - 1); return [Math.min(a, c), Math.min(b, d), Math.max(a, c), Math.max(b, d)]; };
  const mark = (u, v, w, h, t) => { const [a, b, c, d] = rectW(u, v, w, h); for (let j = b; j <= d; j++) for (let i = a; i <= c; i++) if (inside(i, j) && tag[at(i, j)] !== WATER) tag[at(i, j)] = t; };
  // políčko vody: rieka pre generátor aj kreslenie
  const voda = (i, j) => { const k = gi(i, j); if (keep[at(i, j)]) return; L.flag[k] = 0; tag[at(i, j)] = WATER; if (L.ter) L.ter[k] = TER_RIEKA; if (L.water) L.water[k] = 1; };
  const street = (u, v, w, h) => mark(u, v, w, h, STREET);
  const lineSt = (u0, v0, u1, v1, wd) => { const n = Math.ceil(hyp(u1 - u0, v1 - v0)) * 2 + 1, o = wd >> 1; for (let k = 0; k <= n; k++) street(Math.round(u0 + (u1 - u0) * k / n) - o, Math.round(v0 + (v1 - v0) * k / n) - o, wd, wd); };
  const canW = (a, b, c, d, m, lim = rad - 1) => { for (let j = b - m; j <= d + m; j++) for (let i = a - m; i <= c + m; i++) { const core = i >= a && i <= c && j >= b && j <= d; if (!inside(i, j)) return false; const t = tag[at(i, j)]; if (core ? t !== FREE || hyp(i, j) > lim : t === BUILT) return false; } return true; };
  const push = (t, a, b, c, d, f, o) => { const q = { t, x: (cx + (a + c) / 2 + .5) * CELL, z: (cz + (b + d) / 2 + .5) * CELL, w: (c - a + 1) * CELL, d: (d - b + 1) * CELL, f, s: R.int(1, 1e6), ...o }; items.push(q); return q; };
  const volne = (a, b, c, d) => { for (let j = b; j <= d; j++) for (let i = a; i <= c; i++) if (inside(i, j) && keep[at(i, j)]) return false; return true; };
  const blockW = (a, b, c, d) => { for (let j = b; j <= d; j++) for (let i = a; i <= c; i++) if (inside(i, j) && !keep[at(i, j)]) { if (L.ter && L.flag[gi(i, j)]) L.ter[gi(i, j)] = TER_DLAZBA; if (tag[at(i, j)] !== WATER) L.flag[gi(i, j)] = 2; tag[at(i, j)] = BUILT; } };
  // stavba na obdĺžniku návrhu; o: f čelo v návrhu, m medzera, force (aj cez ulicu), soft (nebráni v chôdzi), lim
  const put = (t, u, v, w, h, o = {}) => {
    const [a, b, c, d] = rectW(u, v, w, h), { f, m = 0, force, soft, lim, ...rest } = o;
    if (force) { if (!inside(a, b) || !inside(c, d) || !soft && !volne(a, b, c, d)) return null; } else if (!canW(a, b, c, d, m, lim)) return null;
    if (!soft) blockW(a, b, c, d);
    return push(t, a, b, c, d, f == null ? 0 : face(f), rest);
  };
  // postaví čo najbližšie k želanému miestu, keď je to presne obsadené
  const fit = (t, u, v, w, h, o) => { for (let d = 0; d <= 5; d++) for (let q = -d; q <= d; q++) for (const [a, b] of [[q, -d], [q, d], [-d, q], [d, q]]) { const r = put(t, u + a, v + b, w, h, o); if (r) return r; } return null; };
  // drobnosť bez políčka (kreslí sa, neprekáža) na bode návrhu
  const deco = (t, u, v, o = {}) => { const [i, j] = tr(u, v); if (!inside(Math.round(i), Math.round(j)) || hyp(i, j) > rad + 2) return null; const q = { t, x: (cx + i + .5) * CELL, z: (cz + j + .5) * CELL, w: CELL, d: CELL, f: 0, s: R.int(1, 1e6), ...o }; items.push(q); return q; };
  // voľné miesto pre postavu: čistinka 3x3, ktorú už nič nezastaví
  const spot = (u, v) => { mark(u - 1, v - 1, 3, 3, STREET); return PU(u, v); };
  const person = (u, v) => spots.people.push(spot(u, v));
  // stanovište obchodníka či kováča: postava stojí pred stavbou (stavba je od nej na sever sveta, kamera ich vidí spredu)
  const station = (u, v, t, sw, sh, o = {}) => {
    const [i, j] = tr(u, v); for (let q = j - 1; q <= j + 1; q++) for (let p = i - 2; p <= i + 2; p++) if (inside(p, q)) tag[at(p, q)] = STREET;
    const a = i - (sw >> 1), b = j - 1 - sh, c = a + sw - 1, d = j - 2; if (inside(a, b) && inside(c, d)) { blockW(a, b, c, d); if (volne(a, b, c, d)) push(t, a, b, c, d, 0, o); }
    return P(i, j);
  };

  // cesty zvonku: kde pretnú okraj, vyrazí sa ulica dnu po kruh polomeru „ring“
  const roads = (ring, wd) => {
    const seen = [];
    for (const road of L.roads || []) for (let k = 0; k + 1 < road.length; k++) {
      const A = road[k], B = road[k + 1], n = Math.ceil(hyp(B.x - A.x, B.z - A.z) / CELL) + 1;
      let was = hyp(A.x / CELL - .5 - cx, A.z / CELL - .5 - cz) < rad - 2;
      for (let q = 1; q <= n; q++) {
        const i = (A.x + (B.x - A.x) * q / n) / CELL - .5 - cx, j = (A.z + (B.z - A.z) * q / n) / CELL - .5 - cz, is = hyp(i, j) < rad - 2;
        if (is !== was && !seen.some(s => hyp(s[0] - i, s[1] - j) < 6)) { seen.push([i, j]); const [u, v] = inv(i, j), l = hyp(u, v) || 1; lineSt(u * (rad + 3) / l, v * (rad + 3) / l, u * ring / l, v * ring / l, wd); }
        was = is;
      }
    }
  };
  // obvodový múr po osemuholníku; kde vedie ulica, ostane brána s dvoma vežami
  const wall = (r0, th, t = 'mur', skipU = -1e9) => {
    const oct = (i, j) => Math.max(Math.abs(i), Math.abs(j), (Math.abs(i) + Math.abs(j)) / 1.4);
    const cells = [];
    for (let j = -rad; j <= rad; j++) for (let i = -rad; i <= rad; i++) {
      const o = oct(i, j); if (o > r0 || o <= r0 - th || !inside(i, j) || inv(i, j)[0] < skipU) continue;
      if (tag[at(i, j)] === FREE) cells.push([i, j]);
    }
    for (const [i, j] of cells) {
      const a = Math.abs(i), b = Math.abs(j), o = oct(i, j), diag = (a + b) / 1.4 >= o - .01 && Math.min(a, b) > r0 * .3;
      if (keep[at(i, j)]) continue; blockW(i, j, i, j);
      push(t, i, j, i, j, 0, { ax: diag ? (i * j > 0 ? 3 : 2) : a > b ? 1 : 0 });
    }
    // veže pri bránach: koncové políčka múru susediace s ulicou
    const made = [];
    for (const [i, j] of cells) if (DIR.some(([p, q]) => inside(i + p, j + q) && tag[at(i + p, j + q)] === STREET) && !made.some(m => hyp(m[0] - i, m[1] - j) < 3)) { made.push([i, j]); push(t === 'mur' ? 'veza' : 'kol', i, j, i, j, 0, {}); }
    return made;
  };
  const rows = (u0, v0, u1, v1, t, sizes, o = {}) => {
    // husté radenie domov do obdĺžnika s uličkami
    const gap = o.gap == null ? 1 : o.gap;
    for (let v = v0; v <= v1; v++) for (let u = u0; u <= u1; u++) {
      const k = R.int(0, sizes.length - 1);
      for (let q = 0; q < sizes.length; q++) {
        const [w, h] = sizes[(k + q) % sizes.length]; if (u + w - 1 > u1 || v + h - 1 > v1) continue;
        const [a, b, c, d] = rectW(u, v, w, h); if (!canW(a, b, c, d, gap, o.lim)) continue;
        // dvere na juh alebo východ (to vidí kamera), podľa toho, kde je ulica
        const near = (p, r) => inside(p, r) && tag[at(p, r)] === STREET;
        let sz = 0, sx = 0; for (let p = a; p <= c; p++) for (let e = 1; e <= 3; e++) sz += near(p, d + e) ? 1 : 0; for (let r = b; r <= d; r++) for (let e = 1; e <= 3; e++) sx += near(c + e, r) ? 1 : 0;
        blockW(a, b, c, d);
        push(t, a, b, c, d, sx > sz ? 1 : 0, { h: R.chance(o.tall || .22) ? 2 : 1, c: R.int(0, 7) });
        u += w - 1; break;
      }
    }
  };
  const scatter = (t, n, u0, v0, u1, v1, o = {}, w = 1, h = 1, m = 1) => { let c = 0; for (let k = 0; k < n * 12 && c < n; k++) if (put(t, R.int(u0, u1), R.int(v0, v1), w, h, { m, c: R.int(0, 3), ...o })) c++; return c; };
  // dlažba po kusoch najviac 4x4 políčka (len kresba, neprekáža)
  const pave = (u, v, w, h, c = 0) => { for (let a = 0; a < w; a += 4) for (let b = 0; b < h; b += 4) put('dlazba', u + a, v + b, Math.min(4, w - a), Math.min(4, h - b), { soft: 1, force: 1, c }); };
  const palms = (n, u0, v0, u1, v1) => scatter('palma', n, u0, v0, u1, v1);

  // ================= Heliopolis =================
  if (typ === 'heliopolis') {
    const E = rad, Q = 18, wx = -E + 7;
    // hlavné ulice: trieda od prístavu k východnej bráne, severojužné, okružná
    street(wx, -2, E - wx + 4, 5);
    street(12, -E - 3, 3, E + 1); street(-1, 3, 3, E + 1);
    street(-Q + 2, -Q, 2 * Q - 3, 2); street(-Q + 2, Q - 1, 2 * Q - 3, 2); street(-Q, -Q + 2, 2, 2 * Q - 3); street(Q - 1, -Q + 2, 2, 2 * Q - 3);
    roads(Q, 3);
    // postavy
    spots.stash = spot(-5, 4);
    // prístav na západe: nábrežie, voda, móla, lode
    for (let v = -17; v <= 17; v++) for (let u = -E - 7; u < wx; u++) { const [i, j] = tr(u, v); if (inside(i, j)) voda(i, j); }
    street(wx, -18, 4, 37);
    for (const [v, len] of [[-11, 5], [0, 6], [10, 4]]) {
      for (let u = wx - len; u < wx; u++) for (let dv = -1; dv <= 0; dv++) { const [i, j] = tr(u, v + dv); if (!inside(i, j)) continue; const k = gi(i, j); L.flag[k] = 1; tag[at(i, j)] = STREET; if (L.ter) L.ter[k] = TER_DLAZBA; if (L.water) L.water[k] = 0; if (L.reg && L.reg[k] === 255) L.reg[k] = site.z; if (L.room[k] < 0) L.room[k] = room0; }
      put('molo', wx - len, v - 1, len, 2, { soft: 1, force: 1, f: 1 });
    }
    put('lod', wx - 5, -8, 3, 7, { soft: 1, force: 1, f: 1, c: 0 }); put('lod', wx - 5, 2, 3, 7, { soft: 1, force: 1, f: 1, c: 1 });
    put('lodka', wx - 3, 12, 2, 4, { soft: 1, force: 1, f: 1 }); put('lodka', wx - 3, -16, 2, 4, { soft: 1, force: 1, f: 1 });
    for (let v = -17; v <= 17; v++) if (![-12, -11, -1, 0, 9, 10].includes(v)) deco('breh', wx - .5, v, { f: face(3) });
    person(wx + 2, -7); person(wx + 2, 6);
    for (const [u, v] of [[0, -15], [1, -14], [0, -5], [0, 3], [1, 13], [0, 16]]) put(R.chance(.5) ? 'naklad' : 'dzbany', wx + u, v, 1, 1, { force: 1 });
    put('zeriav', wx, -3, 1, 1, { force: 1, f: 3 });
    fit('sklad', wx + 5, -13, 5, 4, { f: 1 }); fit('sklad', wx + 5, -8, 4, 4, { f: 1 });
    // chrám slnka na severe: aleja sfíng, pylón, dvor so stĺpmi, svätyňa
    street(-6, -13, 12, 11); pave(-5, -12, 10, 10, 1);
    for (const v of [-11, -7]) { put('sfinga', -8, v, 2, 2, { force: 1, f: 1 }); put('sfinga', 6, v, 2, 2, { force: 1, f: 3 }); }
    put('pylon', -10, -16, 7, 3, { force: 1, f: 0 }); put('pylon', 3, -16, 7, 3, { force: 1, f: 0 });
    put('brana_chram', -3, -16, 6, 3, { soft: 1, force: 1, f: 0 }); street(-3, -16, 6, 3); pave(-3, -16, 6, 3, 1);
    put('obelisk', -5, -13, 1, 1, { force: 1 }); put('obelisk', 4, -13, 1, 1, { force: 1 });
    street(-9, -20, 18, 4); pave(-9, -20, 18, 4, 1);
    for (const u of [-9, -6, 5, 8]) for (const v of [-19, -17]) put('stlp', u, v, 1, 1, { force: 1 });
    put('svatyna', -7, -25, 14, 5, { force: 1, f: 0 });
    put('socha', -4, -19, 1, 1, { force: 1, f: 0 }); put('socha', 3, -19, 1, 1, { force: 1, f: 0 }); put('oltar', -1, -19, 3, 1, { force: 1 });
    for (let v = -24; v <= -17; v++) { put('ohrada', -11, v, 1, 1, { f: 1 }); put('ohrada', 10, v, 1, 1, { f: 1 }); }
    spots.story = spot(-9, -5); fit('figovnik', -12, -10, 2, 2, {}); deco('lavica', -10.5, -5.8);
    person(1, -18); person(3, -5);
    // trhovisko juhozápadne od stredu
    street(-17, 3, 15, 14);
    spots.shop = station(-9, 8, 'stanok', 3, 2, { c: 0, hl: 1 });
    let c = 1;
    for (const [u, v] of [[-16, 4], [-6, 4], [-16, 9], [-6, 11], [-12, 12], [-16, 14], [-9, 15]]) fit('stanok', u, v, 3, 2, { c: c++ % 5 });
    for (const [u, v] of [[-13, 6], [-4, 9], [-10, 12], [-14, 12], [-5, 15], [-17, 7]]) fit(R.chance(.6) ? 'dzbany' : 'kose', u, v, 1, 1, {});
    put('plachta', -12, 8, 2, 2, { soft: 1, force: 1 }); person(-13, 9); person(-7, 13);
    // kováčsky dvor juhovýchodne od stredu
    street(3, 3, 9, 11);
    spots.smith = station(7, 8, 'kovacna', 5, 3, {});
    fit('pec', 10, 6, 2, 2, {}); fit('nakova', 9, 9, 1, 1, {}); fit('stojan', 3, 6, 1, 2, {}); fit('drevo', 10, 11, 2, 1, {}); fit('dzbany', 3, 11, 1, 1, {});
    person(5, 11);
    // studňa, záhrada s bazénom, sochy na triede
    street(6, -10, 6, 6); fit('studna', 8, -8, 2, 2, {}); person(9, -5);
    street(-18, -16, 7, 13);
    fit('bazen', -17, -14, 4, 8, {});
    for (const [u, v] of [[-18, -15], [-12, -15], [-18, -5], [-12, -5]]) fit('palma', u, v, 1, 1, {});
    for (let v = -13; v <= -9; v += 4) { fit('zahon', -18, v, 1, 3, {}); fit('zahon', -12, v, 1, 3, {}); }
    person(-12, -7);
    for (const u of [-12, 8, 17]) { put('socha', u, -4, 1, 1, { f: 0 }); put('obelisk', u, 3, 1, 1, {}); }
    const made = wall(E - 1, 1.3, 'mur', wx + 2);
    for (const [i, j] of made) { const [u, v] = inv(i, j); gates.push(P(i, j)); deco('zastava', u * .95, v * .95); }
    person(-7, 20); person(14, 14); person(17, -12);
    for (let k = 0; k < 4; k++) fit('studnicka', R.int(-12, 14), R.chance(.5) ? R.int(14, 22) : R.int(-16, -6), 1, 1, { m: 1 });
    rows(-E, -E, E, E, 'dom', [[4, 3], [3, 4], [3, 3], [4, 4], [3, 2], [2, 3]], { lim: E - 3 });
    palms(30, -E + 6, -E + 2, E - 2, E - 2);
    scatter('dzbany', 18, -E + 8, -E + 4, E - 4, E - 4); scatter('sudy', 6, -E + 8, -E + 4, E - 4, E - 4); scatter('susiak', 9, -E + 8, -E + 4, E - 4, E - 4, {}, 2, 1, 0);
    for (let u = wx + 6; u < E - 3; u += 6) for (const v of [-2.6, 2.6]) deco('fakla', u, v);
    // vydláždená trieda od prístavu k východnej bráne, severojužná ulica a námestia
    pave(wx + 4, -2, E - wx - 5, 5); pave(-1, 3, 3, Q - 3); pave(12, -Q, 3, Q - 2);
    pave(-16, 4, 13, 12, 2); pave(4, 4, 8, 9, 3); pave(7, -10, 6, 6, 1); pave(-7, -12, 3, 10); pave(4, -12, 3, 10);
    // prázdne pláne zaplní niečo zo života mesta; okolo každej veci ostane aspoň dve políčka na chôdzu
    const osoby = [spots.shop, spots.smith, spots.story, spots.stash, ...spots.people];
    const volna = (a, b, r) => { for (let j = b - r; j <= b + r; j++) for (let i = a - r; i <= a + r; i++) { if (!inside(i, j)) return false; const k = at(i, j); if (tag[k] === BUILT || tag[k] === WATER || keep[k] || L.flag[gi(i, j)] !== 1) return false; } return true; };
    const VECI = [['stanok', 3, 2], ['voz', 2, 3], ['zahon', 2, 3, 1], ['mur', 4, 1], ['studnicka', 1, 1], ['figovnik', 2, 2], ['naklad', 1, 1], ['stanok', 3, 2], ['bazen', 3, 3], ['voz', 2, 3], ['socha', 1, 1]];
    let n = R.int(0, VECI.length - 1);
    // uprostred námestia stojí veľká fontána s obeliskom, okolo nej palmy a lavičky
    for (const [u, v] of [[0, 10], [0, 9], [0, 11], [-1, 10], [1, 10], [0, 8], [-6, 0], [7, -7]]) {
      const [i, j] = tr(u, v), s = P(i, j);
      if (osoby.some(o => hyp(o.x - s.x, o.z - s.z) < 9) || pois.some(q => hyp(q.i - i, q.j - j) < 5) || !put('kasna', u - 2, v - 2, 5, 5, { force: 1 })) continue;
      for (const [a, b] of [[-4, -3], [4, -3], [-4, 3], [4, 3]]) put('palma', u + a, v + b, 1, 1, { force: 1 });
      for (const [a, b] of [[-4, 0], [4, 0]]) deco('lavica', u + a, v + b, { f: face(a < 0 ? 1 : 3) });
      break;
    }
    // stred mesta má mať svoj ruch: vozíky, stánky a záhony na námestiach
    for (const [t, u, v, w, h] of [['stanok', 0, 15, 3, 2], ['zahon', -3, 17, 2, 3], ['voz', 6, -7, 2, 3], ['stanok', -5, -9, 3, 2], ['zahon', 3, -8, 2, 3], ['stanok', 9, 5, 3, 2], ['voz', -15, 17, 2, 3]])
      for (const [a, b] of [[0, 0], [1, 1], [-2, 0], [2, 0], [0, 2], [0, -2], [-2, 2], [2, -2]]) { const [i, j] = tr(u + a, v + b), s = P(i, j); if (volna(i, j, 2) && !osoby.some(o => hyp(o.x - s.x, o.z - s.z) < 7) && put(t, u + a - (w >> 1), v + b - (h >> 1), w, h, { force: 1, c: R.int(0, 4), v: 1 })) break; }
    for (let v = -E + 4; v <= E - 4; v++) for (let u = -E + 5; u <= E - 4; u++) {
      if (Math.abs(v) < 5 || hyp(u, v) > E - 5) continue; const [i, j] = tr(u, v); if (!volna(i, j, 2)) continue;
      const s = P(i, j); if (osoby.some(o => hyp(o.x - s.x, o.z - s.z) < 7)) continue;
      let [t, w, h, strom] = VECI[n % VECI.length]; if (Math.max(w, h) > 2 && !volna(i, j, 3)) [t, w, h, strom] = [['studnicka', 'naklad', 'socha'][n % 3], 1, 1]; if (!put(t, u - (w >> 1), v - (h >> 1), w, h, { force: 1, c: R.int(0, 4), v: 1 })) continue; n++;
      if (strom) { put('palma', u + 1, v - 1, 1, 1, { force: 1 }); put('dzbany', u - 2, v + 1, 1, 1, { force: 1 }); }
      else if (t === 'voz' || t === 'stanok') deco(R.chance(.5) ? 'dzbany' : 'kose', u + 2, v + 1);
    }
  }
  // ================= Set-Maat: stavitelia hrobiek =================
  else if (typ === 'setmaat') {
    const E = rad;
    street(-E - 4, -1, 2 * E + 8, 3); street(-1, -E + 4, 3, 2 * E - 7);
    roads(E - 6, 3);
    spots.stash = spot(-4, 3);
    spots.story = spot(-7, -3); fit('svatynka', -10, -9, 5, 3, { f: 0 });
    spots.shop = station(6, 5, 'stanok', 3, 2, { c: 2, hl: 1 });
    spots.smith = station(-6, 7, 'dielna', 4, 2, { c: 1 });
    street(-11, 3, 21, 9);
    for (const [u, v, f, c] of [[-10, 9, 0, 0], [-5, 10, 1, 1], [1, 9, 0, 2], [6, 9, 1, 0]]) fit('sarkofag', u, v, 3, 2, { f, c });
    fit('kvadre', -11, 4, 2, 2, {}); fit('kvadre', 9, 4, 2, 2, {}); fit('dzbany', 3, 7, 1, 1, {}); fit('stojan', -2, 6, 1, 2, {});
    fit('studna', 4, -6, 2, 2, {});
    person(-3, 6); person(3, 3); person(7, -3); person(-10, 0);
    for (let u = -13; u < 12; u += 3) { put('radovy', u, -7, 3, 5, { f: 0, c: (u + 30) % 4 }); put('radovy', u, -13, 3, 4, { f: 0, c: (u + 31) % 4 }); }
    const made = wall(E - 1, 1.2, 'mur'); for (const [i, j] of made) gates.push(P(i, j));
    rows(-E, -E, E, E, 'radovy', [[3, 4], [3, 3]], { lim: E - 3, gap: 1, tall: .05 });
    palms(6, -E, -E, E, E); scatter('dzbany', 7, -E, -E, E, E); scatter('kvadre', 3, -E, 3, E, E, {}, 2, 1); scatter('susiak', 4, -E, -E, E, E, {}, 2, 1, 0);
    for (const u of [-10, -4, 5, 11]) deco('fakla', u, -1.4);
  }
  // ================= Men-Nefer: staveniská pri pyramíde =================
  else if (typ === 'mennefer') {
    const E = rad;
    street(-E - 4, -1, 2 * E + 8, 3); street(2, -E + 3, 3, 2 * E - 6);
    roads(E - 6, 3);
    spots.stash = spot(7, -3);
    spots.story = spot(7, 4); deco('plachta', 8.5, 4);
    spots.shop = station(-4, 5, 'stanok', 3, 2, { c: 3, hl: 1 });
    spots.smith = station(11, -3, 'dielna', 4, 2, { c: 0 });
    // veľká rampa so staveniskom na severozápade
    fit('rampa', -14, -9, 10, 5, { f: 0, m: 0 }); fit('stavba', -7, -14, 4, 5, { f: 0, m: 0 });
    for (const [u, v] of [[-12, -4], [-7, -4]]) fit('sane', u, v, 3, 2, { m: 0 });
    // sýpky v rade na severovýchode
    for (const [u, v] of [[6, -12], [10, -11], [6, -8], [10, -7]]) fit('sypka', u, v, 3, 3, { m: 0 });
    // kamenárske dvory na juhozápade
    street(-12, 3, 13, 11);
    for (const [u, v] of [[-12, 4], [-9, 8], [-12, 8], [-8, 11], [-4, 9], [-2, 12]]) fit('kvadre', u, v, 2, 2, { c: R.int(0, 3), m: 0 });
    fit('sane', -8, 4, 3, 2, { m: 0 }); fit('obelisk_lez', -5, 13, 6, 2, { m: 0 });
    person(-6, 3); person(-10, 6); person(9, -2); person(6, 8);
    rows(5, 6, E, E, 'dom', [[4, 3], [3, 3], [3, 4]], { lim: E - 2 });
    palms(8, -E, -E, E, E); scatter('dzbany', 8, -E, -E, E, E); scatter('kvadre', 4, -E, -E, E, E, {}, 2, 2, 0); scatter('naklad', 4, -E, -E, E, E);
    const made = wall(E - 1, 1.1, 'palisada'); for (const [i, j] of made) gates.push(P(i, j));
    for (const u of [-11, -4, 7, 12]) deco('fakla', u, 1.4);
  }
  // ================= grécke a rímske mestečká =================
  else if (typ === 'antika') {
    const E = rad, druh = site.druh;
    street(-E - 4, -1, 2 * E + 8, 3); street(-1, -5, 3, E + 2); roads(E - 6, 3);
    spots.stash = spot(-5, 3); spots.story = spot(5, 3);
    // na severe hlavná stavba, pred ňou vydláždené priestranstvo
    street(-8, -5, 17, 5); pave(-8, -5, 17, 4, 1);
    if (druh === 'ateny') { put('chram', -6, -14, 9, 8, { force: 1, f: 0, m: 0 }); fit('svatynka', 6, -11, 4, 4, { f: 0, c: 1, m: 0 }); fit('socha', -9, -4, 1, 1, { c: 2 }); fit('socha', 8, -4, 1, 1, {}); }
    else if (druh === 'dion') { put('divadlo', -7, -14, 14, 8, { force: 1, f: 0, m: 0 }); fit('svatynka', 8, -10, 4, 4, { f: 0, m: 0 }); }
    else if (druh === 'subura') { put('bazilika', -7, -12, 12, 6, { force: 1, f: 0, m: 0 }); fit('svatynka', 7, -11, 4, 5, { f: 0, m: 0 }); fit('obelisk', 7, -4, 1, 1, {}); }
    else { put('arena', -8, -15, 14, 10, { force: 1, f: 0, m: 0 }); fit('socha', 7, -5, 1, 1, { c: 2 }); fit('socha', -10, -4, 1, 1, { c: 2 }); }
    street(-12, 3, 10, 9); street(2, 4, 11, 8);
    spots.shop = station(-8, 7, 'stanok', 3, 2, { c: 0, hl: 1 }); spots.smith = station(8, 8, druh === 'dion' ? 'dielna' : 'kovacna', 5, 3, { c: 0 });
    let c = 1; for (const [u, v] of [[-12, 4], [-5, 9], [-11, 10]]) fit('stanok', u, v, 3, 2, { c: c++ % 5 });
    fit('nakova', 10, 10, 1, 1, {}); fit('stojan', 4, 7, 1, 2, {}); fit('drevo', 10, 5, 2, 1, {}); fit('studna', 3, 11, 2, 2, {}); pave(-12, 3, 10, 8, 2);
    if (druh === 'ludus') { fit('stojan', 12, -4, 1, 2, {}); fit('stojan', 13, 3, 1, 2, {}); }
    person(-2, -4); person(4, 0); person(-11, 1); person(12, 1); person(1, 8); person(-6, 12);
    const made = wall(E - 1, 1.2, 'mur'); for (const [i, j] of made) gates.push(P(i, j));
    rows(-E, -E, E, E, druh === 'subura' ? 'radovy' : 'dom', [[4, 3], [3, 4], [3, 3], [4, 4]], { lim: E - 3, tall: druh === 'subura' ? .6 : .2 });
    palms(9, -E, -E, E, E); scatter('dzbany', 8, -E, -E, E, E); scatter('naklad', 4, -E, -E, E, E); scatter('susiak', 4, -E, -E, E, E, {}, 2, 1, 0); if (druh !== 'subura') scatter('zahon', 3, -E, -E, E, E, {}, 2, 3);
    for (const u of [-12, -6, 6, 12]) deco('fakla', u, 1.5);
  }
  // ================= Rybárska osada =================
  else if (typ === 'rybari') {
    const E = Math.min(rad, 13);
    lineSt(-rad - 2, 0, rad + 2, 0, 3); lineSt(0, -E + 4, 0, E - 4, 3); roads(3, 3);
    spots.stash = spot(-3, -3); spots.story = spot(3, 3); put('ohnisko', 4, 1, 1, 1, { force: 1 }); put('kmen', 5, 3, 1, 2, { force: 1 });
    spots.shop = station(-5, 4, 'stanok', 3, 2, { c: 4, hl: 1, ryby: 1 }); spots.smith = station(7, -3, 'pristresok', 3, 2, {});
    person(-7, 1); person(1, 7); person(6, 5);
    // rybníček a mólo na strane vody
    const wx = -E + 1;
    for (let v = -9; v <= 9; v++) for (let u = -rad - 6; u < wx - (Math.abs(v) > 6 ? 1 : 0); u++) { const [i, j] = tr(u, v); if (inside(i, j)) voda(i, j); }
    for (let u = wx - 5; u < wx + 1; u++) for (let dv = -1; dv <= 0; dv++) { const [i, j] = tr(u, dv); if (!inside(i, j)) continue; const k = gi(i, j); L.flag[k] = 1; tag[at(i, j)] = STREET; if (L.ter) L.ter[k] = TER_DLAZBA; if (L.water) L.water[k] = 0; if (L.reg && L.reg[k] === 255) L.reg[k] = site.z; if (L.room[k] < 0) L.room[k] = room0; }
    put('molo', wx - 5, -1, 6, 2, { soft: 1, force: 1, f: 1, c: 1 });
    put('lodka', wx - 5, 2, 5, 2, { soft: 1, force: 1, trst: 1 }); put('lodka', wx - 4, -5, 5, 2, { soft: 1, force: 1, trst: 1 }); put('lodka', wx + 1, 5, 2, 4, { force: 1, trst: 1, f: 1, suche: 1 });
    for (let v = -9; v <= 9; v += 2) deco('trstie', wx - 1 + R() * 1.4, v + R() - .5);
    for (const [u, v] of [[-6, -6], [-1, -8], [6, -7], [-2, 8], [7, 7], [9, 1]]) fit('chyza', u - 1, v - 1, 3, 3, { m: 0, f: 0, c: R.int(0, 2) });
    put('siete', -9, -3, 1, 3, { force: 1, f: 1 }); fit('siete', -8, 7, 3, 1, { m: 0 }); fit('susiak_ryby', -3, -5, 3, 1, { m: 0 }); fit('susiak_ryby', 2, 9, 3, 1, { m: 0 });
    palms(5, -E + 3, -E, E, E); scatter('dzbany', 5, -E + 3, -E, E, E); scatter('kose', 4, -E + 3, -E, E, E);
  }
  // ================= Karavána pri skale =================
  else if (typ === 'karavana') {
    const E = Math.min(rad, 13);
    lineSt(-rad - 2, 1, rad + 2, 1, 3); roads(3, 3);
    spots.stash = spot(-1, -3); spots.story = spot(-3, 4); put('ohnisko', -1, 4, 1, 1, { force: 1 }); put('koberec', -5, 4, 1, 1, { soft: 1, force: 1 });
    spots.shop = station(4, -2, 'stanok', 3, 2, { c: 1, hl: 1 }); spots.smith = station(-6, -2, 'pristresok', 3, 2, {});
    person(2, 5); person(-7, 1); person(7, -2);
    put('skala', -10, -12, 9, 5, { force: 1 }); put('skala', -1, -13, 7, 4, { force: 1, c: 1 }); put('skala', -12, -8, 3, 3, { force: 1, c: 2 });
    for (const [u, v, f, c] of [[7, -8, 0, 0], [-11, 5, 1, 1], [-4, 8, 2, 2], [8, 6, 3, 3], [1, -8, 0, 4]]) fit('stan', u, v, 4, 3, { m: 0, f, c });
    for (const [u, v, f] of [[10, 0, 3], [9, 3, 2], [11, -3, 0]]) fit('tava', u, v, 2, 1, { m: 0, f });
    fit('tava', 4, 9, 2, 1, { m: 0, f: 1, lezi: 1 });
    fit('voda', 7, -9, 3, 3, { m: 0 }); palms(5, 6, -E, E, -6); palms(3, -E, -E, E, E);
    fit('uvaz', 11, 2, 1, 3, { m: 0 }); scatter('naklad', 8, -E, -E, E, E); scatter('dzbany', 5, -E, -E, E, E);
  }
  // ================= Posledný oheň =================
  else {
    const E = Math.min(rad, 13);
    lineSt(-rad - 2, 0, rad + 2, 0, 3); roads(4, 3);
    street(-4, -4, 9, 9);
    put('vatra', -1, -2, 3, 3, { force: 1 }); street(-4, 2, 9, 3); street(-4, -4, 9, 2); street(-4, -4, 3, 9); street(2, -4, 3, 9);
    spots.stash = spot(-6, -4); spots.story = spot(-3, 2); put('kmen', -4, 4, 3, 1, { force: 1 }); put('kmen', 3, 3, 1, 2, { force: 1 });
    spots.shop = station(6, 4, 'stan_maly', 3, 2, { c: 0, hl: 1 }); spots.smith = station(-7, 5, 'pristresok', 3, 2, {});
    person(3, -2); person(-8, -1); person(1, 5);
    for (const [u, v, f, c] of [[-8, -8, 0, 0], [0, -9, 0, 1], [6, -9, 1, 2], [-4, 7, 2, 3], [3, 8, 2, 4]]) fit('stan_roztrhany', u, v, 3, 3, { m: 0, f, c });
    for (const [u, v] of [[-2, -6], [5, 1], [-6, 1], [2, 6]]) fit('lozko', u, v, 1, 2, { m: 0 });
    fit('stojan', 8, -2, 1, 2, { m: 0 }); fit('stojan', -9, -4, 1, 2, { m: 0 }); scatter('naklad', 4, -E, -E, E, E); scatter('lebky', 6, -E, -E, E, E); scatter('dzbany', 3, -E, -E, E, E);
    const made = wall(E - 1, 1.1, 'koly'); for (const [i, j] of made) gates.push(P(i, j));
    for (const [u, v] of [[-6, -6], [7, -1], [-2, 9], [9, 3], [-10, 3]]) deco('zastava', u, v, { c: 1 });
  }

  const wp = pois.find(q => q.kind === 'wp'); spots.portal = wp ? P(wp.i, wp.j) : spot(3, -4);
  // ---- kontrola: všetko voľné, kam sa zo stredu nedá dôjsť, sa uzavrie alebo prerazí ----
  const okc = (i, j) => inside(i, j) && L.flag[gi(i, j)] === 1;
  const seen = new Uint8Array(S * S), q = [];
  const flood = (i, j) => { if (!okc(i, j) || seen[at(i, j)]) return; seen[at(i, j)] = 1; q.push([i, j]); while (q.length) { const [a, b] = q.pop(); for (const [p, r] of DIR) { const x = a + p, y = b + r; if (hyp(x, y) <= rad + 6 && okc(x, y) && !seen[at(x, y)]) { seen[at(x, y)] = 1; q.push([x, y]); } } } };
  const cellOf = (s) => [Math.floor(s.x / CELL) - cx, Math.floor(s.z / CELL) - cz];
  flood(...cellOf(spots.portal));
  // chodník pre okoloidúcich: voľné políčka s priestorom okolo seba, ďalej od postáv s úlohou
  const stoja = [spots.shop, spots.smith, spots.story, spots.stash, spots.portal, ...spots.people];
  // miesto, na ktoré sa nedá dôjsť (zastavala ho hradba či voda), sa presunie na najbližšie dosiahnuteľné
  for (const o of stoja) { const [i, j] = cellOf(o); if (inside(i, j) && seen[at(i, j)]) continue; let best = null, bd = 1e9;
    for (let b = -rad; b <= rad; b++) for (let a = -rad; a <= rad; a++) { const d = hyp(a - i, b - j); if (d < bd && inside(a, b) && seen[at(a, b)] && DIR.every(([p, r]) => okc(a + p, b + r)) && stoja.every(q => q === o || hyp(q.x - P(a, b).x, q.z - P(a, b).z) > 3)) { bd = d; best = P(a, b); } }
    if (best) { o.x = best.x; o.z = best.z; } }
  for (let j = -rad; j <= rad; j += 2) for (let i = -rad; i <= rad; i += 2) {
    if (!inside(i, j) || hyp(i, j) > rad - 2 || !seen[at(i, j)]) continue;
    if (!DIR.every(([p, r]) => okc(i + p, j + r))) continue;
    const s = P(i, j); if (stoja.some(o => hyp(o.x - s.x, o.z - s.z) < 4)) continue;
    if (tag[at(i, j)] === STREET || R.chance(.35)) walk.push(s);
  }
  // lavičky chrbtom k stene, rozložené po celej osade
  { const MAX = { city: 7, town: 4, village: 3 }[site.kind] || 3, lav = items.filter(q => q.t === 'lavica'), pevne = items.filter(q => q.t !== 'dlazba'); let n = 0;
    for (const s of [...walk].sort((a, b) => ((a.x * 7 + a.z * 13) % 11) - ((b.x * 7 + b.z * 13) % 11))) { if (n >= MAX) break; const [i, j] = cellOf(s);
      for (const [p, r, f] of [[0, -1, 0], [-1, 0, 1], [0, 1, 2], [1, 0, 3]]) { const x = s.x + p * 1.15, z = s.z + r * 1.15; if (!inside(i + p * 2, j + r * 2) || tag[at(i + p * 2, j + r * 2)] !== BUILT || lav.some(q => hyp(q.x - x, q.z - z) < 11) || pevne.some(q => Math.abs(q.x - x) < q.w / 2 + .9 && Math.abs(q.z - z) < q.d / 2 + .4)) continue; const q = { t: 'lavica', x, z, w: CELL, d: CELL, f, s: n + 1 }; items.push(q); lav.push(q); n++; break; } } }
  // dvere domov sa nikdy neobsadzujú státím
  site.rot = rot; site.typ = typ; site.spots = spots; site.houses = items; site.gates = gates; site.walk = walk; site.cells = rad;
  return items;
}
