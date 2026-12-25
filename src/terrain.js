// created by Samuel 24.12.2026
// ===== Terén: hladká krajina nad mriežkou, pobrežie, voda =====
import * as T from 'three';
import { CELL } from './level.js';
import { rng, clamp, lerp } from './util.js';
import { LAY } from './tex.js';
import { lookOf } from './looks.js';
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
export function terrainMat(F, uP, uCam) {
  const lk = F.lk, m = new T.MeshStandardMaterial({ roughness: 1, metalness: 0 }), U = { ta: TX.ta, tn: TX.tn, wt: TX.wt, tt: TX.time, uP, uCam, La: { value: LAY[lk.a] }, Lb: { value: LAY[lk.b] }, Lp: { value: LAY[lk.p] }, Ta: { value: lin(lk.ta) }, Tb: { value: lin(lk.tb) }, Tp: { value: lin(lk.tp) }, Tr: { value: lin(lk.tr) }, wl: { value: F.wl }, mgr: { value: lk.grass ? 1 : 0 } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U); s.vertexShader = 'attribute vec4 at; varying vec4 vA; varying vec3 vW,vN2;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vA=at; vW=position; vN2=normal;');
    s.fragmentShader = `precision highp sampler2DArray; uniform sampler2DArray ta,tn; uniform sampler2D wt; uniform float La,Lb,Lp,wl,tt,mgr; uniform vec3 Ta,Tb,Tp,Tr,uP,uCam; varying vec4 vA; varying vec3 vW,vN2;
float aoG=1.;
void smp(float l,vec2 u,vec2 dx,vec2 dy,out vec4 c,out vec4 n){c=textureGrad(ta,vec3(u,l),dx,dy); n=textureGrad(tn,vec3(u,l),dx,dy); n.xy=n.xy*2.-1.;}
` + s.fragmentShader.replace('#include <color_fragment>', `
 ${FADE}
 vec3 N=normalize(vN2); float slope=1.-N.y; vec2 uv=vW.xz*.185, dx=dFdx(uv), dy=dFdy(uv); vec4 mac=texture(ta,vec3(vW.zx*.021+.3,5.)), mac2=texture(ta,vec3(vW.xz*.057,0.)); float mv=mac.a*.6+mac2.a*.5;
 vec4 cA,nA,cB,nB,cP,nP,cR=vec4(.5),nR=vec4(0.,0.,.9,1.); smp(La,uv,dx,dy,cA,nA); smp(Lb,uv*1.13+.37,dx*1.13,dy*1.13,cB,nB); smp(Lp,uv*.82+.11,dx*.82,dy*.82,cP,nP);
 cA.rgb*=Ta*2.; cB.rgb*=Tb*2.; cP.rgb*=Tp*2.;
 float wb=vA.x, wp=vA.y; float hA=cA.a*.7+(1.-wb), hB=cB.a*.7+wb; float mA=max(hA,hB)-.22; float a1=max(hA-mA,0.),b1=max(hB-mA,0.); float kb=b1/(a1+b1); vec4 C=mix(cA,cB,kb), NN=mix(nA,nB,kb);
 float hC=C.a*.75+(1.-wp), hP=cP.a*.75+wp; mA=max(hC,hP)-.12; a1=max(hC-mA,0.); b1=max(hP-mA,0.); float kp=b1/(a1+b1); C=mix(C,cP,kp); NN=mix(NN,nP,kp);
 vec3 wn=normalize(vec3(N.x+NN.x*1.1,N.y,N.z+NN.y*1.1)); float rg=NN.z, oc=NN.w;
 float wr=smoothstep(.2,.36,slope+(mv-.5)*.22+(1.-C.a)*.06);
 vec2 ux=vW.zy*.15, uz=vW.xy*.15; vec2 uxa=dFdx(ux),uxb=dFdy(ux),uza=dFdx(uz),uzb=dFdy(uz);
 if(wr>.004){vec3 aw=abs(N); aw=pow(aw,vec3(3.)); aw/=aw.x+aw.y+aw.z; vec4 c1,n1,c2,n2,c3,n3; smp(1.,ux,uxa,uxb,c1,n1); smp(1.,uz,uza,uzb,c2,n2); smp(1.,uv*.8,dx*.8,dy*.8,c3,n3); cR=c1*aw.x+c2*aw.z+c3*aw.y; vec3 rn=N+vec3(0.,n1.y,n1.x)*aw.x*1.2+vec3(n2.x,n2.y,0.)*aw.z*1.2+vec3(n3.x,0.,n3.y)*aw.y*1.2; nR.z=n1.z*aw.x+n2.z*aw.z+n3.z*aw.y; nR.w=n1.w*aw.x+n2.w*aw.z+n3.w*aw.y; vec3 rc=cR.rgb*Tr*2.; rc*=.8+.4*texture(ta,vec3(vW.xz*.05+vW.y*.04,1.)).a; C.rgb=mix(C.rgb,rc,wr); wn=normalize(mix(wn,normalize(rn),wr)); rg=mix(rg,nR.z,wr); oc=mix(oc,nR.w,wr);}
 C.rgb*=.74+.52*mv; float ro=clamp(rg,.35,1.);
 float wet=1.-smoothstep(wl+.03,wl+.34+mv*.35,vW.y); if(wet>0.){C.rgb*=mix(vec3(1.),vec3(.50,.48,.46),wet); ro=mix(ro,.16,wet*.85); wn=normalize(mix(wn,N,wet*.5));}
 float sub=wl-vW.y; if(sub>0.){float ca=texture(wt,vW.xz*.11+vec2(tt*.012,-tt*.008)).b*texture(wt,vW.zx*.083-vec2(tt*.01,tt*.013)).b; C.rgb+=C.rgb*ca*3.*smoothstep(0.,.5,sub)*exp(-sub*.5); ro=.8;}
 aoG=vA.z*mix(1.,oc,.85); C.rgb*=mix(.62,1.,vA.z); diffuseColor.rgb=C.rgb;`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=ro;').replace('#include <normal_fragment_maps>', 'normal=normalize((viewMatrix*vec4(wn,0.)).xyz);').replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=aoG; reflectedLight.indirectSpecular*=aoG*aoG; reflectedLight.directDiffuse*=mix(1.,aoG,.45);');
  }; m.customProgramCacheKey = () => 'terr'; m.userData.U = U; return m;
}
export function waterMesh(F) {
  const lk = F.lk, d = new Uint16Array(F.hf.length); for (let i = 0; i < d.length; i++) d[i] = T.DataUtils.toHalfFloat(F.hf[i]); const t = new T.DataTexture(d, F.hw, F.hh, T.RedFormat, T.HalfFloatType); t.minFilter = t.magFilter = T.LinearFilter; t.needsUpdate = true;
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { hm: { value: t }, sz: { value: new T.Vector2(F.hw, F.hh) }, wt: TX.wt, tt: TX.time, wl: { value: F.wl }, dc: { value: lin(lk.deep) }, sc: { value: lin(lk.shal) }, sky: { value: lin(lk.sky[0]) }, sk2: { value: lin(lk.sky[1]) }, sd: { value: new T.Vector3(...lk.sunDir).normalize() }, sn: { value: lin(lk.sun).multiplyScalar(lk.si) }, fc: { value: lin(lk.fog) }, fr: { value: new T.Vector2(30, lk.far) } },
    vertexShader: 'varying vec3 w; void main(){w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}',
    fragmentShader: `varying vec3 w; uniform sampler2D hm,wt; uniform vec2 sz,fr; uniform float tt,wl; uniform vec3 dc,sc,sky,sk2,sd,sn,fc;
void main(){vec2 p=w.xz; vec2 q=p/sz; float hh=q.x<0.||q.y<0.||q.x>1.||q.y>1.?wl-8.:texture2D(hm,q).r; vec4 a=texture2D(wt,p*.055+vec2(tt*.011,tt*.007)), b=texture2D(wt,p*.13-vec2(tt*.014,-tt*.01)), c=texture2D(wt,p*.021+vec2(-tt*.004,tt*.003)), e=texture2D(wt,p*.31+vec2(tt*.02,-tt*.024));
 float swash=sin(tt*.55+c.a*9.+p.x*.05)*.07; float d=wl+swash-hh; vec2 g=(a.xy+b.xy+c.xy*1.3+e.xy*.6)-1.95; vec3 n=normalize(vec3(g.x*.55,1.,g.y*.55)); vec3 v=normalize(cameraPosition-w); float dd=max(d,0.);
 float fre=.03+.97*pow(1.-max(dot(n,v),0.),5.); vec3 body=mix(sc,dc,1.-exp(-dd*.62)); float al=1.-exp(-dd*1.05); al=clamp(al*.96+.05,0.,.97);
 vec3 r=reflect(-v,n); vec3 sk=mix(sk2,sky,smoothstep(0.,.7,r.y)); vec3 hv=normalize(v+sd); float sp=pow(max(dot(n,hv),0.),420.)*7.+pow(max(dot(n,hv),0.),60.)*.10;
 vec3 col=body*(.55+.35*max(dot(n,sd),0.)); float fa=fre*.75; col=mix(col,sk,fa); al=max(al,fa);
 float fn=b.b*.7+a.b*.6+e.b*.5, ed=exp(-dd*7.); float ph=dd*5.2-tt*.42+c.a*3.5+a.a*1.4; float ln=pow(max(sin(ph)*.5+.5,0.),9.)*exp(-dd*1.9)*smoothstep(.02,.1,dd); float fo=clamp(ed*(.45+fn*1.3)+ln*(.25+fn*1.7),0.,1.); fo*=smoothstep(.05,.45,fo+fn*.4);
 col=mix(col,vec3(.92,.95,.93)*(.55+.08*length(sn)),fo*.88); al=max(al,fo*.9); al*=smoothstep(-.005,.035,d); col+=sn*sp*(1.-fo)*smoothstep(.0,.2,d);
 float fg=smoothstep(fr.x,fr.y,length(w-cameraPosition)); col=mix(col,fc,fg); al=mix(al,1.,fg*step(0.,d)); gl_FragColor=vec4(col,al); }` });
  const o = new T.Mesh(new T.PlaneGeometry(900, 900), m); o.rotation.x = -Math.PI / 2; o.position.set(F.hw / 2, F.wl + .02, F.hh / 2); o.renderOrder = 1; o.userData.tex = t; return o;
}
void rng;
