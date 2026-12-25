// created by Samuel 24.12.2026
// Vloží model zo Sculty (tools/sculta) do skladača PB. cols = farba podľa mena materiálu, s = mierka (číslo alebo [x,y,z]), glow = žiara (číslo pre kovy alebo {materiál: žiara}), mx = zrkadlovo podľa x
import * as T from 'three'; import { SC } from './sc_data.js';
const Q = { arch: 2500, temple: 2500 }, D = {}, dec = (s, A) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new A(u.buffer); };
const get = (k) => D[k] || (D[k] = SC[k].map(q => ({ m: q.m, p: dec(q.p, Int16Array), n: dec(q.n, Int8Array), i: dec(q.i, Uint16Array) }))), v = new T.Vector3(), C = new T.Color(), METAL = { steel: 1, gold: 1, iron: 1 };
export function sc(b, k, cols, p = [0, 0, 0], s = 1, glow = 0, la, mx) {
  const [sx, sy, sz] = Array.isArray(s) ? s : [s, s, s], X = mx ? -1 : 1, u = Q[k] || 5000;
  for (const q of get(k)) {
    const col = cols[q.m], g = typeof glow === 'object' ? glow[q.m] || 0 : METAL[q.m] ? glow : 0, ly = la == null ? b.lay(col) : la; C.set(col);
    for (let j = 0; j < q.i.length; j++) {
      const a = q.i[mx ? j - j % 3 + 2 - j % 3 : j] * 3; v.set(X * q.p[a] / u * sx + p[0] + b.o[0], q.p[a + 1] / u * sy + p[1] + b.o[1], q.p[a + 2] / u * sz + p[2] + b.o[2]); if (b.m) v.applyMatrix4(b.m); b.p.push(v.x, v.y, v.z);
      v.set(X * q.n[a] / sx, q.n[a + 1] / sy, q.n[a + 2] / sz).normalize(); if (b.m) v.transformDirection(b.m); b.n.push(v.x, v.y, v.z); b.c.push(C.r, C.g, C.b); b.g.push(g); b.l.push(ly);
    }
  }
}
