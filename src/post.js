// created by Samuel 25.12.2026
// ===== Obrazovkové prechody: zatienenie kútov a nízka hmla (polovičné rozlíšenie) =====
import * as T from 'three';
import { FullScreenQuad } from 'three/examples/jsm/postprocessing/Pass.js';
import { EFF } from './gx.js';
const NIC = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); NIC.needsUpdate = true; // bez účinku: nič nepridá, nič nestmaví
const VS = 'varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,0.,1.);}';
// 1. prechod (polovica rozmeru): r zatienenie, g dráha v hmle, b z toho na slnku, a hĺbka
const F1 = `#include <packing>
varying vec2 u; uniform sampler2D td,sm; uniform mat4 ip,iv,sM; uniform vec2 px; uniform float k,t,gy,aK,fK,sK;
vec3 P(ivec2 e){e=clamp(e,ivec2(0),ivec2(1./px+.5)-1); vec4 c=ip*vec4((vec2(e)+.5)*px*2.-1.,texelFetch(td,e,0).r*2.-1.,1.); return c.xyz/c.w;}
float h3(vec3 p){p=fract(p*.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
void main(){ivec2 Z=ivec2(1./px+.5),q=ivec2(gl_FragCoord.xy),e=min(q*2,Z-1); float dz=texelFetch(td,e,0).r; vec3 p=P(e); gl_FragColor=vec4(1.,0.,0.,-p.z); if(dz>=1.)return;
 int b=((q.x&1)*2+((q.x^q.y)&1)*1)*4+((q.x>>1)&1)*2+(((q.x^q.y)>>1)&1); float j=(float(b)+.5)/16.;
 if(aK>0.){vec3 r=P(e+ivec2(1,0)),l=P(e-ivec2(1,0)),o=P(e+ivec2(0,1)),d=P(e-ivec2(0,1)),dx=e.x<1||(e.x+1<Z.x&&abs(r.z-p.z)<abs(p.z-l.z))?r-p:p-l,dy=e.y<1||(e.y+1<Z.y&&abs(o.z-p.z)<abs(p.z-d.z))?o-p:p-d,n=normalize(cross(dx,dy)); float an=j*6.2831853,m=0.,s=0.,kz=k/-p.z;
  for(int i=0;i<10;i++){float f=(float(i)+.5+j)/11.,g=float(i)*2.39996+an; vec3 v=P(e+ivec2(vec2(cos(g),sin(g))*min(1.1*kz,150.)*f))-p; float vv=dot(v,v),w=max(0.,1.-vv/1.21); m+=w*w*max((dot(v,n)-.045)/(sqrt(vv)+.06),0.);}
  for(int i=0;i<6;i++){float f=(float(i)+.5+j)/7.,g=float(i)*2.39996+an+1.3; vec3 v=P(e+ivec2(vec2(cos(g),sin(g))*(.35*kz*f+1.)))-p; float vv=dot(v,v),w=max(0.,1.-vv/.1225); s+=w*w*max((dot(v,n)-.015)/(sqrt(vv)+.02),0.);}
  gl_FragColor.r=clamp(1.-m*.5*aK,0.,1.)*clamp(1.-s*.95*aK,0.,1.);}
 if(fK>0.){vec3 wp=(iv*vec4(p,1.)).xyz,cw=iv[3].xyz,dr=wp-cw; float L=length(dr),H=gy+HM; dr/=L; float t0=(H-cw.y)/min(dr.y,-1e-3),t1=min(L,(gy-2.5-cw.y)/min(dr.y,-1e-3)); if(t1>t0&&t0>0.){float st=(t1-t0)/6.,fg=0.,li=0.;
  for(int i=0;i<6;i++){vec3 x=cw+dr*(t0+(float(i)+j)*st); float h=clamp((H-x.y)/HM,0.,1.),n=vn(x*vec3(.22,.5,.22)+vec3(t*.07,-t*.03,t*.05))*.65+vn(x*vec3(.6,1.1,.6)+vec3(-t*.1,t*.04,t*.08))*.35,dn=h*h*smoothstep(.22,.8,n)*st; fg+=dn; if(sK>0.){vec3 s=(sM*vec4(x,1.)).xyz; dn*=any(greaterThan(abs(s-.5),vec3(.5)))?1.:step(s.z-.0015,unpackRGBAToDepth(textureLod(sm,s.xy,0.)));} li+=dn;}
  float z=smoothstep(gy-8.,gy-3.,wp.y); gl_FragColor.gb=vec2(fg,li)*z;}}}`.replace(/HM/g, '2.6');
// 2. prechod (plný rozmer): rozmazanie podľa hĺbky; postavy (značka v alfe sveta) ostanú bez hmly a s ľahším tieňom, svietiace veci bez zatienenia
const F2 = `varying vec2 u; uniform sampler2D ta,td,ts; uniform vec2 zz; uniform float fK; uniform vec3 fc,sc;
void main(){ivec2 e=ivec2(gl_FragCoord.xy),m=textureSize(ta,0)-1; float d=texelFetch(td,e,0).r; if(d>=1.){gl_FragColor=vec4(0.,0.,0.,1.); return;} float z=zz.x/(zz.y-d); vec2 c=gl_FragCoord.xy*.5-.5; vec2 cf=fract(c+.5); ivec2 o=ivec2(floor(c+.5))-2; vec3 s=vec3(0.); float w=1e-4; s.r=w;
 for(int y=0;y<5;y++)for(int x=0;x<5;x++){vec4 q=texelFetch(ta,clamp(o+ivec2(x,y),ivec2(0),m),0); float g=(x==0?1.-cf.x:x==4?cf.x:1.)*(y==0?1.-cf.y:y==4?cf.y:1.)/(1.+pow(abs(q.a-z)*5.,2.)); s+=q.rgb*g; w+=g;} s/=w;
 vec4 S=texelFetch(ts,e,0); float ch=1.-smoothstep(.6,.95,S.a),l=max(S.r,max(S.g,S.b)); float ao=mix(s.r,1.,max(ch*.55,smoothstep(1.1,2.4,l))); ao=mix(ao,1.,smoothstep(40.,75.,z));
 float a=min(1.-exp(-s.g*fK*.16),.34)*(1.-ch*.8),k=s.b/max(s.g,1e-4); gl_FragColor=vec4((fc+sc*k)*a,ao*(1.-a));}`;
// rgb = farba hmly * hustota, a = koľko sveta ostane viditeľné (zatienenie * priehľadnosť hmly); skladá sa len na vrstvu sveta
export class Post {
  constructor(view) {
    this.v = view; this.on = false; this.fogV = 0; this.fy = 0; const rt = () => new T.WebGLRenderTarget(4, 4, { type: T.HalfFloatType, depthBuffer: false, minFilter: T.NearestFilter, magFilter: T.NearestFilter, generateMipmaps: false }); this.a = rt(); this.b = rt(); this.tex = NIC; this.w = this.h = 4;
    const M = (fragmentShader, uniforms) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, toneMapped: false, vertexShader: VS, fragmentShader, uniforms: Object.fromEntries(Object.entries(uniforms).map(([k, value]) => [k, { value }])) });
    this.m1 = M(F1, { td: null, sm: null, ip: new T.Matrix4(), iv: new T.Matrix4(), sM: new T.Matrix4(), px: new T.Vector2(), k: 1, t: 0, gy: 0, aK: 1, fK: 0, sK: 0 }); this.m2 = M(F2, { ta: this.a.texture, td: null, ts: null, zz: new T.Vector2(), fK: 0, fc: new T.Color(), sc: new T.Color() }); this.q1 = new FullScreenQuad(this.m1); this.q2 = new FullScreenQuad(this.m2);
  }
  setSize(w, h) { this.w = w = Math.max(2, Math.floor(w)); this.h = h = Math.max(2, Math.floor(h)); this.a.setSize((w + 1) >> 1, (h + 1) >> 1); this.b.setSize(w, h); }
  // fogV 0..1 (predvolene málo), fogC farba hmly
  setWorld(level, look, floorY) { this.lk = look; this.fogV = look.fogV == null ? .3 : look.fogV; this.fy = floorY || 0; const U = this.m2.uniforms; U.fc.value.set(look.fogC == null ? look.fog : look.fogC).multiplyScalar(.65); }
  render(r) {
    const ao = EFF.ao, fk = EFF.fog ? this.fogV : 0; this.on = !!this.lk && !!(ao || fk); if (!this.on) { this.tex = NIC; return; } const v = this.v, A = this.m1.uniforms, B = this.m2.uniforms, c = v.cam, L = v.ly, sh = v.sun.shadow, sk = v.sun.castShadow && sh.map, o = r.getRenderTarget(), ac = r.autoClear;
    A.td.value = B.td.value = L.d; B.ts.value = L.s.texture; A.ip.value.copy(c.projectionMatrixInverse); A.iv.value.copy(c.matrixWorld); A.px.value.set(1 / this.w, 1 / this.h); A.k.value = this.h * .5 / Math.tan(c.fov * Math.PI / 360); A.t.value = v.time % 3600; A.gy.value = v.camP && isFinite(v.camP.y) ? v.camP.y : this.fy; A.aK.value = ao; A.fK.value = B.fK.value = fk; A.sK.value = sk ? 1 : 0; if (sk) { A.sm.value = sh.map.texture; A.sM.value.copy(sh.matrix); }
    B.zz.value.set(c.far * c.near / (c.far - c.near), c.far / (c.far - c.near)); B.sc.value.copy(v.sun.color).multiplyScalar(v.sun.intensity * .1);
    r.autoClear = false; r.setRenderTarget(this.a); this.q1.render(r); r.setRenderTarget(this.b); this.q2.render(r); r.setRenderTarget(o); r.autoClear = ac; this.tex = this.b.texture;
  }
  dispose() { this.a.dispose(); this.b.dispose(); this.m1.dispose(); this.m2.dispose(); this.q1.dispose(); this.q2.dispose(); }
}
