// created by Samuel 26.12.2026
// Pravidlá ostrova: blink neobíde brány, hra z 3.0, Nová hra+, import, portál po T. node tools/ostrov_pravidla.mjs
import { build } from 'esbuild'; import { pathToFileURL } from 'url'; import fs from 'fs'; import os from 'os'; import path from 'path';
const f = path.join(os.tmpdir(), 'op_' + process.pid + '.mjs'); await build({ stdin: { contents: "export * from './src/sim.js'; export * from './src/save.js'; export { CLASSES } from './src/data.js'; export { taskState } from './src/prekazky.js';", resolveDir: process.cwd() }, bundle: true, format: 'esm', outfile: f, logLevel: 'error' }); const m = await import(pathToFileURL(f)); fs.unlinkSync(f);
const st = {}; globalThis.localStorage = { getItem: k => st[k] ?? null, setItem: (k, v) => { st[k] = v; } };
let bad = 0; const ok = (n, c, x = '') => { if (!c) bad++; console.log(c ? 'OK   ' : 'CHYBA', n, x); };
const make = (cls, seed, o = {}) => { const h = m.newHero('T', cls); h.seed = seed; Object.assign(h, o); const g = new m.Game(h); g.enterTown(0); return g; };
const run = (g, s) => { for (let i = 0; i < s * 30; i++) g.update(1 / 30); };
const reload = (g) => { const loc = m.locOf(g), h = JSON.parse(JSON.stringify(g.hero)); h.loc = loc; const q = new m.Game(m.fromText(JSON.stringify({ app: 'sumrak-panteonov', v: 1, n: 'x', t: 1, h })).h); m.restore(q); return q; };
// 1: blink z mnohých miest pri každej bráne nikdy neskončí za ňou
const bi = m.CLASSES.mag.skills.findIndex(s => s.blink);
for (const seed of [11, 988, 1965]) {
  const g = make('mag', seed), L = g.L; g.hero.ranks[bi] = 1; let casts = 0, moved = 0, skipped = [];
  for (const q of L.poi.filter(p => p.kind === 'regiongate' || p.kind === 'bossgate')) {
    g.setRegion(q.z);
    for (const off of [0, Math.PI]) for (let back = 1; back < 12; back += 1) for (let side = -3; side <= 3; side += 1.5) {
      const sx = Math.sin(q.ry + off), sz = Math.cos(q.ry + off), x = q.x - sx * back + sz * side, z = q.z2 - sz * back - sx * side, i = L.i(x, z); if (i < 0 || L.flag[i] !== 1 || !L.free(x, z, .45, L.hAt(x, z))) continue;
      const p = g.p; g.w.mobs.length = 0; p.x = x; p.z = z; p.y = L.hAt(x, z); p.cds.fill(0); p.mp = 9999; g.cast = null; g.inSite = null; g.inp.aim = { x: x + sx * 20, z: z + sz * 20 };
      if (!g.tryCast(bi)) continue; for (let k = 0; k < 20; k++) { g.inp.use = []; g.updPlayer(1 / 30); } casts++; if (Math.hypot(p.x - x, p.z - z) > 3) moved++;
      const D = new Int16Array(L.flag.length); L.flood(x, z, 60, D); if (D[L.i(p.x, p.z)] < 0) skipped.push(q.id);
    }
  }
  ok(`blink semienko ${seed}: neprejde bránou ani múrom`, !skipped.length, `${casts} skokov, z toho ${moved} posunulo; ${[...new Set(skipped)]}`);
  ok(`blink semienko ${seed}: bežne posúva`, moved > casts * .5);
}
// 2: uložená hra z 3.0 s porazenými bohmi
{ const g = make('war', 77, { done: [0, 1, 2] }); ok('3.0: úlohy porazených bohov sú splnené', [0, 1, 2].every(z => m.taskState(g, z).done === m.taskState(g, z).need) && g.uses.filter(u => u.kind === 'bossgate' && u.reg < 3).every(u => !u.shut)); }
// 3: Nová hra+ v tom istom sedení neobalí g.update druhýkrát
{ const g = make('war', 5), up = g.update; let n = 0; g.newGamePlus(); run(g, .1); g.newGamePlus(); ok('NG+: g.update sa neobaľuje znova', g.update === up); g.on('kill', () => n++); ok('NG+: odberatelia zabití', (g._bus.kill || []).length === 2); }
// 4: import
{ const g = make('war', 5), h = JSON.parse(JSON.stringify(g.hero)); for (const [n, v] of [['číslo', { 0: 5 }], ['text', { 0: 'x' }], ['pole polí', { 0: [[1]] }]]) { let e = 0; try { m.fromText(JSON.stringify({ app: 'sumrak-panteonov', v: 1, n: 'x', t: 1, h: { ...h, wps: v } })); } catch (x) { e = 1; } ok('import odmietne wps: ' + n, e); } }
// 5: T do osady, uložiť, načítať: portál späť ostáva
{ const g = make('war', 5), q = g.L.poi.find(p => p.kind === 'chest' && p.z === 0); g.god = true; g.place(q.x, q.z2); g.inSite = null; run(g, .1); const at = { x: g.p.x, z: g.p.z }; g.islandHome(); const a = reload(g), u = a.uses.find(u => u.kind === 'portal'); ok('po načítaní je portál', !!u && !!a.ret); if (u) { a.god = true; a.use(u); ok('portál vráti na miesto', Math.hypot(a.p.x - at.x, a.p.z - at.z) < 1); } }
// 6: odtiahnutý menovaný nepriateľ sa nepresunie na očiach, vráti sa a vylieči
{ const g = make('war', 5); g.god = true; const L = g.L, w = g.mobs.find(q => q.named && !q.boss); g.place(w.hx, w.hz); run(g, .1); let c = -1; for (let k = 0; k < L.flag.length && c < 0; k++) { const d = Math.hypot(L.cx(k) - w.hx, L.cz(k) - w.hz); if (L.reach[k] && L.flag[k] === 1 && d > 36 && d < 40 && L.path(w.hx, w.hz, L.cx(k), L.cz(k))) c = k; }
  w.awake = true; w.born = 0; w.x = L.cx(c); w.z = L.cz(c); w.y = L.hAt(w.x, w.z); w.hp = w.mhp * .3; g.place(w.x, w.z); const x = w.x, z = w.z; let jump = 0; for (let i = 0; i < 60; i++) { const X = w.x, Z = w.z; g.update(1 / 30); jump = Math.max(jump, Math.hypot(w.x - X, w.z - Z)); } ok('menovaný: žiadny skok na očiach', jump < 1.5 && w.back === 1, `${jump.toFixed(2)} back ${w.back}`); run(g, 3); ok('menovaný: beží domov a lieči sa', Math.hypot(w.x - w.hx, w.z - w.hz) < Math.hypot(x - w.hx, z - w.hz) - 6 && w.hp > w.mhp * .5, `${Math.hypot(w.x - w.hx, w.z - w.hz).toFixed(1)} hp ${(w.hp / w.mhp).toFixed(2)}`); }
// 8: odomknutá brána medzi krajmi sa pri príchode vždy otvorí (aj keď sa hra načítala ďaleko od nej alebo pri nej zúri boj)
for (const boj of [0, 1]) for (let r = 0; r < 4; r++) { const g = make('ran', 5 + r, { done: [0, 1, 2, 3] }); g.god = true; run(g, 1); const u = g.w.prek.rg.find(q => q.reg === r), L = g.L, zatv = u.anim === Infinity; let c = null, bd = 1e9; for (let k = 0; k < L.flag.length; k++) if (L.flag[k] === 1 && L.reach[k]) { const d = Math.abs(Math.hypot(L.cx(k) - u.x, L.cz(k) - u.z) - 5); if (d < bd) { bd = d; c = k; } }
  g.place(L.cx(c), L.cz(c)); if (boj) { const m = g.mkMob('skel', g.p.x + 2, g.p.z, 1); m.mhp = m.hp = 1e12; m.awake = true; g.w.mobs.push(m); } for (let i = 0; i < 45; i++) g.update(1 / 30); const zac = Number.isFinite(u.anim); g.scene = null; const a = reload(g); run(a, .5); const v = a.w.prek.rg.find(q => q.reg === r); ok(`brána ${r} sa otvorí pri príchode${boj ? ' aj v boji' : ''}`, zatv && zac && v.anim === -99, `${zatv} ${u.anim} ${v.anim}`); }
// 7: kde shot() hovorí, že cesta je voľná, strela naozaj doletí (skaly a múry ju inak zastavia)
{ const g = make('ran', 11), L = g.L; let r = 1; const rnd = () => (r = r * 48271 % 2147483647) / 2147483647; let n = 0, stop = 0;
  while (n < 1500) { const k = rnd() * L.flag.length | 0; if (L.flag[k] !== 1) continue; const x = L.cx(k) + rnd() * 1.6 - .8, z = L.cz(k) + rnd() * 1.6 - .8, a = rnd() * 6.283, d = 8 + rnd() * 4, tx = x + Math.sin(a) * d, tz = z + Math.cos(a) * d, t = L.i(tx, tz); if (t < 0 || L.flag[t] !== 1 || !L.shot(x, z, tx, tz)) continue; n++;
    g.w.mobs.length = 0; g.p.x = x; g.p.z = z; g.p.y = L.hAt(x, z); g.projs.length = 0; g.addProj({ x, z, a, sp: 13, r: .35, life: 3, dm: 1, type: 'phys', team: 0, model: 'arrow' }); const q = g.projs[0]; let gone = 0; for (let i = 0; i < 40 && Math.hypot(q.x - x, q.z - z) < d - .6; i++) { g.updProjs(1 / 60); if (!g.projs.includes(q)) { gone = 1; break; } } stop += gone; }
  ok('voľná strela naozaj doletí', stop < n * .002, `${stop} z ${n} zastavených`); }
// 8: mierny začiatok okolo mesta na mnohých semienkach
{ let elite = [], join = [], around = [], total = [];
  for (let n = 1; n <= 30; n++) { const seed = n * 101, g = make(['war', 'ran', 'mag', 'nec'][n % 4], seed), c = g.L.sites[0], far = (q) => Math.hypot(q.x - c.x, q.z - c.z2);
    const near = g.mobs.filter(q => q.zone === 0 && !q.boss && q.def !== 'urn' && far(q) < 120);
    if (near.some(q => q.el || q.named)) elite.push(seed);
    if (near.some(a => near.some(b => a.camp && b.camp && a.camp !== b.camp && Math.hypot(a.x - b.x, a.z - b.z) < 30))) join.push(seed);
    total.push(g.mobs.filter(q => q.zone === 0 && !q.boss && q.def !== 'urn').length);
    const u = g.uses.filter(u => u.kind === 'wheel').sort((a, b) => far(a) - far(b))[0]; g.god = true; let at = null; for (let a = 0; a < 6.28 && !at; a += .3) { const x = u.x + Math.sin(a) * 25, z = u.z + Math.cos(a) * 25; if (g.L.free(x, z, .5, g.L.hAt(x, z))) at = { x, z }; } if (at) { g.place(at.x, at.z); run(g, .1); }
    around.push(g.mobs.filter(q => q.hp > 0 && q.def !== 'urn' && Math.hypot(q.x - u.x, q.z - u.z) < 16).length); }
  ok('začiatok: do 130 m od mesta žiadne elity ani menovaní', !elite.length, elite.join());
  ok('začiatok: blízke skupinky sa nebudia naraz', !join.length, join.join());
  ok('začiatok: prvé koleso stráži najviac 6', Math.max(...around) <= 6, `najviac ${Math.max(...around)}`);
  ok('začiatok: počet v prvom kraji ostáva', Math.min(...total) >= 187 && Math.max(...total) <= 229, `${Math.min(...total)}-${Math.max(...total)}`); }
console.log(bad ? `${bad} CHÝB` : 'Všetko prešlo'); process.exit(bad ? 1 : 0);
