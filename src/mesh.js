// created by Samuel 24.12.2026
// edited by Samuel 27.12.2026
// ===== Skladač modelov: hladké tvary zo vzdialenostných polí, materiálové vrstvy =====
import * as T from 'three';
import { TX, FADE } from './terrain.js'; import { GX, EFF } from './gx.js';
const V = new T.Vector3(), V2 = new T.Vector3(), M4 = new T.Matrix4(), Q = new T.Quaternion(), E = new T.Euler(), C = new T.Color(), N3 = new T.Matrix3();
export const LM = { none: -1, skin: 0, scales: 1, metal: 2, cloth: 3, wood: 4, fur: 5, stone: 6, bone: 7, fire: -2, crystal: -3, portal: -4, lava: -5 };
const gc = {}, G = (k, t, f) => { if (gc[k]) return gc[k]; let g = f(); if (g.index) g = g.toNonIndexed(); g.userData.t = t; return gc[k] = g; };
export const box = () => G('box', { k: 'b' }, () => new T.BoxGeometry(1, 1, 1));
export const cyl = (t = 1, n = 8) => G('cyl' + t + n, { k: 'c', t }, () => new T.CylinderGeometry(.5 * t, .5, 1, n <= 4 ? n : Math.max(n, 14)));
export const cone = (n = 6) => G('cone' + n, { k: 'c', t: .04 }, () => new T.ConeGeometry(.5, 1, n <= 4 ? 7 : Math.max(n, 12)));
export const pyr = () => G('pyr', { k: 'x' }, () => new T.CylinderGeometry(.01, .5, 1, 4).toNonIndexed());
export const ball = (d = 1) => G('ball' + d, { k: 'e' }, () => new T.IcosahedronGeometry(.5, d + 3));
export const tor = (r = .12, a = Math.PI * 2) => G('tor' + r + a, { k: 'x' }, () => new T.TorusGeometry(.5, r, 9, 32, a));
export const oct = () => G('oct', { k: 'x' }, () => new T.OctahedronGeometry(.5));
const SRC = {}; export const dk = (c, k = .6) => { const s = '#' + new T.Color(c).multiplyScalar(k).getHexString(); if (s !== c) SRC[s] = c; return s; };
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
export class PB {
  constructor(o = {}) { this.p = []; this.n = []; this.c = []; this.g = []; this.l = []; this.o = [0, 0, 0]; this.map = o.map || {}; this.dl = o.dl == null ? -1 : o.dl; this.org = o.org || 0; this.k = o.k || .05; this.gr = {}; this.cs = o.cs || .034; }
  lay(col) { let c = col, n = 0; while (n++ < 5) { if (this.map[c] != null) return this.map[c]; if (SRC[c] == null) break; c = SRC[c]; } return this.dl; }
  add(geo, col, p = [0, 0, 0], s = [1, 1, 1], r = [0, 0, 0], glow = 0, la) {
    if (typeof s === 'number') s = [s, s, s]; const t = geo.userData.t, ly = la == null || la === true || la === false ? glow > .5 ? -1 : this.lay(col) : la, mn = Math.min(...s);
    M4.compose(V.set(p[0] + this.o[0], p[1] + this.o[1], p[2] + this.o[2]), Q.setFromEuler(E.set(...r)), V2.set(1, 1, 1)); if (this.m) M4.premultiply(this.m);
    if (this.org && t && t.k !== 'x' && glow < .5 && mn > this.org) { const k = ly + '|' + (ly === 0 || ly === 1 || ly === 5 || ly === 7 ? 's' : C.set(col).getHex()); const q = this.gr[k] || (this.gr[k] = { l: ly, P: [] }); q.P.push({ i: M4.clone().invert(), m: M4.clone(), k: t.k, t: t.t, s: s.slice(), c: new T.Color(col), glow }); return this; }
    C.set(col); if (t && t.k === 'b' && mn > .12) { this.bevel(s, C, glow, ly); return this; }
    const mm = M4.clone().scale(V2.set(...s)); N3.getNormalMatrix(mm); const a = geo.attributes.position, nn = geo.attributes.normal; for (let i = 0; i < a.count; i++) { V.fromBufferAttribute(a, i).applyMatrix4(mm); this.p.push(V.x, V.y, V.z); V.fromBufferAttribute(nn, i).applyMatrix3(N3).normalize(); this.n.push(V.x, V.y, V.z); this.c.push(C.r, C.g, C.b); this.g.push(glow); this.l.push(ly); } return this;
  }
  bevel(s, C, glow, ly) { const b = Math.min(.05, Math.min(...s) * .16), h = s.map(v => v / 2), i = h.map(v => v - b), P = (q) => { V.set(...q).applyMatrix4(M4); return [V.x, V.y, V.z]; }, tri = (a, b2, c) => { const A = P(a), B = P(b2), D = P(c); let nx = (B[1] - A[1]) * (D[2] - A[2]) - (B[2] - A[2]) * (D[1] - A[1]), ny = (B[2] - A[2]) * (D[0] - A[0]) - (B[0] - A[0]) * (D[2] - A[2]), nz = (B[0] - A[0]) * (D[1] - A[1]) - (B[1] - A[1]) * (D[0] - A[0]); const l = Math.hypot(nx, ny, nz) || 1; for (const q of [A, B, D]) { this.p.push(...q); this.n.push(nx / l, ny / l, nz / l); this.c.push(C.r, C.g, C.b); this.g.push(glow); this.l.push(ly); } }, quad = (a, b2, c, d, o) => { const x = [(b2[1] - a[1]) * (c[2] - a[2]) - (b2[2] - a[2]) * (c[1] - a[1]), (b2[2] - a[2]) * (c[0] - a[0]) - (b2[0] - a[0]) * (c[2] - a[2]), (b2[0] - a[0]) * (c[1] - a[1]) - (b2[1] - a[1]) * (c[0] - a[0])]; if (x[0] * o[0] + x[1] * o[1] + x[2] * o[2] < 0) { tri(a, c, b2); if (d) tri(a, d, c); } else { tri(a, b2, c); if (d) tri(a, c, d); } };
    const pt = (sx, sy, sz, ax) => { const q = [sx * i[0], sy * i[1], sz * i[2]]; q[ax] = [sx, sy, sz][ax] * h[ax]; return q; };
    for (let a = 0; a < 3; a++) for (const e of [1, -1]) { const u = (a + 1) % 3, v = (a + 2) % 3, f = (x, y) => { const q = [0, 0, 0]; q[a] = e; q[u] = x; q[v] = y; return pt(...q, a); }, o = [0, 0, 0]; o[a] = e; quad(f(1, 1), f(-1, 1), f(-1, -1), f(1, -1), o); }
    for (let a = 0; a < 3; a++) { const u = (a + 1) % 3, v = (a + 2) % 3; for (const x of [1, -1]) for (const y of [1, -1]) { const f = (e, ax) => { const q = [0, 0, 0]; q[a] = e; q[u] = x; q[v] = y; return pt(...q, ax); }, o = [0, 0, 0]; o[u] = x; o[v] = y; quad(f(1, u), f(-1, u), f(-1, v), f(1, v), o); } }
    for (const x of [1, -1]) for (const y of [1, -1]) for (const z of [1, -1]) quad(pt(x, y, z, 0), pt(x, y, z, 1), pt(x, y, z, 2), null, [x, y, z]); }
  mir(geo, col, p, s, r = [0, 0, 0], glow = 0, la) { this.add(geo, col, p, s, r, glow, la); this.add(geo, col, [-p[0], p[1], p[2]], s, [r[0], -r[1], -r[2]], glow, la); return this; }
  tri3(a, b, c, col, glow = 0, ly = this.dl) { C.set(col); const A = new T.Vector3(...a), B = new T.Vector3(...b), D = new T.Vector3(...c), n = B.clone().sub(A).cross(D.clone().sub(A)).normalize(); for (const q of [A, B, D]) { if (this.m) q.applyMatrix4(this.m); this.p.push(q.x, q.y, q.z); this.n.push(n.x, n.y, n.z); this.c.push(C.r, C.g, C.b); this.g.push(glow); this.l.push(ly); } }
  // plocha daná funkciou (u,v) -> bod; obojstranná
  sheet(f, nu, nv, col, o = {}) { const P = [], W = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) P.push(new T.Vector3(...f(i / nu, j / nv)).add(V.set(...this.o))); const a = new T.Vector3(), b = new T.Vector3(); for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const g = (x, y) => P[Math.min(nv, Math.max(0, y)) * (nu + 1) + (o.wrap ? (x + nu) % nu : Math.min(nu, Math.max(0, x)))]; a.subVectors(g(i + 1, j), g(i - 1, j)); b.subVectors(g(i, j + 1), g(i, j - 1)); W.push(new T.Vector3().crossVectors(a, b).normalize()); } const ly = o.l == null ? this.lay(col) : o.l; C.set(col); const c2 = new T.Color(o.c2 || col), k = new T.Color(); for (const sd of o.one ? [1] : [1, -1]) for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const q = [j * (nu + 1) + i, j * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i + 1, (j + 1) * (nu + 1) + i]; for (const x of sd > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) { V.copy(P[q[x]]).addScaledVector(W[q[x]], sd * (o.th || .006)); V2.copy(W[q[x]]).multiplyScalar(sd); if (this.m) { V.applyMatrix4(this.m); V2.transformDirection(this.m); } this.p.push(V.x, V.y, V.z); this.n.push(V2.x, V2.y, V2.z); k.copy(C).lerp(c2, Math.floor(q[x] / (nu + 1)) / nv); this.c.push(k.r, k.g, k.b); this.g.push(o.glow || 0); this.l.push(ly); } } return this; }
  mesh() { for (const key in this.gr) { const g = this.gr[key]; this.net(g); } this.gr = {}; }
  net(g) { // „surface nets“ nad zlúčenými tvarmi
    const P = g.P, k = g.l === 2 ? .018 : g.l === 3 ? .03 : this.k, h = this.cs, mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9]; for (const q of P) { for (let c = 0; c < 8; c++) { V.set((c & 1 ? .5 : -.5) * q.s[0], (c & 2 ? .5 : -.5) * q.s[1], (c & 4 ? .5 : -.5) * q.s[2]).applyMatrix4(q.m); const a = [V.x, V.y, V.z]; for (let i = 0; i < 3; i++) { mn[i] = Math.min(mn[i], a[i]); mx[i] = Math.max(mx[i], a[i]); } } q.e = q.i.elements; }
    const D = mn.map((v, i) => Math.ceil((mx[i] - v + h * 5) / h)), o = mn.map(v => v - h * 2.5), [A, B, Cc] = D; const f1 = (q, x, y, z) => { const e = q.e, a = e[0] * x + e[4] * y + e[8] * z + e[12], b = e[1] * x + e[5] * y + e[9] * z + e[13], c = e[2] * x + e[6] * y + e[10] * z + e[14], s = q.s; if (q.k === 'e') { const u = a / s[0] * 2, v = b / s[1] * 2, w = c / s[2] * 2, k0 = Math.sqrt(u * u + v * v + w * w), p = u / s[0] * 2, r = v / s[1] * 2, t = w / s[2] * 2, k1 = Math.sqrt(p * p + r * r + t * t); return k1 < 1e-6 ? -Math.min(...s) * .5 : k0 * (k0 - 1) / k1; } if (q.k === 'c') { const t = Math.min(1, Math.max(0, b / s[1] + .5)), R = .5 * (1 + (q.t - 1) * t), mz = Math.min(s[0], s[2]), u = a / s[0], w = c / s[2], rr = Math.sqrt(u * u + w * w), dr = (rr - R) * mz, dy = Math.abs(b) - s[1] / 2, rd = Math.min(.06, mz * .22, s[1] * .3), ex = Math.max(dr + rd, 0), ey = Math.max(dy + rd, 0); return Math.sqrt(ex * ex + ey * ey) + Math.min(Math.max(dr + rd, dy + rd), 0) - rd; } const rd = Math.min(.05, Math.min(...s) * .32), ex = Math.abs(a) - s[0] / 2 + rd, ey = Math.abs(b) - s[1] / 2 + rd, ez = Math.abs(c) - s[2] / 2 + rd, X = Math.max(ex, 0), Y = Math.max(ey, 0), Z = Math.max(ez, 0); return Math.sqrt(X * X + Y * Y + Z * Z) + Math.min(Math.max(ex, ey, ez), 0) - rd; };
    const F = (x, y, z) => { let d = 9; for (let i = 0; i < P.length; i++) d = smin(d, f1(P[i], x, y, z), k); return d; }; const S = new Float32Array(A * B * Cc), id = new Int32Array(A * B * Cc).fill(-1); for (let z = 0, n = 0; z < Cc; z++) for (let y = 0; y < B; y++) for (let x = 0; x < A; x++) S[n++] = F(o[0] + x * h, o[1] + y * h, o[2] + z * h);
    const VX = [], sx = 1, sy = A, sz = A * B, ed = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 5], [2, 3], [2, 6], [3, 7], [4, 5], [4, 6], [5, 7], [6, 7]]; for (let z = 0; z < Cc - 1; z++) for (let y = 0; y < B - 1; y++) for (let x = 0; x < A - 1; x++) { const n = x + y * sy + z * sz; let m = 0; const v = []; for (let c = 0; c < 8; c++) { const s = S[n + (c & 1) * sx + (c >> 1 & 1) * sy + (c >> 2) * sz]; v.push(s); if (s < 0) m |= 1 << c; } if (!m || m === 255) continue; let a = 0, b = 0, c2 = 0, q = 0; for (const [i, j] of ed) if ((v[i] < 0) !== (v[j] < 0)) { const t = v[i] / (v[i] - v[j]); a += (i & 1) + ((j & 1) - (i & 1)) * t; b += (i >> 1 & 1) + ((j >> 1 & 1) - (i >> 1 & 1)) * t; c2 += (i >> 2) + ((j >> 2) - (i >> 2)) * t; q++; } let X = o[0] + (x + a / q) * h, Y = o[1] + (y + b / q) * h, Z = o[2] + (z + c2 / q) * h; const e = .006; const gr = () => { const nx = F(X + e, Y, Z) - F(X - e, Y, Z), ny = F(X, Y + e, Z) - F(X, Y - e, Z), nz = F(X, Y, Z + e) - F(X, Y, Z - e), l = Math.hypot(nx, ny, nz) || 1; return [nx / l, ny / l, nz / l]; }; let nn = gr(); const d = F(X, Y, Z); X -= nn[0] * d; Y -= nn[1] * d; Z -= nn[2] * d; let r = 0, gg = 0, bb = 0, ww = 0, gl = 0; for (const pr of P) { const w = Math.exp(-Math.max(0, f1(pr, X, Y, Z)) * 45); r += pr.c.r * w; gg += pr.c.g * w; bb += pr.c.b * w; gl += pr.glow * w; ww += w; } id[n] = VX.length; VX.push([X, Y, Z, ...nn, r / ww, gg / ww, bb / ww, gl / ww]); }
    const em = (i) => { const v = VX[i]; this.p.push(v[0], v[1], v[2]); this.n.push(v[3], v[4], v[5]); this.c.push(v[6], v[7], v[8]); this.g.push(v[9]); this.l.push(g.l); }, qd = (a, b, c, d, fl) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; for (const i of fl ? [a, b, c, a, c, d] : [a, c, b, a, d, c]) em(i); };
    for (let z = 1; z < Cc - 1; z++) for (let y = 1; y < B - 1; y++) for (let x = 1; x < A - 1; x++) { const n = x + y * sy + z * sz, s = S[n] < 0; if (s !== S[n + sx] < 0) qd(id[n - sy - sz], id[n - sz], id[n], id[n - sy], s); if (s !== S[n + sy] < 0) qd(id[n - sx - sz], id[n - sx], id[n], id[n - sz], s); if (s !== S[n + sz] < 0) qd(id[n - sx - sy], id[n - sy], id[n], id[n - sx], s); }
  }
  geo() { this.mesh(); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.setAttribute('glow', new T.Float32BufferAttribute(this.g, 1)); g.setAttribute('ml', new T.Float32BufferAttribute(this.l, 1)); g.computeBoundingSphere(); return g; }
  get empty() { return !this.p.length && !Object.keys(this.gr).length; }
}
// ---- svetlo sveta: beží len v scéne s hmlou, preto ikony, HUD a náhľad postavy ostávajú nedotknuté ----
// žiara: jadro prepáli bloom, okraj ostane sýty; oheň, kryštál a brána majú vlastnú kresbu podľa vrstvy (LM.fire, crystal, portal, lava)
const ZIARA = `if(vG>.3){vec3 V=normalize(vViewPosition),c=totalEmissiveRadiance-eK; c/=max(.02,max(c.r,max(c.g,c.b))); float nv=clamp(dot(normalize(normal),V),0.,1.),g=min(vG,3.2),k; vec3 ov=vec3(dot(m0,V),dot(m1,V),dot(m2,V));
 if(vL<-4.5){vec3 q=vO*(vG<1.?1.05:.3); float w=texture(wt,vec2(q.x+q.z*.6,q.y+q.z*.5)+vec2(0.,tt*.004)).b,a=texture(wt,vec2(q.z-q.x*.7,q.y-q.x*.4)*.8-vec2(tt*.006,0.)).a; k=smoothstep(.42,.72,a); if(vG<1.){w=smoothstep(.12,.6,w)*.8; k*=.55;} totalEmissiveRadiance=mix(c*c,c,k)*(w*1.9+k*k*1.5+.05)+vec3(1.,.8,.5)*w*k*.8; diffuseColor.rgb=vec3(.035,.026,.024)*(1.+a);}
 else if(vL<-3.5){vec2 q=vO.xy*.34; float a=texture(wt,q+vec2(tt*.05,-tt*.09)).a,b=texture(wt,q*1.9+vec2(a*.5,-tt*.16)).b,w=texture(wt,q*.8-vec2(tt*.04,tt*.03)+a*.3).b; k=.12+a*a*.55+b*w*2.6+b*.35; totalEmissiveRadiance=c*k*1.25+vec3(1.)*pow(b*w,2.)*1.5;}
 else if(vL<-2.5){vec3 q=vO-ov*.16; float w=texture(wt,vec2(q.x+q.z*.7,q.y*.55)*.42+.13*vG).b,a=texture(wt,vec2(q.z-q.x*.6,q.y*.6)*.23+.4).a; float e=pow(1.-nv,2.5); w*=w; k=.06+smoothstep(.35,.8,a)*.6+w*.7+e*.8+nv*nv*nv*.5; totalEmissiveRadiance=mix(c*c,c,min(1.,k+.2))*k*1.45+vec3(1.)*w*w*nv*.7; diffuseColor.rgb*=.35;}
 else if(vL<-1.5){totalEmissiveRadiance=mix(c*c,mix(c,vec3(1.,.95,.85),.22*fH*fH),smoothstep(.1,.5,fH))*(1.05+fH*fH*2.1); diffuseColor.rgb*=0.;}
 else{float n=texture(wt,vec2(vO.x+vO.z,vO.y)*.35+vec2(0.,-tt*.03)).a; float sl=smoothstep(3.3,3.9,vG); g=mix(g,2.,sl); k=mix(mix(.34,.95,sl),1.3,nv*nv)*(.7+n*.6); totalEmissiveRadiance=mix(totalEmissiveRadiance,(mix(c*c,c,min(1.,k))+vec3(1.,.96,.9)*pow(nv,5.)*.25)*g*k,smoothstep(.3,.8,vG)); diffuseColor.rgb*=1.-.75*smoothstep(.3,1.,vG);}}\n`;
// okrajové svetlo a presvit; oS = tieň hodený niečím iným než vlastným telom (jedno čítanie mapy), th = koľko metrov hmoty je smerom k slnku
const SVET = `#include <lights_fragment_begin>
#if defined(SVET)&&NUM_DIR_LIGHTS>0
 {vec3 L=directLight.direction,Sc=directionalLights[0].color,V=geometryViewDir,up=(viewMatrix*vec4(0.,1.,0.,0.)).xyz; float nl=dot(normal,L),nv=saturate(dot(normal,V)),oS=1.,th=.12;
#if defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0
 {vec3 q=vDirectionalShadowCoord[0].xyz; if(q.z<1.&&q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){th=max(q.z-unpackRGBAToDepth(texture2D(directionalShadowMap[0],q.xy))+VLAST,0.)*109.; oS=smoothstep(2.8,1.3,th);}}
#endif
 vec3 al=diffuseColor.rgb; float fr=pow(1.-nv,3.2)*(1.-min(vG,1.));
#if RIMP
 {float m=max(reflectedLight.directDiffuse.r,max(reflectedLight.directDiffuse.g,reflectedLight.directDiffuse.b)); if(m>.9)reflectedLight.directDiffuse*=(.9+(m-.9)/(1.+(m-.9)*1.6))/m; reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(4.));}
#else
 irradiance=irradiance*1.55+Sc*.05;
#endif
#ifdef LIST
 if(mL<-.5){float t=exp(-th*.9); reflectedLight.directDiffuse+=Sc*al*RECIPROCAL_PI*(vec3(1.15,1.2,.42)*saturate(-nl*.8+.25)*t*.9+(saturate((nl+.4)/1.4)-saturate(nl))*oS*.5);}
#else
 float cl=smoothstep(2.4,2.6,vL)*step(vL,3.6);
#ifdef REAL
 cl=max(cl,step(18.4,vL)*step(vL,19.6)*.6);
#endif
 if(sk>.01){vec3 k=vec3(.5,.2,.11),w=saturate((vec3(nl)+k)/(1.+k))-saturate(nl); vec3 sc=mix(al,vec3(dot(al,vec3(.4,.5,.1))),.25)*vec3(1.05,.6,.46); reflectedLight.directDiffuse+=Sc*oS*w*sc*sk*.29;
#ifdef DOUBLE_SIDED
 reflectedLight.directDiffuse+=Sc*al*vec3(1.2,.32,.16)*exp(-th*16.)*saturate(.3-nl)*sk*.085;
#endif
 }
 if(cl>.01){float t=saturate(-nl)*exp(-th*3.)*.34; reflectedLight.directDiffuse+=Sc*al*vec3(1.15,.95,.75)*t*cl*oS*RECIPROCAL_PI*2.;}
#endif
 vec3 rt=.3+.7*al; reflectedLight.directSpecular+=Sc*oS*rt*fr*smoothstep(-.4,.45,nl)*RIM;
#if NUM_HEMI_LIGHTS>0
 reflectedLight.directSpecular+=hemisphereLights[0].skyColor*rt*fr*saturate(dot(normal,up)*.6+.4)*RIM*1.7;
#endif
 }
#endif`;
// postavy prijímajú tieň lacným filtrom: na pohyblivom tele rozdiel nevidno a dav by stál 2-3 ms
// voda: sieť svetla pod hladinou, slabé odlesky tesne nad ňou a mokrý pás na predmetoch
const KAUST = `#ifdef SVET
 if(vL<-4.5||(vL<-1.5&&vL>-2.5)){reflectedLight.directSpecular*=0.; reflectedLight.indirectSpecular*=0.;}
#endif
#if defined(SVET)&&NUM_DIR_LIGHTS>0
 if(uWl>-900.){float sb=uWl-vW.y; if(sb>-1.3){vec3 S=uSun; vec2 u=sb>0.?vW.xz+S.xz/max(S.y,.3)*sb*.4:(vW.xz+vec2(vW.y*.9,-vW.y*.7))*.8; u+=sin(u.yx*1.1+tt*vec2(.7,.6))*.12; vec3 c=vec3(kca(u,0.),kca(u,.0022),kca(u,.0044)); c=c*c*2.6+c*.3; reflectedLight.directDiffuse+=c*(sb>0.?smoothstep(0.,.35,sb)*exp(-sb*.42)*1.6:exp(sb*2.6)*.3)*directLight.color*(diffuseColor.rgb*.65+.03)*(.35+.65*saturate(dot(normal,directLight.direction)+.35));}}
#endif`;
export const uP = { value: new T.Vector3() }, uCam = { value: new T.Vector3() };
const HQ = { get value() { return EFF.soft; } }; // jemný druhý reliéf kameňa len na vysokej kvalite
export function entMat(rim = 0, rimP = 0, fade = false, o = {}) {
  const tx = o.tx || TX, m = new T.MeshStandardMaterial({ vertexColors: true, roughness: .72, metalness: 0, side: o.side || T.FrontSide }); if (m.side === T.FrontSide) m.shadowSide = T.FrontSide; m.userData.u = { uFlash: { value: 0 }, uFC: { value: new T.Color(1, 1, 1) }, uRim: { value: new T.Color(rim) }, uRP: { value: rimP }, uDis: { value: 0 }, uGl: { value: 1 } };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, m.userData.u, { uP, uCam, da: tx.da, dn: tx.dn, tt: TX.time, wt: TX.wt, uWl: GX.wl, uSun: GX.sunD, uHq: HQ }); const RL = m.userData.real; s.vertexShader = (RL ? '#define REAL\nvarying vec2 vU;\n' : '') + 'attribute float glow,ml; varying float vG; flat varying float vL; varying vec3 vW,vO,vON; flat varying vec3 m0,m1,m2; uniform float tt;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
 vG=glow; vL=ml; vO=position; vON=normal;
#ifdef REAL
 vU=uv;
#endif
#ifdef USE_INSTANCING
 mat3 mw=mat3(modelViewMatrix)*mat3(instanceMatrix); vO*=length(instanceMatrix[0].xyz);
 ${o.wind ? 'float sw=sin(tt*1.6+instanceMatrix[3].x*.35+instanceMatrix[3].z*.3+position.x*1.3)*.5+sin(tt*3.7+instanceMatrix[3].x+position.z*2.)*.2; transformed.xz+=vec2(sw,sw*.6)*.035*max(0.,min(position.y,3.)-.2)*(step(ml,-.5)+step(8.5,ml)*step(ml,9.4));' : ''}
#elif defined(USE_SKINNING)
 mat3 mw=mat3(modelViewMatrix)*mat3(boneMatX);
#else
 mat3 mw=mat3(modelViewMatrix);
#endif
 m0=normalize(mw[0]); m1=normalize(mw[1]); m2=normalize(mw[2]);`).replace('#include <project_vertex>', '#include <project_vertex>\n vec4 wq=vec4(transformed,1.);\n#ifdef USE_INSTANCING\n wq=instanceMatrix*wq;\n#endif\n vW=(modelMatrix*wq).xyz;').replace('#include <shadowmap_vertex>', '#include <shadowmap_vertex>\n#if defined(USE_SKINNING)&&defined(USE_SHADOWMAP)&&NUM_DIR_LIGHT_SHADOWS>0\n vDirectionalShadowCoord[0].z-=.0032;\n#endif');
    const DEF = `#if defined(USE_FOG)&&(${fade ? 1 : 0}||!defined(USE_INSTANCING))\n#define SVET\n#endif\n#define RIMP ${fade ? 1 : 0}\n${fade ? '' : '#define POSTAVA\n'}uniform float uHq;\n#define RIM ${fade ? '.09' : '.2'}\n#define VLAST ${fade ? '0.' : '.0032'}\n${o.wind ? '#define LIST\n' : ''}uniform sampler2D wt; uniform float tt,uWl; uniform vec3 uSun; float kca(vec2 u,float o){return min(texture(wt,u*.19+vec2(tt*.021,-tt*.015)+o).b,texture(wt,u.yx*.153-vec2(tt*.017,tt*.022)-o*.8).b);}\n`; s.fragmentShader = DEF + (RL ? '#define REAL\nvarying vec2 vU; uniform sampler2D uCM,uNM; uniform vec3 uTC,uTM; uniform float uTA,uEK,uMt; vec4 rN=vec4(.5,.5,.2,1.);\n' : '') + `precision highp sampler2DArray; uniform sampler2DArray da,dn; uniform float uFlash,uRP,uDis,uGl; uniform vec3 uFC,uRim,uP,uCam; varying float vG; flat varying float vL; varying vec3 vW,vO,vON; flat varying vec3 m0,m1,m2; float h3(vec3 p){return fract(sin(dot(floor(p*14.),vec3(12.9,78.2,37.7)))*43758.5);}
vec4 dN=vec4(0.,0.,.7,1.); vec3 dB=vec3(0.); float sk=0.,fH=0.,wT=0.;\n` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
 float dv=0.; if(uDis>0.){dv=h3(vO)*.35+h3(vO*.31)*.65; if(dv<uDis*1.02)discard;} ${fade ? FADE : ''}
 float mL=floor(vL+.5); vec3 eK=vec3(0.);
#ifdef SVET
 sk=mL>-.5&&mL<.5?1.:0.;
 if(vL<-1.5&&vL>-2.5){float h=clamp(1.-(vG-.35)/2.65,0.,1.); vec2 q=vec2(vO.x+vO.z,vO.y-vO.x*.2)*.33; float n=texture(wt,q+vec2(0.,-tt*.42)).a*.65+texture(wt,q*2.3+vec2(.3,-tt*.8)).a*.35; float e=1.-abs(dot(normalize(vNormal),normalize(vViewPosition))); fH=clamp(1.14-h+(n-.52)*3.*(.35+h)-e*e*(.75-.35*h),0.,1.); if(fH<.12)discard;}
#endif
#ifdef REAL
 bool rl=mL>8.5; float dK=1.; if(rl){vec4 tc=texture2D(uCM,vU); if(tc.a<.5)discard; rN=texture2D(uNM,vU); if(mL>18.5){mL-=10.; tc.rgb=mix(tc.rgb,uTC*dot(tc.rgb,vec3(.35,.5,.15))*2.6,uTA);}
#ifdef SVET
 if(fract(vL+.01)>.2){float s=(tc.r-min(tc.g,tc.b))/max(tc.r,.01); sk=max(smoothstep(.1,.5,s)*smoothstep(.97,.9,s)*step(tc.g*.9,tc.r),step(tc.r*1.15,tc.g))*smoothstep(.015,.06,max(tc.r,tc.g))*(1.-smoothstep(.48,.54,rN.b));}
 if(uEK>0.){float m=max(tc.r,max(tc.g,tc.b)); eK=tc.rgb*smoothstep(.45,.75,1.-min(tc.r,min(tc.g,tc.b))/max(m,.01))*smoothstep(.22,.6,m)*uEK;}
#endif
 diffuseColor.rgb*=tc.rgb; mL-=10.; dK=.45; if(uMt>.9&&mL<0.){mL=6.; dK=.95;}} diffuseColor.rgb*=uTM; eK*=uTM/max(uTM.r,max(uTM.g,uTM.b)); vec3 d0=diffuseColor.rgb;
#endif
 if(mL>-.5){float sc=mL<.5?1.3:mL<1.5?1.5:mL<2.5?1.1:mL<3.5?1.:mL<4.5?.6:mL<5.5?1.5:mL<6.5?.36:1.4;
#ifdef REAL
 if(rl&&uMt>.9)sc=.62;
#endif
 vec3 aw=abs(vON); aw=pow(aw,vec3(4.)); aw/=aw.x+aw.y+aw.z+1e-5; vec3 q=vO*sc; vec4 c1=texture(da,vec3(q.zy,mL)),c2=texture(da,vec3(q.xy,mL)),c3=texture(da,vec3(q.xz,mL)); vec4 n1=texture(dn,vec3(q.zy,mL)),n2=texture(dn,vec3(q.xy,mL)),n3=texture(dn,vec3(q.xz,mL)); vec4 dC=c1*aw.x+c2*aw.z+c3*aw.y; dN=n1*aw.x+n2*aw.z+n3*aw.y; n1.xy=n1.xy*2.-1.; n2.xy=n2.xy*2.-1.; n3.xy=n3.xy*2.-1.; dB=vec3(0.,n1.y,n1.x)*aw.x+vec3(n2.x,n2.y,0.)*aw.z+vec3(n3.x,0.,n3.y)*aw.y; diffuseColor.rgb*=dC.rgb*2.05; diffuseColor.rgb*=mix(1.,dN.w,.5);
#ifdef SVET
 dB*=mL<.5?.8:mL<2.5?1.1:mL<3.5?1.25:mL<6.5?1.45:1.2;
#if defined(USE_SHADOWMAP)&&RIMP
 if(uHq>.5&&mL>3.5&&mL<6.5&&mL!=5.){vec3 r=vO*sc*.27+.31; vec4 a1=texture(dn,vec3(r.zy,mL)),a2=texture(dn,vec3(r.xy,mL)),a3=texture(dn,vec3(r.xz,mL)); a1.xy=a1.xy*2.-1.; a2.xy=a2.xy*2.-1.; a3.xy=a3.xy*2.-1.; dB+=(vec3(0.,a1.y,a1.x)*aw.x+vec3(a2.x,a2.y,0.)*aw.z+vec3(a3.x,0.,a3.y)*aw.y)*.7; diffuseColor.rgb*=mix(.72,1.08,a1.w*aw.x+a2.w*aw.z+a3.w*aw.y);}
#endif
#endif
#ifdef REAL
 diffuseColor.rgb=mix(d0,diffuseColor.rgb,dK); dB*=dK;
#ifdef SVET
 if(rl&&uMt>.9){vec3 r=vO*1.7+.2; vec4 a1=texture(dn,vec3(r.zy,6.)),a2=texture(dn,vec3(r.xy,6.)),a3=texture(dn,vec3(r.xz,6.)); a1.xy=a1.xy*2.-1.; a2.xy=a2.xy*2.-1.; a3.xy=a3.xy*2.-1.; dB=dB*1.5+(vec3(0.,a1.y,a1.x)*aw.x+vec3(a2.x,a2.y,0.)*aw.z+vec3(a3.x,0.,a3.y)*aw.y)*1.3; float gw=a1.w*aw.x+a2.w*aw.z+a3.w*aw.y; dN.w*=mix(.75,1.,gw); diffuseColor.rgb*=mix(.6,1.12,gw);}
 if(rl&&uMt>.9&&uEK>0.){diffuseColor.rgb*=.5; float w=smoothstep(.37,.25,dot(dC.rgb,vec3(.333)))*(.55+.45*sin(tt*1.7+vO.x*2.+vO.z*3.)); eK+=mix(vec3(1.,.13,.015),vec3(1.,.5,.12),w)*w*uEK*2.2;}
#endif
#endif
}
#if defined(SVET)&&RIMP
 if(uWl>-900.&&vG<.3){wT=1.-smoothstep(uWl+.02,uWl+.24+dN.z*.2,vW.y); diffuseColor.rgb*=mix(vec3(1.),vec3(.62,.6,.58),wT);}
#endif
`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor=mL<-.5?.6:mL>1.5&&mL<2.5?clamp(dN.z*.62-.12,.16,.8):mL<.5?.62:clamp(dN.z+.08,.4,1.);\n#ifdef REAL\n float rM=rl?smoothstep(.48,.54,rN.b):0.; if(rl)roughnessFactor=clamp(rM>.5?1.-(rN.b-.568)/.43:1.-rN.b/.43,.2,1.); if(rl){roughnessFactor=mix(roughnessFactor,.94,uMt); if(uMt>.9)rM=0.;}\n#endif\n#ifdef SVET\n if(mL>1.5&&mL<2.5)roughnessFactor=max(.14,roughnessFactor*.82); if(sk>0.)roughnessFactor=mix(roughnessFactor,clamp(roughnessFactor*.9+.02,.42,.7),sk); roughnessFactor=mix(roughnessFactor,.2,wT*.8);\n#endif').replace('#include <metalnessmap_fragment>', 'float metalnessFactor=mL>1.5&&mL<2.5?.88:0.;\n#ifdef REAL\n if(rl)metalnessFactor=rM*.92;\n#endif')
      .replace('#include <normal_fragment_maps>', '\n#ifdef REAL\n {vec3 nb=normalize(vNormal)*(vL>8.5?faceDirection:1.); if(rl){vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition); vec2 a=dFdx(vU),b=dFdy(vU); vec3 q1=cross(py,nb),q0=cross(nb,px),tg=q1*a.x+q0*b.x,bt=q1*a.y+q0*b.y; float dt=max(dot(tg,tg),dot(bt,bt)),k=dt==0.?0.:inversesqrt(dt); vec2 mn=(rN.xy*2.-1.)*1.25; nb=normalize(tg*(mn.x*k)-bt*(mn.y*k)+nb*sqrt(max(.05,1.-dot(rN.xy*2.-1.,rN.xy*2.-1.))));} normal=normalize(nb+(m0*dB.x+m1*dB.y+m2*dB.z)*1.1);} if(!(dot(normal,normal)>.5))normal=normalize(vViewPosition);\n#else\n{vec3 on=normalize(vON+dB*1.1); normal=normalize(m0*on.x+m1*on.y+m2*on.z)*(vL<-.5?1.:faceDirection);}\n#endif').replace('#include <dithering_fragment>', '#include <dithering_fragment>\n if(!(gl_FragColor.r+gl_FragColor.g+gl_FragColor.b<1e5))gl_FragColor=vec4(0.,0.,0.,1.);').replace('#include <lights_fragment_begin>', SVET).replace('#include <shadowmap_pars_fragment>', (x) => fade ? x : T.ShaderChunk.shadowmap_pars_fragment.split('shadowRadius > 1.5').join('false')).replace('#include <aomap_fragment>', KAUST + '\nreflectedLight.indirectDiffuse*=dN.w; reflectedLight.indirectSpecular*=dN.w;')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n totalEmissiveRadiance+=eK;\n#ifdef REAL\n totalEmissiveRadiance+=(rl?diffuseColor.rgb:vColor)*vG*uGl;\n#else\n totalEmissiveRadiance+=vColor*vG*uGl;\n#endif\n#ifdef SVET\n' + ZIARA + '#endif\n {float f=pow(1.-clamp(dot(normalize(normal),normalize(vViewPosition)),0.,1.),3.); totalEmissiveRadiance+=uRim*f*uRP*.6;} totalEmissiveRadiance+=uFC*uFlash; if(uDis>0.){float q=1.-smoothstep(uDis,uDis+.14,dv); totalEmissiveRadiance+=(uRim*2.4+vec3(.9,.36,.08))*q*q*1.6;}');
  }; m.customProgramCacheKey = () => 'ent' + fade + (o.wind ? 'w' : '') + (m.userData.real ? 'R' : ''); return m;
}
