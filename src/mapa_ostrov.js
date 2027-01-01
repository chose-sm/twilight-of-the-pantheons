// created by Samuel 26.12.2026
// ===== Kresba ostrova na mapách: podklad 1 bod na políčko, ostré dlaždice podľa priblíženia a pergamenová hmla =====
// Dlaždice sa stavajú po pár za snímku a najdlhšie nepoužité sa zahadzujú (strop pamäte); kým dlaždica nie je, je pod ňou podklad.
import { CELL } from './level.js'; import { ZONES } from './data.js'; import { contour, props } from './mapa.js'; import { roadMask } from './navigacia.js'; import { TER } from './ostrov.js'; import { clamp, hyp } from './util.js';

const RT = Math.SQRT1_2, TS = 32, M = 3, LIMIT = 56e6, STEPS = [3, 6, 11, 18];
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
export const SEA = '#1b4a63';
const mix = (a, b, t) => { let o = 0; for (let s = 16; s >= 0; s -= 8) o |= ((a >> s & 255) * (1 - t) + (b >> s & 255) * t) << s; return o; };
const hash = (i, j) => { let h = (i * 374761393 + j * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
// hladký šum 0..1
export const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = hash(i, j), b = hash(i + 1, j), c = hash(i, j + 1), d = hash(i + 1, j + 1), s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v); return a + (b - a) * s + (c - a) * t + (a - b - c + d) * s * t; };

// farby krajov Grécka a Ríma na mape
const FARBY = [0xc8b888, 0x7f9560, 0xc4b070, 0x8a8a90, 0xc9c6bc, 0x8c7a70, 0x86a060, 0xc8a878, 0xc48a5c, 0x9a88a0];
export class Ostrov {
  constructor(L) {
    this.L = L; const w = this.w = L.w, h = this.h = L.h, n = w * h;
    this.base = canvas(w, h); this.bx = this.base.getContext('2d'); this.bi = this.bx.createImageData(w, h);
    this.fogc = canvas(w, h); this.fx = this.fogc.getContext('2d'); this.fi = this.fx.createImageData(w, h);
    this.parch = new Uint8Array(n * 3); this.seen = new Uint8Array(n); this.row = 0; this.ready = false; this.tiles = new Map(); this.bytes = 0; this.stamp = 0;
    const zb = this.zb = L.zb || 0; this.regC = [0, 1, 2, 3, 4].map(z => zb ? mix(FARBY[zb + z - 5], 0xe4cd98, .3) : mix((ZONES[z].th && ZONES[z].th.fc) || 0xc0a878, 0xe4cd98, z === 4 ? .2 : .4));
    this.sum = [0, 1, 2, 3, 4].map(() => [0, 0, 0]); this.buckets = null;
  }
  wet(k) { const L = this.L; if (L.ter) return L.flag[k] !== 1 && (L.ter[k] === TER.sea || L.ter[k] === TER.river); return L.flag[k] !== 1 && L.reg[k] === 255; }
  // skaly, hory a duny (neschodné), a múry
  rocky(k) { const L = this.L, t = L.ter && L.ter[k]; if (L.flag[k] === 1) return false; return L.ter ? t === TER.rock || t === TER.dune : L.flag[k] === 0 && L.reg[k] !== 255; }
  sea(k) { return this.L.reg[k] === 255 && this.L.flag[k] !== 1; }
  // podklad po riadkoch; vráti true, keď je celý
  step(ms = 3) {
    if (this.ready) return true; const L = this.L, w = this.w, h = this.h, D = this.bi.data, P = this.parch, end = performance.now() + ms;
    while (this.row < h) {
      const j = this.row++;
      for (let i = 0; i < w; i++) {
        const k = j * w + i, r = L.reg[k]; let c;
        if (this.wet(k)) {
          let near = 0; for (let q = 1; q <= 3 && !near; q++) for (const [a, b] of [[q, 0], [-q, 0], [0, q], [0, -q], [q, q], [-q, -q], [q, -q], [-q, q]]) { const x = i + a * 2, y = j + b * 2; if (x >= 0 && y >= 0 && x < w && y < h && !this.wet(y * w + x)) { near = 4 - q; break; } }
          c = mix(0x1b4a63, 0x4f9ea4, near / 3.4); c = mix(c, 0x0f2e40, noise(i / 9, j / 9) * .22 * clamp((Math.min(i, j, w - 1 - i, h - 1 - j) - 2) / 24, 0, 1));
        } else {
          const z = r === 255 ? 0 : r - this.zb, s = this.sum[z]; if (r !== 255) { s[0] += i; s[1] += j; s[2]++; }
          // farba oblasti sa na hranici mäkko mieša
          let rr = 0, gg = 0, bb = 0, n = 0; for (const [a, b] of [[0, 0], [-4, 0], [4, 0], [0, -4], [0, 4]]) { const x = clamp(i + a, 0, w - 1), y = clamp(j + b, 0, h - 1), q = L.reg[y * w + x], col = this.regC[q === 255 ? z : q - this.zb]; rr += col >> 16 & 255; gg += col >> 8 & 255; bb += col & 255; n++; }
          c = (rr / n) << 16 | (gg / n) << 8 | (bb / n);
          const t = L.ter ? L.ter[k] : -1;
          if (t === TER.green) c = mix(c, 0x8fae5c, .55); else if (t === TER.stone) c = mix(c, 0xb0a088, .45); else if (t === TER.sand) c = mix(c, 0xf0d9a0, .3); else if (t === TER.paving) c = mix(c, 0xf4e8c8, .5); else if (t === TER.dune) c = mix(c, 0xc8803e, .34); else if (t === TER.wall) c = mix(c, 0x7a5030, .55); else if (t === TER.ford) c = mix(c, 0x6fb0a8, .5); else if (t === TER.bridge) c = mix(c, 0x9a6a3c, .7);
          if (this.rocky(k)) c = mix(c, 0x5a3f26, .36);
          const sh = clamp(1 + ((L.ht[k] || 0) - (L.ht[Math.min(w * h - 1, k + w + 1)] || 0)) * .09, .78, 1.22) * (.9 + noise(i / 5, j / 5) * .14 + noise(i / 1.6, j / 1.6) * .06);
          c = Math.min(255, (c >> 16 & 255) * sh) << 16 | Math.min(255, (c >> 8 & 255) * sh) << 8 | Math.min(255, (c & 255) * sh);
        }
        const o = k * 4; D[o] = c >> 16 & 255; D[o + 1] = c >> 8 & 255; D[o + 2] = c & 255; D[o + 3] = 255;
        // pergamen: fľaky, vlákna a tmavší breh, aby bolo vidno tvar ostrova aj v hmle
        const coast = r !== 255 && (i < 2 || i > w - 3 || this.sea(k - 2) || this.sea(k + 2) || j < 2 || j > h - 3 || this.sea(k - 2 * w) || this.sea(k + 2 * w));
        const p = (.82 + noise(i / 23, j / 23) * .22 + noise(i / 6, j / 6) * .1 + noise(i / 1.7, j / 1.1) * .07) * (coast ? .72 : 1);
        P[k * 3] = Math.min(255, 188 * p); P[k * 3 + 1] = Math.min(255, 160 * p); P[k * 3 + 2] = Math.min(255, 112 * p);
      }
      if ((this.row & 7) === 0 && performance.now() > end) return false;
    }
    this.bx.putImageData(this.bi, 0, 0); this.bi = null; this.ready = true; this.fogRect(0, 0, w - 1, h - 1); return true;
  }
  region(z) { const s = this.sum[z - this.zb]; return s[2] ? { x: s[0] / s[2] * CELL, z: s[1] / s[2] * CELL } : null; }
  // nové preskúmané políčka prekreslia len svoj výrez hmly
  fog(seen) {
    if (!this.ready) return; const S = this.seen, w = this.w; let x0 = w, y0 = this.h, x1 = -1, y1 = -1;
    for (let k = 0; k < S.length; k++) if (seen[k] !== S[k]) { S[k] = seen[k]; const i = k % w, j = (k - i) / w; if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }
    if (x1 >= 0) this.fogRect(x0 - 3, y0 - 3, x1 + 3, y1 + 3);
  }
  fogRect(x0, y0, x1, y1) {
    const L = this.L, w = this.w, h = this.h, D = this.fi.data, S = this.seen, P = this.parch; x0 = Math.max(0, x0); y0 = Math.max(0, y0); x1 = Math.min(w - 1, x1); y1 = Math.min(h - 1, y1);
    for (let j = y0; j <= y1; j++) for (let i = x0; i <= x1; i++) {
      const k = j * w + i, o = k * 4; let a = 0;
      if (L.reg[k] !== 255 || L.flag[k] === 1) {
        let s = 0, n = 0; for (let q = -2; q <= 2; q++) for (let p = -2; p <= 2; p++) { const x = i + p, y = j + q; if (x >= 0 && y >= 0 && x < w && y < h) { s += S[y * w + x]; n++; } }
        a = 250 * clamp(1 - s / n * 1.5, 0, 1);
      }
      D[o] = P[k * 3]; D[o + 1] = P[k * 3 + 1]; D[o + 2] = P[k * 3 + 2]; D[o + 3] = a;
    }
    this.fx.putImageData(this.fi, 0, 0, x0, y0, x1 - x0 + 1, y1 - y0 + 1);
  }
  // veci rozdelené po dlaždiciach
  sort() {
    const L = this.L, nx = Math.ceil(this.w / TS), B = this.buckets = new Map();
    for (const p of L.props) { const a = p.x / CELL, b = p.z / CELL; for (let j = Math.floor((b - 1) / TS); j <= Math.floor((b + 1) / TS); j++) for (let i = Math.floor((a - 1) / TS); i <= Math.floor((a + 1) / TS); i++) { const k = j * nx + i; (B.get(k) || B.set(k, []).get(k)).push(p); } }
    this.roads = (L.roads || []).map(r => { const q = { r, x0: 1e9, z0: 1e9, x1: -1e9, z1: -1e9 }; for (const p of r) { q.x0 = Math.min(q.x0, p.x / CELL); q.x1 = Math.max(q.x1, p.x / CELL); q.z0 = Math.min(q.z0, p.z / CELL); q.z1 = Math.max(q.z1, p.z / CELL); } return q; });
    roadMask(L);
  }
  paint(R, tx, ty) {
    const L = this.L, w = this.w, h = this.h, i0 = tx * TS, j0 = ty * TS, c = canvas(TS * R, TS * R), x = c.getContext('2d'), m = TS + M * 2;
    if (!this.buckets) this.sort();
    x.setTransform(R, 0, 0, R, -i0 * R, -j0 * R); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high'; x.lineJoin = x.lineCap = 'round';
    const sx = Math.max(0, i0 - M), sy = Math.max(0, j0 - M), ex = Math.min(w, i0 + TS + M), ey = Math.min(h, j0 + TS + M);
    x.fillStyle = SEA; x.fillRect(i0, j0, TS, TS); x.drawImage(this.base, sx, sy, ex - sx, ey - sy, sx, sy, ex - sx, ey - sy);
    const sub = (is, smooth, out = false) => contour({ w: m, h: m }, (k) => { const a = i0 - M + k % m, b = j0 - M + Math.floor(k / m); return a >= 0 && b >= 0 && a < w && b < h ? is(b * w + a) : out; }, smooth);
    const at = (path, f) => { x.save(); x.translate(i0 - M, j0 - M); f(path); x.restore(); };
    const fine = R >= 6, lw = (v) => Math.max(v, 1.1 / R);
    // voda: more, rieka a brehy
    at(sub(k => this.wet(k), 3, true), (p) => {
      x.save(); x.clip(p, 'evenodd'); x.strokeStyle = 'rgba(150,222,210,.4)'; x.lineWidth = 2.6; x.stroke(p); x.lineWidth = 1.2; x.stroke(p); x.restore();
      x.strokeStyle = 'rgba(60,40,18,.85)'; x.lineWidth = lw(.34); x.stroke(p); x.strokeStyle = 'rgba(246,238,206,.85)'; x.lineWidth = lw(.13); x.stroke(p);
    });
    // skaly a duny vnútri ostrova: tieň dole, svetlá hrana
    at(sub(k => this.rocky(k), 3), (p) => {
      x.save(); x.translate(.45, .6); x.fillStyle = 'rgba(30,16,4,.28)'; x.fill(p, 'evenodd'); x.restore(); x.fillStyle = 'rgba(122,88,54,.34)'; x.fill(p, 'evenodd');
      x.save(); x.clip(p, 'evenodd'); x.translate(.22, .3); x.strokeStyle = 'rgba(255,232,184,.5)'; x.lineWidth = lw(.34); x.stroke(p); x.restore(); x.strokeStyle = 'rgba(62,40,20,.8)'; x.lineWidth = lw(.16); x.stroke(p);
    });
    // hradby
    if (L.ter) at(sub(k => L.ter[k] === TER.wall && L.flag[k] !== 1, 1), (p) => { x.save(); x.translate(.22, .34); x.fillStyle = 'rgba(30,16,4,.38)'; x.fill(p, 'evenodd'); x.restore(); x.fillStyle = '#b08a5c'; x.fill(p, 'evenodd'); x.strokeStyle = 'rgba(50,30,12,.9)'; x.lineWidth = lw(.2); x.stroke(p); });
    // zem osád
    for (const s of L.sites || []) { const a = s.x / CELL, b = s.z2 / CELL, r = (s.r || 20) / CELL; if (a + r < i0 || a - r > i0 + TS || b + r < j0 || b - r > j0 + TS) continue; const g = x.createRadialGradient(a, b, r * .5, a, b, r); g.addColorStop(0, 'rgba(244,224,178,.55)'); g.addColorStop(1, 'rgba(244,224,178,0)'); x.fillStyle = g; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill(); }
    // cesty
    const P = new Path2D(); let any = false;
    for (const q of this.roads) { if (q.x1 < i0 - 3 || q.x0 > i0 + TS + 3 || q.z1 < j0 - 3 || q.z0 > j0 + TS + 3) continue; const r = q.r; if (r.length < 2) continue; any = true; P.moveTo(r[0].x / CELL, r[0].z / CELL); for (let k = 1; k < r.length - 1; k++) P.quadraticCurveTo(r[k].x / CELL, r[k].z / CELL, (r[k].x + r[k + 1].x) / CELL / 2, (r[k].z + r[k + 1].z) / CELL / 2); P.lineTo(r[r.length - 1].x / CELL, r[r.length - 1].z / CELL); }
    if (any) { x.strokeStyle = 'rgba(92,62,32,.6)'; x.lineWidth = Math.max(1.5, 3 / R); x.stroke(P); x.strokeStyle = '#ecd9a6'; x.lineWidth = Math.max(.85, 1.4 / R); x.stroke(P); }
    // múry a domy: prekážkové políčka v osadách a pri bránach
    const house = new Path2D();
    for (const s of L.sites || []) { const r = Math.ceil((s.r || 20) / CELL), a = Math.floor(s.x / CELL), b = Math.floor(s.z2 / CELL); if (a + r < i0 || a - r >= i0 + TS || b + r < j0 || b - r >= j0 + TS) continue; for (let j = Math.max(j0, b - r); j < Math.min(j0 + TS, b + r); j++) for (let i = Math.max(i0, a - r); i < Math.min(i0 + TS, a + r); i++) if (i >= 0 && j >= 0 && i < w && j < h && L.flag[j * w + i] === 2) house.rect(i, j, 1.03, 1.03); }
    x.save(); x.translate(.2, .28); x.fillStyle = 'rgba(30,16,4,.35)'; x.fill(house); x.restore(); x.fillStyle = '#a8714a'; x.fill(house);
    const list = this.buckets.get(ty * Math.ceil(w / TS) + tx);
    if (list && fine) props(x, { props: list }, lw(.07), this.regC[0]);
    else if (list) { x.fillStyle = 'rgba(70,52,26,.5)'; for (const p of list) x.fillRect(p.x / CELL - .3, p.z / CELL - .3, .6, .6); }
    return c;
  }
  tile(R, tx, ty, may) {
    const k = R + ':' + tx + ':' + ty; let t = this.tiles.get(k);
    if (t) { this.tiles.delete(k); this.tiles.set(k, t); t.used = this.stamp; return t.c; }
    if (!may()) return null;
    const c = this.paint(R, tx, ty), b = c.width * c.height * 4; this.tiles.set(k, { c, b, used: this.stamp }); this.bytes += b;
    for (const [q, v] of this.tiles) { if (this.bytes <= LIMIT || v.used === this.stamp) break; v.c.width = 0; this.bytes -= v.b; this.tiles.delete(q); }
    return c;
  }
  drop() { for (const v of this.tiles.values()) v.c.width = 0; this.tiles.clear(); this.bytes = 0; this.buckets = null; this._b = null; }
  // cam: {px, pz (políčka), s (bodov obrazovky na políčko), cx, cy}; ms = koľko smie minúť na nové dlaždice
  draw(x, cam, W, H, fog = true, ms = 4) {
    x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = SEA; x.fillRect(0, 0, W, H);
    if (!this.step(ms)) return false;
    const { px, pz, s, cx, cy } = cam, c = s * RT, tr = () => x.setTransform(c, c, -c, c, cx - c * (px - pz), cy - c * (px + pz));
    this.stamp++; tr(); x.imageSmoothingEnabled = true;
    const R = STEPS.find(v => v >= s * .85) || STEPS[STEPS.length - 1];
    {
      // viditeľný výrez v políčkach (obrátené otočenie o 45°)
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [sx, sy] of [[0, 0], [W, 0], [0, H], [W, H]]) { const u = (sx - cx) / c, v = (sy - cy) / c, a = px + (u + v) / 2, b = pz + (v - u) / 2; x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b); }
      const nx = Math.ceil(this.w / TS), ny = Math.ceil(this.h / TS), list = [];
      for (let j = Math.max(0, Math.floor(y0 / TS)); j <= Math.min(ny - 1, Math.floor(y1 / TS)); j++) for (let i = Math.max(0, Math.floor(x0 / TS)); i <= Math.min(nx - 1, Math.floor(x1 / TS)); i++) {
        const u = c * ((i + .5) * TS - px - ((j + .5) * TS - pz)) + cx, v = c * ((i + .5) * TS - px + ((j + .5) * TS - pz)) + cy, r = c * TS * 1.02;
        if (u + r < 0 || u - r > W || v + r < 0 || v - r > H) continue; list.push([i, j, Math.abs(u - cx) + Math.abs(v - cy)]);
      }
      list.sort((a, b) => a[2] - b[2]); const end = performance.now() + ms; let built = 0;
      const got = list.map(([i, j]) => [i, j, this.tile(R, i, j, () => !built || performance.now() < end ? ++built : 0)]);
      tr(); if (got.some(q => !q[2])) x.drawImage(this.base, 0, 0);
      for (const [i, j, t] of got) if (t) x.drawImage(t, i * TS, j * TS, TS + .06, TS + .06);
    }
    if (fog) x.drawImage(this.fogc, 0, 0);
    x.setTransform(1, 0, 0, 1, 0, 0); return true;
  }
}
