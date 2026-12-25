// created by Samuel 24.12.2026
// ===== Textúry počítané na grafickej karte (dlaždicovateľné, farba+výška a normála+drsnosť+tienenie) =====
import * as T from 'three';
export const LAY = { sand: 0, rock: 1, grass: 2, gravel: 3, slab: 4, dirt: 5 }, DET = { skin: 0, scales: 1, metal: 2, cloth: 3, wood: 4, fur: 5, stone: 6, bone: 7 };
const LIB = `
precision highp float; precision highp int; varying vec2 u; uniform int L; 
uvec3 pcg(uvec3 v){v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; return v;}
vec3 hs(ivec2 p,int per,int s){p=((p%per)+per)%per; return vec3(pcg(uvec3(uint(p.x),uint(p.y),uint(s))))/4294967295.;}
float vn(vec2 p,int per,int s){ivec2 i=ivec2(floor(p)); vec2 f=fract(p); f=f*f*f*(f*(f*6.-15.)+10.); return mix(mix(hs(i,per,s).x,hs(i+ivec2(1,0),per,s).x,f.x),mix(hs(i+ivec2(0,1),per,s).x,hs(i+ivec2(1,1),per,s).x,f.x),f.y);}
float fb(vec2 p,int f,int o,int s){float a=.5,r=0.,n=0.; for(int i=0;i<o;i++){r+=a*vn(p*float(f),f,s+i); n+=a; f*=2; a*=.55;} return r/n;}
float rid(vec2 p,int f,int o,int s){float a=.5,r=0.,n=0.; for(int i=0;i<o;i++){float v=1.-abs(vn(p*float(f),f,s+i)*2.-1.); r+=a*v*v; n+=a; f*=2; a*=.5;} return r/n;}
// x: vzdialenosť k stredu, y: vzdialenosť k hrane, z: náhodné číslo bunky
vec3 vo(vec2 p,int f,int s,float j){p*=float(f); ivec2 i=ivec2(floor(p)); vec2 q=fract(p); float a=9.,b=9.,id=0.; vec2 ma=vec2(0.); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 h=hs(i+ivec2(x,y),f,s); vec2 d=vec2(float(x),float(y))+.5+(h.xy-.5)*j-q; float l=dot(d,d); if(l<a){a=l; id=h.z; ma=d;}} for(int y=-2;y<=2;y++)for(int x=-2;x<=2;x++){vec3 h=hs(i+ivec2(x,y),f,s); vec2 d=vec2(float(x),float(y))+.5+(h.xy-.5)*j-q; if(dot(d-ma,d-ma)>1e-5)b=min(b,dot(.5*(ma+d),normalize(d-ma)));} return vec3(sqrt(a),b,id);}
vec2 wp(vec2 p,int f,float a,int s){return p+(vec2(fb(p,f,3,s),fb(p,f,3,s+40))-.5)*a;}
`;
const TER = `
vec4 M(vec2 p){
 if(L==0){ // piesok
  float big=fb(p,3,4,1), rp=sin((p.y*13.+(fb(p,3,3,9)-.5)*3.6)*6.2831)*.5+.5, g=fb(p,96,3,5); vec3 v=vo(p,26,3,.95); float pb=smoothstep(.4*fract(v.z*13.)+.06,.03,v.x+.12*(g-.5))*step(.93,v.z); vec3 v2=vo(p,75,8,.95); float p2=smoothstep(.36,.1,v2.x+.2*(g-.5))*step(.9,v2.z)*smoothstep(.45,.7,big); float dn=fb(p,9,4,61);
  float h=.3+big*.24+dn*.2+rp*.05*smoothstep(.35,.65,big)+g*.1+pb*.3+p2*.12; vec3 c=mix(vec3(.43,.40,.36),vec3(.56,.54,.51),big*.8+g*.35); c=mix(c,mix(vec3(.34,.33,.33),vec3(.62,.58,.54),fract(v.z*37.)),pb*.9); c=mix(c,mix(vec3(.36,.34,.32),vec3(.62,.59,.55),fract(v2.z*51.)),p2*.6); c*=.86+.22*dn+.1*g; return vec4(c,h);}
 if(L==1){ // skala
  vec2 q=wp(p,4,.09,3); vec3 a=vo(q,4,11,.9), b=vo(wp(p,8,.05,7),11,12,.95); float r=rid(p,5,6,20), f=fb(p,7,6,33), st=fb(vec2(p.x,p.y),2,2,71); float cr=mix(.55,1.,smoothstep(0.,.05,a.y))*mix(.75,1.,smoothstep(-.01,.05,b.y+.25*step(.45,b.z)));
  float h=.25+a.z*.2+f*.3+r*.16; h*=mix(.42,1.,cr); vec3 c=mix(vec3(.40,.385,.37),vec3(.60,.585,.56),f); c*=.82+.3*a.z; c=mix(c,vec3(.50,.44,.36),smoothstep(.5,.72,fb(p,4,4,55))*.55); c=mix(c,vec3(.64,.65,.60),smoothstep(.6,.7,fb(p,14,4,66))*.45); c*=mix(.62,1.,cr); c*=.86+.26*r; return vec4(c,h);}
 if(L==2){ // trávnatá zem
  float f=fb(p,5,5,2), h=f*.35; vec3 c=mix(vec3(.36,.34,.25),vec3(.50,.55,.34),smoothstep(.3,.65,f)); for(int k=0;k<5;k++){int fr=26+k*7; vec2 q=p*float(fr); ivec2 i=ivec2(floor(q)); for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 n=hs(i+ivec2(x,y),fr,100+k); vec2 d=q-(vec2(i)+vec2(float(x),float(y))+n.xy); float a=n.z*6.283; vec2 e=vec2(cos(a),sin(a)); float t=dot(d,e), w=abs(dot(d,vec2(-e.y,e.x))+t*t*.25); float bl=smoothstep(.1,.02,w)*smoothstep(.62,.45,abs(t)); if(bl>.02){c=mix(c,mix(vec3(.34,.44,.22),vec3(.66,.68,.40),fract(n.x*9.7))*(.75+float(k)*.09),bl); h=mix(h,.38+float(k)*.1+t*.12,bl);}}} return vec4(c,h);}
 if(L==3){ // štrk a okruhliaky
  vec3 a=vo(wp(p,20,.012,4),21,2,.95), b=vo(p,46,6,.95); float sa=step(.62,a.z), ha=sqrt(max(0.,1.-pow(clamp(1.-a.y*2.6,0.,1.),2.)))*sa, hb=sqrt(max(0.,1.-pow(clamp(1.-b.y*2.6,0.,1.),2.))); float f=fb(p,24,4,9); float h=max(ha*(.55+a.z*.4),hb*.42)+f*.06; vec3 ca=mix(vec3(.33,.33,.35),vec3(.66,.62,.56),fract(a.z*17.3)), cb=mix(vec3(.30,.29,.28),vec3(.60,.56,.50),fract(b.z*23.1)); vec3 c=ha*(.55+a.z*.4)>hb*.42?ca:cb; c*=(.45+.6*smoothstep(0.,.5,h))*(.86+.3*f); return vec4(c,h*.95);}
 if(L==4){ // staré dláždenie
  vec2 g=vec2(4.,6.); vec2 q=p*g+(vec2(fb(p,9,3,4),fb(p,9,3,14))-.5)*.16; float row=floor(q.y); q.x+=hs(ivec2(0,int(row)),6,3).x; vec2 id=floor(q),f=fract(q); vec3 n=hs(ivec2(int(mod(id.x,4.)),int(mod(row,6.))),64,5); if(n.y>.66)f.x=abs(f.x-.5)<.5?fract(f.x*2.)*.5+.25*0.:f.x; float ex=(n.y>.66?min(f.x,.5-f.x):min(f.x,1.-f.x))/g.x, ey=min(f.y,1.-f.y)/g.y, e=min(ex,ey); float w=fb(p,12,5,8), wn=fb(p,30,4,18); float s=smoothstep(.004+w*.004,.017,e); vec3 k=vo(wp(p,7,.05,2),5,31,.95); float cr=mix(1.,smoothstep(.0,.03,k.y),step(.55,n.z)); float h=(.42+n.x*.22+w*.12+wn*.08)*s*mix(.62,1.,cr)+.06*w; vec3 c=mix(vec3(.44,.43,.41),vec3(.60,.585,.56),w)*(.8+.34*n.x); c=mix(c,vec3(.54,.47,.38),smoothstep(.55,.75,fb(p,5,4,77))*.5); c*=mix(.55,1.,cr)*(.9+.2*wn); c=mix(vec3(.30,.27,.22)*(.7+.5*wn),c,s); return vec4(c,h);}
 // hlina s kamienkami
 float f=fb(p,4,6,3), g=fb(p,40,4,6); vec3 v=vo(p,16,9,.95), v2=vo(p,38,19,.95); float a=smoothstep(.42*fract(v.z*13.)+.05,.02,v.x+.16*(g-.5))*step(.86,v.z), b=smoothstep(.36,.1,v2.x+.25*(g-.5))*step(.82,v2.z)*smoothstep(.4,.65,f); vec3 k=vo(wp(p,6,.06,5),7,41,.9); float cr=mix(1.,smoothstep(0.,.03,k.y+.02*(g-.5)),smoothstep(.5,.35,f)); float h=.25+f*.36+g*.16+a*.34+b*.14; h*=mix(.8,1.,cr); vec3 c=mix(vec3(.38,.33,.27),vec3(.57,.50,.42),f*.7+g*.35)*mix(.78,1.,cr); c=mix(c,mix(vec3(.36,.35,.34),vec3(.62,.60,.56),fract(v.z*31.)),a*.95); c=mix(c,mix(vec3(.32,.31,.30),vec3(.64,.6,.54),fract(v2.z*47.)),b*.8); return vec4(c,h);
}`;
const DTX = `
vec4 M(vec2 p){
 if(L==0){float f=fb(p,6,5,1),v=vo(p,34,3,.95).y; float h=.45+f*.35+smoothstep(0.,.2,v)*.12; return vec4(vec3(.44,.42,.41)+f*.17,h);}
 if(L==1){vec2 q=p*vec2(1.,1.); vec3 v=vo(q,13,5,.55); float d=smoothstep(0.,.3,v.y); float f=fb(p,20,4,3); return vec4(vec3(.30,.31,.30)+d*.2*(.7+v.z*.6)+f*.1,d*.75+f*.15);}
 if(L==2){float f=fb(p,5,5,2), s=fb(vec2(p.x,p.y),60,2,8); vec3 v=vo(wp(p,8,.03,3),12,4,.95); float dn=smoothstep(.5,.05,v.x)*step(.6,v.z); float ed=smoothstep(.52,.72,fb(p,7,6,21)); vec3 c=mix(vec3(.55),vec3(.30,.27,.24),ed); return vec4(c*(.88+.2*s),.55-dn*.22+f*.12-ed*.14);}
 if(L==3){float a=sin(p.x*6.2831*48.),b=sin(p.y*6.2831*48.); float f=fb(p,5,5,2); float w=max(a*sign(b*a+.01),b*.6)*.5+.5; return vec4(vec3(.40)+f*.16+w*.06,.4+w*.18+f*.25);}
 if(L==4){vec2 q=vec2(p.x+(fb(p,3,4,3)-.5)*.12,p.y); float g=0.,a=.5; int fr=24; for(int i=0;i<4;i++){g+=a*vn(vec2(q.x*float(fr),p.y*float(fr/8)),fr,i+5); fr*=2;a*=.55;} float cr=smoothstep(.70,.8,vn(vec2(q.x*24.,p.y*3.),24,60)); vec3 c=mix(vec3(.34,.30,.26),vec3(.60,.55,.49),g)*(1.-cr*.6); return vec4(c,g*.8*(1.-cr*.7));}
 if(L==5){float g=0.,a=.5; int fr=36; vec2 q=wp(p,4,.09,8); for(int i=0;i<4;i++){g+=a*vn(vec2(q.x*float(fr),q.y*float(fr/6)),fr,i+9); fr*=2;a*=.6;} float f=fb(p,5,4,1); return vec4(vec3(.30)+g*.30+f*.1,g*.9);}
 if(L==6){float f=fb(p,5,6,33),r=rid(p,6,5,20); vec3 b=vo(wp(p,8,.05,7),6,12,.95); float cr=mix(1.,smoothstep(0.,.03,b.y),step(.62,b.z)); float pt=smoothstep(.62,.75,fb(p,26,4,81)); vec3 c=mix(vec3(.42,.41,.39),vec3(.58,.57,.54),f); c=mix(c,vec3(.50,.45,.37),smoothstep(.55,.75,fb(p,3,5,55))*.5); return vec4(c*mix(.5,1.,cr)*(1.-pt*.25),(.4+f*.35+r*.12)*mix(.6,1.,cr)-pt*.12);}
 float f=fb(p,7,5,3),cr=smoothstep(.0,.05,vo(wp(p,6,.1,2),7,9,.95).y); return vec4(mix(vec3(.40,.36,.30),vec3(.58,.56,.50),f)*(.82+.18*cr),.4+f*.3+cr*.1);
}`;
export function bakeTextures(r, hi = true) {
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2)), sc = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); quad.frustumCulled = false; sc.add(quad); const vs = 'varying vec2 u; void main(){u=uv; gl_Position=vec4(position.xy,0.,1.);}';
  const old = r.getRenderTarget(), tm = r.toneMapping, cs = r.outputColorSpace; r.toneMapping = T.NoToneMapping; r.outputColorSpace = T.LinearSRGBColorSpace; const gl = r.getContext();
  const arr = (S, n) => { const t = new T.WebGLArrayRenderTarget(S, S, n, { depthBuffer: false, type: T.UnsignedByteType }); const x = t.texture; x.wrapS = x.wrapT = T.RepeatWrapping; x.minFilter = T.LinearMipmapLinearFilter; x.magFilter = T.LinearFilter; x.generateMipmaps = false; x.anisotropy = Math.min(8, r.capabilities.getMaxAnisotropy()); return t; };
  const mips = (t) => { const w = r.properties.get(t.texture).__webglTexture; r.setRenderTarget(null); gl.bindTexture(gl.TEXTURE_2D_ARRAY, w); gl.generateMipmap(gl.TEXTURE_2D_ARRAY); gl.bindTexture(gl.TEXTURE_2D_ARRAY, null); r.resetState(); };
  const make = (S, n, body, str) => {
    const A = arr(S, n), B = arr(S, n), m1 = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { L: { value: 0 } }, vertexShader: vs, fragmentShader: LIB + body + ' void main(){vec4 c=M(u); gl_FragColor=clamp(c,0.,1.);}' });
    const m2 = new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { L: { value: 0 }, a: { value: A.texture }, px: { value: 1 / S }, st: { value: 1 } }, vertexShader: vs, fragmentShader: 'varying vec2 u; precision highp sampler2DArray; uniform int L; uniform sampler2DArray a; uniform float px,st; float H(vec2 o){return textureLod(a,vec3(u+o*px,float(L)),0.).a;} void main(){float h=H(vec2(0.)); vec2 g=vec2(H(vec2(1.,0.))-H(vec2(-1.,0.)),H(vec2(0.,1.))-H(vec2(0.,-1.)))*.7+vec2(H(vec2(3.,0.))-H(vec2(-3.,0.)),H(vec2(0.,3.))-H(vec2(0.,-3.)))*.35; float m=0.; for(int i=0;i<12;i++){float q=float(i)*.5236; float R=i%2==0?6.:14.; m+=H(vec2(cos(q),sin(q))*R);} m/=12.; vec2 n=clamp(-g*st,-1.,1.); gl_FragColor=vec4(n*.5+.5,clamp(.92-h*.25,0.,1.),clamp(1.-(m-h)*2.6,0.,1.));}' });
    for (let i = 0; i < n; i++) { quad.material = m1; m1.uniforms.L.value = i; r.setRenderTarget(A, i); r.render(sc, cam); }
    for (let i = 0; i < n; i++) { quad.material = m2; m2.uniforms.L.value = i; m2.uniforms.st.value = str[i] * S / 512; r.setRenderTarget(B, i); r.render(sc, cam); }
    mips(A); mips(B); m1.dispose(); m2.dispose(); return [A.texture, B.texture];
  };
  const [ta, tn] = make(hi ? 1024 : 512, 6, TER, [4, 3.6, 2.6, 3.4, 4, 3.4]), [da, dn] = make(512, 8, DTX, [1.5, 2.4, 1.6, 1.6, 2.2, 2.2, 3, 1.8]);
  // vlnky vody
  const W = new T.WebGLRenderTarget(512, 512, { depthBuffer: false, generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, wrapS: T.RepeatWrapping, wrapT: T.RepeatWrapping }); quad.material = new T.ShaderMaterial({ depthTest: false, vertexShader: vs, uniforms: { L: { value: 0 } }, fragmentShader: LIB + 'float H(vec2 p){return fb(wp(p,4,.08,3),6,5,3);} void main(){float e=1./512.,h=H(u); vec2 g=vec2(H(u+vec2(e,0.))-h,H(u+vec2(0.,e))-h)*26.; vec3 v=vo(wp(u,5,.1,8),7,5,.95); gl_FragColor=vec4(clamp(-g*.5+.5,0.,1.),pow(clamp(1.-v.y*2.2,0.,1.),5.),h);}' }); r.setRenderTarget(W); r.render(sc, cam);
  r.setRenderTarget(old); r.toneMapping = tm; r.outputColorSpace = cs; return { ta, tn, da, dn, wt: W.texture };
}
