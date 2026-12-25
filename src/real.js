// created by Samuel 24.12.2026
// ===== Realistické telá: rozbalenie sietí a textúr, priradenie k postavám =====
import * as T from 'three';
import { MeshoptDecoder as MD } from './meshopt.js';
import { RD } from './real_data.js';
const b64 = (s) => { if (typeof atob === 'function') { const t = atob(s), n = t.length, a = new Uint8Array(n); for (let i = 0; i < n; i++) a[i] = t.charCodeAt(i); return a; } return new Uint8Array(Buffer.from(s, 'base64')); };
const geoC = {}, texC = {}; let wait = [];
// sieť: poloha, normála, farba, uv, vrstva a dve kosti na vrchol
export function realGeo(n) {
  if (geoC[n]) return geoC[n]; const B = b64(RD[n].b), dv = new DataView(B.buffer), hl = dv.getUint32(0, true), m = JSON.parse(new TextDecoder().decode(B.subarray(4, 4 + hl))), V = m.v, D = new Uint8Array(V * 20), I = new Uint8Array(m.i * 4), o = 4 + hl;
  MD.decodeGltfBuffer(D, V, 20, B.subarray(o, o + m.vb), 'ATTRIBUTES'); MD.decodeGltfBuffer(I, m.i, 4, B.subarray(o + m.vb), 'TRIANGLES'); const q = new DataView(D.buffer), P = new Float32Array(V * 3), N = new Float32Array(V * 3), C = new Float32Array(V * 3), U = new Float32Array(V * 2), G = new Float32Array(V), L = new Float32Array(V), J = new Uint8Array(V * 2), W = new Uint8Array(V);
  for (let i = 0; i < V; i++) { const j = i * 20; for (let k = 0; k < 3; k++) { P[i * 3 + k] = m.mn[k] + q.getUint16(j + k * 2, true) / 65535 * (m.mx[k] - m.mn[k]); C[i * 3 + k] = (D[j + 16 + k] / 255) ** 2; } J[i * 2] = D[j + 6]; J[i * 2 + 1] = D[j + 7]; let x = (D[j + 8] - 128) / 127, y = (D[j + 9] - 128) / 127, z = 1 - Math.abs(x) - Math.abs(y); if (z < 0) { const t = (1 - Math.abs(y)) * (x < 0 ? -1 : 1); y = (1 - Math.abs(x)) * (y < 0 ? -1 : 1); x = t; } const l = Math.hypot(x, y, z) || 1; N[i * 3] = x / l; N[i * 3 + 1] = y / l; N[i * 3 + 2] = z / l; W[i] = D[j + 10]; L[i] = D[j + 11]; U[i * 2] = q.getUint16(j + 12, true) / 65535; U[i * 2 + 1] = q.getUint16(j + 14, true) / 65535; G[i] = D[j + 19] / 50; }
  return geoC[n] = { P, N, C, U, G, L, J, W, I: new Uint32Array(I.buffer), n: V, m, j: m.j };
}
const DOM = typeof document !== 'undefined';
function tex(n, k, srgb) { const id = n + k; if (texC[id]) return texC[id]; const t = new T.Texture(); t.flipY = false; if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; if (DOM && RD[n][k]) { const im = new Image(); im.src = 'data:image/webp;base64,' + RD[n][k]; wait.push(im.decode().then(() => { t.image = im; t.needsUpdate = true; }, () => { im.onload = () => { t.image = im; t.needsUpdate = true; }; })); } return texC[id] = t; }
export const realPend = () => wait.length > 0;
export const realReady = () => { const w = wait; wait = []; return Promise.all(w); };
export const has = (n) => !!RD[n];
export function realMat(mat, im) { const u = mat.userData.u; if (mat.userData.real) return; mat.userData.real = 1; const t = geoC[im.n].m.tx ? im.n : null; u.uCM = { value: t ? tex(t, 'c', true) : null }; u.uNM = { value: t ? tex(t, 'n') : null }; u.uTC = { value: new T.Color(im.tc == null ? 0xffffff : im.tc) }; u.uTA = { value: im.tc == null ? 0 : 1 }; u.uTM = { value: new T.Color(im.tm == null ? 0xffffff : im.tm).multiplyScalar(im.br || 1) }; if (geoC[im.n].m.al || im.ds) mat.side = T.DoubleSide; }
