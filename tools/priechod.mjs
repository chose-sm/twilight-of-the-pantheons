// created by Samuel 01.01.2027
// node tools/priechod.mjs [od] [do]: vo svetoch s danými semenami sa po otvorení brán dá dôjsť pešo všade (brány svetov stoja ako pevné stavby)
import { Game, newHero } from '../src/sim.js';
const od = +(process.argv[2] || 1), po = +(process.argv[3] || 30); let n = 0, zle = 0;
for (let s = od; s < po; s++) for (const act of [0, 1, 2]) {
  const h = newHero('T', 'war'); h.seed = s; h.done = [...Array(15).keys()]; const g = new Game(h); g.enterIsland({ z: act * 5, wp: 0 }); const L = g.L; for (const id in L.blocks) L.cellBlock(id, false); g.bariery(); n++;
  const D = new Int16Array(L.flag.length); L.flood(g.p.x, g.p.z, 32000, D); const Z = [];
  for (const u of g.uses) { const k = L.near(u.x, u.z, 4); if (k < 0 || D[k] < 0) { let ok = false; for (let j = -2; j <= 2 && !ok; j++) for (let i = -2; i <= 2 && !ok; i++) { const q = L.i(u.x + i * 2, u.z + j * 2); if (q >= 0 && D[q] >= 0) ok = true; } if (!ok) Z.push(u.kind + (u.reg ?? '')); } }
  for (const r of L.regs) if (D[L.near(r.boss.x, r.boss.z, 4)] < 0) Z.push('boh' + r.z);
  if (Z.length) { zle++; console.log('CHYBA svet', s, 'krajina', act, Z.length + '×', Z.slice(0, 6).join(' ')); }
}
console.log('krajín', n, zle ? 'ZLE ' + zle : 'VŠETKO OK'); process.exit(zle ? 1 : 0);
