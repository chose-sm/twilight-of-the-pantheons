// created by Samuel 26.12.2026
// Cesta k cieľu na ostrove: po 20 semien, z mnohých miest k mnohým cieľom. node tools/navigacia.mjs [počet semien]
import { genIsland } from '../src/ostrov.js'; import { Hladanie, Navigacia, hladkanie } from '../src/navigacia.js'; import { CELL } from '../src/level.js'; import { Game, newHero } from '../src/sim.js';

let bad = 0; const fail = (t) => { if (bad++ < 25) console.log('CHYBA', t); };
const hyp = Math.hypot, N = +process.argv[2] || 20;
let routes = 0, cells = 0, maxStep = 0, maxSmooth = 0, sumMs = 0, blockedSeen = 0;

// hrdina prejde čiaru vlastným move()
function walk(L, x, z, pts) {
  const e = { x, z, y: L.hAt(x, z) };
  for (let i = 1; i < pts.length / 2; i++) {
    const tx = pts[i * 2], tz = pts[i * 2 + 1];
    for (let n = 0; n < 60; n++) { const d = hyp(tx - e.x, tz - e.z); if (d < .3) break; const s = Math.min(.25, d); if (!L.move(e, (tx - e.x) / d * s, (tz - e.z) / d * s, .45)) return `stojí na ${e.x.toFixed(1)},${e.z.toFixed(1)} bod ${i}/${pts.length / 2}`; }
    if (hyp(tx - e.x, tz - e.z) > 1.6) return `odchýlil sa na ${e.x.toFixed(1)},${e.z.toFixed(1)}`;
  }
  return null;
}
function route(L, S, ax, az, bx, bz) {
  let t = performance.now(); if (!S.start(ax, az, bx, bz)) return null;
  for (;;) { const s = performance.now(), done = S.step(1.8), d = performance.now() - s; maxStep = Math.max(maxStep, d); if (done) break; }
  const it = hladkanie(L, S.path(), ax, az); let pts; for (;;) { const s = performance.now(), r = it.next(); maxSmooth = Math.max(maxSmooth, performance.now() - s); if (r.done) { pts = r.value; break; } } sumMs += performance.now() - t; routes++; cells += S.n;
  return pts;
}
const crosses = (L, pts) => { for (let i = 1; i < pts.length / 2; i++) for (let s = 0; s <= 4; s++) { const k = L.i(pts[i * 2 - 2] + (pts[i * 2] - pts[i * 2 - 2]) * s / 4, pts[i * 2 - 1] + (pts[i * 2 + 1] - pts[i * 2 - 1]) * s / 4); if (k < 0 || L.flag[k] !== 1) return true; } return false; };

for (let n = 0; n < N; n++) {
  const seed = 101 + n * 977, L = genIsland(seed), S = new Hladanie(L);
  for (const id in L.blocks) L.cellBlock(id, true);
  // brány sa otvárajú postupne: stupeň = koľko krajov je voľných
  for (const open of [0, 2, 4]) {
    for (let z = 0; z < 4; z++) L.cellBlock('z' + z + '_regiongate', z >= open);
    const pts = L.poi.filter(p => p.kind !== 'camp' && L.reach[L.i(p.x, p.z2)] === 1), all = L.poi.filter(p => p.kind === 'wp' || p.kind === 'relic' || p.kind === 'questspot');
    if (pts.length < 4) { fail(`semeno ${seed} otvorené ${open}: málo dosiahnuteľných miest`); continue; }
    for (let q = 0; q < 10; q++) {
      const a = pts[(q * 7 + n) % pts.length], b = q < 7 ? pts[(q * 13 + 5 + n * 3) % pts.length] : all[(q * 11 + n) % all.length];
      const A = S.target(a.x, a.z2); if (A < 0) continue; const ax = L.cx(A), az = L.cz(A); if (hyp(ax - b.x, az - b.z2) < 8) continue;
      const P = route(L, S, ax, az, b.x, b.z2), name = `semeno ${seed} o${open} ${a.id}->${b.id}`;
      if (!P || P.length < 4) { fail(name + ': žiadna cesta'); continue; }
      const reach = L.reach[L.i(b.x, b.z2)] === 1, ex = P[P.length - 2], ez = P[P.length - 1];
      if (reach && hyp(ex - b.x, ez - b.z2) > 9) fail(name + `: nedošla k cieľu (${hyp(ex - b.x, ez - b.z2).toFixed(0)} m)`);
      if (!reach) blockedSeen++;
      if (crosses(L, P)) fail(name + ': cez zatvorené alebo prekážku');
      const w = walk(L, ax, az, P); if (w) fail(name + ': ' + w);
    }
  }
}
console.log(`ciest ${routes} (z toho za zatvorenou bránou ${blockedSeen}), priemer ${(sumMs / routes).toFixed(1)} ms / ${Math.round(cells / routes)} políčok, najdlhší krok ${maxStep.toFixed(1)} ms, najdlhší kúsok vyhladenia ${maxSmooth.toFixed(1)} ms`);

// skracovanie a dorastanie počas chôdze
{
  const L = genIsland(4242); for (const id in L.blocks) L.cellBlock(id, false);
  const s = L.regs[0].start, goal = L.poi.find(p => p.id === 'z1_wp_1'), g = { L, w: { open: true, z: 0 }, p: { x: s.x, z: s.z, y: L.hAt(s.x, s.z) }, hero: { done: [], isl: { open: [], done: {} } } };
  const nav = new Navigacia(); nav.cielFn = () => ({ x: goal.x, z: goal.z2, label: 'x' });
  const tick = (k = 1) => { for (let i = 0; i < k; i++) nav.update(g, 1 / 60); };
  let t = 0; do { tick(); t++; } while (!nav.has && t < 200); if (!nav.has) fail('čiara nevznikla');
  const first = nav.pts.slice(), full = nav.left(); let ver = nav.ver, jumps = 0, prev = full, maxJump = 0, frames = 0, spent = 0;
  const go = (tx, tz) => { for (let n = 0; n < 200; n++) { const d = hyp(tx - g.p.x, tz - g.p.z); if (d < .4) return; L.move(g.p, (tx - g.p.x) / d * .12, (tz - g.p.z) / d * .12, .45); const a = performance.now(); nav.update(g, 1 / 60); spent += performance.now() - a; frames++; const l = nav.left(); if (Math.abs(l - prev) > 6) { jumps++; maxJump = Math.max(maxJump, Math.abs(l - prev)); } prev = l; } };
  const M = Math.min(160, first.length / 2 - 1);
  for (let i = 1; i <= M; i += 2) go(first[i * 2], first[i * 2 + 1]);
  const mid = nav.left(); if (!(mid < full - M * .6)) fail(`čiara sa neskracuje: ${full.toFixed(0)} -> ${mid.toFixed(0)}`); if (nav.ver !== ver) fail('po ceste sa zbytočne prepočítava ' + (nav.ver - ver) + '×');
  for (let i = M; i >= M / 2; i -= 2) go(first[i * 2], first[i * 2 + 1]);
  const back = nav.left(); if (!(back > mid + M * .25)) fail(`čiara nedorastá: ${mid.toFixed(0)} -> ${back.toFixed(0)}`);
  // späť až za miesto, odkiaľ sa počítala
  for (let i = M / 2 | 0; i >= 1; i -= 2) go(first[i * 2], first[i * 2 + 1]);
  if (Math.abs(nav.left() - full) > 8) fail(`po návrate na začiatok: ${nav.left().toFixed(0)} namiesto ${full.toFixed(0)}`);
  // odbočenie: hrdina ide bokom, čiara sa prepočíta a začína pri ňom
  const away = () => { let d = 1e9; for (let k = 0; k < nav.n; k++) d = Math.min(d, hyp(nav.pts[k * 2] - g.p.x, nav.pts[k * 2 + 1] - g.p.z)); return d; };
  const S = new Hladanie(L); let tried = 0, far = 0; ver = nav.ver;
  for (const q of L.poi.filter(p => p.z === 0 && p.kind !== 'camp')) {
    if (far > 6 || tried++ > 14) break; const side = route(L, S, g.p.x, g.p.z, q.x, q.z2); if (!side) continue;
    for (let i = 1; i < Math.min(60, side.length / 2) && far <= 6; i += 2) { const before = nav.ver; go(side[i * 2], side[i * 2 + 1]); if (nav.ver === before) far = Math.max(far, away()); else if (i > 8) far = 7; }
  }
  tick(90); if (nav.ver === ver) fail('po odbočení sa neprepočítala'); if (away() > 5) fail('po odbočení je čiara ďaleko ' + away().toFixed(1));
  // zatvorenie brány: čiara ňou neprejde
  L.cellBlock('z0_regiongate', true); ver = nav.ver; tick(200); if (nav.ver === ver) fail('po zatvorení brány sa neprepočítala'); if (crosses(L, nav.pts.subarray(2 * nav.from()))) fail('čiara vedie cez zatvorenú bránu'); if (!nav.blocked) fail('zatvorená cesta nie je označená');
  console.log(`chôdza: ${frames} snímok, priemer ${(spent / frames).toFixed(3)} ms na snímku, najviac ${nav.maxMs.toFixed(1)} ms, prepočtov ${nav.ver}, skokov dĺžky ${jumps} (najviac ${maxJump.toFixed(0)} m), dĺžka ${full.toFixed(0)}/${mid.toFixed(0)}/${back.toFixed(0)} m`);
}
// staré zóny 5-14: cesta vedie k celej pečati a potom k bossovi
{
  let n = 0;
  for (let z = 5; z < 15; z++) for (const cls of ['war', 'mag']) {
    const h = newHero('T', cls); h.done = Array.from({ length: z }, (_, i) => i); const g = new Game(h); g.enterZone(z, 0);
    const nav = new Navigacia(), L = g.L, run = () => { for (let i = 0; i < 90; i++) nav.update(g, 1 / 30); };
    for (let step = 0; step < 4; step++) {
      run(); const G = nav.goal, name = `zóna ${z} krok ${step}`; if (!G || !nav.has) { fail(name + ': žiadna cesta'); break; }
      if (G.kind !== (step < 3 ? 'seal' : 'boss')) fail(name + ': cieľ je ' + G.kind);
      const P = nav.pts; if (step < 3) { const w = walk(L, g.p.x, g.p.z, P); if (w) fail(name + ': ' + w); if (hyp(P[P.length - 2] - G.x, P[P.length - 1] - G.z) > 9) fail(name + ': nedošla'); }
      n++; const u = g.uses.find(u => u.kind === 'seal' && !u.used && hyp(u.x - G.x, u.z - G.z) < 1); if (u) { u.used = true; h.seals[z][u.i] = 1; if (h.seals[z].every(Boolean)) g.bar(L, false); }
    }
  }
  console.log(`staré zóny: ${n} ciest`);
}
console.log(bad ? `CHYBY: ${bad}` : 'všetko v poriadku');
process.exit(bad ? 1 : 0);
