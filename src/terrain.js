// created by Samuel 24.12.2026
// edited by Samuel 26.12.2026
// ===== Terén: hladká krajina nad mriežkou, pobrežie, voda =====
import * as T from 'three';
import { CELL } from './level.js';
import { rng, clamp, lerp } from './util.js';
import { LAY } from './tex.js';
import { lookOf } from './looks.js'; import { GX, EFF } from './gx.js';
// jemnosti povrchu, ktoré si platí len vysoká kvalita
const HQ = { get value() { return EFF.soft ? 1 : 0; } };
export const TX = { ta: { value: null }, tn: { value: null }, da: { value: null }, dn: { value: null }, wt: { value: null }, time: { value: 0 } };
const ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const h2 = (x, y) => { let n = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; };
export const vnoise = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); const a = h2(i, j), b = h2(i + 1, j), c = h2(i, j + 1), d = h2(i + 1, j + 1); return a + (b - a) * f + (c - a) * g + (a - b - c + d) * f * g; };
export const fbm = (x, y, o = 3) => { let a = .5, s = 0, n = 0; for (let k = 0; k < o; k++) { s += a * vnoise(x, y); n += a; x = x * 2.03 + 17.3; y = y * 2.03 + 9.1; a *= .5; } return s / n; };
const ridge = (x, y, o = 3) => { let a = .5, s = 0, n = 0; for (let k = 0; k < o; k++) { const v = 1 - Math.abs(vnoise(x, y) * 2 - 1); s += a * v * v; n += a; x = x * 2.1 + 5.3; y = y * 2.1 + 3.7; a *= .5; } return s / n; };
const OF = [.25, 1, 1.75];
export function buildField(L) {
  const lk = lookOf(L), w = L.w, h = L.h, N = w * 3, M = h * 3, n = N * M, X = new Float32Array(N), Z = new Float32Array(M), sd = (L.seed % 977) * 3.1;
  for (let i = 0; i < N; i++) X[i] = (i / 3 | 0) * CELL + OF[i % 3]; for (let j = 0; j < M; j++) Z[j] = (j / 3 | 0) * CELL + OF[j % 3];
  // hrubé polia: vyhladená výška okolia a smer od cesty
  const nc = w * h; let B = new Float32Array(nc), W = new Float32Array(nc), mn = 1e9; for (let k = 0; k < nc; k++) if (L.flag[k]) { B[k] = L.ht[k]; W[k] = 1; if (L.ht[k] < mn) mn = L.ht[k]; }
  const blur = (A, r) => { const t = new Float32Array(nc), o = new Float32Array(nc), q = 2 * r + 1; for (let j = 0; j < h; j++) { let s = 0; for (let i = -r; i < w; i++) { if (i + r < w) s += A[j * w + i + r]; if (i - r - 1 >= 0) s -= A[j * w + i - r - 1]; if (i >= 0) t[j * w + i] = s / q; } } for (let i = 0; i < w; i++) { let s = 0; for (let j = -r; j < h; j++) { if (j + r < h) s += t[(j + r) * w + i]; if (j - r - 1 >= 0) s -= t[(j - r - 1) * w + i]; if (j >= 0) o[j * w + i] = s / q; } } return o; };
  let bw = B, ww = W; const bs = []; for (const r of [2, 5, 11, 24]) { bw = blur(bw, r); ww = blur(ww, r); bs.push([bw, ww]); } const base = new Float32Array(nc); for (let k = 0; k < nc; k++) { let v = 0, a = 0; for (let q = 0; q < 4; q++) { const g = bs[q][1][k], c = 1 / (1 + q * q * 6); if (g > 1e-5) { v += bs[q][0][k] / g * c * Math.min(1, g * 20); a += c * Math.min(1, g * 20); } } base[k] = a > 1e-6 ? v / a : 2; } const wm = blur(blur(W, 3), 3);
  const cs = (A, x, z) => { let a = x / CELL - .5, b = z / CELL - .5; a = clamp(a, 0, w - 1.001); b = clamp(b, 0, h - 1.001); const i = a | 0, j = b | 0, f = a - i, g = b - j, k = j * w + i; return lerp(lerp(A[k], A[k + 1], f), lerp(A[k + w], A[k + w + 1], f), g); };
  const wl = lk.mode === 'beach' ? mn - .85 : -999;
  // najbližší schodný bod
  const nr = new Int32Array(n).fill(-1); for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) if (L.flag[(j / 3 | 0) * w + (i / 3 | 0)]) nr[j * N + i] = j * N + i;
  const D2 = (i, j, s) => { const a = X[i] - X[s % N], b = Z[j] - Z[s / N | 0]; return a * a + b * b; }; const tr = (i, j, k, a, b) => { const x = i + a, y = j + b; if (x < 0 || y < 0 || x >= N || y >= M) return; const s = nr[y * N + x]; if (s < 0) return; if (nr[k] < 0 || D2(i, j, s) < D2(i, j, nr[k])) nr[k] = s; };
  for (let j = 0; j < M; j++) { for (let i = 0; i < N; i++) { const k = j * N + i; if (nr[k] === k) continue; tr(i, j, k, -1, 0); tr(i, j, k, 0, -1); tr(i, j, k, -1, -1); tr(i, j, k, 1, -1); } for (let i = N - 1; i >= 0; i--) if (nr[j * N + i] !== j * N + i) tr(i, j, j * N + i, 1, 0); }
  for (let j = M - 1; j >= 0; j--) { for (let i = N - 1; i >= 0; i--) { const k = j * N + i; if (nr[k] === k) continue; tr(i, j, k, 1, 0); tr(i, j, k, 0, 1); tr(i, j, k, 1, 1); tr(i, j, k, -1, 1); } for (let i = 0; i < N; i++) if (nr[j * N + i] !== j * N + i) tr(i, j, j * N + i, -1, 0); }
  const H = new Float32Array(n), D = new Float32Array(n), BK = new Float32Array(n), AT = new Uint8Array(n * 4);
  for (let j = 0; j < M; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i, x = X[i], z = Z[j], c = (j / 3 | 0) * w + (i / 3 | 0), n1 = fbm(x * .06 + sd, z * .06, 3), n2 = fbm(x * .22 + sd, z * .22 + 40, 2); let bwt, pw = 0;
    if (L.flag[c]) {
      H[k] = L.hAtI(c, x, z); D[k] = 0; const kd = L.kind[c], r = L.room[c] >= 0 ? L.rooms[L.room[c]] : null; bwt = lk.grass > .5 ? ss(.44, .66, n1 * .55 + n2 * .5) - (r ? 0 : .35) : ss(.54, .74, n1 * .5 + n2 * .55); if (kd === 3) pw = 1; else if (kd === 1) pw = r ? 1 : .55; if (r) { const q = Math.hypot(x - r.x, z - r.z), R0 = r.role === 'normal' ? 4 : 9; pw = Math.max(pw, ss(R0 + 2.5, R0 - 2, q + (n2 - .5) * 9) * (r.role === 'normal' && !r.dais ? .5 : 1)); } else pw = Math.max(pw, ss(.55, .75, n2) * .6);
    } else {
      const s = nr[k], sc = (Math.floor(s / N) / 3 | 0) * w + ((s % N) / 3 | 0), d = Math.max(0, Math.sqrt(D2(i, j, s)) - .4); D[k] = d + .01; const e0 = L.hAtI(sc, X[s % N], Z[s / N | 0]), e = lerp(e0, cs(base, x, z), ss(2, 9, d)); let gx = cs(wm, x + 3, z) - cs(wm, x - 3, z), gz = cs(wm, x, z + 3) - cs(wm, x, z - 3); const gl = Math.hypot(gx, gz) || 1, bk = ss(.05, .75, (gx + gz) / gl * .7071); BK[k] = bk; const mg = .15 + n2 * 1.9, t = Math.max(0, d - mg), mask = ss(.5, .62, fbm(x * .035 + sd + 60, z * .035 + 7, 2)); let y;
      const rg = ridge(x * .11 + sd, z * .11, 4), rise = bk * mask * (3 + n1 * 7) * (.35 + rg) * ss(.2, 4.5, t) * (1 - ss(10, 17, t));
      if (lk.mode === 'beach') { const dh = Math.max(.3, e - wl), Tt = 1 + n1 * n1 * 8 + dh * .7, u = Math.min(1, t / Tt); y = t < Tt ? e - dh * (u * .7 + u * u * .3) + (n2 - .5) * .5 * u * (1 - u) * 2 : wl - Math.min(7, (t - Tt) * .15 + Math.pow((t - Tt) * .09, 2)) + (n2 - .5) * .7 * ss(0, 5, t - Tt); y += rise * 1.1; }
      else if (lk.mode === 'land') { y = e - (.7 + n1 * 1.7) * ss(0, 1.9, t) + (n1 - .5) * 4 * ss(2, 12, t) + (n2 - .5) * .9 * ss(1, 4, t) - (1 - bk) * 1.8 * ss(2, 12, t) + rise * 1.25; }
      else { const st = t + (rg - .5) * 1.8 * ss(.3, 2, t), tr2 = Math.floor(st / 1.7) + ss(.45, 1, (st / 1.7) % 1); y = e - Math.max(0, tr2) * 3.1 - t * .5 + (n2 - .5) * 1.4 * ss(.5, 2, t); y += rise * 1.4 * (1 - ss(5, 9, t)); y = Math.max(y, -24); }
      H[k] = y; bwt = lk.grass > .5 ? ss(.3, .55, n1 * .5 + n2 * .35 + ss(0, 3, t) * .28) : ss(.5, .72, n1 * .45 + n2 * .5 + ss(0, 3, t) * .1); pw = ss(1.4, .1, d) * ss(.4, .6, n2) * .5;
    }
    AT[k * 4] = clamp(bwt, 0, 1) * lk.bAmt * 255; AT[k * 4 + 1] = clamp(pw, 0, 1) * 255; AT[k * 4 + 2] = 255; AT[k * 4 + 3] = Math.min(255, D[k] * 16);
  }
  // tienenie priehlbín
  const box = (r) => { const t = new Float32Array(n), o = new Float32Array(n), q = 2 * r + 1; for (let j = 0; j < M; j++) { let s = 0; for (let i = -r; i <= r; i++) s += H[j * N + clamp(i, 0, N - 1)]; for (let i = 0; i < N; i++) { t[j * N + i] = s / q; s += H[j * N + Math.min(N - 1, i + r + 1)] - H[j * N + Math.max(0, i - r)]; } } for (let i = 0; i < N; i++) { let s = 0; for (let j = -r; j <= r; j++) s += t[clamp(j, 0, M - 1) * N + i]; for (let j = 0; j < M; j++) { o[j * N + i] = s / q; s += t[Math.min(M - 1, j + r + 1) * N + i] - t[Math.max(0, j - r) * N + i]; } } return o; };
  const b1 = box(2), b2 = box(6); for (let k = 0; k < n; k++) AT[k * 4 + 2] = 255 * clamp(1 - Math.max(0, b1[k] - H[k]) * .75 - Math.max(0, b2[k] - H[k]) * .26, .25, 1);
  const dark = (px, pz, r, a) => { const i0 = Math.max(0, Math.floor((px - r) * 1.5)), i1 = Math.min(N - 1, Math.ceil((px + r) * 1.5)), j0 = Math.max(0, Math.floor((pz - r) * 1.5)), j1 = Math.min(M - 1, Math.ceil((pz + r) * 1.5)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const q = Math.hypot(X[i] - px, Z[j] - pz); if (q < r) { const k = (j * N + i) * 4 + 2; AT[k] *= 1 - a * (1 - ss(r * .35, r, q)); } } };
  // rovnomerná výšková mapa pre vodu a rozmiestňovanie
  const hw = w * CELL, hh = h * CELL, hf = new Float32Array(hw * hh), df = new Float32Array(hw * hh); const ix = (x) => { const c = Math.floor(x / CELL), r = x - c * CELL; let i = c * 3, f; if (r < .25) { i -= 1; f = (r + .25) / .5; } else if (r < 1) f = (r - .25) / .75; else if (r < 1.75) { i += 1; f = (r - 1) / .75; } else { i += 2; f = (r - 1.75) / .5; } return i < 0 ? [0, 0] : i > N - 2 ? [N - 2, 1] : [i, f]; }, iz = (z) => { const q = ix(z); return q[0] > M - 2 ? [M - 2, 1] : q; };
  const samp = (A, x, z) => { const [i, f] = ix(x), [j, g] = iz(z), k = j * N + i; return lerp(lerp(A[k], A[k + 1], f), lerp(A[k + N], A[k + N + 1], f), g); };
  for (let j = 0; j < hh; j++) for (let i = 0; i < hw; i++) { hf[j * hw + i] = samp(H, i + .5, j + .5); df[j * hw + i] = samp(D, i + .5, j + .5); }
  return { L, lk, N, M, X, Z, H, D, BK, AT, wl, hw, hh, hf, dark, h: (x, z) => samp(H, x, z), d: (x, z) => samp(D, x, z), bk: (x, z) => samp(BK, x, z), at: (x, z, c) => { const [i] = ix(x), [j] = iz(z); return AT[(j * N + i) * 4 + c] / 255; }, sl: (x, z) => { const a = samp(H, x + .6, z) - samp(H, x - .6, z), b = samp(H, x, z + .6) - samp(H, x, z - .6); return Math.hypot(a, b) / 1.2; } };
}
const lin = (c) => new T.Color(c);
export function terrainMesh(F, mat) {
  const { N, M, X, Z, H, AT, wl } = F, grp = new T.Group(), Q = 72, low = F.lk.mode === 'beach' ? wl - 6.2 : -1e9;
  for (let cj = 0; cj < M - 1; cj += Q) for (let ci = 0; ci < N - 1; ci += Q) {
    const a = Math.min(Q, N - 1 - ci) + 1, b = Math.min(Q, M - 1 - cj) + 1, p = new Float32Array(a * b * 3), nn = new Float32Array(a * b * 3), at = new Uint8Array(a * b * 4), id = [];
    for (let j = 0; j < b; j++) for (let i = 0; i < a; i++) { const I = ci + i, J = cj + j, k = J * N + I, o = j * a + i; p[o * 3] = X[I]; p[o * 3 + 1] = H[k]; p[o * 3 + 2] = Z[J]; const i0 = Math.max(0, I - 1), i1 = Math.min(N - 1, I + 1), j0 = Math.max(0, J - 1), j1 = Math.min(M - 1, J + 1), gx = (H[J * N + i1] - H[J * N + i0]) / (X[i1] - X[i0]), gz = (H[j1 * N + I] - H[j0 * N + I]) / (Z[j1] - Z[j0]), l = 1 / Math.hypot(gx, 1, gz); nn[o * 3] = -gx * l; nn[o * 3 + 1] = l; nn[o * 3 + 2] = -gz * l; for (let q = 0; q < 4; q++) at[o * 4 + q] = AT[k * 4 + q]; }
    for (let j = 0; j < b - 1; j++) for (let i = 0; i < a - 1; i++) { const o = j * a + i, k = (cj + j) * N + ci + i; if (H[k] < low && H[k + N + 1] < low && H[k + 1] < low && H[k + N] < low) continue; if (Math.abs(H[k] - H[k + N + 1]) < Math.abs(H[k + 1] - H[k + N])) id.push(o, o + a, o + a + 1, o, o + a + 1, o + 1); else id.push(o, o + a, o + 1, o + 1, o + a, o + a + 1); }
    if (!id.length) continue; const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(p, 3)); g.setAttribute('normal', new T.BufferAttribute(nn, 3)); g.setAttribute('at', new T.BufferAttribute(at, 4, true)); g.setIndex(id); g.computeBoundingSphere(); const m = new T.Mesh(g, mat); m.receiveShadow = true; m.castShadow = true; grp.add(m);
  }
  return grp;
}
export const FADE = `if(vW.y>uP.y+1.){vec3 d=uP+vec3(0.,1.,0.)-uCam; float L=length(d); d/=L; vec3 q=vW-uCam; float t=dot(q,d); if(t<L-1.2){float r=length(q-d*t); if(r<2.9){float b=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); if(b>smoothstep(1.5,2.9,r)*.9+.08)discard;}}}`;
// sieť svetla z vody: menšie z dvoch bežiacich vlnení, farby trochu rozídené; u v metroch
const CAUS = `float ca1(vec2 u,float o,vec2 dx,vec2 dy){float a=textureGrad(wt,u*.19+vec2(tt*.021,-tt*.015)+o,dx*.19,dy*.19).b,b=textureGrad(wt,u.yx*.153-vec2(tt*.017,tt*.022)-o*.8,dx.yx*.153,dy.yx*.153).b; return min(a,b);}
vec3 caus(vec2 u,vec2 dx,vec2 dy){u+=sin(u.yx*1.1+tt*vec2(.7,.6))*.12; vec3 c=vec3(ca1(u,0.,dx,dy),ca1(u,.0022,dx,dy),ca1(u,.0044,dx,dy)); return c*c*2.6+c*.3;}`;
// ostrov: päť oblastí v jednom materiáli; vR = váhy oblastí 0-3 (štvrtá je zvyšok), textúry dvoch najsilnejších sa prelínajú v škvrnách, farby plynule
function oblasti(s, U, regs) {
  U.LA = { value: regs.map(l => LAY[l.a]) }; U.LB = { value: regs.map(l => LAY[l.b]) }; U.LP = { value: regs.map(l => LAY[l.p]) }; for (const [n, k] of [['TA', 'ta'], ['TB', 'tb'], ['TP', 'tp'], ['TR', 'tr']]) U[n] = { value: regs.map(l => lin(l[k])) }; Object.assign(s.uniforms, U);
  s.vertexShader = 'attribute vec4 rw; varying vec4 vR;\n' + s.vertexShader.replace('vA=at;', 'vA=at; vR=rw;');
  const R = (a, b) => { if (s.fragmentShader.split(a).length !== 2) console.error('TERÉN: chýba ' + a); s.fragmentShader = s.fragmentShader.replace(a, () => b); };
  R('uniform float La,Lb,Lp,wl,tt,mgr,rH,rK,pol,hq; uniform vec3 Ta,Tb,Tp,Tr,uP,uCam,sunD,sunC;', 'uniform float wl,tt,mgr,rH,rK,pol,hq; uniform vec3 uP,uCam,sunD,sunC; uniform float LA[5],LB[5],LP[5]; uniform vec3 TA[5],TB[5],TP[5],TR[5]; varying vec4 vR; float La,Lb,Lp,La2,Lb2,Lp2,rk; vec3 Ta,Tb,Tp,Tr;');
  R('// veľké plochy:', `{float W[5]; W[0]=vR.x; W[1]=vR.y; W[2]=vR.z; W[3]=vR.w; W[4]=max(0.,1.-dot(vR,vec4(1.))); int i=0; for(int q=1;q<5;q++)if(W[q]>W[i])i=q; int j=i==0?1:0; for(int q=0;q<5;q++)if(q!=i&&W[q]>W[j])j=q; int a=min(i,j),b=max(i,j); float t=W[b]/max(W[a]+W[b],1e-4); float nz=texture(wt,vW.xz*.021).a-.5+(texture(wt,vW.zx*.083).a-.5)*.45; rk=smoothstep(.36,.64,t+nz*.9*smoothstep(0.,.18,t)*smoothstep(1.,.82,t));
 La=rk>.999?LA[b]:LA[a]; La2=rk<.001?La:LA[b]; Lb=rk>.999?LB[b]:LB[a]; Lb2=rk<.001?Lb:LB[b]; Lp=rk>.999?LP[b]:LP[a]; Lp2=rk<.001?Lp:LP[b];
 Ta=mix(TA[a],TA[b],t); Tb=mix(TB[a],TB[b],t); Tp=mix(TP[a],TP[b],t); Tr=mix(TR[a],TR[b],t);}
 // veľké plochy:`);
  R('if(wb>.035)smp(Lb,uv*1.13+.37,dx*1.13,dy*1.13,cB,nB); if(wp>.06)smp(Lp,uv*.82+.11,dx*.82,dy*.82,cP,nP);', `if(wb>.035)smp(Lb,uv*1.13+.37,dx*1.13,dy*1.13,cB,nB); if(wp>.06)smp(Lp,uv*.82+.11,dx*.82,dy*.82,cP,nP);
 {vec4 e,f; if(La2!=La&&wb<.96){smp(La2,uv,dx,dy,e,f); cA=mix(cA,e,rk); nA=mix(nA,f,rk);} if(Lb2!=Lb&&wb>.035){smp(Lb2,uv*1.13+.37,dx*1.13,dy*1.13,e,f); cB=mix(cB,e,rk); nB=mix(nB,f,rk);} if(Lp2!=Lp&&wp>.06){smp(Lp2,uv*.82+.11,dx*.82,dy*.82,e,f); cP=mix(cP,e,rk); nP=mix(nP,f,rk);}}`);
}
export function terrainMat(F, uP, uCam, regs) {
  const lk = F.lk, m = new T.MeshStandardMaterial({ roughness: 1, metalness: 0, shadowSide: T.FrontSide }), U = { ta: TX.ta, tn: TX.tn, wt: TX.wt, tt: TX.time, uP, uCam, La: { value: LAY[lk.a] }, Lb: { value: LAY[lk.b] }, Lp: { value: LAY[lk.p] }, Ta: { value: lin(lk.ta) }, Tb: { value: lin(lk.tb) }, Tp: { value: lin(lk.tp) }, Tr: { value: lin(lk.tr) }, wl: { value: F.wl }, mgr: { value: lk.grass ? 1 : 0 }, rf: GX.rf, rs: GX.rs, rH: GX.rH, rK: GX.rK, sunD: GX.sunD, sunC: GX.sunC, hq: HQ, pol: { value: lk.mode === 'beach' ? 0 : lk.refl || 0 } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U); s.vertexShader = 'attribute vec4 at; varying vec4 vA; varying vec3 vW,vN2;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vA=at; vW=position; vN2=normal;');
    s.fragmentShader = `precision highp sampler2DArray; uniform sampler2DArray ta,tn; uniform sampler2D wt,rf; uniform vec2 rs; uniform float La,Lb,Lp,wl,tt,mgr,rH,rK,pol,hq; uniform vec3 Ta,Tb,Tp,Tr,uP,uCam,sunD,sunC; varying vec4 vA; varying vec3 vW,vN2;
float aoG=1.;
void smp(float l,vec2 u,vec2 dx,vec2 dy,out vec4 c,out vec4 n){c=textureGrad(ta,vec3(u,l),dx,dy); n=textureGrad(tn,vec3(u,l),dx,dy); n.xy=n.xy*2.-1.;}
${CAUS}
` + s.fragmentShader.replace('#include <color_fragment>', `
 ${FADE}
 vec3 N=normalize(vN2); float slope=1.-N.y; vec2 px=dFdx(vW.xz), py=dFdy(vW.xz), uv=vW.xz*.185, dx=px*.185, dy=py*.185; float cd=length(uCam-vW);
 // veľké plochy: vlnenie povrchu a odtieň v mierke 6 až 20 m
 vec4 m1=texture(wt,vW.xz*.0123), m2=texture(wt,vW.zx*.031+.37); float mc=m1.a*.6+.2; if(hq>.5)mc=textureGrad(ta,vec3(vW.zx*.021+.3,5.),px.yx*.021,py.yx*.021).a; float mv=.6+(m1.a-.5)*1.5+(m2.a-.5)*.8+(mc-.5)*.45;
 float wb=clamp(vA.x+(m2.a-.5)*.7*vA.x*(1.-vA.x)*4.,0.,1.), wp=vA.y;
 vec4 cA=vec4(.4),nA=vec4(0.,0.,.8,1.),cB=cA,nB=nA,cP=cA,nP=nA,cR=vec4(.5),nR=vec4(0.,0.,.9,1.);
 if(wb<.96){smp(La,uv,dx,dy,cA,nA); if(hq>.5&&La<3.5){vec4 c2,n2; vec2 u2=vec2(uv.y,-uv.x)*.61+.23; smp(La,u2,vec2(dx.y,-dx.x)*.61,vec2(dy.y,-dy.x)*.61,c2,n2); float k=smoothstep(.36,.64,m2.a*.5+mc*.5); n2.xy=vec2(-n2.y,n2.x); cA=mix(cA,c2,k); nA=mix(nA,n2,k);}}
 if(wb>.035)smp(Lb,uv*1.13+.37,dx*1.13,dy*1.13,cB,nB); if(wp>.06)smp(Lp,uv*.82+.11,dx*.82,dy*.82,cP,nP);
 cA.rgb*=Ta*2.; cB.rgb*=Tb*2.; cP.rgb*=Tp*2.;
 float hA=cA.a*.7+(1.-wb), hB=cB.a*.7+wb; float mA=max(hA,hB)-.22; float a1=max(hA-mA,0.),b1=max(hB-mA,0.); float kb=b1/(a1+b1); vec4 C=mix(cA,cB,kb), NN=mix(nA,nB,kb);
 float hC=C.a*.75+(1.-wp), hP=cP.a*.75+wp; mA=max(hC,hP)-.12; a1=max(hC-mA,0.); b1=max(hP-mA,0.); float kp=wp>.06?b1/(a1+b1):0.; C=mix(C,cP,kp); NN=mix(NN,nP,kp);
 float sl=max(kp*step(3.5,Lp),(1.-kp)*(1.-kb)*step(3.5,La)*step(La,4.5)), dom=abs(kp*2.-1.)*max(kp,abs(kb*2.-1.));
 // zrnitosť zblízka a drobný tieň medzi kameňmi podľa slnka
 float Ld=kp>.5?Lp:kb>.5?Lb:La; vec3 du=kp>.5?vec3(.82,.11,0.):kb>.5?vec3(1.13,.37,0.):vec3(1.,0.,0.); float near=hq*smoothstep(36.,17.,cd)*dom; vec3 L3=sunD; float ms=0.;
 if(near>.02){vec2 ud=uv*2.9+.41; vec2 q=textureGrad(tn,vec3(ud,Ld<3.5||Ld>4.5&&Ld<6.5?Ld:1.),dx*2.9,dy*2.9).xy*2.-1.; NN.xy+=q*near*mix(.38,.22,sl);}
 if(hq>.5){vec2 ud=uv*du.x+du.y+L3.xz/max(L3.y,.25)*.0085*du.x; float h=textureGrad(ta,vec3(ud,Ld),dx*du.x,dy*du.x).a; ms=clamp((h-C.a-.06)*2.4,0.,1.)*dom*mix(.3,.36,sl);}
 vec2 mn=-((m1.xy-.5)*.55+(m2.xy-.5)*.42)*(1.-sl*.75);
 float bk=mix(kp<.5&&kb<.5&&La<.5?.72:1.05,1.25,sl);
 vec3 wn=normalize(vec3(N.x+NN.x*bk-mn.x,N.y,N.z+NN.y*bk-mn.y)); float rg=NN.z, oc=NN.w;
 float wr=smoothstep(.2,.36,slope+(mv-.5)*.22+(1.-C.a)*.06);
 vec2 ux=vW.zy*.15, uz=vW.xy*.15; vec2 uxa=dFdx(ux),uxb=dFdy(ux),uza=dFdx(uz),uzb=dFdy(uz);
 if(wr>.004){vec3 aw=abs(N); aw=pow(aw,vec3(3.)); aw/=aw.x+aw.y+aw.z; vec4 c1,n1,c2,n2,c3,n3; smp(1.,ux,uxa,uxb,c1,n1); smp(1.,uz,uza,uzb,c2,n2); if(aw.y>.03)smp(1.,uv*.8,dx*.8,dy*.8,c3,n3); else {c3=vec4(.5);n3=vec4(0.,0.,.8,1.);} cR=c1*aw.x+c2*aw.z+c3*aw.y;
  bool ax=aw.x>aw.z&&aw.x>aw.y, ay=aw.y>=aw.x&&aw.y>=aw.z; vec2 q=(ay?uv:ax?ux:uz)*2.7, qa=(ay?dx:ax?uxa:uza)*2.7, qb=(ay?dy:ax?uxb:uzb)*2.7; vec4 f1=vec4(.5),f2=vec4(0.); if(hq>.5)smp(1.,q,qa,qb,f1,f2); float am=max(aw.x,max(aw.y,aw.z)),fk=smoothstep(.4,.62,am); cR.rgb*=mix(1.,.5+1.05*f1.a,fk); cR.a=mix(cR.a,f1.a,fk*.4); f2.xy*=fk*.8;
  vec3 rn=N+vec3(0.,n1.y,n1.x)*aw.x*1.6+vec3(n2.x,n2.y,0.)*aw.z*1.6+vec3(n3.x,0.,n3.y)*aw.y*1.6+(ay?vec3(f2.x,0.,f2.y):ax?vec3(0.,f2.y,f2.x):vec3(f2.x,f2.y,0.)); nR.z=n1.z*aw.x+n2.z*aw.z+n3.z*aw.y; nR.w=n1.w*aw.x+n2.w*aw.z+n3.w*aw.y; vec3 rc=cR.rgb*Tr*2.;
  float st=textureLod(wt,vec2(vW.y*.11+(m2.a-.5)*.25,(vW.x+vW.z)*.006),1.).a; rc*=(.62+.76*st)*mix(vec3(1.),mix(vec3(1.1,1.,.88),vec3(.9,.97,1.08),smoothstep(.4,.6,st)),.6*(1.-aw.y)); C.rgb=mix(C.rgb,rc,wr); C.a=mix(C.a,cR.a,wr); wn=normalize(mix(wn,normalize(rn),wr)); rg=mix(rg,nR.z,wr); oc=mix(oc,nR.w*mix(1.,.55+.45*smoothstep(.2,.5,cR.a),.7),wr); ms*=1.-wr; sl*=1.-wr;}
 C.rgb*=(.74+.52*mv)*mix(vec3(.955,.99,1.05),vec3(1.05,1.005,.94),smoothstep(.36,.64,m2.a*.6+m1.a*.4)); float ro=clamp(rg,.35,1.);
 // leštené kamene: vyšlapané miesta a škáry sú matné
 float shi=pol*sl*smoothstep(.34,.56,C.a)*mix(Ld>6.5?.8:.4,1.,smoothstep(.66,.42,m2.a*.55+mc*.45))*smoothstep(.93,.985,N.y); ro=mix(ro,.34,shi*.8);
 float wtN=(m2.a-.5)*.5+(mv-.6)*.3, sw=sin(tt*.55+m2.a*9.)*.06, wet=1.-smoothstep(wl+.06+sw,wl+.5+wtN+sw*.5,vW.y); if(wet>0.){C.rgb*=mix(vec3(1.),vec3(.44,.43,.42),wet); ro=mix(ro,.36,wet*.9); wn=normalize(mix(wn,N,wet*.2)); ms*=1.-wet;}
 float sub=wl-vW.y; vec3 cau=vec3(0.); if(sub>0.){cau=caus(vW.xz+L3.xz*sub*.4,px,py)*smoothstep(0.,.35,sub)*exp(-sub*.42)*1.25; ro=mix(ro,.8,smoothstep(0.,.25,sub));}
 else if(sub>-1.6&&wl>-900.){vec3 aw=abs(N); vec2 q=vW.xz+vec2(vW.y*.9,-vW.y*.7); cau=caus(q*.8,px*.8,py*.8)*exp(sub*2.1)*(.14+.5*smoothstep(.1,.5,slope));}
 aoG=vA.z*mix(1.,oc,.85); C.rgb*=mix(.62,1.,vA.z); diffuseColor.rgb=C.rgb;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=ro;').replace('#include <normal_fragment_maps>', 'normal=normalize((viewMatrix*vec4(wn,0.)).xyz);').replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=aoG; reflectedLight.indirectSpecular*=aoG*aoG; reflectedLight.directDiffuse*=mix(1.,aoG,.45)*(1.-ms); reflectedLight.directSpecular*=(1.-ms)*(1.-wet*.72);')
      // svetlo z vody pod hladinou drží tieň slnka, na brehu je to len slabý odraz
      .replace('#include <lights_fragment_begin>', `#include <lights_fragment_begin>
 #if NUM_DIR_LIGHTS>0
 if(cau.g>.001)reflectedLight.directDiffuse+=(sub>0.?directLight.color:mix(directLight.color,sunC,.35))*cau*diffuseColor.rgb*.3183;
 #endif`)
      .replace('#include <opaque_fragment>', `{float up=vW.y-rH, on=pow(rK,.6)*(pol>0.?shi/pol*smoothstep(.13,.04,abs(up)):wl>-900.&&up>-.03?wet*.5:0.); if(on>.01){vec2 q=gl_FragCoord.xy/rs; q.x=1.-q.x; q.y-=2.*max(0.,up)/cd; q+=vec2(-1.,1.)*(wn.xz-N.xz)*.018; vec4 z=textureLod(rf,q,0.)*.3; for(int i=0;i<4;i++){float a=float(i)*1.571+.6; z+=textureLod(rf,q+vec2(cos(a),sin(a)*1.6)*.0028,0.)*.175;} float nv=max(dot(normalize(wn),normalize(uCam-vW)),0.),k=on*(.62+.38*pow(1.-nv,2.))*oc; outgoingLight=outgoingLight*(1.-min(1.,z.a*1.6)*k)+z.rgb*k;}}
#include <opaque_fragment>`);
    if (regs) oblasti(s, U, regs);
  }; m.customProgramCacheKey = () => regs ? 'terr5' : 'terr'; m.userData.U = U; return m;
}
export function waterMat(F, t) {
  const lk = F.lk; return new T.ShaderMaterial({ transparent: true, depthWrite: false, lights: true, uniforms: { ...T.UniformsUtils.clone(T.UniformsLib.lights), hm: { value: t }, sz: { value: new T.Vector2(F.hw, F.hh) }, org: { value: new T.Vector2() }, wt: TX.wt, tt: TX.time, rf: GX.rf, rs: GX.rs, rK: GX.rK, hq: HQ, wl: { value: F.wl }, dc: { value: lin(lk.deep) }, sc: { value: lin(lk.shal) }, dc2: { value: lin(lk.deep) }, sc2: { value: lin(lk.shal) }, sky: { value: lin(lk.sky[0]) }, sk2: { value: lin(lk.sky[1]) }, sd: { value: new T.Vector3(...lk.sunDir).normalize() }, sn: { value: lin(lk.sun).multiplyScalar(lk.si) }, en: { value: lk.env }, fc: { value: lin(lk.fog) }, fr: { value: new T.Vector2(30, lk.far) } },
    vertexShader: `varying vec3 w;
#include <common>
#include <shadowmap_pars_vertex>
void main(){vec4 worldPosition=modelMatrix*vec4(position,1.); w=worldPosition.xyz; vec3 transformedNormal=(viewMatrix*vec4(0.,1.,0.,0.)).xyz; gl_Position=projectionMatrix*viewMatrix*worldPosition;
#include <shadowmap_vertex>
}`,
    fragmentShader: `varying vec3 w; uniform sampler2D hm,wt,rf; uniform vec2 sz,fr,rs,org; uniform float tt,wl,rK,en,hq; uniform vec3 dc,sc,dc2,sc2,sky,sk2,sd,sn,fc;
#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
// tieň na hladine: hladký filter 3 x 3 bodov mapy (váhy podľa polohy v bode, preto bez schodíkov), okraj zvlnia vlnky
float shw(vec2 g){
#if defined(USE_SHADOWMAP) && NUM_DIR_LIGHT_SHADOWS>0
 vec3 c=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w; c.z-=.0008; if(c.x<0.||c.y<0.||c.x>1.||c.y>1.||c.z>1.)return 1.; vec2 p=(c.xy*directionalLightShadows[0].shadowMapSize)+g*2.5,b=floor(p),f=p-b-.5; vec3 X=vec3(.5*(.5-f.x)*(.5-f.x),.75-f.x*f.x,.5*(.5+f.x)*(.5+f.x)),Y=vec3(.5*(.5-f.y)*(.5-f.y),.75-f.y*f.y,.5*(.5+f.y)*(.5+f.y)); float s=0.; for(int y=0;y<3;y++)for(int x=0;x<3;x++)s+=X[x]*Y[y]*step(c.z,unpackRGBAToDepth(texelFetch(directionalShadowMap[0],ivec2(b)+ivec2(x-1,y-1),0))); return s;
#else
 return 1.;
#endif
}
void main(){vec2 p=w.xz; vec2 q=(p-org)/sz; vec2 hg=q.x<0.||q.y<0.||q.x>1.||q.y>1.?vec2(wl-8.,0.):texture2D(hm,q).rg; float hh=hg.x; vec4 a=texture2D(wt,p*.055+vec2(tt*.011,tt*.007)), b=texture2D(wt,p*.13-vec2(tt*.014,-tt*.01)), c=texture2D(wt,p*.021+vec2(-tt*.004,tt*.003)), e=texture2D(wt,p*.31+vec2(tt*.02,-tt*.024));
 float swash=sin(tt*.55+c.a*9.+p.x*.05)*.07; float d=wl+swash-hh; vec2 g=(a.xy+b.xy+c.xy*1.3+e.xy*.6)-1.95; vec3 n=normalize(vec3(g.x*.55,1.,g.y*.55)); vec3 v=normalize(cameraPosition-w); float dd=max(d,0.),sh=shw(g);
 float nv=max(dot(n,v),0.),fre=.03+.97*pow(1.-nv,5.); vec3 body=mix(mix(sc,sc2,hg.y),mix(dc,dc2,hg.y),1.-exp(-dd*.62)); float al=1.-exp(-dd*1.05); al=clamp(al*.96+.05,0.,.97);
 vec3 r=reflect(-v,n); vec3 sk=mix(sk2,sky,smoothstep(0.,.7,r.y)); float ndl=max(dot(n,sd),0.);
 vec3 col=body*(.5+.4*ndl*(.25+.75*sh)); float fa=fre*.75; col=mix(col,sk,fa); al=max(al,fa);
 // odraz tiel: strmý pohľad by ho skoro nevidel, preto má umelé minimum
 if(rK>.004){vec2 u=gl_FragCoord.xy/rs; u.x=1.-u.x; vec2 o=vec2(g.y-g.x,-g.x-g.y)*.023*smoothstep(0.,.5,dd); vec4 z=texture2D(rf,u+o)*.5+texture2D(rf,u+o*1.6+vec2(.0015,.002))*.25+texture2D(rf,u+o*.5-vec2(.0012,.0022))*.25; float k=rK*(.42+.5*pow(1.-nv,1.6))*smoothstep(.03,.4,dd),A=min(1.,z.a*1.6)*k; col=col*(1.-A)+z.rgb*k; al=max(al,A);}
 // pena: láme sa na brehu a v riedkych prúžkoch, svieti len tým, čo na ňu dopadá
 float fn=b.b*.7+a.b*.6+e.b*.5, pt=smoothstep(.40,.62,c.a*.55+a.a*.45), ed=exp(-dd*6.); float ph=dd*5.2-tt*.42+c.a*3.5+a.a*1.4; float ln=pow(max(sin(ph)*.5+.5,0.),7.)*exp(-dd*2.1)*smoothstep(.04,.2,dd)*(.25+.75*pt); float fo=clamp(ed*(.42+fn*1.25)*(.6+.4*pt)+ln*(.12+fn*1.35),0.,1.); fo*=smoothstep(.05,.6,fo+fn*.35);
 vec3 fl=sn*(.3183*sd.y*(.12+.88*sh))+mix(sk2,sky,.55)*(.3+.3*en); col=mix(col,vec3(.86,.89,.88)*fl,fo*.82); al=max(al,fo*.82); al*=smoothstep(-.02,.13,d);
 // iskry: slnko v drobných strmých vlnkách, v tieni žiadne
 vec3 hv=normalize(v+sd); float gl=1.-smoothstep(.9,.985,hv.y),sp=pow(max(dot(n,hv),0.),420.)*(.12+1.4*gl); if(hq>.5){vec2 e2=texture2D(wt,p*.73+vec2(-tt*.05,tt*.043)).xy-.5, e3=texture2D(wt,p.yx*.47+vec2(tt*.038,tt*.031)).xy-.5; vec3 ns=normalize(vec3(g.x*.5+(e2.x+e3.y)*1.15,1.,g.y*.5+(e2.y+e3.x)*1.15)); float hs=max(dot(ns,hv),0.),tw=smoothstep(.72-.37*gl,.95-.2*gl,fract(c.a*13.+a.a*7.+tt*.35)); sp+=pow(hs,1500.+2500.*(1.-gl))*7.*tw+pow(hs,40.)*.035*gl;}
 col+=sn*sp*sh*(1.-fo)*smoothstep(0.,.25,d);
 float fg=smoothstep(fr.x,fr.y,length(w-cameraPosition)); col=mix(col,fc,fg); al=mix(al,1.,fg*step(0.,d)); gl_FragColor=vec4(col,al); }` });
}
export function waterMesh(F) {
  const d = new Uint16Array(F.hf.length); for (let i = 0; i < d.length; i++) d[i] = T.DataUtils.toHalfFloat(F.hf[i]); const t = new T.DataTexture(d, F.hw, F.hh, T.RedFormat, T.HalfFloatType); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true;
  const m = waterMat(F, t), o = new T.Mesh(new T.PlaneGeometry(900, 900), m); o.rotation.x = -Math.PI / 2; o.position.set(F.hw / 2, F.wl + .02, F.hh / 2); o.renderOrder = 1; o.receiveShadow = true; o.userData.tex = t; return o;
}
void rng;
