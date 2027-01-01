// created by Samuel 24.12.2026
// edited by Samuel 25.12.2026
// ===== Mechaniky stromov schopností: odrazy, návraty, živly, ohrady, dvojníci… =====
import { R, TAU, clamp, hyp, d2, angTo, angDiff } from './util.js'; import { effect } from './efekty.js'; import { CLASSES } from './data.js'; import { mods, applyMods } from './strom.js'; import { stitSpat } from './triedy.js'; import { korist } from './lovkyna.js';
export const PF = ['ric', 'ricd', 'bmr', 'bmd', 'wav', 'orb', 'frag', 'hx', 'hch', 'emit', 'ebx', 'skip', 'pfx'];
// schopnosť aj so všetkým, čo jej dali úrovne a strom
export function skillOf(g, i) {
  const h = g.hero, base = CLASSES[h.cls].skills[i], r = g.rank(i), s = { ...base, rank: r, multP: 0 }, l = []; for (const [q, , m] of base.up) if (r >= q) l.push(m); l.push(...mods(base.id, (h.tr || {})[i], r)); s.pls = s.pulse ? [s.pulse] : []; s.volx = []; s.tfl = []; s.cfl = [];
  const L = l.map(m => { let o = m; for (const k in m) { const T = { pulse: 'pls', pulse2: 'pls', volp2: 'volx', volp3: 'volx', tfx: 'tfl', tfx2: 'tfl', cfx: 'cfl', cfx2: 'cfl' }[k]; if (T) { s[T].push(m[k]); if (o === m) o = { ...m }; delete o[k]; } } return o; }); applyMods(s, L); const M = s._mul;
  if (s.el) { s.elx = s.type = s.el; } if (s.bag2) { s.bag = { ...s.bag }; for (const k in s.bag2) s.bag[k] = (s.bag[k] || 0) + s.bag2[k]; } if (s.k === 'proj' && !s.jed) s.n += Math.round(g.st.b.proj);
  for (const k in s._set) s[k] = s._set[k]; for (const k in M) if (k !== 'dm' && s[k]) s[k] *= M[k]; if (s.k === 'sokol' || s.k === 'puto') s.range = (s.range || 16) * 1;
  s.dm = s.mult * (1 + .11 * (Math.max(1, r) - 1)) * (1 + s.multP) * (M.dm || 1) * (s.elx ? 1.1 : 1); if (s.r) s.r *= g.st.aoe; if (s.explode) s.explode *= g.st.aoe; s.cd *= g.st.cdr; if (s.orb) { s.hx = 0; s.explode = 0; s.home = 0; } return s;
}
const nova = (g, x, z, r, m, type, o = {}) => { g.ev('nova', { x, z, r, type }); for (const e of g.near(x, z, r)) g.hitMob(e, m, type, { proc: 1, quiet: 1, ...o }); };
const nearest = (g, x, z, r, skip) => { let t = null, bd = 1e9; for (const m of g.near(x, z, r)) if (m.def !== 'urn' && !m.inv && !(skip && skip.has(m))) { const D = hyp(m.x - x, m.z - z); if (D < bd) { bd = D; t = m; } } return t; };
const shard = (g, x, z, n, m, type, model = 'bolt', skip) => { const o = R() * TAU; for (let k = 0; k < n; k++) g.addProj({ x, z, a: o + k / n * TAU, sp: 16, r: .45, life: .55, pierce: 1, dm: m, type, team: 0, model, proc: 1, hit: new Set(skip ? [skip] : []) }); };

// ---- čo sa stane po zásahu schopnosťou ----
export function skHit(g, m, sk, type, o) {
  if (sk.lh) g.leech(g.st.mhp * sk.lh / 100); if (sk.vn) { m.vnv = Math.max(m.st.vn > 0 ? m.vnv || 0 : 0, sk.vn); m.st.vn = 4; } if (!sk.elx || m.hp <= 0 || type !== sk.elx || g._elT > g.time) return;
  const cc = m.boss ? 0 : m.el ? .4 : 1, dm = Math.min(sk.dm, 6); if (type === 'cold' && cc && R.chance(.18)) m.st.frz = Math.max(m.st.frz || 0, .9 * cc);
  if (type === 'fire' && R.chance(.14)) { g._elT = g.time + .15; const x = m.x, z = m.z; g.as(null, () => nova(g, x, z, 2.5, dm * .4, 'fire')); }
  if (type === 'light' && R.chance(.22)) { g._elT = g.time + .12; g.as(null, () => { let n = 2; for (const e of g.near(m.x, m.z, 6)) if (e !== m && e.def !== 'urn' && n-- > 0) { g.ev('arc', { x: m.x, z: m.z, x2: e.x, z2: e.z, type }); g.hitMob(e, dm * .4, type, { proc: 1, quiet: 1 }); } }); } void o;
}
export function skKill(g, m, sk) {
  const x = m.x, z = m.z, dm = Math.min(6, sk.dm); if (sk.kx && R() * 100 < sk.kx && !(g._kxT > g.time)) { g._kxT = g.time + .05; g.later.push({ t: .1, f: () => { nova(g, x, z, 3.2, dm * .7, sk.type); g.snd('boom'); } }); }
  if (sk.elx === 'pois' && m.st.pois && m.st.pois.t > 0 && R.chance(.35) && g.areas.length < 40) g.as(null, () => g.addArea({ shape: 'circle', x, z, r: 2.8, delay: .1, dur: 2.5, tick: .5, dm: dm * .16, type: 'pois', team: 0, fx: 'poison', pr: 1 }));
}
// ---- strely ----
export function projMove(g, q, dt, kill) {
  const p = g.p; if (q.orb) { q.oa += dt * 3.6; const l = 2.7 + (q.ol || 0); q.x = p.x + Math.sin(q.oa) * l; q.z = p.z + Math.cos(q.oa) * l; q.y = p.y + 1.1; q.vx = Math.cos(q.oa) * .01; q.vz = -Math.sin(q.oa) * .01; if ((q.oh = (q.oh || 0) + dt) > .45) { q.oh = 0; q.hit.clear(); } return q.t > q.life; }
  if (q.wav) { const a = Math.atan2(q.vx, q.vz) + Math.PI / 2, v = Math.cos(q.t * 9 + (q.wp || 0)) * 9 * dt; q.x += Math.sin(a) * v; q.z += Math.cos(a) * v; }
  if (q.emit) { q.et = (q.et || .1) - dt; if (q.et <= 0) { q.et = q.emit; const t = nearest(g, q.x, q.z, 8); if (t) { g.ev('arc', { x: q.x, z: q.z, x2: t.x, z2: t.z, type: q.type }); g.hitMob(t, q.dm * .5, q.type, { proc: 1 }); } } }
  if (q.bmr) { if (!q.back && kill) { q.back = 1; q.ghost = 1; q.t = 0; q.life = 2.2; q.hit.clear(); q.dm *= 1 + (q.bmd || 0); q.home = 0; q.wav = 0; q.pierce = 99; kill = false; } if (q.back) { const a = angTo(q, p), v = Math.max(q.sp, 22); q.vx = Math.sin(a) * v; q.vz = Math.cos(a) * v; if (d2(q, p) < 1) { q.quietEnd = 1; return true; } } }
  return kill;
}
export function projHit(g, q, m) { // vráti 2, ak strela zmenila smer a letí ďalej
  if (q.orb) { q.pierce = 99; } if (q.hch && !(q.hn > 3)) { q.hn = (q.hn || 0) + 1; const S = new Set([m]); let c = m; for (let k = 0; k < q.hch; k++) { const t = nearest(g, c.x, c.z, 8, S); if (!t) break; S.add(t); g.ev('arc', { x: c.x, z: c.z, x2: t.x, z2: t.z, type: q.type }); g.hitMob(t, q.dm * .5, q.type, { proc: 1 }); c = t; } }
  if (q.hx && !(q.xn > 3)) { q.xn = (q.xn || 0) + 1; nova(g, m.x, m.z, q.hx, q.dm * .5, q.type); } if (q.frag && !(q.fn > 1)) { q.fn = (q.fn || 0) + 1; shard(g, m.x, m.z, q.frag, q.dm * .3, q.type, q.type === 'phys' ? 'bone' : 'bolt', m); }
  if (q.ric > 0) { const t = nearest(g, q.x, q.z, 10, q.hit); if (t) { q.ric--; q.dm *= 1 + (q.ricd || 0); const a = angTo(q, t); q.vx = Math.sin(a) * q.sp; q.vz = Math.cos(a) * q.sp; q.t = Math.min(q.t, q.life * .4); g.ev('spark', { x: q.x, z: q.z, y: q.y, type: q.type }); return 2; } } return 0;
}
export function projEnd(g, q) {
  if (q.model === 'stit' && q.back && !q.team) stitSpat(g); if (q.model === 'stit' && q.back && q.sk && q.sk.shl && !(g._shT > g.time)) { g._shT = g.time + .2; g.p.hp = Math.min(g.st.mhp, g.p.hp + g.st.mhp * q.sk.shl); g.ev('heal'); }
  if (q.frag && q.explode) shard(g, q.x, q.z, q.frag, q.dm * .3, q.type, q.model === 'skull' ? 'bone' : 'bolt'); if (q.ebx) { nova(g, q.x, q.z, q.ebx, q.dm * 1.6, q.type, { stun: .5 }); g.snd('boom'); } if (q.pfx) effect(g, { ...q.pfx, type: q.type }, q.x, q.z, { m: q.dm });
  if (q.skip > 0) { const t = nearest(g, q.x + q.vx * .2, q.z + q.vz * .2, 7, q.hit), a = t && R.chance(.7) ? angTo(q, t) : Math.atan2(q.vx, q.vz) + R.range(-.4, .4); g.addProj({ x: q.x, z: q.z, a, sp: 15, r: q.r, life: .34, dm: q.dm * .8, type: q.type, team: 0, model: q.model, explode: q.explode, pool: q.pool, skip: q.skip - 1, sc: q.sc, fx: 1, proc: 1 }); }
}
// ---- plochy: ohrada, prenasledovanie, strieľajúce pasce ----
export function areaTick(g, a, dt) {
  if (a.tsh && a.trap && a.arm > a.delay && (a.tt = (a.tt || 0) - dt) <= 0) { a.tt = a.tsh; const t = nearest(g, a.x, a.z, 11); if (t) g.addProj({ x: a.x, z: a.z, a: Math.atan2(t.x - a.x, t.z - a.z), sp: 17, r: .45, life: 1, home: 2, dm: a.dm * .45, type: a.type, team: 0, model: 'skull', proc: 1 }); }
  if (a.t < a.delay || a.trap) return; if (a.seek) { const t = korist(g, a.x, a.z, 12) || (a.lenK ? null : nearest(g, a.x, a.z, 12)); if (t) { const D = d2(t, a), v = Math.min(a.seek * dt, D); if (D > .4) { const b = angTo(a, t); a.x += Math.sin(b) * v; a.z += Math.cos(b) * v; } } }
  if (a.fence) { a.fs = a.fs || new Set(); for (const m of g.mobs) { if (m.hp <= 0 || m.hide || m.def === 'urn') continue; const D = d2(m, a); if (D < a.r) { m.st.vul = .3; m.vulv = a.vul || 0; a.fs.add(m); } else if (a.fs.has(m)) { if (m.boss || D > a.r + 4) { a.fs.delete(m); continue; } const b = angTo(m, a), k = D - a.r + .15; g.L.move(m, Math.sin(b) * k, Math.cos(b) * k); m.dash = m.jump = null; } } }
}
export function fence(g, s, x, z, r, T, fol) { g.ev('fence', { x, z, r, T, type: s.type, fol }); g.addArea({ shape: 'circle', x, z, r, delay: .1, dur: T, tick: 9, dm: s.dm * .12, type: s.type, team: 0, fence: 1, vul: s.vul, pr: 1, fol }); }
export const fxOf = (t) => ({ fire: 'burn', pois: 'poison' }[t] || 'curse');
// stopa po skoku: rad výbuchov pozdĺž prejdenej cesty
export function trail(g, s, x, z, x2, z2) {
  const D = hyp(x2 - x, z2 - z), n = clamp(Math.round(D / 2.3), 2, 9), ty = s.type; g.addArea({ shape: 'line', x, z, ang: Math.atan2(x2 - x, z2 - z), len: Math.max(2, D), w: 2.8, delay: .05, dur: 3, tick: .5, dm: s.dm * .12, type: ty, team: 0, fx: fxOf(ty), pr: 1 });
  for (let v = 0; v <= (s.tb2 ? 1 : 0); v++) for (let k = 0; k <= n; k++) g.after(.18 + v * .7 + k * .05, () => { const u = k / n; nova(g, x + (x2 - x) * u, z + (z2 - z) * u, 2.7 + v * .5, s.dm * s.tb, ty, { stun: .4, freeze: ty === 'cold' ? .8 : 0 }); if (k % 3 === 0) g.snd('boom'); });
}
void angDiff;
