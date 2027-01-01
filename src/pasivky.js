// created by Samuel 31.12.2026
// ===== Podmienené pasívne vlastnosti zo slepých vetiev súhvezdí =====
import { hyp } from './util.js';
const LOW = .35, FULL = .9, WOUND = .4;
// koľko percent poškodenia pridajú podmienky splnené pri tomto zásahu
export function podm(g, m, spoj) {
  const b = g.st.b, p = g.p, f = m.hp / m.mhp; let v = 0;
  if (b.lowd && f < LOW) v += b.lowd; if (b.fulld && f >= FULL) v += b.fulld; if (b.eld && (m.el || m.named)) v += b.eld;
  if (b.ccd && (m.st.stun > 0 || m.st.frz > 0 || m.st.chill > 0)) v += b.ccd; if (b.wound && p.hp < g.st.mhp * WOUND) v += b.wound;
  if (!spoj && (b.near || b.far)) { const d = hyp(m.x - p.x, m.z - p.z) - (m.r || 0); if (d < 4) v += b.near; else if (d > 8) v += b.far; }
  if (b.packd) { if (!(g._pkT > g.time)) { g._pkT = g.time + .25; g._pk = g.near(p.x, p.z, 7).length; } if (g._pk >= 4) v += b.packd; }
  return v;
}
// odhad pre silu postavy: podmienka platí len časť boja
export const podmSila = (b) => b.lowd * .3 + b.fulld * .15 + b.eld * .2 + b.ccd * .35 + b.wound * .12 + Math.max(b.near, b.far) * .6 + b.packd * .5 + b.dotd * .2;
export const branim = (g, src) => { const b = g.st.b; let k = 1; if (b.lowdr && g.p.hp < g.st.mhp * WOUND) k *= 1 - Math.min(60, b.lowdr) / 100; if (b.bossdr && src && src.boss) k *= 1 - Math.min(50, b.bossdr) / 100; return k; };
// druhý dych: smrteľný úder raz za 60 s len odhodí okolie a vráti tretinu života
export function dych(g) {
  const p = g.p; if (!g.st.b.wind || g.windT > g.time) return false; g.windT = g.time + 60; p.hp = g.st.mhp * .33; p.dot = null; p.inv = 2;
  g.ev('dych', { x: p.x, z: p.z }); g.snd('boom'); g.msg('Druhý dych', '#8ff0b8'); for (const m of g.near(p.x, p.z, 6)) if (!m.boss) g.hitMob(m, .5, 'phys', { knock: 3, proc: 1, sk: null }); return true;
}
