// created by Samuel 24.12.2026
// edited by Samuel 25.12.2026
// ===== Textúry počítané na grafickej karte (dlaždicovateľné, farba+výška a normála+drsnosť+tienenie) =====
import * as T from 'three';
import { rng } from './util.js';
export const LAY = { sand: 0, rock: 1, grass: 2, gravel: 3, slab: 4, dirt: 5, clay: 6, marble: 7 }, DET = { skin: 0, scales: 1, metal: 2, cloth: 3, wood: 4, fur: 5, stone: 6, bone: 7, bark: 8 };
// náhodné čísla sú v malej textúre: výpočet je rovnaký, ale shader sa preloží mnohonásobne rýchlejšie
let NZ = null; const noise = () => { if (NZ) return NZ; const R = rng(4711), d = new Float32Array(256 * 256 * 4); for (let i = 0; i < d.length; i++) d[i] = R(); NZ = new T.DataTexture(d, 256, 256, T.RGBAFormat, T.FloatType); NZ.needsUpdate = true; return NZ; };
const LIB = `
precision highp float; precision highp int; varying vec2 u;
uniform sampler2D nz;
vec3 hs(ivec2 p,int per,int s){p=((p%per)+per)%per; return texelFetch(nz,(p+ivec2(s*47,s*91))&255,0).rgb;}
float vn(vec2 p,int per,int s){ivec2 i=ivec2(floor(p)); vec2 f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(hs(i,per,s).x,hs(i+ivec2(1,0),per,s).x,f.x),mix(hs(i+ivec2(0,1),per,s).x,hs(i+ivec2(1,1),per,s).x,f.x),f.y);}
float fb(vec2 p,int f,int o,int s){float a=.5,r=0.,n=0.; for(int i=0;i<o;i++){r+=a*vn(p*float(f),f,s+i); n+=a; f*=2; a*=.55;} return r/n;}
float rid(vec2 p,int f,int o,int s){float a=.5,r=0.,n=0.; for(int i=0;i<o;i++){float v=1.-abs(vn(p*float(f),f,s+i)*2.-1.); r+=a*v*v; n+=a; f*=2; a*=.5;} return r/n;}
// x: vzdialenosť k stredu, y: vzdialenosť k hrane, z: náhodné číslo bunky
vec3 vo(vec2 p,int f,int s,float j){p*=float(f); ivec2 i=ivec2(floor(p)); vec2 q=fract(p); float a=9.,b=9.,id=0.; vec2 ma=vec2(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 h=hs(i+ivec2(x,y),f,s); vec2 d=vec2(float(x),float(y))+.5+(h.xy-.5)*j-q; float l=dot(d,d); if(l<a){a=l; id=h.z; ma=d;}} for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec3 h=hs(i+ivec2(x,y),f,s); vec2 d=vec2(float(x),float(y))+.5+(h.xy-.5)*j-q; if(dot(d-ma,d-ma)>1e-5)b=min(b,dot(.5*(ma+d),normalize(d-ma)));} return vec3(sqrt(a),b,id);}
// šum s rôznou hustotou v osiach (vlákna, kôra) a kupola kamienka
float va(vec2 p,ivec2 f,int s){p*=vec2(f); ivec2 i=ivec2(floor(p)); vec2 q=fract(p); q=q*q*(3.-2.*q); ivec2 a=((i%f)+f)%f,b=(a+1)%f; return mix(mix(hs(a,4096,s).x,hs(ivec2(b.x,a.y),4096,s).x,q.x),mix(hs(ivec2(a.x,b.y),4096,s).x,hs(b,4096,s).x,q.x),q.y);}
float dm(float d,float r){return sqrt(max(0.,1.-d*d/(r*r)));}
vec2 wp(vec2 p,int f,float a,int s){return p+(vec2(fb(p,f,3,s),fb(p,f,3,s+40))-.5)*a;}
`;
const TER = `
vec4 M(vec2 p){
#if L==0
 { // piesok: vlnky od vetra, zrno, občasný kamienok
  float big=fb(p,3,4,1), w=fb(p,4,3,9), g=fb(p,90,3,5), mk=smoothstep(.34,.62,fb(p,4,3,61)), t=fract(p.y*21.+p.x*8.+(w-.5)*4.2+(fb(p,13,2,17)-.5)*1.7), rp=smoothstep(0.,.66,t)*smoothstep(1.,.7,t); vec3 v=vo(p,26,3,.95); float r=.08+.34*fract(v.z*13.), pb=dm(v.x+.1*(g-.5),r)*step(.94,v.z);
  float h=.26+big*.26+rp*(.03+.13*mk)+g*.09; vec3 c=mix(vec3(.43,.40,.36),vec3(.56,.54,.51),big*.75+g*.4); c*=.93+.1*rp*(.3+mk)+.07*g; c=mix(c,mix(vec3(.34,.33,.33),vec3(.62,.58,.54),fract(v.z*37.)),smoothstep(0.,.3,pb)*.9); return vec4(c,h+pb*r*.55);}
#endif
#if L==1
 { // skala: vrstvy usadenín s previsnutými hranami, pukliny a zrno
  vec2 q=wp(p,3,.13,3); float y=q.y*8.+(fb(p,2,4,71)-.5)*3., f=fract(y), n=hs(ivec2(0,int(floor(y))),8,5).x, n2=hs(ivec2(1,int(floor(y))),8,5).x, le=smoothstep(0.,.1+.3*n,f)*(1.-smoothstep(.72+.2*n2,1.,f)*.65); vec3 b=vo(wp(p,6,.07,7),6,12,.95); float ck=mix(1.,smoothstep(-.02,.085,b.y+.09*(fb(p,30,3,8)-.5)),step(.72,b.z)*.7), r=rid(p,5,6,20), g=fb(p,10,6,33), sm=va(q+vec2(0.,(g-.5)*.02),ivec2(3,46),9);
  float h=(.16+n*.2+le*.2+g*.26+r*.22+sm*.05)*mix(.5,1.,ck); vec3 c=mix(vec3(.41,.39,.37),vec3(.60,.585,.56),g*.75+sm*.25); c*=.86+.24*n; c=mix(c,vec3(.50,.43,.35),smoothstep(.5,.75,n2)*.4); c=mix(c,vec3(.62,.63,.58),smoothstep(.62,.8,fb(p,14,4,66))*.25); c*=mix(.68,1.,ck)*(.74+.3*le)*(.84+.32*r); return vec4(c,h);}
#endif
#if L==2
 { // trávnatá zem: trsy a steblá
  float f=fb(p,5,5,2), cl=fb(p,17,3,44), h=f*.2+cl*.16, dr=fb(p,5,2,90)*14.; vec3 c=mix(vec3(.34,.32,.24),vec3(.46,.51,.31),smoothstep(.3,.65,f))*(.72+.5*cl); for(int k=0;k<5;k++){int fr=22+k*7; vec2 q=p*float(fr); ivec2 i=ivec2(floor(q)); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 n=hs(i+ivec2(x,y),fr,100+k); vec2 d=q-(vec2(i)+vec2(float(x),float(y))+n.xy); float a=n.z*2.4+dr; vec2 e=vec2(cos(a),sin(a)); float t=dot(d,e), w=abs(dot(d,vec2(-e.y,e.x))+t*t*.16); float bl=smoothstep(.115*(1.-smoothstep(-.6,.62,t)*.8),.02,w)*smoothstep(.62,.45,abs(t)); if(bl>.02){c=mix(c,mix(vec3(.34,.43,.22),vec3(.58,.62,.36),fract(n.x*9.7))*(.62+float(k)*.09+t*.22+cl*.22),bl); h=mix(h,.24+float(k)*.09+t*.2+cl*.2,bl);}}} return vec4(c,h);}
#endif
#if L==3
 { // štrk: oblé okruhliaky v piesku
  float f=fb(p,24,4,9); vec3 a=vo(wp(p,20,.014,4),19,2,.9), b=vo(p,44,6,.92); float da=min(a.y*2.3,(.66-a.x)*1.9), db=min(b.y*2.4,(.64-b.x)*1.9), ha=dm(1.-clamp(da,0.,1.),1.)*step(.5,a.z), hb=dm(1.-clamp(db,0.,1.),1.)*step(.16,b.z), A=ha*(.5+a.z*.42), B=hb*(.26+.24*b.z), h=max(max(A,B),.16+f*.16); vec3 ca=mix(vec3(.35,.35,.37),vec3(.64,.60,.54),fract(a.z*17.3)), cb=mix(vec3(.32,.31,.30),vec3(.60,.56,.50),fract(b.z*23.1)), c=A>B&&A>.12?ca:B>.12?cb:vec3(.36,.33,.29); c*=(.5+.55*smoothstep(.05,.45,h))*(.84+.32*f); return vec4(c,h*.95);}
#endif
#if L==4
 { // staré dláždenie: vydraté hrany, odštiepené rohy, škáry s hlinou
  float w=fb(p,11,5,8), wn=fb(p,34,4,18); vec2 g=vec2(4.,6.), q=p*g+(vec2(fb(p,8,3,4),fb(p,8,3,14))-.5)*.13; float row=floor(q.y); q.x+=hs(ivec2(0,int(row)),6,3).x; vec2 id=floor(q),f=fract(q); vec3 n=hs(ivec2(int(mod(id.x,4.)),int(mod(row,6.))),64,5); float u=f.x; bool sp=n.y>.66; if(sp){u=fract(f.x*2.)*.5; n=fract(n*(f.x>.5?7.3:3.1));} float ex=(sp?min(u,.5-u):min(u,1.-u))/g.x, ey=min(f.y,1.-f.y)/g.y; vec2 E=max(vec2(0.),.016-vec2(ex,ey)); float e=.016-length(E); e-=smoothstep(.56,.74,fb(p,19,3,27))*.011*smoothstep(.03,.0,min(ex,ey)); float s=smoothstep(.001,.0075,e), rd=smoothstep(.0,.02,e+.002); vec3 k=vo(wp(p,7,.06,2),5,31,.95); float cr=mix(1.,smoothstep(.0,.022,k.y+.012*(wn-.5)),step(.6,n.z)), pt=smoothstep(.6,.9,fb(p,48,3,91));
  float h=(.38+n.x*.16+dot(n.yz-.5,f-.5)*.2+w*.13+wn*.1+rd*.12-pt*.06)*mix(.52,1.,s)*mix(.74,1.,cr)+.06*wn*(1.-s); vec3 c=mix(vec3(.45,.44,.42),vec3(.60,.585,.56),w*.7+wn*.3)*(.80+.30*n.x); c=mix(c,vec3(.55,.48,.39),smoothstep(.55,.75,fb(p,5,4,77))*.5*n.z); c*=mix(.68,1.,cr)*(1.-pt*.09)*(.86+.17*rd); c=mix(vec3(.42,.38,.32)*(.7+.5*wn),c,s); return vec4(c,h);}
#endif
#if L==6
 { // vyprahnutá zem: platne s ohnutými okrajmi
  float f=fb(p,5,5,3), g=fb(p,46,4,6); vec3 a=vo(wp(p,7,.055,5),8,41,.85), b=vo(wp(p,14,.03,15),21,43,.9); float mk=smoothstep(.3,.58,fb(p,3,3,88)), ca=mix(1.,smoothstep(.004,.03+.04*mk,a.y+.03*(g-.5)),.35+.65*mk), cb=mix(1.,smoothstep(0.,.07,b.y+.03*(g-.5)),step(.35,a.z)*.8), up=smoothstep(.34,.07,a.y);
  float h=(.4+a.z*.08+up*.16+f*.16+g*.09)*mix(.85,1.,cb)*mix(.42,1.,ca); vec3 c=mix(vec3(.40,.35,.30),vec3(.57,.51,.44),f*.55+g*.45)*(.86+.22*a.z); c*=mix(.86,1.,cb)*mix(.52,1.,ca)*(1.+.1*up); return vec4(c,h);}
#endif
#if L==7
 { // leštený mramor: veľké platne so žilami
  float wn=fb(p,28,4,18); vec2 q=p*4., id=floor(q), f=fract(q); vec3 n=hs(ivec2(id),4,5); float ck=mod(id.x+id.y,2.); vec2 d=min(f,1.-f)/4.; vec2 E=max(vec2(0.),.007-d); float e=.007-length(E)-smoothstep(.66,.8,fb(p,17,3,27))*.006*smoothstep(.02,0.,min(d.x,d.y)), s=smoothstep(.0005,.0032,e); vec2 o=wp(p+n.xy,4,.2,60); float m1=abs(fb(o,3,5,31)-.5), m2=abs(fb(o.yx+.3,6,4,37)-.5), v=smoothstep(.02,.0,m1)*.75+smoothstep(.07,0.,m1)*.2+smoothstep(.011,0.,m2)*.5, cl=fb(o,4,4,52); vec3 k=vo(wp(p,7,.06,2),4,33,.95); float cr=mix(1.,smoothstep(0.,.014,k.y),step(.8,n.z));
  float h=(.6+dot(n.xy-.5,f-.5)*.05+n.z*.025+wn*.015)*mix(.72,1.,s)*mix(.88,1.,cr); vec3 c=mix(vec3(.50,.495,.485),vec3(.62,.61,.59),cl)*(ck>.5?.80:1.)*(.93+.14*n.z); c=mix(c,vec3(.32,.31,.33),clamp(v,0.,1.)*.55); c=mix(c,vec3(.55,.49,.40),smoothstep(.6,.8,cl)*.2); c*=mix(.6,1.,cr); c=mix(vec3(.34,.32,.29),c,s); return vec4(c,h);}
#endif
#if L==5
 // hlina s kamienkami a hrudkami
 float f=fb(p,4,6,3), g=fb(p,40,4,6), lu=1.-abs(fb(p,18,3,23)*2.-1.); vec3 v=vo(p,15,9,.92), v2=vo(p,36,19,.92); float r=.1+.32*fract(v.z*13.), a=dm(v.x+.14*(g-.5),r)*step(.86,v.z), r2=.14+.22*fract(v2.z*29.), b=dm(v2.x+.2*(g-.5),r2)*step(.8,v2.z)*smoothstep(.38,.62,f); vec3 k=vo(wp(p,6,.06,5),7,41,.9); float cr=mix(1.,smoothstep(0.,.03,k.y+.02*(g-.5)),smoothstep(.5,.35,f)); float h=(.2+f*.36+g*.14+lu*.1)*mix(.76,1.,cr); vec3 c=mix(vec3(.37,.32,.265),vec3(.57,.50,.42),f*.65+g*.3+lu*.12)*mix(.74,1.,cr); c=mix(c,mix(vec3(.36,.35,.34),vec3(.62,.60,.56),fract(v.z*31.)),smoothstep(0.,.35,a)*.95); c=mix(c,mix(vec3(.32,.31,.30),vec3(.64,.6,.54),fract(v2.z*47.)),smoothstep(0.,.35,b)*.85); return vec4(c,h+a*r*.7+b*r2*.45);
#endif
}`;
const DTX = `
vec4 M(vec2 p){
#if L==0
 {float f=fb(p,6,5,1),v=vo(p,34,3,.95).y,wr=rid(p,14,3,17); float h=.45+f*.3+smoothstep(0.,.2,v)*.08-wr*.07; return vec4(vec3(.44,.42,.41)+f*.17-smoothstep(.6,1.,wr)*.02,h);}
#endif
#if L==1
 {vec3 v=vo(p,13,5,.55); float d=dm(1.-clamp(v.y*3.1,0.,1.),1.), f=fb(p,20,4,3); return vec4(vec3(.30,.31,.30)+d*.2*(.7+v.z*.6)+f*.1,d*(.55+.2*v.z)+f*.12);}
#endif
#if L==2
 { // kov: tepané jamky, škrabance, ošúchané miesta
  float f=fb(p,5,5,2), s=va(p,ivec2(6,120),8)*.5+va(p.yx,ivec2(9,150),12)*.5; vec3 v=vo(wp(p,8,.02,3),11,4,.8); float dn=dm(v.x,.72), ed=smoothstep(.52,.74,fb(p,7,6,21)); vec3 c=mix(vec3(.55),vec3(.33,.30,.265),ed*.85); return vec4(c*(.86+.24*s),.62-dn*.24+f*.1+s*.05-ed*.1);}
#endif
#if L==3
 { // tkanina: väzba nití a jemné záhyby
  vec2 q=p*40.; vec2 i=floor(q), g=fract(q)-.5; float o=mod(i.x+i.y,2.), a=dm(g.x,.56)*(.55+.45*cos(g.y*3.14)), b=dm(g.y,.56)*(.55+.45*cos(g.x*3.14)), w=o>.5?max(a,b*.55):max(b,a*.55), f=fb(p,5,5,2), z=va(wp(p,4,.08,6),ivec2(9,3),40); return vec4(vec3(.385)+f*.15+w*.07,.25+w*.17+f*.2+z*.2);}
#endif
#if L==4
 { // drevo: letokruhy a tenké praskliny
  vec2 q=vec2(p.x+(fb(p,3,4,3)-.5)*.12,p.y); float g=0.,a=.5; ivec2 fr=ivec2(24,3); for(int i=0;i<4;i++){g+=a*va(q,fr,i+5); fr*=2; a*=.55;} float cr=smoothstep(.8,.9,va(q,ivec2(44,3),60)); vec3 c=mix(vec3(.33,.29,.25),vec3(.58,.53,.47),g)*(1.-cr*.55); return vec4(c,g*.8*(1.-cr*.7));}
#endif
#if L==5
 {float g=0.,a=.5; ivec2 fr=ivec2(34,5); vec2 q=wp(p,4,.09,8); for(int i=0;i<4;i++){g+=a*va(q,fr,i+9); fr*=2; a*=.6;} float f=fb(p,5,4,1); return vec4(vec3(.30)+g*.30+f*.1,g*.9);}
#endif
#if L==6
 { // kameň: jamky, stopy dláta, praskliny
  float f=fb(p,5,6,33),r=rid(p,6,5,20); vec3 b=vo(wp(p,8,.05,7),5,12,.95); float cr=mix(1.,smoothstep(0.,.026,b.y),step(.76,b.z)), pt=smoothstep(.58,.85,fb(p,30,4,81)), ch=va(p+vec2(p.y*2.,0.),ivec2(30,4),44); vec3 c=mix(vec3(.41,.40,.38),vec3(.58,.57,.54),f*.8+ch*.2); c=mix(c,vec3(.50,.45,.37),smoothstep(.55,.75,fb(p,3,5,55))*.45); return vec4(c*mix(.5,1.,cr)*(1.-pt*.14)*(.9+.2*r),(.34+f*.34+r*.14+ch*.08)*mix(.6,1.,cr)-pt*.12);}
#endif
#if L==7
 {float f=fb(p,7,5,3), cr=smoothstep(.0,.05,vo(wp(p,6,.1,2),7,9,.95).y), l=va(wp(p,5,.04,4),ivec2(30,4),14); return vec4(mix(vec3(.40,.36,.30),vec3(.58,.56,.50),f)*(.82+.18*cr)*(.94+.12*l),.36+f*.28+cr*.1+l*.1);}
#endif
#if L==8
 // kôra: zvislé pláty rozdelené brázdami
 vec2 q=wp(p,4,.07,3); float a=abs(va(q,ivec2(11,3),1)-.5)*2., b=abs(va(q,ivec2(23,5),2)-.5)*2., k=smoothstep(.02,.42,a), t=smoothstep(0.,.3,b), x=va(q,ivec2(8,18),7), f=fb(p,16,4,9); float h=.1+k*(.42+.2*t)+f*.18+smoothstep(.5,.8,x)*.08*k; return vec4(mix(vec3(.25,.22,.19),vec3(.56,.52,.47),k*.55+f*.4)*(.85+.2*t),h);
#endif
}`;
export function bakeTextures(r, hi = true) {
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2)), sc = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; sc.add(quad); const vs = 'varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,0.,1.);}';
  const old = r.getRenderTarget(), tm = r.toneMapping, cs = r.outputColorSpace; r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.LinearSRGBColorSpace; const gl = r.getContext();
  const arr = (S, n) => { const t = new T.WebGLArrayRenderTarget(S, S, n, { depthBuffer: false, type: T.UnsignedByteType }); const x = t.texture; x.wrapS = x.wrapT = T.RepeatWrapping; x.minFilter = T.LinearMipmapLinearFilter; x.magFilter = T.LinearFilter; x.generateMipmaps = false; x.anisotropy = Math.min(8, r.capabilities.getMaxAnisotropy()); return t; };
  const mips = (t) => { const w = r.properties.get(t.texture).__webglTexture; r.setRenderTarget(null); gl.bindTexture(gl.TEXTURE_2D_ARRAY, w); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); gl.bindTexture(gl.TEXTURE_2D_ARRAY, null); r.resetState(); };
  // výška sa najprv počíta s polovičnou presnosťou do pomocnej textúry; z nej vznikne farba+výška aj normála+drsnosť+tienenie
  const make = (S, n, body, str, ro) => {
    const hf = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float'), A = arr(S, n), B = arr(S, n), P = new T.WebGLRenderTarget(S, S, { depthBuffer: false, type: hf ? T.HalfFloatType : T.UnsignedByteType, minFilter: T.LinearFilter, magFilter: T.LinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping }), mt = (u, f) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: u, vertexShader: vs, fragmentShader: f });
    const ms = Array.from({ length: n }, (_, i) => { const m = mt({ nz: { value: noise() } }, '#define L ' + i + '\n' + LIB + body + ' void main(){gl_FragColor=clamp(M(u),0.,1.);}'); quad.material = m; r.compile(sc, cam); return m; }), m0 = mt({ a: { value: P.texture } }, 'varying vec2 u; uniform sampler2D a; void main(){gl_FragColor=texture2D(a,u);}');
    const m2 = mt({ a: { value: P.texture }, px: { value: 1 / S }, st: { value: 1 }, ro: { value: .7 } }, 'precision highp float; varying vec2 u; uniform highp sampler2D a; uniform float px,st,ro; float H(vec2 o){return texture2D(a,u+o*px).a;} void main(){float h=H(vec2(0.)); vec2 g=vec2(H(vec2(1.,0.))-H(vec2(-1.,0.)),H(vec2(0.,1.))-H(vec2(0.,-1.)))*.7+vec2(H(vec2(3.,0.))-H(vec2(-3.,0.)),H(vec2(0.,3.))-H(vec2(0.,-3.)))*.35; float o=0.; for(int i=0;i<16;i++){float q=float(i)*2.39996,R=2.5+float(i)*1.15; o+=max(0.,H(vec2(cos(q),sin(q))*R)-h-.012)/(R*.07+.55);} o=clamp(1.-o*st*.12,0.,1.); vec2 n=-g*st; n/=max(1.,length(n)); gl_FragColor=vec4(n*.5+.5,clamp(ro-(h-.5)*.3+(1.-o)*.25,0.,1.),o);}');
    for (let i = 0; i < n; i++) { quad.material = ms[i]; r.setRenderTarget(P); r.render(sc, cam); quad.material = m0; r.setRenderTarget(A, i); r.render(sc, cam); quad.material = m2; m2.uniforms.st.value = str[i] * S / 512; m2.uniforms.ro.value = ro[i]; r.setRenderTarget(B, i); r.render(sc, cam); }
    mips(A); mips(B); P.dispose(); m0.dispose(); for (const m of ms) m.dispose(); m2.dispose(); return [A.texture, B.texture];
  };
  const [ta, tn] = make(hi ? 1024 : 512, 8, TER, [1.9, 1.6, .95, 1.5, 1.4, 2, 1.6, 1.2], [.8, .74, .76, .7, .66, .8, .8, .34]), [da, dn] = make(512, 9, DTX, [.8, 1.4, 1, 1, 1.3, 1.4, 1.3, 1.2, 1.8], [.67, .62, .67, .74, .7, .72, .72, .62, .84]);
  // vlnky vody
  const W = new T.WebGLRenderTarget(512, 512, { depthBuffer: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping }); quad.material = new T.ShaderMaterial({ depthTest: false, vertexShader: vs, uniforms: { nz: { value: noise() } }, fragmentShader: LIB + 'float H(vec2 p){return fb(wp(p,4,.08,3),6,5,3);} void main(){float e=1./512.,h=H(u); vec2 g=vec2(H(u+vec2(e,0.))-h,H(u+vec2(0.,e))-h)*26.; vec3 v=vo(wp(u,5,.1,8),7,5,.95); gl_FragColor=vec4(clamp(-g*.5+.5,0.,1.),pow(clamp(1.-v.y*2.2,0.,1.),5.),h);}' }); r.setRenderTarget(W); r.render(sc, cam);
  r.setRenderTarget(old); r.toneMapping = tm; r.outputColorSpace = cs; return { ta, tn, da, dn, wt: W.texture };
}
