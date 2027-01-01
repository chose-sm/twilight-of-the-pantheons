// created by Samuel 31.12.2026
// ===== Lovkyňa: stopy na koristi, sokol, povraz, číhanie, mesačný revír =====
import { R, TAU, clamp, hyp, d2, angTo } from './util.js'; import { spoj, hnevMax } from './triedy.js';
export const korist = (g, x, z, r = 16) => { const m = g.kor; return m && m.hp > 0 && !m.hide && !m.inv && m.st.mk > 0 && g.mobs.includes(m) && hyp(m.x - x, m.z - z) < r ? m : null; };
export function znac(g, m, n = 1) {
  if (g.hero.cls !== 'ran' || !m || m.hp <= 0 || m.def === 'urn' || m.inv) return; const o = m.st.mk > 0 ? m.mk || 0 : 0; m.mk = Math.min(hnevMax(g), o + n); m.st.mk = 8 + g.st.k.tim; g.kor = m; if (m.mk > o) g.ev('znak', { m, n: m.mk, plny: m.mk === hnevMax(g) });
}
// stopy sa minú pri zásahu silnou schopnosťou; vráti násobok poškodenia
export function minStopy(g, m, sk) {
  const n = m.st.mk > 0 ? m.mk || 0 : 0, K = g.st.k; if (!n) return 1; if (!(K.keep && R.chance(K.keep / 100))) { m.mk = 0; m.st.mk = 0; } if (K.heal) g.p.hp = Math.min(g.st.mhp, g.p.hp + g.st.mhp * K.heal / 100 * n); g.ev('stopy', { x: m.x, z: m.z, y: m.y, n, sc: m.sc }); return 1 + n * (15 + K.pw + (sk.hnp || 0)) / 100;
}
// najbližší cieľ k miestu, kam hráč mieri; korisť má prednosť
const ciel = (g, aim, r) => { const k = korist(g, g.p.x, g.p.z, r); if (k && d2(k, aim) < 9) return k; let t = null, bd = 1e9; for (const m of g.near(g.p.x, g.p.z, r)) { if (m.def === 'urn' || m.inv) continue; const D = d2(m, aim); if (D < bd) { bd = D; t = m; } } return bd < 7 ? t : k || t; };
function sokol(g, s, t, n, f = 1) {
  if (!t) return; const p = g.p, W = g.w, Q = { x0: p.x, z0: p.z, l: [], type: s.type, t: 0, sc: s.psc || 1 }, S = new Set(); let T = .42; g.ev('sokol', { q: Q }); g.snd('swing');
  for (let k = 0; k < n; k++) {
    const T0 = T; Q.l.push({ m: null, x: t.x, z: t.z, t: T0 }); if (!k) Q.l[0].m = t; T += .3; g.after(Math.max(0, T0 - .3), () => { if (g.w !== W) return; const c = Q.l[k]; let m = k ? null : t; if (!m || m.hp <= 0) { const o = k ? Q.l[k - 1] : t; let bd = 1e9; for (const e of g.near(o.x, o.z, 9)) { if (e.def === 'urn' || e.inv) continue; const D = d2(e, o) + (S.has(e) ? 20 : 0); if (D < bd) { bd = D; m = e; } } } if (m) { S.add(m); c.m = m; } });
    g.after(T0, () => { const c = Q.l[k], m = c.m; if (g.w !== W || p.dead) return; if (m && m.hp > 0) { c.x = m.x; c.z = m.z; g.hitMob(m, s.dm * f * (k ? .65 : 1), s.type, { me: 1, knock: 2, stun: s.stun }); if (s.zk) znac(g, m, s.zk); if (!k && m.put && spoj(g, 0)) for (const e of m.put.l) if (e !== m && e.hp > 0) g.hitMob(e, s.dm * f * .8, s.type, { me: 1, put: 1 }); if (s.r2) for (const e of g.near(c.x, c.z, s.r2)) if (e !== m) g.hitMob(e, s.dm * f * .4, s.type, { proc: 1, quiet: 1 }); } g.ev('sokolUder', { x: c.x, z: c.z, type: s.type, k }); });
  } Q.T = T + .5;
}
export function fireRan(g, c, a, D, X) {
  const p = g.p, s = c.s, ty = s.type, W = g.w;
  if (s.k === 'sokol') { const n = Math.round(s.ut), t = ciel(g, c.aim, s.range); for (let k = 0; k < (s.par || 1); k++) g.after(k * .16, () => { if (!p.dead && g.w === W) sokol(g, s, k ? g.near(p.x, p.z, s.range).find(m => m !== t && m.def !== 'urn' && !m.inv) || t : t, n, s.par > 1 ? .7 : 1); }); return true; }
  if (s.k === 'puto') { // šíp s povrazom: zviaže skupinu, rany jedného cítia všetci
    const t = ciel(g, c.aim, 17), x = t ? t.x : p.x + Math.sin(a) * Math.min(D, 14), z = t ? t.z : p.z + Math.cos(a) * Math.min(D, 14), T = .1 + hyp(x - p.x, z - p.z) / 40; g.snd('bow'); g.ev('putoLet', { x: p.x, z: p.z, x2: x, z2: z, T, type: ty });
    g.after(T, () => { if (g.w !== W || p.dead) return; const l = g.near(t ? t.x : x, t ? t.z : z, s.r).filter(m => m.def !== 'urn' && !m.inv).sort((q, w) => (q === t ? -9 : d2(q, { x, z })) - (w === t ? -9 : d2(w, { x, z }))).slice(0, Math.round(s.n)); if (!l.length) return; const P = { l, t: s.dur, T: s.dur, s, w: W, zd: s.zd, r: s.r }; (g.puta = g.puta || []).push(P); for (const m of l) { m.put = P; g.hitMob(m, s.dm, ty, { stun: .5, me: 1, put: 1 }); if (s.zk) znac(g, m, s.zk); } if (t) znac(g, t, 1); g.snd('zbroj'); g.ev('puto', { q: P, type: ty }); }); return true;
  }
  if (s.k === 'cihanie') { // zmizne v dyme; nepriatelia ju stratia z očí, prvá rana je silnejšia
    for (const m of g.near(p.x, p.z, s.r)) g.hitMob(m, s.dm, ty, { stun: .9, me: 1 }); p.cih = { t: s.dur, T: s.dur, s, w: W }; g.buff({ id: 'cih', name: s.name, ico: s.ico, t: s.dur, T: s.dur, bag: { ms: 25 + (s.cms || 0), dr: s.cdr || 0 } }); if (s.cih) p.hp = Math.min(g.st.mhp, p.hp + g.st.mhp * s.cih); g.ev('dym', { x: p.x, z: p.z, r: s.r }); g.snd('roll'); return true;
  }
  if (s.k === 'revir') { const L = clamp(D, 0, 13), x = p.x + Math.sin(a) * L, z = p.z + Math.cos(a) * L; p.rv = { x, z, r: s.r, t: s.dur, T: s.dur, s, w: W, k: .15, n: 0, type: ty }; g.ev('revir', { q: p.rv }); g.snd('charge'); if (s.fence) { const F = g.addArea({ shape: 'circle', x, z, r: s.r, delay: .1, dur: s.dur, tick: 99, dm: 0, type: ty, team: 0, fence: 1, vul: s.vul, pr: 1, kruh: 1 }); p.rv.a = F; } return true; }
  void X; void TAU; return false;
}
// výstrel z úkrytu: jedna rana je oveľa silnejšia a hneď nechá všetky stopy
export function zUkrytu(g, c) {
  const p = g.p, q = p.cih, s = c.s; if (!q || !(q.t > 0) || s.id === 'r9' || ['dash', 'summon', 'revir', 'cihanie'].includes(s.k)) return c; p.cih = null; g.buffs = g.buffs.filter(b => b.id !== 'cih'); g.recalc(); const k = { ...s, dm: s.dm * (1 + q.s.cb), zUk: 1 };
  if (s.id === 'r10' && spoj(g, 2)) { k.pierce = 99; p.cds[10] = Math.max(0, p.cds[10] - 4); } g.ev('zUkrytu', { x: p.x, z: p.z }); return { ...c, s: k };
}
export function tikRan(g, dt) {
  const p = g.p, k = g.kor; p.hn = k && k.hp > 0 && k.st.mk > 0 ? k.mk || 0 : 0; if (k && k.hp <= 0) g.kor = null;
  if (p.cih && ((p.cih.t -= dt) <= 0 || p.cih.w !== g.w || p.dead)) p.cih = null;
  if (g.puta) for (let i = g.puta.length; i--;) { const q = g.puta[i]; q.t -= dt; q.l = q.l.filter(m => m.hp > 0); if (q.t <= 0 || q.w !== g.w || q.l.length < 2) { for (const m of q.l) if (m.put === q) m.put = null; q.t = 0; g.puta.splice(i, 1); continue; } let x = 0, z = 0; for (const m of q.l) { x += m.x / q.l.length; z += m.z / q.l.length; } for (const m of q.l) { const e = hyp(m.x - x, m.z - z), o = q.r * (q.s.stah ? .4 : .75); if (!m.boss && e > o) { const b = Math.atan2(x - m.x, z - m.z), v = Math.min(9, (e - o) * 4); m.kx = Math.sin(b) * v; m.kz = Math.cos(b) * v; } } }
  const V = p.rv; if (V) { if (V.w !== g.w) { p.rv = null; return; } if ((V.t -= dt) <= 0) { p.rv = null; return; } const s = V.s; if (s.fol) { const m = korist(g, V.x, V.z, 20); if (m) { const D = d2(m, V), v = Math.min(D, s.fol * dt); if (D > .3) { V.x += (m.x - V.x) / D * v; V.z += (m.z - V.z) / D * v; } } if (V.a) { V.a.x = V.x; V.a.z = V.z; } }
    if (d2(p, V) < V.r && (V.b = (V.b || 0) - dt) <= 0) { V.b = .5; g.buff({ id: 'r11k', name: s.name, ico: s.ico, t: .8, T: .8, bag: { as: 15 + (s.ras || 0), crit: s.rcr || 0 } }); }
    if ((V.k -= dt) <= 0) { V.k = 1; g.as(s, () => { const l = g.near(V.x, V.z, V.r).filter(m => m.def !== 'urn'); for (const m of l) { g.hitMob(m, s.dm, s.type, { proc: 1, quiet: 1 }); if (m.hp > 0) { const o = g.kor; m.st.chill = 1.5; znac(g, m, 1 + (s.zk || 0)); if (o && o.hp > 0 && o.st.mk > 0 && o !== m) g.kor = o; } } }); if (s.rsok && ++V.n % 2 === 0) { const t = korist(g, V.x, V.z, V.r + 2) || g.near(V.x, V.z, V.r)[0]; if (t) g.as(s, () => sokol(g, { ...s, id: 'r7', dm: s.dm * s.rsok }, t, 1)); } } }
}
// po zásahu: stopy zo striel, spoločná bolesť zviazaných
export function zasahRan(g, m, o, mult, type, sk) {
  if (m.put && !o.put && m.put.t > 0) { const P = m.put, zd = P.zd; for (const e of P.l) if (e !== m && e.hp > 0) g.hitMob(e, mult * zd, type, { proc: 1, quiet: 1, put: 1, sk: null }); if (P.s.zv && !(P.zT > g.time)) { P.zT = g.time + .25; for (const e of P.l) if (e !== m && e.hp > 0) { g.ev('arc', { x: m.x, z: m.z, x2: e.x, z2: e.z, type: 'light' }); } } }
  if (!sk || o.put || o.proc || o.minion || m.hp <= 0) return; if (sk.zUk) { znac(g, m, 99); return; }
  if ((sk.id === 'r0' || sk.id === 'r1') && !(m.mkT > g.time)) { m.mkT = g.time + .1; const kor = g.kor === m; znac(g, m, 1 + (sk.zk || 0) + (R() * 100 < g.st.k.dbl ? 1 : 0)); if (kor && sk.id === 'r0' && spoj(g, 5) && (g.cnt.dpo = (g.cnt.dpo || 0) + 1) >= 12) { g.cnt.dpo = 0; const s = g.skill(7); g.as(s, () => sokol(g, s, m, 1, .6)); } }
  else if (sk.zk && sk.k !== 'sokol' && sk.k !== 'puto') znac(g, m, sk.zk);
}
// korisť padla: polovica stôp preskočí na najbližšieho
export function smrtRan(g, m) { if (g.kor !== m) return; const n = m.st.mk > 0 ? m.mk : 0; g.kor = null; if (n < 2) return; let t = null, bd = 9; for (const e of g.near(m.x, m.z, 8)) if (e !== m && e.def !== 'urn' && !e.inv && d2(e, m) < bd) { bd = d2(e, m); t = e; } if (t) znac(g, t, Math.ceil(n / 2)); }
export const silaRan = (g, m, sk) => (sk.hs ? minStopy(g, m, sk) : 1) * (sk.id === 'r4' && m.st.cel > 0 && spoj(g, 1) ? 1.4 : 1);
export const vlciSila = (g, a) => { const V = g.p.rv; let k = 1; if (a.unit === 'wolf') { if (V && V.t > 0 && d2(a, V) < V.r + 1 && spoj(g, 3)) k *= 1.5; if (a.tg && a.tg === g.kor && a.tg.st.mk > 0) k *= 1.25; } return k; };
// čeľuste zaklapnú: držia, čo do nich stúpilo
export function celuste(g, a) { const s = a.sk; if (!s || !s.celu) return; for (const m of g.near(a.x, a.z, 2.2)) { if (m.def === 'urn') continue; m.st.cel = s.celu + .6; if (!m.boss) m.st.stun = Math.max(m.st.stun || 0, s.celu * (m.el ? .5 : 1)); znac(g, m, 3 + (s.zk || 0)); } g.ev('celuste', { x: a.x, z: a.z, type: a.type, T: s.celu }); }
