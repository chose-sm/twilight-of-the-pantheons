// created by Samuel 31.12.2026
// ===== 3D podoba úloh a brán Grécka a Ríma (zóny 5–14). Pomôcky (H) dodá prekazky3d.js. =====
import * as T from 'three';
import { LM, cone, oct, tor, cyl } from './mesh.js';
import { clamp, rng, TAU } from './util.js';
import { KRUH, NABOJE } from './prekazky2.js';

const PI = Math.PI, ST = LM.stone, WO = LM.wood, ME = LM.metal, FI = LM.fire, KR = LM.crystal;
const MRAMOR = '#d8d4c8', MRAM2 = '#a8a498', TRAV = '#c0ac8c', TRAV2 = '#8c7a60', TUF = '#4a4644', TUF2 = '#322e30', ZLATO = '#d8ac48', BRONZ = '#8a6236', DREVO = '#6a4628', ZELEZO = '#3c3a3e', TMA = '#141216', MED = '#4f9a88';
// vzhľad brány podľa kraja: kameň, tmavší kameň, rímsa, ozdoba, žiara, výplň dverí a pohyb
const TEMA = {
  5: [MRAMOR, '#7e9a9c', '#c8dcd8', MED, '#50d8f0', 'retaz', 'dole'], 6: ['#5c6058', '#3e443e', '#6e6a80', '#8a6ab8', '#b070ff', 'hmla', 'zmizne'], 7: [MRAMOR, MRAM2, '#e8e2d0', ZLATO, '#ffd880', 'bronz', 'kridla'],
  8: ['#4c4a56', '#2e2c38', '#6a6878', '#9adcc0', '#70ffc0', 'kosti', 'dole'], 9: ['#e4e0d4', '#b0b4c0', ZLATO, ZLATO, '#90c8ff', 'zlato', 'zasun'], 10: [TUF, TUF2, '#6a3a28', '#c05a28', '#ff7020', 'platy', 'hore'],
  11: ['#8a9080', '#5c6456', '#a8b098', '#d8d8f0', '#c8d8ff', 'trne', 'dole'], 12: [TRAV, TRAV2, MRAMOR, ZLATO, '#ffd070', 'bronz', 'kridla'], 13: [TRAV, '#8a5a44', '#c8b090', '#a02820', '#ff5030', 'drevo', 'pad'], 14: ['#54505e', '#36323e', ZLATO, ZLATO, '#ffb850', 'kolesa', 'tocka'],
};

export function vzhlad2({ bx, cy, ba, mesh, marker, tickMarker, fresh, poi, local, dust, C, ease, face }) {
  const sut = (v, u, c, n = 18) => { v.debris(u.x, (u.y || 0) + 1, u.z, n, C(c), 4, 4); dust(v, u.x, u.y || 0, u.z, 1.6, 12); }, zaz = (v, u, c, y = 0) => { const k = C(c); v.F.pillar(u.x, (u.y || 0) + y, u.z, 1, 9, k, 1.3); v.glow(u.x, (u.y || 0) + y + 1.5, u.z, k, 90, 1.1, 15); };
  const plam = (v, u, y, c, sila) => { if (Math.random() < sila) v.part(u.x + (Math.random() - .5) * .8, (u.y || 0) + y, u.z + (Math.random() - .5) * .8, { c, q: 4, vy: 1.6 + Math.random() * 2.2, vx: (Math.random() - .5) * .6, vz: (Math.random() - .5) * .6, d: .97, l: .7, s: .85, s1: .12, k: 1 }); };
  const kruh = (o, r, c) => { const m = new T.Mesh(new T.RingGeometry(r - .16, r, 64).rotateX(-PI / 2), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, fog: false })); m.geometry.userData.own = 1; m.position.y = .12; o.add(m); return m; };
  const lucSvetla = (o, c, r = .5, h = 14) => { const m = new T.Mesh(new T.CylinderGeometry(r * .5, r, h, 14, 1, true), new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, fog: false })); m.geometry.userData.own = 1; m.position.y = h / 2; o.add(m); return m; };
  const uloha = (v, z) => v.g.hero.isl?.task?.[z] || {};

  // ---------- 5: maják ----------
  const majak = poi((v, u, o, d) => {
    mesh(v, o, b => {
      cy(b, '#8a9490', 0, .22, 0, 2.2, .44, 1, 16); cy(b, MRAMOR, 0, .62, 0, 1.85, .4, .94, 16);
      for (let i = 0; i < 6; i++) { const r = 1.5 - i * .1; cy(b, i % 2 ? MRAMOR : '#b8c8c4', 0, 1.25 + i * .86, 0, r, .84, .94, 14); }
      bx(b, TMA, 0, 1.45, 1.4, .8, 1.5, .2); bx(b, MED, 0, 2.3, 1.42, 1.1, .16, .3, 0, 0, 0, ME); for (let i = 0; i < 3; i++) bx(b, TMA, 0, 3.1 + i * 1.05, 1.24 - i * .12, .26, .5, .12);
      cy(b, MRAMOR, 0, 6.1, 0, 1.4, .26, 1.1, 16); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; cy(b, MRAMOR, Math.sin(a) * 1.05, 6.75, Math.cos(a) * 1.05, .1, 1.1, 1, 7); } cy(b, BRONZ, 0, 6.5, 0, .55, .4, 1.5, 14, 0, 0, ME);
      b.add(cone(8), MED, [0, 7.75, 0], [2.9, .9, 2.9], [0, 0, 0], 0, ME); ba(b, ZLATO, 0, 8.3, 0, .3, .5, .3, ME);
    }, 0, 0, 0, true);
    d.ohen = mesh(v, o, b => { ba(b, '#ffb040', 0, 0, 0, .9, 1.1, .9, FI, 3); }, 0, 7, 0); d.kruh = kruh(o, KRUH, 0x80e0ff); d.luc = lucSvetla(o, 0xffc870, .9, 16); d.luc.position.y = 15; d.k = marker(o, 2.6);
  }, (v, u, o, d, t) => {
    face(o); const w = uloha(v, 5).ok ? 1 : (uloha(v, 5).w || [])[u.i] || 0; d.ohen.visible = w > 0; d.ohen.scale.setScalar((.35 + w * .75) * (1 + Math.sin(t * 13) * .06)); d.kruh.material.opacity = u.hori ? .5 + .25 * Math.sin(t * 5) : 0; d.luc.material.opacity = w >= 1 ? .1 + .03 * Math.sin(t * 2) : 0;
    if (w > 0) plam(v, u, 6.9, C('#ff9a30'), .25 + w * .5); const f = fresh(v, u, d); if (f) zaz(v, u, '#ffc060', f === 'burn' ? 6 : 1); tickMarker(v, u, d.k, t, true, 9.2);
  });
  // ---------- 6: byliny a kotol ----------
  const bylina = poi((v, u, o, d) => {
    mesh(v, o, b => { const R = rng(u.i * 31 + 7); for (let i = 0; i < 7; i++) ba(b, i % 2 ? '#4a5048' : '#3a4038', Math.sin(i * .9) * 1.15, .16, Math.cos(i * .9) * 1.15, R.range(.4, .7), .36, R.range(.4, .6)); });
    d.kvet = mesh(v, o, b => { const R = rng(u.i * 17 + 3), c = ['#c080ff', '#80c0ff', '#ff90d0'][u.i % 3]; for (let i = 0; i < 9; i++) { const a = i * TAU / 9, l = R.range(.25, .7), h = R.range(.7, 1.3); bx(b, '#3a6a3c', Math.sin(a) * l, h / 2, Math.cos(a) * l, .06, h, .06, a, R.range(-.2, .2), 0, LM.leaf || ST); for (let k = 0; k < 5; k++) { const q = k * TAU / 5; ba(b, c, Math.sin(a) * l + Math.sin(q) * .13, h, Math.cos(a) * l + Math.cos(q) * .13, .15, .09, .15, KR, 1.5); } ba(b, '#fff0b0', Math.sin(a) * l, h + .03, Math.cos(a) * l, .1, .1, .1, KR, 2.4); } }); d.k = marker(o, 1.4);
  }, (v, u, o, d, t) => { d.kvet.visible = !u.used; d.kvet.rotation.y = Math.sin(t * .8) * .12; if (!u.used && Math.random() < .12) v.part(u.x + (Math.random() - .5) * 1.6, (u.y || 0) + .4, u.z + (Math.random() - .5) * 1.6, { c: C('#d0a0ff'), q: 1, vy: .6, l: 1.6, s: .14, g: 0 }); if (fresh(v, u, d)) zaz(v, u, '#b070ff'); tickMarker(v, u, d.k, t, true, 2.7); });
  const kotol = poi((v, u, o, d) => {
    mesh(v, o, b => { for (let i = 0; i < 3; i++) { const a = i * TAU / 3; cy(b, ZELEZO, Math.sin(a) * .8, .45, Math.cos(a) * .8, .1, .9, .7, 6, 0, 0, ME); } ba(b, '#34303a', 0, 1.1, 0, 2.3, 1.5, 2.3, ME); b.add(tor(.09), BRONZ, [0, 1.62, 0], [2.1, 2.1, 1.4], [PI / 2, 0, 0], 0, ME); for (let i = 0; i < 5; i++) bx(b, DREVO, Math.sin(i * 1.26) * .5, .14, Math.cos(i * 1.26) * .5, .16, .16, 1, i * 1.26, 0, 0, WO); ba(b, '#ff8030', 0, .24, 0, .8, .4, .8, FI, 2);
      for (const s of [0, 1, 2]) { const a = s * TAU / 3 + 1, x = Math.sin(a) * 2.1, z = Math.cos(a) * 2.1; bx(b, '#5c6058', x, .7, z, .5, 1.4, .5, a); ba(b, '#8a8a90', x, 1.65, z, .4, .5, .4); } });
    d.var = mesh(v, o, b => cy(b, '#a060f0', 0, 0, 0, .9, .06, 1, 20, 0, 0, KR, 1.4), 0, 1.6, 0); d.k = marker(o, 1.9);
  }, (v, u, o, d, t) => { const n = (uloha(v, 6).b || []).reduce((a, x) => a + (x ? 1 : 0), 0); d.var.scale.set(1, 1, 1); if (Math.random() < .1 + n * .2) v.part(u.x + (Math.random() - .5) * 1.4, (u.y || 0) + 1.7, u.z + (Math.random() - .5) * 1.4, { c: C(n ? '#c080ff' : '#707080'), q: 2, vy: .9 + n * .4, l: 1.4, s: .5, s1: 1.1, a: .45 }); if (fresh(v, u, d)) zaz(v, u, '#c070ff', 1.5); tickMarker(v, u, d.k, t, !!uloha(v, 6).k, 3.6); });
  // ---------- 7: sova a sošky ----------
  const sovaTelo = (b, s, c, oko) => { ba(b, c, 0, .75 * s, 0, .95 * s, 1.35 * s, .8 * s, ME); ba(b, c, 0, 1.6 * s, .05 * s, .82 * s, .7 * s, .7 * s, ME); for (const e of [1, -1]) { b.add(cone(4), c, [e * .28 * s, 1.98 * s, 0], [.2 * s, .34 * s, .16 * s], [0, 0, -e * .3], 0, ME); ba(b, oko, e * .18 * s, 1.66 * s, .34 * s, .24 * s, .24 * s, .1 * s, KR, 2.2); ba(b, TMA, e * .18 * s, 1.66 * s, .39 * s, .1 * s, .1 * s, .06 * s); bx(b, c, e * .47 * s, .78 * s, -.05 * s, .16 * s, 1.0 * s, .6 * s, 0, .12, e * .1, ME); } b.add(cone(4), '#ffb040', [0, 1.5 * s, .4 * s], [.13 * s, .24 * s, .13 * s], [PI - .5, 0, 0], 0, ME); };
  const sova = poi((v, u, o, d) => { mesh(v, o, b => { cy(b, MRAM2, 0, .15, 0, 1.6, .3, 1, 16); cy(b, MRAMOR, 0, 1.0, 0, .75, 1.5, .9, 14); cy(b, MRAMOR, 0, 1.82, 0, .95, .22, 1.1, 14); }); d.s = mesh(v, o, b => sovaTelo(b, 1.15, '#d8a840', '#a0f0ff'), 0, 1.92, 0); d.k = marker(o, 1.9); },
    (v, u, o, d, t) => { face(o); const P = v.g.w.prek?.T[7]; d.s.rotation.y = P?.ukaz ? Math.sin(t * 3) * .5 : Math.sin(t * .6) * .2; if (fresh(v, u, d)) zaz(v, u, '#a0e8ff', 1); tickMarker(v, u, d.k, t, true, 5); });
  const SCOL = ['#ffd060', '#80e070', '#60b8ff', '#e070e0'];
  const soska = poi((v, u, o, d) => {
    const c = SCOL[u.i]; mesh(v, o, b => { cy(b, MRAM2, 0, .14, 0, 1.0, .28, 1, 12); cy(b, MRAMOR, 0, .75, 0, .5, 1.0, .9, 12); cy(b, MRAMOR, 0, 1.3, 0, .66, .16, 1.1, 12); b.add(tor(.05), c, [0, .3, 0], [1.8, 1.8, .8], [PI / 2, 0, 0], .5, ST); });
    d.znak = mesh(v, o, b => { if (u.i === 0) sovaTelo(b, .62, c, '#ffffff'); else if (u.i === 1) { cy(b, '#6a5030', 0, .4, 0, .09, .8, .7, 6, 0, 0, WO); for (let i = 0; i < 8; i++) { const a = i * 2.4; ba(b, c, Math.sin(a) * .34, .8 + (i % 3) * .2, Math.cos(a) * .34, .42, .3, .42); } } else if (u.i === 2) { cy(b, c, 0, .75, 0, .72, .14, 1, 24, PI / 2, 0, ME); b.add(tor(.08), ZLATO, [0, .75, .06], [1.44, 1.44, 1.2], [0, 0, 0], 0, ME); ba(b, ZLATO, 0, .75, .12, .4, .4, .2, ME); } else for (let i = 0; i < 9; i++) { const a = i * .8; ba(b, c, Math.sin(a) * (.38 - i * .022), .14 + i * .14, Math.cos(a) * (.38 - i * .022), .26, .22, .26, ME); } }, 0, 1.38, 0);
    d.luc = lucSvetla(o, SCOL[u.i], .75, 9); d.k = marker(o, 1.25);
  }, (v, u, o, d, t) => { face(o); const z = u.zar == null ? 9 : v.g.time - u.zar, q = clamp(1 - z / .75, 0, 1); d.luc.material.opacity = q * .55; d.znak.scale.setScalar(1 + q * .35); if (q > .95 && !d.bol) { d.bol = 1; v.glow(u.x, (u.y || 0) + 2, u.z, C(SCOL[u.i]), 70, .6, 11); } if (q < .5) d.bol = 0; fresh(v, u, d); const P = v.g.w.prek?.T[7]; tickMarker(v, u, d.k, t, P?.krok >= 0, 3.6); });
  // ---------- 8: člnok veliteľa mŕtvych ----------
  const kapitan = poi((v, u, o, d) => {
    mesh(v, o, b => { for (let i = 0; i < 7; i++) { const k = (i - 3) / 3, w = 1.25 * (1 - k * k * .72); bx(b, i % 2 ? '#3a3230' : '#4a403a', 0, .3 + k * k * .35, k * 2.2, w, .14, .78, 0, -k * .3, 0, WO); for (const s of [1, -1]) bx(b, '#50463e', s * w / 2, .62 + k * k * .45, k * 2.2, .1, .6, .78, 0, -k * .25, -s * .28, WO); } for (const e of [1, -1]) { bx(b, '#3a3230', 0, 1.35, e * 2.55, .16, 1.3, .16, 0, -e * .35, 0, WO); ba(b, '#d8d0bc', 0, 2.05, e * 2.78, .4, .46, .42, LM.bone); for (const s of [1, -1]) ba(b, '#70ffc0', s * .09, 2.08, e * 2.98, .1, .1, .06, KR, 2.4); } bx(b, DREVO, .9, 1.0, .3, .09, 2.8, .09, 0, .9, -.4, WO); for (let i = 0; i < 6; i++) ba(b, '#5a5866', Math.sin(i * 1.1) * 1.5, .14, Math.cos(i * 1.1) * 1.8, .5, .3, .4); });
    d.lampa = mesh(v, o, b => { b.add(oct(), '#80ffd0', [0, 0, 0], [.34, .5, .34], [0, 0, 0], 2.6, KR); }, 0, 2.7, 0); d.k = marker(o, 2);
  }, (v, u, o, d, t) => { d.lampa.visible = !u.used; d.lampa.position.y = 2.7 + Math.sin(t * 1.8) * .12; d.lampa.rotation.y = t; if (!u.used && Math.random() < .1) v.part(u.x + (Math.random() - .5) * 2, (u.y || 0) + .3, u.z + (Math.random() - .5) * 3, { c: C('#60d8a8'), q: 2, vy: .5, l: 1.6, s: .5, s1: 1, a: .3 }); if (fresh(v, u, d)) zaz(v, u, '#80ffd0'); tickMarker(v, u, d.k, t, true, 4); });
  // ---------- 9: bleskozvod ----------
  const hrom = poi((v, u, o, d) => {
    mesh(v, o, b => { cy(b, '#9ca0ac', 0, .2, 0, 1.4, .4, .95, 8); cy(b, MRAMOR, 0, .7, 0, .95, .6, .85, 8); for (let i = 0; i < 4; i++) { const a = i * PI / 2; bx(b, ZLATO, Math.sin(a) * .9, .7, Math.cos(a) * .9, .14, 1.0, .3, a, .3, 0, ME); } cy(b, BRONZ, 0, 2.7, 0, .16, 3.6, .6, 8, 0, 0, ME); for (let i = 0; i < 4; i++) b.add(tor(.12), i % 2 ? ZLATO : MED, [0, 1.6 + i * .7, 0], [.8 - i * .12, .8 - i * .12, .7], [PI / 2, 0, 0], 0, ME); bx(b, ZLATO, .22, 4.75, 0, .14, .8, .14, 0, 0, -.5, ME); bx(b, ZLATO, .05, 5.15, 0, .5, .12, .14, 0, 0, .15, ME); bx(b, ZLATO, -.08, 5.6, 0, .14, .9, .14, 0, 0, -.5, ME); });
    d.gule = [0, 1].map(i => mesh(v, o, b => ba(b, '#90d0ff', 0, 0, 0, .5, .5, .5, KR, 3), i ? .7 : -.7, 3.3, 0)); d.kruh = kruh(o, 4.6, 0x90c8ff); d.k = marker(o, 1.8);
  }, (v, u, o, d, t) => {
    const n = uloha(v, 9).ok ? NABOJE : (uloha(v, 9).c || [])[u.i] || 0; d.gule.forEach((m, i) => { m.visible = i < n; m.position.set(Math.cos(t * 2 + i * PI) * .75, 3.3 + Math.sin(t * 3 + i) * .1, Math.sin(t * 2 + i * PI) * .75); }); const blizko = !u.used && Math.hypot(v.g.p.x - u.x, v.g.p.z - u.z) < 12; d.kruh.material.opacity = blizko ? .3 + .12 * Math.sin(t * 4) : 0;
    if (n && Math.random() < .15) v.sparks(u.x, (u.y || 0) + 4.8, u.z, 2, C('#a0d8ff'), 0, TAU, 2); if (fresh(v, u, d)) { zaz(v, u, '#a0d8ff'); v.F.pillar(u.x, u.y || 0, u.z, .5, 26, C('#e0f4ff'), .5); } tickMarker(v, u, d.k, t, true, 6.6);
  });
  // ---------- 10: parný ventil ----------
  const ventil = poi((v, u, o, d) => {
    mesh(v, o, b => { bx(b, TUF2, 0, .16, 0, 3, .32, 2.2); for (const s of [1, -1]) { cy(b, BRONZ, s * 1.05, 1.0, -.4, .3, 1.7, 1, 12, 0, 0, ME); cy(b, ZELEZO, s * 1.05, 1.9, -.4, .4, .16, 1, 12, 0, 0, ME); } cy(b, BRONZ, 0, 1.3, -.4, .46, 2.5, 1, 14, 0, PI / 2, ME); for (const x of [-.8, 0, .8]) b.add(tor(.1), ZELEZO, [x, 1.3, -.4], [1.06, 1.06, 1], [0, PI / 2, 0], 0, ME); cy(b, ZELEZO, 0, 1.3, .15, .13, .8, 1, 8, PI / 2, 0, ME); cy(b, '#c8b890', -1.05, 2.25, -.4, .3, .1, 1, 16, PI / 2, 0, ME); });
    d.kol = mesh(v, o, b => { b.add(tor(.1), '#a83820', [0, 0, 0], [1.3, 1.3, 1.1], [0, 0, 0], 0, ME); for (let i = 0; i < 3; i++) bx(b, '#a83820', 0, 0, 0, 1.2, .1, .1, 0, 0, i * PI / 3, ME); ba(b, ZLATO, 0, 0, .06, .24, .24, .16, ME); }, 0, 1.3, .58); d.ang = u.zav ? 6 : 0; d.k = marker(o, 1.8, 0, .4);
  }, (v, u, o, d, t) => {
    face(o); d.ang += ((u.zav ? 6 : (u.prog || 0) * 5) - d.ang) * .09; d.kol.rotation.z = -d.ang; const P = v.g.w.prek?.T[10], tl = P?.tlak > 0 ? 1 - P.tlak / P.max : 0;
    if (!u.zav && Math.random() < .55 + tl * .4) { const p = local(o, u, (Math.random() < .5 ? 1 : -1) * 1.05, 2, -.4); v.part(p[0], p[1], p[2], { c: C('#d8d8d8'), q: 2, vy: 2.4 + tl * 4 + Math.random(), l: 1, s: .45, s1: 1.7, a: .4 }); }
    const f = fresh(v, u, d); if (f === 'turn') zaz(v, u, '#ff9040'); else if (f === 'out') sut(v, u, '#c0c0c0'); tickMarker(v, u, d.k, t, !u.zav, 3.8);
  });
  // ---------- 11: Dianina laň ----------
  const lan = poi((v, u, o, d) => {
    const S = '#d8a860', S2 = '#f0dcb0', telo = d.telo = new T.Group(); o.add(telo);
    mesh(v, telo, b => { ba(b, S, 0, 1.25, 0, .72, .8, 1.7, LM.fur); ba(b, S2, 0, 1.08, .05, .56, .6, 1.4, LM.fur); ba(b, S, 0, 1.42, .72, .56, .76, .6, LM.fur); bx(b, S, 0, 1.9, 1.0, .28, .95, .32, 0, .5, 0, LM.fur); ba(b, S2, 0, 1.4, -.9, .2, .34, .24, LM.fur); });
    d.hlava = mesh(v, telo, b => { ba(b, S, 0, 0, .06, .36, .38, .5, LM.fur); ba(b, S2, 0, -.07, .34, .22, .2, .36, LM.fur); ba(b, TMA, 0, -.05, .52, .1, .09, .08); for (const s of [1, -1]) { ba(b, '#fff0a0', s * .15, .06, .22, .09, .1, .08, KR, 1.8); b.add(cone(5), S, [s * .26, .16, -.06], [.14, .34, .08], [0, 0, -s * 1.1], 0, LM.fur); for (const [x, y, z, l, r] of [[.14, .42, -.06, .56, .25], [.3, .78, -.12, .5, .5], [.2, .74, .06, .36, -.35], [.42, 1.05, -.12, .36, .15]]) bx(b, '#ffd870', s * x, y, z, .055, l, .055, 0, -.15, -s * r, ME, .9); } }, 0, 2.42, 1.26);
    d.nohy = [[.2, .55], [-.2, .55], [.2, -.55], [-.2, -.55]].map(([x, z]) => mesh(v, telo, b => { bx(b, S, 0, -.3, 0, .17, .62, .2, 0, 0, 0, LM.fur); bx(b, S, 0, -.76, .02, .1, .56, .12, 0, 0, 0, LM.fur); bx(b, TMA, 0, -1.03, .04, .13, .1, .16); }, x, 1.08, z)); d.kruh = kruh(o, 2.2, 0xffe0a0); d.k = marker(o, 1.6);
  }, (v, u, o, d, t) => {
    const p = o.parent; if (p) { p.position.x = u.x; p.position.z = u.z; p.position.y = u.y || 0; p.rotation.y = 0; } const P = v.g.w.prek?.T[11], bezi = !!P?.cesta; let da = ((u.rot || 0) - (d.rot ?? (u.rot || 0))) % TAU; if (da > PI) da -= TAU; if (da < -PI) da += TAU; d.rot = (d.rot ?? (u.rot || 0)) + da * .15; d.telo.rotation.y = d.rot;
    d.nohy.forEach((m, i) => { m.rotation.x = bezi ? Math.sin(t * 13 + (i === 0 || i === 3 ? 0 : PI)) * .8 : 0; }); d.telo.position.y = bezi ? Math.abs(Math.sin(t * 13)) * .2 : 0; d.hlava.rotation.x = bezi ? .15 : Math.sin(t * .7) * .25 + .05; d.hlava.rotation.y = bezi ? 0 : Math.sin(t * .45) * .5; d.kruh.material.opacity = .25 + .1 * Math.sin(t * 3); if (Math.random() < (bezi ? .7 : .15)) v.part(u.x + (Math.random() - .5), (u.y || 0) + .4 + Math.random() * 1.4, u.z + (Math.random() - .5), { c: C('#ffe0a0'), q: 1, vy: .5, l: 1.1, s: .13, g: 0 }); fresh(v, u, d); tickMarker(v, u, d.k, t, !bezi, 4.6);
  });
  // ---------- 12: socha s dvoma tvárami ----------
  const janus = poi((v, u, o, d) => {
    mesh(v, o, b => { cy(b, TRAV2, 0, .16, 0, 1.15, .32, 1, 14); bx(b, TRAV, 0, .9, 0, 1.1, 1.2, 1.1); bx(b, MRAMOR, 0, 1.56, 0, 1.3, .16, 1.3); });
    d.s = mesh(v, o, b => { cy(b, MRAMOR, 0, .5, 0, .62, .9, .62, 14); ba(b, MRAMOR, 0, 1.2, 0, .8, 1.05, .95); for (const [e, c, g] of [[1, '#ffc850', 1.6], [-1, '#5a78b0', .5]]) { ba(b, c, 0, 1.22, e * .36, .62, .82, .42, ME, g * .3); for (const s of [1, -1]) { ba(b, e > 0 ? '#fff0a0' : TMA, s * .15, 1.32, e * .56, .13, .09, .06, KR, g); bx(b, MRAMOR, s * .15, 1.42, e * .55, .2, .05, .07); } bx(b, c, 0, 1.18, e * .6, .1, .24, .12, 0, 0, 0, ME); bx(b, TMA, 0, .98, e * .55, .22, .04, .05); if (e < 0) ba(b, MRAMOR, 0, .86, e * .42, .5, .5, .3); } b.add(tor(.09), ZLATO, [0, 1.55, 0], [.9, 1.05, .9], [PI / 2, 0, 0], .2, ME); }, 0, 1.64, 0);
    d.luc = lucSvetla(o, '#ffd070', .7, 10); d.k = marker(o, 1.5);
  }, (v, u, o, d, t) => { if (o.parent) o.parent.rotation.y = 0; const a = u.tvar ? FACE2 : FACE2 + PI; d.a = d.a == null ? a : d.a + (a - d.a) * .09; d.s.rotation.y = d.a; d.luc.material.opacity = u.tvar ? .13 + .04 * Math.sin(t * 2.4) : 0; if (fresh(v, u, d) === 'turn') dust(v, u.x, u.y || 0, u.z, 1.2, 8); tickMarker(v, u, d.k, t, true, 5); });
  const FACE2 = PI / 4;
  // ---------- 13: baranidlo ----------
  const baran = poi((v, u, o, d) => {
    const G = d.g = new T.Group(); o.add(G);
    mesh(v, G, b => { for (const s of [1, -1]) { bx(b, DREVO, s * 1.0, .85, 0, .22, .26, 4.2, 0, 0, 0, WO); for (const z of [-1.6, 0, 1.6]) { bx(b, DREVO, s * .62, 2.0, z, .18, 2.5, .2, 0, 0, s * .34, WO); } bx(b, '#7a2a20', s * .62, 2.75, 0, 1.6, .1, 4.4, 0, 0, -s * .72, LM.cloth); } bx(b, DREVO, 0, 3.2, 0, .24, .24, 4.5, 0, 0, 0, WO); for (const z of [-1.4, 1.4]) bx(b, DREVO, 0, .85, z, 2.1, .22, .22, 0, 0, 0, WO); }, 0, 0, 0, true);
    d.bar = mesh(v, G, b => { cy(b, '#7a5230', 0, 0, 0, .3, 4.6, 1, 12, PI / 2, 0, WO); for (const z of [-1.4, 0, 1.4]) b.add(tor(.1), ZELEZO, [0, 0, z], [.68, .68, .8], [0, 0, 0], 0, ME); ba(b, BRONZ, 0, .02, 2.45, .72, .74, .8, ME); bx(b, BRONZ, 0, -.12, 2.86, .4, .36, .4, 0, .2, 0, ME); for (const s of [1, -1]) for (let i = 0; i < 6; i++) { const a = i * .9; ba(b, ZLATO, s * (.42 + Math.sin(a) * (.26 - i * .025)), .12 + Math.cos(a) * (.26 - i * .025), 2.35, .17, .17, .24, ME); } }, 0, 1.45, .3);
    d.kol = [[1.25, 1.5], [-1.25, 1.5], [1.25, -1.5], [-1.25, -1.5]].map(([x, z]) => mesh(v, G, b => { b.add(cyl(1, 14), DREVO, [0, 0, 0], [1.3, .22, 1.3], [0, 0, PI / 2], 0, WO); b.add(tor(.07), ZELEZO, [0, 0, 0], [1.32, 1.32, 1.6], [0, PI / 2, 0], 0, ME); ba(b, ZELEZO, 0, 0, 0, .34, .3, .3, ME); bx(b, '#4e3018', 0, 0, 0, .26, 1.1, .14, 0, 0, 0, WO); bx(b, '#4e3018', 0, 0, 0, .26, .14, 1.1, 0, 0, 0, WO); }, x, .65, z)); d.kruh = kruh(o, 6, 0xffb060); d.k = marker(o, 2.6);
  }, (v, u, o, d, t) => {
    const p = o.parent; if (p) { p.position.x = u.x; p.position.z = u.z; p.position.y = u.y || 0; p.rotation.y = 0; } d.g.rotation.y = u.rot || 0; const dt = clamp(t - (d.lt ?? t), 0, .05); d.lt = t; if (u.ide) { d.ot = (d.ot || 0) + dt * 4; if (Math.random() < .12) dust(v, u.x, u.y || 0, u.z, .8, 3); } for (const m of d.kol) m.rotation.x = d.ot || 0;
    const q = u.naraz == null ? 9 : v.g.time - u.naraz; d.bar.position.z = .3 + (q < .5 ? Math.sin(q * TAU) * -.9 + .5 * Math.sin(q * PI * 2) : u.ide ? Math.sin(t * 3) * .1 : 0); const T13 = v.g.w.prek?.T[13]; d.kruh.material.opacity = T13?.ide && !u.used ? .3 + .1 * Math.sin(t * 3) : 0; if (fresh(v, u, d)) sut(v, u, '#8a7050', 10); tickMarker(v, u, d.k, t, !T13?.ide, 4.8);
  });
  // ---------- 14: presýpacie hodiny ----------
  const hodiny = poi((v, u, o, d) => {
    mesh(v, o, b => { cy(b, '#36323e', 0, .16, 0, 1.6, .32, 1, 12); for (let i = 0; i < 12; i++) { const a = i * TAU / 12; bx(b, ZLATO, Math.sin(a) * 1.35, .34, Math.cos(a) * 1.35, i % 3 ? .08 : .16, .05, .24, a, 0, 0, ME); } });
    d.h = new T.Group(); d.h.position.y = 2.15; o.add(d.h);
    mesh(v, d.h, b => { for (const s of [1, -1]) { cy(b, BRONZ, 0, s * 1.6, 0, 1.0, .2, 1, 16, 0, 0, ME); b.add(tor(.06), ZLATO, [0, s * 1.6, 0], [2.0, 2.0, 1.6], [PI / 2, 0, 0], 0, ME); } for (let i = 0; i < 4; i++) { const a = i * PI / 2 + .4; cy(b, BRONZ, Math.sin(a) * .88, 0, Math.cos(a) * .88, .08, 3.1, 1, 8, 0, 0, ME); } });
    const sk = new T.MeshBasicMaterial({ color: 0xa8d0e8, transparent: true, opacity: .2, depthWrite: false, side: T.DoubleSide }); const L = new T.Mesh(new T.LatheGeometry([[.72, 1.48], [.74, 1.1], [.5, .5], [.1, .05], [.1, -.05], [.5, -.5], [.74, -1.1], [.72, -1.48]].map(q => new T.Vector2(q[0], q[1])), 20), sk); L.geometry.userData.own = 1; d.h.add(L);
    const pi = (f) => mesh(v, d.h, b => b.add(cone(16), '#ffc860', [0, 0, 0], [1.3, 1.1, 1.3], [f, 0, 0], .9, KR)); d.hor = pi(PI); d.dol = pi(0); d.prud = mesh(v, d.h, b => cy(b, '#ffd880', 0, -.6, 0, .05, 1.4, 1, 6, 0, 0, KR, 1.6)); d.kruh = kruh(o, 12, 0xffc870); d.k = marker(o, 2);
  }, (v, u, o, d, t) => {
    face(o); const s = clamp(u.sype || 0, 0, 1), B = v.g.w.prek?.T[14]?.beh, bezi = B && B.u === u; d.hor.scale.setScalar(Math.max(.05, 1 - s)); d.hor.position.y = .1 + (1 - s) * .58; d.dol.scale.setScalar(Math.max(.05, s)); d.dol.position.y = -1.45 + s * .52; d.prud.visible = !!bezi; d.h.rotation.z = u.prog ? u.prog * PI * 2 : 0; d.kruh.material.opacity = bezi ? .25 + .1 * Math.sin(t * 6) : 0;
    const f = fresh(v, u, d); if (f === 'burn') zaz(v, u, '#ffd070'); else if (f === 'out') sut(v, u, '#c8a050'); tickMarker(v, u, d.k, t, !bezi, 5);
  });

  // ---------- brány: spoločná stavba so vzhľadom kraja ----------
  function veze(b, z, w, h) {
    const [c, c2, rim, oz, zi] = TEMA[z], okruhle = z < 10; for (const s of [1, -1]) {
      const x = s * (w / 2 + 1); bx(b, c2, x, .3, 0, 2.3, .6, 2.6);
      if (okruhle) { for (const f of [1, -1]) { for (let i = 0; i < 5; i++) cy(b, i % 2 ? c : c2, x, .6 + (i + .5) * h / 5, f * .62, .52, h / 5 - .03, .96, 12); cy(b, rim, x, h + .72, f * .62, .55, .3, 1.35, 12); } bx(b, c2, x, h / 2 + .5, 0, .8, h, .7); }
      else { for (let i = 0; i < 6; i++) bx(b, i % 2 ? c : c2, x, .6 + (i + .5) * h / 6, 0, 1.8, h / 6 - .03, 2.1); for (const f of [1, -1]) { cy(b, rim, x, .6 + h / 2, f * 1.1, .24, h, .9, 10); cy(b, rim, x, h + .5, f * 1.1, .3, .24, 1.4, 10); } }
      bx(b, rim, x, h + 1.0, 0, 2.3, .3, 2.6); ozdoba(b, z, x, h + 1.15, s); for (const f of [1, -1]) bx(b, oz, x, h * .62, f * 1.42, .5, .9, .06, 0, 0, 0, ME, .1); void zi;
    }
    bx(b, c, 0, h + .6, 0, w + 2, .7, 1.5); bx(b, rim, 0, h + 1.05, 0, w + 2.6, .2, 1.8);
    if (okruhle && z !== 8 && z !== 6) for (let i = 0; i < 4; i++) bx(b, i % 2 ? c2 : c, 0, h + 1.35 + i * .38, 0, (w + 2.4) * (1 - i * .24), .38, 1.4 - i * .1); else if (z >= 10) for (let i = -3; i <= 3; i++) bx(b, i % 2 ? oz : rim, i * (w + 1.6) / 7, h + 1.4, 0, .5, .5, .5, 0, 0, 0, ST);
    for (const f of [1, -1]) for (let i = -4; i <= 4; i++) bx(b, i % 2 ? oz : c2, i * (w + 1) / 9, h + .6, f * .78, .36, .3, .05, 0, 0, z === 7 || z === 9 ? 0 : i % 2 ? .78 : 0, ME);
  }
  // čo stojí na vežiach: podľa boha
  function ozdoba(b, z, x, y, s) {
    const zi = TEMA[z][4], oz = TEMA[z][3];
    if (z === 5) { cy(b, oz, x, y + 1, 0, .08, 2, 1, 6, 0, 0, ME); for (const e of [-1, 0, 1]) b.add(cone(4), oz, [x + e * .36, y + 2.1 + (e ? 0 : .25), 0], [.16, .7, .16], [0, 0, 0], 0, ME); bx(b, oz, x, y + 1.7, 0, .84, .12, .12, 0, 0, 0, ME); }
    else if (z === 6) { for (let i = 0; i < 3; i++) { const a = i * TAU / 3; ba(b, '#7a7688', x + Math.sin(a) * .3, y + .9, Math.cos(a) * .3, .46, .6, .46); } cy(b, '#6a6678', x, y + .35, 0, .5, .7, .8, 10); ba(b, zi, x, y + 1.6, 0, .36, .5, .36, KR, 2.4); }
    else if (z === 7) { ba(b, oz, x, y + .6, 0, .8, 1.1, .7, ME); ba(b, oz, x, y + 1.3, .05, .7, .6, .6, ME); for (const e of [1, -1]) { ba(b, '#a0f0ff', x + e * .15, y + 1.36, .34, .18, .18, .08, KR, 2); b.add(cone(4), oz, [x + e * .24, y + 1.66, 0], [.16, .3, .12], [0, 0, -e * .3], 0, ME); } }
    else if (z === 8) { for (const e of [-1, 0, 1]) { ba(b, '#3a3846', x + e * .5, y + .7 + (e ? 0 : .25), .2, .5, .5, .7); for (const q of [1, -1]) ba(b, zi, x + e * .5 + q * .1, y + .78 + (e ? 0 : .25), .52, .1, .08, .06, KR, 2.4); } }
    else if (z === 9) { for (const [dx, dy, l, r] of [[.2, .5, .9, -.5], [0, 1.0, .6, 1.45], [-.15, 1.6, 1.1, -.5]]) bx(b, oz, x + dx * s, y + dy, 0, .2, l, .2, 0, 0, r * s, ME, .5); }
    else if (z === 10) { cy(b, ZELEZO, x, y + .3, 0, .6, .5, 1.3, 10, 0, 0, ME); ba(b, '#ff7020', x, y + .8, 0, .9, 1.0, .9, FI, 2.6); }
    else if (z === 11) { b.add(tor(.09, PI * 1.3), oz, [x, y + .8, 0], [1.3, 1.3, 1], [0, 0, PI * .35], 1.0, ME); ba(b, zi, x, y + .8, 0, .3, .3, .3, KR, 2.2); }
    else if (z === 12) { ba(b, MRAMOR, x, y + .7, 0, .8, 1.1, 1.0); for (const e of [1, -1]) { ba(b, oz, x, y + .72, e * .4, .55, .75, .3, ME, .2); for (const q of [1, -1]) ba(b, TMA, x + q * .13, y + .82, e * .54, .1, .07, .05); } }
    else if (z === 13) { cy(b, ZLATO, x, y + 1, 0, .07, 2, 1, 6, 0, 0, ME); ba(b, ZLATO, x, y + 2.1, 0, .9, .3, .2, ME); ba(b, ZLATO, x, y + 2.25, .1, .26, .34, .26, ME); bx(b, '#a02820', x, y + 1.3, .02, .7, 1.0, .05, 0, 0, 0, LM.cloth); }
    else { b.add(tor(.12), oz, [x, y + .9, 0], [1.6, 1.6, 1.3], [0, 0, 0], .15, ME); for (let i = 0; i < 10; i++) { const a = i * TAU / 10; bx(b, oz, x + Math.cos(a) * .9, y + .9 + Math.sin(a) * .9, 0, .24, .2, .24, 0, 0, a, ME); } bx(b, oz, x, y + 1.1, .08, .08, .6, .08, 0, 0, 0, ME); bx(b, oz, x + .16, y + .9, .08, .4, .08, .08, 0, 0, 0, ME); }
  }
  // krídlo alebo celá výplň široká w (stred v x), vysoká h
  function vypln(b, z, x, w, h, i) {
    const [c, c2, rim, oz, zi, typ] = TEMA[z], R = rng(z * 7 + (i || 0));
    if (typ === 'retaz') { for (let q = 0; q < 4; q++) for (let k = 0; k < w / .5; k++) b.add(tor(.16), k % 2 ? '#5a6a68' : BRONZ, [x - w / 2 + .25 + k * .5, .8 + q * (h - 1.2) / 3 - Math.sin(k / (w / .5) * PI) * .3, 0], [.62, .42, .8], [k % 2 ? PI / 2 : 0, 0, 0], 0, ME); for (let k = 0; k < 4; k++) cy(b, MED, x - w / 2 + (k + .5) * w / 4, h / 2, .1, .14, h, 1, 8, 0, 0, ME); }
    else if (typ === 'kosti') { const n = Math.round(w / .75); for (let k = 0; k <= n; k++) { const X = x - w / 2 + k * w / n; cy(b, k % 2 ? '#d0c8b4' : '#a8a090', X, h / 2, 0, .13, h, .9, 7, 0, 0, LM.bone); ba(b, '#e0d8c4', X, h + .1, 0, .36, .42, .38, LM.bone); if (k % 2 === 0) for (const e of [1, -1]) ba(b, zi, X + e * .08, h + .14, .17, .08, .08, .05, KR, 2.2); } for (const y of [1, 2.6]) bx(b, ZELEZO, x, y, 0, w, .2, .22, 0, 0, 0, ME); }
    else if (typ === 'trne') { for (let k = 0; k < w * 2.4; k++) { const X = x + R.range(-w / 2, w / 2), H = R.range(h * .5, h * .95); bx(b, k % 2 ? '#3e4a2c' : '#54402c', X, H / 2, R.range(-.35, .35), .17, H, .17, R() * 3, R.range(-.18, .18), R.range(-.45, .45), WO); for (let q = 0; q < 3; q++) b.add(cone(4), '#c8c8b0', [X + R.range(-.25, .25), H * R(), R.range(-.4, .4)], [.1, .34, .1], [R() * 3, 0, R() * 3], 0, LM.bone); if (k % 4 === 0) ba(b, '#e8e8ff', X, H * .8, .36, .26, .26, .12, KR, 1.2); } }
    else if (typ === 'hmla') { for (let k = 0; k < 3; k++) { const X = x + (k - 1) * w / 3; b.add(tor(.05), oz, [X, h * .55, 0], [1.5, 1.5, 1], [0, 0, 0], 1.6, KR); for (let q = 0; q < 6; q++) { const a = q * TAU / 6 + k; bx(b, zi, X + Math.cos(a) * .4, h * .55 + Math.sin(a) * .4, 0, .5, .05, .05, 0, 0, a, KR, 1.6); } } }
    else if (typ === 'kolesa') { bx(b, c2, x, h / 2, 0, w, h, .3); for (let k = 0; k < 7; k++) { const r = R.range(.45, 1.0), X = x + R.range(-w / 2 + r, w / 2 - r), Y = R.range(r, h - r); for (const f of [1, -1]) { b.add(tor(.1), k % 2 ? ZLATO : BRONZ, [X, Y, f * .22], [r * 1.7, r * 1.7, 1], [0, 0, 0], .1, ME); for (let q = 0; q < 8; q++) { const a = q * TAU / 8; bx(b, k % 2 ? ZLATO : BRONZ, X + Math.cos(a) * r * .95, Y + Math.sin(a) * r * .95, f * .22, .2, .18, .14, 0, 0, a, ME); } } } }
    else { const P = typ === 'drevo' ? [DREVO, '#4e3018', WO] : typ === 'zlato' ? ['#d0a040', '#a87c2c', ME] : typ === 'platy' ? [ZELEZO, '#54484a', ME] : ['#7a5a34', '#8f6c40', ME], n = Math.max(3, Math.round(w / .62)); for (let k = 0; k < n; k++) bx(b, P[k % 2], x - w / 2 + (k + .5) * w / n, h / 2, 0, w / n - .03, h, .3, 0, 0, 0, P[2]); for (const y of [.4, h / 2, h - .4]) for (const f of [1, -1]) { bx(b, typ === 'platy' ? '#c05a28' : typ === 'zlato' ? '#f0d890' : BRONZ, x, y, f * .19, w - .1, .22, .08, 0, 0, 0, ME, typ === 'platy' ? .5 : 0); for (let k = 0; k < n; k++) ba(b, oz, x - w / 2 + (k + .5) * w / n, y, f * .25, .15, .15, .12, ME); } for (const f of [1, -1]) { b.add(tor(.1), oz, [x, h * .73, f * .24], [1.05, 1.05, .9], [0, 0, 0], .15, ME); ba(b, zi, x, h * .73, f * .24, .4, .4, .16, KR, 1.2); } }
    void c; void rim;
  }
  function brana(v, o, d, z, w, sh, h) {
    const pohyb = TEMA[z][6]; mesh(v, o, b => veze(b, z, w, h), 0, 0, sh, true); d.h = h; d.pohyb = pohyb;
    const dve = ['kridla', 'zasun', 'pad'].includes(pohyb); d.move = dve ? [1, -1].map(s => mesh(v, o, b => vypln(b, z, -s * w / 4, w / 2 - .03, h - .1, s), s * w / 2, 0, sh, true)) : pohyb === 'dole' && TEMA[z][5] === 'trne' ? [0, 1, 2, 3].map(i => mesh(v, o, b => vypln(b, z, 0, w / 4 + .3, h, i), -w / 2 + (i + .5) * w / 4, 0, sh, true)) : [mesh(v, o, b => vypln(b, z, 0, w, h - .1, 0), 0, 0, sh, true)];
    d.zavoj = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ color: TEMA[z][4], transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, fog: false })); d.zavoj.geometry.userData.own = 1; d.zavoj.position.set(0, h / 2, sh); o.add(d.zavoj);
  }
  function hyb(v, u, o, d, t, z, k) {
    const q = ease(k), h = d.h; d.zavoj.material.opacity = (d.pohyb === 'zmizne' ? .3 : .07) * (1 - q) * (1 + .3 * Math.sin(t * 2.5)); d.zavoj.visible = k < 1;
    d.move.forEach((m, i) => { const s = i ? -1 : 1; if (d.pohyb === 'kridla') m.rotation.y = s * q * 1.7; else if (d.pohyb === 'zasun') m.scale.x = 1 - q * .93; else if (d.pohyb === 'dole') m.position.y = -ease(clamp(k * 1.5 - i * .15, 0, 1)) * (h + 1.6); else if (d.pohyb === 'hore') { m.position.y = q * (h - .5); m.scale.y = 1 - q * .85; } else if (d.pohyb === 'pad') { const f = clamp(k * 2.4, 0, 1); m.rotation.x = -f * f * 1.5; m.rotation.y = s * f * .25; m.position.y = -f * .12; } else if (d.pohyb === 'tocka') { m.position.y = h / 2 * q; m.rotation.z = q * 5; m.scale.setScalar(Math.max(.001, 1 - q)); } else { m.scale.setScalar(Math.max(.001, 1 - q)); m.position.y = q * h * .55; } m.visible = !(k >= 1 && ['tocka', 'zmizne', 'dole'].includes(d.pohyb)); });
    if (k > 0 && k < 1) { if (!d.zab) { d.zab = 1; const p = local(o, u, 0, 2.5, u.shift || 0); v.glow(p[0], p[1], p[2], C(TEMA[z][4]), 110, 1.8, 18); v.kick(u.x, u.z, .7); } if (Math.random() < .5) { const p = local(o, u, (Math.random() - .5) * (u.wide || 8), .3 + Math.random() * 2, (u.shift || 0)); v.part(p[0], p[1], p[2], { c: C(TEMA[z][4]), q: 1, vy: 1.5, l: 1, s: .22, g: 0 }); if (Math.random() < .4) dust(v, p[0], u.y || 0, p[2], 1, 4); } }
  }
  return { POI: { majak, bylina, kotol, sova, soska, kapitan, hrom, ventil, lan, janus, baran, hodiny }, brana, hyb };
}

