// created by Samuel 26.12.2026
// edited by Samuel 31.12.2026
// ===== 3D podoba úloh a brán (Grécko a Rím: prekazky3d_2.js): kolesá, hrobky, stély, piliere, zrkadlá s lúčom, ohne a päť brán úloh, štyri brány regiónov, Veľká brána =====
// Každý druh je view.poi3d[kind] = { make(view, use), tick(view, use, obj, t) }; stav číta z use (turns, prog, fx, anim, f, ang, lit, burn).
import * as T from 'three';
import { PB, LM, box, cyl, cone, ball, oct, tor, entMat, dk } from './mesh.js';
import { brana, tickBrana } from './portal.js';
import { waterMat } from './terrain.js';
import { taskState, BY, TURNS } from './prekazky.js';
import { clamp, lerp, rng, TAU, hyp } from './util.js'; import { vzhlad2 } from './prekazky3d_2.js';

const PI = Math.PI, ST = LM.stone, WO = LM.wood, ME = LM.metal, CL = LM.cloth, BO = LM.bone;
const SAND = '#b8a078', SAND2 = '#8e7652', LIGHT = '#d3c29a', DARK = '#171210', GOLD = '#d8ac48', BRONZE = '#9a6a34', WOOD = '#6e4a2c', IRON = '#3a3430', RED = '#8c3a2c', LAPIS = '#2c4a8c', TEAL = '#2f9c94', OBS = '#2a2430', GRAN = '#8a4f42';
const C = (c) => new T.Color(c);
const bx = (b, c, x, y, z, w, h, d, ry = 0, rx = 0, rz = 0, la = ST, g = 0) => b.add(box(), c, [x, y, z], [w, h, d], [rx, ry, rz], g, la);
const cy = (b, c, x, y, z, r, h, t = 1, n = 10, rx = 0, rz = 0, la = ST, g = 0) => b.add(cyl(t, n), c, [x, y, z], [r * 2, h, r * 2], [rx, 0, rz], g, la);
const ba = (b, c, x, y, z, sx, sy, sz, la = ST, g = 0) => b.add(ball(0), c, [x, y, z], [sx, sy, sz], [0, 0, 0], g, la);
const mats = (v) => v.prekM || (v.prekM = [entMat(0xffd890, .28), entMat(0, 0, true)]);
// sieť z PB; big = veľká stavba (presvitá, keď zakryje hrdinu)
const mesh = (v, o, f, x = 0, y = 0, z = 0, big = false) => { const b = new PB(); f(b); const g = b.geo(); g.userData.own = 1; const m = new T.Mesh(g, mats(v)[big ? 1 : 0]); m.castShadow = m.receiveShadow = true; m.position.set(x, y, z); o.add(m); return m; };
const addMat = (color, opacity) => new T.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, fog: false });
const GEO = {};
const ringGeo = () => GEO.ring || (GEO.ring = new T.RingGeometry(.86, 1, 48, 1).rotateX(-PI / 2));
const progGeo = () => new T.RingGeometry(.66, .84, 48, 1).rotateX(-PI / 2);
const rodGeo = () => GEO.rod || (GEO.rod = new T.CylinderGeometry(1, 1, 1, 8, 1, true));
const ease = (k) => k * k * (3 - 2 * k);
const prog = (v, u) => u.anim == null ? 0 : u.anim < -50 ? 1 : clamp((v.g.time - u.anim) / (u.dur || 4), 0, 1);

// predmety, ktoré nestoja v múre, sa natočia čelom ku kamere (tá sa díva uhlopriečne)
const FACE = PI / 4, face = (o) => { if (o.parent) o.parent.rotation.y = FACE; };

// ---------- značky: čo sa dá použiť (matný kruh), čo je ďalšie (zlatý kruh s kosoštvorcom), priebeh činnosti ----------
function nextSet(v, g) {
  if (v.prekNt > v.time && v.prekNg === g) return v.prekN; v.prekNt = v.time + .3; v.prekNg = g;
  const s = new Set(); if (g.w.z != null) { const st = taskState(g, g.w.z); for (const t of st.targets) s.add(t.x + ',' + t.z); } return v.prekN = s;
}
function marker(o, r, x = 0, z = 0) {
  const m = new T.Mesh(ringGeo(), addMat(0xffc860, .4)); m.position.set(x, .09, z); m.scale.setScalar(r); o.add(m);
  const a = new T.Mesh(oct().clone(), addMat(0xffd870, .85)); a.geometry.userData.own = 1; a.scale.set(.34, .6, .34); a.position.set(x, 3.6, z); o.add(a);
  const p = new T.Mesh(progGeo(), addMat(0x9fe8ff, .95)); p.geometry.userData.own = 1; p.position.set(x, .12, z); p.scale.setScalar(r * 1.04); p.visible = false; o.add(p);
  return { m, a, p };
}
function tickMarker(v, u, k, t, show = true, high = 3.6) {
  const g = v.g, next = show && !u.used && nextSet(v, g).has(u.x + ',' + u.z), on = show && !u.used;
  k.m.visible = on; k.a.visible = next; if (on) { k.m.material.color.set(next ? 0xffd060 : 0x7fa8c0); k.m.material.opacity = next ? .55 + .3 * Math.sin(t * 4) : .22 + .07 * Math.sin(t * 2); }
  if (next) { k.a.position.y = high + Math.sin(t * 2.6) * .18; k.a.rotation.y = t * 1.6; }
  const q = u.prog || 0; k.p.visible = q > 0; if (q > 0) k.p.geometry.setDrawRange(0, Math.floor(q * 48) * 6);
}
// nová udalosť na predmete: true práve raz (a len keď je čerstvá)
const fresh = (v, u, d) => { const f = u.fx; if (!f || d.fx === f) return null; d.fx = f; return v.g.time - f.t < 1 ? f.k : null; };
const dust = (v, x, y, z, r, n = 14) => { v.dustRing(x, y, z, r, n); v.debris(x, y, z, n, C('#6a5a44'), r * 2, 5); };
// po odstránení skupiny z obrazu uvoľni geometrie a doplnky
function watch(obj) { const d = obj.userData; if (d.watched || !obj.parent) return; d.watched = 1; obj.parent.addEventListener('removed', () => { for (const f of d.gone) f(); obj.traverse(q => { if (q.isMesh && q.geometry.userData.own) q.geometry.dispose(); }); }); }
const poi = (make, tick) => ({ make(v, u) { const o = new T.Group(); o.userData = { gone: [] }; make(v, u, o, o.userData); return o; }, tick(v, u, o, t) { if (!o) return; watch(o); const par = o.parent; o.position.y = (u.y || 0) - (par ? par.position.y : 0); tick(v, u, o, o.userData, t); } });
const worldY = (u) => u.y || 0;

// ---------- stavidlové koleso ----------
const wheel = poi((v, u, o, d) => {
  mesh(v, o, b => {
    bx(b, SAND2, 0, .12, -.1, 3.6, .24, 2.6); for (const s of [1, -1]) { bx(b, SAND, s * 1.45, 1.05, -.7, .66, 2.1, .9); bx(b, LIGHT, s * 1.45, 2.18, -.7, .82, .18, 1.04); bx(b, SAND2, s * 1.45, .35, -.7, .84, .5, 1.06); for (let i = 0; i < 4; i++) bx(b, SAND2, s * 1.45, .75 + i * .34, -.235, .5, .04, .05); }
    bx(b, WOOD, 0, 2.0, -.7, 2.4, .2, .28, 0, 0, 0, WO); for (const s of [1, -1]) bx(b, IRON, s * .5, 2.0, -.7, .12, .26, .34, 0, 0, 0, ME);
    for (const s of [1, -1]) { bx(b, WOOD, s * .52, .7, .2, .2, 1.3, .22, 0, 0, s * .18, WO); bx(b, IRON, s * .42, 1.32, .2, .2, .14, .28, 0, 0, 0, ME); }
    cy(b, IRON, 0, 1.35, -.1, .09, 1.0, 1, 8, PI / 2, 0, ME);
    for (let i = 0; i < 3; i++) ba(b, SAND2, -1.6 + i * 1.6, .28, 1.05 - (i % 2) * .15, .42, .26, .36);
  });
  d.gate = mesh(v, o, b => { for (let i = 0; i < 6; i++) bx(b, i % 2 ? WOOD : '#5e3e24', -.93 + i * .372, .72, -.72, .355, 1.34, .16, 0, 0, 0, WO); for (const y of [.28, 1.14]) bx(b, BRONZE, 0, y, -.62, 2.3, .11, .05, 0, 0, 0, ME); cy(b, IRON, 0, 1.6, -.72, .05, .5, 1, 6, 0, 0, ME); });
  d.wheel = mesh(v, o, b => {
    b.add(tor(.085), WOOD, [0, 0, 0], [2.1, 2.1, 1.6], [0, 0, 0], 0, WO); b.add(tor(.03), BRONZE, [0, 0, .09], [2.1, 2.1, 2], [0, 0, 0], 0, ME); b.add(tor(.05), BRONZE, [0, 0, .06], [1.05, 1.05, 1.4], [0, 0, 0], 0, ME);
    for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, c = Math.cos(a), s = Math.sin(a); bx(b, WOOD, c * .52, s * .52, 0, 1.02, .13, .11, 0, 0, a, WO); cy(b, WOOD, c * 1.2, s * 1.2, 0, .075, .34, .8, 8, 0, a - PI / 2, WO); ba(b, BRONZE, c * 1.37, s * 1.37, 0, .17, .17, .17, ME); ba(b, GOLD, c * .98, s * .98, .14, .11, .11, .09, ME); }
    cy(b, BRONZE, 0, 0, .06, .25, .26, 1, 14, PI / 2, 0, ME); ba(b, GOLD, 0, 0, .22, .2, .2, .12, ME);
  }, 0, 1.35, .42);
  const w = d.water = new T.Mesh(new T.PlaneGeometry(2.3, 1.5).rotateX(-PI / 2), new T.MeshStandardMaterial({ color: 0x2a7a88, roughness: .15, metalness: .1, transparent: true, opacity: .85 })); w.geometry.userData.own = 1; w.position.set(0, .9, -1.45); o.add(w);
  mesh(v, o, b => { for (const s of [1, -1]) bx(b, SAND2, s * 1.2, .55, -1.45, .22, 1.1, 1.55); bx(b, SAND2, 0, .55, -2.28, 2.62, 1.1, .2); });
  mesh(v, o, b => { for (let i = 0; i < 3; i++) { cy(b, IRON, (i - 1) * .62, 2.22, -.62, .22, .16, 1, 10, 0, 0, ME); ba(b, DARK, (i - 1) * .62, 2.36, -.62, .24, .2, .24); } });
  d.pips = [0, 1, 2].map(i => mesh(v, o, b => ba(b, '#7fe8ff', 0, 0, 0, .38, .38, .38, LM.crystal, 2.6), (i - 1) * .62, 2.44, -.62));
  d.k = marker(o, 1.9, 0, .7); d.ang = (u.turns || 0) * TAU / 3;
}, (v, u, o, d, t) => {
  face(o); d.pips.forEach((m, i) => { m.visible = i < (u.turns || 0); m.position.y = 2.44 + Math.sin(t * 2.5 + i) * .03; }); const want = ((u.turns || 0) + (u.prog || 0)) * TAU / 3, was = d.ang; d.ang += (want - d.ang) * .16; d.wheel.rotation.z = -d.ang;
  const lv = clamp(d.ang / (TAU / 3) / TURNS, 0, 1); d.gate.position.y = lv * .95; d.water.position.y = lerp(.92, .12, lv) + Math.sin(t * 2) * .012; d.water.visible = lv < .995;
  const moving = Math.abs(d.ang - was) > .004; if (moving && lv > .02 && Math.random() < .7) { const p = local(o, u, (Math.random() - .5) * 2, .3, -.55); v.part(p[0], p[1], p[2], { c: C('#9fe0f0'), vy: 1.5 + Math.random() * 2, vx: (Math.random() - .5) * 2, vz: (Math.random() - .5) * 2, g: 9, l: .6, s: .16, q: 0 }); }
  if (fresh(v, u, d) === 'turn') { const p = local(o, u, 0, .4, -.5); dust(v, p[0], p[1], p[2], 1.2, 8); v.kick(u.x, u.z, .3); }
  tickMarker(v, u, d.k, t, true, 3.5);
});
// bod v súradniciach predmetu (s otočením) do sveta
function local(o, u, x, y, z) { const a = o.parent ? o.parent.rotation.y : u.ry || 0, c = Math.cos(a), s = Math.sin(a); return [u.x + x * c + z * s, worldY(u) + y, u.z - x * s + z * c]; }

// ---------- hrobky ----------
function symbol(b, k, x, y, z, s, col = GOLD, gl = 0) {
  const q = (dx, dy, w, h, rz = 0) => bx(b, col, x + dx * s, y + dy * s, z, w * s, h * s, .07, 0, 0, rz, ME, gl), dot = (dx, dy, w, h) => ba(b, col, x + dx * s, y + dy * s, z, w * s, h * s, .1, ME, gl);
  if (k === 0) { dot(0, -.05, .42, .58); dot(0, .3, .3, .18); q(0, -.05, .03, .5); for (const e of [1, -1]) { q(e * .3, .24, .34, .07, e * .7); q(e * .33, -.02, .3, .06, -e * .15); q(e * .28, -.28, .32, .06, -e * .7); q(e * .14, .48, .06, .22, -e * .5); } dot(0, .58, .2, .2); } // skarabeus
  else if (k === 1) { dot(-.02, -.02, .56, .34); q(.19, .2, .09, .38, -.45); dot(.3, .4, .2, .18); q(.49, .33, .36, .06, -.7); q(.63, .15, .06, .22, -.15); q(-.34, -.06, .34, .1, .4); for (const e of [-.07, .12]) { q(e, -.34, .055, .34); q(e + .07, -.52, .18, .05); } } // ibis
  else if (k === 2) { dot(0, .02, .4, .4); for (const e of [1, -1]) { q(e * .17, .36, .12, .42, -e * .28); q(e * .1, .02, .09, .05, e * .5); } q(0, -.2, .2, .34); dot(0, -.42, .15, .12); } // šakal
  else { for (const [dx, dy, w, h, r] of [[-.16, -.42, .5, .09, 0], [.12, -.32, .09, .24, -.5], [0, -.12, .12, .34, .5], [.02, .14, .12, .3, -.25]]) q(dx, dy, w, h, r); dot(.02, .36, .44, .46); dot(0, .52, .2, .2); for (const e of [.07, -.07]) dot(e, .55, .05, .05); q(0, .38, .05, .34); } // kobra
}
const tomb = poi((v, u, o, d) => {
  face(o);
  mesh(v, o, b => {
    bx(b, SAND2, 0, .1, -.4, 6.2, .2, 4.8);
    for (let i = 0; i < 4; i++) { const w = 5.6 - i * .34, dp = 3.6 - i * .26, y = .2 + i * .6; for (const s of [1, -1]) bx(b, i % 2 ? SAND : '#ad9470', s * (w / 4 + .47), y + .3, -.7, w / 2 - .94, .59, dp); bx(b, i % 2 ? SAND : '#ad9470', 0, y + .3, -1.3, 1.9, .59, dp - 1.2); }
    bx(b, LIGHT, 0, 2.72, -.7, 4.85, .2, 3.0); bx(b, SAND2, 0, 2.9, -.7, 4.3, .2, 2.5);
    bx(b, DARK, 0, 1.0, .1, 1.5, 1.7, .1);
    for (const s of [1, -1]) { bx(b, LIGHT, s * .97, 1.05, 1.12, .36, 1.9, .5); bx(b, LAPIS, s * .97, 1.55, 1.39, .2, .5, .03); for (let i = 0; i < 4; i++) bx(b, SAND2, s * .97, .55 + i * .2, 1.39, .2, .05, .03);
      cy(b, SAND2, s * 1.95, .5, 1.6, .2, 1.0, .7, 8); cy(b, IRON, s * 1.95, 1.08, 1.6, .32, .18, 1.35, 10, 0, 0, ME); ba(b, '#ff8a30', s * 1.95, 1.24, 1.6, .3, .42, .3, LM.fire, 2.6); }
    bx(b, LIGHT, 0, 2.12, 1.14, 2.6, .28, .62); bx(b, SAND, 0, 2.34, 1.14, 2.9, .18, .74); for (let i = -4; i <= 4; i++) bx(b, i % 2 ? GOLD : RED, i * .24, 2.12, 1.47, .12, .2, .03);
    bx(b, SAND, 0, .24, 1.7, 2.4, .12, .7);
  }, 0, 0, 0, true);
  d.door = mesh(v, o, b => { bx(b, '#9c855e', 0, 1.02, 1.05, 1.55, 1.72, .24); for (const s of [1, -1]) bx(b, SAND2, s * .68, 1.02, 1.19, .08, 1.6, .04); symbol(b, u.sym, 0, 1.12, 1.2, .95); });
  // znak aj navrchu, aby bol čitateľný z kamery
  mesh(v, o, b => { bx(b, DARK, 0, 3.34, -.1, 1.5, 1.34, .16, 0, -.55); bx(b, GOLD, 0, 3.98, -.5, 1.62, .08, .2, 0, -.55, 0, ME); });
  mesh(v, o, b => { symbol(b, u.sym, 0, 0, 0, 1.05, '#ffd86a', 1.3); }, 0, 3.34, .03).rotation.x = -.55;
  d.key = mesh(v, o, b => { b.add(tor(.16), '#ffe080', [0, .34, 0], [.5, .5, .5], [0, 0, 0], 2.4, ME); bx(b, '#ffe080', 0, -.1, 0, .11, .72, .11, 0, 0, 0, ME, 2.4); for (const y of [-.28, -.42]) bx(b, '#ffe080', .15, y, 0, .24, .09, .09, 0, 0, 0, ME, 2.4); }, 0, 2.2, 2.2);
  d.open = u.opened ? 1 : 0; d.k = marker(o, 1.5, 0, 2.3);
}, (v, u, o, d, t) => {
  face(o); const st = v.g.hero.isl?.task?.[1], opened = !!st?.o?.[u.i], keyT = !!st?.k && u.keyHere;
  d.open += (Number(opened) - d.open) * .05; d.door.position.y = -d.open * 1.62; d.door.position.x = d.open < .97 ? Math.sin(t * 50) * .012 * Math.sin(d.open * PI) : 0;
  d.key.visible = keyT && !st.ok; if (d.key.visible) { d.key.rotation.y = t * 1.5; d.key.position.y = 2.4 + Math.sin(t * 2) * .15; }
  const f = fresh(v, u, d); if (f === 'open') { for (let i = 0; i < 3; i++) v.later(i * .35, () => { const p = local(o, u, (Math.random() - .5) * 1.4, .2, 1.4); dust(v, p[0], p[1], p[2], 1.1, 10); }); v.kick(u.x, u.z, .55); } else if (f === 'key') { const p = local(o, u, 0, 2, 2.2); v.F.pillar(p[0], p[1] - 2, p[2], .9, 8, C('#ffd060'), 1.4); v.glow(p[0], p[1], p[2], C('#ffd060'), 60, 1, 12); }
  tickMarker(v, u, d.k, t, true, 4.6);
});

// ---------- stéla ----------
const stele = poi((v, u, o, d) => {
  mesh(v, o, b => {
    bx(b, SAND2, 0, .14, 0, 1.6, .28, .9); bx(b, LIGHT, 0, 1.15, 0, 1.1, 1.8, .3); cy(b, LIGHT, 0, 2.05, 0, .55, .3, 1, 18, PI / 2); b.add(tor(.06, PI), BRONZE, [0, 2.05, .16], [1.04, 1.04, .8], [0, 0, 0], 0, ME);
    ba(b, GOLD, 0, 2.22, .17, .34, .34, .08, ME); for (const s of [1, -1]) bx(b, GOLD, s * .3, 2.14, .17, .34, .07, .04, 0, 0, -s * .35, ME);
    const R = rng(u.i * 71 + u.reg * 13 + 3); for (let row = 0; row < 7; row++) for (let i = -2; i <= 2; i++) { const k = R.int(0, 3); if (k < 3) bx(b, '#5a4228', i * .17, 1.78 - row * .2, .16, k === 1 ? .04 : .11, k === 2 ? .04 : .12, .02, 0, 0, k === 0 ? .5 : 0); }
    for (let i = 0; i < 3; i++) ba(b, SAND2, -.8 + i * .7, .16, .5 - (i % 2) * .9, .3, .22, .28);
  });
  d.glow = mesh(v, o, b => symbol(b, u.reg === 1 ? 0 : 3, 0, 0, 0, .34, '#7fe0ff', 2.2), 0, 2.72, 0); d.k = marker(o, 1.1, 0, .2);
}, (v, u, o, d, t) => {
  face(o); const read = !!v.g.hero.isl?.task?.[u.reg]?.c?.[u.i]; d.glow.visible = !read; d.glow.rotation.y = t; d.glow.position.y = 2.75 + Math.sin(t * 2.2) * .08;
  if (fresh(v, u, d) === 'read') v.F.pillar(u.x, worldY(u), u.z, .8, 5, C('#7fe0ff'), 1);
  tickMarker(v, u, d.k, t, true, 3.3); if (read) d.k.m.visible = false;
});

// ---------- nosné piliere ----------
const PH = 7.2, DRUMS = 6;
const pillar = poi((v, u, o, d) => {
  o.rotation.y = 0; // súradnice sveta, nech pilier vždy padá k bráne
  mesh(v, o, b => { cy(b, SAND2, 0, .18, 0, 1.55, .36, 1, 14); cy(b, SAND, 0, .5, 0, 1.3, .3, .92, 14); for (let i = 0; i < 8; i++) bx(b, GOLD, Math.sin(i * PI / 4) * 1.42, .2, Math.cos(i * PI / 4) * 1.42, .3, .16, .06, i * PI / 4, 0, 0, ME); });
  d.tower = new T.Group(); o.add(d.tower); d.drums = []; const h = (PH - 1.6) / DRUMS;
  for (let i = 0; i < DRUMS; i++) d.drums.push(mesh(v, d.tower, b => {
    const r = 1.02 - i * .045; cy(b, i % 2 ? SAND : '#ab936c', 0, 0, 0, r, h - .04, .965, 18); cy(b, i === 2 || i === 4 ? RED : SAND2, 0, h / 2 - .09, 0, r + .03, .1, 1, 18);
    if (i === 1 || i === 3) for (let k = 0; k < 8; k++) { const a = k * PI / 4; bx(b, '#5a4228', Math.sin(a) * r, -.04, Math.cos(a) * r, .2, .5, .05, a); bx(b, GOLD, Math.sin(a) * (r + .02), .14, Math.cos(a) * (r + .02), .12, .12, .04, a, 0, 0, ME); }
  }, 0, .65 + h * (i + .5), 0, true));
  d.cap = mesh(v, d.tower, b => { cy(b, LIGHT, 0, 0, 0, .78, .7, 1.55, 16); for (let k = 0; k < 12; k++) { const a = k * PI / 6; bx(b, k % 2 ? TEAL : GOLD, Math.sin(a) * 1.0, .1, Math.cos(a) * 1.0, .16, .6, .06, a, .42, 0, ME); } bx(b, SAND2, 0, .5, 0, 2.3, .3, 2.3); for (let i = 0; i < 4; i++) b.add(tor(.14), BRONZE, [Math.sin(i * PI / 2) * 1.2, .5, Math.cos(i * PI / 2) * 1.2], [.42, .42, .3], [0, i * PI / 2, 0], 0, ME); }, 0, PH - .6, 0, true);
  // praskliny, ktoré pribúdajú s poškodením
  d.cracks = [1, 2].map(n => mesh(v, d.tower, b => { const R = rng(u.i * 17 + n); for (let j = 0; j < 3 + n; j++) { let a = R() * TAU, y = 1 + R() * 4; for (let k = 0; k < 7; k++) { const na = a + R.range(-.22, .22), ny = y - R.range(.18, .42), r = 1.03 - (y - .65) * .045; bx(b, DARK, Math.sin((a + na) / 2) * r, (y + ny) / 2, Math.cos((a + na) / 2) * r, .075 + n * .02, y - ny + .08, .07, (a + na) / 2, 0, (na - a) * 2.2); a = na; y = ny; } } }));
  d.rubble = mesh(v, o, b => { const R = rng(u.i + 5); for (let i = 0; i < 16; i++) { const a = R() * TAU, l = R.range(.4, 2.3); bx(b, i % 3 ? SAND : SAND2, Math.sin(a) * l, .25 + R() * .3, Math.cos(a) * l, R.range(.35, .9), R.range(.25, .55), R.range(.3, .8), R() * 3, R() * .6 - .3, R() * .6 - .3); } cy(b, SAND, 0, .9, 0, .98, .8, .95, 18); });
  d.f = u.f; d.fall = u.f <= 0 ? 9 : 0; d.k = marker(o, 2.1);
}, (v, u, o, d, t) => {
  if (o.parent) o.parent.rotation.y = 0;
  const f = u.f, stage = f > .667 ? 0 : f > .334 ? 1 : f > 0 ? 2 : 3, hit = u.hit != null && v.g.time - u.hit < .18;
  d.cracks[0].visible = stage >= 1 && stage < 3; d.cracks[1].visible = stage === 2;
  d.drums.forEach((m, i) => { m.position.x = stage * (i % 2 ? .06 : -.05) * (i > 1 ? 1 : 0) + (hit ? Math.sin(t * 90 + i) * .025 : 0); m.position.z = stage > 1 ? (i % 3 - 1) * .07 : 0; });
  d.cap.position.x = hit ? Math.sin(t * 77) * .035 : stage * .04; d.cap.rotation.z = stage > 1 ? .05 : 0;
  const k = fresh(v, u, d); if (k === 'crack') { for (let i = 0; i < 6; i++) v.debris(u.x + (Math.random() - .5) * 1.6, worldY(u) + 1 + Math.random() * 4, u.z + (Math.random() - .5) * 1.6, 9, C('#a89068'), 3, 2); dust(v, u.x, worldY(u), u.z, 2, 16); v.kick(u.x, u.z, .6); }
  // pád smerom k bráne
  if (f > 0) { d.tower.rotation.x = 0; d.tower.position.y = 0; }
  if (f <= 0) {
    const gate = v.g.w.prek?.T[2].gate, a = gate ? Math.atan2(gate.x - u.x, gate.z - u.z) : 0; if (d.f > 0) { d.fall = 0; d.f = 0; d.boom = false; }
    d.fall += clamp(v.time - (d.lt ?? v.time), 0, .05); const q = Math.min(1, d.fall / 1.5), tip = q * q * 1.5; d.tower.rotation.order = 'YXZ'; d.tower.rotation.set(tip, a, 0); d.tower.position.y = -q * q * .5;
    if (q >= 1 && d.boom === false) { d.boom = true; for (let i = 1; i < 6; i++) dust(v, u.x + Math.sin(a) * i * 1.2, worldY(u), u.z + Math.cos(a) * i * 1.2, 1.6, 12); v.kick(u.x, u.z, 1); }
    d.rubble.visible = q > .5;
  } else d.rubble.visible = false;
  d.lt = v.time; tickMarker(v, u, d.k, t, true, 9);
});

// ---------- zrkadlá a lúč ----------
function makeBeam(v) {
  const g = new T.Group(); g.userData.core = addMat(0xffe9a0, .7); g.userData.halo = addMat(0xffa830, .13); g.userData.ver = -1; v.sc.add(g); return g;
}
function segment(g, a, b, r, mat) { const m = new T.Mesh(rodGeo(), mat), dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], l = hyp(dx, dy, dz); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.scale.set(r, l, r); m.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(dx / l, dy / l, dz / l)); m.frustumCulled = false; g.add(m); }
const mirror = poi((v, u, o, d) => {
  o.rotation.y = 0;
  mesh(v, o, b => { cy(b, SAND2, 0, .14, 0, .95, .28, 1, 12); cy(b, SAND, 0, .42, 0, .72, .3, .85, 12); cy(b, BRONZE, 0, .62, 0, .5, .1, 1, 14, 0, 0, ME); for (let i = 0; i < 8; i++) { const a = i * PI / 4; bx(b, GOLD, Math.sin(a) * .84, .3, Math.cos(a) * .84, i % 2 ? .08 : .2, .05, .16, a, 0, 0, ME); } });
  d.head = new T.Group(); o.add(d.head);
  mesh(v, d.head, b => {
    cy(b, IRON, 0, .82, -.12, .11, .4, 1, 8, 0, 0, ME); bx(b, BRONZE, 0, .98, -.12, 1.95, .13, .16, 0, 0, 0, ME);
    for (const s of [1, -1]) { bx(b, BRONZE, s * .95, 1.45, -.06, .12, 1.0, .16, 0, 0, 0, ME); ba(b, GOLD, s * .95, BY, 0, .2, .2, .2, ME); }
    cy(b, BRONZE, 0, BY, -.05, .86, .12, 1, 30, PI / 2, 0, ME); b.add(tor(.05), GOLD, [0, BY, .04], [1.74, 1.74, 1.4], [0, 0, 0], .25, ME); cy(b, '#ffe6a8', 0, BY, .03, .72, .05, 1, 30, PI / 2, 0, ME, .35);
    ba(b, GOLD, 0, BY + .98, -.03, .26, .26, .1, ME); for (const s of [1, -1]) bx(b, GOLD, s * .3, BY + .92, -.03, .4, .07, .05, 0, 0, s * .3, ME);
    bx(b, BRONZE, 0, BY, -.16, 1.3, .1, .08, 0, 0, .78, ME); bx(b, BRONZE, 0, BY, -.16, 1.3, .1, .08, 0, 0, -.78, ME);
  });
  // ukazovateľ na zemi: kam sa zrkadlo pozerá
  mesh(v, d.head, b => { bx(b, GOLD, 0, .64, .72, .1, .06, .5, 0, 0, 0, ME, .5); b.add(cone(4), GOLD, [0, .64, 1.08], [.3, .3, .1], [PI / 2, 0, 0], .5, ME); });
  if (u.i === 0 && u.B) { const S = u.B.S, sx = S.x - u.x, sz = S.z - u.z; d.src = mesh(v, o, b => {
    cy(b, SAND2, 0, .15, 0, .9, .3, 1, 8); for (const [y, w] of [[.6, .7], [1.05, .58]]) bx(b, SAND, 0, y, 0, w, .46, w); bx(b, LIGHT, 0, 1.36, 0, .8, .16, .8);
    for (let i = 0; i < 4; i++) bx(b, GOLD, Math.sin(i * PI / 2) * .36, .75, Math.cos(i * PI / 2) * .36, .1, .6, .04, i * PI / 2, 0, 0, ME);
    ba(b, '#fff2b0', 0, BY, 0, .62, .62, .62, LM.crystal, 2.4); b.add(tor(.05), GOLD, [0, BY, 0], [1.1, 1.1, 1], [0, 0, 0], .6, ME); for (let i = 0; i < 12; i++) { const a = i * PI / 6; bx(b, GOLD, Math.cos(a) * .68, BY + Math.sin(a) * .68, 0, .3, .05, .04, 0, 0, a, ME, .4); }
  }, sx, S.y - (u.y || 0), sz); }
  d.k = marker(o, 1.6); d.ang = u.ang || 0;
}, (v, u, o, d, t) => {
  if (o.parent) o.parent.rotation.y = 0;
  let da = ((u.ang - d.ang) % TAU + TAU) % TAU; if (da > PI) da -= TAU; d.ang += da * .2; d.head.rotation.y = d.ang;
  if (fresh(v, u, d) === 'turn') v.sparks(u.x, worldY(u) + .7, u.z, 8, C('#ffd870'), 0, TAU, 3);
  const B = u.B; if (B && B.pts) {
    // celý lúč kreslí jedno zrkadlo za snímku
    if (v.beamF !== v.time || v.beamB !== B) {
      v.beamF = v.time; v.beamB = B; let g = v.beamG; if (!g || !g.parent) g = v.beamG = makeBeam(v); g.userData.n = v.time;
      if (g.userData.ver !== B.ver || g.userData.B !== B) { g.userData.ver = B.ver; g.userData.B = B; g.clear(); for (let i = 1; i < B.pts.length; i++) { segment(g, B.pts[i - 1], B.pts[i], .034, g.userData.core); segment(g, B.pts[i - 1], B.pts[i], .12, g.userData.halo); } }
      g.userData.core.opacity = .66 + .1 * Math.sin(t * 9); g.userData.halo.opacity = .13 + .04 * Math.sin(t * 5);
      for (let i = 1; i < B.pts.length; i++) { const a = B.pts[i - 1], q = B.pts[i], k = Math.random(); if (Math.random() < .25) v.part(lerp(a[0], q[0], k), lerp(a[1], q[1], k), lerp(a[2], q[2], k), { c: C('#ffe090'), vy: .25, l: .8, s: .11, q: 1, g: 0 }); }
      const e = B.pts[B.pts.length - 1]; if (B.hit || Math.random() < .2) v.part(e[0], e[1], e[2], { c: C('#ffd060'), vx: (Math.random() - .5) * 4, vy: Math.random() * 3, vz: (Math.random() - .5) * 4, g: 7, l: .5, s: .15, q: 1 });
    }
  }
  if (!d.hook) { d.hook = 1; d.gone.push(() => { const left = v.g && v.g.w.uses.some(q => q.kind === 'mirror' && q !== u && hyp(q.x - v.g.p.x, q.z - v.g.p.z) < 46); if (!left && v.beamG) { v.sc.remove(v.beamG); v.beamG = null; } }); }
  tickMarker(v, u, d.k, t, true, 4.2);
});

// ---------- ohne duší ----------
const FCOL = ['#4a9cff', '#5ee060', '#ffb830'];
const fire = poi((v, u, o, d) => {
  o.rotation.y = 0; const c = FCOL[u.i];
  mesh(v, o, b => {
    cy(b, OBS, 0, .15, 0, 1.25, .3, 1, 10); b.add(tor(.035), c, [0, .31, 0], [2.3, 2.3, .6], [PI / 2, 0, 0], .8, ST);
    for (let i = 0; i < 3; i++) { const a = i * TAU / 3; bx(b, IRON, Math.sin(a) * .5, .75, Math.cos(a) * .5, .14, 1.1, .14, a, -.32, 0, ME); ba(b, BRONZE, Math.sin(a) * .68, .3, Math.cos(a) * .68, .22, .16, .22, ME); }
    cy(b, BRONZE, 0, 1.3, 0, .68, .34, 1.5, 18, 0, 0, ME); b.add(tor(.07), GOLD, [0, 1.47, 0], [1.6, 1.6, 1.4], [PI / 2, 0, 0], 0, ME); cy(b, DARK, 0, 1.48, 0, .66, .04, 1, 18);
    // stĺpik so soškou: šakal, kobra, sokol
    bx(b, OBS, 0, .9, -1.25, .5, 1.5, .4); bx(b, BRONZE, 0, 1.68, -1.25, .66, .1, .56, 0, 0, 0, ME);
    if (u.i === 0) { ba(b, IRON, 0, 1.95, -1.3, .34, .5, .3, ME); ba(b, IRON, 0, 2.3, -1.22, .28, .3, .3, ME); bx(b, IRON, 0, 2.24, -1.0, .13, .12, .3, 0, 0, 0, ME); for (const s of [1, -1]) { b.add(cone(4), IRON, [s * .11, 2.56, -1.26], [.13, .38, .08], [0, 0, -s * .2], 0, ME); ba(b, c, s * .08, 2.34, -1.07, .06, .06, .05, ME, 2); } }
    else if (u.i === 1) { for (let i = 0; i < 3; i++) b.add(tor(.14), '#3c6a3a', [0, 1.78 + i * .09, -1.25], [.5 - i * .08, .5 - i * .08, .5], [PI / 2, 0, 0], 0, ME); bx(b, '#3c6a3a', 0, 2.15, -1.25, .13, .5, .13, 0, .15, 0, ME); ba(b, '#487c42', 0, 2.38, -1.2, .48, .56, .14, ME); ba(b, '#3c6a3a', 0, 2.56, -1.08, .2, .18, .28, ME); for (const s of [1, -1]) ba(b, c, s * .07, 2.6, -.95, .06, .06, .05, ME, 2); }
    else { ba(b, BRONZE, 0, 1.98, -1.27, .36, .56, .34, ME); ba(b, BRONZE, 0, 2.34, -1.2, .27, .27, .27, ME); b.add(cone(5), GOLD, [0, 2.3, -1.0], [.11, .22, .11], [PI / 2 + .6, 0, 0], 0, ME); for (const s of [1, -1]) { bx(b, BRONZE, s * .24, 1.97, -1.33, .12, .48, .22, 0, 0, s * .3, ME); ba(b, c, s * .09, 2.38, -1.09, .06, .06, .05, ME, 2); } ba(b, c, 0, 2.62, -1.22, .2, .2, .08, ME, 1.6); }
  });
  d.k = marker(o, 1.75);
}, (v, u, o, d, t) => {
  if (o.parent) o.parent.rotation.y = 0;
  const y = worldY(u) + 1.55, c = d.c || (d.c = C(FCOL[u.i])), lit = u.lit, n = lit === 2 ? 4 : lit === 1 ? 2 : 0;
  for (let i = 0; i < n; i++) if (Math.random() < .8) v.part(u.x + (Math.random() - .5) * .7, y, u.z + (Math.random() - .5) * .7, { c, q: 4, vy: (lit === 2 ? 2.4 : 1.3) * (.5 + Math.random()), vx: (Math.random() - .5) * .5, vz: (Math.random() - .5) * .5, d: .97, l: .5 + Math.random() * .4, s: lit === 2 ? .8 : .45, s1: .12, k: 1 });
  if (!lit && Math.random() < .08) v.part(u.x + (Math.random() - .5) * .8, y, u.z + (Math.random() - .5) * .8, { c, q: 1, vy: .5, l: 1.2, s: .1, g: 0 });
  if (lit && Math.random() < .03) v.glow(u.x, y + .6, u.z, c, lit === 2 ? 30 : 16, .9, 9);
  const k = fresh(v, u, d); if (k === 'light' || k === 'burn') { v.F.pillar(u.x, y - 1.4, u.z, k === 'burn' ? 1.3 : .8, k === 'burn' ? 12 : 6, c, 1.3); v.glow(u.x, y + 1, u.z, c, 80, 1, 14); v.F.ground(0, u.x, y - 1.5, u.z, 4, c, .8); } else if (k === 'out') for (let i = 0; i < 24; i++) v.part(u.x + (Math.random() - .5), y + Math.random() * .5, u.z + (Math.random() - .5), { c: C('#2a2630'), q: 2, vy: 1 + Math.random() * 2, l: 1.3, s: .7, s1: 1.8, a: .5 });
  tickMarker(v, u, d.k, t, true, 4);
});

// ---------- päť brán úloh ----------
function jackal(b, x, z, s) {
  bx(b, SAND2, x, .35, z, 1.0 * s, .7, 1.5 * s); bx(b, OBS, x, 1.02, z - .12 * s, .46 * s, .6 * s, .95 * s, 0, -.12); ba(b, OBS, x, 1.45, z + .15 * s, .46 * s, .7 * s, .48 * s); ba(b, OBS, x, 2.0, z + .22 * s, .42 * s, .42 * s, .46 * s); bx(b, OBS, x, 1.92, z + .55 * s, .19 * s, .18 * s, .46 * s);
  for (const e of [1, -1]) { b.add(cone(4), OBS, [x + e * .15 * s, 2.42, z + .16 * s], [.18 * s, .58 * s, .12 * s], [0, 0, -e * .16], 0, ST); ba(b, '#ffc040', x + e * .11 * s, 2.06, z + .44 * s, .07, .07, .05, ME, 1.4); bx(b, OBS, x + e * .17 * s, .82, z + .5 * s, .14 * s, .16 * s, .6 * s); }
  b.add(tor(.14), GOLD, [x, 1.74, z + .19 * s], [.5 * s, .5 * s, .4], [PI / 2, 0, 0], 0, ME);
}
// bočné veže: stoja mimo priechodu šírky w
function towers(b, w, h, col, col2, cap) {
  for (const s of [1, -1]) { const x = s * (w / 2 + .95); bx(b, col2, x, .3, 0, 2.2, .6, 2.6); for (let i = 0; i < 6; i++) { const k = 1 - i * .045; bx(b, i % 2 ? col : col2, x, .6 + i * h / 6 + h / 12, 0, 1.75 * k, h / 6 - .02, 2.1 * k); } bx(b, cap, x, h + .72, 0, 1.6, .22, 2.0); bx(b, col2, x, h + .98, 0, 1.4, .3, 1.7); }
}
// voda nad hrádzou: rovnaký materiál ako rieka, hĺbka pri okrajoch klesá k nule, takže breh je mäkký
function river(v, u, w, l) {
  const c = Math.abs(Math.cos(u.ry || 0)), s = Math.abs(Math.sin(u.ry || 0)), W = c * w + s * l, H = s * w + c * l, n = 4, nx = Math.ceil(W * n) + 1, nz = Math.ceil(H * n) + 1, wl = worldY(u) + .28, data = new Uint16Array(nx * nz * 2), R = rng(31), K = Array.from({ length: 144 }, () => R());
  const noise = (x, z) => { const i = Math.floor(x), j = Math.floor(z), f = x - i, h = z - j, at = (a, b) => K[((a % 12 + 12) % 12) * 12 + (b % 12 + 12) % 12]; return lerp(lerp(at(i, j), at(i + 1, j), f), lerp(at(i, j + 1), at(i + 1, j + 1), f), h); };
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const x = (i + .5) / n, z = (j + .5) / n, e = Math.min(x, W - x, z, H - z) - noise(x * .9, z * .9) * 1.3; data[(j * nx + i) * 2] = T.DataUtils.toHalfFloat(wl - clamp(e / 1.8, -.12, 1) * 1.15); }
  const tex = new T.DataTexture(data, nx, nz, T.RGFormat, T.HalfFloatType); tex.minFilter = tex.magFilter = T.LinearFilter; tex.needsUpdate = true;
  const mat = waterMat({ lk: v.lk, hw: nx / n, hh: nz / n, wl }, tex); mat.uniforms.org.value.set(u.x - W / 2, u.z - H / 2);
  const geo = new T.PlaneGeometry(w, l).rotateX(-PI / 2); geo.userData.own = 1; const m = new T.Mesh(geo, mat); m.renderOrder = 1; m.receiveShadow = true; m.userData = { wl, free: () => { mat.dispose(); tex.dispose(); } }; return m;
}
const BG = [
  // 0: hrádza sa dvíha z vody
  (v, u, o, d) => {
    const L = u.len || 10, w = 7; d.slabs = []; const n = 8, sl = (L + 2) / n;
    for (let i = 0; i < n; i++) d.slabs.push(mesh(v, o, b => { const R = rng(i * 7 + 3); for (let k = 0; k < 3; k++) bx(b, (i + k) % 2 ? SAND : '#a89066', -2 + k * 2 + R.range(-.05, .05), -.42, 0, 1.95, .86, sl - .08, 0, 0, R.range(-.01, .01)); for (const s of [1, -1]) { bx(b, LIGHT, s * 3.15, -.1, 0, .34, .5, sl - .1); if (i % 2 === 0) { cy(b, SAND2, s * 3.15, .5, 0, .2, .8, .75, 8); ba(b, GOLD, s * 3.15, 1.0, 0, .3, .3, .3, ME); } } }, 0, 0, -L / 2 - 1 + sl * (i + .5)));
    mesh(v, o, b => { for (const z of [1, -1]) for (const s of [1, -1]) { const x = s * 4.0, zz = z * (L / 2 + .6); bx(b, SAND2, x, .2, zz, 1.1, 1.6, 1.1); bx(b, SAND, x, 2.2, zz, .62, 2.6, .62); b.add(cone(4), GOLD, [x, 3.78, zz], [.86, .6, .86], [0, PI / 4, 0], 0, ME); for (let i = 0; i < 4; i++) bx(b, TEAL, x, 1.5 + i * .46, zz + .33, .3, .16, .03); } }, 0, 0, 0, true);
    d.water = river(v, u, w + 1.4, L + .4); d.gone.push(d.water.userData.free); o.add(d.water);
  },
  // 1: dvere Anubisovej hrobky
  (v, u, o, d) => {
    const w = u.wide || 6, z = (u.shift || 0) + 1.3;
    mesh(v, o, b => { towers(b, w, 4.2, SAND, SAND2, LIGHT); bx(b, LIGHT, 0, 4.5, 0, w + 3.4, .7, 1.7); bx(b, SAND2, 0, 5.0, 0, w + 4, .3, 2.0); for (let i = -7; i <= 7; i++) bx(b, i % 2 ? GOLD : LAPIS, i * w / 16, 4.5, .87, w / 24, .5, .04); ba(b, GOLD, 0, 5.3, .3, .9, .9, .3, ME); for (const s of [1, -1]) bx(b, GOLD, s * 1.15, 5.25, .3, 1.6, .2, .12, 0, 0, -s * .14, ME); jackal(b, -w / 2 - .95, 1.9, 1.15); jackal(b, w / 2 + .95, 1.9, 1.15); }, 0, 0, z - .2, true);
    d.door = mesh(v, o, b => {
      bx(b, '#8c744e', 0, 2.05, 0, w + .1, 4.1, .55); for (const y of [.35, 3.75]) bx(b, BRONZE, 0, y, .3, w - .3, .22, .07, 0, 0, 0, ME); for (const s of [1, -1]) { bx(b, SAND2, s * (w / 2 - .5), 2.05, .3, .5, 3.2, .08); for (let i = 0; i < 6; i++) bx(b, GOLD, s * (w / 2 - .5), .9 + i * .48, .36, .26, .2, .03, 0, 0, i % 2 ? .6 : 0, ME); }
      for (const e of [1, -1]) { symbol(b, 2, 0, 2.35, .34 * e, 2.3); b.add(tor(.12), GOLD, [0, 1.0, .34 * e], [.62, .62, .5], [0, 0, 0], 0, ME); ba(b, DARK, 0, 1.02, .34 * e, .18, .18, .1); bx(b, DARK, 0, .83, .34 * e, .09, .28, .08); }
    }, 0, 0, z, true);
    d.lock = mesh(v, o, b => { for (const e of [1, -1]) ba(b, '#ffd060', 0, 0, .42 * e, .2, .2, .12, ME, 3); }, 0, 1.02, z);
  },
  // 2: brána s kamenným prekladom na reťaziach od pilierov
  (v, u, o, d) => {
    const w = u.wide || 6, z = (u.shift || 0) + 1.2;
    mesh(v, o, b => { towers(b, w, 4.6, GRAN, '#6e3e34', LIGHT); for (const s of [1, -1]) { const x = s * (w / 2 + .95); for (const f of [1, -1]) { ba(b, GOLD, x, 3.7, 1.02 * f, .9, .9, .5, ME); ba(b, BRONZE, x, 3.62, 1.3 * f, .46, .4, .34, ME); for (let i = 0; i < 10; i++) { const a = i * TAU / 10; bx(b, BRONZE, x + Math.cos(a) * .55, 3.7 + Math.sin(a) * .55, 1.02 * f, .28, .14, .12, 0, 0, a, ME); } for (const e of [1, -1]) ba(b, '#ff5030', x + e * .13, 3.8, 1.47 * f, .11, .11, .07, ME, 1.8); }
      cy(b, BRONZE, x, 5.85, 0, .5, .3, 1.3, 10, 0, 0, ME); ba(b, '#ff7030', x, 6.2, 0, .5, .7, .5, LM.fire, 2.6); } }, 0, 0, z, true);
    d.leaves = [1, -1].map(s => mesh(v, o, b => { const lw = w / 2; for (let i = 0; i < 6; i++) bx(b, i % 2 ? WOOD : '#4e3018', -s * (i + .5) * lw / 6, 1.75, 0, lw / 6 - .03, 3.5, .28, 0, 0, 0, WO); for (const y of [.4, 1.75, 3.1]) { for (const e of [1, -1]) { bx(b, BRONZE, -s * lw / 2, y, .16 * e, lw - .1, .24, .06, 0, 0, 0, ME); for (let i = 0; i < 6; i++) ba(b, GOLD, -s * (i + .5) * lw / 6, y, .2 * e, .14, .14, .12, ME); } } }, s * w / 2, 0, z, true));
    d.lintel = mesh(v, o, b => { bx(b, LIGHT, 0, 0, 0, w + 3.2, 1.25, 1.5); bx(b, SAND, 0, .72, 0, w + 2.6, .22, 1.3); for (const e of [1, -1]) { bx(b, RED, 0, -.05, .77 * e, w + 2.4, .5, .05); for (let i = -6; i <= 6; i++) bx(b, GOLD, i * (w + 2) / 13, -.05, .81 * e, .2, .3, .03, 0, 0, i % 2 ? .7 : 0, ME); ba(b, GOLD, 0, .15, .85 * e, 1.1, 1.1, .3, ME); } for (const s of [1, -1]) b.add(tor(.14), IRON, [s * (w / 2 + 1.3), .75, 0], [.7, .7, .5], [0, 0, 0], 0, ME); }, 0, 4.35, z, true);
    d.chains = new T.Group(); o.add(d.chains); d.broken = mesh(v, o, b => { const R = rng(12); for (let i = 0; i < 20; i++) bx(b, i % 3 ? LIGHT : WOOD, R.range(-w / 2 - 1, w / 2 + 1), R.range(.1, .45), R.range(-1.8, 2.2), R.range(.3, 1), R.range(.2, .6), R.range(.25, .8), R() * 3, R() * .7, R() * .7); }, 0, 0, z); d.z = z;
  },
  // 3: pyramídová pečať
  (v, u, o, d) => {
    const w = u.wide || 6, z = (u.shift || 0) + 1.3;
    mesh(v, o, b => { towers(b, w, 4.4, '#c2aa7c', SAND2, GOLD); bx(b, LIGHT, 0, 4.75, 0, w + 3.2, .6, 1.5); for (let i = 0; i < 4; i++) bx(b, i % 2 ? '#c2aa7c' : SAND, 0, 5.3 + i * .46, 0, w + 1.8 - i * 1.75, .46, 1.3 - i * .18); b.add(cone(4), GOLD, [0, 7.5, 0], [1.3, 1.1, 1.3], [0, PI / 4, 0], .4, ME); }, 0, 0, z, true);
    d.door = mesh(v, o, b => { bx(b, '#9e8862', 0, 2.2, -.1, w + .1, 4.4, .5); for (const s of [1, -1]) for (let i = 0; i < 5; i++) for (const e of [1, -1]) bx(b, SAND2, s * (w / 2 - .45 - i * .14), 2.2, -.1 + e * (.27 + i * .012), .09, 3.9 - i * .3, .06); }, 0, 0, z, true);
    mesh(v, o, b => { for (const s of [1, -1]) { const x = s * (w / 2 + .95); cy(b, BRONZE, x, 5.65, 0, .85, .22, 1, 24, 0, 0, ME); b.add(tor(.06), GOLD, [x, 5.78, 0], [1.7, 1.7, 1.2], [PI / 2, 0, 0], 0, ME); for (let i = 0; i < 12; i++) { const a = i * PI / 6; bx(b, GOLD, x + Math.cos(a) * 1.02, 5.7, Math.sin(a) * 1.02, .34, .08, .1, -a, 0, 0, ME); } } }, 0, 0, z);
    d.tops = [1, -1].map(s => { const m = new T.Mesh(new T.CircleGeometry(.72, 24).rotateX(-PI / 2), addMat(0xff8a20, 0)); m.geometry.userData.own = 1; m.position.set(s * (w / 2 + .95), 5.8, z); o.add(m); return m; });
    d.seal = new T.Group(); d.seal.position.set(0, BY + .15, z + .32); o.add(d.seal);
    d.sealM = mesh(v, d.seal, b => { cy(b, BRONZE, 0, 0, 0, 1.25, .2, 1, 32, PI / 2, 0, ME); b.add(tor(.05), GOLD, [0, 0, .13], [2.5, 2.5, 1.6], [0, 0, 0], 0, ME); cy(b, GOLD, 0, 0, .1, .62, .1, 1, 24, PI / 2, 0, ME); for (let i = 0; i < 16; i++) { const a = i * PI / 8; bx(b, GOLD, Math.cos(a) * .92, Math.sin(a) * .92, .13, i % 2 ? .34 : .48, .1, .06, 0, 0, a, ME); } symbol(b, 0, 0, -.02, .2, .62, '#7a3018'); }); d.seals = [d.seal];
    d.hot = new T.Mesh(new T.CircleGeometry(1.2, 32), addMat(0xff7020, 0)); d.hot.geometry.userData.own = 1; d.hot.position.z = .28; d.seal.add(d.hot);
    d.crack = mesh(v, d.seal, b => { const R = rng(5); for (let j = 0; j < 7; j++) { let a = j * .9 + R(), r = .05; for (let k = 0; k < 5; k++) { const na = a + R.range(-.4, .4), nr = r + .25; bx(b, '#fff0b0', Math.cos(na) * (r + nr) / 2, Math.sin(na) * (r + nr) / 2, .24, nr - r + .04, .05, .03, 0, 0, na, ME, 2.6); a = na; r = nr; } } });
    const back = d.seal.clone(); back.position.z = z - .55; back.rotation.y = PI; o.add(back); d.seals.push(back);
  },
  // 4: brána Duatu
  (v, u, o, d) => {
    const w = u.wide || 6, z = (u.shift || 0) + 1.2;
    mesh(v, o, b => {
      towers(b, w, 4.4, '#34262c', OBS, '#4a2a26'); for (const s of [1, -1]) { const x = s * (w / 2 + .95); for (const [dx, h, r] of [[0, 2.2, 0], [.5, 1.4, .4], [-.45, 1.1, -.35]]) b.add(cone(5), OBS, [x + dx * s, 5.4 + h / 2, 0], [.6, h, .6], [0, 0, -r * s], 0, ST); for (const f of [1, -1]) ba(b, '#ff4020', x, 3.6, 1.05 * f, .34, .46, .2, LM.crystal, 1.8); ba(b, '#ff5020', x, 7.9, 0, .34, .5, .34, LM.crystal, 2.2); }
      bx(b, '#34262c', 0, 4.9, 0, w + 3, .55, 1.3); for (let i = -5; i <= 5; i++) b.add(cone(4), i % 2 ? OBS : '#5a2a22', [i * (w + 1.6) / 11, 5.45 + (i % 2 ? 0 : .2), 0], [.4, i % 2 ? .6 : 1, .4], [0, PI / 4, 0], 0, ST);
    }, 0, 0, z, true);
    d.bars = mesh(v, o, b => { for (let i = 0; i < 7; i++) { const x = -w / 2 + .45 + i * (w - .9) / 6; cy(b, OBS, x, 2.1, 0, .17, 4.2, .8, 6); b.add(cone(5), '#5a2a22', [x, 4.45, 0], [.44, .6, .44], [0, 0, 0], 0, ST); } for (const y of [1.1, 3.1]) bx(b, IRON, 0, y, 0, w, .2, .2, 0, 0, 0, ME); }, 0, 0, z, true);
    d.soul = new T.Mesh(new T.PlaneGeometry(w, 4.3, 1, 1), addMat(0xff3a20, .22)); d.soul.geometry.userData.own = 1; d.soul.position.set(0, 2.15, z); o.add(d.soul);
    d.orbs = [0, 1, 2].map(i => mesh(v, o, b => ba(b, FCOL[i], 0, 0, 0, .62, .62, .62, LM.crystal, 2.6), (i - 1) * 1.5, 5.95, z + .5));
    mesh(v, o, b => { for (let i = 0; i < 3; i++) b.add(tor(.09), IRON, [(i - 1) * 1.5, 5.95, z + .5], [.9, .9, .7], [0, 0, 0], 0, ME); });
  },
];
const bgTick = [
  (v, u, o, d, t, k) => {
    const n = d.slabs.length; d.slabs.forEach((m, i) => { const q = ease(clamp(k * 1.6 - (n - 1 - i) / n * .6, 0, 1)); m.position.y = lerp(-1.7, .02, q) + (q > 0 && q < 1 ? Math.sin(t * 40 + i) * .03 : 0); });
    d.water.position.y = lerp(.28, -1.5, ease(clamp(k * 1.3, 0, 1))); d.water.material.uniforms.wl.value = d.water.userData.wl + d.water.position.y - .28; d.water.visible = k < .9;
    if (k > .02 && k < .95 && Math.random() < .9) for (let i = 0; i < 2; i++) { const p = local(o, u, (Math.random() < .5 ? -1 : 1) * (3 + Math.random()), .1, (Math.random() - .5) * (u.len || 10)); v.part(p[0], p[1], p[2], { c: C('#bfeaf4'), vy: 2 + Math.random() * 2.5, vx: (Math.random() - .5) * 2, vz: (Math.random() - .5) * 2, g: 9, l: .7, s: .22, q: 0 }); }
  },
  (v, u, o, d, t, k) => {
    d.door.position.y = -ease(k) * 4.25; d.door.position.x = k > 0 && k < 1 ? Math.sin(t * 55) * .025 : 0; const has = !!v.g.hero.isl?.task?.[1]?.k; d.lock.visible = has && k === 0; d.lock.scale.setScalar(1 + .25 * Math.sin(t * 5));
    if (k > 0 && k < 1 && Math.random() < .5) { const p = local(o, u, (Math.random() - .5) * 6, .2, (u.shift || 0) + 1.8); dust(v, p[0], p[1], p[2], .8, 4); v.kick(u.x, u.z, .2); }
  },
  (v, u, o, d, t, k) => {
    const fall = ease(clamp(k * 2.2, 0, 1)), piers = u.piers || [];
    d.lintel.position.y = lerp(4.35, .55, fall * fall); d.lintel.rotation.z = fall * .09; d.lintel.rotation.x = fall * .12;
    const br = clamp(k * 2.2 - .75, 0, 1); d.leaves.forEach((m, i) => { const s = i ? -1 : 1; m.rotation.x = -br * 1.45; m.rotation.y = s * br * .5; m.position.y = -br * .15; }); d.broken.visible = br > .1;
    // reťaze od hlavíc pilierov k prekladu; keď pilier padne, reťaz povolí
    const key = piers.map(q => q.f <= 0 ? 0 : 1).join() + '|' + (fall > 0 ? Math.round(fall * 20) : 0);
    if (d.ck !== key) {
      d.ck = key; d.chains.traverse(q => q.geometry && q.geometry.dispose()); d.chains.clear(); const b = new PB(), a = o.parent ? o.parent.rotation.y : u.ry || 0, c = Math.cos(a), s = Math.sin(a), w = u.wide || 6;
      for (const q of piers) { const dx = q.x - u.x, dz = q.z - u.z, lx = dx * c - dz * s, lz = dx * s + dz * c, side = lx < 0 ? -1 : 1, A = [side * (w / 2 + 1.3), d.lintel.position.y + .9, d.z], up = q.f > 0, B = up ? [lx - side * 1.2, (q.y || 0) - (u.y || 0) + PH - .2, lz] : [lerp(A[0], lx, .28), .15, lerp(A[2], lz, .28)];
        const len = hyp(B[0] - A[0], B[1] - A[1], B[2] - A[2]), n = Math.max(2, Math.round(len / .55)); for (let i = 0; i < n; i++) { const f = (i + .5) / n, p = [lerp(A[0], B[0], f), lerp(A[1], B[1], f) - (up ? 1.1 : .2) * 4 * f * (1 - f), lerp(A[2], B[2], f)], f2 = (i + 1.3) / n, q2 = [lerp(A[0], B[0], f2), lerp(A[1], B[1], f2) - (up ? 1.1 : .2) * 4 * f2 * (1 - f2), lerp(A[2], B[2], f2)], dd = [q2[0] - p[0], q2[1] - p[1], q2[2] - p[2]];
          b.add(box(), i % 2 ? '#7a5a34' : '#a07c46', p, i % 2 ? [.3, len / n * 1.15, .1] : [.1, len / n * 1.15, .3], [Math.atan2(dd[2], dd[1]), 0, -Math.atan2(dd[0], hyp(dd[1], dd[2]))], 0, ME); } }
      if (!b.empty) d.chains.add(new T.Mesh(b.geo(), mats(v)[0]));
    }
    if (k > .42 && !d.boom && u.anim > -50) { d.boom = 1; for (let i = -2; i <= 2; i++) { const p = local(o, u, i * 1.8, 0, d.z); dust(v, p[0], p[1], p[2], 2, 16); } v.kick(u.x, u.z, 1.1); }
  },
  (v, u, o, d, t, k) => {
    const burn = u.burn || 0, gone = clamp(k * 2.5, 0, 1);
    d.hot.material.opacity = k > 0 ? (1 - gone) : burn * (.55 + .25 * Math.sin(t * 11));
    for (const m of d.tops) { m.material.opacity = k > 0 ? .85 : burn * (.6 + .3 * Math.sin(t * 9)); if (burn > 0 && Math.random() < burn * .35) { const p = local(o, u, m.position.x, 5.9, m.position.z); v.part(p[0], p[1], p[2], { c: C('#ffb040'), vy: 1.6 + Math.random(), l: .9, s: .3, q: 1, g: -1 }); } }
    d.seals.forEach((q, i) => { const c = q.children[2]; c.visible = burn > .35; c.scale.setScalar(clamp((burn - .35) * 1.6, .1, 1)); q.position.x = burn > .6 && k === 0 ? Math.sin(t * 60) * .03 * burn : 0; q.visible = gone < 1; q.scale.setScalar(1 + gone * .35); q.rotation.z = gone * gone * (i ? -2 : 2); });
    d.door.position.y = -ease(clamp(k * 1.4 - .4, 0, 1)) * 4.55;
    if (burn > 0 && k === 0 && Math.random() < burn) { const p = local(o, u, (Math.random() - .5) * 2, BY + (Math.random() - .5) * 2, (u.shift || 0) + 1.8); v.part(p[0], p[1], p[2], { c: C('#ffb040'), vy: 1.5 + Math.random(), l: .8, s: .18, q: 1, g: -1 }); }
    if (k > .02 && !d.boom && u.anim > -50) { d.boom = 1; const p = local(o, u, 0, BY, (u.shift || 0) + 1.9); v.F.flare(p[0], p[1], p[2], 3.5, C('#ffd070'), .5); v.debris(p[0], p[1] - 1.4, p[2], 40, C('#c89a40'), 7, 6); v.glow(p[0], p[1], p[2], C('#ffc050'), 160, 1.2, 20); v.kick(u.x, u.z, .9); }
  },
  (v, u, o, d, t, k) => {
    const f = v.g.hero.isl?.task?.[4]?.f || 0, ok = !!v.g.hero.isl?.task?.[4]?.ok; d.orbs.forEach((m, i) => { m.visible = ok || i < f; m.position.y = 5.95 + Math.sin(t * 2 + i) * .06; });
    d.bars.position.y = -ease(k) * 4.9; d.soul.material.opacity = (.2 + .06 * Math.sin(t * 3)) * (1 - k); d.soul.visible = k < 1;
    if (k < 1 && Math.random() < .35) { const p = local(o, u, (Math.random() - .5) * 6, Math.random() * 3, (u.shift || 0) + 1.3); v.part(p[0], p[1], p[2], { c: C(k > 0 ? '#ffe0a0' : '#ff5030'), vy: .8 + Math.random(), l: 1.2, s: .2, q: 1, g: -.5 }); }
  },
];
const DVA = vzhlad2({ bx, cy, ba, mesh, marker, tickMarker, fresh, poi, local, dust, C, ease, face });
const bossgate = poi((v, u, o, d) => { if (u.reg > 4) { DVA.brana(v, o, d, u.reg, u.wide || 6, (u.shift || 0) + 1.2, 4.6); d.k = marker(o, 1.5, 0, (u.shift || 0) + 3); return; } BG[u.reg](v, u, o, d); d.k = marker(o, 1.5, 0, u.reg ? (u.shift || 0) + 3 : (u.len || 10) / 2 + 1.5); },
  (v, u, o, d, t) => {
    const k = prog(v, u); if (u.reg > 4) { DVA.hyb(v, u, o, d, t, u.reg, k); return tickMarker(v, u, d.k, t, u.reg === 8 && (v.g.hero.isl?.task?.[8]?.k || []).every(Boolean) && !u.open, 4); } bgTick[u.reg](v, u, o, d, t, k);
    if (k > 0 && k < 1 && Math.random() < .12) v.kick(u.x, u.z, .25);
    tickMarker(v, u, d.k, t, u.reg === 1 && !!v.g.hero.isl?.task?.[1]?.k, 4);
  });

// ---------- brány medzi regiónmi ----------
const RG = [
  // 0: pieskovcový pylón s dvoma krídlami, ktoré sa otvoria
  (v, o, d, w, z) => {
    mesh(v, o, b => { towers(b, w, 5.4, SAND, SAND2, LIGHT); for (const s of [1, -1]) { const x = s * (w / 2 + .95); for (const e of [1, -1]) { bx(b, LAPIS, x, 3.6, e * .93, .55, 1.6, .05); for (let i = 0; i < 4; i++) bx(b, GOLD, x, 3.0 + i * .4, e * .96, .34, .18, .03, 0, 0, i % 2 ? .6 : 0, ME); } cy(b, WOOD, x, 7.9, 0, .07, 2.6, 1, 6, 0, 0, WO); bx(b, RED, x + .4, 8.7, 0, .75, .8, .04, 0, 0, 0, CL); } bx(b, LIGHT, 0, 5.3, 0, w, .5, 1.2); ba(b, GOLD, 0, 5.8, 0, 1.0, 1.0, .25, ME); for (const s of [1, -1]) for (let i = 0; i < 4; i++) bx(b, i % 2 ? TEAL : GOLD, s * (.8 + i * .5), 5.65 - i * .02, 0, .48, .3 - i * .05, .12, 0, 0, -s * .06, ME); }, 0, 0, z, true);
    d.move = [1, -1].map(s => mesh(v, o, b => { const lw = w / 2; bx(b, WOOD, -s * lw / 2, 2.45, 0, lw - .04, 4.9, .3, 0, 0, 0, WO); for (const y of [.5, 1.9, 3.3, 4.6]) bx(b, BRONZE, -s * lw / 2, y, 0, lw - .1, .2, .4, 0, 0, 0, ME); for (const e of [1, -1]) { symbol(b, 0, -s * lw / 2, 2.6, e * .22, 1.5); ba(b, GOLD, -s * (lw - .45), 2.0, e * .24, .3, .3, .18, ME); } }, s * w / 2, 0, z, true));
  }, (v, o, d, k) => d.move.forEach((m, i) => { m.rotation.y = (i ? -1 : 1) * ease(k) * 1.72; }),
  // 1: levia mreža z červenej žuly, klesá do zeme
  (v, o, d, w, z) => {
    mesh(v, o, b => { towers(b, w, 4.8, GRAN, '#6b3a32', GOLD); for (const s of [1, -1]) { const x = s * (w / 2 + .95); bx(b, GRAN, x, 6.2, 0, 1.0, .9, 1.6); ba(b, GRAN, x, 7.0, .45, 1.0, .95, .9); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; bx(b, '#b0663e', x + Math.cos(a) * .55, 7.0 + Math.sin(a) * .55, .25, .4, .2, .3, 0, 0, a); } ba(b, '#6b3a32', x, 6.86, .92, .42, .3, .26); for (const e of [1, -1]) ba(b, '#ff6030', x + e * .2, 7.14, .9, .11, .11, .08, ME, 2); cy(b, GOLD, x, 7.62, .3, .36, .1, 1, 14, PI / 2 - .3, 0, ME); } }, 0, 0, z, true);
    d.move = mesh(v, o, b => { for (let i = 0; i <= 9; i++) { const x = -w / 2 + .25 + i * (w - .5) / 9; bx(b, BRONZE, x, 2.1, 0, .2, 4.2, .22, 0, 0, 0, ME); b.add(cone(4), GOLD, [x, 4.45, 0], [.32, .5, .32], [0, 0, 0], 0, ME); } for (const y of [.9, 2.3, 3.7]) bx(b, IRON, 0, y, 0, w, .24, .3, 0, 0, 0, ME); for (const e of [1, -1]) { cy(b, GRAN, 0, 2.3, e * .2, 1.0, .18, 1, 24, PI / 2); symbol(b, 2, 0, 2.3, e * .34, 1.15); } }, 0, 0, z, true);
  }, (v, o, d, k) => { d.move.position.y = -ease(k) * 4.9; },
  // 2: slnečná brána: zlaté krídla disku sa rozsunú do veží
  (v, o, d, w, z) => {
    mesh(v, o, b => { towers(b, w, 5.0, '#cbb488', '#a58c60', GOLD); for (const s of [1, -1]) { const x = s * (w / 2 + .95); b.add(cone(4), GOLD, [x, 7.4, 0], [1.5, 2.4, 1.5], [0, PI / 4, 0], .35, ME); for (let i = 0; i < 6; i++) bx(b, TEAL, x, 1.4 + i * .65, 1.0, .9 - i * .07, .12, .05); } bx(b, GOLD, 0, 5.35, 0, w, .16, .5, 0, 0, 0, ME); }, 0, 0, z, true);
    d.move = [1, -1].map(s => mesh(v, o, b => { const lw = w / 2, x = -s * lw / 2; for (let i = 0; i < 5; i++) bx(b, i % 2 ? GOLD : '#b98a34', -s * (i + .5) * lw / 5, 2.3, 0, lw / 5 - .04, 4.6, .24, 0, 0, 0, ME); for (const y of [.3, 4.3]) bx(b, BRONZE, x, y, 0, lw, .3, .34, 0, 0, 0, ME); for (const e of [1, -1]) { for (let i = 0; i <= 8; i++) { const a = -PI / 2 + i * PI / 8; bx(b, '#ffe090', -s * lw + s * 1.45 * Math.cos(a), 2.3 + Math.sin(a) * 1.45, e * .16, .55, .13, .08, 0, 0, s * a, ME, .7); } ba(b, '#fff0b0', -s * (lw - .3), 2.3, e * .14, .9, 1.5, .2, ME, .9); } }, s * w / 2, 0, z, true));
  }, (v, o, d, k) => d.move.forEach(m => { m.scale.x = 1 - ease(k) * .93; }),
  // 3: obsidiánové tŕne Setove sa rozpadnú do zeme
  (v, o, d, w, z) => {
    mesh(v, o, b => { towers(b, w, 4.6, '#3a2a30', OBS, '#5a2a22'); for (const s of [1, -1]) { const x = s * (w / 2 + .95); b.add(cone(5), OBS, [x, 7.0, 0], [1.3, 2.6, 1.3], [0, 0, 0], 0, ST); ba(b, OBS, x, 4.2, 1.1, .8, .8, .6); bx(b, OBS, x, 4.05, 1.55, .26, .24, .6, 0, .35); for (const e of [1, -1]) { bx(b, OBS, x + e * .24, 4.8, 1.1, .16, .6, .14, 0, 0, -e * .2); ba(b, '#ff3020', x + e * .18, 4.3, 1.4, .12, .09, .08, ME, 2.4); } } }, 0, 0, z, true);
    d.move = []; const R = rng(9); for (let i = 0; i < 11; i++) { const x = -w / 2 + .35 + i * (w - .7) / 10, h = R.range(3.2, 5.6); d.move.push(mesh(v, o, b => { b.add(cone(5), i % 3 ? OBS : '#40242a', [0, h / 2, 0], [R.range(.9, 1.25), h, R.range(.8, 1.1)], [R.range(-.14, .14), R() * 3, R.range(-.22, .22)], 0, ST); b.add(cone(4), '#c03018', [.14, h * .28, .2], [.3, h * .5, .3], [.1, 0, -.3], .9, ST); }, x, 0, z + R.range(-.35, .35), true)); }
  }, (v, o, d, k) => d.move.forEach((m, i) => { const q = ease(clamp(k * 1.7 - (Math.abs(i - 5) / 5) * .6, 0, 1)); m.position.y = -q * 6.2; m.rotation.z = q * (i % 2 ? .35 : -.35); }),
];
const regiongate = poi((v, u, o, d) => { if (u.reg > 4) return DVA.brana(v, o, d, u.reg, u.wide || 10, u.shift || 0, 5.4); RG[u.reg * 2](v, o, d, u.wide || 10, u.shift || 0); }, (v, u, o, d, t) => {
  const k = prog(v, u); if (u.reg > 4) return DVA.hyb(v, u, o, d, t, u.reg, k); RG[u.reg * 2 + 1](v, o, d, k);
  if (k > 0 && k < 1) { if (Math.random() < .5) { const p = local(o, u, (Math.random() - .5) * (u.wide || 10), .2, (u.shift || 0) + (Math.random() - .5) * 2); dust(v, p[0], p[1], p[2], 1, 5); } v.kick(u.x, u.z, .2); if (!d.flash) { d.flash = 1; const p = local(o, u, 0, 3, u.shift || 0); v.glow(p[0], p[1], p[2], C('#ffd890'), 90, 2.5, 18); } }
});

// ---------- Veľká brána ----------
const greatgate = poi((v, u, o, d) => {
  const g = v.g, br = d.br = brana(v, { kind: 'exit' }, g.L.th, 0x66d0ff, null, g.w.act, -1), q = br.userData.br, K = 1.75;
  br.children[0].scale.setScalar(K); br.children[0].userData.keep = 1; q.R *= K; q.cy *= K; q.z *= K; q.hl.scale.setScalar(q.R * .92); br.rotation.y = -q.rot; br.position.y = .5; d.proxy = { position: { x: u.x, y: 0, z: u.z }, rotation: { y: 0 }, userData: br.userData }; o.add(br); // portál počíta hladinu vo svete
  const H = 1.95 * K, mr = g.w.act === 1, K1 = mr ? '#d8d4c8' : SAND, K2 = mr ? '#a8a498' : SAND2, OZ = mr ? '#2c5f8a' : TEAL;
  mesh(v, o, b => {
    for (let i = 0; i < 3; i++) bx(b, i % 2 ? K1 : K2, 0, .09 + i * .16, 0, 15 - i * 1.3, .18, 7 - i * 1.3);
    for (const s of [1, -1]) { const x = s * (H * 1.55); bx(b, K2, x, .6, 1.4, 1.5, 1.2, 1.5); for (const [dy, w] of [[1.2, 1.0], [3.4, .82], [5.6, .66]]) bx(b, K1, x, dy + 1.1, 1.4, w, 2.2, w); b.add(cone(4), GOLD, [x, 9.55, 1.4], [1.0, 1.3, 1.0], [0, PI / 4, 0], .5, ME); for (let i = 0; i < 9; i++) bx(b, i % 2 ? GOLD : OZ, x, 2 + i * .6, 1.4 + .46 - i * .018, .36, .2, .04, 0, 0, 0, ME); cy(b, IRON, s * 3.6, 1.0, 2.9, .5, .4, 1.4, 12, 0, 0, ME); cy(b, K2, s * 3.6, .55, 2.9, .25, .9, .7, 8); }
  }, 0, 0, 0, true);
  d.orbs = mesh(v, o, b => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ba(b, '#8fe0ff', Math.cos(a) * q.R * 1.18, q.cy + .5 + Math.sin(a) * q.R * 1.18, .75, .34, .34, .2, LM.crystal, 2.4); } });
  d.gone.push(() => br.dispatchEvent({ type: 'removed' })); d.k = marker(o, 2.2, 0, 3.2);
}, (v, u, o, d, t) => {
  face(o); const k = prog(v, u), g = v.g, q = d.br.userData.br;
  d.orbs.visible = k > .12; if (k > .2) (d.proxy.position.y = worldY(u) + .5, tickBrana(v, u, d.proxy, g)); else q.hl.visible = false;
  if (k > 0) for (const s of [1, -1]) if (Math.random() < .7) { const p = local(o, u, s * 3.6, 1.35, 2.9); v.part(p[0], p[1], p[2], { c: C('#60c0ff'), q: 4, vy: 1.4 + Math.random() * 1.6, l: .6, s: .7, s1: .1 }); }
  if (k > 0 && k < .9 && u.anim > -50) {
    if (!d.started) { d.started = 1; for (let i = 0; i < 4; i++) v.later(i * .7, () => { const p = local(o, u, 0, 4, 1); v.glow(p[0], p[1], p[2], C('#8fd8ff'), 140, 1.2, 26); v.F.ground(0, u.x, worldY(u) + .7, u.z, 8 + i * 2, C('#8fd8ff'), 1); for (const s of [1, -1]) { const a = local(o, u, s * 3.4, 0, 1.4); v.F.pillar(a[0], a[1], a[2], .9, 22, C('#ffd870'), 1.3); } }); }
    if (Math.random() < .9) for (let i = 0; i < 3; i++) { const a = Math.random() * TAU, p = local(o, u, Math.cos(a) * q.R * 1.5, q.cy + Math.sin(a) * q.R * 1.5, .8), c = local(o, u, 0, q.cy, .8); v.part(p[0], p[1], p[2], { c: C('#a0e4ff'), vx: (c[0] - p[0]) * 1.4, vy: (c[1] - p[1]) * 1.4, vz: (c[2] - p[2]) * 1.4, g: 0, l: .6, s: .24, q: 1 }); }
  }
  tickMarker(v, u, d.k, t, !!u.open, 8);
});

export const POI3D = { wheel, tomb, stele, pillar, mirror, fire, bossgate, regiongate, greatgate, ...DVA.POI };
