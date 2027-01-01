// created by Samuel 31.12.2026
// ===== Mág: živly sa na nepriateľovi spájajú, nové kúzla =====
import { R, clamp, hyp, d2, angTo, angDiff } from './util.js'; import { hnev, spoj } from './triedy.js';
const ZIV = { fire: 1, cold: 1, light: 1, pois: 1 }, PAR = { 'cold+fire': 'para', 'fire+light': 'plazma', 'cold+light': 'vodic' };
export function zasahMag(g, m, o, mult, d, type, sk) {
  const H = g.p.hd; if (H && H.t > 0 && !o.hd && d2(m, H) < H.r + m.r) H.ulo += d * H.s.ulk;
  if (!ZIV[type] || o.rk || o.hd || m.hp <= 0 || !sk) return; if (!(m.zvT > g.time) || m.zv === type) { if (!(m.zvC > g.time)) { m.zv = type; m.zvT = g.time + 4; } return; } if (m.zvC > g.time) return;
  const druh = PAR[[m.zv, type].sort().join('+')] || 'otrava'; m.zv = null; m.zvT = 0; m.zvC = g.time + 1; if (!(g._rkH > g.time)) { g._rkH = g.time + .3; hnev(g, 1 + (R() * 100 < g.st.k.dbl ? 1 : 0)); } if ((g._rkB || 0) < g.time) { g._rkB = g.time + .12; g._rkN = 0; } if (g._rkN++ > 4) return;
  const M = clamp(mult, .35, 5) * .55 * (1 + g.st.k.rk / 100), x = m.x, z = m.z; g.ev('spojenie', { x, z, y: m.y, k: druh });
  g.as(null, () => { const hit = (e, f, t, q) => g.hitMob(e, M * f, t, { proc: 1, quiet: 1, rk: 1, ...q });
    if (druh === 'para') { for (const e of g.near(x, z, 3)) hit(e, 1, 'fire', { knock: 1.5 }); g.snd('boom'); }
    else if (druh === 'plazma') { hit(m, 1.5, 'light', { stun: .8 }); for (const e of g.near(x, z, 1.8)) if (e !== m) hit(e, .6, 'light', { stun: .4 }); g.snd('clight'); }
    else if (druh === 'vodic') { let n = 3; for (const e of g.near(x, z, 7)) if (e !== m && e.def !== 'urn' && n-- > 0) { g.ev('arc', { x, z, x2: e.x, z2: e.z, type: 'light' }); hit(e, .9, 'light', { freeze: .5 }); } hit(m, .6, 'cold', { freeze: .7 }); }
    else g.addArea({ shape: 'circle', x, z, r: 2.6, delay: .05, dur: 2, tick: .5, dm: M * .3, type: 'pois', team: 0, fx: 'poison', pr: 1 }); });
}
const vTvare = (g, x, z, a, r, arc) => g.near(x, z, r).filter(m => { const D = hyp(m.x - x, m.z - z); return D < m.r + .8 || Math.abs(angDiff(a, Math.atan2(m.x - x, m.z - z))) < arc / 2 + m.r / Math.max(1, D); });
export function fireMag(g, c, a, D, X) {
  const p = g.p, s = c.s, ty = s.type, W = g.w;
  if (s.k === 'dych') { p.kan = { k: 'dych', t: s.dur, T: s.dur, i: 0, n: 0, s, w: W, a, type: ty }; p.anim = { s: 'kanal', t: 0, T: s.dur }; g.cast = null; g.ev('dychZimy', { q: p.kan }); g.snd('ccold'); return true; }
  if (s.k === 'luc') { p.kan = { k: 'luc', t: s.dur, T: s.dur, i: 0, n: 0, s, w: W, a, len: s.len, type: ty }; p.anim = { s: 'kanal', t: 0, T: s.dur }; g.cast = null; g.ev('luc', { q: p.kan }); g.snd('charge'); return true; }
  if (s.k === 'stena') { // ohnivá stena naprieč smerom, kam mieri
    const n = 1 + (s.sn || 0), L = clamp(D, 2.5, 13); for (let i = 0; i < n; i++) { const l = L + i * 2.6, x = p.x + Math.sin(a) * l, z = p.z + Math.cos(a) * l, b = a + Math.PI / 2, len = s.len, x0 = x - Math.sin(b) * len / 2, z0 = z - Math.cos(b) * len / 2, Q = { x, z, x0, z0, ang: b, len, t: s.dur, T: s.dur, s, w: W, type: ty, a }; Q.ar = g.addArea({ shape: 'line', x: x0, z: z0, ang: b, len, w: 1.9, delay: .25, dur: s.dur, tick: .4, dm: s.dm, type: ty, team: 0, pr: 1, kruh: 1, afz: s.afz }); (g.ohs = g.ohs || []).push(Q); if (s.posun) Q.v = s.posun; g.ev('stena', { q: Q }); } g.snd('meteor'); return true;
  }
  if (s.k === 'krystal') { p.kst = { hp: g.st.mhp * s.stk * (1 + (s.hn || 0) * .06), t: s.dur, T: s.dur, s, w: W, X, m: 0 }; p.kst.m = p.kst.hp; for (const m of g.near(p.x, p.z, 3)) g.hitMob(m, s.dm * .4, ty, { knock: 4, me: 1 }); g.ev('krystal', { q: p.kst, type: ty }); g.snd('ccold'); return true; }
  if (s.k === 'hodiny') { const L = clamp(D, 0, 13), x = p.x + Math.sin(a) * L, z = p.z + Math.cos(a) * L; p.hd = { x, z, r: s.r, t: s.dur, T: s.dur, s, w: W, ulo: 0, k: 0, type: ty }; for (const m of g.near(x, z, s.r)) g.hitMob(m, s.dm * .3, ty, { me: 1, hd: 1 }); g.ev('hodiny', { q: p.hd }); g.snd('charge'); return true; }
  return false;
}
export function rozbiKrystal(g, zle) {
  const p = g.p, q = p.kst; p.kst = null; if (!q || q.w !== g.w || p.dead) return; const s = q.s; g.as(s, () => { for (const m of g.near(p.x, p.z, s.r)) g.hitMob(m, s.dm * (zle ? 1.3 : 1), s.type, { freeze: 1 + (s.kfz || 0), knock: 3, me: 1 }); for (let k = 0; k < (s.crp || 0); k++) g.addProj({ x: p.x, z: p.z, a: k / s.crp * 6.283, sp: 17, r: .5, life: .7, pierce: 2, dm: s.dm * .35, type: s.type, team: 0, model: 'bolt', proc: 1 }); q.X('end', p.x, p.z); }); g.ev('krystalPuk', { x: p.x, z: p.z, r: s.r, type: s.type }); g.snd('ccold'); g.snd('boom'); if (s.krel) g.buff({ id: 'm9r', name: s.name, ico: s.ico, t: 5, T: 5, bag: s.krel });
}
export function ranaMag(g, d, dot) { const q = g.p.kst; if (!q || dot || !(d > 0)) return d; const b = Math.min(d, q.hp); q.hp -= b; g.ev('krystalRana', { x: g.p.x, z: g.p.z, k: q.hp / q.m }); if (q.hp <= 0) rozbiKrystal(g, 1); return d - b; }
export const hodinyV = (g, x, z) => { const H = g.p.hd; return !!H && H.t > 0 && H.w === g.w && hyp(x - H.x, z - H.z) < H.r; };
export function tikMag(g, dt) {
  const p = g.p, q = p.kan, H = p.hd, K = p.kst;
  if (q) { const s = q.s; if (q.w !== g.w || p.dead || g.rollS || p.stun > 0) { p.kan = null; q.t = 0; } else {
    q.t -= dt; q.i += dt; const luc = q.k === 'luc', b = angTo(p, g.inp.aim), v = luc ? 2.6 : 6; q.a += clamp(angDiff(q.a, b), -dt * v, dt * v); p.rot = q.a; if (p.anim.s !== 'kanal') p.anim = { s: 'kanal', t: q.T - q.t, T: q.T };
    if (luc) { q.x2 = p.x + Math.sin(q.a) * s.len; q.z2 = p.z + Math.cos(q.a) * s.len; for (let l = 1; l <= s.len; l += .5) { const x = p.x + Math.sin(q.a) * l, z = p.z + Math.cos(q.a) * l, c = g.L.i(x, z); if (c < 0 || g.L.solid(c, x, z) && g.L.hAtI(c, x, z) > p.y + 1.6) { q.x2 = x; q.z2 = z; break; } } q.len = hyp(q.x2 - p.x, q.z2 - p.z); }
    const st = s.tick / g.st.as; while (q.i >= st) { q.i -= st; const n = q.n++; g.as(s, () => {
      if (luc) { const k = 1 + Math.min(1, n * st / s.dur) * .8, S = Math.sin(q.a), C = Math.cos(q.a), w = s.sir; for (const m of g.near(p.x + S * q.len / 2, p.z + C * q.len / 2, q.len / 2 + 1)) { const dx = m.x - p.x, dz = m.z - p.z, l = dx * S + dz * C; if (l > -.5 && l < q.len + m.r && Math.abs(dx * C - dz * S) < w + m.r) g.hitMob(m, s.dm * k * (g.vol && spoj(g, 4) ? 1.4 : 1), s.type, { quiet: n % 2, proc: n % 3 }); } }
      else for (const m of vTvare(g, p.x, p.z, q.a, s.r, s.arc)) g.hitMob(m, s.dm, s.type, { quiet: n % 2, proc: n % 2, freeze: s.type === 'cold' && n * st > s.dur * .6 ? .8 + (s.dfz || 0) : 0, knock: s.dkn ? 2 : 0 }); }); }
    if (q.t <= 0) { p.kan = null; p.anim = { s: 'idle', t: 0, T: 1 }; if (s.kon) { const l = luc ? q.len : s.r * .7, x = p.x + Math.sin(q.a) * l, z = p.z + Math.cos(q.a) * l; g.as(s, () => { g.ev('nova', { x, z, r: s.kon, type: s.type }); for (const m of g.near(x, z, s.kon)) g.hitMob(m, s.dm * 4, s.type, { stun: .6 }); }); g.snd('boom'); } } } }
  if (K) { if (K.w !== g.w || p.dead) p.kst = null; else if ((K.t -= dt) <= 0) rozbiKrystal(g); else if (K.s.kmr && (K.k = (K.k || 0) - dt) <= 0) { K.k = .5; g.as(K.s, () => { for (const m of g.near(p.x, p.z, 4)) g.hitMob(m, K.s.dm * K.s.kmr, K.s.type, { proc: 1, quiet: 1 }); }); } }
  if (H) { if (H.w !== g.w) p.hd = null; else { H.t -= dt; const s = H.s, l = g.near(H.x, H.z, H.r); for (const m of l) if (m.def !== 'urn') { if (m.boss) m.st.chill = Math.max(m.st.chill || 0, .4); else m.st.stun = Math.max(m.st.stun || 0, m.el ? .12 : .25); if (s.vul) { m.st.vul = .3; m.vulv = s.vul; } } if (s.hcd && d2(p, H) < H.r) for (let i = 1; i < p.cds.length; i++) if (p.cds[i] > 0 && i !== 11) p.cds[i] = Math.max(0, p.cds[i] - dt * s.hcd);
    if (H.t <= 0) { p.hd = null; const T = l.filter(m => m.def !== 'urn'), e = T.length ? H.ulo / T.length / Math.max(.01, g.hitDmg(s.type, 1)) : 0; g.as(s, () => { for (const m of T) g.hitMob(m, s.dm + Math.min(e, s.dm * 6), s.type, { hd: 1, stun: .6 + (s.hst || 0), me: 1 }); }); g.ev('hodinyKon', { x: H.x, z: H.z, r: H.r, type: s.type }); g.snd('boom'); g.snd('clight'); } } }
  if (g.ohs) for (let i = g.ohs.length; i--;) { const o = g.ohs[i]; o.t -= dt; if (o.t <= 0 || o.w !== g.w) { o.t = 0; g.ohs.splice(i, 1); continue; } if (o.v) { const v = o.v * dt; o.x += Math.sin(o.a) * v; o.z += Math.cos(o.a) * v; o.x0 += Math.sin(o.a) * v; o.z0 += Math.cos(o.a) * v; o.ar.x = o.x0; o.ar.z = o.z0; }
    if (spoj(g, 1)) for (const q of g.projs) if (!q.team && !q.pln && q.sk && q.sk.id === 'm0') { const dx = q.x - o.x0, dz = q.z - o.z0, S = Math.sin(o.ang), C = Math.cos(o.ang), l = dx * S + dz * C; if (l > -.3 && l < o.len + .3 && Math.abs(dx * C - dz * S) < 1.2) { q.pln = 1; q.type = 'fire'; q.dm *= 1.6; g.ev('spark', { x: q.x, z: q.z, y: q.y, type: 'fire' }); } } }
}
export const silaMag = (g, m, sk) => (sk.id === 'm1' && (m.st.frz > 0 || m.st.chill > 0) && spoj(g, 0) ? 1.5 : 1) * (sk.id === 'm5' && hodinyV(g, m.x, m.z) && spoj(g, 3) ? 1.6 : 1);
// teleport so štítom nechá črepy
export function odrazKrystal(g, x, z) { if (!g.p.kst || !spoj(g, 2)) return; const s = g.skill(9); g.ev('krystalPuk', { x, z, r: 4, type: s.type }); g.snd('ccold'); g.as(s, () => { for (const m of g.near(x, z, 4)) g.hitMob(m, s.dm * .7, s.type, { freeze: 1 }); }); }
