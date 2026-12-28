// created by Samuel 26.12.2026
// Kontrola osád: na 30 semienkach musí byť z každej osady dosiahnuteľné každé miesto (obchod, kováč, rozprávač, truhla, brána, zadávatelia úloh, body chodcov).
import { genIsland } from '../src/ostrov.js';
import { CELL } from '../src/level.js';
const N = +process.argv[2] || 30; let zle = 0, bez = 0, spolu = 0;
for (let seed = 1; seed <= N; seed++) {
  let L; try { L = genIsland(seed); } catch (e) { bez++; console.log(seed, 'ostrov nevznikol:', e.message.slice(0, 80)); continue; }
  const W = L.w;
  for (const s of L.sites) {
    const k = (p) => Math.floor(p.z / CELL) * W + Math.floor(p.x / CELL);
    const sp = [...['shop', 'smith', 'story', 'stash', 'portal'].map(n => [n, s.spots[n]]), ...s.spots.people.map((p, i) => ['človek' + i, p])];
    const start = k(s.spots.portal); const seen = new Set([start]), q = [start];
    // zaplavenie po voľných políčkach v okolí osady
    for (let h = 0; h < q.length; h++) { const c = q[h]; for (const o of [1, -1, W, -W]) { const d = c + o; if (seen.has(d) || L.flag[d] !== 1) continue; const x = d % W, z = d / W | 0; if (Math.abs(x * CELL - s.x) > (s.cells + 8) * CELL || Math.abs(z * CELL - s.z2) > (s.cells + 8) * CELL) continue; seen.add(d); q.push(d); } }
    for (const [n, p] of [...sp, ...s.walk.map((p, i) => ['chodec' + i, p])]) { spolu++; if (!seen.has(k(p))) { zle++; console.log(seed, s.id, n, 'nedostupné'); } }
    if (!s.walk.length) { zle++; console.log(seed, s.id, 'žiadne body chodcov'); }
  }
}
console.log(`miest ${spolu}, nedostupných ${zle}, semienka bez ostrova ${bez}/${N}`); process.exit(zle ? 1 : 0);
