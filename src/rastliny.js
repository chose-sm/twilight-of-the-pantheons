// created by Samuel 27.12.2026
// edited by Samuel 27.12.2026
// ===== Stromy, kaktus a jazierko z hotových modelov s textúrou: rovnaké svetlo, hmla a vietor ako ostatný porast =====
import * as T from 'three';
import { realGeo, realMat, has } from './real.js'; import { entMat } from './mesh.js';
const C = {};
// { geo, mat }: geo má aj vlastný materiál tieňa, aby lístie nevrhalo plné obdĺžniky
export function rast(n) {
  if (C[n]) return C[n]; if (!has(n)) return null; const X = realGeo(n), g = new T.BufferGeometry(), A = (k, a, s) => g.setAttribute(k, new T.BufferAttribute(a, s)); A('position', X.P, 3); A('normal', X.N, 3); A('color', X.C, 3); A('glow', X.G, 1); A('ml', X.L, 1); A('uv', X.U, 2); g.setIndex(new T.BufferAttribute(X.n < 65536 ? new Uint16Array(X.I) : X.I, 1)); g.computeBoundingSphere(); g.name = 'pl3d_' + n;
  const list = !!X.m.al, mat = entMat(0, 0, true, list ? { wind: 1, side: T.DoubleSide } : {}); realMat(mat, { n, tm: n === 'figa' ? 0xf4e8b0 : 0xffffff, br: { palma: 1.25, figa: 1.35, kaktus: 1.15, jazero: 1.15 }[n] }); if (list) { mat.side = T.DoubleSide; g.userData.tien = new T.MeshDepthMaterial({ depthPacking: T.RGBADepthPacking, map: mat.userData.u.uCM.value, alphaTest: .5, side: T.DoubleSide }); }
  return C[n] = { geo: g, mat };
}
// druhy prekážok na ostrove, ktoré majú hotový model: [model, mierka]
export const RAST = { palm: ['palma', .92], figa: ['figa', 1], kaktus: ['kaktus', .95], jazero: ['jazero', 1] };
export const pripravRast = () => ['palma', 'figa', 'kaktus', 'jazero'].map(rast).filter(Boolean);
