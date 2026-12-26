// created by Samuel 26.12.2026
// ===== Brány: pre každý región iná stavba (egyptský pylón, grécky chrám, rímsky oblúk) a v nej stojatá vodná hladina s lomom obrazu za ňou =====
import * as T from 'three';
import { PB, LM, box, cyl, cone, oct, entMat } from './mesh.js'; import { GX } from './gx.js'; import { PRSTENEC } from './portal_data.js';
const PI = Math.PI, farba = (a, b, k) => '#' + new T.Color(a).lerp(new T.Color(b), k).getHexString();

// jednotlivé kamene prstenca: rozdelí siete na súvislé kusy, aby mal každý vlastný odtieň
let KAMENE = null;
function kamene() {
  if (KAMENE) return KAMENE; KAMENE = [];
  const dec = (s, A) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new A(u.buffer); };
  PRSTENEC.forEach((m, mi) => {
    const P = dec(m.p, Int16Array), N = dec(m.n, Int8Array), I = dec(m.i, Uint16Array), par = [], at = new Map(), id = [];
    const koren = (a) => { while (par[a] !== a) a = par[a] = par[par[a]]; return a; };
    for (let i = 0; i < P.length / 3; i++) { par[i] = i; const k = P[i * 3] + ',' + P[i * 3 + 1] + ',' + P[i * 3 + 2]; if (at.has(k)) id[i] = at.get(k); else at.set(k, id[i] = i); }
    for (let i = 0; i < I.length; i += 3) for (const j of [1, 2]) par[koren(id[I[i + j]])] = koren(id[I[i]]);
    const casti = new Map(); for (let i = 0; i < I.length; i += 3) { const k = koren(id[I[i]]); if (!casti.has(k)) casti.set(k, []); casti.get(k).push(I[i], I[i + 1], I[i + 2]); }
    for (const l of casti.values()) {
      const p = [], n = []; let x = 0, y = 0, z = -9; for (const v of l) { p.push(P[v * 3] / 8000, P[v * 3 + 1] / 8000, P[v * 3 + 2] / 8000); n.push(N[v * 3] / 127, N[v * 3 + 1] / 127, N[v * 3 + 2] / 127); x += P[v * 3] / 8000; y += P[v * 3 + 1] / 8000; z = Math.max(z, P[v * 3 + 2] / 8000); }
      const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3));
      KAMENE.push({ g, velky: mi === 1, x: x / l.length, y: y / l.length, z });
    }
  });
  return KAMENE;
}
// lacné tvary: prstenec 14 x 4 a guľa z 80 trojuholníkov (bežné by vysoko presiahli rozpočet brány)
const lacne = {}, prsten = (r) => lacne['p' + r] || (lacne['p' + r] = new T.TorusGeometry(.5, r, 4, 14).toNonIndexed());
const gula = () => lacne.g || (lacne.g = new T.IcosahedronGeometry(.5, 1));
// súvislá obruč so skosenými hranami: prierez r0..r1, polhrúbka d, skos s
function pas(b, col, la, cy, r0, r1, d, s) {
  const P = [[r0, s - d], [r0, d - s], [r0 + s, d], [r1 - s, d], [r1, d - s], [r1, s - d], [r1 - s, -d], [r0 + s, -d]], N = 52, p = [], n = [];
  for (let e = 0; e < 8; e++) { const A = P[e], B = P[(e + 1) % 8], l = Math.hypot(B[0] - A[0], B[1] - A[1]), nr = (A[1] - B[1]) / l, nz = (B[0] - A[0]) / l;
    for (let i = 0; i < N; i++) for (const [j, q] of [[i, A], [i, B], [i + 1, A], [i + 1, A], [i, B], [i + 1, B]]) { const a = j / N * Math.PI * 2, x = Math.cos(a), y = Math.sin(a); p.push(x * q[0], y * q[0], q[1]); n.push(x * nr, y * nr, nz); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); b.add(g, col, [0, cy, 0], 1, [0, 0, 0], 0, la); g.dispose();
}
// vnútorná obruč v štýle kultúry: Egypt zlato a lazurit so slnečnými kotúčmi, Grécko mramor s meandrom, Rím bronz s vavrínom
function obruc(b, R, cy, akt) {
  const [zaklad, la, ozd, vlo] = [['#c99a3a', LM.metal, '#24479a', '#2f9c94'], ['#d9d3c4', LM.stone, '#8a5f24', '#2c5f8a'], ['#8d5f30', LM.metal, '#d6ad4e', '#8a1f18']][akt] || ['#c99a3a', LM.metal, '#24479a', '#2f9c94'];
  const D = .295 * R; pas(b, zaklad, la, cy, .85 * R, 1.035 * R, D, .028 * R); pas(b, zaklad, la, cy, 1.0 * R, 1.1 * R, .17 * R, .02 * R);
  for (const s of [1]) { // reliéfy len na čele: kamera sa na bránu pozerá stále spredu, zadná strana je hladká
    // prvok na čele obruče: uhol a, posun po obvode t, od stredu r, rozmer (po obvode, naprieč)
    const k = (col, a, t, r, w, h, rot = 0, geo = box(), v = .024) => b.add(geo, col, [Math.cos(a) * r * R - Math.sin(a) * t * R, cy + Math.sin(a) * r * R + Math.cos(a) * t * R, s * D], [w * R, h * R, v * R * 2], [0, 0, a - Math.PI / 2 + rot]);
    const disk = (col, a, r, d, v = .03) => b.add(lacne.d || (lacne.d = new T.CylinderGeometry(.5, .5, 1, 10).toNonIndexed()), col, [Math.cos(a) * r * R, cy + Math.sin(a) * r * R, s * D], [d * R, v * R * 2, d * R], [Math.PI / 2, 0, 0]);
    if (akt === 1) for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; // meandrový kľúč
      for (const [t, r, w, h] of [[0, .892, .25, .018], [-.092, .94, .02, .11], [-.012, .986, .17, .02], [.064, .952, .02, .07], [.018, .922, .1, .02], [-.024, .937, .02, .035]]) k(ozd, a, t, r, w, h); }
    else if (akt === 2) { for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2; for (const q of [1, -1]) k(ozd, a, 0, .942 + q * .032, .13, .046, -q * .55, oct(), .034); }
      for (let i = 0; i < 4; i++) { disk(ozd, i * Math.PI / 2, .942, .17, .034); disk(vlo, i * Math.PI / 2, .942, .09, .048); } }
    else for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; for (const [t, col] of [[-.07, ozd], [0, vlo], [.07, ozd]]) k(col, a, t, .942, .046, .13);
      const m = a + Math.PI / 16; disk(zaklad, m, .942, .12, .04); disk('#b5481e', m, .942, .065, .055); }
  }
}

// hladina: polárna mriežka jednotkového polomeru; výšku rátajú oba shadery, normálu fragment
const HG = (() => {
  const K = 18, S = 56, p = [], ix = [];
  for (let i = 0; i <= K; i++) for (let j = 0; j <= S; j++) { const r = i / K, a = j / S * Math.PI * 2; p.push(Math.cos(a) * r, Math.sin(a) * r, 0); }
  for (let i = 0; i < K; i++) for (let j = 0; j < S; j++) { const c = i * (S + 1) + j, d = c + S + 1; ix.push(c, d, c + 1, d, d + 1, c + 1); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.boundingSphere = new T.Sphere(new T.Vector3(), 2.2); return g;
})();
// age = vek od otvorenia (s): hladina sa rozleje z bodu, vyšplechne dopredu a upokojí sa
const VS = `uniform float t,age; varying vec2 p; varying vec3 vp,ex,ey,ez;
void main(){p=position.xy; float r=length(p),o=1.-exp(-age*7.)*cos(age*11.); vec3 q=vec3(p*o,0.);
 float k=clamp(age/.85,0.,1.),m=(1.-r*r); q.z=m*m*(sin(k*3.14159)*(1.-k)*2.3+.04*sin(t*1.7+p.x*4.)*sin(t*1.3+p.y*5.))+m*sin(age*19.-r*7.)*exp(-age*3.)*.16;
 ex=normalize(mat3(modelViewMatrix)*vec3(1,0,0)); ey=normalize(mat3(modelViewMatrix)*vec3(0,1,0)); ez=normalize(mat3(modelViewMatrix)*vec3(0,0,1));
 vec4 v=modelViewMatrix*vec4(q,1.); vp=v.xyz; gl_Position=projectionMatrix*v;}`;
const FS = `uniform float t,age,lo,uex; uniform vec3 c,rip[4]; uniform sampler2D tS; uniform vec2 rs; varying vec2 p; varying vec3 vp,ex,ey,ez;
float h2(vec2 a){return fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 a){vec2 i=floor(a),f=fract(a); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float H(vec2 q){return vn(q*2.6+vec2(t*.45,-t*.7))+.5*vn(q*5.7+vec2(-t*.9,-t*.35))+.22*sin(length(q)*17.-t*3.2);}
void main(){float r=length(p); if(r>1.)discard;
 float e=.04,h=H(p); vec2 g=vec2(H(p+vec2(e,0.))-h,H(p+vec2(0.,e))-h)/e*.085;
 for(int i=0;i<4;i++){float a=t-rip[i].z; if(a>0.&&a<2.2){vec2 d=p-rip[i].xy; float l=length(d)+1e-4,x=l-a*.85; g+=d/l*cos(x*26.)*exp(-x*x*28.)*exp(-a*1.5)*.85;}}
 g+=p/(r+1e-4)*cos(r*15.-age*13.)*exp(-age*2.2)*1.1*step(.001,r);
 vec3 n=normalize(ez-ex*g.x-ey*g.y),V=normalize(-vp); if(dot(n,V)<0.)n=reflect(n,V);
 float fr=pow(1.-clamp(dot(n,V),0.,1.),3.);
 float a1=vn(p*3.3+g*.9+vec2(t*.3,-t*.55)),a2=vn(p*4.1-g*.7+vec2(-t*.5,-t*.2)+a1*1.3);
 float zily=pow(max(0.,1.-abs(a1-a2)*3.4),6.);
 float ch=max(c.r,max(c.g,c.b)); vec3 cc=c/ch;
 vec3 col; float al;
 vec3 voda=mix(cc*cc*.2,cc*.5,smoothstep(.2,1.,r)+(h-.9)*.45);
 if(lo<.5){vec2 u=gl_FragCoord.xy/rs+(n.xy-ez.xy)*vec2(rs.y/rs.x,1.)*.11*(1.-r*r*r);
  vec3 za=min(texture2D(tS,clamp(u,vec2(.002),vec2(.998))).rgb*uex,vec3(3.));
  za=mix(za,vec3(dot(za,vec3(.3,.55,.15))),.12);
  col=mix(za*(cc*.45+.6),voda,.07+.38*smoothstep(.4,.95,r)); al=.985;}
 else{col=voda*1.1; al=.6+.18*r;}
 col+=cc*zily*(.25+.6*r)+vec3(1.)*zily*zily*.22;
 col+=(cc*.7+.12)*fr*1.3;
 vec3 L=normalize(vec3(-.35,.6,.7)); col+=vec3(1.)*pow(max(dot(reflect(-V,n),L),0.),30.)*.9;
 float okraj=smoothstep(.8,.97,r+(vn(p*9.+vec2(t*1.4,t))-.5)*.12); col=mix(col,cc*1.15+.22,okraj*.8);
 col+=(cc*.9+.15)*exp(-age*4.5)*.9;
 gl_FragColor=vec4(col,al*(1.-smoothstep(.965,1.,r))*smoothstep(0.,.08,age));}`;

// hranol z mnohouholníka v rovine xy (vrcholy [x, y], vejár z prvého), polhrúbka d okolo z, skos s prednej a zadnej hrany
function hranol(b, col, la, pts, d, s = 0, z = 0) {
  let A = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; A += p[0] * q[1] - q[0] * p[1]; }); if (A < 0) pts = [pts[0], ...pts.slice(1).reverse()];
  const n = pts.length, cx = pts.reduce((v, p) => v + p[0], 0) / n, cy = pts.reduce((v, p) => v + p[1], 0) / n, P = [];
  const vnutri = pts.map(([x, y]) => { const l = Math.hypot(x - cx, y - cy) || 1, k = Math.max(0, 1 - s * 1.4 / l); return [cx + (x - cx) * k, cy + (y - cy) * k]; });
  const tri = (a, b2, c) => P.push(...a, ...b2, ...c);
  for (let i = 1; i < n - 1; i++) { tri([...vnutri[0], z + d], [...vnutri[i], z + d], [...vnutri[i + 1], z + d]); tri([...vnutri[0], z - d], [...vnutri[i + 1], z - d], [...vnutri[i], z - d]); }
  for (let i = 0; i < n; i++) { const j = (i + 1) % n;
    for (const [A0, B0, A1, B1] of [[[...pts[i], z + d - s], [...pts[j], z + d - s], [...vnutri[i], z + d], [...vnutri[j], z + d]], [[...pts[i], z - d + s], [...pts[j], z - d + s], [...pts[i], z + d - s], [...pts[j], z + d - s]], [[...vnutri[i], z - d], [...vnutri[j], z - d], [...pts[i], z - d + s], [...pts[j], z - d + s]]]) { tri(A0, B0, A1); tri(A1, B0, B1); }
  }
  hotova(b, P, col, la);
}
// zoznam trojuholníkov s plochými normálami do skladača
function hotova(b, P, col, la, glow = 0) {
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); b.add(g, col, [0, 0, 0], 1, [0, 0, 0], glow, la); g.dispose();
}
// žliabkovaný driek stĺpa
function driek(b, col, x, y0, y1, r0, r1) {
  const N = 32, P = [], q = (i, t) => { const a = i / N * PI * 2, r = (r0 + (r1 - r0) * t) * (i % 2 ? .87 : 1); return [x + Math.cos(a) * r, y0 + (y1 - y0) * t, -Math.sin(a) * r]; };
  for (let i = 0; i < N; i++) P.push(...q(i, 0), ...q(i + 1, 0), ...q(i, 1), ...q(i, 1), ...q(i + 1, 0), ...q(i + 1, 1));
  hotova(b, P, col, LM.stone);
}
const kvader = (b, col, x, y, w, h, d, s = .03, la = LM.stone, z = 0) => hranol(b, col, la, [[x - w / 2, y - h / 2], [x + w / 2, y - h / 2], [x + w / 2, y + h / 2], [x - w / 2, y + h / 2]], d, Math.min(s, w * .2, h * .2), z);
const kotuc = (b, col, x, y, z, r, h, la = LM.metal, glow = 0) => b.add(lacne.k || (lacne.k = new T.CylinderGeometry(.5, .5, 1, 10).toNonIndexed()), col, [x, y, z], [r * 2, h, r * 2], [PI / 2, 0, 0], glow, la);

// ----- Egypt: skosený pylón s rímsou, okrídleným slnkom a kobrami, po stranách obelisky -----
function egypt(b, R, cy, th, c) {
  const piesok = farba('#d8b276', th.wall, .28), tmavy = farba('#a57c48', th.wall, .35), zlato = '#d9a93c', lazur = '#23439a', tyrkys = '#2f9c94', cerven = '#a8401e';
  const d = .2 * R, k = 1.02 * R, hore = 2.16 * R, wd = 1.55 * R, wh = 1.3 * R, xs = (y) => wd + (wh - wd) * y / hore;
  for (const s of [1, -1]) hranol(b, piesok, LM.stone, [[s * k, 0], [s * wd, 0], [s * wh, hore], [s * k, hore]], d, .035 * R);
  kvader(b, piesok, 0, (cy + k + hore) / 2, 2 * k, hore - cy - k, d, 0); kvader(b, tmavy, 0, (cy - k) / 2, 2 * k, cy - k, d, 0);
  for (const sx of [1, -1]) for (const sy of [1, -1]) { const l = [[sx * k, cy + sy * k]]; for (let i = 0; i <= 8; i++) { const a = i / 8 * PI / 2; l.push([sx * k * Math.cos(a), cy + sy * k * Math.sin(a)]); } hranol(b, piesok, LM.stone, l, d * .985); }
  for (const s of [1, -1]) { const dx = s * (wh - wd), l = Math.hypot(dx, hore); for (const z of [-d, d]) b.add(cyl(1, 10), tmavy, [s * (wd + wh) / 2, hore / 2, z], [.11 * R, l, .11 * R], [0, 0, Math.atan2(-dx, hore)], 0, LM.stone); }
  b.add(cyl(1, 10), zlato, [0, hore + .04 * R, 0], [.12 * R, wh * 2.1, d * 2.3], [0, 0, PI / 2], 0, LM.metal);
  // vydutá rímsa s farebnými pásikmi a doskou
  const y0 = hore + .08 * R, rims = [[-.34, .3], [-.34, .26], [-.24, .11], [-.2, 0], [.2, 0], [.24, .11], [.34, .26], [.34, .3]].map(([x, y]) => [x * R, y * R]);
  const M = b.m; b.m = M.clone().multiply(new T.Matrix4().makeTranslation(0, y0, 0)).multiply(new T.Matrix4().makeRotationY(PI / 2)); hranol(b, piesok, LM.stone, rims, wh * 1.08); b.m = M;
  for (let i = -10; i <= 10; i++) for (const s of [1, -1]) b.add(box(), [lazur, zlato, cerven, zlato][(i + 12) % 4], [i * wh * .1, y0 + .15 * R, s * .262 * R], [.075 * R, .25 * R, .03 * R], [s * .56, 0, 0]);
  kvader(b, tmavy, 0, y0 + .34 * R, wh * 2.24, .08 * R, .36 * R, .02 * R);
  // kobry so slnečnými kotúčmi
  for (let i = -3; i <= 3; i++) { const x = i * .34 * R, y = y0 + .38 * R; b.add(cone(5), zlato, [x, y + .09 * R, 0], [.13 * R, .2 * R, .2 * R], [0, 0, 0], 0, LM.metal); b.add(gula(), zlato, [x, y + .17 * R, 0], [.15 * R, .14 * R, .07 * R], [0, 0, 0], 0, LM.metal); kotuc(b, cerven, x, y + .29 * R, 0, .055 * R, .05 * R, -1); }
  for (const s of [1]) {
    const z = s * (d + .012 * R), y = 2.02 * R; // okrídlené slnko na preklade
    kotuc(b, zlato, 0, y, s * .3 * R, .14 * R, .05 * R); kotuc(b, cerven, 0, y, s * .33 * R, .08 * R, .03 * R);
    for (const q of [1, -1]) for (let i = 0; i < 7; i++) { const x = q * (.17 + i * .145) * R; b.add(box(), i % 2 ? lazur : zlato, [x, y + (.035 - i * .004) * R, z], [.14 * R, .07 * R, .04 * R], [0, 0, q * .1]); b.add(box(), i % 2 ? tyrkys : lazur, [x, y - (.045 + i * .002) * R, z - s * .004 * R], [.1 * R, (.11 - i * .009) * R, .035 * R], [0, 0, q * .35]); }
    // hieroglyfy v stĺpcoch na pylónoch
    for (const q of [1, -1]) for (let i = 0; i < 9; i++) { const y = (.34 + i * .17) * R, x = q * 1.24 * R * (1 - i * .006), f = [lazur, cerven, tmavy, tyrkys][(i * 3 + (q > 0)) % 4], zz = s * (d + .008 * R);
      if (i % 4 === 0) { kotuc(b, f, x, y, zz, .05 * R, .03 * R, -1); b.add(box(), f, [x, y - .07 * R, zz], [.13 * R, .022 * R, .03 * R]); }
      else if (i % 4 === 1) for (let j = 0; j < 3; j++) b.add(box(), f, [x + (j - 1) * .045 * R, y, zz], [.022 * R, .12 * R, .03 * R], [0, 0, .15]);
      else if (i % 4 === 2) { b.add(prsten(.14), f, [x, y + .02 * R, zz], [.09 * R, .09 * R, .05 * R]); b.add(box(), f, [x, y - .05 * R, zz], [.025 * R, .08 * R, .03 * R]); }
      else { b.add(oct(), f, [x, y, zz], [.16 * R, .09 * R, .06 * R]); b.add(box(), f, [x, y - .06 * R, zz], [.12 * R, .02 * R, .03 * R]); } }
    for (const q of [1, -1]) kvader(b, lazur, q * 1.24 * R, .2 * R, .3 * R, .06 * R, .006 * R, 0, -1, s * (d + .008 * R));
  }
  for (const s of [1, -1]) { // obelisky
    const x = s * 1.84 * R; kvader(b, tmavy, x, .14 * R, .4 * R, .28 * R, .2 * R, .03 * R); hranol(b, piesok, LM.stone, [[x - .13 * R, .28 * R], [x + .13 * R, .28 * R], [x + .085 * R, 1.55 * R], [x - .085 * R, 1.55 * R]], .11 * R, .025 * R);
    b.add(cone(4), zlato, [x, 1.68 * R, 0], [.24 * R, .26 * R, .3 * R], [0, PI / 4, 0], .35, LM.metal);
    for (let i = 0; i < 5; i++) for (const q of [1, -1]) b.add(i % 2 ? box() : oct(), c, [x, (.55 + i * .2) * R, q * .115 * R], [.07 * R, .07 * R, .02 * R], [0, 0, 0], 1.6);
  }
  return 2.98 * R;
}
// ----- Grécko: biely chrámový portál, iónske stĺpy, trabeácia, štít s akrotériami, olivové vetvy -----
function grecko(b, R, cy, th, c) {
  const mramor = farba('#e6e1d4', th.wall, .16), tien = farba('#bdb6a8', th.wall, .28), bronz = '#8a5f24', modra = '#2c5f8a', list = '#5f7d38', list2 = '#8aa055';
  kvader(b, tien, 0, .06 * R, 3.6 * R, .12 * R, .46 * R, .03 * R); kvader(b, mramor, 0, .16 * R, 3.3 * R, .1 * R, .36 * R, .03 * R);
  for (const s of [1, -1]) { const x = s * 1.36 * R;
    kvader(b, tien, x, .27 * R, .44 * R, .12 * R, .22 * R); b.add(prsten(.16), mramor, [x, .36 * R, 0], [.36 * R, .36 * R, .5 * R], [PI / 2, 0, 0], 0, LM.stone);
    driek(b, mramor, x, .35 * R, 2.03 * R, .17 * R, .14 * R);
    kvader(b, mramor, x, 2.08 * R, .4 * R, .1 * R, .19 * R);
    for (const q of [1, -1]) { kotuc(b, mramor, x + q * .2 * R, 2.05 * R, 0, .1 * R, .4 * R, LM.stone); for (const z of [1, -1]) { b.add(prsten(.14), bronz, [x + q * .2 * R, 2.05 * R, z * .205 * R], [.12 * R, .12 * R, .08 * R], [0, 0, 0], 0, LM.metal); kotuc(b, bronz, x + q * .2 * R, 2.05 * R, z * .21 * R, .022 * R, .03 * R); } }
    kvader(b, mramor, x, 2.16 * R, .5 * R, .07 * R, .23 * R);
  }
  kvader(b, mramor, 0, 2.26 * R, 3.24 * R, .13 * R, .22 * R); kvader(b, tien, 0, 2.39 * R, 3.2 * R, .13 * R, .19 * R, 0);
  for (let i = -7; i <= 7; i++) for (const s of [1]) for (let j = -1; j <= 1; j++) b.add(box(), modra, [(i * .215 + j * .04) * R, 2.39 * R, s * .2 * R], [.028 * R, .12 * R, .024 * R]);
  kvader(b, mramor, 0, 2.49 * R, 3.44 * R, .08 * R, .28 * R, .025 * R);
  const y = 2.53 * R; hranol(b, tien, LM.stone, [[-1.6 * R, y], [1.6 * R, y], [0, y + .5 * R]], .15 * R);
  for (const s of [1, -1]) { const l = Math.hypot(1.66, .52) * R, a = Math.atan2(.52, 1.66); b.add(box(), mramor, [s * .83 * R, y + .29 * R, 0], [l, .09 * R, .44 * R], [0, 0, -s * a], 0, LM.stone);
    kotuc(b, bronz, 0, y + .2 * R, s * .16 * R, .13 * R, .05 * R); kotuc(b, modra, 0, y + .2 * R, s * .19 * R, .06 * R, .03 * R); }
  for (const [x, yy, k] of [[0, y + .55 * R, 1], [-1.62 * R, y + .06 * R, .75], [1.62 * R, y + .06 * R, .75]]) for (let i = -3; i <= 3; i++) { const a = i * .38; b.add(oct(), bronz, [x + Math.sin(a) * .13 * R * k, yy + Math.cos(a) * .13 * R * k, 0], [.08 * R * k, (.3 - Math.abs(i) * .035) * R * k, .1 * R], [0, 0, -a], .15, LM.metal); }
  // olivové vetvy cez obruč a brečtan po stĺpe
  const listok = (x, yy, z, a, i) => b.add(oct(), i % 3 ? list : list2, [x, yy, z], [.13 * R, .05 * R, .03 * R], [0, i * .7 % .6 - .3, a]);
  for (const s of [1, -1]) for (const z of [1, -1]) for (let i = 0; i < 16; i++) { const a = PI / 2 + s * (.12 + i * .052), r = (1.135 + (i % 2) * .05) * R; listok(Math.cos(a) * r, cy + Math.sin(a) * r, z * .14 * R, a + PI / 2 + (i % 2 ? .6 : -.6), i); }
  for (let i = 0; i < 46; i++) { const t = i / 46, a = t * 13, r = .185 * R - t * .02 * R; listok(-1.36 * R + Math.cos(a) * r, (.35 + t * 1.35) * R, Math.sin(a) * r, i * 1.7, i); }
  for (const s of [1, -1]) { b.add(oct(), c, [s * 1.36 * R, 2.29 * R, .25 * R], [.1 * R, .1 * R, .06 * R], [0, 0, 0], 1.8); b.add(oct(), c, [s * 1.36 * R, 2.29 * R, -.25 * R], [.1 * R, .1 * R, .06 * R], [0, 0, 0], 1.8); }
  return 3.22 * R;
}
// ----- Rím: tehlový a travertínový oblúk s klenákmi, bronzové nity, orol na svorníku, zástavy SPQR -----
const PISMO = { S: '111100111001111', P: '111101111100100', Q: '111101101111001', R: '111101110101101' };
function rim(b, R, cy, th, c, prid) {
  const trav = farba('#d2c3a2', th.wall, .24), tehla = farba('#9c4a32', th.wall, .2), malta = farba('#8d7b66', th.wall, .4), bronz = '#8d5f30', zlato = '#d6ad4e', cerven = '#8a1f18';
  const d = .2 * R, k = 1.02 * R, r1 = 1.5 * R;
  // podklad s okrúhlym otvorom, na ňom klenáky
  const N = 24; for (let i = 0; i < N; i++) { const a = i / N * PI * 2, e = (i + 1) / N * PI * 2, v = (q) => { const x = Math.cos(q), y = Math.sin(q), m = y >= 0 ? r1 * .97 : Math.min(r1 * .97 / Math.max(Math.abs(x), 1e-3), (cy - .02) / Math.max(-y, 1e-3)); return [x * m, cy + y * m]; };
    hranol(b, malta, LM.stone, [[Math.cos(a) * k, cy + Math.sin(a) * k], v(a), v(e), [Math.cos(e) * k, cy + Math.sin(e) * k]], .15 * R); }
  for (let i = 0; i < 13; i++) { if (i === 6) continue; const a = i / 13 * PI + .012, e = (i + 1) / 13 * PI - .012, l = [], ro = (i % 2 ? r1 : r1 * .965);
    for (const [r, q] of [[1.07 * R, a], [ro, a], [ro, (a + e) / 2], [ro, e], [1.07 * R, e]]) l.push([Math.cos(q) * r, cy + Math.sin(q) * r]);
    hranol(b, i % 2 ? tehla : trav, LM.stone, l, d * (i % 2 ? .95 : 1.05), .03 * R); }
  const a = PI * 6 / 13, e = PI * 7 / 13; hranol(b, trav, LM.stone, [[Math.cos(a) * 1.04 * R, cy + Math.sin(a) * 1.04 * R], [Math.cos(a) * 1.7 * R, cy + Math.sin(a) * 1.7 * R], [Math.cos(e) * 1.7 * R, cy + Math.sin(e) * 1.7 * R], [Math.cos(e) * 1.04 * R, cy + Math.sin(e) * 1.04 * R]], .3 * R, .045 * R);
  for (const s of [1, -1]) {
    const n = 7, h = (cy - .12 * R) / n; for (let j = 0; j < n; j++) kvader(b, j % 2 ? tehla : trav, s * (1.295 + (j % 2 ? -.015 : .015)) * R, (j + .5) * h, (j % 2 ? .43 : .5) * R, h - .018 * R, d * (j % 2 ? .97 : 1.08), .022 * R);
    kvader(b, trav, s * 1.3 * R, cy - .06 * R, .62 * R, .13 * R, .3 * R, .035 * R); kvader(b, trav, s * 1.33 * R, .08 * R, .7 * R, .16 * R, .34 * R, .035 * R);
    // zástava so SPQR
    const x = s * 1.93 * R, z = 0; kvader(b, trav, x, .1 * R, .3 * R, .2 * R, .16 * R);
    b.add(cyl(1, 8), bronz, [x, 1.35 * R, z], [.07 * R, 2.3 * R, .07 * R], [0, 0, 0], 0, LM.metal); b.add(cyl(1, 8), bronz, [x, 2.22 * R, z], [.055 * R, .66 * R, .055 * R], [0, 0, PI / 2], 0, LM.metal);
    kvader(b, cerven, x, 1.77 * R, .58 * R, .86 * R, .045 * R, .01 * R, LM.cloth); for (const [yy, hh] of [[2.14, .045], [1.39, .045]]) kvader(b, zlato, x, yy * R, .6 * R, hh * R, .055 * R, 0, LM.metal);
    for (let i = -2; i <= 2; i++) b.add(cone(5), zlato, [x + i * .12 * R, 1.29 * R, 0], [.08 * R, .13 * R, .08 * R], [PI, 0, 0], 0, LM.metal);
    for (const q of [1, -1]) [...'SPQR'].forEach((pis, i) => { const ox = (i % 2 ? .12 : -.12) * q, oy = i < 2 ? 1.95 : 1.62; for (let j = 0; j < 15; j++) if (PISMO[pis][j] === '1') b.add(box(), zlato, [x + (ox + (j % 3 - 1) * .055 * q) * R, (oy - (Math.floor(j / 3) - 2) * .055) * R, q * .052 * R], [.056 * R, .056 * R, .014 * R]); });
    kotuc(b, zlato, x, 2.52 * R, 0, .11 * R, .06 * R); b.add(prsten(.12), zlato, [x, 2.52 * R, 0], [.32 * R, .32 * R, .25 * R], [0, 0, 0], 0, LM.metal); b.add(oct(), c, [x, 2.73 * R, 0], [.13 * R, .24 * R, .13 * R], [0, 0, 0], 1.8);
    // nity na bronzovej obruči
    if (s > 0) for (let i = 0; i < 24; i++) { const q = i / 24 * PI * 2; for (const r of [.885, 1.0]) b.add(oct(), zlato, [Math.cos(q) * r * R, cy + Math.sin(q) * r * R, s * .3 * R], [.055 * R, .055 * R, .04 * R]); }
  }
  // orol s roztiahnutými krídlami na svorníku
  const y = cy + 1.7 * R, o = (geo, p, sz, r = [0, 0, 0]) => b.add(geo, zlato, [p[0] * R, y + p[1] * R, p[2] * R], sz.map(v => v * R), r, 0, LM.metal);
  o(box(), [0, .03, 0], [.34, .08, .26]); o(gula(), [0, .22, 0], [.24, .36, .22]); o(gula(), [0, .46, .03], [.15, .15, .15]); o(cone(5), [0, .44, .13], [.06, .12, .06], [PI / 2 + .5, 0, 0]);
  for (const s of [1, -1]) for (let i = 0; i < 7; i++) o(oct(), [s * (.14 + i * .085), .3 + i * .045, -.01 * (i % 2)], [.13, .5 - i * .03, .07], [0, 0, -s * (.35 + i * .13)]);
  if (prid === 14) for (const s of [1, -1]) { const x = s * 1.33 * R, yy = cy + .62 * R; for (const z of [1, -1]) { b.add(prsten(.11), bronz, [x, yy, z * .25 * R], [.5 * R, .5 * R, .3 * R], [0, 0, 0], 0, LM.metal); for (let i = 0; i < 10; i++) { const q = i / 10 * PI * 2; b.add(box(), bronz, [x + Math.cos(q) * .3 * R, yy + Math.sin(q) * .3 * R, z * .25 * R], [.09 * R, .07 * R, .05 * R], [0, 0, q]); } for (let i = 0; i < 2; i++) b.add(box(), zlato, [x, yy, z * .25 * R], [.44 * R, .04 * R, .03 * R], [0, 0, i * PI / 2 + .4]); } }
  if (prid === 10) for (let i = 0; i < 22; i++) { const s = i % 2 ? 1 : -1, x = s * (1.05 + (i * .37) % 1) * R; b.add(lacne.p || (lacne.p = new T.IcosahedronGeometry(.5, 0)), farba('#6a625c', '#2a2624', (i % 5) / 5), [x, .03 * R, ((i * .61) % 1 - .5) * R], [(.4 + (i % 3) * .14) * R, (.13 + (i % 4) * .04) * R, .36 * R], [0, i, 0], 0, LM.stone); }
  return cy + 2.3 * R;
}
// ----- podsvetie (Brány Hádu): balvanový prstenec, zlomené stĺpy a lebky -----
function podsvetie(b, R, cy, th, c) {
  const skala = farba(th.wall, '#22242c', .45), tmavy = farba('#8d8a94', th.wall, .5), kost = '#c8bfa6';
  kamene().forEach((k, i) => b.add(k.g, farba(skala, '#000000', (i % 5) * .07), [0, cy, 0], [R * 1.06, R * 1.06, R * 1.35], [0, 0, 0], 0, LM.stone));
  for (const s of [1, -1]) { const x = s * 1.7 * R, h = (s > 0 ? 1.9 : 1.2) * R;
    kvader(b, skala, x, .1 * R, .46 * R, .2 * R, .23 * R); driek(b, tmavy, x, .2 * R, h, .16 * R, .14 * R); b.add(cone(5), tmavy, [x - .03 * R, h + .09 * R, 0], [.25 * R, .24 * R, .25 * R], [0, 0, .25], 0, LM.stone);
    b.add(oct(), c, [x, h + .36 * R, 0], [.17 * R, .34 * R, .17 * R], [0, 0, 0], 2.6);
    for (let i = 0; i < 5; i++) { const px = s * (1.2 + (i % 3) * .2) * R, z = (i % 2 ? .34 : -.3) * R; b.add(gula(), kost, [px, .09 * R, z], [.17 * R, .16 * R, .17 * R], [0, 0, 0], 0, LM.bone); for (const q of [1, -1]) b.add(gula(), '#14100c', [px + q * .035 * R, .1 * R, z + .075 * R], .04 * R); }
    for (let i = 0; i < 6; i++) b.add(prsten(.2), '#4a4a52', [s * (1.55 - i * .085) * R, (h / R - .25 - i * .1) * R, .17 * R], .12 * R, [i % 2 ? PI / 2 : 0, 0, .8 * s], 0, LM.metal);
  }
  return cy + 1.35 * R;
}

// celá stavba brány ako jedna sieť; pre tú istú tému sa postaví raz
function stavba(view, kind, th, c, akt, z) {
  const prid = z === 8 || z === 10 || z === 14 ? z : 0, key = [kind, th.wall, c, akt, prid].join('|'), m = view.brG || (view.brG = new Map()); let q = m.get(key); if (q) return q;
  const wp = kind === 'wp', R = kind === 'exit' ? 1.95 : 1.45, cy = R * 1.06, zz = wp ? -.9 : 0, rot = wp ? 0 : PI / 4, b = new PB();
  if (wp) {
    b.add(cyl(.93, 20), th.wall, [0, .08, 0], [4.6, .16, 4.6], [0, 0, 0], 0, LM.stone); b.add(cyl(.95, 20), th.wall, [0, .18, 0], [3.3, .08, 3.3], [0, 0, 0], 0, LM.stone);
    for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; b.add(box(), c, [Math.sin(a) * 1.85, .19, Math.cos(a) * 1.85], [.18, .08, .5], [0, a, 0], 2.2); }
  }
  b.m = new T.Matrix4().makeTranslation(0, 0, zz).multiply(new T.Matrix4().makeRotationY(rot));
  obruc(b, R, cy, prid === 8 ? 1 : akt); let top;
  // vsadené svietiace drahokamy vo farbe brány
  for (const s of [1, -1]) for (let i = 0; i < 4; i++) { const a = PI / 4 + i * PI / 2; b.add(oct(), c, [Math.cos(a) * .945 * R, cy + Math.sin(a) * .945 * R, s * .33 * R], [.09 * R, .09 * R, .07 * R], [0, 0, 0], 1.8); }
  top = prid === 8 ? podsvetie(b, R, cy, th, c) : akt === 1 ? grecko(b, R, cy, th, c) : akt === 2 ? rim(b, R, cy, th, c, prid) : egypt(b, R, cy, th, c);
  b.m = null; q = { geo: b.geo(), R, cy, z: zz, rot, lh: top + (wp ? 2.1 : 1) }; m.set(key, q); return q;
}
// vizuál brány pre predmet použitia u (wp, portal, exit); vráti skupinu, hladina sa kreslí vo vrstve účinkov, aby videla obraz sveta
export function brana(view, u, th, c, mat, akt, z) {
  const o = new T.Group(), q = stavba(view, u.kind, th, c, akt, z), { R, cy, rot } = q, zz = q.z; u.lh = q.lh;
  view.brF = view.brF || entMat(0, 0, true); // materiál sveta: čo zakryje hrdinu, to presvitá
  const telo = new T.Mesh(q.geo, view.brF); telo.castShadow = telo.receiveShadow = true; o.add(telo);
  const pm = new T.ShaderMaterial({ transparent: true, depthWrite: false, side: T.DoubleSide, vertexShader: VS, fragmentShader: FS, uniforms: { t: { value: 0 }, age: { value: 0 }, lo: { value: 0 }, c: { value: new T.Color(c) }, rip: { value: [0, 1, 2, 3].map(() => new T.Vector3(0, 0, -99)) }, tS: { value: view.ly.s.texture }, rs: GX.rs, uex: view.ly.m.uniforms.ex } });
  view.brM = view.brM || pm; // prvý materiál sa nikdy neuvoľní, preložený shader tak vydrží
  const hl = new T.Mesh(HG, pm); hl.scale.setScalar(R * .92); hl.visible = false; view.sf.add(hl);
  o.addEventListener('removed', () => { view.sf.remove(hl); if (pm !== view.brM) pm.dispose(); });
  o.userData.br = { hl, pm, R, cy, z: zz, rot, i: 0, next: 0, px: 0, pz: 0, c: new T.Color(c) };
  return o;
}
// pod načítacou obrazovkou: postaví všetky tri druhy brán zóny a jednu nechá v zábere, aby sa shadery preložili dopredu; vráti upratanie
export function zohrejBranu(view, g) {
  const akt = g.hero.act, z = g.w.town ? -1 : g.w.z, th = g.L.th, p = g.p, W = th.wall;
  if (view.brG) for (const [k, q] of view.brG) if (!k.includes('|' + W + '|')) { q.geo.dispose(); view.brG.delete(k); }
  stavba(view, 'wp', th, th.torch, akt, z); stavba(view, 'exit', th, 0xffc860, akt, z);
  const o = brana(view, { kind: 'portal' }, th, 0x5aa8ff, null, akt, z), q = o.userData.br;
  o.position.set(p.x, p.y, p.z); q.hl.position.set(p.x, p.y + 1.5, p.z); q.hl.visible = true; q.pm.uniforms.age.value = 1; view.sc.add(o);
  return () => view.sc.remove(o);
}
// každú snímku: otvorenie so šplechnutím, vlnky od hrdinu, kvapky
export function tickBrana(view, u, o, g) {
  const q = o.userData.br, t = view.time, p = g.p, hl = q.hl, U = q.pm.uniforms;
  // poloha a smer hladiny vo svete (skupina brány sa po vytvorení ešte natáča)
  const a = o.rotation.y, nx = Math.sin(a + q.rot), nz = Math.cos(a + q.rot), x = o.position.x + Math.sin(a) * q.z, z = o.position.z + Math.cos(a) * q.z, y = o.position.y + q.cy;
  hl.position.set(x + nx * q.R * .17, y, z + nz * q.R * .17); hl.rotation.y = a + q.rot; // hladina bližšie k prednému čelu, aby z obruče nebola misa
  if (q.t0 == null) { if (Math.hypot(u.x - p.x, u.z - p.z) > 15) return; q.t0 = t + .15; }
  const age = t - q.t0; if (age < 0) return;
  const kvapky = (n, v, spread) => { for (let i = 0; i < n; i++) { const b = Math.random() * Math.PI * 2, r = q.R * (.3 + Math.random() * spread), lx = Math.cos(b) * r; view.part(x + nz * lx, y + Math.sin(b) * r, z - nx * lx, { c: q.c, vx: nx * v * (.4 + Math.random()) + nz * Math.cos(b) * v * .5, vz: nz * v * (.4 + Math.random()) - nx * Math.cos(b) * v * .5, vy: Math.sin(b) * v * .5 + Math.random() * 1.5, g: 7, l: .7, s: .14 + Math.random() * .12 }); } };
  if (!hl.visible) { hl.visible = true; kvapky(46, 4.2, .7); }
  U.t.value = t % 600; U.age.value = age; U.lo.value = view.ql > 0 ? 0 : 1;
  const lx = ((p.x - x) * nz - (p.z - z) * nx) / q.R, d = Math.abs((p.x - x) * nx + (p.z - z) * nz), moved = Math.hypot(p.x - q.px, p.z - q.pz) > .02; q.px = p.x; q.pz = p.z;
  if (d < 3.2 && Math.abs(lx) < 2 && t > q.next) { q.next = t + (moved ? .32 : 1.5); U.rip.value[q.i++ & 3].set(Math.max(-.7, Math.min(.7, lx)), Math.max(-.6, Math.min(.5, (p.y + 1 - y) / q.R)), t % 600); }
  if (Math.random() < .18) { const b = Math.random() * Math.PI * 2; view.part(x + nz * Math.cos(b) * q.R * .96 + nx * .1, y + Math.sin(b) * q.R * .96, z - nx * Math.cos(b) * q.R * .96 + nz * .1, { c: q.c, vy: .5, l: 1.1, s: .16 }); }
}
