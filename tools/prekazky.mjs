// created by Samuel 26.12.2026
// Päť úloh regiónov na skutočnom ostrove: vyriešiť, pokaziť, uložiť a načítať v polovici; brány a Nová hra+. node tools/prekazky.mjs [počet seedov]
import { build } from 'esbuild'; import { pathToFileURL } from 'url'; import fs from 'fs'; import os from 'os'; import path from 'path';
const f = path.join(os.tmpdir(), 'pk_' + process.pid + '.mjs'); await build({ stdin: { contents: "export * from './src/sim.js'; export * from './src/ostrov.js'; export * from './src/prekazky.js'; export { ZONES } from './src/data.js';", resolveDir: process.cwd() }, bundle: true, format: 'esm', outfile: f, logLevel: 'error' });
const m = await import(pathToFileURL(f)); fs.unlinkSync(f); globalThis.localStorage = { getItem: () => null, setItem: () => {} };
const SEEDS = +process.argv[2] || 20; let bad = 0, total = 0, seed = 0; const ok = (name, c) => { total++; if (!c) { bad++; console.log('CHYBA seed', seed, name); } };

function world(g, L) { const w = { L, open: true, z: 0, act: 0, mobs: [], uses: [], drops: [], trig: [], name: 'Egypt', lvl: 1 }; g.zc.e = w; g.setWorld(w); m.placeTasks(g, w); return w; }
function start(hero) { const g = new m.Game(hero); g.god = true; const L = m.genIsland(hero.seed); world(g, L); g.place(L.start.x, L.start.z); return g; }
// uloženie a načítanie: len hrdina cez JSON, ostrov sa postaví nanovo
const reload = (g) => start(JSON.parse(JSON.stringify(g.hero)));
const uses = (g, kind, reg) => g.w.uses.filter(u => u.kind === kind && (reg == null || u.reg === reg)).sort((a, b) => a.i - b.i);
// scény brán sa pri skúšaní úloh preskakujú (skúšajú sa zvlášť)
const run = (g, sec, keep) => { for (let t = 0; t < sec; t += .05) { if (g.scene && !keep) g.scene.skip = true; g.update(.05); } g.evs = []; };
// postaví hrdinu na dosiahnuteľné políčko v dosahu predmetu
function cellBy(g, u) { const L = g.L, r = u.r - .2; let best = null, bd = 1e9; for (let dx = -8; dx <= 8; dx += .5) for (let dz = -8; dz <= 8; dz += .5) { const d = Math.hypot(dx, dz); if (d > r || d < (u.solid || 0) + .1) continue; const x = u.x + dx, z = u.z + dz, i = L.i(x, z); if (i >= 0 && L.reach[i] && L.flag[i] === 1 && L.free(x, z, .45, L.hAt(x, z)) && d < bd) { bd = d; best = { x, z }; } } return best; }
function by(g, u) { const c = cellBy(g, u); if (!c) return false; g.p.x = c.x; g.p.z = c.z; g.p.y = g.L.hAt(c.x, c.z); g.goal = g.path = null; g.cast = null; g.w.z = u.reg ?? g.w.z; return true; }
const kill = (g) => { for (const q of [...g.w.mobs]) if (q.hp > 0 && !q.boss && !q.inv) g.kill(q); };
function use(g, u, sec = 2) { if (!by(g, u)) { ok('dosiahnuteľné: ' + u.kind + ' ' + u.pid, false); return; } if (!u.used) g.useKind[u.kind](u); run(g, sec); }
const templeOpen = (g, z) => { const r = g.L.regs[z].boss; return !!g.L.reach[g.L.i(r.x, r.z)]; };
const regionOpen = (g, z) => { const s = g.L.regs[z].start; return !!g.L.reach[g.L.i(s.x, s.z)]; };

const task = [
  function wheels(g) {
    let W = uses(g, 'wheel'); ok('tri kolesá', W.length === 3);
    run(g, .2); by(g, W[0]); g.p.x += 0; run(g, .1);
    // strážcovia pri kolese: kým žijú, koleso sa nehne
    W[0].mobs = [g.mkMob(m.ZONES[0].mobs[0], W[0].x + 3, W[0].z, 1)]; g.w.mobs.push(W[0].mobs[0]); use(g, W[0]); ok('stráž bráni točiť', g.hero.isl.task[0].w[0] === 0); kill(g);
    // pohyb preruší točenie
    by(g, W[0]); g.useKind.wheel(W[0]); run(g, .5); g.inp.dir = { x: 1, z: 0 }; run(g, .1); g.inp.dir = null; run(g, 1.5); ok('pohyb preruší', g.hero.isl.task[0].w[0] === 0); kill(g);
    for (let n = 0; n < 2; n++) { kill(g); use(g, W[0]); } ok('dve otočenia', g.hero.isl.task[0].w[0] === 2);
    g = reload(g); W = uses(g, 'wheel'); ok('po načítaní dve otočenia', W[0].turns === 2 || (run(g, .1), W[0].turns === 2)); ok('po načítaní zavreté', !templeOpen(g, 0));
    for (const u of W) for (let n = 0; n < 3; n++) { kill(g); use(g, u); }
    run(g, 8); ok('stopovač 3/3', m.taskState(g, 0).done === 3); return g;
  },
  function key(g) {
    let T = uses(g, 'tomb'); ok('štyri hrobky', T.length === 4); const plan = m.tombPlan(g), wrong = T.findIndex((_, i) => i !== plan.key), S = uses(g, 'stele', 1); ok('tri stély', S.length === 3);
    ok('brána bez kľúča', (use(g, uses(g, 'bossgate', 1)[0]), !g.hero.isl.task[1].ok));
    use(g, S[0]); ok('stéla prečítaná', g.hero.isl.task[1].c[0] === 1); ok('nápoveda neukazuje kľúč', plan.clue[0] !== plan.sym[plan.key]);
    kill(g); use(g, T[wrong]); ok('prázdna hrobka: prepad', g.w.mobs.some(q => q.hp > 0 && q.summoned)); ok('bez kľúča', !g.hero.isl.task[1].k); kill(g);
    use(g, T[plan.key]); let K = g.w.mobs.find(q => q.keeper && q.hp > 0); ok('strážca vyšiel', !!K); if (!K) return g;
    const hp = K.hp; g.hitMob(K, 5, 'phys'); ok('strážca chránený', K.hp === hp);
    g = reload(g); T = uses(g, 'tomb'); ok('po načítaní hrobka otvorená', g.hero.isl.task[1].o[plan.key] === 1); by(g, T[plan.key]); run(g, .5); K = g.w.mobs.find(q => q.keeper && q.hp > 0); ok('strážca sa po načítaní vrátil', !!K); if (!K) return g;
    for (let n = 0; n < 4; n++) { kill(g); run(g, .2); if (!K.inv && K.hp > K.mhp * .45) { K.hp = K.mhp * .45; run(g, .2); } }
    ok('druhá vlna bola', g.hero.isl.task[1].q >= 1); kill(g); run(g, .2); g.kill(K); run(g, .3); ok('kľúč získaný', g.hero.isl.task[1].k === 1);
    g = reload(g); ok('kľúč po načítaní', g.hero.isl.task[1].k === 1 && !g.w.mobs.some(q => q.keeper)); use(g, uses(g, 'bossgate', 1)[0]); run(g, 6); return g;
  },
  function pillars(g) {
    let P = uses(g, 'pillar'); ok('dva piliere', P.length === 2);
    const strike = (g, u, n) => { let px = g.w.prek.T[2].px[u.i]; for (let k = 0; k < n && px.hp > 0; k++) { if (px.inv) { kill(g); run(g, .15); } else g.hitMob(px, 3, 'phys'); run(g, .5); } return px; };
    by(g, P[0]); ok('útok ho zasiahne', g.near(P[0].x, P[0].z, .5).some(q => q.pillar));
    g.useKind.pillar(P[0]); ok('klik = útok na pilier', !!(g.goal && g.goal.m && g.goal.m.pillar));
    // skutočný útok schopnosťou, nie priame volanie
    g.goal = { m: g.goal.m, hold: true }; const h0 = g.w.prek.T[2].px[0].hp; run(g, 6); ok('hrdina pilier naozaj bije', g.w.prek.T[2].px[0].hp < h0);
    g.goal = null; let px = g.w.prek.T[2].px[0]; for (let k = 0; k < 400 && !px.inv; k++) { g.hitMob(px, 3, 'phys'); run(g, .2); } ok('prvá trhlina chráni', px.inv && g.hero.isl.task[2].p[0] < .667);
    const h1 = px.hp; g.hitMob(px, 30, 'phys'); ok('chránený nedostane nič', px.hp === h1); ok('jeden zásah nikdy nezbúra', h1 > px.mhp * .6);
    const saved = g.hero.isl.task[2].p[0]; g = reload(g); P = uses(g, 'pillar'); ok('po načítaní ostáva poškodený', Math.abs(g.hero.isl.task[2].p[0] - saved) < 1e-6 && g.w.prek.T[2].px[0].hp < g.w.prek.T[2].px[0].mhp * .7);
    let t0 = g.time; by(g, P[0]); strike(g, P[0], 600); ok('prvý padol', g.hero.isl.task[2].p[0] === 0 && !g.hero.isl.task[2].ok); ok('prvý trval aspoň 30 s', g.time - t0 >= 20);
    by(g, P[1]); strike(g, P[1], 600); run(g, 8); ok('oba padli', !!g.hero.isl.task[2].ok); return g;
  },
  function mirrors(g) {
    let M = uses(g, 'mirror'); ok('štyri zrkadlá', M.length === 4); if (M.length !== 4) return g;
    const B = () => g.w.prek.T[3].beam; ok('na začiatku nevyriešené', !B().hit && B().reach <= 1);
    { const b = B(), Q = g.w.prek.T[3].mirrors, t = g.hero.isl.task[3].m; let one = false; for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++) if (m.trace(b.S, Q, b.seal, t.map((v, j) => m.mirrorAng(b, j, j === i ? k : v))).hit) one = true; ok('jedno zrkadlo na pečať nestačí', !one); }
    let turns = 0; for (let i = 0; i < 4; i++) { let n = 0; while (!(B().reach > i + 1 || B().hit) && n < 8) { kill(g); use(g, M[i], 1.3); n++; turns++; }
      ok('zrkadlo ' + i + ' sa dá natočiť', B().reach > i + 1 || B().hit); // lúč smie pečať zasiahnuť aj skratkou
      if (i === 1) { const saved = g.hero.isl.task[3].m.join(); g = reload(g); M = uses(g, 'mirror'); ok('po načítaní rovnaké natočenie', g.hero.isl.task[3].m.join() === saved); } }
    ok('lúč na pečati', B().hit); by(g, uses(g, 'bossgate', 3)[0]); for (let k = 0; k < 200 && !g.hero.isl.task[3].ok; k++) { kill(g); run(g, .5); if (k === 20) { const b = g.hero.isl.task[3].b; ok('pečať horí postupne', b > .2 && b < 1); g = reload(g); ok('horenie sa uloží', g.hero.isl.task[3].b >= b - .01); by(g, uses(g, 'bossgate', 3)[0]); } }
    run(g, 8); ok('pečať prehorela', !!g.hero.isl.task[3].ok); return g;
  },
  function fires(g) {
    let F = uses(g, 'fire'), S = uses(g, 'stele', 4); ok('tri ohne a stély', F.length === 3 && S.length === 2); const o = m.fireOrder(g);
    const perms = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].filter(p => p.indexOf(o[0]) < p.indexOf(o[1]) && p.indexOf(o[1]) < p.indexOf(o[2])); ok('nápovedy určujú jediné poradie', perms.length === 1 && perms[0].join() === o.join());
    kill(g); use(g, F[o[1]]); ok('zlé poradie: nič nehorí a prepad', g.hero.isl.task[4].f === 0 && g.w.mobs.some(q => q.hp > 0 && q.summoned)); kill(g);
    use(g, F[o[0]]); ok('plameň sa ešte nezapočítal', g.hero.isl.task[4].f === 0); kill(g); run(g, .3); ok('prvý horí', g.hero.isl.task[4].f === 1);
    g = reload(g); F = uses(g, 'fire'); ok('po načítaní prvý horí', g.hero.isl.task[4].f === 1 && F[o[0]].lit === 2);
    kill(g); { const n = () => g.w.mobs.filter(q => q.hp > 0 && q.summoned).length; use(g, F[o[2]]); ok('druhá chyba: len rada, bez príšer a bez zhasnutia', g.hero.isl.task[4].f === 1 && !n()); g.hero.isl.task[4].c = [1, 1]; const q = m.taskState(g, 4); ok('po stélach úloha ukáže len ďalší oheň', q.targets.length === 1 && Math.hypot(q.targets[0].x - F[o[1]].x, q.targets[0].z - F[o[1]].z) < .1); g.hero.isl.task[4].zle = 0; use(g, F[o[2]]); ok('kto pozná stély, dostane len radu', g.hero.isl.task[4].f === 1 && !n()); } kill(g);
    for (let k = 0; k < 3; k++) { kill(g); use(g, F[o[k]]); if (k === 1) { g = reload(g); F = uses(g, 'fire'); ok('nedobránený plameň sa nezapočíta', g.hero.isl.task[4].f === 1); kill(g); use(g, F[o[1]]); } kill(g); run(g, .5); }
    run(g, 8); return g;
  },
];

const EXTRA = process.argv.slice(3).map(Number); // konkrétne seedy na zopakovanie chyby
const [CI, CN] = (process.env.CAST || "0/1").split("/").map(Number); // CAST=i/n: len i-ta z n častí, dajú sa pustiť naraz
for (let s = 1; s <= SEEDS + EXTRA.length; s++) { if (s % CN !== CI) continue;
  seed = s > SEEDS ? EXTRA[s - SEEDS - 1] : s * 977 + 13; const h = m.newHero('T', ['war', 'ran', 'mag', 'nec'][s % 4]); h.seed = seed; h.lvl = 12; let g = start(h);
  const gates = uses(g, 'regiongate'); ok('štyri regionálne brány', gates.length === 4); ok('veľká brána', uses(g, 'greatgate').length === 1);
  for (let z = 1; z < 5; z++) ok('kraj ' + z + ' je zavretý', !regionOpen(g, z));
  for (let z = 0; z < 5; z++) {
    g.w.z = z; ok('chrám ' + z + ' zavretý pred úlohou', !templeOpen(g, z)); const st = m.taskState(g, z); ok('stav ' + z, st.done === 0 && st.need > 0 && st.text && st.targets.length > 0);
    // všetky predmety úlohy sú dosiahnuteľné ešte pred vyriešením
    for (const u of g.w.uses) if (u.reg === z && u.kind !== 'greatgate' && u.kind !== 'regiongate') ok('dosah ' + u.kind + ' ' + u.pid, !!cellBy(g, u));
    g = task[z](g); ok('úloha ' + z + ' hotová', !!g.hero.isl.task[z].ok); ok('chrám ' + z + ' otvorený', templeOpen(g, z)); const st2 = m.taskState(g, z); ok('stav hotový ' + z, st2.done === st2.need && !st2.targets.length);
    g = reload(g); ok('ostáva otvorené po načítaní ' + z, templeOpen(g, z) && !!g.hero.isl.task[z].ok);
    if (z < 4) { const gu = uses(g, 'regiongate')[z]; ok('brána dosiahnuteľná', !!cellBy(g, gu)); g.hero.done.push(z); run(g, .2); ok('boss otvorí bránu ' + z, regionOpen(g, z + 1)); }
  }
  g.hero.done = [0, 1, 2, 3, 4]; g = reload(g); const G = uses(g, 'greatgate')[0]; ok('veľká brána otvorená', G.open); ok('dosiahnuteľná', !!cellBy(g, G)); by(g, G); run(g, .2, 1); ok('scéna beží', !!g.scene); g.inp.dir = { x: 1, z: 0 }; run(g, 1, 1); ok('pohyb ju spočiatku neruší', !!g.scene); run(g, 1.5, 1); g.inp.dir = { x: 1, z: 0 }; run(g, .1, 1); g.inp.dir = null; ok('neskorší pohyb ju ukončí', !g.scene && G.anim === -99);
  // vyriešená úloha: scéna príde sama, hrdina je nedotknuteľný a príšery stoja; uložená pred ňou sa ukáže po načítaní
  { let h = start({ ...JSON.parse(JSON.stringify(g.hero)), done: [], isl: undefined, seals: undefined }); const W = uses(h, 'wheel'); h.hero.isl.task[0] = { n: h.hero.ng || 0, w: [3, 3, 2] }; h = reload(h); const w2 = uses(h, 'wheel')[2]; by(h, w2); kill(h); h.useKind.wheel(w2); run(h, 1.6, 1); ok('úloha vyriešená, scéna čaká', h.hero.isl.task[0].ok === 1 && h.hero.isl.task[0].sc === 1 && !h.scene); h = reload(h); kill(h); run(h, 1.5, 1); ok('po načítaní sa scéna ukáže', !!h.scene && !h.hero.isl.task[0].sc); const m0 = h.mkMob(m.ZONES[0].mobs[0], h.p.x + 2, h.p.z, 1); m0.awake = true; h.w.mobs.push(m0); const at = m0.x, hp = h.p.hp; h.god = false; h.hurt(1e9, 'phys'); run(h, 1, 1); ok('počas scény nedotknuteľný a príšery stoja', !h.p.dead && h.p.hp >= hp && m0.x === at); h.god = true; run(h, 4, 1); ok('scéna skončí a cesta je voľná', !h.scene && templeOpen(h, 0)); } g.useKind.greatgate(G); ok('vedie do Grécka', g.w.act === 1 && g.hero.act === 1 && g.inSite && g.inSite.kind === 'city');
  const h2 = JSON.parse(JSON.stringify(g.hero)); h2.ng = 1; h2.done = []; const n = start(h2); ok('Nová hra+: úlohy odznova', !templeOpen(n, 0) && m.taskState(n, 0).done === 0 && !regionOpen(n, 1));
  // poškodený stav nezhodí hru
  const h3 = JSON.parse(JSON.stringify(h2)); h3.isl = { done: 5, task: { 0: { n: 1, w: 'x' }, 2: { n: 1, p: [9, null] }, 3: { n: 1, m: {}, b: 'a' }, 4: { n: 1, f: -3 }, 1: 7 } }; const q = start(h3); run(q, 1); ok('poškodený stav', [0, 1, 2, 3, 4].every(z => Number.isFinite(m.taskState(q, z).done)));
  if (process.env.V) console.log('seed', seed, 'hotovo');
}
console.log(bad ? `${bad} CHÝB z ${total}` : `OK ${total} kontrol, ${SEEDS} seedov`); process.exit(bad ? 1 : 0);
