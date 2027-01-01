// created by Samuel 24.12.2026
// edited by Samuel 31.12.2026
// ===== Herná logika (bez grafiky, beží aj v Node) =====
import { dropSpot } from './veci.js'; import { vybuch, zasah, hod, krok, padaj } from './let.js';
import { R, TAU, clamp, lerp, hyp, d2, angTo, angDiff } from './util.js';
import { cesta, klSpent, klCost, KMAX, CESTA, hnev, hnevTik, hnevMin, fireTrieda, predTriedou, odvetaTik, blok, triedaTik, poZasahu, poSmrti, spojSila, ranaTriedy, zrusTriedu, SPOJ, SJC, spoj } from './triedy.js'; import { odchod } from './triedy.js'; import { vlciSila, korist, celuste } from './lovkyna.js'; import { hodinyV } from './mag.js'; import { mrtviSila } from './knaz.js'; import { podm, podmSila, branim, dych } from './pasivky.js'; import { CLASSES, MOBS, BOSSES, ZONES, ACTS, NODES, ELITE, NAMED, STATS } from './data.js';
import { CELL, branaBox } from './level.js'; import { genIsland, regOf } from './ostrov.js'; import { placeTasks } from './prekazky.js'; import { placeQuests } from './ulohy.js';
import * as I from './items.js';
import { skillOf, skHit, skKill, projMove, projHit, projEnd, areaTick, fence, trail, fxOf, PF } from './mechaniky.js'; import { EMPTY, COST, PMAX, XR, XP_, ER, spent, tpFree, TREE } from './strom.js'; import { bossBrain, bossEnv } from './boss.js'; import { effect, spikes } from './efekty.js';
// po úrovni K (koniec prvej kampane) rastie svet miernejšie, inak by čísla ušli
const K = I.K; export const HP = (l) => { const a = Math.min(l, K); return 29.5 * (1 + .36 * (a - 1)) * Math.pow(1.19, a - 1) * (1 + clamp((l - 3) * .03, 0, .9)) * I.grow(l) * Math.pow(Math.max(1, l / K), 1.1); };
export const DM = (l) => 9.5 * Math.pow(1.132, Math.min(l, K) - 1) * Math.pow(Math.max(1, l / K), 1.6);
export const XP = (l) => 10 * Math.pow(1.15, l - 1);
export const need = (l) => Math.round(XP(l) * Math.min(125, 16 + l * 14));
export const MAXL = 200, MAXR = 20, MAXNG = 5, INF = 25;
// každý ďalší priechod: život, poškodenie, tempo príšer a bohov
export const NGX = (n) => { n = Math.min(MAXNG, n || 0); return { hp: [1, 1.4, 2.7, 4.8, 7.5, 11][n], dmg: [1, 1.35, 4, 6, 6.2, 6.4][n], lee: .22 / (1 + .2 * n), spd: 1 + .04 * n, tempo: 1 + .07 * n, bhp: [1, 1.7, 4.6, 11, 18, 28][n] }; };
export const maxRank = (h) => MAXR + 2 * Math.min(MAXNG, h.ng || 0);
let ID = 1;
// hustota príšer: s každou zónou o niečo viac, vo Večnom cykle ešte viac
// miesta úloh a pokladov, ktoré od začiatku stráži skupina príšer
const STRAZE = ['wheel', 'tomb', 'pillar', 'mirror', 'fire', 'relic', 'gold', 'majak', 'bylina', 'hrom', 'ventil', 'hodiny'];
export const NEAR = 130, MID = 210, WEAK = ['skel', 'scarab', 'hyena']; // okruh mierneho začiatku okolo mesta
export const DENS = (w) => Math.min(1.7, 1 + (w.z || 0) * .05 + Math.max(0, (w.lvl || 0) - 32) * .01);
export function newHero(name, cls) {
  const h = { v: 1, name, cls, lvl: 1, xp: 0, gold: 40, ess: 0, sp: 0, pp: 0, ranks: CLASSES[cls].skills.map((_, i) => i < 2 ? 1 : 0), bar: [0, 1, 2, 3, 4, 5, 6], kl: [0, 0, 0, 0], sv: CLASSES[cls].sv || 0, nodes: [0], inv: [], eq: {}, stash: [], boons: [], wps: {}, seals: {}, relics: {}, done: [], ng: 0, time: 0, kills: 0, deaths: 0, seed: R.int(1, 1e8), act: 0, seen: {}, bossT: {}, tr: {}, inf: {}, ngm: 0 };
  h.eq.weapon = I.makeItem(cls, 1, 0, 0, 'weapon'); h.eq.chest = I.makeItem(cls, 1, 0, 0, 'chest'); return h;
}
export class Game {
  constructor(hero) {
    if (hero.ng > MAXNG) { hero.again = (hero.again || 0) + hero.ng - MAXNG; for (const k of Object.keys(hero.relics)) if (k.endsWith('_' + hero.ng)) { hero.relics[k.replace(/_\d+$/, '_' + MAXNG)] = 1; delete hero.relics[k]; } hero.ng = MAXNG; }
    hero.ng = hero.ng || 0; // staršie uloženia toto pole nemajú
    hero.tr = hero.tr || {}; hero.inf = hero.inf || {}; hero.ngm = Math.max(hero.ngm || 0, hero.ng || 0); this.X = NGX(hero.ng); this._sk = null; this.lb = 0;
    this.hero = hero; this.evs = []; this.prerob(); this.time = 0; this.zc = {}; this.useKind = {}; this._bus = {}; this.buffs = []; this.cnt = {}; this.inp = { dir: null, aim: { x: 0, z: 0 }, use: [], roll: false };
    this.p = { id: 0, x: 0, z: 0, y: 0, rot: 0, r: .5, hp: 1, mp: 1, cds: CLASSES[hero.cls].skills.map(() => 0), fl: 3, fm: 3, flc: 0, fmc: 0, anim: { s: 'idle', t: 0, T: 1 }, statuses: {}, ch: {}, cdT: [] };
    this.recalc(); this.p.hp = this.st.mhp; this.p.mp = this.st.mmp;
  }
  // staršie uloženia: keď sa schopnosti triedy zmenili, všetky body sa zadarmo vrátia
  prerob() {
    const h = this.hero, C = CLASSES[h.cls], N = C.skills.length; h.kl = h.kl || [0, 0, 0, 0]; h.sj = h.sj || (SPOJ[h.cls] || []).map(() => 0); if (!h.bar) h.bar = [0, 1, 2, 3, 4, 5, 6]; if ((h.sv || 0) === (C.sv || 0) && h.ranks.length === N) return;
    h.sp += h.ranks.reduce((a, b) => a + b, 0) - 2; h.ranks = C.skills.map((_, i) => i < 2 ? 1 : 0); h.pp += h.nodes.length - 1; for (const k in h.inf) h.pp += h.inf[k]; h.nodes = [0]; h.inf = {}; h.tr = {}; h.kl = [0, 0, 0, 0]; h.sj = h.sj.map(() => 0); h.bar = [0, 1, 2, 3, 4, 5, 6]; h.sv = C.sv || 0; this.msg('Schopnosti sa zmenili. Všetky body máš späť.', '#8fdcff');
  }
  ev(t, d = {}) { d.t = t; if (t === 'nova') vybuch(this, d); if (this.evs.length < 900) this.evs.push(d); }
  snd(n) { this.ev('snd', { n }); }
  msg(txt, col) { this.ev('msg', { txt, col }); }
  // ---------- štatistiky ----------
  recalc() {
    const h = this.hero, b = {}; for (const k in STATS) b[k] = 0; const add = (o, m = 1) => { for (const k in o) b[k] = (b[k] || 0) + o[k] * m; };
    let wmin = 2, wmax = 4, arm = 0; this.procs = [];
    for (const s in h.eq) { const it = h.eq[s]; if (!it) continue; const u = I.upMul(it); add(it.bag, u); if (it.dmin) { wmin = it.dmin * u; wmax = it.dmax * u; } if (it.arm) arm += it.arm * u; this.procs.push(...I.procs(it)); }
    for (const n of h.nodes) { add(NODES[n].bag); if (NODES[n].proc) this.procs.push(NODES[n].proc); } for (const k in h.inf) add(NODES[k].bag, h.inf[k]);
    const K = cesta(h, add); for (const [g, i] of h.boons) add(BOSSES[g].boons[i][1]);
    for (const f of this.buffs) if (f.bag) add(f.bag);
    const C = CLASSES[h.cls], l = h.lvl;
    const s = { b, k: K, wmin: wmin + b.add, wmax: wmax + b.add };
    s.mhp = Math.round((85 + 15 * (l - 1) + b.hp) * C.hp * (1 + b.hpp / 100)); s.mmp = Math.round((60 + 4 * l + b.mp) * C.mp * (1 + b.mpp / 100));
    s.hpr = (1 + l * .25 + b.hpr) * 1; s.mpr = (3 + l * .12) * C.mp + b.mpr; s.arm = (arm + b.arm) * C.arm * (1 + b.armp / 100);
    s.mit = clamp(s.arm / (s.arm + 80 + 36 * l), 0, .65); s.crit = 5 + b.crit; s.critd = 1.5 + b.critd / 100; if (s.crit > 100) { s.critd += (s.crit - 100) / 100; s.crit = 100; } s.as = 1 + Math.min(220, b.as) / 100; s.ms = 7.4 * (1 + Math.min(60, b.ms) / 100);
    s.res = {}; for (const k of ['fire', 'cold', 'light', 'pois']) s.res[k] = clamp(b.res + b['r' + k], -50, 75);
    s.dr = clamp(b.dr, -50, 60) / 100; s.evade = Math.min(45, b.evade); s.cdr = 1 - Math.min(60, b.cdr) / 100; s.aoe = 1 + Math.min(100, b.aoe) / 100; s.titan = this.buffs.some(f => f.titan);
    this.st = s; const P = this.p; P.hp = Math.min(P.hp, s.mhp); P.mp = Math.min(P.mp, s.mmp);
  }
  rank(i) { const r = this.hero.ranks[i]; return r ? Math.round((r + this.st.b.sk) * 100) / 100 : 0; }
  skill(i) { return skillOf(this, i); }
  // ---------- stromy schopností ----------
  tree(i) { const t = this.hero.tr; return t[i] || EMPTY(); }
  tp() { return tpFree(this.hero); }
  // prečo sa uzol nedá odomknúť: '' = dá sa, 'have' = už ho máš, inak dôvod
  trWhy(i, n) {
    const t = this.tree(i), r = this.rank(i), f = this.tp(), k = +n[1]; if (!r) return 'learn'; let c = 1;
    if (n[0] === 'f') { const v = +n[2]; if (t.u[k] > v) return 'have'; if (t.u[k] < v) return 'prev'; c = [COST.f, COST.u1, COST.u2][v]; } else if (n[0] === 'e') { if (t.b[k]) return 'have'; if (r < ER) return 'r5'; c = COST.e; } else if (n[0] === 'p') { if (t.p[k] >= PMAX) return 'have'; c = COST.p; } else if (n[0] === 'c') { const v = +n[2], z = (t.c || [])[k] || 0; if (z > v || !TREE[CLASSES[this.hero.cls].skills[i].id].ch) return 'have'; if (z < v) return 'prev'; c = COST.c(v); } else { if (t.x) return 'have'; if (r < XR) return 'r15'; if (spent(t) < XP_) return 'p10'; c = COST.x; } return f < c ? 'pts' : '';
  }
  trTake(i, n) { if (this.trWhy(i, n)) { this.snd('err'); return false; } const t = this.hero.tr[i] = this.tree(i), k = +n[1]; if (n[0] === 'f') { t.u[k] = +n[2] + 1; if (n[2] === '0') t.f = k; } else if (n[0] === 'e') { t.b[k] = 1; t.e = k; } else if (n[0] === 'p') t.p[k]++; else if (n[0] === 'c') { t.c = t.c || [0, 0]; t.c[k]++; } else t.x = 1; this.chFix(i); this.snd('node'); return true; }
  trPick(i, n) { const t = this.tree(i), k = +n[1]; if (n[0] === 'f' && t.u[k]) t.f = t.f === k ? -1 : k; else if (n[0] === 'e' && t.b[k]) t.e = t.e === k ? -1 : k; else return false; this.chFix(i); this.snd('ui'); return true; }
  trReset(i) { const c = this.trCost(); if (!spent(this.tree(i)) || this.hero.gold < c) { this.snd('err'); return false; } this.hero.gold -= c; delete this.hero.tr[i]; this.chFix(i); this.snd('node'); return true; }
  trCost() { return this.hero.lvl * 8; }
  // ---------- cesta triedy a lišta ----------
  klWhy(b) { const v = this.hero.kl[b]; return !CESTA[this.hero.cls] || v >= KMAX ? 'have' : this.tp() < klCost(v) ? 'pts' : ''; }
  klTake(b) { if (this.klWhy(b)) { this.snd('err'); return false; } this.hero.kl[b]++; this.recalc(); this.snd('node'); return true; }
  klUnWhy(b) { return !this.hero.kl[b] ? 'none' : this.hero.gold < this.undoCost() ? 'gold' : ''; }
  klUntake(b) { if (this.klUnWhy(b)) { this.snd('err'); return false; } this.hero.gold -= this.undoCost(); this.hero.kl[b]--; this.recalc(); this.snd('ui'); return true; }
  // spojenie dvoch schopností: obe musia byť naučené
  sjWhy(k) { const h = this.hero, q = (SPOJ[h.cls] || [])[k]; return !q || h.sj[k] ? 'have' : !h.ranks[q.a] || !h.ranks[q.b] ? 'obe' : this.tp() < SJC ? 'pts' : ''; }
  sjTake(k) { if (this.sjWhy(k)) { this.snd('err'); return false; } this.hero.sj[k] = 1; this.snd('node'); return true; }
  sjUnWhy(k) { return !this.hero.sj[k] ? 'none' : this.hero.gold < this.undoCost() ? 'gold' : ''; }
  sjUntake(k) { if (this.sjUnWhy(k)) { this.snd('err'); return false; } this.hero.gold -= this.undoCost(); this.hero.sj[k] = 0; this.snd('ui'); return true; }
  // schopnosť i na miesto k; ak už na lište je, miesta sa vymenia. Miesto 0 patrí základnému útoku.
  setBar(i, k) { const b = this.hero.bar, o = b.indexOf(i); if (!i || !k || k > 6 || o === k || !this.hero.ranks[i]) return false; if (o >= 0) b[o] = b[k]; b[k] = i; this.snd('ui'); this.ev('lista'); return true; }
  // ---------- odoberanie po jednom ----------
  // f urobí zmenu; čo pri nej zaspí, to sa ohlási (a čo sa medzitým zobudilo, sa už nehlási)
  slept(f) {
    const a = new Set(this.sleepers().map(String)), r = f(), b = this.sleepers(), B = new Set(b.map(String)), E = this.evs; for (let i = E.length - 1; i >= 0; i--) if (E[i].slp && !B.has(E[i].slp)) E.splice(i, 1);
    for (const q of b) if (!a.has(String(q))) this.ev('msg', { txt: [q[1] === 'x' ? '{0}: vrchol stromu zaspal, treba úroveň {1}' : '{0}: živel zaspal, treba úroveň {1}', CLASSES[this.hero.cls].skills[q[0]].name, q[1] === 'x' ? XR : ER], col: '#ffb07a', slp: String(q) }); return r;
  }
  undoCost() { return Math.ceil(this.hero.lvl / 2); }
  trBack(n) { return n[0] === 'f' ? [COST.f, COST.u1, COST.u2][+n[2]] : n[0] === 'c' ? COST.c(+n[2]) : COST[n[0]]; }
  trUnWhy(i, n) {
    const t = this.tree(i), k = +n[1];
    if (n[0] === 'f') { const v = +n[2]; if (t.u[k] <= v) return 'none'; if (t.u[k] > v + 1) return 'next'; } else if (n[0] === 'e') { if (!t.b[k]) return 'none'; } else if (n[0] === 'p') { if (!t.p[k]) return 'none'; } else if (n[0] === 'c') { const v = +n[2], z = (t.c || [])[k] || 0; if (z <= v) return 'none'; if (z > v + 1) return 'nextc'; } else if (!t.x) return 'none';
    if (t.x && n[0] !== 'x' && spent(t) - COST.x - this.trBack(n) < XP_) return 'top'; return this.hero.gold < this.undoCost() ? 'gold' : '';
  }
  trUntake(i, n) {
    if (this.trUnWhy(i, n)) { this.snd('err'); return false; } const t = this.hero.tr[i], k = +n[1]; this.hero.gold -= this.undoCost();
    if (n[0] === 'f') { t.u[k]--; if (!t.u[k] && t.f === k) t.f = t.u.findIndex(v => v > 0); } else if (n[0] === 'e') { t.b[k] = 0; if (t.e === k) t.e = t.b.findIndex(v => v > 0); } else if (n[0] === 'p') t.p[k]--; else if (n[0] === 'c') t.c[k]--; else t.x = 0;
    if (!spent(t)) delete this.hero.tr[i]; this.chFix(i); this.snd('ui'); return true;
  }
  // po zmene stromu ostanú minuté použitia minuté a nové sa musia najprv nabiť
  chFix(i) { const c = this.p.ch[i]; if (!c) return; const m = 1 + (this.skill(i).chg || 0); if (m > c.m && c.n >= c.m) c.t = c.T; c.m = m; c.n = Math.min(c.n, m); if (c.n < 1) this.p.cds[i] = Math.max(this.p.cds[i], c.t); }
  rankBase(i) { return i < 2 ? 1 : 0; }
  rankUnWhy(i) { const r = this.hero.ranks[i]; if (r <= this.rankBase(i)) return r ? 'base' : 'none'; if (r === 1 && spent(this.tree(i))) return 'tree'; if (r === 1 && this.hero.sj.some((v, k) => v && [SPOJ[this.hero.cls][k].a, SPOJ[this.hero.cls][k].b].includes(i))) return 'spoj'; return this.hero.gold < this.undoCost() ? 'gold' : ''; }
  rankDown(i) { if (this.rankUnWhy(i)) { this.snd('err'); return false; } const h = this.hero; h.gold -= this.undoCost(); this.slept(() => { h.ranks[i]--; h.sp++; }); this.chFix(i); this.snd('ui'); return true; }
  // hviezdy, ktoré by po odobratí hviezdy i stratili spojenie so stredom
  cutBy(i) { const h = this.hero, S = new Set(h.nodes), go = (x) => { const o = new Set([0]), q = [0]; while (q.length) for (const a of NODES[q.pop()].adj) if (a !== x && !o.has(a) && S.has(a)) { o.add(a); q.push(a); } return o; }, A = go(-1), B = go(i), l = h.nodes.filter(n => n !== i && A.has(n) && !B.has(n)); for (const k in h.inf) if (h.inf[k] > 0 && NODES[k].adj.some(a => A.has(a)) && !NODES[k].adj.some(a => B.has(a))) l.push(+k); return l; }
  nodeUnWhy(i) { const h = this.hero; if (!i) return 'mid'; if (NODES[i].t === 4 ? !(h.inf[i] > 0) : !h.nodes.includes(i)) return 'none'; if (NODES[i].t !== 4 && this.cutBy(i).length) return 'cut'; return h.gold < this.undoCost() ? 'gold' : ''; }
  untakeNode(i) { if (this.nodeUnWhy(i)) { this.snd('err'); return false; } const h = this.hero; h.gold -= this.undoCost(); h.pp++; if (NODES[i].t === 4) { if (!--h.inf[i]) delete h.inf[i]; } else h.nodes.splice(h.nodes.indexOf(i), 1); this.slept(() => this.recalc()); this.snd('ui'); return true; }
  // čo spí: [schopnosť, 'e' alebo 'x']
  sleepers() { const l = []; for (const i in this.hero.tr) { const t = this.hero.tr[i], r = this.rank(+i); if (t.x && r < XR) l.push([+i, 'x']); if (t.e >= 0 && t.b[t.e] && r < ER) l.push([+i, 'e']); } return l; }
  sleepWith(it, slot) { const h = this.hero, { hp, mp } = this.p, o = h.eq, a = this.sleepers().join('|').split('|'); h.eq = { ...o, [slot]: it }; this.recalc(); const l = this.sleepers().filter(q => !a.includes(q.join())); h.eq = o; this.recalc(); this.p.hp = hp; this.p.mp = mp; return l; }
  hitDmg(type, mult) { const s = this.st, w = (s.wmin + s.wmax) / 2; return w * mult * (1 + (s.b.dmg + (s.b[type] || 0)) / 100); }
  parts(eq) { this._part = 0; const pow = this.power(eq); return { ...this._part, pow }; }
  cmp(it, slot) { const a = this.parts(), b = this.parts({ ...this.hero.eq, [slot]: it }), q = (k) => Math.round((b[k] / a[k] - 1) * 1000) / 10; return { off: q('off'), def: q('def'), pow: q('pow') }; }
  power(eq) { // orientačná sila postavy (na porovnávanie predmetov)
    const h = this.hero, { hp, mp } = this.p, old = h.eq; if (eq) { h.eq = eq; this.recalc(); } const s = this.st, C = CLASSES[h.cls], ty = {}; for (const k of C.skills) ty[k.type] = (ty[k.type] || 0) + 1; let e = 0, n = 0; for (const k in ty) { e += s.b[k] * ty[k]; n += ty[k]; }
    const dps = (s.wmin + s.wmax) / 2 * (1 + (s.b.dmg + e / n) / 100) * (1 + s.crit / 100 * (s.critd - 1)) * s.as * (1 + s.b.cdr / 250 + s.b.aoe / 400 + s.b.sk * .06 + s.b.ls * .02) * (1 + podmSila(s.b) / 100) * (1 + this.procs.reduce((a, q) => a + (q.icd ? .13 : .06), 0));
    const r = (s.res.fire + s.res.cold + s.res.light + s.res.pois) / 400, ehp = s.mhp / (1 - s.mit) / (1 - s.dr) / (1 - r * .5) * (1 + s.evade / 100) * (1 + s.hpr / s.mhp * 6) * (1 + s.b.ms / 200) * (1 + (s.b.lowdr + s.b.bossdr) / 250 + (s.b.wind ? .12 : 0));
    this._part = { off: dps, def: ehp }; const v = dps * Math.pow(ehp, .65) * .4 * (1 + s.b.mf / 1500); if (eq) { h.eq = old; this.recalc(); this.p.hp = hp; this.p.mp = mp; } return Math.round(v);
  }
  // ---------- výbava ----------
  slotFor(it) { return it.slot === 'ring' ? (!this.hero.eq.ring1 ? 'ring1' : !this.hero.eq.ring2 ? 'ring2' : this.cmpRing(it)) : it.slot; }
  cmpRing(it) { const e = this.hero.eq; return this.power({ ...e, ring1: it }) >= this.power({ ...e, ring2: it }) ? 'ring1' : 'ring2'; }
  gain(it) { const s = this.slotFor(it), a = this.power(), b = this.power({ ...this.hero.eq, [s]: it }); return Math.round((b / a - 1) * 1000) / 10; }
  equip(it, slot) { const h = this.hero; slot = slot || this.slotFor(it); const k = h.inv.indexOf(it); if (k < 0) return; const o = h.eq[slot]; h.inv.splice(k, 1); if (o) h.inv.splice(k, 0, o); this.slept(() => { h.eq[slot] = it; this.recalc(); }); this.snd(this.zvuk(it)); this.ev('gear'); }
  // čím predmet zaznie: čepeľ, drevo a koža, šperk alebo zbroj
  zvuk(it) { const s = it.slot, w = this.hero.cls === 'war'; return s === 'weapon' ? w ? 'zbran' : 'palica' : s === 'off' && !w ? 'palica' : s === 'amulet' || s === 'ring' ? 'sperk' : 'zbroj'; }
  presun(a, b) { const E = this.hero.eq; this.slept(() => { [E[a], E[b]] = [E[b], E[a]]; this.recalc(); }); this.snd(this.zvuk(E[b])); this.ev('gear'); } // prsteň z ruky na ruku
  unequip(slot) { const h = this.hero; if (!h.eq[slot] || h.inv.length >= 48) return; h.inv.push(h.eq[slot]); this.slept(() => { h.eq[slot] = null; this.recalc(); }); this.snd('zbrojd'); this.ev('gear'); }
  sell(it) { const h = this.hero, k = h.inv.indexOf(it); if (k < 0) return; h.inv.splice(k, 1); h.gold += Math.round(I.value(it) * .5); this.snd('peniaz'); }
  salvage(it) { const h = this.hero, k = h.inv.indexOf(it); if (k < 0) return; h.inv.splice(k, 1); h.ess += I.salv(it); this.snd('smith'); }
  upgrade(it) { const c = I.upCost(it), h = this.hero; if (it.up >= 10 || h.gold < c.gold || h.ess < c.ess) { this.snd('err'); return false; } h.gold -= c.gold; h.ess -= c.ess; it.up++; this.recalc(); this.snd(this.zvuk(it)); return true; }
  reforge(it) { const c = I.reCost(it), h = this.hero; if (it.rar < 1 || it.rar > 2 || h.gold < c.gold || h.ess < c.ess) { this.snd('err'); return false; } h.gold -= c.gold; h.ess -= c.ess; I.rollAffixes(it, it.rar === 1 ? 2 : R.int(4, 5)); if (it.proc || it.procs || (it.rar === 2 && R.chance(.4))) { it.procs = null; I.addPass(it); } this.slept(() => this.recalc()); this.snd('smith'); return true; }
  restock() { const h = this.hero, a = h.act, l = Math.max(1, h.lvl); h.shop = []; for (let i = 0; i < 12; i++) { const it = I.makeItem(h.cls, l + R.int(-1, 1), a, l >= 10 && R.chance(.012) ? 5 : R.chance(.25) ? 2 : R.chance(.6) ? 1 : 0); it.price = Math.round(I.value(it) * 3); h.shop.push(it); } }
  buy(it) { const h = this.hero; if (h.gold < it.price || h.inv.length >= 48) { this.snd('err'); return false; } h.gold -= it.price; h.shop.splice(h.shop.indexOf(it), 1); delete it.price; h.inv.push(it); this.snd('peniaz'); return true; }
  gamble(slot) { const h = this.hero, c = this.gambleCost(); if (h.gold < c || h.inv.length >= 48) { this.snd('err'); return null; } h.gold -= c; const it = I.makeItem(h.cls, h.lvl + 1, h.act, h.ng && R.chance(.004 * h.ng) ? 6 : h.lvl >= 10 && R.chance(.02) ? 5 : R.chance(.06) ? 3 : R.chance(.35) ? 2 : 1, slot); h.inv.push(it); this.snd('peniaz'); return it; }
  gambleCost() { return Math.round(60 + this.hero.lvl * 28); }
  canNode(i) { const h = this.hero; if (NODES[i].t === 4) return h.pp > 0 && (h.inf[i] || 0) < INF && NODES[i].adj.some(a => h.nodes.includes(a)); return h.pp > 0 && !h.nodes.includes(i) && NODES[i].adj.some(a => h.nodes.includes(a)); }
  takeNode(i) { if (!this.canNode(i)) return false; this.hero.pp--; if (NODES[i].t === 4) this.hero.inf[i] = (this.hero.inf[i] || 0) + 1; else this.hero.nodes.push(i); this.recalc(); this.snd('node'); return true; }
  canRank(i) { const h = this.hero, s = CLASSES[h.cls].skills[i]; return h.sp > 0 && h.ranks[i] < maxRank(h) && h.lvl >= s.lvl; }
  rankUp(i) { if (!this.canRank(i)) return false; const h = this.hero; h.sp--; if (!h.ranks[i]++ && !h.bar.includes(i)) { let k = 6; while (k > 0 && h.ranks[h.bar[k]]) k--; if (k > 0) { h.bar[k] = i; this.ev('lista'); } } this.snd('node'); return true; }
  respec() { const h = this.hero, c = this.respecCost(); if (h.gold < c || h.nodes.length < 2 && !Object.keys(h.inf).length && !Object.keys(h.tr).length && !klSpent(h) && !h.sj.some(v => v) && !h.ranks.some((r, i) => r > this.rankBase(i))) { this.snd('err'); return false; } h.gold -= c; h.kl = [0, 0, 0, 0]; h.sj = h.sj.map(() => 0); h.pp += h.nodes.length - 1; h.nodes = [0]; for (const k in h.inf) h.pp += h.inf[k]; h.inf = {}; h.tr = {}; h.ranks.forEach((r, i) => { const b = i < 2 ? 1 : 0; h.sp += r - b; h.ranks[i] = b; }); this.recalc(); for (const k in this.p.ch) this.chFix(+k); this.snd('node'); return true; }
  respecCost() { return this.hero.lvl * 40; }
  addXp(n) { const h = this.hero; if (h.lvl >= MAXL) return; h.xp += Math.round(n * (1 + this.st.b.xp / 100)); while (h.xp >= need(h.lvl) && h.lvl < MAXL) { h.xp -= need(h.lvl); h.lvl++; h.sp++; h.pp++; this.recalc(); this.p.hp = this.st.mhp; this.p.mp = this.st.mmp; this.ev('lvl', { x: this.p.x, z: this.p.z, l: h.lvl }); this.snd('lvl'); } }
  // ---------- ostrov (Egypt ako otvorený svet) ----------
  on(t, f) { const l = this._bus[t] || (this._bus[t] = []); l.push(f); return () => { const k = l.indexOf(f); if (k >= 0) l.splice(k, 1); }; }
  emit(t, d = {}) { const l = this._bus[t]; if (l) for (const f of l.slice()) f(d); }
  // bezpečné miesto: mesto alebo osada na ostrove
  safe() { const w = this.w; return !!w && (w.town || !!w.open && !!this.inSite); }
  siteAt(x, z, pad = 0) { for (const s of this.L.sites || []) if (hyp(x - s.x, z - s.z2) < s.r + pad) return s; return null; }
  // svet krajiny (0 Egypt, 1 Grécko, 2 Rím), aj keď je hrdina práve inde (mapa ho ukazuje tak, ako ho má objavený)
  ostrov(act) { const k = act ? 'i' + act : 'e'; return this.zc[k] || (this.zc[k] = this.buildIsland(act)); }
  egypt() { return this.ostrov(0); }
  buildIsland(act = 0) {
    const h = this.hero, zb = act * 5, L = genIsland(h.seed % 100000 + h.ng * 7 + act * 31013, act), w = { L, open: true, z: zb, act, mobs: [], uses: [], drops: [], trig: [], name: ZONES[zb].name, lvl: this.zlvl(zb), camps: [] };
    const prev = [this.w, this.L, this.mobs]; this.w = w; this.L = L; this.mobs = w.mobs; const rnd = R;
    const q = (k, z) => L.poi.filter(p => p.kind === k && p.z === z), use = (kind, p, label, o) => { const u = this.mkUse(kind, p.x, p.z2, label, { reg: p.z, pid: p.id, ...o }); w.uses.push(u); return u; };
    const solid = (u) => { const i = L.i(u.x, u.z); if (i >= 0) u.y = L.ht[i]; return u; };
    for (let z = zb; z < zb + 5; z++) {
      for (const p of q('wp', z)) solid(use('wp', p, ['Brána: {0}', this.siteAt(p.x, p.z2, 8)?.name || ['začiatok', 'stred zóny', 'pred svätyňou'][p.n]], { wp: p.n, r: 3 }));
      for (const p of q('chest', z)) solid(use('chest', p, 'Truhlica'));
      for (const p of q('gold', z)) solid(use('chest', p, 'Zlatá truhlica', { gold: 1 }));
      for (const p of q('cursed', z)) { const u = solid(use('chest', p, 'Prekliata truhlica', { cursed: 1, r: 2.8 })); u.area = { id: -9, x: p.x, z: p.z2, hw: 4, hh: 4 }; }
      for (const p of q('relic', z)) solid(use('relic', p, 'Relikvia zabudnutých', { used: !!h.relics[z + '_' + h.ng], r: 2.8 }));
      for (const p of q('shrine', z)) solid(use('shrine', p, 'Oltár', { r: 2.6, b: R.int(0, 3) }));
    }
    const A = ACTS[act], npc = {}; for (const [n, role, model] of A.npcs) npc[role] = [n, model];
    for (const s of L.sites) {
      const sp = s.spots, at = (role, label) => { if (!sp[role] || !npc[role]) return; const c = L.near(sp[role].x, sp[role].z); if (c < 0) return; w.uses.push(solid(this.mkUse('npc', L.cx(c), L.cz(c), label || npc[role][0], { role, model: npc[role][1], r: 3, site: s.id }))); };
      const big = s.kind === 'city'; at('shop', big ? null : 'Obchodník'); if (s.kind !== 'village') at('smith', big ? null : act === 2 ? 'Kováčka' : 'Kováč'); if (big) at('story');
      if (s.kind !== 'village' && sp.stash) { const c = L.near(sp.stash.x, sp.stash.z); if (c >= 0) w.uses.push(solid(this.mkUse('stash', L.cx(c), L.cz(c), 'Truhlica', { r: 2.6, site: s.id }))); }
      { const c = L.near(s.x + 3, s.z2 + 3); if (c >= 0) w.uses.push(solid(this.mkUse('rest', L.cx(c), L.cz(c), 'Ohnisko: oddýchnuť si', { r: 2.4, site: s.id }))); }
    }
    this.fillIsland(w);
    // prieskum mapy z uloženej hry
    const seen = h.isl && h.isl['seen' + (act || '')]; if (typeof seen === 'string') unpackSeen(seen, L); this.znameMiesta(L);
    [this.w, this.L, this.mobs] = prev; return w;
  }
  // hra z verzie 3.0: kraje porazených bohov a okolie objavených brán sú na mape ostrova odkryté
  znameMiesta(L) {
    const h = this.hero, T = h.isl && h.isl.task || {}, S = L.seen;
    for (const { z } of L.regs) if (h.done.includes(z) && nedotknuta(T[z], h.ng || 0)) for (let i = 0; i < S.length; i++) if (L.reg[i] === z) S[i] = 1;
    for (const p of L.poi) if (p.kind === 'wp' && (h.wps[p.z] || []).includes(p.n)) { const a = Math.floor(p.x / CELL), b = Math.floor(p.z2 / CELL), r = 16; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r && a + i >= 0 && b + j >= 0 && a + i < L.w && b + j < L.h) S[(b + j) * L.w + a + i] = 1; }
  }
  // príšery: tábory, strážcovia miest úloh, menovaní nepriatelia a urny; v každom kraji približne ako v pôvodnej zóne
  fillIsland(w) {
    const L = w.L, h = this.hero, zb = L.zb, TARGET = [[222, 240, 268, 240, 268], [214, 214, 218, 218, 232], [214, 196, 196, 196, 178]][w.act]; // prvý kraj má okolie mesta slabé, počet to vyrovná; menšie kraje majú menej
    for (let z = zb; z < zb + 5; z++) {
      const fw = { z, lvl: this.zlvl(z), mobs: w.mobs, act: w.act }, of = (k) => L.poi.filter(p => p.z === z && p.kind === k), n0 = w.mobs.length;
      // mierny začiatok: do NEAR metrov od mesta len malé slabé skupinky ďaleko od seba, žiadne elity ani menovaní
      const city = L.sites[0], nearC = (p, r = NEAR) => z === 0 && hyp(p.x - city.x, p.z2 - city.z2) < r, packs = [];
      let soft = null; if (z === 0) for (const q of of('wheel')) if (!soft || hyp(q.x - city.x, q.z2 - city.z2) < hyp(soft.x - city.x, soft.z2 - city.z2)) soft = q;
      const apart = (p) => packs.every(q => hyp(p.x - q.x, p.z2 - q.z2) >= 40);
      if (soft) packs.push(soft);
      for (const p of of('named')) if (nearC(p, MID)) { // menovaný sa presunie k vzdialenému táboru; keď voľný nie je, hocikam dosť ďaleko
        const d = (q) => hyp(q.x - p.x, q.z2 - p.z2), c = of('camp').filter(q => !nearC(q, NEAR + 40)).sort((a, b) => nearC(a, MID) - nearC(b, MID) || d(a) - d(b)), far = c.find(q => of('named').every(o => hyp(o.x - q.x, o.z2 - q.z2) > 12)) || c[0];
        if (far) { p.x = far.x; p.z2 = far.z2; } }
      for (const p of of('named')) { const m = this.mkNamed(fw, { id: -9, x: p.x, z: p.z2, hw: 3, hh: 3 }, p); m.name = m.nm; m.zone = z; }
      const camps = R.shuffle(of('camp').slice()).map(p => ({ id: p.id, z, x: p.x, z2: p.z2, packs: 0, elite: 0 })); w.camps.push(...camps);
      const guards = L.poi.filter(p => p.z === z && STRAZE.includes(p.kind));
      const far = [];
      for (const c of camps) { if (!nearC(c)) { this.campPack(w, c); far.push(c); } else if (apart(c)) { c.weak = 1; packs.push(c); this.campPack(w, c); } }
      for (const p of guards) if (p !== soft && !nearC(p, MID) && w.mobs.length - n0 < TARGET[z - zb] - 6) this.campPack(w, { id: p.id, z, x: p.x, z2: p.z2, packs: 0, elite: p.kind === 'relic' ? 2 : p.kind === 'gold' ? 1 : 0 }, true);
      // zvyšok do počtu sa rozdelí po táboroch od najvzdialenejšieho; bližšie ako MID najviac dve skupiny
      const rest = far.slice().sort((a, b) => hyp(b.x - city.x, b.z2 - city.z2) - hyp(a.x - city.x, a.z2 - city.z2));
      for (let k = 0; rest.length && w.mobs.length - n0 < TARGET[z - zb] - 6 && k < 400; k++) { const c = rest[k % rest.length]; if (!nearC(c, MID) || c.packs < (k < 100 ? 2 : k < 200 ? 3 : 9)) this.campPack(w, c); }
      for (let k = 0; k < 25 && camps.length; k++) { const c = R.pick(camps), a = R() * TAU, l = 3 + R() * 7, x = c.x + Math.sin(a) * l, zz = c.z2 + Math.cos(a) * l; if (L.free(x, zz, .5, L.hAt(x, zz))) { const m = this.mkMob('urn', x, zz, 1); m.zone = z; w.mobs.push(m); } }
      // prepady pri niektorých truhliciach
      for (const p of R.shuffle(of('chest').filter(p => !nearC(p))).slice(0, 2)) w.trig.push({ k: 'ambush', z, r: { id: -9, x: p.x, z: p.z2, hw: 7, hh: 7 } });
      if (!h.done.includes(z)) { const Z = ZONES[z], room = regOf(L, z).boss, b = this.mkBoss(Z.boss, room.x, room.z, this.zlvl(z) + 1); b.zone = z; w.mobs.push(b); }
      else if (z === 14) { const b = regOf(L, z).boss; w.uses.push(this.mkUse('exit', b.x, b.z, 'Koniec času', { r: 3, y: L.hAt(b.x, b.z) })); }
    }
  }
  campPack(w, c, guard) {
    const fw = { z: c.z, lvl: this.zlvl(c.z), mobs: w.mobs, act: w.act }, out = this.mkPack(fw, { id: -9, x: c.x, z: c.z2, hw: 4, hh: 4 }, { at: { x: c.x, z: c.z2 }, elite: c.elite, weak: c.weak }); for (const m of out) { m.zone = c.z; if (!guard) m.camp = c.id; } c.packs++; return out;
  }
  // oddych v osade: vyčistené tábory mimo dohľadu sa znova obsadia
  rest() {
    const w = this.w; if (!w.open) return; const alive = new Set(); for (const m of w.mobs) if (m.hp > 0 && m.camp) alive.add(m.camp);
    const was = R; void was; for (const c of w.camps) if (!alive.has(c.id) && hyp(c.x - this.p.x, c.z2 - this.p.z) > 60) { const n = c.packs; c.packs = 0; for (let k = 0; k < n; k++) this.campPack(w, c); }
    const p = this.p; p.hp = this.st.mhp; p.mp = this.st.mmp; p.fl = p.fm = 3; this.msg('Oddych padol dobre. Do táborov sa vrátili nepriatelia.', '#ffe28a'); this.snd('orb'); this.ev('save');
  }
  // región, v ktorom hrdina stojí: od neho závisí úroveň, boss, hazard aj hudba
  setRegion(z) {
    const w = this.w, L = w.L, h = this.hero; w.z = z; w.lvl = this.zlvl(z); w.name = ZONES[z].name; const G = regOf(L, z), k = z - L.zb; L.boss = G.boss; L.gate = G.gate; L.barrier = L.barriers[k]; L.th = ZONES[z].th; L.start = { ...L.rooms[k], x: G.start.x, z: G.start.z };
    if (!h.seals[z]) h.seals[z] = [0, 0, 0]; if (!h.wps[z]) h.wps[z] = [0];
  }
  regionNews(z) { this.ev('zone', { name: ZONES[z].name, sub: ['{0} · úroveň {1}', ACTS[ZONES[z].act].name, this.zlvl(z)], z }); this.emit('enter', { region: z }); }
  // pos: {z, wp} brána kraja, {site} osada, {x, z2, z} presné miesto; podľa kraja sa vyberie krajina
  enterIsland(pos = {}) {
    const h = this.hero, m0 = pos.site && /^z(\d+)_/.exec(pos.site), act = ZONES[m0 ? +m0[1] : pos.z ?? (this.w && this.w.open ? this.w.z : 0)]?.act || 0, zb = act * 5; h.act = act; if (!h.isl || typeof h.isl !== 'object') h.isl = {}; if (!h.isl.done || typeof h.isl.done !== 'object') h.isl.done = {};
    const w = this.ostrov(act), L = w.L, same = this.w === w;
    const site = pos.site && L.sites.find(s => s.id === pos.site);
    let z = pos.z, x = null, zz = null;
    if (site) { z = site.z; x = site.spots.portal.x; zz = site.spots.portal.z; }
    else if (pos.x != null) { x = pos.x; zz = pos.z2; const i = L.i(x, zz); if (i < 0 || L.reg[i] === 255 || L.flag[i] !== 1) x = null; else z = L.reg[i]; }
    if (z == null || !(z >= zb && z < zb + 5)) z = zb;
    let wp = pos.wp || 0;
    if (same) { this.projs = []; this.areas = []; this.allies = []; this.corpses = []; this.goal = null; this.path = null; this.cast = this.rollS = this.spin = this.vol = this.pull = null; zrusTriedu(this.p, this); this.p.ay = 0; }
    else { this.w = w; this.L = L; this.mobs = w.mobs; this.uses = w.uses; }
    if (!this.ret) w.uses = this.uses = w.uses.filter(u => u.kind !== 'portal'); // portál, ktorým sa už prešlo, v osade nezostane
    this.setRegion(z);
    if (x == null) { if (!h.wps[z].includes(wp)) wp = 0; const u = w.uses.find(u => u.kind === 'wp' && u.reg === z && u.wp === wp); x = u.x; zz = u.z + 2.5; this.lastWp = wp; this.lastReg = z; } else if (this.lastReg == null) { this.lastWp = 0; this.lastReg = z; }
    for (let i = w.mobs.length - 1; i >= 0; i--) { const m = w.mobs[i]; if (m.boss && (m.dead || h.done.includes(m.zone))) w.mobs.splice(i, 1); else if (m.boss) this.resetBoss(m); else if (m.awake && m.hp > 0) this.calm(m); } this.boss = null;
    if (!same) { this.setWorld(w); this.scene = null; if (w.ready) this.uqw = w; this.place(x, zz); if (!w.ready) { w.ready = true; placeTasks(this, w); placeQuests(this, w); } } else { this.place(x, zz); this.ev('tp'); }
    this.inSite = this.siteAt(this.p.x, this.p.z); this._poi = null; this.flowT = 0; if (this.inSite) this.arrive(this.inSite, true);
    this.regionNews(z); this.ev('save');
  }
  // ostrov: blink skočí len tam, kam sa dá rozumne dôjsť pešo (inak by obišiel brány krajov, chrámov a múry arén)
  blinkReach(di) {
    const L = this.L, p = this.p; if (!L.open) return null; let s = L.i(p.x, p.z); if (s >= 0 && L.flag[s] !== 1) s = L.near(p.x, p.z, 3);
    const D = this._bd && this._bd.length === L.flag.length ? this._bd : (this._bd = new Int16Array(L.flag.length)); if (s < 0) D.fill(-1); else L.flood(L.cx(s), L.cz(s), Math.ceil(di * 2.5 / CELL) + 3, D); return D;
  }
  calm(m) { m.back = 0; m.awake = false; m.act = null; m.dash = null; m.jump = null; m.st = {}; m.x = m.hx; m.z = m.hz; m.y = this.L.hAt(m.x, m.z); m.anim = { s: 'idle', t: 0, T: 1 }; }
  arrive(s, quiet) {
    const h = this.hero, p = this.p; h.isl.home = s.id; if (!h.shop || h.shopL !== h.lvl) { this.restock(); h.shopL = h.lvl; } p.fl = p.fm = 3; p.dot = null; if (!quiet) { this.msg(s.name, '#ffe28a'); this.ev('save'); } this.emit('enter', { site: s.id });
  }
  updIsland(dt) {
    const w = this.w, L = this.L, p = this.p, i = L.i(p.x, p.z), z = i < 0 ? 255 : L.reg[i];
    if (z !== 255 && z !== w.z && !this.boss && !p.dead) { this.setRegion(z); this.regionNews(z); }
    const s = this.siteAt(p.x, p.z); if (s !== this.inSite) { this.inSite = s; if (s && !p.dead) this.arrive(s); }
    if ((this.poiT = (this.poiT || 0) - dt) <= 0) { this.poiT = .25; let q = null; for (const o of L.poi) if (Math.abs(o.x - p.x) < 12 && Math.abs(o.z2 - p.z) < 12 && hyp(o.x - p.x, o.z2 - p.z) < Math.max(3, o.r)) { q = o; break; } if (q !== this._poi) { this._poi = q; if (q) this.emit('enter', { poi: q.id }); } }
    if (this.inSite) { p.hp = Math.min(this.st.mhp, p.hp + this.st.mhp * .06 * dt); p.mp = Math.min(this.st.mmp, p.mp + this.st.mmp * .06 * dt); }
  }
  // klávesa T na ostrove: vždy do hlavného mesta a portálom späť
  hlavneMesto() { return this.L.sites.find(s => s.kind === 'city') || this.L.sites[0]; }
  islandHome() {
    const h = this.hero, p = this.p; const s = this.hlavneMesto(); if (this.inSite === s) { this.msg('Už si v meste', '#ffe28a'); return; }
    this.ret = { isl: 1, z: this.w.z, x: p.x, z2: p.z }; this.snd('portal'); this.enterIsland({ site: s.id });
    this.homePortal(p.x, p.z, p.y);
  }
  // voľné miesto pre portál blízko (x, z): okolo celej stavby sa dá prejsť a nič nezahradí
  miestoPortalu(x, z) {
    const L = this.L, S = Math.SQRT1_2, y = L.hAt(x, z); let best = null, bd = 1e9;
    for (let j = -10; j <= 10; j++) for (let i = -10; i <= 10; i++) {
      const X = x + i, Z = z + j, d = hyp(i, j) + Math.abs(i + j) * .6; if (d < 4 || d >= bd) continue; let ok = true;
      for (const u of this.uses) if (hyp(u.x - X, u.z - Z) < (u.kind === 'wp' ? 7.2 : 4.2)) { ok = false; break; }
      for (let u = -4.8; u <= 4.8 && ok; u += .8) for (let v = -2.8; v <= 2.8 && ok; v += .8) { const a = X + u * S + v * S, b = Z - u * S + v * S; if (!L.ok(a, b, y)) ok = false; }
      if (ok) { bd = d; best = { x: X, z: Z }; }
    }
    return best || { x: x - 4, z: z + 1 };
  }
  // portál späť v hlavnom meste (po T aj po načítaní uloženej hry)
  homePortal(x, z, y) {
    if (x == null) { const L = this.L, s = this.hlavneMesto(), q = s.spots.portal, k = L.near(q.x, q.z, 9); x = k < 0 ? q.x : L.cx(k); z = k < 0 ? q.z : L.cz(k); y = L.hAt(x, z); }
    this.w.uses = this.uses = this.w.uses.filter(u => u.kind !== 'portal'); const m = this.miestoPortalu(x, z); this.uses.push(this.mkUse('portal', m.x, m.z, ['Portál: {0}', ZONES[this.ret.z].name], { r: 3, y: this.L.hAt(m.x, m.z, y) }));
  }
  // ---------- svety ----------
  zlvl(z) { return ZONES[z].lvl + this.hero.ng * 32; }
  // brány svetov a portály sú pevné stavby: dajú sa obísť, nie prejsť; rozmery podľa stavby v portal.js
  bariery() {
    const U = this.uses, w = this.w, A = w.act, B = []; this._bu = U; this._bn = U.length;
    for (const u of U) if (u.kind === 'wp' || u.kind === 'portal' || u.kind === 'exit') B.push(branaBox(u.x, u.z, A, u.kind === 'wp', u.kind === 'exit' ? 1.345 : 1));
    this.L.setBoxes(B); const p = this.p; // kto stojí tam, kde brána práve vyrástla, ustúpi pred ňu
    if (p && B.length && !this.L.free(p.x, p.z, .45, this.L.hAt(p.x, p.z))) for (const b of B) { const dx = p.x - b.x, dz = p.z - b.z, v = dx * b.s + dz * b.c; if (Math.abs(dx * b.c - dz * b.s) > b.hw + .5 || Math.abs(v) > b.hd + .5) continue; for (const g of v < 0 ? [-1, 1] : [1, -1]) { const q = g * (b.hd + .6) - v, x = p.x + b.s * q, z = p.z + b.c * q; if (this.L.free(x, z, .45, this.L.hAt(x, z))) { p.x = x; p.z = z; p.y = this.L.hAt(x, z); break; } } }
  }
  setWorld(w) { for (const l of this.later || []) if (l.keep) l.f(); this.w = w; this.L = w.L; this.mobs = w.mobs; this.uses = w.uses; this.bariery(); this.drops = w.drops; this.projs = []; this.areas = []; this.allies = []; this.buffs = this.buffs.filter(f => f.bag); this.corpses = []; this.later = []; this.boss = null; this.goal = null; this.path = null; this.cast = null; this.rollS = null; this.spin = null; this.vol = null; this.pull = null; if (this.p) { zrusTriedu(this.p, this); this.p.ay = 0; } this.flowT = 0; this.ev('world'); }
  place(x, z) { const L = this.L, q = L.i(x, z); if (L.flag[q] === 2) { const n = L.near(x, z, 9); if (n >= 0) { x = L.cx(n); z = L.cz(n); } } const p = this.p; p.x = x; p.z = z; p.y = this.L.hAt(x, z); this.inp.aim = { x, z: z + 1 }; }
  // uzavretý kút medzi skalou a bránou: hrdina z neho vyjde na najbližšie miesto, odkiaľ sa dá ísť ďalej
  vonku() { const L = this.L, p = this.p; if (!L.refresh) return; L.refresh(); if (L.reach[L.i(p.x, p.z)] === 1) return; if (L.snap(p)) { p.y = L.hAt(p.x, p.z); this.goal = null; this.path = null; this.flowT = 0; } }
  // hlavné mesto krajiny; pri prvom príchode do Grécka a Ríma sa najprv porozpráva príbeh
  enterTown(act = 0) {
    const h = this.hero; if (!h.isl || typeof h.isl !== 'object') h.isl = {}; const k = [null, 'greece', 'rim'][act], prvy = k && !h.isl[k]; if (k) h.isl[k] = 1;
    this.enterIsland({ site: 'z' + act * 5 + '_city' }); if (prvy && !h.done.includes(act * 5)) this.ev('ui', { open: 'act', act }); this.ev('save');
  }
  mkUse(kind, x, z, label, o = {}) { return { id: ++ID, kind, x, z, y: 0, label, r: 2.4, used: false, ...o }; }
  enterZone(z, wp = 0, pos) { this.enterIsland(pos ? { x: pos.x, z2: pos.z, z } : { z, wp }); }
  toTown() { if (!this.boss) this.islandHome(); }
  bar(L, closed) { const b = L.barrier; b.closed = closed; for (const c of b.cells) L.flag[c] = closed ? 2 : 1; }
  mkMob(id, x, z, lvl, o = {}) {
    const X = this.X, d = MOBS[id], m = { id: ++ID, d, def: id, name: d.name, x, z, y: this.L.hAt(x, z), rot: R() * TAU, lvl, mhp: HP(lvl) * d.hp * X.hp, dmg: DM(lvl) * d.dmg * X.dmg, spd: d.spd * X.spd * R.range(.92, 1.08), r: .5 * (d.model.s || 1), sc: d.model.s || 1, cd: R.range(.2, 1.2), anim: { s: 'idle', t: R() * 5, T: 1 }, st: {}, el: 0, mods: [], hx: x, hz: z, ...o };
    m.hp = m.mhp; if (this.L.snap(m)) { m.hx = m.x; m.hz = m.z; } return m;
  }
  elite(m, tier) { m.el = tier; const k = R.shuffle(Object.keys(ELITE)).slice(0, tier + (this.w && this.w.act > 1 ? 1 : 0) + (this.hero.ng >= 2 ? 1 : 0) + (this.hero.ng >= 4 ? 1 : 0)); m.mods = k; m.mhp *= tier === 2 ? 7 : 4; m.dmg *= tier === 2 ? 1.5 : 1.3; m.sc *= tier === 2 ? 1.35 : 1.22; m.r *= 1.2; if (k.includes('fast')) m.spd *= 1.35; if (k.includes('tank')) m.mhp *= 1.5; if (k.includes('might')) { m.dmg *= 1.35; m.sc *= 1.1; } m.hp = m.mhp; m.modT = 2; return m; }
  mkPack(w, r, o = {}) {
    const Z = ZONES[w.z], early = w.z === 0 ? .75 : 1, id = o.id || R.pick(o.weak ? WEAK : Z.mobs), d = MOBS[id], P = o.at || this.L.rndIn(r, R, 2), out = []; const swarm = d.ai === 'swarm' || d.ai === 'explode', big = d.hp >= 2.6;
    let list = []; const n = Math.max(1, Math.round((swarm ? R.int(6, 9) : big ? R.int(1, 2) : R.int(4, 6)) * early * DENS(w))); for (let k = 0; k < n; k++) list.push(id); if (big || R.chance(.5)) { const s = R.pick(Z.mobs); const sd = MOBS[s]; for (let k = sd.hp > 2.5 ? 1 : Math.round(R.int(2, 3) * DENS(w)); k > 0; k--) list.push(s); } list.length = Math.min(list.length, 15);
    if (o.weak) { list.length = 0; for (let k = R.int(3, 5); k > 0; k--) list.push(id); }
    list.forEach((q, k) => { let x = P.x, zz = P.z; for (let t = 0; t < 12; t++) { const a = R() * TAU, l = R() * 4.5; const nx = P.x + Math.sin(a) * l, nz = P.z + Math.cos(a) * l; if (this.L.free(nx, nz, .6, this.L.hAt(P.x, P.z))) { x = nx; zz = nz; break; } } const m = this.mkMob(q, x, zz, w.lvl); m.mhp *= Math.pow(DENS(w), -.45); m.hp = m.mhp; if (k === 0 && !o.weak && (o.elite || R.chance(.14 + .03 * Math.min(MAXNG, this.hero.ng)))) this.elite(m, o.elite || 1); if (o.awake) { m.awake = true; m.born = .7; } w.mobs.push(m); out.push(m); });
    return out;
  }
  mkNamed(w, r, at) { const id = R.pick(ZONES[w.z].mobs.filter(q => !['swarm', 'explode'].includes(MOBS[q].ai))), P = at ? { x: at.x, z: at.z2 } : this.L.rndIn(r, R, 3), m = this.mkMob(id, P.x, P.z, w.lvl); this.elite(m, 2); m.mhp *= 1.7; m.hp = m.mhp; m.nm = R.pick(NAMED[w.act]); m.name = m.nm + ', strážca pečate'; m.named = true; w.mobs.push(m); return m; }
  mkBoss(id, x, z, lvl) { const B = BOSSES[id]; return { id: ++ID, boss: id, B, d: { model: B.model, ai: 'boss', type: B.type, name: B.name }, name: B.name, x, z, y: this.L.hAt(x, z), hx: x, hz: z, rot: 0, lvl, mhp: HP(lvl) * 115 * B.hp * (lvl < 3 ? .55 : lvl < 8 ? .8 : 1) * this.X.bhp, dmg: DM(lvl) * 1.38 * (B.dm || 1) * this.X.dmg, spd: 5.4 * this.X.spd, r: .62 * B.model.s, sc: B.model.s, cd: 1, anim: { s: 'idle', t: 0, T: 1 }, st: {}, el: 0, mods: [], ph: 0, hp: 0 }; }
  resetBoss(m) { m.hp = m.mhp; m.x = m.hx; m.z = m.hz; m.y = this.L.hAt(m.x, m.z); m.ph = 0; m.co = m.co2 = null; m.sc = m.B.model.s; m.awake = false; m.inv = m.shieldOn = m.chase = m.face = false; m.st = {}; m.act = null; m.dash = null; m.jump = null; m.hide = false; m.anim = { s: 'idle', t: 0, T: 1 }; this.boss = null; if (m.zone != null) { const L = this.L, b = L.barrier; L.barrier = L.barriers[m.zone - L.zb]; this.bar(L, false); L.barrier = b; } else if (this.hero.seals[this.w.z].every(s => s)) this.bar(this.L, false); }
  addMob(m) { this.mobs.push(m); return m; }
  // ---------- hlavný krok ----------
  update(dt) {
    dt = Math.min(dt, .05); this.time += dt; this.hero.time += dt; const p = this.p; this._sk = null; this.lb = Math.min(this.st.mhp * this.X.lee, this.lb + this.st.mhp * this.X.lee * dt);
    for (let i = this.later.length - 1; i >= 0; i--) { const l = this.later[i]; l.t -= dt; if (l.t <= 0) { this.later.splice(i, 1); l.f(); } }
    if (this.uses !== this._bu || this.uses.length !== this._bn) this.bariery();
    if (!p.dead) this.updPlayer(dt); else p.anim.t += dt;
    this.flowT -= dt; if (this.flowT <= 0 && !this.w.town) { this.flowT = .25; const n = this.L.flood(p.x, p.z, 30); if (n < 40 && this.w.open && !this.rollS && !this.cast && !p.dead) this.vonku(); this.see(); }
    if (this.w.open) this.updIsland(dt);
    if (!this.w.town && !this.p.dead) for (const u of this.uses) if (u.kind === 'wp' && (u.wp !== this.lastWp || this.w.open && u.reg !== this.lastReg) && d2(u, this.p) < 7) { this.lastWp = u.wp; if (this.w.open) this.lastReg = u.reg; const rg = this.w.open ? u.reg : this.w.z, a = this.hero.wps[rg] || (this.hero.wps[rg] = [0]); if (!a.includes(u.wp)) { a.push(u.wp); this.msg('Brána prebudená', '#8fdcff'); this.snd('portal'); this.ev('save'); } }
    if (!this.w.town) { this.updMobs(dt); this.updAllies(dt); this.updProjs(dt); this.updAreas(dt); this.updTrig(dt); }
    this.updDrops(dt); for (let i = this.corpses.length - 1; i >= 0; i--) if ((this.corpses[i].t -= dt) <= 0) this.corpses.splice(i, 1);
  }
  // odložený účinok si pamätá schopnosť, z ktorej vznikol
  as(sk, f) { const o = this._sk; this._sk = sk; try { f(); } finally { this._sk = o; } }
  after(t, f) { const sk = this._sk; this.later.push({ t, f: () => this.as(sk, f) }); }
  leech(v) { const p = this.p; v = Math.min(v, this.lb, this.st.mhp - p.hp); if (v > 0) { this.lb -= v; p.hp += v; } }
  see() { const L = this.L, p = this.p, a = Math.floor(p.x / CELL), b = Math.floor(p.z / CELL); for (let j = b - 11; j <= b + 11; j++) for (let i = a - 11; i <= a + 11; i++) if (i >= 0 && j >= 0 && i < L.w && j < L.h && (i - a) ** 2 + (j - b) ** 2 < 121) L.seen[j * L.w + i] = 1; }
  buff(b) { this.buffs = this.buffs.filter(q => q.id !== b.id); this.buffs.push(b); this.recalc(); }
  updPlayer(dt) {
    const p = this.p, s = this.st, inp = this.inp; p.anim.t += dt; let ch = false;
    for (const f of this.buffs) { f.t -= dt; if (f.pls && !this.safe()) for (const u of f.pls) if ((u.pt = (u.pt == null ? .6 : u.pt) - dt) <= 0) { u.pt = u.T; this.as(f.sk || null, () => { for (const q of u.l) effect(this, q, p.x, p.z, { m: f.dm }); }); } if (f.t <= 0) ch = true; } if (ch) { this.buffs = this.buffs.filter(f => f.t > 0); this.recalc(); }
    for (let i = 0; i < p.cds.length; i++) if (p.cds[i] > 0) p.cds[i] -= dt; hnevTik(this, dt); triedaTik(this, dt); p.rollCd = Math.max(0, (p.rollCd || 0) - dt); for (const k in p.ch) { const c = p.ch[k]; if (c && c.n < c.m && (c.t -= dt) <= 0) { c.n++; c.t = c.T; } }
    p.hp = Math.min(s.mhp, p.hp + s.hpr * dt); p.mp = Math.min(s.mmp, p.mp + s.mpr * dt); if (p.heal > 0) { const q = Math.min(p.heal, p.healR * dt); p.heal -= q; p.hp = Math.min(s.mhp, p.hp + q); }
    p.inv = Math.max(0, (p.inv || 0) - dt); p.slow = Math.max(0, (p.slow || 0) - dt);
    if (p.dot && p.dot.t > 0) { p.dot.t -= dt; p.dot.k = (p.dot.k || 0) + dt; if (p.dot.k > .5) { p.dot.k = 0; this.hurt(p.dot.d * .5, p.dot.type, true); if (p.dead) return; } }
    if (p.odv) odvetaTik(this, dt, inp.use[this.hero.bar.indexOf(8)], inp.roll || p.stun > 0); if (p.ay && !(this.rollS && this.rollS.H)) p.ay = 0;
    if (this.rollS) { const r = this.rollS; r.t -= dt; this.L.move(p, r.dx * r.sp * dt, r.dz * r.sp * dt); if (r.H) { const u = clamp(1 - r.t / r.T, 0, 1); p.ay = 4 * r.H * u * (1 - u); } if (r.hit) for (const m of this.near(p.x, p.z, r.r)) if (!r.set.has(m)) { r.set.add(m); this.hitMob(m, r.sk.dm, r.sk.type, { stun: r.sk.stun, sk: r.sk }); } if (r.hit && r.sk.drag) for (const m of r.set) if (!m.boss && m.sc < 1.7 && m.hp > 0) { m.kx = r.dx * r.sp; m.kz = r.dz * r.sp; } if (r.t <= 0) { if (r.hit && r.sk.drag) for (const m of r.set) if (!m.boss) m.kx = m.kz = 0; this.rollS = null; p.ay = 0; if (r.end) this.as(r.sk || null, r.end); } return; }
    if (p.stun > 0) { p.stun -= dt; return; }
    if (inp.roll) { inp.roll = false; if (p.rollCd <= 0) { let dx, dz; if (inp.dir) { dx = inp.dir.x; dz = inp.dir.z; } else { const a = angTo(p, inp.aim); dx = Math.sin(a); dz = Math.cos(a); } p.rot = Math.atan2(dx, dz); this.rollS = { t: .34, dx, dz, sp: 17 }; p.inv = .4; p.rollCd = 1.1 / (1 + s.b.rollcd / 100); this.cast = null; p.anim = { s: 'roll', t: 0, T: .34 }; this.snd('roll'); this.proc('roll', p); return; } }
    // vírenie / búrka
    if (this.spin) { const q = this.spin; this._sk = q.sk; if (q.sk.tor && (q.tt = (q.tt == null ? .2 : q.tt) - dt) <= 0) { q.tt = .7; for (let k = 0; k < q.sk.tor * 2; k++) this.addProj({ x: p.x, z: p.z, a: R() * TAU, sp: 8, r: 1.1, life: 3, home: 2.5, pierce: 99, dm: q.sk.dm * 1.3, type: q.sk.type, team: 0, model: 'tornado', proc: 1, re: .5 }); } if (q.sk.spx && (q.xt = (q.xt == null ? .4 : q.xt) - dt) <= 0) { q.xt = 1; for (const f of q.sk.spx) effect(this, f, p.x, p.z, { m: q.sk.dm * 2 }); } q.t -= dt; q.k -= dt; p.rot += dt * 22; if (q.k <= 0) { q.k = q.sk.tick / s.as; const NM = this.near(p.x, p.z, q.sk.r); if (NM.length && (q.hc = (q.hc || 0) + q.k) > 1) { q.hc = 0; hnev(this, 1); } for (const m of NM) { this.hitMob(m, q.sk.dm, q.sk.type, { quiet: 1 }); if (q.sk.vac && !m.boss && m.sc < 1.6) { const D = d2(m, p); if (D > 1.8) { const b = angTo(m, p); m.kx = Math.sin(b) * 5; m.kz = Math.cos(b) * 5; } } if (q.sk.leech) this.leech(s.mhp * q.sk.leech * .2); } if (q.sk.vac) for (const m of this.near(p.x, p.z, q.sk.r * 1.8)) if (!m.boss && m.sc < 1.6 && d2(m, p) > q.sk.r) { const b = angTo(m, p); m.kx = Math.sin(b) * 8; m.kz = Math.cos(b) * 8; } if (q.sk.blades) { q.ba = (q.ba || 0) + .55; for (let k = 0; k < 3; k++) this.addProj({ x: p.x, z: p.z, a: q.ba + k * TAU / 3, sp: 18, r: .6, life: .75, pierce: 5, dm: q.sk.dm * .7, type: q.sk.type, team: 0, model: 'wave', proc: 1 }); } this.snd('swing'); } if (q.t <= 0) { this.spin = null; p.anim = { s: 'idle', t: 0, T: 1 }; if (q.sk.fin) effect(this, { type: q.sk.type, ...q.sk.fin }, p.x, p.z, { m: q.sk.dm }); } this._sk = null; }
    if (this.vol) { const q = this.vol; this._sk = q.sk; if (q.sk.vpl) for (const m of this.near(p.x, p.z, q.sk.r)) if (!m.boss && m.sc < 1.7 && d2(m, p) > 4) { const b = angTo(m, p); m.kx = Math.sin(b) * 5; m.kz = Math.cos(b) * 5; } if (q.sk.volx.length && (q.vt = (q.vt == null ? .5 : q.vt) - dt) <= 0) { q.vt = 1.5; for (const f of q.sk.volx) effect(this, { ...f, type: f.type || q.sk.type }, p.x, p.z, { m: q.sk.dm }); } q.t -= dt; q.k -= dt; if (q.k <= 0) { q.k = q.sk.tick; const c = this.near(p.x, p.z, q.sk.r * 1.1); const m = c.length && R.chance(.85) ? R.pick(c) : null, a = R() * TAU, l = R() * q.sk.r, x = m ? m.x : p.x + Math.sin(a) * l, z = m ? m.z : p.z + Math.cos(a) * l; const ty = q.sk.strd && !q.sk.elx ? ['light', 'fire', 'cold'][q.n = ((q.n || 0) + 1) % 3] : q.sk.type; this.ev('strike', { x, z, type: ty }); for (const e of this.near(x, z, 2)) this.hitMob(e, q.sk.dm, ty, { quiet: 1 }); } if (q.sk.volp && (q.pt = (q.pt == null ? .3 : q.pt) - dt) <= 0) { q.pt = 2; for (const f of q.sk.volp) effect(this, { ...f, type: f.type || q.sk.type }, p.x, p.z, { m: q.sk.dm }); } if (q.t <= 0) this.vol = null; this._sk = null; }
    // zosielanie
    let sm = p.odv ? p.odv.s.gms ? 1 : .45 : p.kan ? p.kan.s.kms ? .9 : .45 : 1; if (this.cast) { const c = this.cast; c.t += dt * (c.fast || 1); sm = .3; if (!c.fired && c.t >= c.T * .5) { c.fired = true; this.fire(c); } if (c.t >= c.T) this.cast = null; }
    // výber schopnosti
    if (!this.cast && !p.odv && !p.kan && !this.safe()) for (let i = 6; i >= 0; i--) if (inp.use[i] && this.tryCast(this.hero.bar[i])) { sm = .3; break; }
    // pohyb
    if (inp.dir) { const q = this.goal && this.goal.d; if (q && !q.gone && d2(p, q) < 2.6) this.pick(q); this.goal = null; this.path = null; this.walk(inp.dir.x, inp.dir.z, dt, sm); }
    else if (this.goal && !this.cast) this.follow(dt);
    else if (!this.cast && !this.spin && p.anim.s === 'run') p.anim = { s: 'idle', t: 0, T: 1 };
  }
  walk(dx, dz, dt, sm = 1) { const p = this.p, v = this.st.ms * sm * (p.slow > 0 ? .55 : 1) * (this.spin ? .9 : 1); this.L.move(p, dx * v * dt, dz * v * dt); if (!this.cast && !this.spin && !p.odv && !p.kan) { p.rot = lerpA(p.rot, Math.atan2(dx, dz), dt * 14); if (p.anim.s !== 'run') p.anim = { s: 'run', t: 0, T: 1 }; } }
  setGoal(g) { this.goal = g; this.path = null; this.pT = 0; }
  follow(dt) {
    const p = this.p, g = this.goal, o = g.m || g.u || g.d || g; if (g.m && (g.m.hp <= 0 || g.m.gone)) { this.goal = null; return; }
    if (g.d && g.d.gone) { this.goal = null; return; } const D = d2(p, o), C = CLASSES[this.hero.cls], reach = g.m ? (C.range < 4 ? C.range - .6 + g.m.r : C.range * .9) : g.u ? g.u.r : g.d ? 1.6 : .25;
    if (D < reach && (!g.m || C.range < 4 || D < 2.5 || this.L.shot(p.x, p.z, o.x, o.z))) { if (g.m) { this.inp.aim = { x: o.x, z: o.z }; if (!p.odv && !p.kan) this.tryCast(this.hero.bar[g.sk || 0]); if (p.anim.s === 'run') p.anim = { s: 'idle', t: 0, T: 1 }; if (!g.hold) this.goal = null; return; } this.goal = null; if (g.u) this.use(g.u); if (g.d) this.pick(g.d); return; }
    this.pT -= dt; if (!this.path || (g.m && this.pT <= 0)) { this.pT = .4; this.path = this.L.pathOk(p.x, p.z, o.x, o.z, this.w.uses.filter(u => u.solid && u !== g.u && !(u.kind === 'pillar' && u.f <= 0) && Math.abs(u.x - p.x) + Math.abs(u.z - p.z) < 60)); if (!this.path) { this.goal = null; return; } }
    const n = this.path[0]; if (!n) { if (g.u && D < g.u.r + 2.5) this.use(g.u); this.goal = null; return; } const L = hyp(n.x - p.x, n.z - p.z), st = this.st.ms * dt; if (L <= st * 1.2) { this.L.move(p, n.x - p.x, n.z - p.z); this.path.shift(); return; }
    const ox = p.x, oz = p.z; let dx = (n.x - p.x) / L, dz = (n.z - p.z) / L;
    // predmety úloh (kolesá, hrobky, stély…) nie sú v mriežke, trasa ich preto obíde po dotyčnici
    for (const u of this.w.uses) { if (!u.solid || u === g.u || u.kind === 'pillar' && u.f <= 0) continue; const ux = u.x - p.x, uz = u.z - p.z, ud = hyp(ux, uz); if (ud > u.solid + .7 || ud < 1e-3 || ux * dx + uz * dz <= 0) continue; if (hyp(n.x - u.x, n.z - u.z) < u.solid + .3) { if (this.path.length > 1) this.path.shift(); else this.goal = null; return; } const cr = dx * uz - dz * ux; if (Math.abs(cr) >= u.solid + .15) continue; const k = (cr > 0 ? 1 : -1) * (g.re & 1 ? -1 : 1) /* bližšia strana je zahradená: obíde vec z druhej */, out = Math.max(0, u.solid + .1 - ud); dx = (k * uz - ux * out) / ud; dz = (-k * ux - uz * out) / ud; break; }
    this.walk(dx, dz, dt); if (hyp(p.x - ox, p.z - oz) < st * .15) { g.stuck = (g.stuck || 0) + 1; if (g.stuck > 12) { g.stuck = 0; g.re = (g.re || 0) + 1; this.path = null; if (g.re > 4) this.goal = null; } }
    // pevná vec ho môže stále odtláčať späť: rozhoduje, či sa za pol sekundy naozaj pohol
    if ((g.wt = (g.wt || 0) + dt) > .5) { if (g.wx != null && hyp(p.x - g.wx, p.z - g.wz) < .35) { g.re = (g.re || 0) + 1; this.path = null; if (g.re > 6) this.goal = null; } g.wt = 0; g.wx = p.x; g.wz = p.z; }
  }
  tryCast(i) {
    const p = this.p; if (this.cast || !this.hero.ranks[i] || p.cds[i] > 0 || this.safe()) return false; const s = this.skill(i); if (s.cost > 0 && p.mp < s.cost) { if (!this._nm || this.time - this._nm > 1.5) { this._nm = this.time; this.ev('nomana'); } return i !== 0 && this.inp.use[0] === undefined ? false : false; }
    if (this.spin && s.k !== 'dash' && s.k !== 'skok') return false; if (s.cost > 0) p.mp -= s.cost; p.cds[i] = s.cd; p.cdT[i] = s.cd; if (s.chg) { const m = 1 + s.chg, c = p.ch[i] || (p.ch[i] = { n: m, t: s.cd }); c.m = m; c.T = s.cd; if (c.n < 1) { c.n = 1; c.t = s.cd; } if (c.n >= m) c.t = s.cd; c.n = Math.max(0, Math.min(m, c.n) - 1); if (c.n > 0) p.cds[i] = p.cdT[i] = .3; else p.cds[i] = c.t; } else if (p.ch[i]) { const c = p.ch[i]; c.m = 1; c.n = 0; c.t = c.T = s.cd; } p.rot = angTo(p, this.inp.aim); this.cast = { i, s, t: 0, T: s.t, fast: this.st.as, aim: { ...this.inp.aim } }; if (!this.spin) p.anim = { s: s.k === 'dupot' ? 'slam' : s.k === 'stit' || s.k === 'siet' ? 'hod' : s.k === 'poprava' || s.k === 'kruh' || s.k === 'kosti' || s.k === 'obeta' ? 'slam' : s.k === 'melee' || s.k === 'zatva' ? (this.sw = !this.sw) ? 'atk' : 'atk2' : s.k === 'proj' && s.model !== 'arrow' && s.model !== 'icearrow' ? 'cast' : s.k === 'proj' ? 'shoot' : 'cast', t: 0, T: s.t / this.st.as, sk: s.id }; p.ctype = s.type; return true;
  }
  near(x, z, r) { const o = []; for (const m of this.mobs) if (m.hp > 0 && !m.hide && (m.x - x) ** 2 + (m.z - z) ** 2 < (r + m.r) ** 2) o.push(m); return o; }
  fire(c) { c = predTriedou(this, c); if (c.s.hs) c.s = hnevMin(this, c.s); this.as(c.s, () => this.fire2(c)); const s = c.s; if (s.aft || s.aft2) this.buff({ id: s.id + 'w', name: s.name, ico: s.ico, t: 4, T: 4, bag: { ...s.aft, ...s.aft2 } }); if (s.dc && !c.echo && s.k !== 'dash' && s.k !== 'skok' && !['odveta', 'dych', 'luc', 'krystal', 'hodiny', 'cihanie', 'revir', 'brana', 'obeta'].includes(s.k) && R() * 100 < s.dc) this.as(null, () => this.after(.2, () => { if (!this.p.dead) this.fire({ ...c, echo: 1 }); })); }
  fire2(c) {
    const p = this.p, s = c.s, a = angTo(p, c.aim), D = d2(p, c.aim); this.snd(s.k === 'melee' ? 'swing' : s.k === 'proj' ? (s.model.includes('arrow') ? 'bow' : 'c' + s.type) : 'c' + s.type); if (s.cost < 0) p.mp = Math.min(this.st.mmp, p.mp - s.cost);
    const nova = (x, z, r, m, o = {}) => { this.ev('nova', { x, z, r, type: s.type, id: s.id }); for (const e of this.near(x, z, r)) this.hitMob(e, m, s.type, o); };
    const titan = this.st.titan && c.i < 1, sx0 = p.x, sz0 = p.z;
    // rozšírenia od úrovne 15 a vrcholné formy od úrovne 20
    const X = (at, x, z) => { for (const k of ['x15', 'x20', ...(s.xs || []).map((_, n) => 'xs' + n)]) { const q = k.length > 3 || k[1] === 's' ? s.xs[+k.slice(2)] : s[k]; if (!q || (q.at || 'me') !== at) continue; if (q.every) { const n = this.cnt[s.id + k] = (this.cnt[s.id + k] || 0) + 1; if (n % q.every) continue; } const f = () => effect(this, { ...q, type: q.type || s.type }, x, z, { m: s.dm, a, tn: s.tn }); if (q.delay) this.after(q.delay, f); else f(); } };
    X('start', sx0, sz0); if (s.hnf) hnev(this, 99); if (s.hnk && s.k !== 'odveta') this.after(.05, () => hnev(this, s.hnk)); if (fireTrieda(this, c, a, D, X)) { if (s.k !== 'odveta') { X('me', p.x, p.z); const L = Math.min(D, 16); X('aim', sx0 + Math.sin(a) * L, sz0 + Math.cos(a) * L); } return; } if (s.heal && s.k === 'dash') p.hp = Math.min(this.st.mhp, p.hp + this.st.mhp * s.heal);
    switch (s.k) {
      case 'melee': { const rg = s.range * (this.st.titan ? 1.35 : 1), hit = (k) => { this.ev('slash', { x: p.x, z: p.z, a, arc: Math.min(6.2, s.arc), r: rg, type: s.type, id: s.id }); let n = 0; for (const m of this.near(p.x, p.z, rg)) if (Math.abs(angDiff(a, angTo(p, m))) < s.arc / 2 + .25) { this.hitMob(m, s.dm * k, s.type, { knock: s.knock || 1, me: 1 }); n++; } if (n) this.ev('shake', { a: .12 }); return n; }; if (hit(1) && s.id === 'w0') { const q = this.cnt.hn = (this.cnt.hn || 0) + 1; hnev(this, 1 + (this.st.titan ? 1 : 0) + (R() * 100 < this.st.k.dbl ? 1 : 0) + (s.hng && q % s.hng === 0 ? 1 : 0)); } for (let k = 1; k <= (s.rep || 0); k++) this.after(.13 * k, () => { if (!p.dead) hit(.6); }); for (let k = 0; k < (s.thr || 0); k++) this.addProj({ x: p.x, z: p.z, a: a + (k - (s.thr - 1) / 2) * .4, sp: 19, r: 1.1, life: .55, pierce: 99, dm: s.dm * .7, type: s.type, team: 0, model: 'axe', bmr: 1, fx: 1, kn: 2 }); if (titan) this.addProj({ x: p.x, z: p.z, a, sp: 18, r: 1.3, life: .8, pierce: 99, dm: s.dm * .6, type: 'light', team: 0, model: 'wave' }); break; }
      case 'proj': { const n = s.n, sp = s.spread || (n > 1 ? .16 : 0), E = {}; for (const k of PF) if (s[k]) { E[k] = s[k]; E.fx = 1; } if (s.psc) E.sc = s.psc; if (s.orb) { const O = this.projs.filter(q => q.orb); while (O.length > 12 - Math.min(12, n)) { const o = O.shift(); this.projs.splice(this.projs.indexOf(o), 1); } } for (let k = 0; k < n; k++) this.addProj({ ...E, ...(s.orb ? { life: 4, oa: a + k / n * TAU, ol: k % 2 * .9, ghost: 1 } : s.wav ? { wp: k * 1.3 } : {}), x: p.x, z: p.z, a: a + (k - (n - 1) / 2) * sp, sp: s.speed, r: s.pr || .4, ...(s.orb ? {} : { life: 24 / s.speed }), pierce: s.pierce || 0, dm: s.dm, type: s.type, team: 0, model: s.model, explode: s.explode, home: s.home, fz: s.fz, stun: s.stun, pool: s.pool, split: s.split }); break; }
      case 'dash': {
        const di = Math.min(s.dist, Math.max(3, D)), sx = p.x, sz = p.z; odchod(this, s, sx, sz); if (s.startNova) nova(sx, sz, s.r, s.dm); const end = () => { if (s.endNova) nova(p.x, p.z, Math.max(3, s.r), s.dm, { stun: s.st || .4 }); X('end', p.x, p.z); if (s.tb) trail(this, s, sx, sz, p.x, p.z); if (s.trail) this.addArea({ shape: 'line', x: sx, z: sz, ang: Math.atan2(p.x - sx, p.z - sz), len: Math.max(2, hyp(p.x - sx, p.z - sz)), w: 2.4, delay: .05, dur: 3.5, tick: .5, dm: s.dm * .16, type: 'fire', team: 0, fx: 'burn', pr: 1 }); if (s.after) this.buff({ id: s.id + 'a', name: s.name, ico: s.ico, t: 4, T: 4, bag: s.after }); };
        if (s.blink) { let bx = p.x, bz = p.z; const walk = this.blinkReach(di); for (let k = 1; k <= 24; k++) { const x = p.x + Math.sin(a) * di * k / 24, z = p.z + Math.cos(a) * di * k / 24, i = this.L.i(x, z); if (i >= 0 && this.L.flag[i] === 1 && this.L.free(x, z, .45, this.L.hAt(x, z)) && Math.abs(this.L.hAt(x, z) - p.y) < 3.5 && (!walk || walk[i] >= 0)) { bx = x; bz = z; } if (i >= 0 && this.L.flag[i] === 2 && this.L.barrier && this.L.barrier.cells.includes(i)) break; } this.ev('blink', { x: p.x, z: p.z, x2: bx, z2: bz }); p.x = bx; p.z = bz; p.y = this.L.hAt(bx, bz); p.inv = Math.max(p.inv, .3); end(); }
        else { const T = .26; this.rollS = { t: T, dx: Math.sin(a), dz: Math.cos(a), sp: di / T, hit: true, r: s.r, set: new Set(), sk: s, end }; p.inv = Math.max(p.inv, T + (s.inv ? .15 : .05)); p.anim = { s: 'dash', t: 0, T }; this.ev('trail', { type: s.type }); } this.cast = null; break;
      }
      case 'nova': nova(p.x, p.z, s.r, s.dm, { stun: s.stun, freeze: s.freeze, knock: 2 }); this.ev('shake', { a: .35 }); for (let k = 1; k <= (s.waves || 0); k++) this.after(.35 * k, () => { nova(p.x, p.z, s.r * 1.25, s.dm * .6, { stun: .4 }); this.snd('boom'); }); if (s.fence) fence(this, s, p.x, p.z, s.r, 5); if (s.lad) this.addArea({ shape: 'circle', x: p.x, z: p.z, r: s.r, delay: .3, dur: 3.5, tick: .5, dm: s.dm * s.lad, type: s.type, team: 0, fx: fxOf(s.type), pr: 1 }); if (s.aura) this.addArea({ shape: 'circle', x: p.x, z: p.z, r: s.r * .9, delay: .3, dur: s.aura * (s._mul.dur || 1), tick: .5, dm: s.dm * .22, type: s.type, team: 0, fx: fxOf(s.type), pr: 1, fol: p, afz: s.afz }); if (s.pool) this.addArea({ shape: 'circle', x: p.x, z: p.z, r: s.r, delay: .3, dur: 4, tick: .5, dm: s.dm * s.pool, type: 'fire', team: 0, fx: 'burn', pr: 1 }); break;
      case 'target': { const L = Math.min(D, 16), x = p.x + Math.sin(a) * L, z = p.z + Math.cos(a) * L; const n = 1 + (s.n || 0); if (s.fxk === 'meteor') for (let k = 0; k < n; k++) { const ox = k ? R.range(-3.5, 3.5) : 0, oz = k ? R.range(-3.5, 3.5) : 0; this.ev('meteor', { x: x + ox, z: z + oz, r: s.r, T: s.delay + k * .25, type: s.type }); this.addArea({ shape: 'circle', x: x + ox, z: z + oz, r: s.r, delay: s.delay + k * .25, dm: s.dm * (k ? .6 : 1), type: s.type, team: 0, stun: .6, boom: 1, zv: 'meteor' }); if (s.burnPool && !k) this.addArea({ shape: 'circle', x, z, r: s.r * .8, delay: s.delay + .1, dur: 3, tick: .5, dm: s.dm * .06, type: s.type, team: 0, fx: 'burn' }); } else { const put = () => this.addArea({ shape: 'circle', x, z, r: s.r, delay: .15, dur: s.dur, tick: s.tick / (s.curse ? 1 : this.st.as), dm: s.dm, type: s.type, team: 0, curse: s.curse, fx: s.fxk, seek: s.fol || s.kor, lenK: !s.fol, afz: s.afz }); put(); if (s.dbl) this.after(s.dur * .6, put); } if (s.fence) this.after(s.delay ? s.delay * .6 : 0, () => fence(this, s, x, z, s.r * (s.delay ? 1.25 : 1.05), Math.max(3.5, s.dur || 5))); if (s.pool2) this.addArea({ shape: 'circle', x, z, r: s.r * 1.2, delay: s.delay || .3, dur: 5, tick: .5, dm: s.dm * s.pool2, type: s.type, team: 0, fx: fxOf(s.type), pr: 1 }); if (s.pool && s.fxk === 'rain') this.addArea({ shape: 'circle', x, z, r: s.r, delay: .4, dur: s.dur + 1, tick: .5, dm: s.dm * s.pool * 2, type: 'fire', team: 0, fx: 'burn', pr: 1 }); for (let k = 0; k < (s.rains || 0); k++) { const b = a + Math.PI / 2 + k * (s.rains > 2 ? TAU / s.rains : Math.PI); this.addArea({ shape: 'circle', x: x + Math.sin(b) * s.r * 1.4, z: z + Math.cos(b) * s.r * 1.4, r: s.r, delay: .3 + k * .2, dur: s.dur, tick: s.tick / this.st.as, dm: s.dm, type: s.type, team: 0, fx: s.fxk }); } break; }
      case 'spin': this.spin = { t: s.dur, k: 0, sk: s }; p.anim = { s: 'spin', t: 0, T: s.dur }; break;
      case 'buff': this.buff({ id: s.id, name: s.name, ico: s.ico, t: s.dur, T: s.dur, bag: s.bag, titan: s.titan, pls: s.pls.map(u => ({ ...u })), dm: s.dm, sk: s }); nova(p.x, p.z, s.r, s.dm, { knock: s.knock || 3, stun: s.stun }); if (s.heal) p.hp = Math.min(this.st.mhp, p.hp + this.st.mhp * s.heal); this.ev('shake', { a: .4 }); this.snd('roar'); break;
      case 'summon': { if (s.hn && s.unit === 'guard') s.dur += s.hn; const same = this.allies.filter(q => q.unit === s.unit); while (same.length > s.max - s.n) { const o = same.shift(); if (!o) break; this.allies.splice(this.allies.indexOf(o), 1); } for (let k = 0; k < s.n; k++) { const an = R() * TAU, x = p.x + Math.sin(an) * 2, z = p.z + Math.cos(an) * 2, ok = this.L.free(x, z, .4, p.y); const m = this.mkMob('a_' + s.unit, ok ? x : p.x, ok ? z : p.z, 1); Object.assign(m, { ally: true, unit: s.unit, life: s.dur, dur: s.dur, dm: s.dm, type: s.type, leg: s.leg, stomper: s.stomper, sk: s }); if (s.leg && s.unit === 'wolf' && !s.psc) m.sc *= 1.4; if (s.psc) m.sc *= s.psc; this.allies.push(m); this.ev('spawn', { x: m.x, z: m.z, type: s.type }); } if (s.abuff) this.buff({ id: s.id + 'p', name: s.name, ico: s.ico, t: s.dur, T: s.dur, pls: [{ ...s.abuff }], dm: s.dm, sk: s }); break; }
      case 'trap': for (let k = 0; k < s.n; k++) { const an = a + (k - (s.n - 1) / 2) * .8, l = Math.min(D, 6) + R(); this.addArea({ shape: 'circle', x: p.x + Math.sin(an) * l, z: p.z + Math.cos(an) * l, r: s.r, trap: 1.6, delay: .4, life: 14, dm: s.dm, burst: 1.8, dur: s.dur, tick: .5, type: s.type, team: 0, fx: fxOf(s.type), heads: s.heads, hm: s.dm, tsh: s.tsh, tfl: s.tfl }); } break;
      case 'chain': { let t = null, bd = 1e9; for (const m of this.near(c.aim.x, c.aim.z, 6)) { const q = d2(m, c.aim); if (d2(p, m) < s.range + 2 && q < bd) { bd = q; t = m; } } if (!t) for (const m of this.near(p.x, p.z, s.range)) { const q = d2(m, p) + Math.abs(angDiff(a, angTo(p, m))) * 6; if (q < bd) { bd = q; t = m; } } this.chain(p, t, s.n, s.dm, s.type, s.sky); if (s.hx && t) nova(t.x, t.z, s.hx, s.dm * .35, { stun: .6 }); if (s.fork && t) { let k = 0; for (const m of this.near(t.x, t.z, 9)) if (m !== t && m.def !== 'urn' && k++ < s.fork) this.chain(p, m, s.n, s.dm * .8, s.type, 0); } for (let k = 0; k < (s.orbl || 0); k++) this.addProj({ x: p.x, z: p.z, a: a + (k - (s.orbl - 1) / 2) * .5, sp: 6.5, r: .9, life: 3, pierce: 99, dm: s.dm * .75, type: s.type, team: 0, model: 'spark', sc: 1.9, emit: .2, fx: 1, proc: 1 }); if (!t) this.ev('arc', { x: p.x, z: p.z, x2: p.x + Math.sin(a) * 9, z2: p.z + Math.cos(a) * 9, type: s.type }); break; }
      case 'corpse': { const cs = this.corpses.filter(q => hyp(q.x - c.aim.x, q.z - c.aim.z) < 8 && d2(q, p) < 20).sort((q, w) => hyp(q.x - c.aim.x, q.z - c.aim.z) - hyp(w.x - c.aim.x, w.z - c.aim.z)).slice(0, s.n); if (!cs.length) { const L = Math.min(D, 14); nova(p.x + Math.sin(a) * L, p.z + Math.cos(a) * L, s.r * .8, s.dm * .5); } cs.forEach((q, k) => { this.corpses.splice(this.corpses.indexOf(q), 1); this.after(k * .1, () => { nova(q.x, q.z, s.r, s.dm); this.snd('boom'); if (k < 4) for (const f of s.cfl) effect(this, { type: s.type, ...f }, q.x, q.z, { m: s.dm }); if (s.pool) this.addArea({ shape: 'circle', x: q.x, z: q.z, r: s.r * .8, delay: .1, dur: 3, tick: .5, dm: s.dm * s.pool, type: s.type, team: 0, fx: fxOf(s.type), pr: 1 }); if (s.again) this.after(.6, () => { nova(q.x, q.z, s.r * 1.5, s.dm * s.again, { stun: .4 }); this.snd('boom'); }); }); }); break; }
      case 'volley': this.vol = { t: s.dur, k: 0, sk: s }; break;
    }
    X('me', p.x, p.z); { const L = Math.min(D, 16); X('aim', sx0 + Math.sin(a) * L, sz0 + Math.cos(a) * L); }
  }
  chain(from, t, n, dm, type, sky) { const vod = this.hero.cls === 'mag' && spoj(this, 5), hit = new Set(); let cur = from; for (let k = 0; k < n && t; k++) { hit.add(t); if (vod && t.st.frz > 0 && n < 16) n++; this.ev('arc', { x: cur.x, z: cur.z, x2: t.x, z2: t.z, type }); this.hitMob(t, dm, type); cur = t; if (sky) { this.ev('strike', { x: t.x, z: t.z, type }); for (const m of this.near(t.x, t.z, 2.8)) this.hitMob(m, dm * sky, type, { proc: 1, quiet: 1 }); } let nx = null, bd = 9; for (const m of this.near(cur.x, cur.z, 8)) if (!hit.has(m)) { const q = d2(m, cur); if (q < bd) { bd = q; nx = m; } } t = nx; } }
  addProj(o) { const q = { id: ++ID, y: this.L.hAt(o.x, o.z) + 1.1, t: 0, vx: Math.sin(o.a) * o.sp, vz: Math.cos(o.a) * o.sp, hit: new Set(), ...o }; if (q.team === 0) { if (o.sk === undefined) q.sk = this._sk; if (this.projs.length > 240) return q; } this.projs.push(q); return q; }
  addArea(o) { const a = { id: ++ID, t: 0, delay: 0, dur: 0, tick: .3, k: 0, ang: 0, y: this.L.hAt(o.x, o.z, this.p.y), hit: new Set(), ...o }; if (a.team === 0 && o.sk === undefined) a.sk = this._sk; this.areas.push(a); return a; }
  // ---------- poškodenie ----------
  hitMob(m, mult, type, o = {}) {
    if (m.hp <= 0 || m.hide) return; if (m.def === 'urn') { m.hp = 0; m.gone = true; this.ev('urn', { x: m.x, z: m.z }); this.snd('urn'); if (R.chance(.35)) this.drop('gold', m.x, m.z, this.goldAmt(m) * .7); else if (R.chance(.12)) this.drop('orb', m.x, m.z); return; }
    if (m.boss && !m.clone && this.w.open && this.boss !== m) return; if (m.inv) { this.ev('num', { x: m.x, z: m.z, y: m.y, txt: 'Imúnny', c: '#aaa' }); return; } m.awake = true; m.idleT = 0;
    const s = this.st, sk = o.sk === undefined ? this._sk : o.sk; let d = this.hitDmg(type, mult) * R.range(.88, 1.12); let crit = !o.proc && R() * 100 < s.crit + (sk && sk.crb || 0); if (crit) d *= s.critd; if (m.boss || m.named) d *= 1 + s.b.bossd / 100; if (m.st.shock > 0) d *= 1.2; if (m.st.curse > 0) d *= 1.35; if (m.st.vul > 0) d *= 1 + m.vulv / 100; if (m.st.vn > 0) d *= 1 + m.vnv / 100; { const c = podm(this, m, !!o.minion); if (c) d *= 1 + c / 100; } if (sk) { m.lsk = sk; if (sk.bd && (m.boss || m.el)) d *= 1 + sk.bd / 100; if (sk.ex && m.hp < m.mhp * sk.ex) d *= 3; if (sk.sd && m.st.stun > 0) d *= 1 + sk.sd / 100; d *= spojSila(this, m, sk); } else m.lsk = null; if (m.mods.includes('tank')) d *= .8; if (o.minion) d *= 1 + s.b.minion / 100;
    m.hp -= d; m.flash = .12; this.ev('num', { x: m.x, z: m.z, y: m.y + 1.6 * m.sc, n: d, crit, type }); if (!o.quiet || R.chance(.3)) this.ev('hit', { x: m.x, z: m.z, y: m.y + .9 * m.sc, type, crit, m, me: o.me }); this.snd('hit');
    const e2 = sk && sk.elx === type ? 2 : 1; if (type === 'fire') this.dot(m, 'burn', d * .25 * e2, 3); if (type === 'pois') this.dot(m, 'pois', d * .4 * e2 * (sk && sk.bl ? 1 + sk.bl : 1), 4); else if (sk && (sk.bl || sk.elx === 'phys')) this.dot(m, 'blee', d * ((sk.bl || 0) * .5 + (sk.elx === 'phys' ? .5 : 0)), 4); if (type === 'cold') m.st.chill = 2.2; if (type === 'light' && R.chance(.4)) m.st.shock = 3;
    const cc = m.boss ? 0 : m.el ? .4 : 1; if (o.stun && cc) m.st.stun = Math.max(m.st.stun || 0, o.stun * cc * (1 + s.k.stun / 100)); if (o.freeze) { m.st.chill = 3; if (cc) m.st.frz = o.freeze * cc; } zasah(this, m, o, mult, d, crit, cc);
    if (s.b.ls && !o.minion) this.leech(Math.min(d * s.b.ls / 100, s.mhp * .04)); if (sk) skHit(this, m, sk, type, o); poZasahu(this, m, o, mult, d, type, sk); if (!o.proc) { this.proc('hit', m); if (crit) this.proc('crit', m); }
    if (m.hp <= 0) this.kill(m); else if (m.boss) this.bossPhase(m);
  }
  dot(m, k, d, t) { d *= 1 + this.st.b.dotd / 100; const c = m.st[k]; if (!c || c.t <= 0) m.st[k] = { d: d / t, t }; else { c.d = Math.min(c.d + d / t * .7, Math.max(c.d, d / t * 5)); c.t = t; } }
  proc(on, e) { if (this.procs.length) this.as(null, () => this.proc2(on, e)); }
  proc2(on, e) {
    const p = this.p;
    for (const q of this.procs) { if (q.on !== on || !R.chance(q.ch)) continue; const key = '_p' + (q.txt || q.on + q.e + (q.type || '')); if ((on !== 'roll' || q.icd) && this[key] > this.time) continue; this[key] = this.time + (q.icd || .3); const x = e.x, z = e.z;
      if (q.do === 'nova') { this.ev('nova', { x, z, r: q.r, type: q.type, bez: 1 }); for (const m of this.near(x, z, q.r)) this.hitMob(m, q.mult, q.type, { proc: 1 }); }
      else if (q.do === 'bolt') { const o = R() * TAU; for (let k = 0; k < q.n; k++) this.addProj({ x, z, a: o + k / q.n * TAU, sp: 17, r: .5, life: .8, pierce: 2, dm: q.mult, type: q.type, team: 0, model: 'bolt', proc: 1 }); }
      else if (q.do === 'chain') { let t = null, bd = 1e9; for (const m of this.near(x, z, 9)) if (m !== e) { const D = d2(m, e); if (D < bd) { bd = D; t = m; } } const mm = q.mult; let cur = e, hit = new Set([e]); for (let k = 0; k < q.n && t; k++) { hit.add(t); this.ev('arc', { x: cur.x, z: cur.z, x2: t.x, z2: t.z, type: q.type }); this.hitMob(t, mm, q.type, { proc: 1 }); cur = t; t = this.near(cur.x, cur.z, 8).find(m => !hit.has(m)); } if (e.hp > 0) this.hitMob(e, mm, q.type, { proc: 1 }); }
      else if (q.do === 'meteor') { this.ev('meteor', { x, z, r: q.r, T: .6, type: q.type }); this.later.push({ t: .6, f: () => { this.ev('nova', { x, z, r: q.r, type: q.type }); this.snd('meteor'); for (const m of this.near(x, z, q.r)) this.hitMob(m, q.mult, q.type, { proc: 1 }); } }); }
      else if (q.do === 'heal') { this.p.hp = Math.min(this.st.mhp, this.p.hp + this.st.mhp * q.mult); this.ev('heal'); } else if (q.do === 'cdr') { this.p.cds.fill(0); this.ev('heal', { c: 1 }); } else if (q.do === 'gold') this.drop('gold', x, z, this.goldAmt(e) * 2); else effect(this, { ...q, bez: 1 }, x, z, { a: on === 'crit' || on === 'hit' ? angTo(p, e) : null });
    }
  }
  goldAmt() { const l = this.w.lvl || 1; return Math.round((3 + l * 1.7) * R.range(.7, 1.4) * (1 + this.st.b.gf / 100)); }
  kill(m) {
    if (m.dead) return; m.dead = true; m.hp = 0; if (!m.ally) this.emit('kill', { m }); hod(this, m); const s = this.st, p = this.p; this.ev('die', { m, x: m.x, z: m.z }); if (m.lsk && !m.noloot) skKill(this, m, m.lsk); if (m.clone || m.noloot) { this.ev('nova', { x: m.x, z: m.z, r: 2, type: m.d.type }); return; }
    poSmrti(this, m); this.hero.kills++; this.corpses.push(m.cp = { x: m.x, z: m.z, t: 14 }); if (s.b.hok) p.hp = Math.min(s.mhp, p.hp + s.b.hok); if (s.b.mok) p.mp = Math.min(s.mmp, p.mp + s.b.mok); this.proc('kill', m);
    const w = m.boss ? 30 : m.named ? 12 : m.el === 2 ? 8 : m.el ? 4 : 1; p.flc += w; p.fmc += w; while (p.flc >= 9) { p.flc -= 9; p.fl = Math.min(3, p.fl + 1); } while (p.fmc >= 9) { p.fmc -= 9; p.fm = Math.min(3, p.fm + 1); }
    if (m.boss) return this.bossDead(m); const l = m.lvl, act = this.w.act, mf = s.b.mf; let xp = XP(l) * (.55 + .45 * (m.d.hp || 1)) * (m.named ? 8 : m.el === 2 ? 6 : m.el ? 3.5 : Math.pow(DENS(this.w), -.35)); if (m.summoned) xp *= .3; this.addXp(xp); if (m.summoned && R.chance(.7)) return;
    if (m.mods.includes('fire')) this.addArea({ shape: 'circle', x: m.x, z: m.z, r: 3.4, delay: .8, dmg: m.dmg * 1.4, type: 'fire', team: 1, boom: 1 });
    if (R.chance(.2) || m.el) this.drop('gold', m.x, m.z, this.goldAmt() * (m.el ? 3 : 1)); if (R.chance(.055)) this.drop('orb', m.x, m.z); if (m.el && R.chance(.6) || R.chance(.012)) this.drop('ess', m.x, m.z, m.el ? R.int(1, 3) : 1);
    const it = (r) => this.drop('item', m.x, m.z, I.makeItem(this.hero.cls, l + R.int(-1, 1), act, r)); if (m.named) { it(2); it(I.rollRar(mf, 1, l)); if (R.chance(.12)) it(3); if (l >= 8 && R.chance(.05)) it(5); if (this.hero.ng && R.chance(.02 + .015 * this.hero.ng)) it(6); } else if (m.el) { it(I.rollRar(mf, m.el * .8, l)); if (m.el === 2 || R.chance(.3)) it(I.rollRar(mf, .5, l)); } else if (R.chance(.055 * Math.pow(DENS(this.w), -.5))) it(I.rollRar(mf, 0, l));
  }
  drop(kind, x, z, v, own) { const q = dropSpot(this, x, z, R()), d = { id: ++ID, kind, x: q.x, z: q.z, y: this.L.hAt(q.x, q.z, this.p.y), sx: x, sz: z, t: 0 }; if (kind === 'item') { d.item = v; d.own = own; if (v.rar >= 3 && !own) this.snd('legend'); } else d.n = Math.max(1, Math.round(v || 1)); this.drops.push(d); return d; }
  hurt(d, type, dot, src) {
    const p = this.p, s = this.st; if (p.dead || this.god || this.w.open && this.inSite) return; if (!dot) { if (p.inv > 0) { return; } if (R() * 100 < s.evade) { this.ev('num', { x: p.x, z: p.z, y: p.y + 2, txt: 'Úhyb', c: '#cfe' }); return; } }
    d *= R.range(.9, 1.1); d *= type === 'phys' ? 1 - s.mit : (1 - s.res[type] / 100) * (1 - s.mit * .35); d *= (1 - s.dr) * branim(this, src); d = ranaTriedy(this, d, dot, src); if (d <= 0) return; if (s.k.dr && p.hn) d *= 1 - s.k.dr * p.hn / 100; if (p.odv) { d = blok(this, d, dot, src); if (d <= 0) return; } else if (!dot && d > s.mhp * .05 && !(this._hnT > this.time)) { this._hnT = this.time + 1; hnev(this, 1); } if (d >= p.hp && dych(this)) return; p.hp -= d; p.lastHit = src || p.lastHit; if (!dot) { p.flash = .15; this.ev('phit', { x: p.x, z: p.z, y: p.y + 1, d: d / s.mhp, m: src }); this.snd('hurt'); this.proc('hurt', p); if (type === 'cold') p.slow = 1.2; if (type === 'pois') p.dot = { d: d * .15, t: 3, type }; if (type === 'fire') p.dot = { d: d * .2, t: 2, type }; if (src && src.hp > 0 && s.b.thorns) this.hitMob(src, s.b.thorns / 100, 'phys', { proc: 1 }); }
    if (p.hp <= 0) { p.hp = 0; p.dead = true; p.anim = { s: 'die', t: 0, T: 1 }; this.hero.deaths++; this.cast = this.spin = this.vol = this.rollS = p.odv = null; p.hn = p.ay = 0; this.goal = null; if (this.boss) this.w.mercy = Math.min(6, (this.w.mercy || 0) + 1); this.ev('dead', { by: p.lastHit }); this.snd('death'); }
  }
  respawn() { const p = this.p, h = this.hero; p.dead = false; p.dot = null; p.hp = this.st.mhp; p.mp = this.st.mmp; p.fl = p.fm = 3; p.cds.fill(0); h.gold = Math.floor(h.gold * .95); p.anim = { s: 'idle', t: 0, T: 1 }; this.buffs = []; this.recalc(); this.enterZone(this.w.open && this.lastReg != null ? this.lastReg : this.w.z, this.lastWp); p.inv = 2; const n = this.w.mercy; if (n) { this.buff({ id: 'mercy', name: 'Milosť Iskry', ico: '🕯️', t: 600, T: 600, bag: { dmg: n * 8, dr: n * 5 } }); this.msg('Milosť Iskry ťa posilňuje', '#ffe28a'); } }
  flask(k) { const p = this.p, s = this.st; if (p.dead) return; const f = 1 + s.b.flask / 100; if (k === 0) { if (p.fl < 1 || p.hp >= s.mhp) return; p.fl--; p.heal = s.mhp * .45 * f; p.healR = p.heal / 1.6; p.hp = Math.min(s.mhp, p.hp + s.mhp * .12 * f); } else { if (p.fm < 1 || p.mp >= s.mmp) return; p.fm--; p.mp = Math.min(s.mmp, p.mp + s.mmp * .6 * f); } this.snd('flask'); this.ev('heal', { m: k }); }
  // ---------- interakcie ----------
  use(u) {
    const h = this.hero, p = this.p; if (u.used) return; this.emit('use', { u }); const own = this.useKind[u.kind]; if (own) return own(u);
    if (u.kind === 'wp') { if (!this.w.town) { const rg = this.w.open ? u.reg : this.w.z, a = h.wps[rg] || (h.wps[rg] = [0]); if (!a.includes(u.wp)) { a.push(u.wp); this.ev('save'); this.snd('portal'); } this.lastWp = u.wp; if (this.w.open) this.lastReg = u.reg; } this.ev('ui', { open: 'map' }); }
    if (u.kind === 'npc') { this.ev('ui', { open: u.role, npc: u }); } if (u.kind === 'stash') this.ev('ui', { open: 'stash' });
    if (u.kind === 'portal') { const r = this.ret; this.ret = null; if (r) { if (r.isl) this.enterIsland({ x: r.x, z2: r.z2, z: r.z }); else this.enterZone(r.z, 0, r.z < 5 ? null : { x: r.x, z: r.z2 }); this.snd('portal'); } }
    if (u.kind === 'rest') this.rest();
    if (u.kind === 'exit') this.nextZone();
    if (u.kind === 'seal') { if (u.guard && u.guard.hp > 0) { this.msg(u.guard.awake ? 'Pečať chráni jej strážca' : 'Strážca pečate sa prebúdza!', '#ff9a6a'); this.snd(u.guard.awake ? 'err' : 'roar'); u.guard.awake = true; return; } u.used = true; const s = h.seals[this.w.z]; s[u.i] = 1; const n = s.reduce((a, b) => a + b, 0); this.ev('seal', { x: u.x, z: u.z, n }); this.snd('seal' + n); this.msg(n < 3 ? ['Pečať času rozbitá ({0}/3)', n] : 'Všetky pečate padli. Brána do svätyne je otvorená!', '#ffe28a'); if (n === 3) this.bar(this.L, false); this.addXp(XP(this.w.lvl) * 12); this.ev('save'); }
    if (u.kind === 'relic') { u.used = true; h.relics[(u.reg ?? this.w.z) + '_' + h.ng] = 1; h.pp++; this.msg('Relikvia nájdená: +1 pasívny bod', '#7ff0d0'); this.snd('legend'); this.ev('nova', { x: u.x, z: u.z, r: 5, type: 'pois' }); for (let k = 0; k < 2; k++) this.drop('item', u.x, u.z, I.makeItem(h.cls, this.w.lvl + 1, this.w.act, 2)); this.ev('save'); }
    if (u.kind === 'shrine') { u.used = true; const S = [['Oltár hnevu', '🔥', { dmg: 40 }], ['Oltár vetra', '🌬️', { ms: 30, as: 20 }], ['Oltár kameňa', '🗿', { dr: 25, armp: 50 }], ['Oltár šťasteny', '🍀', { mf: 120, gf: 100, crit: 10 }]][u.b]; this.buff({ id: 'shrine', name: S[0], ico: S[1], t: 90, T: 90, bag: S[2] }); p.hp = this.st.mhp; p.mp = this.st.mmp; p.fl = p.fm = 3; this.msg(S[0], '#ffe28a'); this.snd('lvl'); this.ev('nova', { x: u.x, z: u.z, r: 5, type: 'fire' }); }
    if (u.kind === 'chest') { if (u.cursed) { u.used = true; this.msg('Truhlica bola prekliata!', '#ff7a7a'); this.snd('roar'); this.w.trig.push({ k: 'waves', r: u.area || this.L.rooms[u.room], n: 0, t: .8, u, live: [] }); return; } u.used = true; this.snd('chest'); this.chestLoot(u.x, u.z, u.gold ? 2 : 0); }
  }
  chestLoot(x, z, q) { const l = this.w.lvl, a = this.w.act, c = this.hero.cls; for (let k = 0; k < 2 + q; k++) this.drop('gold', x, z, this.goldAmt() * (1.5 + q)); this.drop('item', x, z, I.makeItem(c, l, a, I.rollRar(this.st.b.mf, .5 + q, l))); if (q) { this.drop('item', x, z, I.makeItem(c, l + 1, a, 2)); this.drop('item', x, z, I.makeItem(c, l, a, I.rollRar(this.st.b.mf, 1, l))); this.drop('ess', x, z, R.int(2, 5)); if (R.chance(.15)) this.drop('item', x, z, I.makeItem(c, l + 1, a, 3)); if (l >= 8 && R.chance(.06)) this.drop('item', x, z, I.makeItem(c, l + 1, a, 5)); } }
  pick(d) { const h = this.hero; if (d.gone) return false; if (d.kind === 'item') { if (h.inv.length >= 48) { this.msg('Inventár je plný. Predmet ostal na zemi.', '#ff9a6a'); this.snd('err'); return false; } h.inv.push(d.item); this.ev('got', { item: d.item }); this.emit('item', { item: d.item }); this.snd('pick'); } else if (d.kind === 'gold') { h.gold += d.n; this.ev('num', { x: d.x, z: d.z, y: d.y + 1, txt: '+' + d.n, c: '#ffd75a' }); this.snd('gold'); } else if (d.kind === 'ess') { h.ess += d.n; this.ev('num', { x: d.x, z: d.z, y: d.y + 1, txt: ['+{0} esencia', d.n], c: '#7ff0d0' }); this.snd('pick'); } else { this.p.hp = Math.min(this.st.mhp, this.p.hp + this.st.mhp * .25); this.p.mp = Math.min(this.st.mmp, this.p.mp + this.st.mmp * .25); this.ev('heal'); this.snd('orb'); } d.gone = true; const k = this.drops.indexOf(d); if (k >= 0) this.drops.splice(k, 1); return true; }
  pickAll(r = 9) { const l = this.drops.filter(d => d.kind === 'item' && d2(d, this.p) < r).sort((a, b) => d2(a, this.p) - d2(b, this.p)); if (!l.length) return this.msg('Nablízku neleží žiadny predmet', '#c8c0b0'); for (let k = 0; k < l.length; k++) if (this.hero.inv.length >= 48) { this.msg(['Inventár je plný. Na zemi ostalo vecí: {0}', l.length - k], '#ff9a6a'); this.snd('err'); break; } else this.pick(l[k]); }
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
    if (Z.hazard && !this.boss && !p.dead && !this.safe() && d2(p, L.start) > 26) { w.hz = (w.hz === undefined ? 8 : w.hz) - dt; if (w.hz <= 0) { w.hz = R.range(6, 10); const ty = { fire: 'fire', sun: 'fire', storm: 'light', wave: 'cold', light: 'light', soul: 'pois', void: 'cold', spear: 'phys' }[Z.hazard]; for (let k = 0; k < 4; k++) { const x = p.x + (k ? R.range(-7, 7) : 0), z = p.z + (k ? R.range(-7, 7) : 0); this.addArea({ shape: 'circle', x, z, r: 2.3, delay: 1.3 + k * .15, dmg: DM(w.lvl) * 1.3, type: ty, team: 1, boom: 1, sky: 1 }); } } }
    // vstup do arény
    const b = this.mobs.find(m => m.boss && (!w.open || m.zone === w.z)); if (b && b.hp > 0 && !this.boss && !p.dead && hyp(p.x - L.boss.x, p.z - L.boss.z) < L.boss.hw * CELL - 4) { this.boss = b; b.awake = true; b.co = bossBrain(this, b); b.co2 = bossEnv(this, b); b.wait = 2.6; b.wait2 = 9; b.anim = { s: 'roar', t: 0, T: 2.4 }; b.t0 = this.time; this.bar(L, true); this.projs = []; this.ev('boss', { b }); this.snd('boss'); }
  }
  bossPhase(b) { const n = b.B.ph.length, k = Math.floor((1 - b.hp / b.mhp) * n); if (k > b.ph && k < n) { b.ph = k; b.co = bossBrain(this, b); b.co2 = bossEnv(this, b); b.wait2 = 5; b.sc = b.B.model.s * (1 + k * .09); b.inv = true; b.wait = 1.8; b.act = b.dash = b.jump = null; b.hide = false; this.areas = this.areas.filter(a => a.team === 0); b.anim = { s: 'roar', t: 0, T: 1.7 }; this.later.push({ t: 1.6, f: () => { b.inv = false; } }); this.snd('roar'); this.ev('shake', { a: .7 }); this.ev('phase', { b, k, n }); this.ev('press', { x: b.x, z: b.z, r: 13, type: b.d.type }); this.ev('nova', { x: b.x, z: b.z, r: 8, type: b.d.type }); this.drop('orb', b.x, b.z); this.drop('orb', b.x, b.z); } }
  bossDead(b) {
    const h = this.hero, z = b.zone ?? this.w.z, Z = ZONES[z], first = !h.done.includes(z); this.ev('bossdead', { b, first, z }); this.snd('bossdie'); h.bossT[b.boss] = Math.round(this.time - (b.t0 || 0)); this.boss = null; this.bar(this.L, false); this.areas = this.areas.filter(a => a.team === 0); this.projs = []; for (const m of this.mobs) if (m.summoned || m.clone) { m.hp = 0; m.dead = true; this.ev('die', { m, x: m.x, z: m.z }); }
    this.addXp(XP(b.lvl) * 45); if (first) { h.done.push(z); h.pend = b.boss; this.drop('item', b.x, b.z, I.makeRelic(h.cls, b.boss, b.lvl, Z.act)); } else this.drop('item', b.x, b.z, I.makeItem(h.cls, b.lvl, Z.act, R.chance(.5) ? 3 : 2)); for (let k = 0; k < 4; k++) this.drop('item', b.x, b.z, I.makeItem(h.cls, b.lvl, Z.act, k < 2 ? 2 : I.rollRar(this.st.b.mf, 2, h.ng ? b.lvl : 0))); if (first && z % 5 === 4 || z > 1 && R.chance(.3)) this.drop('item', b.x, b.z, I.makeItem(h.cls, b.lvl + 1, Z.act, 5)); if (first && z === 14 || h.ng && R.chance(.2 + .1 * Math.min(MAXNG, h.ng))) this.drop('item', b.x, b.z, I.makeItem(h.cls, b.lvl + 1, Z.act, 6)); for (let k = 0; k < 6; k++) this.drop('gold', b.x, b.z, this.goldAmt() * 4); this.drop('ess', b.x, b.z, 8);
    let ex = b.hx, ez = b.hz; if (hyp(b.x - ex, b.z - ez) < 5) for (let k = 0; k < 16; k++) { const a = Math.PI + k * .3927, X = b.hx + Math.sin(a) * 6, Z = b.hz + Math.cos(a) * 6; if (hyp(b.x - X, b.z - Z) > 5 && this.L.free(X, Z, 1.4, this.L.hAt(b.hx, b.hz))) { ex = X; ez = Z; break; } } // portál bokom od koristi
    this.emit('boss', { z }); if (z === 14) this.later.push({ t: 3.3, keep: 1, f: () => { this.uses.push(this.mkUse('exit', ex, ez, 'Koniec času', { r: 3, y: this.L.hAt(ex, ez) })); } }); if (first) this.later.push({ t: 4.5, keep: 1, f: () => this.ev('ui', { open: 'boon', god: b.boss }) }); this.ev('save');
  }
  takeBoon(g, i) { this.hero.boons.push([g, i]); delete this.hero.pend; this.recalc(); this.snd('legend'); this.ev('save'); }
  // portál, ktorý zostane po Saturnovi
  nextZone() { this.ev('ui', { open: 'ending' }); }
  canNG() { const h = this.hero; return h.done.length >= 15 && !this.boss; }
  newGamePlus() { const h = this.hero; if (h.ng >= MAXNG) h.again = (h.again || 0) + 1; h.ng = Math.min(Math.max(MAXNG, h.ng), h.ng + 1); h.ngm = Math.max(h.ngm || 0, h.ng); this.X = NGX(h.ng); h.relics = Object.fromEntries(Object.entries(h.relics).filter(([k]) => !k.endsWith('_' + h.ng))); h.done = []; h.shop = null; h.wps = { 0: [0] }; h.seals = {}; this.zc = {}; this.ret = null; h.isl = {}; this.useKind = {}; this._bus = {}; this.w = null; this.enterTown(0); }
  unlocked(z) { return z === 0 || this.hero.done.includes(z - 1); }
  // ---------- príšery ----------
  step(m, tx, tz, sp, dt) { // pohyb k cieľu cez pole vzdialeností
    const L = this.L, D = hyp(tx - m.x, tz - m.z); if (D < .05) return false; m.pt = (m.pt || 0) - dt; if (m.pt <= 0) { m.pt = R.range(.2, .35); m.dir = L.line(m.x, m.z, tx, tz, .4); if (!m.dir) { const c = L.i(m.x, m.z), f = L.flow; let best = c, bv = f[c] < 0 ? 999 : f[c]; for (const o of [1, -1, L.w, -L.w]) { const n = c + o; if (f[n] >= 0 && f[n] < bv && L.link(c, n)) { bv = f[n]; best = n; } } if (best === c && f[c] < 0) { m.nx = null; } else { m.nx = L.cx(best) + R.range(-.3, .3); m.nz = L.cz(best) + R.range(-.3, .3); } } }
    let gx = tx, gz = tz; if (!m.dir) { if (m.nx == null) return false; gx = m.nx; gz = m.nz; if (hyp(gx - m.x, gz - m.z) < .4) m.pt = 0; } const a = Math.atan2(gx - m.x, gz - m.z), v = sp * (m.st.chill > 0 ? .6 : 1) * (m.st.curse > 0 ? .6 : 1); m.rot = lerpA(m.rot, a, dt * 9); const mv = L.move(m, Math.sin(a) * v * dt, Math.cos(a) * v * dt, Math.min(.6, m.r)); if (m.anim.s !== 'run') m.anim = { s: 'run', t: R(), T: 1 }; return mv;
  }
  updMobs(dt) {
    const p = this.p, act = []; let dead = 0;
    for (const m of this.mobs) {
      if (m.hp <= 0) { dead++; m.deadT = (m.deadT || 0) + dt; if (m.dead3) padaj(this, m, dt); continue; } m.flash = Math.max(0, (m.flash || 0) - dt); if (m.def === 'urn') continue; const D = m.D = d2(m, p); if (this.w.open && m.awake && !m.boss && !m.clone) { if (D > 45 || p.dead && D > 20) { this.calm(m); continue; } if (this.inSite) { const s = this.inSite, q = hyp(m.x - s.x, m.z - s.z2); if (q < s.r + 1.5) { this.L.move(m, (m.x - s.x) / (q || 1) * m.spd * dt, (m.z - s.z2) / (q || 1) * m.spd * dt); m.act = m.dash = m.jump = null; if (m.anim.s !== 'run') m.anim = { s: 'run', t: 0, T: 1 }; } else { m.anim.t += dt; if (m.anim.s === 'run') m.anim = { s: 'idle', t: 0, T: 1 }; } continue; } } if (m.awake && !m.boss && !m.jump && !m.dash && (m.rT = (m.rT || 0) + dt) > 1.5) { m.rT = 0; this.L.snap(m); if (m.named && hyp(m.x - m.hx, m.z - m.hz) > 34) m.back = 1; } if (D > 48 && !m.awake) continue; m.anim.t += dt; act.push(m); const s = m.st;
      for (const k of ['burn', 'pois', 'blee']) if (s[k] && s[k].t > 0) { s[k].t -= dt; const d = s[k].d * dt; if (!m.inv) { m.hp -= d; s[k].acc = (s[k].acc || 0) + d; if ((s[k].k = (s[k].k || 0) + dt) > .6) { this.ev('num', { x: m.x, z: m.z, y: m.y + 1.4 * m.sc, n: s[k].acc, type: k === 'burn' ? 'fire' : k === 'pois' ? 'pois' : 'phys', small: 1 }); s[k].k = 0; s[k].acc = 0; } if (m.hp <= 0) { this.kill(m); break; } } } if (m.hp <= 0) continue; if (m.boss && (s.burn || s.pois || s.blee)) this.bossPhase(m);
      for (const k of ['chill', 'shock', 'curse', 'vul', 'vn', 'net', 'mk', 'cel']) if (s[k] > 0) s[k] -= dt; if (m.kx || m.kz) { this.L.move(m, m.kx * dt, m.kz * dt); m.kx *= 1 - dt * 8; m.kz *= 1 - dt * 8; if (Math.abs(m.kx) + Math.abs(m.kz) < .3) m.kx = m.kz = 0; }
      if (m.air && krok(this, m, dt)) continue; if (m.born > 0) { m.born -= dt; continue; } if (s.frz > 0) { s.frz -= dt; m.anim.t -= dt; continue; } if (s.stun > 0) { s.stun -= dt; m.act = null; m.dash = null; continue; }
      if (m.boss || m.clone) { this.updBoss(m, dt); continue; }
      if (m.back) { this.goHome(m, D, dt); continue; }
      if (!m.awake) { if (!p.dead && !(this.w.open && this.inSite) && D < 15 && this.L.flow[this.L.i(m.x, m.z)] >= 0 || (D < 12 && this.L.shot(m.x, m.z, p.x, p.z) && ['ranged', 'caster'].includes(m.d.ai))) { m.awake = true; for (const o of this.mobs) if (o !== m && o.hp > 0 && !o.boss && d2(o, m) < 7) o.awake = true; } continue; }
      if (p.dead || p.cih && D > 1.8) { m.act = null; if (m.anim.s !== 'idle') m.anim = { s: 'idle', t: 0, T: 1 }; continue; } this.ai(m, D, dt);
    }
    for (let i = 0; i < act.length; i++) { const a = act[i]; if (!a.awake || a.hp <= 0 || a.boss || a.air) continue; for (let j = i + 1; j < act.length; j++) { const b = act[j]; if (b.hp <= 0 || b.air) continue; const dx = b.x - a.x, dz = b.z - a.z, q = (a.r + b.r) * .95, dd = dx * dx + dz * dz; if (dd < q * q && dd > 1e-4) { const D = Math.sqrt(dd), f = (q - D) * .4 / D; if (!b.boss) this.L.move(b, dx * f, dz * f, .4); this.L.move(a, -dx * f, -dz * f, .4); } } }
    if (dead > 12) for (let i = this.mobs.length - 1; i >= 0; i--) if (this.mobs[i].hp <= 0 && (this.mobs[i].deadT > (this.mobs[i].boss ? 6 : 3) || this.mobs[i].gone)) this.mobs.splice(i, 1);
  }
  strike(m, r, arc, mult = 1) { const p = this.p; if (hyp(p.x - m.x, p.z - m.z) < r + p.r && Math.abs(p.y - m.y) < 1.6 && Math.abs(angDiff(m.rot, angTo(m, p))) < arc / 2 + .3) { this.hurt(m.dmg * mult, m.d.type, false, m); if (m.mods.includes('vamp')) m.hp = Math.min(m.mhp, m.hp + m.mhp * (m.named ? .006 : m.el === 2 ? .012 : .03)); } }
  begin(m, s, T, f, at = .55) { m.act = { t: 0, T, at: T * at, f }; m.anim = { s, t: 0, T, at }; }
  shootAt(m, o = {}) { const p = this.p, a = angTo(m, p) + (o.off || 0); m.rot = angTo(m, p); const ty = m.d.type; this.addProj({ x: m.x + Math.sin(a) * .6, z: m.z + Math.cos(a) * .6, a, sp: o.sp || 13, r: o.r || .35, life: o.life || 2, dmg: m.dmg * (o.mult || .9), type: ty, team: 1, src: m, model: o.model || (ty === 'phys' ? 'arrow' : 'bolt'), home: o.home }); this.snd(ty === 'phys' ? 'bow' : 'c' + ty); }
  // odtiahnutý menovaný nepriateľ sa vracia po svojich a lieči sa; presunie sa naraz, len keď ho nevidno
  goHome(m, D, dt) {
    const L = this.L; m.act = m.dash = m.jump = null; m.hp = Math.min(m.mhp, m.hp + m.mhp * .15 * dt);
    if (D > 28) { this.calm(m); return; }
    if ((m.backT = (m.backT || 0) - dt) <= 0 || !m.way || !m.way.length) { m.backT = 1; m.way = L.path(m.x, m.z, m.hx, m.hz) || [{ x: m.hx, z: m.hz }]; }
    while (m.way.length > 1 && hyp(m.way[0].x - m.x, m.way[0].z - m.z) < .5) m.way.shift();
    if (hyp(m.hx - m.x, m.hz - m.z) < 2) { m.back = 0; m.awake = false; m.way = null; m.anim = { s: 'idle', t: 0, T: 1 }; return; }
    const a = Math.atan2(m.way[0].x - m.x, m.way[0].z - m.z), v = m.spd * 1.3 * dt; m.rot = lerpA(m.rot, a, dt * 9); L.move(m, Math.sin(a) * v, Math.cos(a) * v, Math.min(.6, m.r)); if (m.anim.s !== 'run') m.anim = { s: 'run', t: 0, T: 1 };
  }
  ai(m, D, dt) {
    const p = this.p, ai = m.d.ai, L = this.L; m.cd -= dt * this.X.tempo;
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
      case 'leap': if (m.cd <= 0 && D > 4.5 && D < 11) { const x = p.x, z = p.z; if (L.free(x, z, .5, L.hAt(x, z))) { m.rot = angTo(m, p); const ar = this.addArea({ shape: 'circle', x, z, r: 1.9, delay: .75, dmg: m.dmg * 1.2, type: m.d.type, team: 1, src: m }); m.jump = { ar, t: -.2, T: .55, x: m.x, z: m.z, y: m.y, tx: x, tz: z }; m.anim = { s: 'leap', t: 0, T: .75 }; m.cd = 4; break; } } if (!melee()) this.step(m, p.x, p.z, m.spd, dt); break;
      case 'slam': if (D < rg + 1.4 && sameY && m.cd <= 0) { const a = angTo(m, p); m.rot = a; const x = m.x + Math.sin(a) * 2.4, z = m.z + Math.cos(a) * 2.4; this.addArea({ shape: 'circle', x, z, r: 3.1, delay: .95, dmg: m.dmg * 1.35, type: m.d.type, team: 1, boom: 1, src: m, stun: .3 }); this.begin(m, 'slam', 1.4, () => { this.ev('shake', { a: .25 }); }, .68); m.cd = 2.4; } else if (D < rg + .6) idle(); else this.step(m, p.x, p.z, m.spd, dt); break;
      case 'explode': if (D < 2.4) { m.st.stun = 9; m.anim = { s: 'roar', t: 0, T: .8 }; this.addArea({ shape: 'circle', x: m.x, z: m.z, r: 3.2, delay: .8, dmg: m.dmg, type: m.d.type, team: 1, boom: 1 }); this.later.push({ t: .8, f: () => { if (m.hp > 0) this.kill(m); } }); } else this.step(m, p.x, p.z, m.spd, dt); break;
      case 'blink': if (m.cd <= 0 && D > 5 && D < 14) { const a = p.rot + Math.PI + R.range(-.6, .6), x = p.x + Math.sin(a) * 2, z = p.z + Math.cos(a) * 2; if (L.free(x, z, .5, p.y)) { this.ev('blink', { x: m.x, z: m.z, x2: x, z2: z }); m.x = x; m.z = z; m.y = L.hAt(x, z); m.cd = .45; break; } } if (!melee(rg, .7)) this.step(m, p.x, p.z, m.spd, dt); break;
    }
  }
  // tempo útokov bohov: s každým priechodom rýchlejšie, pod štvrtinou života sa ešte rozzúria
  get tm() { const b = this.boss; return b ? this.X.tempo * (this.hero.ng && b.hp < b.mhp * .25 ? 1.12 : 1) : 1; }
  updBoss(m, dt) { dt *= this.tm;
    const p = this.p, L = this.L; if (!m.awake || p.dead) { return; }
    if (m.dash) { const q = m.dash; q.t -= dt; L.move(m, Math.sin(q.a) * q.sp * dt, Math.cos(q.a) * q.sp * dt, .7); if (!q.hit && d2(m, p) < m.r + 1.3) { q.hit = true; this.hurt(m.dmg * 1.5, m.d.type, false, m); } if (q.t <= 0) m.dash = null; }
    if (m.jump) { const q = m.jump; q.t += dt; const k = clamp(q.t / q.T, 0, 1); m.x = lerp(q.x, q.tx, k); m.z = lerp(q.z, q.tz, k); m.y = L.hAt(q.tx, q.tz, m.y) + Math.sin(k * Math.PI) * 5; if (k >= 1) { m.jump = null; m.y = L.hAt(m.x, m.z); } }
    if (m.clone) { m.life -= dt; if (m.life <= 0) { this.kill(m); return; } } if (m.chase && !m.dash && !m.jump) { const D = d2(m, p); if (D > m.r + 2.2) this.step(m, p.x, p.z, m.spd * (1 + m.ph * .08), dt); else { m.rot = lerpA(m.rot, angTo(m, p), dt * 6); if (m.anim.s === 'run') m.anim = { s: 'idle', t: 0, T: 1 }; } } else if (m.face) m.rot = lerpA(m.rot, angTo(m, p), dt * 5);
    m.wait -= dt; let g = 0; while (m.wait <= 0 && m.co && g++ < 20) { const r = m.co.next(); if (r.done) break; m.wait += r.value || .01; }
    if (m.co2 && !m.inv) { m.wait2 -= dt; if (m.wait2 <= 0) { const r = m.co2.next(); m.wait2 = r.done ? 1e9 : r.value || .05; } }
  }
  updAllies(dt) {
    const p = this.p; for (let i = this.allies.length - 1; i >= 0; i--) {
      const m = this.allies[i]; if (!m) continue; if (m.dm0 == null) m.dm0 = m.dm; m.dm = m.dm0 * vlciSila(this, m) * mrtviSila(this, m); const mk = 1 + (this.st.b.minion || 0) / 100, q = m.sk && !m.tmp ? m.sk : {}; this._sk = m.sk || null; m.life -= dt; if (q.mpx && (m.px = (m.px == null ? 1 : m.px) - dt) <= 0) { m.px = 2.5; effect(this, { ...q.mpx }, m.x, m.z, { m: m.dm * mk }); } if (m.stomper && m.tg && m.tg.hp > 0 && (m.stT = (m.stT == null ? 1 : m.stT) - dt) <= 0 && d2(m, m.tg) < 7) { m.stT = 3; m.anim = { s: 'slam', t: 0, T: .9 }; const Q = m; this.after(.45, () => effect(this, { do: 'stomp', type: Q.type, m: .8, r: 6 }, Q.x, Q.z, { m: Q.dm * mk })); } m.anim.t += dt; if (m.life <= 0) { if (q.mbx) { this.ev('nova', { x: m.x, z: m.z, r: q.mbx, type: m.type }); for (const o of this.near(m.x, m.z, q.mbx)) this.hitMob(o, m.dm * 2.5, m.type, { minion: 1, proc: 1 }); } if (!m.tmp) this.ev('spawn', { x: m.x, z: m.z, type: 'pois' }); const ix = this.allies.indexOf(m); if (ix >= 0) this.allies.splice(ix, 1); continue; } m.cd -= dt * (1 + (q.mas || 0) / 100); if (d2(m, p) > 24) { m.x = p.x; m.z = p.z; m.y = p.y; } let t = m.tg; m.tt = (m.tt || 0) - dt; if (!t || t.hp <= 0 || m.tt <= 0) { m.tt = .5; t = null; let bd = 1e9; const KO = m.unit === 'wolf' && korist(this, p.x, p.z, 15); for (const o of this.near(p.x, p.z, 15)) if (o.def !== 'urn' && !o.inv) { const q = d2(o, m); if (q < bd && (o.awake || q < 9)) { bd = q; t = o; } } if (KO) t = KO; m.tg = t; }
      const go = (tx, tz, k = 1) => { const a = Math.atan2(tx - m.x, tz - m.z), v = m.spd * k * dt; m.rot = lerpA(m.rot, a, dt * 10); if (!this.L.move(m, Math.sin(a) * v, Math.cos(a) * v, .3) && (m.stk = (m.stk || 0) + dt) > 1) { m.stk = 0; m.x = p.x; m.z = p.z; m.y = p.y; } if (m.anim.s !== 'run') m.anim = { s: 'run', t: 0, T: 1 }; };
      if (m.anim.s === 'atk' && m.anim.t < m.anim.T) continue; if (t && q.mrg && d2(m, t) < 10 && this.L.shot(m.x, m.z, t.x, t.z)) { m.rot = angTo(m, t); if (m.cd <= 0) { m.cd = 1; m.anim = { s: 'atk', t: 0, T: .5 }; const n = 1 + (q.mrn || 0); for (let k = 0; k < n; k++) this.addProj({ x: m.x, z: m.z, a: m.rot + (k - (n - 1) / 2) * .16, sp: 22, r: .4, life: .7, dm: m.dm, type: m.type, team: 0, model: m.type === 'phys' ? 'bone' : 'bolt', proc: 1, minion: 1 }); this.snd('bow'); } else if (m.anim.s === 'run') m.anim = { s: 'idle', t: 0, T: 1 }; } else if (t) { if (d2(m, t) < m.r + t.r + 1) { m.rot = angTo(m, t); if (m.cd <= 0) { m.cd = m.unit === 'guard' ? 1.1 : .8; m.anim = { s: 'atk', t: 0, T: .5 }; const g = m.unit === 'guard' || m.leg; this.after(.25, () => { const H = { minion: 1, proc: 1, freeze: q.mfz && R.chance(.35) ? q.mfz : 0 }; if (q.mhx && R.chance(q.mhx)) { this.ev('nova', { x: t.x, z: t.z, r: 3, type: m.type }); for (const o of this.near(t.x, t.z, 3)) this.hitMob(o, m.dm, m.type, { minion: 1, proc: 1 }); } if (g) { const gr = m.unit === 'guard' ? 3.4 : 2.4; if (m.unit === 'guard' || R.chance(.35)) this.ev('nova', { x: t.x, z: t.z, r: gr, type: m.type }); for (const o of this.near(t.x, t.z, gr)) this.hitMob(o, m.dm, m.type, H); } else if (t.hp > 0) this.hitMob(t, m.dm, m.type, H); }); } else if (m.anim.s === 'run') m.anim = { s: 'idle', t: 0, T: 1 }; } else go(t.x, t.z); } else if (m.tmp) { // dočasní pomocníci bez nepriateľa idú pokojne za hrdinom
        const s = Math.sin(p.rot), c = Math.cos(p.rot), side = (m.id % 5 - 2) * .9; let x = p.x - s * 2.6 + c * side, z = p.z - c * 2.6 - s * side, stop = .9; if (!this.L.free(x, z, .3, p.y)) { x = p.x; z = p.z; stop = 2.6; } const D = d2(m, { x, z }); if (D > stop + (m.anim.s === 'run' ? 0 : .7)) go(x, z, D < 4 ? .65 : 1); else if (m.anim.s !== 'idle') m.anim = { s: 'idle', t: 0, T: 1 }; } else if (d2(m, p) > 3.5) go(p.x, p.z); else if (m.anim.s !== 'idle') m.anim = { s: 'idle', t: 0, T: 1 };
    } this._sk = null;
  }
  updProjs(dt) {
    const p = this.p, L = this.L, PR = this.projs; for (let i = PR.length - 1; i >= 0; i--) {
      if (this.projs !== PR) return; const q = PR[i]; if (!q) continue; this._sk = q.team === 0 ? q.sk || null : null; q.t += dt; let kill = q.t > q.life; if (q.re && (q.rt = (q.rt || 0) + dt) > q.re) { q.rt = 0; q.hit.clear(); }
      if (q.home) { let t = null; if (q.team) t = p; else { let bd = 9; for (const m of this.near(q.x, q.z, 8)) if (m.def !== 'urn' && !q.hit.has(m)) { const D = d2(m, q); if (D < bd) { bd = D; t = m; } } } if (t) { const a = Math.atan2(q.vx, q.vz), b = angTo(q, t), n = a + clamp(angDiff(a, b), -q.home * dt * 2, q.home * dt * 2), sp = q.sp; q.vx = Math.sin(n) * sp; q.vz = Math.cos(n) * sp; } }
      if (q.fx) kill = projMove(this, q, dt, kill); const vd = q.team ? dt * this.tm * (p.hd && hodinyV(this, q.x, q.z) ? .08 : 1) : dt; if (q.team && vd < dt * .2) q.t -= dt * .9; q.x += q.vx * vd; q.z += q.vz * vd; if (!q.team && (q.lane || q.model === 'icearrow' && !q.orb)) spikes(this, q, vd); const c = L.i(q.x, q.z); if (c < 0) kill = true; else if (L.flag[c]) { const h = L.hAtI(c, q.x, q.z); if (L.solid(c, q.x, q.z) && !q.ghost) kill = true; else if (h > q.y + .75 && !q.ghost) kill = true; else q.y = lerp(q.y, h + 1.1, dt * 10); }
      if (!kill) { if (q.team === 0) { for (const m of this.near(q.x, q.z, q.r)) if (!q.hit.has(m) && Math.abs(m.y - q.y) < 3.4) { q.hit.add(m); if (q.explode) { if (q.model === 'skull' && m.def !== 'urn' && q.pierce > 0) { q.pierce--; this.ev('nova', { x: q.x, z: q.z, r: q.explode, type: q.type, st: 1 }); for (const e of this.near(q.x, q.z, q.explode)) this.hitMob(e, q.dm, q.type, { proc: q.proc }); continue; } kill = true; break; } this.hitMob(m, q.dm, q.type, { proc: q.proc, knock: q.kn || .4, freeze: q.fz, stun: q.stun, quiet: q.proc, minion: q.minion }); if (m.def !== 'urn') { if (q.fx && projHit(this, q, m) === 2) break; if (q.pierce-- <= 0) { kill = true; break; } } } } else if (!p.dead && hyp(p.x - q.x, p.z - q.z) < q.r + p.r && Math.abs(p.y + 1 - q.y) < 1.8 && !q.hit.has(p)) { if (p.inv > 0) { q.hit.add(p); } else { this.hurt(q.dmg, q.type, false, q.src); if (q.stay) { q.hit.add(p); this.later.push({ t: .7, f: () => q.hit.delete(p) }); } else kill = true; } } }
      if (kill && q.bmr && !q.back) { kill = false; projMove(this, q, 0, true); } if (kill) { if (q.fx) projEnd(this, q); if (q.explode) { this.ev('nova', { x: q.x, z: q.z, r: q.explode, type: q.type, st: 1 }); this.snd('boom'); for (const m of this.near(q.x, q.z, q.explode)) this.hitMob(m, q.dm, q.type, { knock: 1, proc: q.proc }); if (q.pool) this.addArea({ shape: 'circle', x: q.x, z: q.z, r: q.explode * .85, delay: .1, dur: 2.5, tick: .5, dm: q.dm * q.pool, type: q.type, team: 0, fx: 'burn', pr: 1 }); if (q.split) { const o = R() * TAU; for (let k = 0; k < q.split; k++) this.addProj({ x: q.x, z: q.z, a: o + k / q.split * TAU, sp: 13, r: .4, life: .5, dm: q.dm * .28, type: q.type, team: 0, model: q.model, explode: q.explode * .75, proc: 1 }); } } else if (!q.quietEnd) this.ev('spark', { x: q.x, z: q.z, y: q.y, type: q.type }); const k = PR.indexOf(q); if (k >= 0) PR.splice(k, 1); }
    } this._sk = null;
  }
  inArea(a, x, z, r) {
    const dx = x - a.x, dz = z - a.z, D = hyp(dx, dz); switch (a.shape) {
      case 'circle': return D < a.r + r; case 'ring': return D < a.r + r && D > a.r - a.w - r; case 'donut': return D < a.r + r && D > a.r2; case 'cone': return D < a.r + r && (D < r || Math.abs(angDiff(a.ang, Math.atan2(dx, dz))) < a.arc / 2 + r / Math.max(D, 1));
      case 'line': { const s = Math.sin(a.ang), c = Math.cos(a.ang), l = dx * s + dz * c, w = Math.abs(dx * c - dz * s); return l > -r && l < a.len + r && w < a.w / 2 + r; } case 'safe': return D < a.r && !a.safe.some(q => hyp(x - q.x, z - q.z) < q.r); } return false;
  }
  updAreas(dt) {
    const p = this.p; for (let i = this.areas.length - 1; i >= 0; i--) {
      const a = this.areas[i]; if (!a) continue; this._sk = a.team === 0 ? a.sk || null : null; if (a.tsh || a.seek || a.fence) areaTick(this, a, dt); if (a.trap) { a.life -= dt; a.arm = (a.arm || 0) + dt; if (a.life <= 0) { this.areas.splice(i, 1); continue; } if (a.arm > a.delay && this.near(a.x, a.z, a.trap).some(m => m.def !== 'urn')) { a.trap = 0; a.t = a.delay; celuste(this, a); this.ev('nova', { x: a.x, z: a.z, r: a.r, type: a.type }); this.snd('boom'); for (const m of this.near(a.x, a.z, a.r)) this.hitMob(m, a.dm * a.burst, a.type); if (a.tfl) for (const f of a.tfl) effect(this, { type: a.type, ...f }, a.x, a.z, { m: a.hm }); if (a.heads) effect(this, { do: 'souls', type: a.type, n: a.heads, m: .8 }, a.x, a.z, { m: a.hm }); a.dm *= .45; } else continue; }
      a.t += a.team === 1 ? dt * this.tm : dt; if (a.t < a.delay) continue; if (a.src && a.src.hp <= 0 && !a.lit && a.shape !== 'circle') { this.areas.splice(i, 1); continue; } if (!a.lit) { a.lit = true; if (a.boom) { this.ev('nova', { x: a.x, z: a.z, r: a.r, type: a.type, sky: a.sky }); this.snd(a.zv || (a.sky ? 'meteor' : 'boom')); } else if (a.team === 1 && !a.tele) this.ev('flash', { a }); if (a.onFire) a.onFire(a); }
      if (a.tele) { this.areas.splice(i, 1); continue; } if (a.rotV) a.ang += a.rotV * dt; if (a.grow) a.r += a.grow * dt; if (a.fol) { a.x = a.fol.x; a.z = a.fol.z; } if (a.pull && !p.dead && d2(a, p) < a.r) { const g = angTo(p, a), D = d2(a, p); if (D > 1.5 && p.inv <= 0) this.L.move(p, Math.sin(g) * a.pull * dt, Math.cos(g) * a.pull * dt); }
      const once = !a.dur || a.grow || a.one, apply = () => { if (a.team === 0) { for (const m of this.mobs) if (m.hp > 0 && !m.hide && Math.abs(m.x - a.x) < 14 && this.inArea(a, m.x, m.z, m.r * .7)) { if (a.curse && m.def !== 'urn') m.st.curse = 1; this.hitMob(m, a.dm, a.type, { stun: a.stun, freeze: a.afz, quiet: !!a.dur, proc: a.pr || !!a.dur && R.chance(.7) }); } } else if (!p.dead && !(once && a.hit.has(p)) && this.inArea(a, p.x, p.z, p.r * .5)) { if (p.inv > 0) { if (a.grow) a.hit.add(p); return; } if (once) a.hit.add(p); if (a.dmg) this.hurt(a.dmg, a.type, false, a.src); if (a.slow) p.slow = .6; if (a.stun) p.stun = Math.max(p.stun || 0, a.stun); } };
      if (a.grow || a.one) apply(); else { a.k -= dt; if (a.k <= 0) { a.k += a.tick; apply(); } } if (a.t >= a.delay + a.dur) { const k = this.areas.indexOf(a); if (k >= 0) this.areas.splice(k, 1); }
    } this._sk = null;
  }
}
const L0 = (w) => w.L.start;
// prieskum ostrova sa ukladá po štvorcoch 4×4 políčka
// úloha kraja, na ktorú hráč nesiahol (boh padol ešte v staršej verzii)
const nedotknuta = (t, ng) => { if (!t || typeof t !== 'object' || (t.n || 0) !== ng) return true; const nula = (a) => !Array.isArray(a) || a.every(v => !v); return nula(t.w) && nula(t.o) && nula(t.c) && !t.k && !t.b && !t.f && (!Array.isArray(t.p) || t.p.every(v => v === 1)); };
export function packSeen(L) { const W = Math.ceil(L.w / 4), H = Math.ceil(L.h / 4), a = new Uint8Array(Math.ceil(W * H / 8)); for (let j = 0; j < L.h; j++) for (let i = 0; i < L.w; i++) if (L.seen[j * L.w + i]) { const k = (j >> 2) * W + (i >> 2); a[k >> 3] |= 1 << (k & 7); } return btoa(String.fromCharCode(...a)); }
export function unpackSeen(s, L) { const W = Math.ceil(L.w / 4), H = Math.ceil(L.h / 4); let q; try { q = atob(s); } catch (e) { return; } if (q.length !== Math.ceil(W * H / 8)) return; for (let j = 0; j < L.h; j++) for (let i = 0; i < L.w; i++) { const k = (j >> 2) * W + (i >> 2); if (q.charCodeAt(k >> 3) >> (k & 7) & 1) L.seen[j * L.w + i] = 1; } }
const at = (L, r) => { const p = L.rndIn(r, R, 2); return [p.x, p.z]; };
export const lerpA = (a, b, t) => a + angDiff(a, b) * Math.min(1, t);
