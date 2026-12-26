// created by Samuel 26.12.2026
// ===== Priestorové účinky: ľadové a kamenné hroty zo zeme a úlomky, ktoré lietajú a odrážajú sa (hotové modely v ucinky3d_data.js) =====
import * as T from 'three';
import { TAU, clamp, hyp } from './util.js'; import { GX } from './gx.js'; import { U3D } from './ucinky3d_data.js';
const GEO = {}, R = Math.random, R2 = () => Math.random() - .5;
const buf = (s) => { const t = atob(s), u = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) u[i] = t.charCodeAt(i); return u.buffer; };
// model s plochými stenami; hroty majú pätu v nule a výšku 1, úlomky sú vycentrované s rozmerom 1
export function u3geo(n) {
  if (GEO[n]) return GEO[n]; const P = new Int16Array(buf(U3D[n][0])), I = new Uint16Array(buf(U3D[n][1])), a = new Float32Array(I.length * 3);
  for (let i = 0; i < I.length; i++) for (let k = 0; k < 3; k++) a[i * 3 + k] = P[I[i] * 3 + k] / 16000;
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); g.computeVertexNormals(); g.setAttribute('uv', new T.BufferAttribute(new Float32Array(I.length * 2), 2)); return GEO[n] = g;
}
// kosť: driek a dve dvojité hlavice
function boneGeo() {
  const p = [], add = (g, x, y, z) => { g = g.toNonIndexed(); g.translate(x, y, z); p.push(...g.attributes.position.array); g.dispose(); };
  add(new T.CylinderGeometry(.075, .065, .78, 6, 1, true), 0, 0, 0); for (const s of [1, -1]) for (const o of [1, -1]) add(new T.IcosahedronGeometry(.105, 0), o * .07, s * .4, 0);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); return g;
}
const NOI = 'float h3(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);} float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}';
// ľad: ploché fazety, lom svetla naznačený žilami hlboko vnútri, svetlý okraj, odlesk a námraza pri päte
const ICEF = `varying vec3 vW,vL,vC; varying float vS; uniform vec3 uS; uniform float uT; ${NOI}
void main(){vec3 n=normalize(cross(dFdx(vW),dFdy(vW))),v=normalize(cameraPosition-vW); if(dot(n,v)<0.)n=-n; float nv=clamp(dot(n,v),0.,1.),fr=pow(1.-nv,2.2),dif=max(dot(n,uS),0.);
 vec3 q=vL*vec3(5.,2.6,5.)+refract(-v,n,.74)*1.9+vS*17.; float a=n3(q),b=n3(q*2.7+4.); float vein=pow(max(0.,1.-abs(a-.5)*3.4),5.),bub=smoothstep(.76,.92,b);
 vec3 deep=vC*vC*vec3(.07,.16,.34), mid=vC*vec3(.3,.62,.92); vec3 o=mix(deep,mid,clamp(dif*.55+vL.y*.45+(a-.5)*.6,0.,1.));
 o+=vC*(vein*.5+bub*.3)*(.35+vL.y); o+=mix(vC,vec3(1.),.55)*fr*.95; float sp=pow(max(dot(reflect(-uS,n),v),0.),28.)+pow(max(dot(reflect(-normalize(vec3(-.6,.55,.2)),n),v),0.),60.)*.8; o+=vec3(.95,.98,1.)*sp*1.3;
 float frost=smoothstep(.34,.02,vL.y+(n3(vL*14.+vS)-.5)*.3); o=mix(o,vec3(.66,.79,.9)*(.55+dif*.5)+vec3(.3)*step(.8,n3(vL*40.)),frost*.85); o+=vC*smoothstep(.72,1.,vL.y)*.28;
 gl_FragColor=vec4(o,clamp(.68+fr*.3+frost*.25+sp,0.,.97));}`;
// kameň: hrubé svetlo, zrno a pri päte žeravé pukliny podľa farby (teplo v alfa farby)
const STNF = `varying vec3 vW,vL,vC; varying float vS,vH; uniform vec3 uS; uniform float uT; ${NOI}
void main(){vec3 n=normalize(cross(dFdx(vW),dFdy(vW))),v=normalize(cameraPosition-vW); if(dot(n,v)<0.)n=-n; float dif=max(dot(n,uS),0.),a=n3(vW*5.),b=n3(vW*17.);
 vec3 o=mix(vec3(.3,.26,.22),vec3(.66,.6,.45),step(vH,-.5))*(.34+dif*.95+max(n.y,0.)*.2)*(.72+a*.4+b*.22); o*=.5+.5*smoothstep(0.,.3,vL.y); float cr=pow(max(0.,1.-abs(n3(vL*vec3(9.,5.,9.)+vS*9.)-.5)*5.),3.);
 o+=vC*max(vH,0.)*(cr*2.1+.18)*smoothstep(.75,0.,vL.y); o+=vec3(.1,.11,.13)*pow(1.-clamp(dot(n,v),0.,1.),3.); gl_FragColor=vec4(o,1.);}`;
// hrot vyrazí zo zeme (s prekmitom), stojí a na konci sa zosype
const VS = `attribute vec4 aT; attribute vec3 aC; uniform float uT; varying vec3 vW,vL,vC; varying float vS,vH;
void main(){float t=uT-aT.x,l=aT.y; if(t<0.||t>l){gl_Position=vec4(2.,2.,2.,1.);return;} float g=min(1.,t/.12),e=(1.-pow(1.-g,3.))*(1.+.22*sin(g*3.1416)),o=smoothstep(l-.16,l,t);
 vec3 p=position; p.y*=e*(1.-o*.75); p.xz*=mix(.4,1.,g)*(1.+o*.25)*(1.-.62*smoothstep(.4,.95,position.y)); vec4 w=modelMatrix*instanceMatrix*vec4(p,1.); vW=w.xyz; vL=position; vC=aC; vS=aT.z; vH=aT.w*(1.-smoothstep(.1,l,t)); gl_Position=projectionMatrix*viewMatrix*w;}`;
// ulomená platňa zo skaly: hranatá (vrcholy zaokrúhlené na mriežku), tenká, hore zošikmená a zúžená
function slabGeo(n) {
  const g = u3geo('rock' + n).clone(), p = g.attributes.position, sk = n % 2 ? 1 : -1;
  for (let i = 0; i < p.count; i++) { const x = Math.round(p.getX(i) * 4.5) / 4.5, y = Math.round(p.getY(i) * 4.5) / 4.5, z = Math.round(p.getZ(i) * 4.5) / 4.5, t = clamp(y + .5, 0, 1.05), k = 1 - .5 * t * t;
    p.setXYZ(i, x * k * 1.05 + sk * t * t * .16, t * (1 + x * sk * .75) - .04, z * k * (n > 1 ? .62 : .4) + x * t * .14); }
  g.computeVertexNormals(); return g;
}
// platne vyrazia zo zeme a na konci sa prepadnú späť
const RVS = `attribute vec4 aT; attribute vec3 aC; uniform float uT; varying vec3 vW,vL,vC; varying float vS,vH;
void main(){float t=uT-aT.x,l=aT.y; if(t<0.||t>l){gl_Position=vec4(2.,2.,2.,1.);return;} float g=min(1.,t/.09),e=(1.-pow(1.-g,3.))*(1.+.16*sin(g*3.1416)),o=smoothstep(l-.35,l,t);
 vec3 p=position; p.y*=e; vec4 w=modelMatrix*instanceMatrix*vec4(p,1.); w.y-=o*o*(length(instanceMatrix[1].xyz)+.1)+(1.-g)*.2; vW=w.xyz; vL=position; vC=aC; vS=aT.z; vH=aT.w*(1.-smoothstep(.15,l,t)); gl_Position=projectionMatrix*viewMatrix*w;}`;
// kameň podlahy: ostré fazety, zrno, svetlé lomové hrany navrchu, hlina pri päte, žeravé švy len pri ohni
const RFS = `varying vec3 vW,vL,vC; varying float vS,vH; uniform vec3 uS; uniform float uT; ${NOI}
void main(){vec3 n=normalize(cross(dFdx(vW),dFdy(vW))),v=normalize(cameraPosition-vW); if(dot(n,v)<0.)n=-n; float dif=max(dot(n,uS),0.),a=n3(vW*4.),b=n3(vW*19.);
 vec3 o=vC*(.26+dif*.85+max(n.y,0.)*.16)*(.7+a*.42+b*.3); o*=1.-.3*step(.68,n3(vW*9.+vS*5.)); vec3 dirt=vC*vec3(.62,.45,.3)*(.45+dif*.5)*(.7+b*.6); o=mix(dirt,o,smoothstep(.08,.3,vL.y+(a-.5)*.35)); o*=.62+.38*smoothstep(-.02,.3,vL.y);
 float cr=pow(max(0.,1.-abs(n3(vL*vec3(6.,4.,6.)+vS*9.)-.5)*6.),3.); o+=vec3(1.,.36,.03)*max(vH,0.)*(cr*2.+.12)*smoothstep(1.,.1,vL.y); gl_FragColor=vec4(o,1.);}`;
// ohnivá guľa (heat 0) a hustá kvapalina (heat 1): tvar sa vlní šumom, farba chladne od žltej po čiernu
const FB = 'float fb(vec3 p){return n3(p)*.55+n3(p*2.3+7.)*.3+n3(p*5.1+3.)*.15;}';
const HEAD = `attribute vec4 aT; attribute vec3 aC; uniform float uT; varying vec3 vW,vL,vC,vN; varying float vS,vU,vH; ${NOI}${FB}
void main(){float u=(uT-aT.x)/aT.y; if(u<0.||u>1.){gl_Position=vec4(2.,2.,2.,1.);return;} vec3 p=position; vS=aT.z*37.; float g=1.-pow(1.-u,3.);`;
const TAIL = ' vec4 w=modelMatrix*instanceMatrix*vec4(p,1.); vW=w.xyz; vL=position; vN=mat3(modelMatrix)*mat3(instanceMatrix)*p; vC=aC; vU=u; vH=aT.w; gl_Position=projectionMatrix*viewMatrix*w;}';
const BVS = HEAD + 'float n=fb(p*2.1+vS+vec3(0.,-u*2.6,u)); p*=(.3+.7*g)*(.45+n*1.15); p.y+=u*u*.55;' + TAIL;
const TVS = HEAD + 'p.y=p.y*(.25+.75*g)+u*.3*(1.-aT.w); p.xz*=(1.-u*.55)*(1.+.5*sin(p.y*13.+vS)); p.x+=sin(p.y*8.+vS+uT*19.)*.11*p.y; p.z+=cos(p.y*6.+vS*2.+uT*15.)*.11*p.y; p.y*=1.-aT.w*smoothstep(.45,1.,u)*.75;' + TAIL;
const RAMP = 'vec3 ramp(float t){vec3 o=mix(vec3(.05,.015,.01),vec3(.4,.035,0.),smoothstep(0.,.3,t)); o=mix(o,vec3(1.,.34,.02),smoothstep(.3,.62,t)); return mix(o,vec3(1.,.82,.34),smoothstep(.68,.98,t));}';
const FH = `varying vec3 vW,vL,vC,vN; varying float vS,vU,vH; uniform vec3 uS; uniform float uT; ${NOI}${FB}${RAMP}
void main(){vec3 n=normalize(cross(dFdx(vW),dFdy(vW))),v=normalize(cameraPosition-vW); if(dot(n,v)<0.)n=-n; float nv=clamp(dot(n,v),0.,1.);
 vec3 liq=vC*(.22+max(dot(n,uS),0.)*.6)+vec3(.8,1.,.7)*pow(max(dot(reflect(-uS,n),v),0.),18.)*.7+vC*pow(1.-nv,2.)*.5;`;
const BFS = FH + ` float k=fb(vL*3.4+vS+vec3(0.,-vU*3.2,vU*1.4)); nv=clamp(dot(normalize(vN),v),0.,1.); float k2=fb(vL*7.5+vS*2.+vec3(0.,-vU*5.,0.)); float t=(k-.5)*2.9+(k2-.5)*1.5+.7+(nv-.55)*1.25-vU*1.05; vec3 o=ramp(t); float a=smoothstep(.05,.5,nv+(k-.5)*1.7+(k2-.5)*.6)*(1.-smoothstep(.62,1.,vU+(k-.5)*.5));
 if(vH>.5){o=liq*(.6+k*.8); a=step(.34+vU*.45,k)*(1.-smoothstep(.8,1.,vU));} if(a<.02)discard; gl_FragColor=vec4(o,a*.97);}`;
const TFS = FH + ` float k=fb(vec3(vL.x*9.,vL.y*4.-uT*7.,vL.z*9.)+vS); float t=1.15-vL.y*.85-vU*.75+(k-.5)*1.2; vec3 o=ramp(t); float a=(1.-smoothstep(.55,1.,vU))*(1.-smoothstep(.3,.95,vL.y+(k-.5)*.9))*.93;
 if(vH>.5){o=liq; a=1.-smoothstep(.75,1.,vU);} if(a<.02)discard; gl_FragColor=vec4(o,a);}`;
// plošné stopy: tenká rázová vlna (heat 0) a vypálená hviezda po blesku (heat 1)
const DVS = HEAD + TAIL;
const DFS = `varying vec3 vW,vL,vC,vN; varying float vS,vU,vH; ${NOI}
void main(){vec2 p=vL.xz; float r=length(p),an=atan(p.y,p.x),u=vU; if(r>1.)discard; vec3 o; float a;
 if(vH<.5){float f=.12+.86*(1.-pow(1.-u,3.)); a=(smoothstep(.028,.004,abs(r-f))+smoothstep(.16,0.,f-r)*step(r,f)*.2)*(1.-u)*.75; o=mix(vC,min(vC*1.7+.12,vec3(1.)),smoothstep(.02,0.,abs(r-f)));}
 else{float j=n3(vec3(r*7.,an*2.,vS))-.5,j2=n3(vec3(r*16.,an*3.,vS+4.))-.5; float ray=pow(abs(cos(an*3.5+j*2.6+j2*1.1+vS)),22.+r*40.)*smoothstep(1.,.35,r+(n3(vec3(cos(an)*3.,sin(an)*3.,vS))-.5)*.8); float m=clamp(max(ray,smoothstep(.34,.08,r+j*.3)),0.,1.);
  float dk=step(1.5,vH),hot=exp(-u*16.)*(1.-dk); o=mix(vec3(.035,.028,.04),vC*1.2+vec3(.25),clamp(hot*m+(1.-dk)*exp(-u*4.)*smoothstep(.55,.85,n3(vec3(p*14.,vS)))*ray,0.,1.)); a=m*.92*(1.-smoothstep(.6,1.,u));}
 if(a<.02)discard; gl_FragColor=vec4(o,clamp(a,0.,.95));}`;
// strela z ľadu: to isté sklo, bez rastu
const PVS = 'uniform vec3 uC; varying vec3 vW,vL,vC; varying float vS; void main(){vec4 w=modelMatrix*instanceMatrix*vec4(position,1.); vW=w.xyz; vL=vec3(position.x,.55+position.z*.2,position.y); vC=uC; vS=.3; gl_Position=projectionMatrix*viewMatrix*w;}';
export const iceProjMat = (col, time) => new T.ShaderMaterial({ transparent: true, side: T.DoubleSide, uniforms: { uC: { value: col }, uS: { value: GX.sunD.value }, uT: time }, vertexShader: PVS, fragmentShader: ICEF });
const M = new T.Matrix4(), Q = new T.Quaternion(), Q2 = new T.Quaternion(), P = new T.Vector3(), S = new T.Vector3(), AX = new T.Vector3(), UP = new T.Vector3(0, 1, 0), E = new T.Euler(), C = new T.Color();
class Spikes {
  constructor(sc, geo, mat, cap) {
    const g = geo.clone(); this.T = new T.InstancedBufferAttribute(new Float32Array(cap * 4), 4); this.C = new T.InstancedBufferAttribute(new Float32Array(cap * 3), 3); g.setAttribute('aT', this.T); g.setAttribute('aC', this.C);
    const m = this.m = new T.InstancedMesh(g, mat, cap); m.frustumCulled = false; m.visible = false; m.renderOrder = 3; this.cap = cap; this.i = 0; this.n = 0; this.end = 0; sc.add(m);
  }
  add(mx, birth, life, col, heat, at) { const i = at == null ? this.i : at; if (at == null) this.i = (i + 1) % this.cap; this.n = Math.max(this.n, i + 1); mx.toArray(this.m.instanceMatrix.array, i * 16); const a = this.T.array; a[i * 4] = birth; a[i * 4 + 1] = life; a[i * 4 + 2] = R(); a[i * 4 + 3] = heat; this.C.array.set([col.r, col.g, col.b], i * 3); this.end = Math.max(this.end, birth + life); this.dirty = true; return i; }
  upd(t) { if (this.dirty) { this.dirty = false; this.m.instanceMatrix.needsUpdate = this.T.needsUpdate = this.C.needsUpdate = true; } this.m.count = this.n; this.m.visible = this.n > 0; if (this.n && t > this.end) this.clear(); }
  clear() { this.i = this.n = this.end = 0; this.T.array.fill(0); this.T.needsUpdate = true; this.m.visible = false; }
}
// úlomky: poloha, rýchlosť, otočenie, veľkosť; padajú, odrážajú sa od zeme, ustanú a zmiznú
const F = 15; // x y z vx vy vz rx ry rz w s t life floor druh (1 = nechá stopu, 2 = kvapka sa rozpleskne)
class Chunks {
  constructor(sc, geo, mat, cap) { const m = this.m = new T.InstancedMesh(geo, mat, cap); m.frustumCulled = false; m.visible = false; m.instanceMatrix.setUsage(T.DynamicDrawUsage); m.setColorAt(0, C.set(0xffffff)); this.d = new Float32Array(cap * F); this.cap = cap; this.n = 0; this.r = 0; sc.add(m); }
  add(x, y, z, vx, vy, vz, s, life, floor, col, kind = 0) {
    let i = this.n; if (i >= this.cap) i = this.r = (this.r + 1) % this.cap; else this.n++; const d = this.d, j = i * F;
    d[j] = x; d[j + 1] = y; d[j + 2] = z; d[j + 3] = vx; d[j + 4] = vy; d[j + 5] = vz; d[j + 6] = R() * TAU; d[j + 7] = R() * TAU; d[j + 8] = R() * TAU; d[j + 9] = 6 + R() * 10; d[j + 10] = s; d[j + 11] = 0; d[j + 12] = life; d[j + 13] = floor; d[j + 14] = kind; this.m.setColorAt(i, col); this.cDirty = true;
  }
  upd(dt, L) {
    const d = this.d, c = this.m.instanceColor.array, A = this.m.instanceMatrix.array;
    for (let i = this.n - 1; i >= 0; i--) {
      const j = i * F; d[j + 11] += dt; if (d[j + 11] >= d[j + 12]) { const l = --this.n; if (i !== l) { d.copyWithin(j, l * F, l * F + F); c.copyWithin(i * 3, l * 3, l * 3 + 3); this.cDirty = true; A.copyWithin(i * 16, l * 16, l * 16 + 16); } continue; }
      if (d[j + 9] > 0 && dt > 0) {
        d[j + 4] -= 19 * dt; d[j] += d[j + 3] * dt; d[j + 1] += d[j + 4] * dt; d[j + 2] += d[j + 5] * dt; d[j + 6] += d[j + 9] * dt; d[j + 8] += d[j + 9] * .7 * dt; const fl = d[j + 13] + d[j + 10] * .28;
        if (d[j + 14] === 1 && this.trail && d[j + 11] < .4 && R() < dt * 11) this.trail(d[j], d[j + 1], d[j + 2], d[j + 10]);
        if (d[j + 1] < fl && d[j + 4] < 0) { d[j + 1] = fl; if (d[j + 14] === 2) d[j + 3] = d[j + 4] = d[j + 5] = d[j + 9] = d[j + 6] = d[j + 8] = 0; else if (d[j + 4] < -2.5) { d[j + 4] *= -.34; d[j + 3] *= .55; d[j + 5] *= .55; d[j + 9] *= .55; if (L) { const h = L.hAt(d[j], d[j + 2], d[j + 13]); if (isFinite(h) && h < d[j + 1] + .5) d[j + 13] = h; } } else { d[j + 3] = d[j + 4] = d[j + 5] = d[j + 9] = 0; d[j + 6] = R2() * .5; d[j + 8] = 1.57 + R2() * .5; } }
      }
      const k = d[j + 10] * clamp((d[j + 12] - d[j + 11]) / .35, 0, 1); M.compose(P.set(d[j], d[j + 1], d[j + 2]), Q.setFromEuler(E.set(d[j + 6], d[j + 7], d[j + 8])), S.set(k, d[j + 14] === 2 && !d[j + 9] ? k * .18 : k, k)); M.toArray(A, i * 16);
    }
    this.m.count = this.n; this.m.visible = this.n > 0; if (this.n) { this.m.instanceMatrix.needsUpdate = true; if (this.cDirty) { this.m.instanceColor.needsUpdate = true; this.cDirty = false; } }
  }
  clear() { this.n = 0; this.m.visible = false; }
}
export class U3 {
  constructor(sc, time) {
    this.t = 0; this.q = 2; const U = { uT: time, uS: { value: GX.sunD.value } };
    const ice = new T.ShaderMaterial({ transparent: true, side: T.DoubleSide, uniforms: U, vertexShader: VS, fragmentShader: ICEF }), stone = new T.ShaderMaterial({ side: T.DoubleSide, uniforms: U, vertexShader: VS, fragmentShader: STNF });
    this.S = {}; for (const [k, m, n] of [['ice0', ice, 200], ['ice1', ice, 200], ['ice2', ice, 160], ['ice3', ice, 160], ['clu', ice, 24], ['st0', stone, 90], ['st1', stone, 90], ['st2', stone, 90]]) this.S[k] = new Spikes(sc, u3geo(k), m, n);
    const sm = (vertexShader, fragmentShader, o) => new T.ShaderMaterial({ uniforms: U, vertexShader, fragmentShader, ...o }), slab = sm(RVS, RFS, { side: T.DoubleSide }), soft = { transparent: true, depthWrite: false };
    for (let i = 0; i < 4; i++) this.S['sl' + i] = new Spikes(sc, slabGeo(i), slab, 100);
    const tg = new T.ConeGeometry(.17, 1, 7, 7, true); tg.translate(0, .5, 0); const dg = new T.PlaneGeometry(2, 2); dg.rotateX(-Math.PI / 2);
    this.S.ball = new Spikes(sc, new T.IcosahedronGeometry(1, 5), sm(BVS, BFS, soft), 48); this.S.tongue = new Spikes(sc, tg, sm(TVS, TFS, { ...soft, side: T.DoubleSide }), 200); this.S.decal = new Spikes(sc, dg, sm(DVS, DFS, soft), 48);
    this.S.ball.m.renderOrder = this.S.tongue.m.renderOrder = 5; this.S.decal.m.renderOrder = 1;
    const rock = new T.MeshLambertMaterial({ flatShading: true }), crys = new T.MeshStandardMaterial({ flatShading: true, roughness: .12, metalness: .25, emissive: 0x0c2c48, transparent: true, opacity: .9 });
    const sp = (n, sx, sz) => { const g = u3geo(n).clone(); g.translate(0, -.5, 0); g.scale(sx, 1, sz); g.computeVertexNormals(); return g; };
    this.K = { rock: new Chunks(sc, u3geo('rock0'), rock, 200), rock2: new Chunks(sc, u3geo('rock2'), rock, 160), ice: new Chunks(sc, sp('ice0', 1.3, 1.3), crys, 260), bone: new Chunks(sc, boneGeo(), rock, 120), skull: new Chunks(sc, u3geo('skull'), rock, 30),
      ember: new Chunks(sc, u3geo('rock1'), new T.MeshLambertMaterial({ flatShading: true, emissive: 0x8a2a00 }), 120), drop: new Chunks(sc, new T.IcosahedronGeometry(.6, 1), new T.MeshStandardMaterial({ roughness: .15, metalness: .1, emissive: 0x0a1c02 }), 200) };
    this.lists = [...Object.values(this.S)]; this.ch = Object.values(this.K);
  }
  // o = { h: výška, w: šírka (násobok), yaw, a: smer náklonu, lean: uhol, life, delay, col, heat }
  spike(kind, x, y, z, o) {
    const s = this.S[kind], h = o.h || 1.4, w = (o.w || 1) * h; AX.set(Math.cos(o.a || 0), 0, -Math.sin(o.a || 0)); Q.setFromAxisAngle(AX, o.lean || 0); Q2.setFromAxisAngle(UP, o.yaw == null ? R() * TAU : o.yaw); Q.multiply(Q2);
    M.compose(P.set(x, y - .06, z), Q, S.set(w, h, w)); s.add(M, this.t + (o.delay || 0), o.life || 1.4, o.col, o.heat || 0);
  }
  // guľa, jazyk alebo stopa: poloha, veľkosť (sx, sy), náklon lean smerom a
  put(kind, x, y, z, sx, sy, life, delay, col, heat = 0, a = 0, lean = 0, at) {
    AX.set(Math.cos(a), 0, -Math.sin(a)); Q.setFromAxisAngle(AX, lean); Q2.setFromAxisAngle(UP, R() * TAU); Q.multiply(Q2); M.compose(P.set(x, y, z), Q, S.set(sx, sy, sx)); return this.S[kind].add(M, this.t + delay, life, col, heat, at);
  }
  // n úlomkov z miesta (x, y, z) so zemou vo výške fl; o = { up, col, s, life, a: smer, spread, r: rozptyl }
  chunk(kind, x, y, z, n, sp, o) {
    const c = this.K[kind]; n = Math.round(n * [.3, .6, 1][this.q]);
    for (let i = 0; i < n; i++) { const a = o.a == null ? R() * TAU : o.a + R2() * (o.spread || 1), v = sp * (.25 + R() * .85), r = (o.r || .3) * R(), k = .65 + R() * .4; C.copy(o.col).multiplyScalar(k); c.add(x + Math.sin(a) * r, y + R() * .4, z + Math.cos(a) * r, Math.sin(a) * v, (o.up || 5) * (.45 + R() * .8), Math.cos(a) * v, (o.s || .24) * (.5 + R() * R() * 1.3), (o.life || 1.7) * (.7 + R() * .6), o.fl == null ? y : o.fl, C, o.kind); }
  }
  update(t, dt, L) { this.t = t; for (const s of this.lists) s.upd(t); for (const c of this.ch) if (c.n || c.m.visible) c.upd(dt, L); }
  clear() { for (const s of this.lists) s.clear(); for (const c of this.ch) c.clear(); }
  // rozohriatie shaderov pod načítacou obrazovkou
  warm(x, y, z) { const col = new T.Color(.5, .7, 1); for (const k in this.S) this.spike(k, x, y, z, { col, h: .3, life: .05 }); for (const k in this.K) this.K[k].add(x, y, z, 0, 0, 0, .1, .05, y, col); for (const s of this.lists) s.upd(this.t); for (const c of this.ch) c.upd(0); }
}
void hyp;
