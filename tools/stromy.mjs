// edited by Samuel 24.12.2026
// Každá podoba, živel, pasívka a vrchol každej schopnosti. node tools/stromy.mjs [trieda]
import { Game, newHero } from '../src/sim.js'; import { CLASSES } from '../src/data.js'; import { TREE, EMPTY, spent, tpAll } from '../src/strom.js'; import { R } from '../src/util.js';
let bad = 0; const ok = (n, c, x = '') => { if (!c) { bad++; console.log('CHYBA', n, x); } };
const arena = (cls) => { const h = newHero('T', cls); h.lvl = 60; h.ranks.fill(20); const g = new Game(h); g.enterZone(9, 0); g.god = true; g.mobs.length = 0; for (let k = 0; k < 14; k++) { const a = k / 14 * 6.283, l = 2 + k % 4 * 2, m = g.mkMob('skel', g.p.x + Math.sin(a) * l, g.p.z + Math.cos(a) * l, 20); m.mhp = m.hp = 1e12; m.dmg = 0; g.mobs.push(m); } return g; };
// poškodenie za sekundu v násobkoch zbrane, 14 cieľov; q = stav stromu
function dps(cls, i, q, T = 14, one) {
  const g = arena(cls); if (one) g.mobs.length = 1; g.hero.tr[i] = { ...EMPTY(), ...q }; g.recalc(); g.corpses = Array.from({ length: 30 }, (_, k) => ({ x: g.p.x + k % 5, z: g.p.z + 2, t: 99 })); const hp0 = g.mobs.reduce((a, m) => a + m.hp, 0), t = g.mobs[0]; let mx = 0, er = 0;
  for (let k = 0; k < 30 * T; k++) { g.p.mp = 9999; g.inp.aim = { x: t.x, z: t.z }; g.inp.use = []; g.inp.use[i] = true; g.update(1 / 30); g.evs.length = 0; if (k % 20 === 0) g.mobs.forEach((m, n) => { if (m.hp < 1e11) return; const v = n / 14 * 6.283, l = 2 + n % 4 * 2; m.x = g.p.x + Math.sin(v) * l; m.z = g.p.z + Math.cos(v) * l; }); // terče späť okolo hrdinu, nech omráčenie a ťahanie neskresľuje meranie
    mx = Math.max(mx, g.projs.length); if (g.corpses.length < 10) for (let c = 0; c < 10; c++) g.corpses.push({ x: g.p.x + c % 5, z: g.p.z + 2, t: 99 }); if (!Number.isFinite(g.p.x + g.p.hp + g.mobs.reduce((a, m) => a + m.x + m.z + m.hp, 0))) { er = 1; break; } } ok(`${cls}${i} NaN ${JSON.stringify(q)}`, !er); ok(`${cls}${i} veľa striel`, mx < 330, mx);
  return { d: Math.round((hp0 - g.mobs.reduce((a, m) => a + m.hp, 0)) / ((g.st.wmin + g.st.wmax) / 2) / T), mx };
}
for (const cls of process.argv[2] ? [process.argv[2]] : Object.keys(CLASSES)) for (let i = 0; i < 7; i++) {
  const s = CLASSES[cls].skills[i], T = TREE[s.id], E = [0, 0, 0], u = (f, v) => E.map((_, k) => k === f ? v : 0); ok('strom ' + s.id, T); const b = dps(cls, i, {}), row = [];
  for (let f = 0; f < 3; f++) { const a = dps(cls, i, { f, u: u(f, 1) }), c = dps(cls, i, { f, u: u(f, 3) }), z = f === 0 ? dps(cls, i, { f, u: u(f, 3) }, 14, 1) : null; row.push(`${T.f[f].name} ${a.d}→${c.d}${z ? ' (1 cieľ ' + z.d + ')' : ''}`); ok(`${s.id} ${T.f[f].name}: vylepšenia slabšie`, c.d >= a.d * .85, a.d + '→' + c.d); }
  const el = E.map((_, e) => dps(cls, i, { e, b: [1, 1, 1] }, 8).d), pa = dps(cls, i, { p: [5, 5, 5] }).d, ul = dps(cls, i, { x: 1 }), all = dps(cls, i, { f: 0, u: [3, 3, 3], e: 0, b: [1, 1, 1], p: [5, 5, 5], x: 1 }); ok(`${s.id} vrchol nestačí`, ul.d > b.d * 1.35, b.d + '→' + ul.d);
  console.log(`${s.id} ${s.name}: ${b.d} | ${row.join(' · ')} | živly ${el.join('/')} | pasívky ${pa} | vrchol ${ul.d} | všetko ${all.d} (striel ${Math.max(ul.mx, all.mx)})`);
}
// kupovanie bodov: nikdy viac, než je k dispozícii, a podmienky platia
{ const h = newHero('T', 'ran'); h.lvl = 200; h.ranks.fill(20); h.ng = 5; h.gold = 1e9; const g = new Game(h), N = ['f00', 'f01', 'f02', 'f10', 'f11', 'f12', 'f20', 'f21', 'f22', 'e0', 'e1', 'e2', 'p0', 'p1', 'p2', 'x']; for (let k = 0; k < 9000; k++) g.trTake(R.int(0, 6), R.pick(N)); let n = 0; for (const k in h.tr) n += spent(h.tr[k]); ok('body', n + g.tp() === tpAll(h) && g.tp() >= 0, n + ' ' + g.tp()); console.log('všetky stromy stoja', n, 'bodov, na úrovni 200 je ich', tpAll(h)); for (let k = 0; k < 7; k++) g.trReset(k); ok('vrátenie bodov', g.tp() === tpAll(h)); h.lvl = 10; ok('bez bodov', g.trWhy(0, 'x') === 'p10'); }
console.log(bad ? 'CHYBY ' + bad : 'VŠETKO OK'); process.exit(bad ? 1 : 0);
