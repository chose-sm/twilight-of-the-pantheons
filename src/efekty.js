// created by Samuel 24.12.2026
// edited by Samuel 24.12.2026
// ===== Veľké účinky: vlny meteoritov, bleskov, dupnutia, víry… (schopnosti od úrovne 15 a predmety) =====
import { R, TAU, d2, angTo } from './util.js';
import { procs } from './items.js'; import { NODES } from './data.js';
// pri prvom privolaní prízračných pomocníkov (raz za spustenie hry) povie, kto prišiel a odkiaľ
const TOLD = {};
function tell(g, q, unit) {
  const k = unit === 'skel'; if (TOLD[k]) return; TOLD[k] = 1; const it = Object.values(g.hero.eq).find(i => i && procs(i).includes(q)), n = !it && g.hero.nodes.find(i => NODES[i].proc === q), src = it ? it.name : n ? NODES[n].name : g._sk && g._sk.name;
  g.msg(src ? [k ? 'Na pomoc ti prišli prízračné kosti ({0})' : 'Na pomoc ti prišli prízrační legionári ({0})', src] : k ? 'Na pomoc ti prišli prízračné kosti' : 'Na pomoc ti prišli prízrační legionári', '#8fffc8');
}
// hroty pod letiacou strelou: vyrastajú presne tam, kade práve preletela (nikdy pri nohách strelca), a pri vrcholnej forme tam aj zraňujú
const SPIKY = { icearrow: 1, bone: 1 };
const solid = (L, x, z, y) => { const i = L.i(x, z); if (i < 0 || L.flag[i] !== 1) return null; const h = L.hAt(x, z, y); return isFinite(h) && Math.abs(h + 1.1 - y) < 1.9 ? h : null; };
export function spikes(g, q, dt) {
  const v = Math.hypot(q.vx, q.vz), dx = q.vx / v, dz = q.vz / v, d0 = q.gone0 || 0, d = q.gone0 = d0 + v * dt, l = q.lane, big = !!l, type = q.model === 'bone' ? (q.type === 'phys' ? 'bone' : q.type) : q.type;
  const at = (s) => { const x = q.x - dx * (d - s), z = q.z - dz * (d - s); return solid(g.L, x, z, q.y) == null ? null : [x, z]; };
  if (q.sn === undefined) q.sn = 2.2;
  for (; q.sn <= d && q.sn <= (big ? l.end + .1 : 24); q.sn += big ? 1.05 : 1.5) { const p = at(q.sn); if (p) g.ev('spike', { x: p[0], z: p[1], dx, dz, type, big, k: (q.sc || 1) ** .5 * (q.model === 'bone' && !big ? .7 : 1) }); }
  if (l) for (; l.next <= d && l.next <= l.end + .1; l.next += 2.4) { const p = at(l.next); if (p) for (const m of g.near(p[0], p[1], 1.9)) g.hitMob(m, l.M, l.ty, { proc: 1, quiet: 1, stun: .3, freeze: l.ty === 'cold' ? .8 : 0 }); }
}
// q = { do, type, mult, r, n }, o = { m: násobok, a: smer }
export function effect(g, q, x, z, o = {}) {
  const ty = q.type || 'phys', M = (q.mult || q.m || 1) * (o.m || 1), a = o.a == null ? R() * TAU : o.a, W = g.w;
  const hit = (X, Z, r, k = 1, e = {}) => { for (const m of g.near(X, Z, r)) g.hitMob(m, M * k, ty, { proc: 1, quiet: 1, ...e }); };
  const nova = (X, Z, r, k, e) => { g.ev('nova', { x: X, z: Z, r, type: ty }); hit(X, Z, r, k, e); };
  const at = (t, f) => t <= 0 ? f() : g.after(t, () => { if (g.w === W) f(); });
  switch (q.do) {
    case 'stomp': { const r = q.r || 7; g.ev('stomp', { x, z, r, type: ty }); g.snd('boom'); hit(x, z, r, 1, { stun: q.kn === 0 ? .35 : 1.3, knock: q.kn == null ? 3 : q.kn }); at(.32, () => { g.ev('press', { x, z, r: r * 1.7, type: ty }); g.snd('boom'); hit(x, z, r * 1.7, .55, { stun: .5, knock: q.kn == null ? 7 : q.kn }); }); break; }
    case 'wave': { const n = q.n || 1, F = n > 3 ? TAU : (n - 1) * .5; for (let k = 0; k < n; k++) g.addProj({ x, z, a: n > 3 ? a + k / n * F : a + (n > 1 ? (k / (n - 1) - .5) * F : 0), sp: 17, r: 1.4, life: q.life || .95, pierce: 99, dm: M, type: ty, team: 0, model: 'wave', proc: 1, kn: 5 }); g.ev('press', { x, z, r: 4, type: ty }); g.snd('boom'); break; }
    case 'mwave': { const n = q.n || 10; for (let k = 0; k < n; k++) { const t = .5 + k * .11, l = 2 + 9 * Math.sqrt(k / n), b = a + k * 2.4; let X = x + Math.sin(b) * l, Z = z + Math.cos(b) * l; if (k % 2) { const c = g.near(x, z, 13).filter(m => m.def !== 'urn'); if (c.length) { const m = R.pick(c); X = m.x + R.range(-1, 1); Z = m.z + R.range(-1, 1); } } const r = q.r || 2.8; g.ev('meteor', { x: X, z: Z, r, T: t, type: ty }); at(t, () => { nova(X, Z, r, 1, { stun: .4 }); if (k % 2 === 0) g.snd('boom'); g.ev('shake', { a: .3 }); }); } break; }
    case 'lwave': for (let i = 1; i <= 3; i++) at(i * .17 - .17, () => { const n = 3 + i * 2, o2 = R() * TAU; g.snd('clight'); g.ev('shake', { a: .25 }); for (let k = 0; k < n; k++) { const b = o2 + k / n * TAU, l = i * (q.r || 9) / 3, X = x + Math.sin(b) * l, Z = z + Math.cos(b) * l; g.ev('strike', { x: X, z: Z, type: ty }); } const r0 = (i - 1) * (q.r || 9) / 3, r1 = i * (q.r || 9) / 3 + 1.2; for (const m of g.near(x, z, r1)) if (d2(m, { x, z }) + m.r >= r0) g.hitMob(m, M, ty, { proc: 1, quiet: 1, stun: .3 }); }); break;
    case 'ring': { const n = q.n || 12; for (let k = 0; k < n; k++) g.addProj({ x, z, a: a + k / n * TAU, sp: 19, r: .55, life: .9, pierce: 4, dm: M, type: ty, team: 0, model: q.model || 'bolt', proc: 1 }); g.snd('c' + (ty === 'phys' ? 'light' : ty)); break; }
    case 'rain': for (let i = 0; i < (q.n || 1); i++) { const b = R() * TAU, l = i ? 5 : 0; g.addArea({ shape: 'circle', x: x + Math.sin(b) * l, z: z + Math.cos(b) * l, r: q.r || 4.5, delay: .1 + i * .3, dur: 2.2, tick: .28, dm: M, type: ty, team: 0, fx: 'rain', pr: 1 }); } break;
    case 'lane': case 'rift': { if (q.do === 'lane') { const P = g.projs.filter(p => !p.team && !p.t && !p.lane && SPIKY[p.model]); if (P.length) { P[P.length >> 1].lane = { M, ty, end: 16.8, next: 2.4 }; g.snd('boom'); g.ev('shake', { a: .4 }); break; } } const n = q.do === 'rift' ? q.n || 6 : 1, len = q.do === 'rift' ? 4 : 7; for (let i = 0; i < n; i++) { const b = a + i / n * TAU, s = Math.sin(b), c = Math.cos(b); g.ev('rift', { x, z, x2: x + s * len * 2.4, z2: z + c * len * 2.4, type: ty }); for (let k = 1; k <= len; k++) at(k * .06, () => { const X = x + s * k * 2.4, Z = z + c * k * 2.4; if (k % 2 === 0) g.ev('nova', { x: X, z: Z, r: 1.7, type: ty }); hit(X, Z, 1.9, 1, { stun: .3, freeze: ty === 'cold' ? .8 : 0 }); }); } g.snd('boom'); g.ev('shake', { a: .4 }); break; }
    case 'frost': { const r = q.r || 11; g.ev('press', { x, z, r, type: ty }); g.ev('nova', { x, z, r: r * .7, type: ty }); g.snd('ccold'); hit(x, z, r, 1, { freeze: 2.4 }); break; }
    case 'vortex': { const r = q.r || 8; g.ev('vortex', { x, z, r, T: 1.7, type: ty }); g.snd('charge'); for (let k = 0; k < 9; k++) at(k * .17, () => { for (const m of g.near(x, z, r)) if (!m.boss && m.def !== 'urn' && m.sc < 2) { const D = d2(m, { x, z }); if (D > 1) { const b = angTo(m, { x, z }), v = Math.min(15, D * 4.5); m.kx = Math.sin(b) * v; m.kz = Math.cos(b) * v; } } if (k % 3 === 2) hit(x, z, r, .25); }); at(1.65, () => { nova(x, z, r * .75, 1.6, { stun: .8 }); g.snd('boom'); g.ev('shake', { a: .5 }); }); break; }
    case 'souls': { const n = q.n || 8; for (let k = 0; k < n; k++) g.addProj({ x, z, a: a + k / n * TAU, sp: 13, r: .5, life: 2.6, home: 4, pierce: 0, dm: M, type: ty, team: 0, model: 'skull', proc: 1, ghost: 1 }); g.snd('cpois'); break; }
    case 'hunt': { const n = q.n || 5; for (let k = 0; k < n; k++) g.addProj({ x, z, a: a + (k - (n - 1) / 2) * (o.a == null ? TAU / n : .5), sp: 20, r: .45, life: 1.5, home: 5, pierce: 0, dm: M, type: ty, team: 0, model: q.model || 'arrow', proc: 1, ghost: 1 }); break; }
    case 'turret': { const T = q.T || .3, n = 1 + (o.tn || 0), y = g.p.y; g.ev('turret', { x, z, T: q.dur || 5, type: ty, model: q.model }); for (let k = 1; k * T <= (q.dur || 5); k++) at(k * T, () => { let t = null, bd = 1e9; for (const m of g.near(x, z, 15)) if (m.def !== 'urn' && !m.inv) { const D = d2(m, { x, z }); if (D < bd && g.L.shot(x, z, m.x, m.z)) { bd = D; t = m; } } if (!t) return; const b = angTo({ x, z }, t); for (let i = 0; i < n; i++) g.addProj({ x, z, y: y + 1.6, a: b + (i - (n - 1) / 2) * .22, sp: 22, r: .45, life: .9, pierce: 1, dm: M, type: ty, team: 0, model: q.model || 'arrow', explode: q.model === 'fireball' ? 2 : 0, proc: 1 }); g.snd(q.model === 'arrow' ? 'bow' : 'c' + ty); }); break; }
    case 'legion': { const u = q.unit || 'skel', n = q.n || 3; while (g.allies.filter(m => m.tmp).length > 10 - n) { const i = g.allies.findIndex(m => m.tmp); g.allies.splice(i, 1); } for (let k = 0; k < n; k++) { const b = a + k / n * TAU, X = g.p.x + Math.sin(b) * 2.4, Z = g.p.z + Math.cos(b) * 2.4, ok = g.L.free(X, Z, .4, g.p.y), m = g.mkMob('a_' + u, ok ? X : g.p.x, ok ? Z : g.p.z, 1); Object.assign(m, { ally: true, unit: u, life: q.dur || 14, dur: q.dur || 14, dm: M, type: ty, tmp: 1, leg: 1, sk: g._sk }); g.allies.push(m); g.ev('spawn', { x: m.x, z: m.z, type: ty }); } g.snd('roar'); tell(g, q, u); break; }
    case 'time': g.ev('press', { x, z, r: 16, type: ty }); g.ev('vortex', { x, z, r: 5, T: 1, type: ty }); g.snd('charge'); for (const m of g.near(x, z, 16)) { if (!m.boss) m.st.stun = Math.max(m.st.stun || 0, m.el ? 1.4 : 2.8); g.hitMob(m, M, ty, { proc: 1, quiet: 1 }); } g.p.cds = g.p.cds.map(c => c * .5); break;
    case 'rage': g.buff({ id: 'chaos', name: 'Hnev Chaosu', ico: '🌌', t: 7, T: 7, bag: { dmg: 45, as: 25, ms: 15, ls: 2 } }); g.ev('press', { x, z, r: 6, type: ty }); g.snd('roar'); break;
    case 'any': effect(g, { ...q, do: R.pick(['mwave', 'lwave', 'stomp', 'vortex', 'souls', 'frost', 'rift']), type: R.pick(['fire', 'cold', 'light', 'pois', 'phys']) }, x, z, o); break;
    case 'nova': nova(x, z, q.r || 4, 1); g.snd('boom'); break;
    case 'chain': { let t = null, bd = 1e9; for (const m of g.near(x, z, 9)) { const D = d2(m, { x, z }); if (D < bd && m.def !== 'urn') { bd = D; t = m; } } let cur = { x, z }; const S = new Set(); for (let k = 0; k < (q.n || 6) && t; k++) { S.add(t); g.ev('arc', { x: cur.x, z: cur.z, x2: t.x, z2: t.z, type: ty }); g.hitMob(t, M, ty, { proc: 1 }); cur = t; t = g.near(cur.x, cur.z, 8).find(m => !S.has(m) && m.def !== 'urn'); } break; }
  }
}
