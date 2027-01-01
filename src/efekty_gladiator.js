// created by Samuel 31.12.2026
// ===== Efekty gladiátora: praskajúca dlažba, valiaca sa stena prachu, tlaková vlna vo vzduchu =====
import * as T from 'three';
import { TAU, clamp, hyp } from './util.js'; import { COL } from './viewfx.js';
const C = (r, g, b) => new T.Color(r, g, b), W = Math.random, R2 = () => W() - .5;
const DUST = C(.36, .27, .175), DARK = C(.21, .155, .1), DIRT = C(.085, .06, .04), HOT = C(1, .42, .1), GOLD = C(1, .8, .42), STEEL = C(.8, .84, .95), BURN = C(1, .45, .14), LIFE = C(.4, .95, .6);
// ---- vzduch sa pri vlne zavlní: skutočná poloha v krajine sa premietne na obrazovku a obraz sa v prstenci posunie ----
export const VLNY = 3;
export const vlnUni = () => ({ vA: { value: Array.from({ length: VLNY }, () => new T.Vector4()) }, vB: { value: Array.from({ length: VLNY }, () => new T.Vector4()) }, vC: { value: Array.from({ length: VLNY }, () => new T.Vector2(0, -2)) } });
// vA = stred x, y, polomer x, y; vB = sila, šírka, nevyužité; vC = smer kužeľa (uhol) a kosínus polovice
export const VLN_GLSL = `uniform vec4 vA[3],vB[3]; uniform vec2 vC[3]; vec2 vlny(vec2 u,out float sv){vec2 o=vec2(0.); sv=0.; for(int i=0;i<3;i++){if(vB[i].x<=0.)continue; vec2 d=(u-vA[i].xy)/vA[i].zw; float l=length(d); if(l<.001||l>2.)continue; vec2 n=d/l; float m=vC[i].y<-1.?1.:smoothstep(vC[i].y-.12,vC[i].y+.1,dot(n,vec2(cos(vC[i].x),sin(vC[i].x)))); float w=vB[i].y,x=(l-1.)/w,g=exp(-x*x)*m; o-=n*g*x*vB[i].x*normalize(vA[i].zw)*1.6; sv+=g*(x>0.?.09:-.05)*min(1.,vB[i].x*40.);} return o;}`;
const v0 = new T.Vector3(), v1 = new T.Vector3(), v2 = new T.Vector3();
export const GLAD = {
  // tlak = nová vlna vzduchu; a, arc = smer a šírka (bez nich kruh)
  tlak(x, y, z, r, k = 1, a, arc) { const L = this.vln || (this.vln = []); if (L.length >= VLNY) L.shift(); L.push({ x, y: y + .5, z, r, k, a, arc, t: 0, T: .16 + r * .034 }); },
  tlakTik(dt) {
    const U = this.fin.uniforms, L = this.vln || (this.vln = []); for (let i = L.length; i--;) if ((L[i].t += dt) >= L[i].T) L.splice(i, 1);
    for (let i = 0; i < VLNY; i++) {
      const q = L[i], B = U.vB.value[i]; if (!q) { B.x = 0; continue; } const u = q.t / q.T, r = q.r * (1 - (1 - u) ** 1.7) + .3; v0.set(q.x, q.y, q.z).project(this.cam); v1.set(q.x + r * .7071, q.y, q.z - r * .7071).project(this.cam); v2.set(q.x + r * .7071, q.y, q.z + r * .7071).project(this.cam);
      U.vA.value[i].set(v0.x * .5 + .5, v0.y * .5 + .5, Math.max(.004, hyp(v1.x - v0.x, 0) * .5), Math.max(.004, hyp(0, v2.y - v0.y) * .5)); B.set(.0115 * q.k * (1 - u) ** .8, .2 + .1 * u, 0, 0);
      if (q.arc && q.arc < 6) { v1.set(q.x + Math.sin(q.a) * r, q.y, q.z + Math.cos(q.a) * r).project(this.cam); const A = U.vA.value[i]; U.vC.value[i].set(Math.atan2((v1.y - v0.y) * .5 / A.w, (v1.x - v0.x) * .5 / A.z), Math.cos(q.arc / 2)); } else U.vC.value[i].set(0, -2);
    }
  },
  // stena prachu, ktorá sa valí od stredu; čo je ďalej, vzlietne neskôr
  prach(x, y, z, r, a, arc, n, sp = 1) { for (let i = 0; i < n; i++) { const b = a + (i / Math.max(1, n - 1) - .5) * arc + R2() * .16, v = r * (2.3 + W() * 1.1) * sp, l = .5 + W() * .5; this.part(x + Math.sin(b) * l, y + .15 + W() * .35, z + Math.cos(b) * l, { c: i % 3 ? DUST : DARK, q: 2, vx: Math.sin(b) * v, vz: Math.cos(b) * v, vy: .4 + W() * 1.3, d: .9, l: .75 + W() * .75, s: .55 + W() * .3, s1: 1.7 + r * .13 + W() * .8, a: .36, k: .6 }); } },
  drt(x, y, z, r, a, arc, n) { for (let i = 0; i < n; i++) { const b = a + R2() * arc, v = r * (2 + W() * 2.6); this.part(x + Math.sin(b) * .6, y + .12 + W() * .3, z + Math.cos(b) * .6, { c: DARK, q: 3, a: 1, vx: Math.sin(b) * v, vz: Math.cos(b) * v, vy: 1 + W() * 4.5, g: 16, d: .96, l: .5 + W() * .5, s: .07 + W() * .13, s1: .05, fl: y + .05 }); } },
  // jeden rad vyzdvihnutej dlažby
  rad(x, y, z, l, a, arc, type, h, t, life) {
    const n = Math.max(2, Math.round(arc * l / [2.3, 1.7, 1.25][this.u3.q])); for (let i = 0; i < n; i++) { const b = a + ((i + .5) / n - .5) * arc + R2() * .18, q = l + R2() * .7, X = x + Math.sin(b) * q, Z = z + Math.cos(b) * q; if (type === 'cold' || type === 'pois' || type === 'light') this.shard3(X, Z, y, type, h * (.8 + W() * .8), { a: b, lean: .35 + W() * .3, life, delay: t }); else this.slab(X, Z, y, type, h * (.6 + W() * .7), b, .4 + W() * .45, life, t + W() * .03); }
  },
  evTrieda(e, g) {
    const F = this.F, U = this.u3, p = g.p, y = e.x == null ? p.y : g.L.hAt(e.x, e.z, p.y), c = COL[e.type], el = e.type !== 'phys' && c, q = U.q;
    switch (e.t) {
      case 'dupot': { // noha udrie o zem, dlažba sa rad za radom vyklopí smerom od nohy
        const k = 1 + (e.n || 0) * .09, s = Math.sin(e.a), o = Math.cos(e.a), X = e.x + s * .75, Z = e.z + o * .75, kruh = e.arc > 6, arc = kruh ? TAU : e.arc; U.put('decal', X, y + .07, Z, 1.5 * k, 1, 3.2, 0, el || BURN, 2); F.ground(4, X, y, Z, 1.25 * k, DIRT, 3);
        for (let l = 1.7, i = 0; l < e.r; l += 1.35, i++) { const t = l / 26, f = 1 - l / e.r * .55; this.rad(e.x, y, e.z, l, e.a, arc * .94, e.type, 1.02 * k * f, t, 1.15 + W() * .3); if (i % 2 === 0) this.later(t, () => { const n = kruh ? 7 : 3; if (i) U.put('decal', e.x + s * l, y + .07, e.z + o * l, 1.05 * k, 1, 2.4, 0, el || BURN, 2); for (let j = 0; j < n; j++) { const b = e.a + (kruh ? j / n * TAU : R2() * arc * .8), x = e.x + Math.sin(b) * l, z = e.z + Math.cos(b) * l, h = g.L.hAt(x, z, y); U.chunk(j % 2 ? 'rock2' : 'rock', x, h + .15, z, 3, 3.6, { col: this.floorC(), s: .25 * k, up: 6, a: b, spread: .7, fl: h, life: 1.2 }); } }); }
        this.prach(e.x, y, e.z, e.r, e.a, arc, (kruh ? 40 : 26) + q * 7, 1); this.later(.07, () => this.prach(e.x, y, e.z, e.r * .7, e.a, arc, 12 + q * 4, .8)); this.drt(e.x, y, e.z, e.r, e.a, arc, 26 + q * 8); this.tlak(e.x, y, e.z, e.r * 1.15, k * (e.k ? .7 : 1), e.a, arc);
        if (el) F.ground(1, X, y, Z, 2.2, c, 2.4); if (e.n >= 3) this.sparks(X, y + .2, Z, 6 + e.n * 3, el || HOT, e.a, arc, 9 + e.n, { up: .7 }); this.glow(X, y + 1, Z, el || HOT, 14 + (e.n || 0) * 7, .22, 9); this.kick(e.x, e.z, e.k ? .4 : .55 + (e.n || 0) * .06); if (!e.k) { this.push(e.a, 1.5); this.stop(.05 + (e.n || 0) * .006); } break;
      }
      case 'odraz': F.ground(4, e.x, y, e.z, .95, DIRT, 1.6); U.put('decal', e.x, y + .06, e.z, .9, 1, 1.6, 0, BURN, 2); this.dustRing(e.x, y, e.z, 1.3, 9 + q * 3, DUST); this.drt(e.x, y, e.z, 2, e.a + Math.PI, 2.2, 10); this.push(e.a, .8); break;
      case 'dopad': { // kráter: platne sa vyklopia od stredu, kamene vyletia hore, za nimi sa preženie prach
        const k = 1 + (e.n || 0) * .08; this.burstFloor(e.x, y, e.z, e.r * .95, e.type === 'phys' ? 'phys' : e.type, 1.25 * k); U.put('decal', e.x, y + .08, e.z, e.r * .85, 1, 3.6, 0, el || BURN, 2); F.ground(4, e.x, y, e.z, e.r * .7, DIRT, 3.4); if (el) F.ground(1, e.x, y, e.z, e.r, c, 3);
        U.chunk('rock2', e.x, y + .2, e.z, 10 + e.r * 2, e.r * 1.1, { col: this.floorC(), s: .34 * k, up: 8.5, r: e.r * .35, fl: y, life: 1.5 }); U.chunk('rock', e.x, y + .2, e.z, 16, e.r * 1.6, { col: this.floorC(), s: .2, up: 7, r: e.r * .3, fl: y, life: 1.5 });
        this.prach(e.x, y, e.z, e.r * 1.25, 0, TAU, 26 + q * 7, 1); this.later(.09, () => this.prach(e.x, y, e.z, e.r * .8, 0, TAU, 14 + q * 4, .7)); for (let i = 0; i < 7 + q * 2; i++) this.part(e.x + R2() * 1.6, y + .3, e.z + R2() * 1.6, { c: i % 2 ? DUST : DARK, q: 2, vx: R2() * 2.4, vz: R2() * 2.4, vy: 3.5 + W() * 4, d: .93, l: 1 + W() * .7, s: .7, s1: 2.6, a: .32, k: .6 });
        this.drt(e.x, y, e.z, e.r, 0, TAU, 34 + q * 8); this.tlak(e.x, y, e.z, e.r * 1.9, 1.35 * k); if (e.n >= 3) this.sparks(e.x, y + .3, e.z, 10 + e.n * 3, el || HOT, 0, TAU, 9 + e.n, { up: .9 }); this.glow(e.x, y + 1.2, e.z, el || HOT, 34, .28, 12); this.kick(e.x, e.z, .8 + (e.n || 0) * .05); this.stop(.08); break;
      }
      case 'vlna': this.prach(e.x, y, e.z, e.r, 0, TAU, 30 + q * 8, 1); this.rad(e.x, y, e.z, e.r * .8, 0, TAU, e.type, .4, .1, .9); this.drt(e.x, y, e.z, e.r, 0, TAU, 26); this.tlak(e.x, y, e.z, e.r * 1.35, 1.2); this.kick(e.x, e.z, .5); break;
      case 'stoj': { const s = Math.sin(p.rot), o = Math.cos(p.rot); this.dustRing(e.x, y, e.z, .8, 6, DUST, .8); F.flare(e.x + s * .7, y + 1.3, e.z + o * .7, .8, STEEL, .16); break; }
      case 'blok': { const s = Math.sin(e.a), o = Math.cos(e.a), X = e.x + s * .85, Z = e.z + o * .85; F.flare(X, y + 1.25, Z, .7 + Math.min(1, e.d * 5), GOLD, .13); this.sparks(X, y + 1.25, Z, 12 + Math.min(16, e.d * 90), GOLD, e.a, 1.7, 9, { up: .5 }); this.sparks(X, y + 1.25, Z, 5, STEEL, e.a + Math.PI, 1.9, 5, { up: .9 }); for (let i = 0; i < 3; i++) this.part(e.x - s * .3, y + .15, e.z - o * .3, { c: DUST, q: 2, vx: -s * 2.5 + R2(), vz: -o * 2.5 + R2(), vy: .6, d: .92, l: .5, s: .4, s1: 1.1, a: .3, k: .5 }); this.push(e.a + Math.PI, 1 + Math.min(2, e.d * 9)); this.kick(e.x, e.z, .18 + Math.min(.3, e.d * 2)); break; }
      case 'odveta': { const k = Math.min(1.7, .8 + e.k * .28); this.burstFloor(e.x, y, e.z, e.r * .9, e.type === 'phys' ? 'phys' : e.type, k); if (el) F.ground(1, e.x, y, e.z, e.r, c, 3); this.prach(e.x, y, e.z, e.r * 1.2, 0, TAU, 32 + q * 8, 1.1); this.later(.08, () => this.prach(e.x, y, e.z, e.r * .8, 0, TAU, 14, .8)); this.drt(e.x, y, e.z, e.r, 0, TAU, 40); this.sparks(e.x, y + 1, e.z, 16 + e.k * 12, el || GOLD, 0, TAU, 9 + e.r, { up: .5, l: .5 }); F.flare(e.x, y + 1.1, e.z, 1.1 + e.k * .5, el || GOLD, .16); this.glow(e.x, y + 1.6, e.z, el || GOLD, 36 + e.k * 26, .32, 13); this.tlak(e.x, y, e.z, e.r * 1.9, 1.1 + e.k * .3); this.kick(e.x, e.z, .6 + e.k * .16); this.stop(.05 + Math.min(.05, e.k * .015)); break; }
      case 'dych': F.pillar(p.x, y, p.z, 1.1, 5, LIFE, .8); this.dustRing(p.x, y, p.z, 5, 22, DUST, 1.2); this.tlak(p.x, y, p.z, 9, 1.5); this.burst(p.x, y + .6, p.z, LIFE, 26, 4, { g: -2, l: 1, s: .3 }); this.glow(p.x, y + 1.5, p.z, LIFE, 60, .6, 14); this.kick(p.x, p.z, .6); this.stop(.12); break;
      case 'siet': case 'kruh': case 'ozvena': case 'poprava': this.evSiet(e, g); break;
      case 'hnev': if (g.hero.cls !== 'war') { if (e.plny) { const o = g.hero.cls === 'mag' ? COL.light : LIFE; F.flare(p.x, p.y + 1.2, p.z, 1, o, .2); this.sparks(p.x, p.y + 1, p.z, 12, o, 0, TAU, 4, { up: 1.1, l: .5 }); } break; } if (e.plny) { F.flare(p.x, p.y + 1.2, p.z, 1.3, HOT, .22); this.sparks(p.x, p.y + 1, p.z, 14, HOT, 0, TAU, 5, { up: 1.1, l: .5 }); } break;
      default: this.evTried(e, g);
    }
  },
  // plný hnev: z ramien odletujú žeravé iskry a dýcha teplý vzduch
  hnevTelo(p, dt, max) { if (!(p.hn > 0) || W() > dt * (p.hn >= max ? 26 : p.hn * 2.2)) return; const a = W() * TAU, l = .25 + W() * .25; this.part(p.x + Math.sin(a) * l, p.y + (p.ay || 0) + .7 + W() * 1.1, p.z + Math.cos(a) * l, { c: HOT, q: 1, vx: Math.sin(a) * .7, vz: Math.cos(a) * .7, vy: 1.4 + W() * 1.6, g: -1.5, d: .97, l: .4 + W() * .5, s: .07 + W() * .06, k: 1.3 }); },
};
void clamp;
