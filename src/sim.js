// created by Samuel 24.12.2026
// ===== Herná logika (bez grafiky, beží aj v Node) =====
import { R, TAU, clamp, lerp, hyp, d2, angTo, angDiff } from './util.js';
import { CLASSES, MOBS, BOSSES, ZONES, ACTS, NODES, ELITE, NAMED, STATS } from './data.js';
import { genZone, genTown, CELL } from './level.js';
import * as I from './items.js';
import { bossBrain, bossEnv } from './boss.js'; import { effect } from './efekty.js';
export const HP = (l) => 29.5 * (1 + .36 * (l - 1)) * Math.pow(1.19, l - 1);
export const DM = (l) => 9.5 * Math.pow(1.132, l - 1);
export const XP = (l) => 10 * Math.pow(1.15, l - 1);
export const need = (l) => Math.round(XP(l) * Math.min(125, 16 + l * 14));
export const MAXL = 50, MAXR = 20;
let ID = 1;
// hustota príšer: s každou zónou o niečo viac, vo Večnom cykle ešte viac
export const DENS = (w) => Math.min(1.8, 1 + (w.z || 0) * .05 + Math.max(0, (w.lvl || 0) - 32) * .01);
export function newHero(name, cls) {
  const h = { v: 1, name, cls, lvl: 1, xp: 0, gold: 40, ess: 0, sp: 0, pp: 0, ranks: [1, 1, 0, 0, 0, 0, 0], nodes: [0], inv: [], eq: {}, stash: [], boons: [], wps: {}, seals: {}, relics: {}, done: [], ng: 0, time: 0, kills: 0, deaths: 0, seed: R.int(1, 1e8), act: 0, seen: {}, bossT: {} };
  h.eq.weapon = I.makeItem(cls, 1, 0, 0, 'weapon'); h.eq.chest = I.makeItem(cls, 1, 0, 0, 'chest'); return h;
}
export class Game {
  constructor(hero) {
    this.hero = hero; this.evs = []; this.time = 0; this.zc = {}; this.buffs = []; this.cnt = {}; this.inp = { dir: null, aim: { x: 0, z: 0 }, use: [], roll: false };
    this.p = { id: 0, x: 0, z: 0, y: 0, rot: 0, r: .5, hp: 1, mp: 1, cds: [0, 0, 0, 0, 0, 0, 0], fl: 3, fm: 3, flc: 0, fmc: 0, anim: { s: 'idle', t: 0, T: 1 }, statuses: {} };
    this.recalc(); this.p.hp = this.st.mhp; this.p.mp = this.st.mmp;
  }
  ev(t, d = {}) { d.t = t; if (this.evs.length < 900) this.evs.push(d); }
  snd(n) { this.ev('snd', { n }); }
  msg(txt, col) { this.ev('msg', { txt, col }); }
  // ---------- štatistiky ----------
  recalc() {
    const h = this.hero, b = {}; for (const k in STATS) b[k] = 0; const add = (o, m = 1) => { for (const k in o) b[k] = (b[k] || 0) + o[k] * m; };
    let wmin = 2, wmax = 4, arm = 0; this.procs = [];
    for (const s in h.eq) { const it = h.eq[s]; if (!it) continue; const u = I.upMul(it); add(it.bag, u); if (it.dmin) { wmin = it.dmin * u; wmax = it.dmax * u; } if (it.arm) arm += it.arm * u; if (it.proc) this.procs.push(it.proc); }
    for (const n of h.nodes) add(NODES[n].bag);
    for (const [g, i] of h.boons) add(BOSSES[g].boons[i][1]);
    for (const f of this.buffs) if (f.bag) add(f.bag);
    const C = CLASSES[h.cls], l = h.lvl;
    const s = { b, wmin: wmin + b.add, wmax: wmax + b.add };
    s.mhp = Math.round((85 + 15 * (l - 1) + b.hp) * C.hp * (1 + b.hpp / 100)); s.mmp = Math.round((60 + 4 * l + b.mp) * C.mp * (1 + b.mpp / 100));
    s.hpr = (1 + l * .25 + b.hpr) * 1; s.mpr = (3 + l * .12) * C.mp + b.mpr; s.arm = (arm + b.arm) * C.arm * (1 + b.armp / 100);
    s.mit = clamp(s.arm / (s.arm + 80 + 36 * l), 0, .65); s.crit = 5 + b.crit; s.critd = 1.5 + b.critd / 100; s.as = 1 + b.as / 100; s.ms = 7.4 * (1 + Math.min(60, b.ms) / 100);
    s.res = {}; for (const k of ['fire', 'cold', 'light', 'pois']) s.res[k] = clamp(b.res + b['r' + k], -50, 75);
    s.dr = clamp(b.dr, -50, 60) / 100; s.evade = Math.min(45, b.evade); s.cdr = 1 - Math.min(60, b.cdr) / 100; s.aoe = 1 + b.aoe / 100; s.titan = this.buffs.some(f => f.titan);
    this.st = s; const P = this.p; P.hp = Math.min(P.hp, s.mhp); P.mp = Math.min(P.mp, s.mmp);
  }
  rank(i) { const r = this.hero.ranks[i]; return r ? r + this.st.b.sk : 0; }
  skill(i) {
    const base = CLASSES[this.hero.cls].skills[i], r = this.rank(i), s = { ...base, rank: r, multP: 0 };
    for (const [q, , m] of base.up) if (r >= q) for (const k in m) s[k] = typeof m[k] === 'number' ? (s[k] || 0) + m[k] : m[k]; if (s.bag2) { s.bag = { ...s.bag }; for (const k in s.bag2) s.bag[k] = (s.bag[k] || 0) + s.bag2[k]; }
    s.dm = s.mult * (1 + .11 * (Math.max(1, r) - 1)) * (1 + s.multP); if (s.k === 'proj') s.n += Math.round(this.st.b.proj); if (s.r) s.r *= this.st.aoe; if (s.explode) s.explode *= this.st.aoe; s.cd *= this.st.cdr; return s;
  }
  hitDmg(type, mult) { const s = this.st, w = (s.wmin + s.wmax) / 2; return w * mult * (1 + (s.b.dmg + (s.b[type] || 0)) / 100); }
  parts(eq) { this._part = 0; const pow = this.power(eq); return { ...this._part, pow }; }
  cmp(it, slot) { const a = this.parts(), b = this.parts({ ...this.hero.eq, [slot]: it }), q = (k) => Math.round((b[k] / a[k] - 1) * 1000) / 10; return { off: q('off'), def: q('def'), pow: q('pow') }; }
  power(eq) { // orientačná sila postavy (na porovnávanie predmetov)
    const h = this.hero, old = h.eq; if (eq) { h.eq = eq; this.recalc(); } const s = this.st, C = CLASSES[h.cls], ty = {}; for (const k of C.skills) ty[k.type] = (ty[k.type] || 0) + 1; let e = 0, n = 0; for (const k in ty) { e += s.b[k] * ty[k]; n += ty[k]; }
    const dps = (s.wmin + s.wmax) / 2 * (1 + (s.b.dmg + e / n) / 100) * (1 + s.crit / 100 * (s.critd - 1)) * s.as * (1 + s.b.cdr / 250 + s.b.aoe / 400 + s.b.sk * .06 + s.b.ls * .02) * (1 + this.procs.reduce((a, q) => a + (q.icd ? .13 : .06), 0));
    const r = (s.res.fire + s.res.cold + s.res.light + s.res.pois) / 400, ehp = s.mhp / (1 - s.mit) / (1 - s.dr) / (1 - r * .5) * (1 + s.evade / 100) * (1 + s.hpr / s.mhp * 6) * (1 + s.b.ms / 200);
    this._part = { off: dps, def: ehp }; const v = dps * Math.pow(ehp, .65) * .4 * (1 + s.b.mf / 1500); if (eq) { h.eq = old; this.recalc(); } return Math.round(v);
  }
  // ---------- výbava ----------
  slotFor(it) { return it.slot === 'ring' ? (!this.hero.eq.ring1 ? 'ring1' : !this.hero.eq.ring2 ? 'ring2' : this.cmpRing(it)) : it.slot; }
  cmpRing(it) { const e = this.hero.eq; return this.power({ ...e, ring1: it }) >= this.power({ ...e, ring2: it }) ? 'ring1' : 'ring2'; }
  gain(it) { const s = this.slotFor(it), a = this.power(), b = this.power({ ...this.hero.eq, [s]: it }); return Math.round((b / a - 1) * 1000) / 10; }
  equip(it, slot) { const h = this.hero; slot = slot || this.slotFor(it); const k = h.inv.indexOf(it); if (k < 0) return; const o = h.eq[slot]; h.inv.splice(k, 1); if (o) h.inv.splice(k, 0, o); h.eq[slot] = it; this.recalc(); this.snd('equip'); this.ev('gear'); }
  unequip(slot) { const h = this.hero; if (!h.eq[slot] || h.inv.length >= 48) return; h.inv.push(h.eq[slot]); h.eq[slot] = null; this.recalc(); this.snd('equip'); this.ev('gear'); }
  sell(it) { const h = this.hero, k = h.inv.indexOf(it); if (k < 0) return; h.inv.splice(k, 1); h.gold += Math.round(I.value(it) * .5); this.snd('gold'); }
  salvage(it) { const h = this.hero, k = h.inv.indexOf(it); if (k < 0) return; h.inv.splice(k, 1); h.ess += I.salv(it); this.snd('smith'); }
  upgrade(it) { const c = I.upCost(it), h = this.hero; if (it.up >= 10 || h.gold < c.gold || h.ess < c.ess) { this.snd('err'); return false; } h.gold -= c.gold; h.ess -= c.ess; it.up++; this.recalc(); this.snd('smith'); return true; }
  reforge(it) { const c = I.reCost(it), h = this.hero; if (it.rar < 1 || it.rar > 2 || h.gold < c.gold || h.ess < c.ess) { this.snd('err'); return false; } h.gold -= c.gold; h.ess -= c.ess; I.rollAffixes(it, it.rar === 1 ? 2 : R.int(4, 5)); if (it.proc || (it.rar === 2 && R.chance(.4))) I.addPass(it); this.recalc(); this.snd('smith'); return true; }
  restock() { const h = this.hero, a = h.act, l = Math.max(1, h.lvl); h.shop = []; for (let i = 0; i < 12; i++) { const it = I.makeItem(h.cls, l + R.int(-1, 1), a, l >= 10 && R.chance(.012) ? 5 : R.chance(.25) ? 2 : R.chance(.6) ? 1 : 0); it.price = Math.round(I.value(it) * 3); h.shop.push(it); } }
  buy(it) { const h = this.hero; if (h.gold < it.price || h.inv.length >= 48) { this.snd('err'); return false; } h.gold -= it.price; h.shop.splice(h.shop.indexOf(it), 1); delete it.price; h.inv.push(it); this.snd('gold'); return true; }
  gamble(slot) { const h = this.hero, c = this.gambleCost(); if (h.gold < c || h.inv.length >= 48) { this.snd('err'); return null; } h.gold -= c; const it = I.makeItem(h.cls, h.lvl + 1, h.act, h.lvl >= 10 && R.chance(.02) ? 5 : R.chance(.06) ? 3 : R.chance(.35) ? 2 : 1, slot); h.inv.push(it); this.snd('gold'); return it; }
  gambleCost() { return Math.round(60 + this.hero.lvl * 28); }
  canNode(i) { const h = this.hero; return h.pp > 0 && !h.nodes.includes(i) && NODES[i].adj.some(a => h.nodes.includes(a)); }
  takeNode(i) { if (!this.canNode(i)) return false; this.hero.pp--; this.hero.nodes.push(i); this.recalc(); this.snd('node'); return true; }
  canRank(i) { const h = this.hero, s = CLASSES[h.cls].skills[i]; return h.sp > 0 && h.ranks[i] < MAXR && h.lvl >= s.lvl; }
  rankUp(i) { if (!this.canRank(i)) return false; this.hero.sp--; this.hero.ranks[i]++; this.snd('node'); return true; }
  respec() { const h = this.hero, c = this.respecCost(); if (h.gold < c) { this.snd('err'); return false; } h.gold -= c; h.pp += h.nodes.length - 1; h.nodes = [0]; h.ranks.forEach((r, i) => { const b = i < 2 ? 1 : 0; h.sp += r - b; h.ranks[i] = b; }); this.recalc(); this.snd('node'); return true; }
  respecCost() { return this.hero.lvl * 40; }
  addXp(n) { const h = this.hero; if (h.lvl >= MAXL) return; h.xp += Math.round(n * (1 + this.st.b.xp / 100)); while (h.xp >= need(h.lvl) && h.lvl < MAXL) { h.xp -= need(h.lvl); h.lvl++; h.sp++; h.pp++; this.recalc(); this.p.hp = this.st.mhp; this.p.mp = this.st.mmp; this.ev('lvl', { x: this.p.x, z: this.p.z, l: h.lvl }); this.snd('lvl'); } }
  // ---------- svety ----------
  zlvl(z) { return ZONES[z].lvl + this.hero.ng * 32; }
  setWorld(w) { for (const l of this.later || []) if (l.keep) l.f(); this.w = w; this.L = w.L; this.mobs = w.mobs; this.uses = w.uses; this.drops = w.drops; this.projs = []; this.areas = []; this.allies = []; this.corpses = []; this.later = []; this.boss = null; this.goal = null; this.path = null; this.cast = null; this.rollS = null; this.spin = null; this.vol = null; this.pull = null; this.flowT = 0; this.ev('world'); }
  place(x, z) { const p = this.p; p.x = x; p.z = z; p.y = this.L.hAt(x, z); this.inp.aim = { x, z: z + 1 }; }
  enterTown(act, fromPortal) {
    const h = this.hero; h.act = act; const k = 't' + act; let w = this.zc[k];
    if (!w) {
      const L = genTown(77 + act * 31, ACTS[act].th); w = this.zc[k] = { L, town: true, act, mobs: [], uses: [], drops: [], name: ACTS[act].town }; const sp = L.spots;
      w.uses.push(this.mkUse('wp', sp.portal.x, sp.portal.z, 'Brána svetov', { r: 3, wp: -1 }));
      const A = ACTS[act], pos = { story: sp.story, shop: sp.shop, smith: sp.smith }; for (const [n, role, model] of A.npcs) w.uses.push(this.mkUse('npc', pos[role].x, pos[role].z - 1, n, { role, model, r: 3 }));
      w.uses.push(this.mkUse('stash', L.start.x + 5, L.start.z - 5, 'Truhlica', { r: 2.6 }));
      for (const u of w.uses) { const c = L.near(u.x, u.z); if (u.kind !== 'wp') { u.x = L.cx(c); u.z = L.cz(c); L.flag[c] = 2; } }
    }
    this.setWorld(w); w.uses = this.uses = w.uses.filter(u => u.kind !== 'portal'); if (this.ret) this.uses.push(this.mkUse('portal', L0(w).x - 4, L0(w).z + 5, ['Portál: {0}', ZONES[this.ret.z].name], { r: 2.4 }));
    this.place(w.L.start.x, w.L.start.z + (fromPortal ? 6 : 3)); this.p.hp = this.st.mhp; this.p.mp = this.st.mmp; this.p.fl = this.p.fm = 3; if (!h.shop || h.shopL !== h.lvl) { this.restock(); h.shopL = h.lvl; } this.ev('zone', { name: w.name, sub: ACTS[act].name }); this.ev('save');
  }
  mkUse(kind, x, z, label, o = {}) { return { id: ++ID, kind, x, z, y: 0, label, r: 2.4, used: false, ...o }; }
  enterZone(z, wp = 0, pos) {
    const h = this.hero, Z = ZONES[z]; h.act = Z.act; let w = this.zc[z]; if (!w) w = this.zc[z] = this.buildZone(z); this.setWorld(w);
    const wps = h.wps[z] || (h.wps[z] = [0]); if (!wps.includes(wp)) wp = 0; const u = this.uses.find(q => q.kind === 'wp' && q.wp === wp); this.lastWp = wp; if (pos) this.place(pos.x, pos.z); else this.place(u.x, u.z + 3 > 0 ? u.z + 2.5 : u.z);
    for (const m of this.mobs) if (m.boss) { this.resetBoss(m); } this.ev('zone', { name: Z.name, sub: ['{0} · úroveň {1}', ACTS[Z.act].name, this.zlvl(z)], z }); this.ev('save');
  }
  toTown() { if (this.w.town || this.boss) return; this.ret = { z: this.w.z, x: this.p.x, z2: this.p.z }; this.snd('portal'); this.enterTown(ZONES[this.w.z].act, true); }
  buildZone(z) {
    const h = this.hero, Z = ZONES[z], L = genZone(h.seed % 100000 + z * 137 + h.ng * 7, Z.th), lvl = this.zlvl(z), w = { L, z, act: Z.act, mobs: [], uses: [], drops: [], name: Z.name, lvl, trig: [] };
    const seals = h.seals[z] || (h.seals[z] = [0, 0, 0]); let sn = 0; const G = this, bossDead = h.done.includes(z);
    const pack = (r, o = {}) => this.mkPack(w, r, o); this.L = L;
    for (const r of L.rooms) {
      const n = clamp(Math.round((r.hw * r.hh) / 20), 2, 4);
      if (r.role === 'start' || r.role === 'wp' || r.role === 'gate') { const wp = r.role === 'start' ? 0 : r.role === 'wp' ? 1 : 2; w.uses.push(this.mkUse('wp', r.x, r.z, ['Brána: {0}', ['začiatok', 'stred zóny', 'pred svätyňou'][wp]], { wp, r: 3 })); if (wp) for (let k = 0; k < (wp === 1 ? 2 : 1); k++) pack(r); }
      if (r.role === 'normal' || r.role === 'traps') { for (let k = 0; k < n; k++) pack(r); if (R.chance(.35)) w.uses.push(this.mkUse('chest', ...at(L, r), 'Truhlica', {})); if (r.role === 'traps') w.trig.push({ k: 'traps', r, t: 0 }); }
      if (r.role === 'ambush') { w.trig.push({ k: 'ambush', r }); pack(r); }
      if (r.role === 'seal') { const i = sn++; pack(r); pack(r); const g = seals[i] ? null : this.mkNamed(w, r); w.uses.push(this.mkUse('seal', r.x, r.z, 'Pečať času', { i, used: !!seals[i], guard: g, r: 3 })); }
      if (r.role === 'relic') { pack(r, { elite: 2 }); pack(r); w.uses.push(this.mkUse('relic', r.x, r.z, 'Relikvia zabudnutých', { used: !!h.relics[z + '_' + h.ng], r: 2.8 })); }
      if (r.role === 'treasure') { pack(r, { elite: 1 }); pack(r); w.uses.push(this.mkUse('chest', r.x, r.z, 'Zlatá truhlica', { gold: 1 })); }
      if (r.role === 'cursed') { w.uses.push(this.mkUse('chest', r.x, r.z, 'Prekliata truhlica', { cursed: 1, r: 2.8, room: r.id })); pack(r); }
      if (r.role === 'shrine') { pack(r); pack(r); w.uses.push(this.mkUse('shrine', r.x, r.z, 'Oltár', { r: 2.6, b: R.int(0, 3) })); }
      if (r.role !== 'start' && r.role !== 'boss') for (let k = R.int(0, 3); k > 0; k--) { const [x, zz] = at(L, r); const m = this.mkMob('urn', x, zz, 1); w.mobs.push(m); }
    }
    // brána k bossovi
    const c = L.gate, bossAtEnd = c.b === L.boss.id, mid = bossAtEnd ? c.e - 0 : c.s + 0, cells = []; for (let o = -c.hw; o <= c.hw; o++) cells.push(c.hor ? (c.c + o) * L.w + mid : mid * L.w + c.c + o);
    L.barrier = { cells, x: L.cx(cells[c.hw]), z: L.cz(cells[c.hw]), y: L.ht[cells[c.hw]], hor: c.hor, w: (c.hw * 2 + 1) * CELL, closed: false }; this.bar(L, seals.some(s => !s) && !bossDead);
    if (!bossDead) { const b = this.mkBoss(Z.boss, L.boss.x, L.boss.z, lvl + 1); w.mobs.push(b); } else w.uses.push(this.mkUse('exit', L.boss.x, L.boss.z, 'Portál ďalej', { r: 3 }));
    return w;
  }
  bar(L, closed) { const b = L.barrier; b.closed = closed; for (const c of b.cells) L.flag[c] = closed ? 2 : 1; }
  mkMob(id, x, z, lvl, o = {}) {
    const d = MOBS[id], m = { id: ++ID, d, def: id, name: d.name, x, z, y: this.L.hAt(x, z), rot: R() * TAU, lvl, mhp: HP(lvl) * d.hp, dmg: DM(lvl) * d.dmg, spd: d.spd * R.range(.92, 1.08), r: .5 * (d.model.s || 1), sc: d.model.s || 1, cd: R.range(.2, 1.2), anim: { s: 'idle', t: R() * 5, T: 1 }, st: {}, el: 0, mods: [], hx: x, hz: z, ...o };
    m.hp = m.mhp; if (this.L.snap(m)) { m.hx = m.x; m.hz = m.z; } return m;
  }
  elite(m, tier) { m.el = tier; const k = R.shuffle(Object.keys(ELITE)).slice(0, tier + (this.w && this.w.act > 1 ? 1 : 0)); m.mods = k; m.mhp *= tier === 2 ? 7 : 4; m.dmg *= tier === 2 ? 1.5 : 1.3; m.sc *= tier === 2 ? 1.35 : 1.22; m.r *= 1.2; if (k.includes('fast')) m.spd *= 1.35; if (k.includes('tank')) m.mhp *= 1.5; if (k.includes('might')) { m.dmg *= 1.35; m.sc *= 1.1; } m.hp = m.mhp; m.modT = 2; m.name = k.map(q => ELITE[q]).join(' ') + ' ' + m.d.name.toLowerCase(); return m; }
  mkPack(w, r, o = {}) {
    const Z = ZONES[w.z], early = w.z === 0 ? .75 : 1, id = o.id || R.pick(Z.mobs), d = MOBS[id], P = o.at || this.L.rndIn(r, R, 2), out = []; const swarm = d.ai === 'swarm' || d.ai === 'explode', big = d.hp >= 2.6;
    let list = []; const n = Math.max(1, Math.round((swarm ? R.int(6, 9) : big ? R.int(1, 2) : R.int(4, 6)) * early * DENS(w))); for (let k = 0; k < n; k++) list.push(id); if (big || R.chance(.5)) { const s = R.pick(Z.mobs); const sd = MOBS[s]; for (let k = sd.hp > 2.5 ? 1 : Math.round(R.int(2, 3) * DENS(w)); k > 0; k--) list.push(s); } list.length = Math.min(list.length, 15);
    list.forEach((q, k) => { let x = P.x, zz = P.z; for (let t = 0; t < 12; t++) { const a = R() * TAU, l = R() * 4.5; const nx = P.x + Math.sin(a) * l, nz = P.z + Math.cos(a) * l; if (this.L.free(nx, nz, .6, this.L.hAt(P.x, P.z))) { x = nx; zz = nz; break; } } const m = this.mkMob(q, x, zz, w.lvl); m.mhp *= Math.pow(DENS(w), -.45); m.hp = m.mhp; if (k === 0 && (o.elite || R.chance(.14))) this.elite(m, o.elite || 1); if (o.awake) { m.awake = true; m.born = .7; } w.mobs.push(m); out.push(m); });
    return out;
  }
  mkNamed(w, r) { const id = R.pick(ZONES[w.z].mobs.filter(q => !['swarm', 'explode'].includes(MOBS[q].ai))), P = this.L.rndIn(r, R, 3), m = this.mkMob(id, P.x, P.z, w.lvl); this.elite(m, 2); m.mhp *= 1.7; m.hp = m.mhp; m.nm = R.pick(NAMED[w.act]); m.name = m.nm + ', strážca pečate'; m.named = true; w.mobs.push(m); return m; }
  mkBoss(id, x, z, lvl) { const B = BOSSES[id]; return { id: ++ID, boss: id, B, d: { model: B.model, ai: 'boss', type: B.type, name: B.name }, name: B.name, x, z, y: this.L.hAt(x, z), hx: x, hz: z, rot: 0, lvl, mhp: HP(lvl) * 115 * B.hp * (lvl < 3 ? .55 : lvl < 8 ? .8 : 1), dmg: DM(lvl) * 1.38 * (B.dm || 1), spd: 5.4, r: .62 * B.model.s, sc: B.model.s, cd: 1, anim: { s: 'idle', t: 0, T: 1 }, st: {}, el: 0, mods: [], ph: 0, hp: 0 }; }
  resetBoss(m) { m.hp = m.mhp; m.x = m.hx; m.z = m.hz; m.y = this.L.hAt(m.x, m.z); m.ph = 0; m.co = m.co2 = null; m.sc = m.B.model.s; m.awake = false; m.inv = false; m.st = {}; m.act = null; m.dash = null; m.jump = null; m.hide = false; m.anim = { s: 'idle', t: 0, T: 1 }; this.boss = null; if (this.hero.seals[this.w.z].every(s => s)) this.bar(this.L, false); }
  addMob(m) { this.mobs.push(m); return m; }
  // ---------- hlavný krok ----------
  update(dt) {
    dt = Math.min(dt, .05); this.time += dt; this.hero.time += dt; const p = this.p;
    for (let i = this.later.length - 1; i >= 0; i--) { const l = this.later[i]; l.t -= dt; if (l.t <= 0) { this.later.splice(i, 1); l.f(); } }
    if (!p.dead) this.updPlayer(dt); else p.anim.t += dt;
    this.flowT -= dt; if (this.flowT <= 0 && !this.w.town) { this.flowT = .25; this.L.flood(p.x, p.z, 22); this.see(); }
    if (!this.w.town && !this.p.dead) for (const u of this.uses) if (u.kind === 'wp' && u.wp !== this.lastWp && d2(u, this.p) < 7) { this.lastWp = u.wp; const a = this.hero.wps[this.w.z]; if (!a.includes(u.wp)) { a.push(u.wp); this.msg('Brána prebudená', '#8fdcff'); this.snd('portal'); this.ev('save'); } }
    if (!this.w.town) { this.updMobs(dt); this.updAllies(dt); this.updProjs(dt); this.updAreas(dt); this.updTrig(dt); }
    this.updDrops(dt); for (let i = this.corpses.length - 1; i >= 0; i--) if ((this.corpses[i].t -= dt) <= 0) this.corpses.splice(i, 1);
  }
  see() { const L = this.L, p = this.p, a = Math.floor(p.x / CELL), b = Math.floor(p.z / CELL); for (let j = b - 11; j <= b + 11; j++) for (let i = a - 11; i <= a + 11; i++) if (i >= 0 && j >= 0 && i < L.w && j < L.h && (i - a) ** 2 + (j - b) ** 2 < 121) L.seen[j * L.w + i] = 1; }
  buff(b) { this.buffs = this.buffs.filter(q => q.id !== b.id); this.buffs.push(b); this.recalc(); }
  updPlayer(dt) {
    const p = this.p, s = this.st, inp = this.inp; p.anim.t += dt; let ch = false;
    for (const f of this.buffs) { f.t -= dt; if (f.pulse && !this.w.town && (f.pt = (f.pt == null ? .6 : f.pt) - dt) <= 0) { f.pt = f.pulse.T; for (const q of f.pulse.l) effect(this, q, p.x, p.z, { m: f.dm }); } if (f.t <= 0) ch = true; } if (ch) { this.buffs = this.buffs.filter(f => f.t > 0); this.recalc(); }
    for (let i = 0; i < 7; i++) if (p.cds[i] > 0) p.cds[i] -= dt; p.rollCd = Math.max(0, (p.rollCd || 0) - dt);
    p.hp = Math.min(s.mhp, p.hp + s.hpr * dt); p.mp = Math.min(s.mmp, p.mp + s.mpr * dt); if (p.heal > 0) { const q = Math.min(p.heal, p.healR * dt); p.heal -= q; p.hp = Math.min(s.mhp, p.hp + q); }
    p.inv = Math.max(0, (p.inv || 0) - dt); p.slow = Math.max(0, (p.slow || 0) - dt);
    if (p.dot && p.dot.t > 0) { p.dot.t -= dt; p.dot.k = (p.dot.k || 0) + dt; if (p.dot.k > .5) { p.dot.k = 0; this.hurt(p.dot.d * .5, p.dot.type, true); if (p.dead) return; } }
    if (this.rollS) { const r = this.rollS; r.t -= dt; this.L.move(p, r.dx * r.sp * dt, r.dz * r.sp * dt); if (r.hit) for (const m of this.near(p.x, p.z, r.r)) if (!r.set.has(m)) { r.set.add(m); this.hitMob(m, r.sk.dm, r.sk.type, { stun: r.sk.stun }); } if (r.t <= 0) { this.rollS = null; if (r.end) r.end(); } return; }
    if (p.stun > 0) { p.stun -= dt; return; }
    if (inp.roll) { inp.roll = false; if (p.rollCd <= 0) { let dx, dz; if (inp.dir) { dx = inp.dir.x; dz = inp.dir.z; } else { const a = angTo(p, inp.aim); dx = Math.sin(a); dz = Math.cos(a); } p.rot = Math.atan2(dx, dz); this.rollS = { t: .34, dx, dz, sp: 17 }; p.inv = .4; p.rollCd = 1.1 / (1 + s.b.rollcd / 100); this.cast = null; p.anim = { s: 'roll', t: 0, T: .34 }; this.snd('roll'); this.proc('roll', p); return; } }
    // vírenie / búrka
    if (this.spin) { const q = this.spin; q.t -= dt; q.k -= dt; p.rot += dt * 22; if (q.k <= 0) { q.k = q.sk.tick / s.as; for (const m of this.near(p.x, p.z, q.sk.r)) { this.hitMob(m, q.sk.dm, q.sk.type, { quiet: 1 }); if (q.sk.vac && !m.boss && m.sc < 1.6) { const D = d2(m, p); if (D > 1.8) { const b = angTo(m, p); m.kx = Math.sin(b) * 5; m.kz = Math.cos(b) * 5; } } if (q.sk.leech) p.hp = Math.min(s.mhp, p.hp + s.mhp * q.sk.leech * .2); } if (q.sk.vac) for (const m of this.near(p.x, p.z, q.sk.r * 1.8)) if (!m.boss && m.sc < 1.6 && d2(m, p) > q.sk.r) { const b = angTo(m, p); m.kx = Math.sin(b) * 8; m.kz = Math.cos(b) * 8; } if (q.sk.blades) { q.ba = (q.ba || 0) + .55; for (let k = 0; k < 3; k++) this.addProj({ x: p.x, z: p.z, a: q.ba + k * TAU / 3, sp: 18, r: .6, life: .75, pierce: 5, dm: q.sk.dm * .7, type: q.sk.type, team: 0, model: 'wave', proc: 1 }); } this.snd('swing'); } if (q.t <= 0) { this.spin = null; p.anim = { s: 'idle', t: 0, T: 1 }; } }
    if (this.vol) { const q = this.vol; q.t -= dt; q.k -= dt; if (q.k <= 0) { q.k = q.sk.tick; const c = this.near(p.x, p.z, q.sk.r * 1.1); const m = c.length && R.chance(.85) ? R.pick(c) : null, a = R() * TAU, l = R() * q.sk.r, x = m ? m.x : p.x + Math.sin(a) * l, z = m ? m.z : p.z + Math.cos(a) * l; this.ev('strike', { x, z, type: q.sk.type }); for (const e of this.near(x, z, 2)) this.hitMob(e, q.sk.dm, q.sk.type, { quiet: 1 }); } if (q.sk.volp && (q.pt = (q.pt == null ? .3 : q.pt) - dt) <= 0) { q.pt = 2; for (const f of q.sk.volp) effect(this, { ...f, type: f.type || q.sk.type }, p.x, p.z, { m: q.sk.dm }); } if (q.t <= 0) this.vol = null; }
    // zosielanie
    let sm = 1; if (this.cast) { const c = this.cast; c.t += dt * (c.fast || 1); sm = .3; if (!c.fired && c.t >= c.T * .5) { c.fired = true; this.fire(c); } if (c.t >= c.T) this.cast = null; }
    // výber schopnosti
    if (!this.cast && !this.w.town) for (let i = 6; i >= 0; i--) if (inp.use[i] && this.tryCast(i)) { sm = .3; break; }
    // pohyb
    if (inp.dir) { this.goal = null; this.path = null; this.walk(inp.dir.x, inp.dir.z, dt, sm); }
    else if (this.goal && !this.cast) this.follow(dt);
    else if (!this.cast && !this.spin && p.anim.s === 'run') p.anim = { s: 'idle', t: 0, T: 1 };
  }
  walk(dx, dz, dt, sm = 1) { const p = this.p, v = this.st.ms * sm * (p.slow > 0 ? .55 : 1) * (this.spin ? .9 : 1); this.L.move(p, dx * v * dt, dz * v * dt); if (!this.cast && !this.spin) { p.rot = lerpA(p.rot, Math.atan2(dx, dz), dt * 14); if (p.anim.s !== 'run') p.anim = { s: 'run', t: 0, T: 1 }; } }
  setGoal(g) { this.goal = g; this.path = null; this.pT = 0; }
  follow(dt) {
    const p = this.p, g = this.goal, o = g.m || g.u || g.d || g; if (g.m && (g.m.hp <= 0 || g.m.gone)) { this.goal = null; return; }
    const D = d2(p, o), C = CLASSES[this.hero.cls], reach = g.m ? (C.range < 4 ? C.range - .6 + g.m.r : C.range * .9) : g.u ? g.u.r : g.d ? 1.6 : .25;
    if (D < reach && (!g.m || C.range < 4 || D < 2.5 || this.L.shot(p.x, p.z, o.x, o.z))) { if (g.m) { this.inp.aim = { x: o.x, z: o.z }; this.tryCast(g.sk || 0); if (p.anim.s === 'run') p.anim = { s: 'idle', t: 0, T: 1 }; if (!g.hold) this.goal = null; return; } this.goal = null; if (g.u) this.use(g.u); if (g.d) this.pick(g.d); return; }
    this.pT -= dt; if (!this.path || (g.m && this.pT <= 0)) { this.pT = .4; this.path = this.L.path(p.x, p.z, o.x, o.z); if (!this.path) { this.goal = null; return; } }
    const n = this.path[0]; if (!n) { if (g.u && D < g.u.r + 2.5) this.use(g.u); this.goal = null; return; } const L = hyp(n.x - p.x, n.z - p.z), st = this.st.ms * dt; if (L <= st * 1.2) { this.L.move(p, n.x - p.x, n.z - p.z); this.path.shift(); return; }
    const ox = p.x, oz = p.z; this.walk((n.x - p.x) / L, (n.z - p.z) / L, dt); if (hyp(p.x - ox, p.z - oz) < st * .15) { g.stuck = (g.stuck || 0) + 1; if (g.stuck > 12) { g.stuck = 0; g.re = (g.re || 0) + 1; this.path = null; if (g.re > 4) this.goal = null; } }
  }
  tryCast(i) {
    const p = this.p; if (this.cast || !this.hero.ranks[i] || p.cds[i] > 0 || this.w.town) return false; const s = this.skill(i); if (s.cost > 0 && p.mp < s.cost) { if (!this._nm || this.time - this._nm > 1.5) { this._nm = this.time; this.ev('nomana'); } return i !== 0 && this.inp.use[0] === undefined ? false : false; }
    if (this.spin && s.k !== 'dash') return false; if (s.cost > 0) p.mp -= s.cost; p.cds[i] = s.cd; p.rot = angTo(p, this.inp.aim); this.cast = { i, s, t: 0, T: s.t, fast: this.st.as, aim: { ...this.inp.aim } }; if (!this.spin) p.anim = { s: s.k === 'melee' ? (this.sw = !this.sw) ? 'atk' : 'atk2' : s.k === 'proj' && s.model !== 'arrow' && s.model !== 'icearrow' ? 'cast' : s.k === 'proj' ? 'shoot' : 'cast', t: 0, T: s.t / this.st.as, sk: s.id }; p.ctype = s.type; return true;
  }
  near(x, z, r) { const o = []; for (const m of this.mobs) if (m.hp > 0 && !m.hide && (m.x - x) ** 2 + (m.z - z) ** 2 < (r + m.r) ** 2) o.push(m); return o; }
  fire(c) {
    const p = this.p, s = c.s, a = angTo(p, c.aim), D = d2(p, c.aim); this.snd(s.k === 'melee' ? 'swing' : s.k === 'proj' ? (s.model.includes('arrow') ? 'bow' : 'c' + s.type) : 'c' + s.type); if (s.cost < 0) p.mp = Math.min(this.st.mmp, p.mp - s.cost);
    const nova = (x, z, r, m, o = {}) => { this.ev('nova', { x, z, r, type: s.type, id: s.id }); for (const e of this.near(x, z, r)) this.hitMob(e, m, s.type, o); };
    const titan = this.st.titan && c.i < 2, sx0 = p.x, sz0 = p.z;
    // rozšírenia od úrovne 15 a vrcholné formy od úrovne 20
    const X = (at, x, z) => { for (const k of ['x15', 'x20']) { const q = s[k]; if (!q || (q.at || 'me') !== at) continue; if (q.every) { const n = this.cnt[s.id + k] = (this.cnt[s.id + k] || 0) + 1; if (n % q.every) continue; } const f = () => effect(this, { ...q, type: q.type || s.type }, x, z, { m: s.dm, a }); if (q.delay) this.later.push({ t: q.delay, f }); else f(); } };
    X('start', sx0, sz0); if (s.heal && s.k === 'dash') p.hp = Math.min(this.st.mhp, p.hp + this.st.mhp * s.heal);
    switch (s.k) {
      case 'melee': { const rg = s.range * (this.st.titan ? 1.35 : 1); this.ev('slash', { x: p.x, z: p.z, a, arc: Math.min(6.2, s.arc), r: rg, type: s.type, id: s.id }); let n = 0; for (const m of this.near(p.x, p.z, rg)) if (Math.abs(angDiff(a, angTo(p, m))) < s.arc / 2 + .25) { this.hitMob(m, s.dm, s.type, { knock: s.knock || 1, me: 1 }); n++; } if (n) this.ev('shake', { a: .12 }); if (titan) this.addProj({ x: p.x, z: p.z, a, sp: 18, r: 1.3, life: .8, pierce: 99, dm: s.dm * .6, type: 'light', team: 0, model: 'wave' }); break; }
      case 'proj': { const n = s.n, sp = s.spread || (n > 1 ? .16 : 0); for (let k = 0; k < n; k++) this.addProj({ x: p.x, z: p.z, a: a + (k - (n - 1) / 2) * sp, sp: s.speed, r: s.pr || .4, life: 24 / s.speed, pierce: s.pierce || 0, dm: s.dm, type: s.type, team: 0, model: s.model, explode: s.explode, home: s.home, fz: s.fz, stun: s.stun, pool: s.pool, split: s.split }); break; }
      case 'dash': {
        const di = Math.min(s.dist, Math.max(3, D)), sx = p.x, sz = p.z; if (s.startNova) nova(sx, sz, s.r, s.dm); const end = () => { if (s.endNova) nova(p.x, p.z, Math.max(3, s.r), s.dm, { stun: s.st || .4 }); X('end', p.x, p.z); if (s.trail) this.addArea({ shape: 'line', x: sx, z: sz, ang: Math.atan2(p.x - sx, p.z - sz), len: Math.max(2, hyp(p.x - sx, p.z - sz)), w: 2.4, delay: .05, dur: 3.5, tick: .5, dm: s.dm * .16, type: 'fire', team: 0, fx: 'burn', pr: 1 }); if (s.after) this.buff({ id: s.id + 'a', name: s.name, ico: s.ico, t: 4, T: 4, bag: s.after }); };
        if (s.blink) { let bx = p.x, bz = p.z; for (let k = 1; k <= 24; k++) { const x = p.x + Math.sin(a) * di * k / 24, z = p.z + Math.cos(a) * di * k / 24, i = this.L.i(x, z); if (i >= 0 && this.L.flag[i] === 1 && this.L.free(x, z, .45, this.L.hAt(x, z)) && Math.abs(this.L.hAt(x, z) - p.y) < 3.5) { bx = x; bz = z; } if (i >= 0 && this.L.flag[i] === 2 && this.L.barrier && this.L.barrier.cells.includes(i)) break; } this.ev('blink', { x: p.x, z: p.z, x2: bx, z2: bz }); p.x = bx; p.z = bz; p.y = this.L.hAt(bx, bz); p.inv = Math.max(p.inv, .3); end(); }
        else { const T = .26; this.rollS = { t: T, dx: Math.sin(a), dz: Math.cos(a), sp: di / T, hit: true, r: s.r, set: new Set(), sk: s, end }; p.inv = Math.max(p.inv, T + (s.inv ? .15 : .05)); p.anim = { s: 'dash', t: 0, T }; this.ev('trail', { type: s.type }); } this.cast = null; break;
      }
      case 'nova': nova(p.x, p.z, s.r, s.dm, { stun: s.stun, freeze: s.freeze, knock: 2 }); this.ev('shake', { a: .35 }); for (let k = 1; k <= (s.waves || 0); k++) this.later.push({ t: .35 * k, f: () => { nova(p.x, p.z, s.r * 1.25, s.dm * .6, { stun: .4 }); this.snd('boom'); } }); if (s.pool) this.addArea({ shape: 'circle', x: p.x, z: p.z, r: s.r, delay: .3, dur: 4, tick: .5, dm: s.dm * s.pool, type: 'fire', team: 0, fx: 'burn', pr: 1 }); break;
      case 'target': { const L = Math.min(D, 16), x = p.x + Math.sin(a) * L, z = p.z + Math.cos(a) * L; const n = 1 + (s.n || 0); if (s.fxk === 'meteor') for (let k = 0; k < n; k++) { const ox = k ? R.range(-3.5, 3.5) : 0, oz = k ? R.range(-3.5, 3.5) : 0; this.ev('meteor', { x: x + ox, z: z + oz, r: s.r, T: s.delay + k * .25, type: s.type }); this.addArea({ shape: 'circle', x: x + ox, z: z + oz, r: s.r, delay: s.delay + k * .25, dm: s.dm * (k ? .6 : 1), type: s.type, team: 0, stun: .6, boom: 1 }); if (s.burnPool && !k) this.addArea({ shape: 'circle', x, z, r: s.r * .8, delay: s.delay + .1, dur: 3, tick: .5, dm: s.dm * .06, type: s.type, team: 0, fx: 'burn' }); } else this.addArea({ shape: 'circle', x, z, r: s.r, delay: .15, dur: s.dur, tick: s.tick / (s.curse ? 1 : this.st.as), dm: s.dm, type: s.type, team: 0, curse: s.curse, fx: s.fxk }); if (s.pool && s.fxk === 'rain') this.addArea({ shape: 'circle', x, z, r: s.r, delay: .4, dur: s.dur + 1, tick: .5, dm: s.dm * s.pool * 2, type: 'fire', team: 0, fx: 'burn', pr: 1 }); for (let k = 0; k < (s.rains || 0); k++) { const b = a + Math.PI / 2 + k * Math.PI; this.addArea({ shape: 'circle', x: x + Math.sin(b) * s.r * 1.4, z: z + Math.cos(b) * s.r * 1.4, r: s.r, delay: .3 + k * .2, dur: s.dur, tick: s.tick / this.st.as, dm: s.dm, type: s.type, team: 0, fx: s.fxk }); } break; }
      case 'spin': this.spin = { t: s.dur, k: 0, sk: s }; p.anim = { s: 'spin', t: 0, T: s.dur }; break;
      case 'buff': this.buff({ id: s.id, name: s.name, ico: s.ico, t: s.dur, T: s.dur, bag: s.bag, titan: s.titan, pulse: s.pulse, dm: s.dm }); nova(p.x, p.z, s.r, s.dm, { knock: s.knock || 3, stun: s.stun }); if (s.heal) p.hp = Math.min(this.st.mhp, p.hp + this.st.mhp * s.heal); this.ev('shake', { a: .4 }); this.snd('roar'); break;
      case 'summon': { const same = this.allies.filter(q => q.unit === s.unit); while (same.length > s.max - s.n) { const o = same.shift(); if (!o) break; this.allies.splice(this.allies.indexOf(o), 1); } for (let k = 0; k < s.n; k++) { const an = R() * TAU, x = p.x + Math.sin(an) * 2, z = p.z + Math.cos(an) * 2, ok = this.L.free(x, z, .4, p.y); const m = this.mkMob('a_' + s.unit, ok ? x : p.x, ok ? z : p.z, 1); Object.assign(m, { ally: true, unit: s.unit, life: s.dur, dm: s.dm, type: s.type, leg: s.leg, stomper: s.stomper }); if (s.leg && s.unit === 'wolf') m.sc *= 1.4; this.allies.push(m); this.ev('spawn', { x: m.x, z: m.z, type: s.type }); } break; }
      case 'trap': for (let k = 0; k < s.n; k++) { const an = a + (k - (s.n - 1) / 2) * .8, l = Math.min(D, 6) + R(); this.addArea({ shape: 'circle', x: p.x + Math.sin(an) * l, z: p.z + Math.cos(an) * l, r: s.r, trap: 1.6, delay: .4, life: 14, dm: s.dm, burst: 1.8, dur: s.dur, tick: .5, type: s.type, team: 0, fx: 'poison', heads: s.heads, hm: s.dm }); } break;
      case 'chain': { let t = null, bd = 1e9; for (const m of this.near(c.aim.x, c.aim.z, 6)) { const q = d2(m, c.aim); if (d2(p, m) < s.range + 2 && q < bd) { bd = q; t = m; } } if (!t) for (const m of this.near(p.x, p.z, s.range)) { const q = d2(m, p) + Math.abs(angDiff(a, angTo(p, m))) * 6; if (q < bd) { bd = q; t = m; } } this.chain(p, t, s.n, s.dm, s.type, s.sky); if (!t) this.ev('arc', { x: p.x, z: p.z, x2: p.x + Math.sin(a) * 9, z2: p.z + Math.cos(a) * 9, type: s.type }); break; }
      case 'corpse': { const cs = this.corpses.filter(q => hyp(q.x - c.aim.x, q.z - c.aim.z) < 8 && d2(q, p) < 20).sort((q, w) => hyp(q.x - c.aim.x, q.z - c.aim.z) - hyp(w.x - c.aim.x, w.z - c.aim.z)).slice(0, s.n); if (!cs.length) { const L = Math.min(D, 14); nova(p.x + Math.sin(a) * L, p.z + Math.cos(a) * L, s.r * .8, s.dm * .5); } cs.forEach((q, k) => { this.corpses.splice(this.corpses.indexOf(q), 1); this.later.push({ t: k * .1, f: () => { nova(q.x, q.z, s.r, s.dm); this.snd('boom'); if (s.again) this.later.push({ t: .6, f: () => { nova(q.x, q.z, s.r * 1.5, s.dm * s.again, { stun: .4 }); this.snd('boom'); } }); } }); }); break; }
      case 'volley': this.vol = { t: s.dur, k: 0, sk: s }; break;
    }
    X('me', p.x, p.z); { const L = Math.min(D, 16); X('aim', sx0 + Math.sin(a) * L, sz0 + Math.cos(a) * L); }
  }
  chain(from, t, n, dm, type, sky) { const hit = new Set(); let cur = from; for (let k = 0; k < n && t; k++) { hit.add(t); this.ev('arc', { x: cur.x, z: cur.z, x2: t.x, z2: t.z, type }); this.hitMob(t, dm, type); cur = t; if (sky) { this.ev('strike', { x: t.x, z: t.z, type }); for (const m of this.near(t.x, t.z, 2.8)) this.hitMob(m, dm * sky, type, { proc: 1, quiet: 1 }); } let nx = null, bd = 9; for (const m of this.near(cur.x, cur.z, 8)) if (!hit.has(m)) { const q = d2(m, cur); if (q < bd) { bd = q; nx = m; } } t = nx; } }
  addProj(o) { const q = { id: ++ID, y: this.L.hAt(o.x, o.z) + 1.1, t: 0, vx: Math.sin(o.a) * o.sp, vz: Math.cos(o.a) * o.sp, hit: new Set(), ...o }; this.projs.push(q); return q; }
  addArea(o) { const a = { id: ++ID, t: 0, delay: 0, dur: 0, tick: .3, k: 0, ang: 0, y: this.L.hAt(o.x, o.z, this.p.y), hit: new Set(), ...o }; this.areas.push(a); return a; }
  // ---------- poškodenie ----------
  hitMob(m, mult, type, o = {}) {
    if (m.hp <= 0 || m.hide) return; if (m.def === 'urn') { m.hp = 0; m.gone = true; this.ev('urn', { x: m.x, z: m.z }); this.snd('urn'); if (R.chance(.35)) this.drop('gold', m.x, m.z, this.goldAmt(m) * .7); else if (R.chance(.12)) this.drop('orb', m.x, m.z); return; }
    if (m.inv) { this.ev('num', { x: m.x, z: m.z, y: m.y, txt: 'Imúnny', c: '#aaa' }); return; } m.awake = true; m.idleT = 0;
    const s = this.st; let d = this.hitDmg(type, mult) * R.range(.88, 1.12); let crit = !o.proc && R() * 100 < s.crit; if (crit) d *= s.critd; if (m.boss || m.named) d *= 1 + s.b.bossd / 100; if (m.st.shock > 0) d *= 1.2; if (m.st.curse > 0) d *= 1.35; if (m.mods.includes('tank')) d *= .8; if (o.minion) d *= 1 + s.b.minion / 100;
    m.hp -= d; m.flash = .12; this.ev('num', { x: m.x, z: m.z, y: m.y + 1.6 * m.sc, n: d, crit, type }); if (!o.quiet || R.chance(.3)) this.ev('hit', { x: m.x, z: m.z, y: m.y + .9 * m.sc, type, crit, m, me: o.me }); this.snd(crit ? 'crit' : 'hit');
    if (type === 'fire') this.dot(m, 'burn', d * .25, 3); if (type === 'pois') this.dot(m, 'pois', d * .4, 4); if (type === 'cold') m.st.chill = 2.2; if (type === 'light' && R.chance(.4)) m.st.shock = 3;
    const cc = m.boss ? 0 : m.el ? .4 : 1; if (o.stun && cc) m.st.stun = Math.max(m.st.stun || 0, o.stun * cc); if (o.freeze) { m.st.chill = 3; if (cc) m.st.frz = o.freeze * cc; } if (o.knock && cc && m.sc < 1.6) { const a = angTo(this.p, m); m.kx = Math.sin(a) * o.knock * cc * 3; m.kz = Math.cos(a) * o.knock * cc * 3; }
    if (s.b.ls && !o.minion) this.p.hp = Math.min(s.mhp, this.p.hp + Math.min(d * s.b.ls / 100, s.mhp * .04)); if (!o.proc) { this.proc('hit', m); if (crit) this.proc('crit', m); }
    if (m.hp <= 0) this.kill(m); else if (m.boss) this.bossPhase(m);
  }
  dot(m, k, d, t) { const c = m.st[k]; if (!c || c.t <= 0) m.st[k] = { d: d / t, t }; else { c.d = Math.min(c.d + d / t * .7, Math.max(c.d, d / t * 5)); c.t = t; } }
  proc(on, e) {
    const p = this.p;
    for (const q of this.procs) { if (q.on !== on || !R.chance(q.ch)) continue; const key = '_p' + (q.txt || q.on + q.e); if ((on !== 'roll' || q.icd) && this[key] > this.time) continue; this[key] = this.time + (q.icd || .3); const x = e.x, z = e.z;
      if (q.do === 'nova') { this.ev('nova', { x, z, r: q.r, type: q.type }); for (const m of this.near(x, z, q.r)) this.hitMob(m, q.mult, q.type, { proc: 1 }); }
      else if (q.do === 'bolt') { const o = R() * TAU; for (let k = 0; k < q.n; k++) this.addProj({ x, z, a: o + k / q.n * TAU, sp: 17, r: .5, life: .8, pierce: 2, dm: q.mult, type: q.type, team: 0, model: 'bolt', proc: 1 }); }
      else if (q.do === 'chain') { let t = null, bd = 1e9; for (const m of this.near(x, z, 9)) if (m !== e) { const D = d2(m, e); if (D < bd) { bd = D; t = m; } } const mm = q.mult; let cur = e, hit = new Set([e]); for (let k = 0; k < q.n && t; k++) { hit.add(t); this.ev('arc', { x: cur.x, z: cur.z, x2: t.x, z2: t.z, type: q.type }); this.hitMob(t, mm, q.type, { proc: 1 }); cur = t; t = this.near(cur.x, cur.z, 8).find(m => !hit.has(m)); } if (e.hp > 0) this.hitMob(e, mm, q.type, { proc: 1 }); }
      else if (q.do === 'meteor') { this.ev('meteor', { x, z, r: q.r, T: .6, type: q.type }); this.later.push({ t: .6, f: () => { this.ev('nova', { x, z, r: q.r, type: q.type }); this.snd('boom'); for (const m of this.near(x, z, q.r)) this.hitMob(m, q.mult, q.type, { proc: 1 }); } }); }
      else if (q.do === 'heal') { this.p.hp = Math.min(this.st.mhp, this.p.hp + this.st.mhp * q.mult); this.ev('heal'); } else if (q.do === 'cdr') { this.p.cds.fill(0); this.ev('heal', { c: 1 }); } else if (q.do === 'gold') this.drop('gold', x, z, this.goldAmt(e) * 2); else effect(this, q, x, z, { a: on === 'crit' || on === 'hit' ? angTo(p, e) : null });
    }
  }
  goldAmt() { const l = this.w.lvl || 1; return Math.round((3 + l * 1.7) * R.range(.7, 1.4) * (1 + this.st.b.gf / 100)); }
  kill(m) {
    if (m.dead) return; m.dead = true; m.hp = 0; const s = this.st, p = this.p; this.ev('die', { m, x: m.x, z: m.z }); if (m.clone || m.noloot) { this.ev('nova', { x: m.x, z: m.z, r: 2, type: m.d.type }); return; }
    this.hero.kills++; this.corpses.push({ x: m.x, z: m.z, t: 14 }); if (s.b.hok) p.hp = Math.min(s.mhp, p.hp + s.b.hok); this.proc('kill', m);
    const w = m.boss ? 30 : m.named ? 12 : m.el === 2 ? 8 : m.el ? 4 : 1; p.flc += w; p.fmc += w; while (p.flc >= 9) { p.flc -= 9; p.fl = Math.min(3, p.fl + 1); } while (p.fmc >= 9) { p.fmc -= 9; p.fm = Math.min(3, p.fm + 1); }
    if (m.boss) return this.bossDead(m); const l = m.lvl, act = this.w.act, mf = s.b.mf; let xp = XP(l) * (.55 + .45 * (m.d.hp || 1)) * (m.named ? 8 : m.el === 2 ? 6 : m.el ? 3.5 : Math.pow(DENS(this.w), -.35)); if (m.summoned) xp *= .3; this.addXp(xp); if (m.summoned && R.chance(.7)) return;
    if (m.mods.includes('fire')) this.addArea({ shape: 'circle', x: m.x, z: m.z, r: 3.4, delay: .8, dmg: m.dmg * 1.4, type: 'fire', team: 1, boom: 1 });
    if (R.chance(.2) || m.el) this.drop('gold', m.x, m.z, this.goldAmt() * (m.el ? 3 : 1)); if (R.chance(.055)) this.drop('orb', m.x, m.z); if (m.el && R.chance(.6) || R.chance(.012)) this.drop('ess', m.x, m.z, m.el ? R.int(1, 3) : 1);
    const it = (r) => this.drop('item', m.x, m.z, I.makeItem(this.hero.cls, l + R.int(-1, 1), act, r)); if (m.named) { it(2); it(I.rollRar(mf, 1, l)); if (R.chance(.12)) it(3); if (l >= 8 && R.chance(.05)) it(5); } else if (m.el) { it(I.rollRar(mf, m.el * .8, l)); if (m.el === 2 || R.chance(.3)) it(I.rollRar(mf, .5, l)); } else if (R.chance(.055 * Math.pow(DENS(this.w), -.5))) it(I.rollRar(mf, 0, l));
  }
  drop(kind, x, z, v) { const a = R() * TAU, l = R.range(.5, 1.8); let nx = x + Math.sin(a) * l, nz = z + Math.cos(a) * l; if (!this.L.free(nx, nz, .3, this.L.hAt(x, z))) { nx = x; nz = z; } const d = { id: ++ID, kind, x: nx, z: nz, y: this.L.hAt(nx, nz, this.p.y), sx: x, sz: z, t: 0 }; if (kind === 'item') { d.item = v; if (v.rar >= 3) this.snd('legend'); } else d.n = Math.max(1, Math.round(v || 1)); this.drops.push(d); return d; }
  hurt(d, type, dot, src) {
    const p = this.p, s = this.st; if (p.dead || this.god) return; if (!dot) { if (p.inv > 0) { return; } if (R() * 100 < s.evade) { this.ev('num', { x: p.x, z: p.z, y: p.y + 2, txt: 'Uhol si', c: '#cfe' }); return; } }
    d *= R.range(.9, 1.1); d *= type === 'phys' ? 1 - s.mit : (1 - s.res[type] / 100) * (1 - s.mit * .35); d *= 1 - s.dr; p.hp -= d; p.lastHit = src || p.lastHit; if (!dot) { p.flash = .15; this.ev('phit', { x: p.x, z: p.z, y: p.y + 1, d: d / s.mhp, m: src }); this.snd('hurt'); this.proc('hurt', p); if (type === 'cold') p.slow = 1.2; if (type === 'pois') p.dot = { d: d * .15, t: 3, type }; if (type === 'fire') p.dot = { d: d * .2, t: 2, type }; if (src && src.hp > 0 && s.b.thorns) this.hitMob(src, s.b.thorns / 100, 'phys', { proc: 1 }); }
    if (p.hp <= 0) { p.hp = 0; p.dead = true; p.anim = { s: 'die', t: 0, T: 1 }; this.hero.deaths++; this.cast = this.spin = this.vol = this.rollS = null; this.goal = null; if (this.boss) this.w.mercy = Math.min(6, (this.w.mercy || 0) + 1); this.ev('dead', { by: p.lastHit }); this.snd('death'); }
  }
  respawn() { const p = this.p, h = this.hero; p.dead = false; p.dot = null; p.hp = this.st.mhp; p.mp = this.st.mmp; p.fl = p.fm = 3; p.cds.fill(0); h.gold = Math.floor(h.gold * .95); p.anim = { s: 'idle', t: 0, T: 1 }; this.buffs = []; this.recalc(); this.enterZone(this.w.z, this.lastWp); p.inv = 2; const n = this.w.mercy; if (n) { this.buff({ id: 'mercy', name: 'Milosť Iskry', ico: '🕯️', t: 600, T: 600, bag: { dmg: n * 8, dr: n * 5 } }); this.msg('Milosť Iskry ťa posilňuje', '#ffe28a'); } }
  flask(k) { const p = this.p, s = this.st; if (p.dead) return; const f = 1 + s.b.flask / 100; if (k === 0) { if (p.fl < 1 || p.hp >= s.mhp) return; p.fl--; p.heal = s.mhp * .45 * f; p.healR = p.heal / 1.6; p.hp = Math.min(s.mhp, p.hp + s.mhp * .12 * f); } else { if (p.fm < 1 || p.mp >= s.mmp) return; p.fm--; p.mp = Math.min(s.mmp, p.mp + s.mmp * .6 * f); } this.snd('flask'); this.ev('heal', { m: k }); }
  // ---------- interakcie ----------
  use(u) {
    const h = this.hero, p = this.p; if (u.used) return;
    if (u.kind === 'wp') { if (!this.w.town) { const a = h.wps[this.w.z]; if (!a.includes(u.wp)) { a.push(u.wp); this.ev('save'); } this.lastWp = u.wp; } this.ev('ui', { open: 'map' }); this.snd('portal'); }
    if (u.kind === 'npc') { this.ev('ui', { open: u.role, npc: u }); this.snd('ui'); } if (u.kind === 'stash') this.ev('ui', { open: 'stash' });
    if (u.kind === 'portal') { const r = this.ret; this.ret = null; if (r) { this.enterZone(r.z, 0, { x: r.x, z: r.z2 }); this.snd('portal'); } }
    if (u.kind === 'exit') this.nextZone();
    if (u.kind === 'seal') { if (u.guard && u.guard.hp > 0) { this.msg(u.guard.awake ? 'Pečať chráni jej strážca' : 'Strážca pečate sa prebúdza!', '#ff9a6a'); this.snd(u.guard.awake ? 'err' : 'roar'); u.guard.awake = true; return; } u.used = true; const s = h.seals[this.w.z]; s[u.i] = 1; const n = s.reduce((a, b) => a + b, 0); this.ev('nova', { x: u.x, z: u.z, r: 9, type: 'light' }); this.ev('shake', { a: .6 }); this.snd('seal'); this.msg(n < 3 ? ['Pečať času rozbitá ({0}/3)', n] : 'Všetky pečate padli. Brána do svätyne je otvorená!', '#ffe28a'); if (n === 3) this.bar(this.L, false); this.addXp(XP(this.w.lvl) * 12); this.ev('save'); }
    if (u.kind === 'relic') { u.used = true; h.relics[this.w.z + '_' + h.ng] = 1; h.pp++; this.msg('Relikvia nájdená: +1 pasívny bod', '#7ff0d0'); this.snd('legend'); this.ev('nova', { x: u.x, z: u.z, r: 5, type: 'pois' }); for (let k = 0; k < 2; k++) this.drop('item', u.x, u.z, I.makeItem(h.cls, this.w.lvl + 1, this.w.act, 2)); this.ev('save'); }
    if (u.kind === 'shrine') { u.used = true; const S = [['Oltár hnevu', '🔥', { dmg: 40 }], ['Oltár vetra', '🌬️', { ms: 30, as: 20 }], ['Oltár kameňa', '🗿', { dr: 25, armp: 50 }], ['Oltár šťasteny', '🍀', { mf: 120, gf: 100, crit: 10 }]][u.b]; this.buff({ id: 'shrine', name: S[0], ico: S[1], t: 90, T: 90, bag: S[2] }); p.hp = this.st.mhp; p.mp = this.st.mmp; p.fl = p.fm = 3; this.msg(S[0], '#ffe28a'); this.snd('lvl'); this.ev('nova', { x: u.x, z: u.z, r: 5, type: 'fire' }); }
    if (u.kind === 'chest') { if (u.cursed) { u.used = true; this.msg('Truhlica bola prekliata!', '#ff7a7a'); this.snd('roar'); this.w.trig.push({ k: 'waves', r: this.L.rooms[u.room], n: 0, t: .8, u, live: [] }); return; } u.used = true; this.snd('chest'); this.chestLoot(u.x, u.z, u.gold ? 2 : 0); }
  }
  chestLoot(x, z, q) { const l = this.w.lvl, a = this.w.act, c = this.hero.cls; for (let k = 0; k < 2 + q; k++) this.drop('gold', x, z, this.goldAmt() * (1.5 + q)); this.drop('item', x, z, I.makeItem(c, l, a, I.rollRar(this.st.b.mf, .5 + q, l))); if (q) { this.drop('item', x, z, I.makeItem(c, l + 1, a, 2)); this.drop('item', x, z, I.makeItem(c, l, a, I.rollRar(this.st.b.mf, 1, l))); this.drop('ess', x, z, R.int(2, 5)); if (R.chance(.15)) this.drop('item', x, z, I.makeItem(c, l + 1, a, 3)); if (l >= 8 && R.chance(.06)) this.drop('item', x, z, I.makeItem(c, l + 1, a, 5)); } }
  pick(d) { const h = this.hero; if (d.gone) return false; if (d.kind === 'item') { if (h.inv.length >= 48) { this.msg('Inventár je plný', '#ff9a6a'); this.snd('err'); return false; } h.inv.push(d.item); this.ev('got', { item: d.item }); this.snd('pick'); } else if (d.kind === 'gold') { h.gold += d.n; this.ev('num', { x: d.x, z: d.z, y: d.y + 1, txt: '+' + d.n, c: '#ffd75a' }); this.snd('gold'); } else if (d.kind === 'ess') { h.ess += d.n; this.ev('num', { x: d.x, z: d.z, y: d.y + 1, txt: ['+{0} esencia', d.n], c: '#7ff0d0' }); this.snd('pick'); } else { this.p.hp = Math.min(this.st.mhp, this.p.hp + this.st.mhp * .25); this.p.mp = Math.min(this.st.mmp, this.p.mp + this.st.mmp * .25); this.ev('heal'); this.snd('orb'); } d.gone = true; const k = this.drops.indexOf(d); if (k >= 0) this.drops.splice(k, 1); return true; }
  pickAll(r = 9) { for (const d of this.drops.slice()) if (d2(d, this.p) < r && d.kind === 'item') if (!this.pick(d)) break; }
  updDrops(dt) { const p = this.p; for (const d of this.drops.slice()) { d.t += dt; if (d.kind !== 'item' && d.t > .5 && !p.dead) { const D = d2(d, p); if (D < 4.5 && Math.abs(d.y - p.y) < 3) { d.x += (p.x - d.x) * dt * 9; d.z += (p.z - d.z) * dt * 9; d.y = lerp(d.y, p.y, dt * 5); } if (D < 1.1) this.pick(d); } } }
  updTrig(dt) {
    const p = this.p, w = this.w, L = this.L, Z = ZONES[w.z], inR = (r, m = 0) => Math.abs(p.x - r.x) < (r.hw + m) * CELL && Math.abs(p.z - r.z) < (r.hh + m) * CELL;
    for (const t of w.trig) {
      if (t.done) continue;
      if (t.k === 'ambush' && inR(t.r, -3)) { t.done = true; this.msg('Prepad!', '#ff7a7a'); this.snd('roar'); for (let k = 0; k < 2; k++) for (const m of this.mkPack(w, t.r, { awake: 1 })) this.ev('spawn', { x: m.x, z: m.z, type: m.d.type }); }
      if (t.k === 'traps' && inR(t.r, -1)) { t.t -= dt; if (t.t <= 0) { t.t = 2.6; const r = t.r, h = R.chance(.5), o = R.int(0, 1); for (let k = -r.hw; k <= r.hw; k += 4) { const q = (k + o * 2) * CELL; this.addArea({ shape: 'line', x: h ? r.x + q : r.x - r.hw * CELL, z: h ? r.z - r.hh * CELL : r.z + q, ang: h ? 0 : Math.PI / 2, len: (h ? r.hh : r.hw) * 2 * CELL, w: 1.5, delay: 1.2, dmg: DM(w.lvl) * 1.3, type: 'fire', team: 1, y: p.y }); } } }
      if (t.k === 'waves') { t.t -= dt; if (t.live.every(m => m.hp <= 0) && t.t > 1) t.t = 1; if (t.t <= 0) { if (t.n < 3) { t.n++; t.t = 16; for (let k = 0; k < (t.n > 1 ? 2 : 1); k++) for (const m of this.mkPack(w, t.r, { awake: 1, elite: t.n === 3 && !k ? 1 : 0 })) { t.live.push(m); this.ev('spawn', { x: m.x, z: m.z, type: m.d.type }); } this.msg(['Vlna {0}/3', t.n], '#ffb07a'); } else if (t.live.every(m => m.hp <= 0)) { t.done = true; this.chestLoot(t.u.x, t.u.z, 2); this.snd('chest'); this.msg('Kliatba zlomená', '#ffe28a'); } else t.t = 1; } }
    }
    // prostredie
    if (Z.hazard && !this.boss && !p.dead && d2(p, L.start) > 26) { w.hz = (w.hz === undefined ? 8 : w.hz) - dt; if (w.hz <= 0) { w.hz = R.range(6, 10); const ty = { fire: 'fire', sun: 'fire', storm: 'light', wave: 'cold', light: 'light', soul: 'pois', void: 'cold', spear: 'phys' }[Z.hazard]; for (let k = 0; k < 4; k++) { const x = p.x + (k ? R.range(-7, 7) : 0), z = p.z + (k ? R.range(-7, 7) : 0); this.addArea({ shape: 'circle', x, z, r: 2.3, delay: 1.3 + k * .15, dmg: DM(w.lvl) * 1.3, type: ty, team: 1, boom: 1, sky: 1 }); } } }
    // vstup do arény
    const b = this.mobs.find(m => m.boss); if (b && b.hp > 0 && !this.boss && !p.dead && hyp(p.x - L.boss.x, p.z - L.boss.z) < L.boss.hw * CELL - 4) { this.boss = b; b.awake = true; b.co = bossBrain(this, b); b.co2 = bossEnv(this, b); b.wait = 2.6; b.wait2 = 9; b.anim = { s: 'roar', t: 0, T: 2.4 }; b.t0 = this.time; this.bar(L, true); this.projs = []; this.ev('boss', { b }); this.snd('boss'); }
  }
  bossPhase(b) { const n = b.B.ph.length, k = Math.floor((1 - b.hp / b.mhp) * n); if (k > b.ph && k < n) { b.ph = k; b.co = bossBrain(this, b); b.co2 = bossEnv(this, b); b.wait2 = 5; b.sc = b.B.model.s * (1 + k * .09); b.inv = true; b.wait = 1.8; b.act = b.dash = b.jump = null; b.hide = false; this.areas = this.areas.filter(a => a.team === 0); b.anim = { s: 'roar', t: 0, T: 1.7 }; this.later.push({ t: 1.6, f: () => { b.inv = false; } }); this.snd('roar'); this.ev('shake', { a: .7 }); this.ev('phase', { b, k, n }); this.ev('press', { x: b.x, z: b.z, r: 13, type: b.d.type }); this.ev('nova', { x: b.x, z: b.z, r: 8, type: b.d.type }); this.drop('orb', b.x, b.z); this.drop('orb', b.x, b.z); } }
  bossDead(b) {
    const h = this.hero, z = this.w.z, Z = ZONES[z], first = !h.done.includes(z); this.ev('bossdead', { b, first, z }); this.snd('bossdie'); h.bossT[b.boss] = Math.round(this.time - (b.t0 || 0)); this.boss = null; this.bar(this.L, false); this.areas = this.areas.filter(a => a.team === 0); this.projs = []; for (const m of this.mobs) if (m.summoned || m.clone) { m.hp = 0; m.dead = true; this.ev('die', { m, x: m.x, z: m.z }); }
    this.addXp(XP(b.lvl) * 45); if (first) { h.done.push(z); this.drop('item', b.x, b.z, I.makeRelic(h.cls, b.boss, b.lvl, Z.act)); } else this.drop('item', b.x, b.z, I.makeItem(h.cls, b.lvl, Z.act, R.chance(.5) ? 3 : 2)); for (let k = 0; k < 4; k++) this.drop('item', b.x, b.z, I.makeItem(h.cls, b.lvl, Z.act, k < 2 ? 2 : I.rollRar(this.st.b.mf, 2))); if (first && z % 5 === 4 || z > 1 && R.chance(.3)) this.drop('item', b.x, b.z, I.makeItem(h.cls, b.lvl + 1, Z.act, 5)); for (let k = 0; k < 6; k++) this.drop('gold', b.x, b.z, this.goldAmt() * 4); this.drop('ess', b.x, b.z, 8);
    this.later.push({ t: 3.3, keep: 1, f: () => this.uses.push(this.mkUse('exit', b.hx, b.hz, z === 14 ? 'Koniec času' : 'Portál ďalej', { r: 3 })) }); if (first) this.later.push({ t: 4.5, keep: 1, f: () => this.ev('ui', { open: 'boon', god: b.boss }) }); this.ev('save');
  }
  takeBoon(g, i) { this.hero.boons.push([g, i]); this.recalc(); this.snd('legend'); this.ev('save'); }
  nextZone() { const z = this.w.z; if (z === 14) { this.ev('ui', { open: 'ending' }); return; } this.ret = null; this.snd('portal'); const n = z + 1; if (!this.hero.wps[n]) this.hero.wps[n] = [0]; this.enterTown(ZONES[n].act); if (ZONES[n].act !== ZONES[z].act) this.ev('ui', { open: 'act', act: ZONES[n].act }); }
  newGamePlus() { const h = this.hero; h.ng++; h.done = []; h.wps = { 0: [0] }; h.seals = {}; this.zc = {}; this.ret = null; this.enterTown(0); }
  unlocked(z) { return z === 0 || this.hero.done.includes(z - 1); }
  // ---------- príšery ----------
  step(m, tx, tz, sp, dt) { // pohyb k cieľu cez pole vzdialeností
    const L = this.L, D = hyp(tx - m.x, tz - m.z); if (D < .05) return false; m.pt = (m.pt || 0) - dt; if (m.pt <= 0) { m.pt = R.range(.2, .35); m.dir = L.line(m.x, m.z, tx, tz, .4); if (!m.dir) { const c = L.i(m.x, m.z), f = L.flow; let best = c, bv = f[c] < 0 ? 999 : f[c]; for (const o of [1, -1, L.w, -L.w]) { const n = c + o; if (f[n] >= 0 && f[n] < bv && L.link(c, n)) { bv = f[n]; best = n; } } if (best === c && f[c] < 0) { m.nx = null; } else { m.nx = L.cx(best) + R.range(-.3, .3); m.nz = L.cz(best) + R.range(-.3, .3); } } }
    let gx = tx, gz = tz; if (!m.dir) { if (m.nx == null) return false; gx = m.nx; gz = m.nz; if (hyp(gx - m.x, gz - m.z) < .4) m.pt = 0; } const a = Math.atan2(gx - m.x, gz - m.z), v = sp * (m.st.chill > 0 ? .6 : 1) * (m.st.curse > 0 ? .6 : 1); m.rot = lerpA(m.rot, a, dt * 9); const mv = L.move(m, Math.sin(a) * v * dt, Math.cos(a) * v * dt, Math.min(.6, m.r)); if (m.anim.s !== 'run') m.anim = { s: 'run', t: R(), T: 1 }; return mv;
  }
  updMobs(dt) {
    const p = this.p, act = []; let dead = 0;
    for (const m of this.mobs) {
      if (m.hp <= 0) { dead++; m.deadT = (m.deadT || 0) + dt; continue; } m.flash = Math.max(0, (m.flash || 0) - dt); if (m.def === 'urn') continue; const D = m.D = d2(m, p); if (m.awake && !m.boss && !m.jump && !m.dash && (m.rT = (m.rT || 0) + dt) > 1.5) { m.rT = 0; this.L.snap(m); if (m.named && hyp(m.x - m.hx, m.z - m.hz) > 34) { m.x = m.hx; m.z = m.hz; m.y = this.L.hAt(m.x, m.z); m.awake = false; } } if (D > 48 && !m.awake) continue; m.anim.t += dt; act.push(m); const s = m.st;
      for (const k of ['burn', 'pois']) if (s[k] && s[k].t > 0) { s[k].t -= dt; const d = s[k].d * dt; if (!m.inv) { m.hp -= d; s[k].acc = (s[k].acc || 0) + d; if ((s[k].k = (s[k].k || 0) + dt) > .6) { this.ev('num', { x: m.x, z: m.z, y: m.y + 1.4 * m.sc, n: s[k].acc, type: k === 'burn' ? 'fire' : 'pois', small: 1 }); s[k].k = 0; s[k].acc = 0; } if (m.hp <= 0) { this.kill(m); break; } } } if (m.hp <= 0) continue; if (m.boss && (s.burn || s.pois)) this.bossPhase(m);
      for (const k of ['chill', 'shock', 'curse']) if (s[k] > 0) s[k] -= dt; if (m.kx || m.kz) { this.L.move(m, m.kx * dt, m.kz * dt); m.kx *= 1 - dt * 8; m.kz *= 1 - dt * 8; if (Math.abs(m.kx) + Math.abs(m.kz) < .3) m.kx = m.kz = 0; }
      if (m.born > 0) { m.born -= dt; continue; } if (s.frz > 0) { s.frz -= dt; m.anim.t -= dt; continue; } if (s.stun > 0) { s.stun -= dt; m.act = null; m.dash = null; continue; }
      if (m.boss || m.clone) { this.updBoss(m, dt); continue; }
      if (!m.awake) { if (!p.dead && D < 15 && this.L.flow[this.L.i(m.x, m.z)] >= 0 || (D < 12 && this.L.shot(m.x, m.z, p.x, p.z) && ['ranged', 'caster'].includes(m.d.ai))) { m.awake = true; for (const o of this.mobs) if (o !== m && o.hp > 0 && !o.boss && d2(o, m) < 7) o.awake = true; } continue; }
      if (p.dead) { if (m.anim.s !== 'idle') m.anim = { s: 'idle', t: 0, T: 1 }; continue; } this.ai(m, D, dt);
    }
    for (let i = 0; i < act.length; i++) { const a = act[i]; if (!a.awake || a.hp <= 0 || a.boss) continue; for (let j = i + 1; j < act.length; j++) { const b = act[j]; if (b.hp <= 0) continue; const dx = b.x - a.x, dz = b.z - a.z, q = (a.r + b.r) * .95, dd = dx * dx + dz * dz; if (dd < q * q && dd > 1e-4) { const D = Math.sqrt(dd), f = (q - D) * .4 / D; if (!b.boss) this.L.move(b, dx * f, dz * f, .4); this.L.move(a, -dx * f, -dz * f, .4); } } }
    if (dead > 12) for (let i = this.mobs.length - 1; i >= 0; i--) if (this.mobs[i].hp <= 0 && (this.mobs[i].deadT > (this.mobs[i].boss ? 6 : 3) || this.mobs[i].gone)) this.mobs.splice(i, 1);
  }
  strike(m, r, arc, mult = 1) { const p = this.p; if (hyp(p.x - m.x, p.z - m.z) < r + p.r && Math.abs(p.y - m.y) < 1.6 && Math.abs(angDiff(m.rot, angTo(m, p))) < arc / 2 + .3) { this.hurt(m.dmg * mult, m.d.type, false, m); if (m.mods.includes('vamp')) m.hp = Math.min(m.mhp, m.hp + m.mhp * (m.named ? .006 : m.el === 2 ? .012 : .03)); } }
  begin(m, s, T, f, at = .55) { m.act = { t: 0, T, at: T * at, f }; m.anim = { s, t: 0, T, at }; }
  shootAt(m, o = {}) { const p = this.p, a = angTo(m, p) + (o.off || 0); m.rot = angTo(m, p); const ty = m.d.type; this.addProj({ x: m.x + Math.sin(a) * .6, z: m.z + Math.cos(a) * .6, a, sp: o.sp || 13, r: o.r || .35, life: o.life || 2, dmg: m.dmg * (o.mult || .9), type: ty, team: 1, src: m, model: o.model || (ty === 'phys' ? 'arrow' : 'bolt'), home: o.home }); this.snd(ty === 'phys' ? 'bow' : 'c' + ty); }
  ai(m, D, dt) {
    const p = this.p, ai = m.d.ai, L = this.L; m.cd -= dt;
    if (m.mods.length) { m.modT -= dt; if (m.modT <= 0 && D < 18) { m.modT = R.range(3.5, 5.5); if (m.mods.includes('ice')) { const o = R() * TAU; for (let k = 0; k < 8; k++) this.addProj({ x: m.x, z: m.z, a: o + k / 8 * TAU, sp: 9, r: .45, life: 2, dmg: m.dmg * .8, type: 'cold', team: 1, src: m, model: 'bolt' }); } if (m.mods.includes('storm')) for (let k = 0; k < 3; k++) this.addArea({ shape: 'circle', x: p.x + R.range(-4, 4) * (k ? 1 : .2), z: p.z + R.range(-4, 4) * (k ? 1 : .2), r: 2, delay: 1 + k * .2, dmg: m.dmg, type: 'light', team: 1, boom: 1, sky: 1 }); if (m.mods.includes('pois')) this.addArea({ shape: 'circle', x: m.x, z: m.z, r: 2.6, delay: .6, dur: 5, tick: .5, dmg: m.dmg * .3, type: 'pois', team: 1, fx: 'poison' }); if (m.mods.includes('tele') && D > 4) { const a = R() * TAU, x = p.x + Math.sin(a) * 2.5, z = p.z + Math.cos(a) * 2.5; if (L.free(x, z, .5, p.y)) { this.ev('blink', { x: m.x, z: m.z, x2: x, z2: z }); m.x = x; m.z = z; m.y = p.y; m.cd = .5; } } } }
    if (m.dash) { const q = m.dash; q.t -= dt; L.move(m, Math.sin(q.a) * q.sp * dt, Math.cos(q.a) * q.sp * dt, .5); if (!q.hit && D < m.r + 1.2 && Math.abs(p.y - m.y) < 1.5) { q.hit = true; this.hurt(m.dmg * 1.3, m.d.type, false, m); } if (q.t <= 0) { m.dash = null; m.cd = 1.6; } return; }
    if (m.jump) { const q = m.jump; q.t += dt; const k = Math.min(1, q.t / q.T); m.x = lerp(q.x, q.tx, k); m.z = lerp(q.z, q.tz, k); m.y = lerp(q.y, L.hAt(q.tx, q.tz), k) + Math.sin(k * Math.PI) * 2.6; if (k >= 1) { m.jump = null; m.y = L.hAt(m.x, m.z); m.cd = 1.4; } return; }
    if (m.act) { const a = m.act; a.t += dt * (m.st.chill > 0 ? .65 : 1); if (!a.done && a.t >= a.at) { a.done = true; a.f(); } if (a.t >= a.T) { m.act = null; m.anim = { s: 'idle', t: 0, T: 1 }; } return; }
    const rg = 1.5 + m.r, face = () => { m.rot = lerpA(m.rot, angTo(m, p), dt * 8); }, idle = () => { face(); if (m.anim.s === 'run') m.anim = { s: 'idle', t: 0, T: 1 }; }; const sameY = Math.abs(p.y - m.y) < 1.5;
    const melee = (r = rg, T = .75) => { if (D < r && sameY) { if (m.cd <= 0) { m.rot = angTo(m, p); this.begin(m, 'atk', T, () => { this.strike(m, r + .6, 1.8); this.snd('swing'); }); m.cd = T + R.range(.5, 1); } else idle(); return true; } return false; };
    switch (ai) {
      case 'melee': if (!melee()) this.step(m, p.x, p.z, m.spd, dt); break;
      case 'swarm': if (!melee(rg, .5)) this.step(m, p.x, p.z, m.spd, dt); break;
      case 'ranged': { const see = L.shot(m.x, m.z, p.x, p.z); if (D < 13 && see) { if (m.cd <= 0) { m.rot = angTo(m, p); const el = m.el; this.begin(m, 'shoot', .9, () => { this.shootAt(m, { sp: 14 }); if (el) { this.shootAt(m, { off: .22 }); this.shootAt(m, { off: -.22 }); } }); m.cd = R.range(1.8, 2.6); } else if (D < 5) { const a = angTo(p, m); m.rot = a; if (m.anim.s !== 'run') m.anim = { s: 'run', t: 0, T: 1 }; if (!L.move(m, Math.sin(a) * m.spd * .8 * dt, Math.cos(a) * m.spd * .8 * dt)) idle(); } else idle(); } else this.step(m, p.x, p.z, m.spd, dt); break; }
      case 'caster': if (D < 14 && L.shot(m.x, m.z, p.x, p.z)) { if (m.cd <= 0) { m.rot = angTo(m, p); if (R.chance(.5)) this.begin(m, 'cast', 1, () => { for (const o of [-.25, 0, .25]) this.shootAt(m, { off: o, sp: 10, mult: .75 }); }); else this.begin(m, 'cast', 1, () => { this.addArea({ shape: 'circle', x: p.x, z: p.z, r: 2.6, delay: 1, dmg: m.dmg * 1.5, type: m.d.type, team: 1, boom: 1, src: m }); }, .3); m.cd = R.range(2.4, 3.4); } else idle(); } else this.step(m, p.x, p.z, m.spd, dt); break;
      case 'heal': { if (m.cd <= 0 && D < 16) { const w = this.near(m.x, m.z, 9).filter(o => o !== m && !o.boss && o.hp < o.mhp * .8).sort((a, b) => a.hp / a.mhp - b.hp / b.mhp)[0]; if (w) { this.begin(m, 'cast', 1, () => { if (w.hp > 0) { w.hp = Math.min(w.mhp, w.hp + w.mhp * (w.named ? .025 : w.el ? .07 : .3)); this.ev('arc', { x: m.x, z: m.z, x2: w.x, z2: w.z, type: 'pois' }); } }); m.cd = 3; break; } else if (L.shot(m.x, m.z, p.x, p.z)) { this.begin(m, 'cast', .9, () => this.shootAt(m, { sp: 11, home: .8 })); m.cd = 2.2; break; } } if (D > 11) this.step(m, p.x, p.z, m.spd, dt); else idle(); break; }
      case 'charge': if (m.cd <= 0 && D > 4 && D < 13 && sameY && L.line(m.x, m.z, p.x, p.z, .5)) { const a = angTo(m, p); m.rot = a; const len = Math.min(14, D + 4); this.addArea({ shape: 'line', x: m.x, z: m.z, ang: a, len, w: m.r * 2 + .8, delay: .75, dmg: 0, tele: 1, type: m.d.type, team: 1 }); this.begin(m, 'roar', .8, () => { m.dash = { a, sp: 19, t: len / 19 }; m.act = null; m.anim = { s: 'run', t: 0, T: 1 }; }, .95); m.cd = 4.5; } else if (!melee(rg + .3, .9)) this.step(m, p.x, p.z, m.spd, dt); break;
      case 'leap': if (m.cd <= 0 && D > 4.5 && D < 11) { const x = p.x, z = p.z; if (L.free(x, z, .5, L.hAt(x, z))) { m.rot = angTo(m, p); this.addArea({ shape: 'circle', x, z, r: 1.9, delay: .75, dmg: m.dmg * 1.2, type: m.d.type, team: 1, src: m }); m.jump = { t: -.2, T: .55, x: m.x, z: m.z, y: m.y, tx: x, tz: z }; m.anim = { s: 'leap', t: 0, T: .75 }; m.cd = 4; break; } } if (!melee()) this.step(m, p.x, p.z, m.spd, dt); break;
      case 'slam': if (D < rg + 1.4 && sameY && m.cd <= 0) { const a = angTo(m, p); m.rot = a; const x = m.x + Math.sin(a) * 2.4, z = m.z + Math.cos(a) * 2.4; this.addArea({ shape: 'circle', x, z, r: 3.1, delay: .95, dmg: m.dmg * 1.35, type: m.d.type, team: 1, boom: 1, src: m, stun: .3 }); this.begin(m, 'slam', 1.4, () => { this.ev('shake', { a: .25 }); }, .68); m.cd = 2.4; } else if (D < rg + .6) idle(); else this.step(m, p.x, p.z, m.spd, dt); break;
      case 'explode': if (D < 2.4) { m.st.stun = 9; m.anim = { s: 'roar', t: 0, T: .8 }; this.addArea({ shape: 'circle', x: m.x, z: m.z, r: 3.2, delay: .8, dmg: m.dmg, type: m.d.type, team: 1, boom: 1 }); this.later.push({ t: .8, f: () => { if (m.hp > 0) this.kill(m); } }); } else this.step(m, p.x, p.z, m.spd, dt); break;
      case 'blink': if (m.cd <= 0 && D > 5 && D < 14) { const a = p.rot + Math.PI + R.range(-.6, .6), x = p.x + Math.sin(a) * 2, z = p.z + Math.cos(a) * 2; if (L.free(x, z, .5, p.y)) { this.ev('blink', { x: m.x, z: m.z, x2: x, z2: z }); m.x = x; m.z = z; m.y = L.hAt(x, z); m.cd = .45; break; } } if (!melee(rg, .7)) this.step(m, p.x, p.z, m.spd, dt); break;
    }
  }
  updBoss(m, dt) {
    const p = this.p, L = this.L; if (!m.awake || p.dead) { return; }
    if (m.dash) { const q = m.dash; q.t -= dt; L.move(m, Math.sin(q.a) * q.sp * dt, Math.cos(q.a) * q.sp * dt, .7); if (!q.hit && d2(m, p) < m.r + 1.3) { q.hit = true; this.hurt(m.dmg * 1.5, m.d.type, false, m); } if (q.t <= 0) m.dash = null; }
    if (m.jump) { const q = m.jump; q.t += dt; const k = clamp(q.t / q.T, 0, 1); m.x = lerp(q.x, q.tx, k); m.z = lerp(q.z, q.tz, k); m.y = L.hAt(q.tx, q.tz, m.y) + Math.sin(k * Math.PI) * 5; if (k >= 1) { m.jump = null; m.y = L.hAt(m.x, m.z); } }
    if (m.clone) { m.life -= dt; if (m.life <= 0) { this.kill(m); return; } } if (m.chase && !m.dash && !m.jump) { const D = d2(m, p); if (D > m.r + 2.2) this.step(m, p.x, p.z, m.spd * (1 + m.ph * .08), dt); else { m.rot = lerpA(m.rot, angTo(m, p), dt * 6); if (m.anim.s === 'run') m.anim = { s: 'idle', t: 0, T: 1 }; } } else if (m.face) m.rot = lerpA(m.rot, angTo(m, p), dt * 5);
    m.wait -= dt; let g = 0; while (m.wait <= 0 && m.co && g++ < 20) { const r = m.co.next(); if (r.done) break; m.wait += r.value || .01; }
    if (m.co2 && !m.inv) { m.wait2 -= dt; if (m.wait2 <= 0) { const r = m.co2.next(); m.wait2 = r.done ? 1e9 : r.value || .05; } }
  }
  updAllies(dt) {
    const p = this.p; for (let i = this.allies.length - 1; i >= 0; i--) {
      const m = this.allies[i]; m.life -= dt; if (m.stomper && m.tg && m.tg.hp > 0 && (m.stT = (m.stT == null ? 1 : m.stT) - dt) <= 0 && d2(m, m.tg) < 7) { m.stT = 3; m.anim = { s: 'slam', t: 0, T: .9 }; const Q = m; this.later.push({ t: .45, f: () => effect(this, { do: 'stomp', type: Q.type, m: .8, r: 6 }, Q.x, Q.z, { m: Q.dm }) }); } m.anim.t += dt; if (m.life <= 0) { this.ev('spawn', { x: m.x, z: m.z, type: 'pois' }); this.allies.splice(i, 1); continue; } m.cd -= dt; if (d2(m, p) > 24) { m.x = p.x; m.z = p.z; m.y = p.y; } let t = m.tg; m.tt = (m.tt || 0) - dt; if (!t || t.hp <= 0 || m.tt <= 0) { m.tt = .5; t = null; let bd = 1e9; for (const o of this.near(p.x, p.z, 15)) if (o.def !== 'urn' && !o.inv) { const q = d2(o, m); if (q < bd && (o.awake || q < 9)) { bd = q; t = o; } } m.tg = t; }
      const go = (tx, tz) => { const a = Math.atan2(tx - m.x, tz - m.z); m.rot = lerpA(m.rot, a, dt * 10); if (!this.L.move(m, Math.sin(a) * m.spd * dt, Math.cos(a) * m.spd * dt, .3) && (m.stk = (m.stk || 0) + dt) > 1) { m.stk = 0; m.x = p.x; m.z = p.z; m.y = p.y; } if (m.anim.s !== 'run') m.anim = { s: 'run', t: 0, T: 1 }; };
      if (m.anim.s === 'atk' && m.anim.t < m.anim.T) continue; if (t) { if (d2(m, t) < m.r + t.r + 1) { m.rot = angTo(m, t); if (m.cd <= 0) { m.cd = m.unit === 'guard' ? 1.1 : .8; m.anim = { s: 'atk', t: 0, T: .5 }; const g = m.unit === 'guard' || m.leg; this.later.push({ t: .25, f: () => { if (g) { const gr = m.unit === 'guard' ? 3.4 : 2.4; if (m.unit === 'guard' || R.chance(.35)) this.ev('nova', { x: t.x, z: t.z, r: gr, type: m.type }); for (const o of this.near(t.x, t.z, gr)) this.hitMob(o, m.dm, m.type, { minion: 1, proc: 1 }); } else if (t.hp > 0) this.hitMob(t, m.dm, m.type, { minion: 1, proc: 1 }); } }); } else if (m.anim.s === 'run') m.anim = { s: 'idle', t: 0, T: 1 }; } else go(t.x, t.z); } else if (d2(m, p) > 3.5) go(p.x, p.z); else if (m.anim.s !== 'idle') m.anim = { s: 'idle', t: 0, T: 1 };
    }
  }
  updProjs(dt) {
    const p = this.p, L = this.L, PR = this.projs; for (let i = PR.length - 1; i >= 0; i--) {
      if (this.projs !== PR) return; const q = PR[i]; if (!q) continue; q.t += dt; let kill = q.t > q.life;
      if (q.home) { let t = null; if (q.team) t = p; else { let bd = 9; for (const m of this.near(q.x, q.z, 8)) if (m.def !== 'urn' && !q.hit.has(m)) { const D = d2(m, q); if (D < bd) { bd = D; t = m; } } } if (t) { const a = Math.atan2(q.vx, q.vz), b = angTo(q, t), n = a + clamp(angDiff(a, b), -q.home * dt * 2, q.home * dt * 2), sp = q.sp; q.vx = Math.sin(n) * sp; q.vz = Math.cos(n) * sp; } }
      q.x += q.vx * dt; q.z += q.vz * dt; const c = L.i(q.x, q.z); if (c < 0) kill = true; else if (L.flag[c]) { const h = L.hAtI(c, q.x, q.z); if (L.solid(c, q.x, q.z) && !q.ghost) kill = true; else if (h > q.y + .75 && !q.ghost) kill = true; else q.y = lerp(q.y, h + 1.1, dt * 10); }
      if (!kill) { if (q.team === 0) { for (const m of this.near(q.x, q.z, q.r)) if (!q.hit.has(m) && Math.abs(m.y - q.y) < 3.4) { q.hit.add(m); if (q.explode) { kill = true; break; } this.hitMob(m, q.dm, q.type, { proc: q.proc, knock: q.kn || .4, freeze: q.fz, stun: q.stun, quiet: q.proc }); if (m.def !== 'urn' && q.pierce-- <= 0) { kill = true; break; } } } else if (!p.dead && hyp(p.x - q.x, p.z - q.z) < q.r + p.r && Math.abs(p.y + 1 - q.y) < 1.8 && !q.hit.has(p)) { if (p.inv > 0) { q.hit.add(p); } else { this.hurt(q.dmg, q.type, false, q.src); if (q.stay) { q.hit.add(p); this.later.push({ t: .7, f: () => q.hit.delete(p) }); } else kill = true; } } }
      if (kill) { if (q.explode) { this.ev('nova', { x: q.x, z: q.z, r: q.explode, type: q.type }); this.snd('boom'); for (const m of this.near(q.x, q.z, q.explode)) this.hitMob(m, q.dm, q.type, { knock: 1, proc: q.proc }); if (q.pool) this.addArea({ shape: 'circle', x: q.x, z: q.z, r: q.explode * .85, delay: .1, dur: 2.5, tick: .5, dm: q.dm * q.pool, type: q.type, team: 0, fx: 'burn', pr: 1 }); if (q.split) { const o = R() * TAU; for (let k = 0; k < q.split; k++) this.addProj({ x: q.x, z: q.z, a: o + k / q.split * TAU, sp: 13, r: .4, life: .5, dm: q.dm * .28, type: q.type, team: 0, model: q.model, explode: q.explode * .75, proc: 1 }); } } else this.ev('spark', { x: q.x, z: q.z, y: q.y, type: q.type }); const k = PR.indexOf(q); if (k >= 0) PR.splice(k, 1); }
    }
  }
  inArea(a, x, z, r) {
    const dx = x - a.x, dz = z - a.z, D = hyp(dx, dz); switch (a.shape) {
      case 'circle': return D < a.r + r; case 'ring': return D < a.r + r && D > a.r - a.w - r; case 'donut': return D < a.r + r && D > a.r2; case 'cone': return D < a.r + r && (D < r || Math.abs(angDiff(a.ang, Math.atan2(dx, dz))) < a.arc / 2 + r / Math.max(D, 1));
      case 'line': { const s = Math.sin(a.ang), c = Math.cos(a.ang), l = dx * s + dz * c, w = Math.abs(dx * c - dz * s); return l > -r && l < a.len + r && w < a.w / 2 + r; } case 'safe': return D < a.r && !a.safe.some(q => hyp(x - q.x, z - q.z) < q.r); } return false;
  }
  updAreas(dt) {
    const p = this.p; for (let i = this.areas.length - 1; i >= 0; i--) {
      const a = this.areas[i]; if (!a) continue; if (a.trap) { a.life -= dt; a.arm = (a.arm || 0) + dt; if (a.life <= 0) { this.areas.splice(i, 1); continue; } if (a.arm > a.delay && this.near(a.x, a.z, a.trap).some(m => m.def !== 'urn')) { a.trap = 0; a.t = a.delay; this.ev('nova', { x: a.x, z: a.z, r: a.r, type: a.type }); this.snd('boom'); for (const m of this.near(a.x, a.z, a.r)) this.hitMob(m, a.dm * a.burst, a.type); if (a.heads) effect(this, { do: 'souls', type: a.type, n: a.heads, m: .8 }, a.x, a.z, { m: a.hm }); a.dm *= .45; } else continue; }
      a.t += dt; if (a.t < a.delay) continue; if (a.src && a.src.hp <= 0 && !a.lit && a.shape !== 'circle') { this.areas.splice(i, 1); continue; } if (!a.lit) { a.lit = true; if (a.boom) { this.ev('nova', { x: a.x, z: a.z, r: a.r, type: a.type, sky: a.sky }); this.snd('boom'); } else if (a.team === 1 && !a.tele) this.ev('flash', { a }); if (a.onFire) a.onFire(a); }
      if (a.tele) { this.areas.splice(i, 1); continue; } if (a.rotV) a.ang += a.rotV * dt; if (a.grow) a.r += a.grow * dt; if (a.fol) { a.x = a.fol.x; a.z = a.fol.z; } if (a.pull && !p.dead && d2(a, p) < a.r) { const g = angTo(p, a), D = d2(a, p); if (D > 1.5 && p.inv <= 0) this.L.move(p, Math.sin(g) * a.pull * dt, Math.cos(g) * a.pull * dt); }
      const once = !a.dur || a.grow || a.one, apply = () => { if (a.team === 0) { for (const m of this.mobs) if (m.hp > 0 && !m.hide && Math.abs(m.x - a.x) < 14 && this.inArea(a, m.x, m.z, m.r * .7)) { if (a.curse && m.def !== 'urn') m.st.curse = 1; this.hitMob(m, a.dm, a.type, { stun: a.stun, quiet: !!a.dur, proc: a.pr || !!a.dur && R.chance(.7) }); } } else if (!p.dead && !(once && a.hit.has(p)) && this.inArea(a, p.x, p.z, p.r * .5)) { if (p.inv > 0) { if (a.grow) a.hit.add(p); return; } if (once) a.hit.add(p); if (a.dmg) this.hurt(a.dmg, a.type, false, a.src); if (a.slow) p.slow = .6; if (a.stun) p.stun = Math.max(p.stun || 0, a.stun); } };
      if (a.grow || a.one) apply(); else { a.k -= dt; if (a.k <= 0) { a.k += a.tick; apply(); } } if (a.t >= a.delay + a.dur) { const k = this.areas.indexOf(a); if (k >= 0) this.areas.splice(k, 1); }
    }
  }
}
const L0 = (w) => w.L.start;
const at = (L, r) => { const p = L.rndIn(r, R, 2); return [p.x, p.z]; };
export const lerpA = (a, b, t) => a + angDiff(a, b) * Math.min(1, t);
