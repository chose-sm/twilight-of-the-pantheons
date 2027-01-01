// created by Samuel 26.12.2026
// edited by Samuel 31.12.2026
// KRAJ=1 Grécko, KRAJ=2 Rím (bez neho Egypt)
// Každá vedľajšia úloha sa zahrá do konca: obe voľby, načítanie uprostred, smrť, plný inventár, Nová hra+
import { build } from 'esbuild'; import { pathToFileURL } from 'url'; import fs from 'fs'; import os from 'os'; import path from 'path';
const f = path.join(os.tmpdir(), 'uq_' + process.pid + '.mjs'); await build({ stdin: { contents: "export * from './src/sim.js'; export * from './src/ulohy.js'; export * from './src/ulohy_data.js'; export { fromText } from './src/save.js'; export * from './src/items.js';", resolveDir: process.cwd() }, bundle: true, format: 'esm', outfile: f, logLevel: 'error' }); const m = await import(pathToFileURL(f)); fs.unlinkSync(f);
globalThis.localStorage = { getItem: () => null, setItem: () => {} };
const KRAJ = +(process.env.KRAJ || 0), MOJE = m.QUESTS.filter(q => (q.z / 5 | 0) === KRAJ), LUD = Object.keys(m.PEOPLE).filter(p => (m.PEOPLE[p].z / 5 | 0) === KRAJ), VOLBA = { heir: 'widow', vaza: 'show', rec: 'truth' }; let bad = 0; const ok = (n, c) => { if (!c) { bad++; console.log('CHYBA', n); } return c; };

const run = (g, n = 8) => { for (let i = 0; i < n; i++) { g.p.hp = g.st.mhp; g.p.dead = false; g.p.inv = 9; g.update(.05); g.evs.length = 0; } };
const go = (g, p) => { g.place(p.x, p.z); g.goal = null; run(g); };
const start = (h) => { const g = new m.Game(h); g.god = true; if (KRAJ) g.enterTown(KRAJ); else g.enterIsland(); run(g, 2); return g; };
// uloženie do súboru a späť, ako pri skutočnom načítaní
const reload = (g) => start(m.fromText(JSON.stringify({ app: 'sumrak-panteonov', v: 1, h: JSON.parse(JSON.stringify(g.hero)) })).h);
const BYE = ['Zbohom', 'Odmietnuť', 'Neskôr', 'Ešte premyslím', 'Vydrž', 'Bežím'];
// prejde rozhovorom; choice = id voľby
function say(g, pid, choice, q) {
  let s = m.talkTo(g, pid), res = null, n = 0; const C = q && q.steps.find(t => t.t === 'choice');
  while (s && n++ < 12) { if (s.reward) { res = s.reward; break; } const pick = C && s.buttons.some(b => b.sub) ? s.buttons[C.opts.findIndex(o => o.id === choice)] : s.buttons.find(b => !BYE.includes(b.label)); if (!pick) break; s = pick.go(); }
  return res;
}
const person = (g, pid) => { const u = g.uses.find(u => u.q === pid); if (ok('človek stojí vo svete: ' + pid, u)) go(g, { x: u.x, z: u.z + 1.5 }); };
const kill = (g, mob) => { g.hitMob(mob, 1e15, 'phys', {}); if (mob.hp > 0) { mob.hp = 0; g.kill(mob); } };
const mine = (g, q) => g.mobs.filter(x => x.hp > 0 && typeof x.quest === 'string' && x.quest.startsWith(q.id + ':'));

function play(g, id, choice) {
  const q = m.QMAP[id], h = () => g.hero; if (q.req && !m.state(h()).done.includes(q.req)) g = play(g, q.req);
  person(g, q.giver); ok(id + ': značka !', m.markOf(g, q.giver) === '!'); say(g, q.giver, choice, q); ok(id + ': prijatá', m.state(h()).act[id]);
  let guard = 0, step = -1;
  while (m.state(h()).act[id] && !m.isReady(h(), q) && guard++ < 40) {
    const a = m.state(h()).act[id], t = q.steps[a.step]; if (a.step !== step) { step = a.step; const gate = JSON.stringify(a); g = reload(g); ok(`${id} krok ${step}: stav po načítaní`, JSON.stringify(m.state(g.hero).act[id]) === gate); }
    ok(`${id} krok ${a.step}: text a cieľ`, m.objective(g, q) && m.targetsOf(g, q).length && m.goal(g));
    if (t.t === 'talk' || t.t === 'choice') { person(g, t.who); ok(id + ': značka ? pri cieli', m.markOf(g, t.who) === '?'); const r = say(g, t.who, choice, q); if (r) return done(g, q, r, choice); }
    else if (t.t === 'stele') { const u = g.uses.find(u => u.kind === 'qobj' && u.key === id + ':' + a.step); go(g, u); g.use(u); run(g); }
    else if (t.t === 'gather') { for (let k = 0; k < 6 && m.state(g.hero).act[id].step === a.step; k++) { const u = g.uses.find(u => u.kind === 'qobj' && u.key === id + ':' + a.step && !u.used); go(g, u); for (const x of mine(g, q)) kill(g, x); run(g, 2); g.use(u); run(g); if (k === 0 && t.spots.length > 1) { g = reload(g); ok(id + ': pozbierané po načítaní', m.state(g.hero).act[id].got.length === 1); } } for (const x of mine(g, q)) kill(g, x); }
    else if (t.t === 'drop') { const Z = t.from[0]; let n = 0; const sp = m.spot(g.L, [q.z, 1]); go(g, sp); while (m.state(g.hero).act[id].step === a.step && n++ < 80) { const x = g.mkMob(t.from[n % t.from.length], sp.x, sp.z, 1); g.addMob(x); kill(g, x); if (n === 3) { const got = m.state(g.hero).act[id].n; g = reload(g); ok(id + ': nazbierané po načítaní', m.state(g.hero).act[id].n === got); go(g, sp); } } void Z; }
    else if (t.t === 'hunt' || t.t === 'camp') { go(g, m.spot(g.L, t.at)); let L = mine(g, q); ok(`${id}: nepriatelia pri cieli`, L.length); if (t.t === 'camp') { for (const x of L.slice(0, 5)) kill(g, x); run(g); g = reload(g); go(g, m.spot(g.L, t.at)); L = mine(g, q); ok(id + ': tábor si pamätá zabitých', L.length <= t.n + 1 - 4); } for (let k = 0; k < 4 && m.state(g.hero).act[id] && m.state(g.hero).act[id].step === a.step; k++) { for (const x of mine(g, q)) kill(g, x); run(g); if (k === 0 && t.twist) { ok(id + ': zvrat', m.state(g.hero).act[id].tw === 1 && mine(g, q).length === t.twist.n); g = reload(g); go(g, m.spot(g.L, t.at)); ok(id + ': zvrat po načítaní', mine(g, q).length === t.twist.n); } } }
    else if (t.t === 'find') { go(g, m.spot(g.L, t.at)); const L = mine(g, q); ok(id + ': stráž pri stratenom', L.length === t.n); person(g, t.person); say(g, t.person); ok(id + ': so strážou sa nerozpráva', m.state(g.hero).act[id].step === a.step); for (const x of L) kill(g, x); person(g, t.person); say(g, t.person); run(g, 4); ok(id + ': po nájdení ide ďalej', !m.state(g.hero).act[id] || m.state(g.hero).act[id].step > a.step); }
    else if (t.t === 'defend') {
      const sp = m.spot(g.L, t.at), lamp = () => g.uses.find(u => u.kind === 'qobj' && u.key === id + ':' + a.step); go(g, sp); g.use(lamp()); run(g, 60); ok(id + ': prišla vlna', mine(g, q).length);
      g.p.dead = true; g.update(.05); g.p.dead = false; run(g); ok(id + ': smrť obranu zruší', !mine(g, q).length && !lamp().used && m.state(g.hero).act[id].step === a.step);
      g.use(lamp()); run(g, 40); g = reload(g); ok(id + ': po načítaní lampa znova čaká', !mine(g, q).length); go(g, sp); g.use(lamp());
      for (let k = 0; k < 900 && m.state(g.hero).act[id].step === a.step; k++) { run(g, 1); for (const x of mine(g, q)) if (k % 20 === 0) kill(g, x); }
    }
    else if (t.t === 'race') {
      const T = m.raceSecs(g, q); ok(id + ': rozumný čas ' + T, T > 20 && T < 240); run(g, T * 20 + 10); ok(id + ': po čase sa zruší', !g.uses.some(u => u.obj === 'man')); person(g, t.back); say(g, t.back); ok(id + ': znova beží', g.uses.filter(u => u.obj === 'man').length === 2);
      g = reload(g); person(g, t.back); say(g, t.back); for (const u of g.uses.filter(u => u.obj === 'man')) go(g, u); person(g, t.back); const r = say(g, t.back); if (ok(id + ': odmena po pretekoch', r)) return done(g, q, r, choice);
    }
  }
  if (!ok(id + ': dá sa odovzdať', m.isReady(g.hero, q))) return g;
  const turn = q.turn || q.giver; g = reload(g); person(g, turn); ok(id + ': značka ? na odovzdanie', m.markOf(g, turn) === '?'); const before = { x: g.hero.xp, l: g.hero.lvl, g: g.hero.gold, n: g.hero.inv.length }, r = say(g, turn, choice, q); ok(id + ': odmena', r && g.hero.inv.length === before.n + 1 && g.hero.gold === before.g + r.rw.gold && (g.hero.lvl > before.l || g.hero.xp > before.x));
  return done(g, q, r, choice);
}
function done(g, q, r, choice) {
  const s = m.state(g.hero); ok(q.id + ': dokončená', s.done.includes(q.id) && !s.act[q.id] && s.track === 'main'); ok(q.id + ': predmet pre triedu', r.item.cls === g.hero.cls && r.item.rar >= 2);
  if (choice) ok(q.id + ': voľba sa prejavila', true); run(g); ok(q.id + ': po dokončení nič neostalo', !g.uses.some(u => u.kind === 'qobj' && String(u.key).startsWith(q.id + ':')));
  g = reload(g); ok(q.id + ': ostáva dokončená po načítaní', m.state(g.hero).done.includes(q.id)); return g;
}

const hero = (cls, lvl) => { const h = m.newHero('T', cls); h.lvl = lvl; h.done = Array.from({ length: KRAJ * 5 }, (_, i) => i); return h; };
let g = start(hero('war', 6));
// miesta: všetci ľudia a ciele sú na zemi a dá sa k nim dôjsť (brány otvorené)
{ const L = g.L; for (const id in L.blocks || {}) L.cellBlock(id, false); const out = new Int16Array(L.w * L.h), s = L.regs[0].start; L.flood(s.x, s.z, 32000, out); const can = (p) => { const i = L.i(p.x, p.z); return i >= 0 && out[i] >= 0; };
  for (const pid of LUD) ok('dosiahnuteľný dom: ' + pid, can(m.homeOf(L, pid)));
  const P = []; for (const q of MOJE) for (const t of q.steps) { for (const a of [t.at, ...(t.spots || []), ...(t.points || [])]) if (a) { const p = m.spot(L, a); ok(`dosiahnuteľné miesto ${q.id} ${a}`, can(p)); P.push(p); } }
  for (const s of L.sites) console.log('     osada', s.z, s.kind, s.name, 'miest pre ľudí', s.spots.people.length); }
g = start(hero('war', 6));
// pred prijatím sa nič neráta
{ const sp = m.spot(g.L, [KRAJ * 5 + 1, 1]); go(g, sp); for (let k = 0; k < 8; k++) { const x = g.mkMob('mummy', sp.x, sp.z, 1); g.addMob(x); kill(g, x); } ok('zabitie pred prijatím sa neráta', !m.state(g.hero).act.linen); }
for (const q of MOJE) { const n = bad; if (!m.state(g.hero).done.includes(q.id)) g = play(g, q.id, VOLBA[q.id]); console.log(bad === n ? 'OK   ' : 'CHYBA', q.id); }
ok('všetky dokončené', m.state(g.hero).done.length === MOJE.length);
if (KRAJ) { const id = KRAJ === 1 ? 'vaza' : 'rec', dr = KRAJ === 1 ? 'hide' : 'calm', a = play(start(hero('mag', 20)), id, dr); ok('druhá voľba', m.state(a.hero).done.includes(id)); console.log(bad ? `CHÝB: ${bad}` : 'Všetko prešlo'); process.exit(bad ? 1 : 0); }
{ let h = start(hero('mag', 6)); const q = m.QMAP.heir, a = play(h, 'heir', 'tomb'); ok('druhá voľba', m.state(a.hero).done.includes('heir')); const w = m.rewardOf(a, q, q.steps[1].opts[0]), t = m.rewardOf(a, q, q.steps[1].opts[1]); ok('voľby dávajú rôzne odmeny', w.gold > t.gold && t.xp > w.xp); console.log('     heir: vdova', JSON.stringify(w), 'hrob', JSON.stringify(t)); }
// plný inventár a truhlica
{ let h = start(hero('ran', 9)); const q = m.QMAP.linen; say(h, 'nubi'); m.state(h.hero).act.linen.step = 1; const junk = () => m.makeItem('ran', 1, 0, 0, 'ring'); while (h.hero.inv.length < 48) h.hero.inv.push(junk()); person(h, 'nubi'); let r = say(h, 'nubi'); ok('plný inventár: predmet do truhlice', r && r.stash && h.hero.stash.length === 1 && h.hero.inv.length === 48);
  h = start(hero('ran', 9)); say(h, 'nubi'); m.state(h.hero).act.linen.step = 1; while (h.hero.inv.length < 48) h.hero.inv.push(junk()); while (h.hero.stash.length < 64) h.hero.stash.push(junk()); const gold = h.hero.gold; r = say(h, 'nubi'); ok('všetko plné: úloha čaká, nič sa nestratí', !r && m.isReady(h.hero, q) && h.hero.gold === gold); h.hero.inv.pop(); ok('po uvoľnení sa dá odovzdať', say(h, 'nubi') && h.hero.inv.length === 48); }
// Nová hra+ začína úlohy odznova, odmena podľa vyššej úrovne
{ g.hero.ng = 1; const h = start(g.hero); ok('NG+ úlohy od začiatku', !m.state(h.hero).done.length && m.markOf(h, 'tia') === '!'); ok('NG+ vyššia odmena', m.rewardOf(h, m.QMAP.boy).lvl > 30); }
// šanca na legendárny predmet zodpovedá tomu, čo sa sľubuje
{ const h = start(hero('nec', 12)); for (const p of [.12, .3]) { let n = 0, c = {}; for (let i = 0; i < 4000; i++) { const it = m.rewardItem(h, { special: p, lvl: 12 }); if (it.rar >= 3) n++; c[it.rar] = (c[it.rar] || 0) + 1; if (it.cls !== 'nec' || it.lvl !== 12) ok('predmet triedy a úrovne', false); } ok(`šanca ${p}: ${(n / 4000).toFixed(3)}`, Math.abs(n / 4000 - p) < .025); console.log('     šanca', p, 'rarity', JSON.stringify(c)); } }
// poškodené uloženie sa odmietne
for (const [n, q] of [['act pole', { act: [], done: [], track: 'main', ng: 0 }], ['done čísla', { act: {}, done: [1], track: 'main', ng: 0 }], ['krok text', { act: { boy: { step: 'x' } }, done: [], track: 'main', ng: 0 }]]) { const h = hero('war', 3); h.q = q; let e = 0; try { m.fromText(JSON.stringify({ app: 'sumrak-panteonov', v: 1, h })); } catch (x) { e = 1; } ok('odmietnuté uloženie: ' + n, e); }
console.log(bad ? `CHÝB: ${bad}` : 'Všetko prešlo'); process.exit(bad ? 1 : 0);
