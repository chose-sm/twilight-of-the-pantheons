// created by Samuel 24.12.2026
// edited by Samuel 25.12.2026
import { dec } from './jazyk.js';
export const TAU = Math.PI * 2;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const hyp = Math.hypot;
export const d2 = (a, b) => hyp(a.x - b.x, a.z - b.z);
export const angTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z); // rotY smerom na b
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export function rng(seed) {
  let a = seed >>> 0;
  const f = () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  f.int = (a, b) => a + Math.floor(f() * (b - a + 1));
  f.pick = (arr) => arr[Math.floor(f() * arr.length)];
  f.range = (a, b) => a + f() * (b - a);
  f.chance = (p) => f() < p;
  f.shuffle = (arr) => { for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; };
  return f;
}
export const R = rng((Date.now() ^ 0x5bd1e995) >>> 0);
export const r2 = (v) => Math.round(v * 100) / 100; // najviac dve desatinné miesta
export const fmt = (n) => n >= 1e12 ? dec((n / 1e12).toFixed(1)) + 'T' : n >= 1e9 ? dec((n / 1e9).toFixed(1)) + 'B' : n >= 1e6 ? dec((n / 1e6).toFixed(1)) + 'M' : n >= 1e4 ? dec((n / 1e3).toFixed(1)) + 'k' : String(Math.round(n));
