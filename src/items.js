// created by Samuel 24.12.2026
import { R, clamp } from './util.js';
import { PASS, UNIQ2, CHAOS } from './poklady.js';
import { BASES, AFFIX, UNIQUES, RELICS, RARE_A, RARE_B, OFFS, CLASSES } from './data.js';
let uid = Date.now() % 1e9;
export const GEAR = ['weapon', 'off', 'helm', 'chest', 'gloves', 'boots', 'amulet', 'ring'];
export const wDmg = (l) => 7.5 * Math.pow(1.105, l - 1);
export const armBase = (l) => 4 + l * 2.4;
const SLOTARM = { off: 1, helm: .8, chest: 1.5, gloves: .6, boots: .6 };
const Q = [1, 1.08, 1.2, 1.32, 1.42, 1.42], ALLU = [...UNIQUES, ...UNIQ2];
export const baseType = (slot, cls) => slot === 'weapon' ? CLASSES[cls].wpn : slot === 'off' ? OFFS[cls] : slot;
function finish(it) {
  if (it.slot === 'weapon') { const a = wDmg(it.lvl) * Q[it.rar]; it.dmin = Math.max(1, Math.round(a * .8)); it.dmax = Math.round(a * 1.2) + 1; }
  if (SLOTARM[it.slot]) it.arm = Math.round(armBase(it.lvl) * SLOTARM[it.slot] * Q[it.rar] * (it.cls === 'war' ? 1.15 : 1));
  it.id = ++uid; it.up = 0; return it;
}
const roll = (a, l, q = 1) => { const v = (a[2] + a[3] * l) * R.range(.65, 1) * q; return a[2] < 2 ? Math.round(v * 10) / 10 || .5 : Math.max(1, Math.round(v)); };
export function rollAffixes(it, n) {
  it.bag = {}; const pool = R.shuffle(AFFIX.filter(a => a[4].includes(it.slot) && !(a[3] > .5 && ['fire', 'cold', 'light', 'pois', 'phys'].includes(a[0]) && R.chance(.5)))); let first = null;
  for (const a of pool.slice(0, n)) { it.bag[a[0]] = roll(a, it.lvl); first = first || a; } return first;
}
export function makeItem(cls, lvl, act, rar, slot) {
  if (rar === 5) return makeChaos(cls, lvl, act, slot);
  if (rar === 3 && slot && !ALLU.some(u => u.act <= act && u.act >= act - 1 && u.slot === slot)) rar = 2;
  if (rar !== 3) slot = slot || R.pick(['weapon', 'weapon', 'off', 'helm', 'chest', 'gloves', 'boots', 'amulet', 'ring', 'ring']); lvl = Math.max(1, Math.round(lvl));
  if (rar === 3) { const c = ALLU.filter(u => u.act <= act && u.act >= act - 1 && (!slot || u.slot === slot)); const u = R.pick(c); return finish({ cls, slot: u.slot, ico: baseType(u.slot, cls), name: u.name, rar, lvl, act, bag: scale(u.bag, lvl, u.act * 10 + 5), proc: u.proc, lore: u.lore }); }
  const bt = baseType(slot, cls), tier = clamp(act * 2 + (lvl >= [6, 17, 27][act] ? 1 : 0), 0, 5);
  const it = { cls, slot, ico: bt, name: BASES[bt][tier], rar, lvl, act, tier, bag: {} };
  if (rar === 1) { const f = rollAffixes(it, R.int(1, 2)); if (f) it.name += ' ' + f[1]; if (R.chance(.1)) addPass(it); }
  if (rar === 2) { rollAffixes(it, R.int(3, 5)); it.base = it.name; it.name = R.pick(RARE_A) + ' ' + R.pick(RARE_B[act]); if (R.chance(.45)) addPass(it); }
  return finish(it);
}
// pasívna vlastnosť z ponuky pre daný slot; sila rastie s úrovňou postavy cez poškodenie zbrane
export function addPass(it) { const c = PASS.filter(p => p[0].includes(it.slot)); if (c.length) it.proc = { ...R.pick(c)[1] }; return it; }
export function makeChaos(cls, lvl, act, slot) { const l = CHAOS.filter(u => !slot || u.slot === slot), u = R.pick(l.length ? l : CHAOS); lvl = Math.max(1, Math.round(lvl)); return finish({ cls, slot: u.slot, ico: baseType(u.slot, cls), name: u.name, rar: 5, lvl, act, tier: act * 2 + 1, bag: scale(u.bag, lvl, 14), proc: u.proc, lore: u.lore }); }
const FLAT = ['hp', 'arm', 'add', 'hok', 'hpr'];
const scale = (b, l, ref) => { const o = {}; for (const k in b) o[k] = FLAT.includes(k) ? Math.round(b[k] * Math.max(1, l / ref)) : b[k]; return o; };
export function makeRelic(cls, god, lvl, act) { const g = RELICS[god]; return finish({ cls, slot: g.slot, ico: baseType(g.slot, cls), name: g.name, rar: 4, lvl: lvl + 1, act, tier: act * 2 + 1, bag: scale(g.bag, lvl, Math.max(4, lvl)), proc: g.proc, lore: 'Božská relikvia', god }); }
export const upMul = (it) => 1 + .06 * (it.up || 0);
export const value = (it) => Math.round((6 + it.lvl * 3.2) * [1, 2, 4.5, 12, 16, 18][it.rar] * (1 + it.up * .3));
export const upCost = (it) => ({ gold: Math.round((20 + it.lvl * 9) * (1 + it.up * .7) * [1, 1.2, 1.5, 2, 2.2, 2.2][it.rar]), ess: 1 + Math.floor((it.up + 1) * (.7 + Math.min(4, it.rar) * .3)) });
export const reCost = (it) => ({ gold: Math.round(40 + it.lvl * 16), ess: 3 + it.rar * 2 });
export const salv = (it) => [1, 2, 5, 12, 15, 18][it.rar];
// lvl > 0 dovolí aj Chaos (od úrovne 8)
export function rollRar(mf, boost = 0, lvl = 0) { const m = 1 + mf / 100, r = R(); if (lvl >= 8 && R() < .0025 * m * (1 + boost * 4)) return 5; if (r < .008 * m * (1 + boost * 3)) return 3; if (r < .1 * m * (1 + boost)) return 2; if (r < .5 + boost * .3) return 1; return 0; }
