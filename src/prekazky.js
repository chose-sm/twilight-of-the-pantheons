// created by Samuel 26.12.2026
// edited by Samuel 31.12.2026
// ===== Úlohy krajov (Egypt tu, Grécko a Rím v prekazky2.js), brány medzi krajmi a Veľká brána: pravidlá (bez grafiky, beží aj v Node) =====
// placeTasks(g, w) po postavení ostrova; taskState(g, z) pre denník a navigáciu. Stav ostáva v h.isl.task[z] a h.isl.done.
import { rng, clamp, hyp, d2, R, TAU } from './util.js';
import { MOBS, ZONES, BOSSES } from './data.js';
import { HP, XP, WEAK, NEAR } from './sim.js'; import { ulohy2, uprav, HOTOVO, MENA_BRAN, STRAZ } from './prekazky2.js';
import { Tr } from './jazyk.js';

export const TOMBS = ['svätého skarabea', 'svätého ibisa', 'strážneho šakala', 'posvätnej kobry'], FIRES = ['šakala', 'kobry', 'sokola'];
export const MSTEP = Math.PI / 8, TURNS = 3, BURN = 18;
let PID = 1e7;

// ---------- uložený stav ----------
const ngOf = (g) => g.hero.ng || 0;
function isl(g) { const h = g.hero, s = h.isl || (h.isl = {}); if (!s.done || typeof s.done !== 'object') s.done = {}; if (!s.task || typeof s.task !== 'object') s.task = {}; return s; }
const num = (v, a, b, d = a) => Number.isFinite(v) ? clamp(v, a, b) : d;
const arr = (v, n, a, b, d) => Array.from({ length: n }, (_, i) => num(v && v[i], a, b, d));
export const rnd = (g, z) => rng((g.hero.seed || 1) % 1000003 + z * 7717 + ngOf(g) * 131 + 5);
// poškodený alebo cudzí stav sa oreže na platné hodnoty; iná Nová hra+ začína odznova
function state(g, z) {
  const S = isl(g); let t = S.task[z]; if (!t || typeof t !== 'object' || t.n !== ngOf(g)) t = S.task[z] = { n: ngOf(g) };
  t.ok = t.ok || g.hero.done.includes(z) ? 1 : 0; // boh padol (napr. uložená hra z 3.0): úloha je splnená
  if (z > 4) uprav(t, z, () => rnd(g, z));
  else if (z === 0) t.w = arr(t.w, 3, 0, TURNS).map(Math.floor);
  else if (z === 1) { t.o = arr(t.o, 4, 0, 1).map(Math.floor); t.c = arr(t.c, 3, 0, 1).map(Math.floor); t.k = num(t.k, 0, 1) | 0; t.q = num(t.q, 0, 2) | 0; }
  else if (z === 2) t.p = arr(t.p, 2, 0, 1, 1);
  else if (z === 3) { if (Array.isArray(t.m)) t.m = arr(t.m, 4, 0, 7).map(Math.floor); t.h = num(t.h, 0, 4) | 0; t.b = num(t.b, 0, 1); t.bw = num(t.bw, 0, 2) | 0; }
  else if (z === 4) { t.f = num(t.f, 0, 3) | 0; t.c = arr(t.c, 3, 0, 1).map(Math.floor); }
  return t;
}
export const solved = (g, z) => !!state(g, z).ok;
const flag = (g, k) => !!isl(g).done[k + '_' + ngOf(g)];
const setFlag = (g, k) => { isl(g).done[k + '_' + ngOf(g)] = 1; };

// ---------- pomôcky ----------
const say = (g, txt, col = '#ffe28a') => g.msg(txt, col);
function free(L, x, z, r = 1) { const i = L.i(x, z); return i >= 0 && L.flag[i] === 1 && L.free(x, z, r, L.hAt(x, z)); }
// voľné miesto vo vzdialenosti d od bodu; a0 = prednostný smer
function spot(L, x, z, d, a0 = 0, r = 1) { for (let k = 0; k < 24; k++) { const a = a0 + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * TAU / 24, px = x + Math.sin(a) * d, pz = z + Math.cos(a) * d; if (free(L, px, pz, r)) return { x: px, z: pz }; } const i = L.near(x + Math.sin(a0) * d, z + Math.cos(a0) * d, 8); return i >= 0 ? { x: L.cx(i), z: L.cz(i) } : { x, z }; }
function spawn(g, P, z, at, n, o = {}) {
  const w = P.w, L = w.L, Z = ZONES[z], lvl = g.zlvl(z), out = [], ids = o.easy ? WEAK : Z.mobs.filter(q => MOBS[q]), main = R.pick(ids);
  for (let k = 0; k < n; k++) {
    const id = k % 3 === 2 ? R.pick(ids) : main; let x = at.x, zz = at.z;
    for (let t = 0; t < 40; t++) { const a = R() * TAU, l = R.range(o.r0 ?? 4, o.r1 ?? 8), px = at.x + Math.sin(a) * l, pz = at.z + Math.cos(a) * l; if (free(L, px, pz, .7)) { x = px; zz = pz; break; } }
    const m = g.mkMob(id, x, zz, lvl); if (k === 0 && o.elite) g.elite(m, o.elite); if (o.awake) { m.awake = true; m.born = .7; g.ev('spawn', { x: m.x, z: m.z, type: m.d.type }); } if (o.weak) m.summoned = true; m.task = z; w.mobs.push(m); out.push(m);
  }
  if (o.awake && !o.quiet) g.snd('roar'); return out;
}
const alive = (P, list, at, far = 45) => list ? list.filter(m => m.hp > 0 && !m.gone && P.w.mobs.includes(m) && d2(m, at) < far) : [];
const wake = (list) => { for (const m of list) m.awake = true; };
const fx = (g, u, k) => { u.fx = { k, t: g.time }; };
// držanie alebo kliknutie: činnosť trvá T sekúnd; preruší ju pohyb, úhyb alebo naozaj silný zásah
function act(g, P, u, T, fn) { if (P.act && P.act.u === u) return; stop(P); const p = g.p; g.goal = null; g.path = null; p.rot = Math.atan2(u.x - p.x, u.z - p.z); P.act = { u, t: 0, T, fn, x: p.x, z: p.z, hp: p.hp }; u.prog = .001; p.anim = { s: 'cast', t: 0, T }; }
function stop(P) { const a = P.act; if (!a) return; a.u.prog = 0; P.act = null; }
function tickAct(g, P, dt) {
  const a = P.act; if (!a) return; const p = g.p;
  if (p.dead || g.rollS || g.inp.dir || d2(p, a) > .8 || (g.goal && g.goal.u !== a.u)) return stop(P);
  if (a.hp - p.hp > g.st.mhp * .12) { stop(P); return say(g, 'Silný zásah ťa prerušil', '#ff9a6a'); }
  a.hp = p.hp; a.t += dt; a.u.prog = Math.min(1, a.t / a.T); if (p.anim.s === 'idle') p.anim = { s: 'cast', t: 0, T: a.T };
  if (a.t >= a.T) { stop(P); p.anim = { s: 'idle', t: 0, T: 1 }; a.fn(); g.ev('save'); }
}

// ---------- otvorenie cesty ----------
function block(P, u, on) { if (u && u.shut !== on) { u.shut = on; P.w.L.cellBlock(u.pid, on); } }
function solve(g, P, z, delay = 0) {
  const t = state(g, z); if (t.ok) return; t.ok = 1; const u = P.T[z].gate;
  if (u) { u.open = true; u.used = true; u.anim = Infinity; t.sc = 1; queue(P, { u, kind: 'task', z, min: delay + .6 }); }
  say(g, ['Voda opadla a z Nílu sa vynorila hrádza k Sobekovmu chrámu!', 'Anubisova hrobka je otvorená!', 'Preklad spadol a rozdrvil bránu!', 'Slnečný lúč prepálil pečať pyramídy!', 'Ohne duší horia. Cesta k Sutechovi je voľná!'][z] || HOTOVO[z]); 
  g.addXp(XP(g.zlvl(z)) * 14); g.ev('task', { z, k: 'done', n: 1 }); g.emit?.('task', { z, k: 'done', n: 1 }); g.ev('save');
}

const velka = (g) => 'great' + (g.w.act || ''); // Veľká brána každej krajiny má vlastnú značku
// ---------- krátke scény: kamera skĺzne k bráne, brána sa otvorí a kamera sa vráti ----------
// kým beží, hrdina je nedotknuteľný a príšery stoja; Esc a medzerník ju preskočia, pohyb ju ruší až po 2,5 s
export const SCENE = { task: 4.2, gate: 4.2, great: 5 };
const LEAD = .9, HOLD = 2.5;
const queue = (P, q) => { if (!P.queue.some(v => v.u === q.u)) P.queue.push({ age: 0, ...q }); };
const calm = (g) => !g.mobs.some(m => m.awake && m.hp > 0 && !m.hide && m.def !== 'urn' && d2(m, g.p) < 14);
function begin(g, P, q) {
  const u = q.u, great = q.kind === 'great', T = SCENE[q.kind], k = great ? 0 : u.kind === 'regiongate' ? u.shift || 0 : q.z ? u.shift || 0 : 0;
  const f = great ? { x: u.x - 2.2, z: u.z - 2.2 } : { x: u.x + Math.sin(u.ry || 0) * k, z: u.z + Math.cos(u.ry || 0) * k };
  u.anim = g.time + LEAD; u.dur = great ? 4 : 2.6; if (u.kind === 'regiongate') u.used = true;
  if (q.kind === 'task') delete state(g, q.z).sc; else setFlag(g, great ? velka(g) : 'gate' + u.reg);
  g.scene = { u, kind: q.kind, z: q.z, t: g.time, dur: T, fx: f.x, fz: f.z, fy: u.y || 0, x: g.p.x, y: g.p.y, zz: g.p.z, zoom: great ? 1.65 : 1.2, far: hyp(f.x - g.p.x, f.z - g.p.z) > 30, snd: great ? 'velkabrana' : q.z === 2 ? 'pad' : q.z === 0 && q.kind === 'task' ? 'voda' : 'gate' };
  g.goal = null; g.path = null; g.inp.roll = false; stop(P); g.ev('save');
}
function tickScene(g, P, dt) {
  const s = g.scene;
  if (!s) {
    const q = P.queue[0]; if (!q) return; if (g.p.dead || g.boss || P.act) return; q.age += dt;
    if (q.age >= q.min && (calm(g) || q.age >= q.min + 6)) { P.queue.shift(); begin(g, P, q); }
    return;
  }
  const e = g.time - s.t; g.p.inv = Math.max(g.p.inv || 0, .3); g.p.dot = null;
  if (s.snd && e >= LEAD) { g.snd(s.snd); g.ev('shake', { a: .4 }); s.snd = null; }
  if (s.skip) { s.u.anim = -99; g.scene = null; }
  else if (e >= s.dur || g.p.dead) g.scene = null;
}
// vstup počas scény: prvé chvíle sa zahodí, potom ju pohyb ukončí
function sceneInput(g) {
  const s = g.scene, i = g.inp, moved = !!(i.dir || i.roll || g.goal);
  if (moved && g.time - s.t > HOLD) { s.skip = true; return; }
  i.dir = null; i.roll = false; if (i.use) i.use.fill(false); g.goal = null; g.path = null;
}

// ---------- región 0: stavidlové kolesá ----------
function wheelUse(g, P, u) {
  const t = state(g, 0), n = t.w[u.i]; if (t.ok || n >= TURNS) return;
  const foes = alive(P, u.mobs, u, 8); if (foes.length) { wake(foes); g.snd('err'); return say(g, 'Stráže ti nedovolia točiť kolesom', '#ff9a6a'); }
  act(g, P, u, 1.4, () => {
    t.w[u.i] = n + 1; fx(g, u, 'turn'); g.snd('koleso'); g.ev('shake', { a: .15 });
    if (n + 1 < TURNS) { u.mobs = spawn(g, P, 0, u, u.soft ? (n ? 4 : 3) : u.calm ? (n ? 5 : 4) : n ? 7 : 5, { awake: 1, elite: n && !u.soft && !u.calm ? 1 : 0, r0: 5, r1: 9, easy: u.soft }); say(g, n ? 'Koleso zaškrípalo. Ešte posledné otočenie!' : 'Šum vody prebudil strážcov stavidla!', '#ffb070'); return; }
    const k = t.w.filter(v => v >= TURNS).length; u.used = true; g.addXp(XP(g.zlvl(0)) * 6); say(g, ['Stavidlo povolilo ({0}/3)', k]); g.snd('voda'); g.ev('task', { z: 0, k: 'wheel', n: k });
    if (k >= 3) solve(g, P, 0, 1.2);
  });
}
// ---------- región 1: kľúč v hrobke ----------
export function tombPlan(g) { const r = rnd(g, 1), sym = r.shuffle([0, 1, 2, 3]), key = r.int(0, 3), rest = r.shuffle([0, 1, 2, 3].filter(i => i !== key)); return { sym, key, clue: rest.map(i => sym[i]) }; }
function keeper(g, P, u) {
  const m = spawn(g, P, 1, u, 1, { awake: 1, elite: 2, r0: 3, r1: 5 })[0]; m.mhp *= 2.4; m.hp = m.mhp; m.sc *= 1.15; m.named = true; m.uq = 1; m.name = m.nm = 'Strážca kľúča'; m.keeper = 1;
  P.keep = { m, u, waves: state(g, 1).q, list: [] }; keeperWave(g, P);
}
function keeperWave(g, P) { const K = P.keep; K.waves = Math.min(2, K.waves + 1); state(g, 1).q = K.waves - 1; K.list = spawn(g, P, 1, K.u, K.waves > 1 ? 9 : 7, { awake: 1, elite: K.waves > 1 ? 2 : 1, r0: 5, r1: 10 }); K.m.inv = true; say(g, 'Strážca kľúča sa kryje za svojou strážou – najprv ju pobi!', '#ffb070'); }
function tombUse(g, P, u) {
  const t = state(g, 1), plan = tombPlan(g); if (t.ok || t.o[u.i]) return; if (P.keep && P.keep.m.hp > 0) { g.snd('err'); return say(g, 'Najprv poraz strážcu kľúča', '#ff9a6a'); }
  const foes = alive(P, u.mobs, u, 11); if (foes.length) { wake(foes); g.snd('err'); return say(g, 'Stráže hrobky ti nedovolia otvoriť ju', '#ff9a6a'); }
  act(g, P, u, 1.5, () => {
    t.o[u.i] = 1; fx(g, u, 'open'); g.snd('koleso'); g.ev('shake', { a: .25 });
    if (u.i === plan.key) { say(g, 'Hrobka ožila: toto je strážca kľúča!', '#ff9a6a'); keeper(g, P, u); }
    else { u.used = true; u.mobs = spawn(g, P, 1, u, 7, { awake: 1, elite: 2, r0: 3, r1: 7, weak: 1 }); say(g, 'Prázdna hrobka! Zo stien lezú strážcovia', '#ff9a6a'); }
  });
}
function tickKeeper(g, P) {
  const t = state(g, 1); if (t.ok || t.k) return; const plan = tombPlan(g), u = P.T[1].tombs[plan.key]; if (!u) return;
  let K = P.keep;
  // po načítaní hry alebo po smrti sa strážca objaví znova, len čo sa hrdina vráti
  if (K && !P.w.mobs.includes(K.m) && K.m.hp > 0) K = P.keep = null;
  if (!K) { if (t.o[plan.key] && !g.p.dead && d2(g.p, u) < 20) keeper(g, P, u); return; }
  const m = K.m;
  if (m.hp <= 0) { t.k = 1; P.keep = null; u.used = true; fx(g, u, 'key'); say(g, 'Máš Kľúč Anubisovej hrobky!'); g.snd('kluc'); g.addXp(XP(g.zlvl(1)) * 8); g.ev('task', { z: 1, k: 'key', n: 1 }); g.ev('save'); return; }
  if (m.inv && !alive(P, K.list, m).length) { m.inv = false; say(g, 'Strážca kľúča stratil ochranu!'); g.snd('node'); }
  if (!m.inv && K.waves < 2 && m.hp < m.mhp * .5) keeperWave(g, P);
}
function steleUse(g, P, u) {
  const z = u.reg, t = state(g, z); if (t.ok) return;
  act(g, P, u, 1, () => { const first = !t.c[u.i]; t.c[u.i] = 1; fx(g, u, 'read'); g.snd('node'); say(g, clueText(g, z, u.i), '#bfe8ff'); if (first) g.addXp(XP(g.zlvl(z)) * 2); });
}
// nápovedy: vždy po preložení, lebo vkladané mená sa prekladajú tiež
export function clueText(g, z, i) {
  if (z === 1) return Tr('Na stéle: „Strážca kľúča nespí pod znakom {0}.“', TOMBS[tombPlan(g).clue[i]]);
  const o = fireOrder(g);
  return i === 2 ? Tr('Na stéle: „Oheň {0} nikdy nehorí ako prvý.“', FIRES[o[2]]) : Tr('Na stéle: „Oheň {0} horí skôr ako oheň {1}.“', FIRES[o[i]], FIRES[o[i + 1]]);
}
function gateUse(g, P, u) {
  const z = u.reg, t = state(g, z); if (t.ok) return; if (z > 4) return DVA.brana(g, P, u);
  if (z === 1) { if (!t.k) { g.snd('err'); return say(g, 'Brána Anubisovej hrobky je zamknutá. Kľúč nesie jeho strážca.', '#ff9a6a'); } return act(g, P, u, 1.5, () => { g.snd('kluc'); solve(g, P, 1, .3); }); }
  g.snd('err'); say(g, ['Voda zaplavila hrádzu. Stavidlá otvoria tri kolesá.', '', 'Bránu drží kamenný preklad na dvoch pilieroch. Zbor ich!', 'Pečať roztaví len sústredený slnečný lúč. Natoč zrkadlá.', 'Duše strážia cestu. Zapáľ tri ohne v správnom poradí.'][z], '#bfe8ff');
}
// ---------- región 2: nosné piliere ----------
function pillarProxy(g, P, u) {
  const lvl = g.zlvl(2), mhp = HP(lvl) * g.X.hp * 16, f = state(g, 2).p[u.i];
  return { id: ++PID, pillar: true, u, def: 'pillar', name: 'Nosný pilier', x: u.x, z: u.z, y: u.y, r: 1.35, sc: 2, mhp, hp: mhp * f, d: { hp: 4, ai: 'pillar', type: 'phys', model: {} }, mods: [], st: {}, el: 0, lvl, inv: false, bank: mhp * .06, list: [], tr: [], hitT: -99, woke: 0 };
}
const stageOf = (f) => f > .667 ? 0 : f > .334 ? 1 : 2, EDGE = [.667, .334, 0];
function pillarHit(g, P, m, mult, type) {
  if (m.inv) { g.ev('num', { x: m.x, z: m.z, y: m.y + 3, txt: 'Imúnny', c: '#aaa' }); return; }
  const t = state(g, 2), i = m.u.i; if (t.ok || t.p[i] <= 0) return;
  const s = stageOf(t.p[i]), lim = EDGE[s] * m.mhp;
  let d = g.hitDmg(type, mult) * R.range(.88, 1.12); const crit = R() * 100 < g.st.crit; if (crit) d *= g.st.critd;
  d = Math.min(d, m.mhp * .025, m.bank); if (!(d > 0)) return; m.bank -= d; m.hp = Math.max(lim, m.hp - d); m.hitT = g.time; m.u.hit = g.time;
  g.ev('num', { x: m.x, z: m.z, y: m.y + 3.2, n: d, crit, type }); g.snd('hit');
  if (!m.woke) { m.woke = 1; m.list = spawn(g, P, 2, m, 6, { awake: 1, r0: 6, r1: 10 }); say(g, 'Rachot pilierov privolal stráž!', '#ffb070'); }
  const crossed = m.hp <= lim + 1e-9 * m.mhp;
  t.p[i] = crossed ? (s < 2 ? EDGE[s] - 1e-4 : 0) : m.hp / m.mhp; m.hp = t.p[i] * m.mhp;
  if (!crossed) return;
  fx(g, m.u, 'crack'); g.snd('stlp'); g.ev('shake', { a: .35 });
  if (s === 2) { m.hp = 0; m.u.used = true; fx(g, m.u, 'fall'); const n = t.p.filter(v => v <= 0).length; say(g, ['Pilier sa zrútil ({0}/2)', n]); g.addXp(XP(g.zlvl(2)) * 8); g.ev('task', { z: 2, k: 'pillar', n }); g.goal = null; if (n >= 2) solve(g, P, 2, 1.6); g.ev('save'); return; }
  m.inv = true; m.list = spawn(g, P, 2, m, s ? 9 : 8, { awake: 1, elite: s ? 2 : 1, r0: 5, r1: 10 }); say(g, 'Pilier puká! Kým žijú jeho strážcovia, chráni ho kliatba.', '#ffb070'); g.ev('save');
}
function pillarUse(g, P, u) {
  const m = P.T[2].px[u.i]; if (!m || m.hp <= 0 || state(g, 2).ok) return;
  if (m.inv) say(g, 'Pilier chráni kliatba – poraz jeho strážcov', '#bfe8ff'); else if (!m.woke) say(g, 'Útoč na pilier, kým nepadne', '#bfe8ff');
  g.inp.aim = { x: m.x, z: m.z }; g.setGoal({ m, hold: true });
}
function tickPillars(g, P, dt) {
  if (state(g, 2).ok) return;
  for (const m of P.T[2].px) {
    if (m.hp <= 0) continue; m.bank = Math.min(m.mhp * .06, m.bank + m.mhp / 30 * dt);
    if (m.woke && (g.p.dead || d2(g.p, m) > 40)) continue; // kliatba ostáva: stráž sa nedá obísť odchodom
    if (m.inv && !alive(P, m.list, m).length) { m.inv = false; say(g, 'Kliatba povolila. Udri do piliera!'); g.snd('node'); }
    // kým sa do piliera búši, príšery stále prichádzajú
    if (m.woke && !m.inv && g.time - m.hitT < 5 && (m.tk = (m.tk ?? 8) - dt) <= 0) { m.tk = 8; m.tr = alive(P, m.tr, m); if (m.tr.length < 7) m.tr.push(...spawn(g, P, 2, m, 3, { awake: 1, weak: 1, r0: 7, r1: 11 })); }
  }
}
// ---------- región 3: zrkadlá a slnečný lúč ----------
export const BY = 1.9; // výška lúča nad zemou
const reflect = (d, a) => { const nx = Math.sin(a), nz = Math.cos(a), k = 2 * (d.x * nx + d.z * nz); return { x: d.x - k * nx, z: d.z - k * nz }; };
const dirTo = (a, b) => { const l = hyp(b.x - a.x, b.z - a.z) || 1; return { x: (b.x - a.x) / l, z: (b.z - a.z) / l }; };
// sleduje lúč zo zdroja: vždy zasiahne najbližšie zrkadlo alebo pečať; vracia zlomy cesty a najvyššie po sebe idúce zrkadlo
export function trace(S, M, seal, ang) {
  const pts = [S]; let at = S, d = dirTo(S, M[0]), from = -1, reach = 0, hit = false, order = true;
  for (let n = 0; n < 7; n++) {
    let best = null, bt = 140;
    for (let i = 0; i <= M.length; i++) { if (i === from) continue; const o = i < M.length ? M[i] : seal, rx = o.x - at.x, rz = o.z - at.z, t = rx * d.x + rz * d.z, side = Math.abs(rx * d.z - rz * d.x); if (t > .5 && side < (i < M.length ? .75 : 1.4) && t < bt) { bt = t; best = i; } }
    if (best === null) { pts.push({ x: at.x + d.x * 34, z: at.z + d.z * 34, open: true }); break; }
    if (best === M.length) { pts.push({ x: seal.x, z: seal.z, seal: true }); hit = true; break; }
    pts.push({ x: M[best].x, z: M[best].z, m: best }); if (order && best === reach) reach++; else order = false; // počíta sa len priama reťaz zrkadiel po sebe
    at = M[best]; from = best; d = reflect(d, ang[best]);
  }
  return { pts, reach, hit };
}
// poradie zrkadiel a miesto zdroja tak, aby správne natočenie naozaj doviedlo lúč až na pečať
// začiatočné natočenie: lúč nejde ďalej než na prvé zrkadlo a pootočením jediného zrkadla sa pečať nedá zasiahnuť
export function startTurns(S, Q, seal, base, R) {
  const run = (m) => trace(S, Q, seal, m.map((k, i) => base[i] + k * MSTEP));
  const good = (m) => { const r = run(m); if (r.hit || r.reach > 1) return false; for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++) if (k !== m[i] && run(m.map((v, j) => j === i ? k : v)).hit) return false; return true; };
  for (let n = 0; n < 60; n++) { const m = [0, 1, 2, 3].map(() => 2 + R.int(0, 4)); if (good(m)) return m; }
  const from = R.int(0, 4095); for (let n = 0; n < 4096; n++) { const c = (from + n) % 4096, m = [0, 1, 2, 3].map(i => (c >> i * 3) & 7); if (good(m)) return m; }
  return null;
}
export function solveBeam(L, M, seal, R) {
  const perms = []; const rec = (p, rest) => { if (!rest.length) perms.push(p); rest.forEach((v, i) => rec([...p, v], rest.filter((_, k) => k !== i))); }; rec([], M.map((_, i) => i));
  // najprv poradie, v akom ich rozmiestnil ostrov
  const len = (p) => p.reduce((s, v, k) => s + d2(M[v], k < 3 ? M[p[k + 1]] : seal), 0), first = perms.shift(); perms.sort((a, b) => len(a) - len(b)); perms.unshift(first);
  for (const p of perms) {
    const Q = p.map(i => M[i]), a1 = Math.atan2(Q[1].x - Q[0].x, Q[1].z - Q[0].z);
    for (const [da, dist] of [[1.9, 9], [-1.9, 9], [2.6, 11], [-2.6, 11], [1.3, 8], [-1.3, 8], [3.1, 10], [2.2, 6], [-2.2, 6]]) {
      const a = a1 + da, S = { x: Q[0].x + Math.sin(a) * dist, z: Q[0].z + Math.cos(a) * dist }; if (!free(L, S.x, S.z, .8)) continue;
      const base = Q.map((m, k) => { const i = dirTo(k ? Q[k - 1] : S, m), o = dirTo(m, k < 3 ? Q[k + 1] : seal), nx = o.x - i.x, nz = o.z - i.z; return hyp(nx, nz) < .05 ? Math.atan2(i.z, -i.x) : Math.atan2(nx, nz); });
      const r = trace(S, Q, seal, base); if (!r.hit || r.reach !== 4) continue;
      const start = startTurns(S, Q, seal, base, R); if (start) return { order: p, S, base, start };
    }
  }
  return null;
}
export const mirrorAng = (B, i, k) => B.base[i] + k * MSTEP;
function beam(g, P) {
  const B = P.T[3].beam; if (!B) return; const t = state(g, 3), M = P.T[3].mirrors, ang = M.map((u, i) => mirrorAng(B, i, t.ok ? 0 : t.m[i]));
  M.forEach((u, i) => { u.ang = ang[i]; });
  const r = trace(B.S, M, B.seal, ang); let ly = B.S.y;
  B.pts = r.pts.map(q => { if (q.m != null) ly = M[q.m].y; else if (q.seal) ly = B.seal.y; return [q.x, ly + BY, q.z]; });
  B.hit = r.hit; B.reach = r.reach; B.ver = (B.ver || 0) + 1;
}
function mirrorUse(g, P, u) {
  const t = state(g, 3); if (t.ok) return;
  act(g, P, u, 1, () => {
    t.m[u.i] = (t.m[u.i] + 1) % 8; fx(g, u, 'turn'); g.snd('zrkadlo'); beam(g, P);
    const B = P.T[3].beam, reach = B.hit ? 4 : Math.max(0, B.reach - 1);
    if (reach > t.h) {
      t.h = reach; g.snd('luc'); g.addXp(XP(g.zlvl(3)) * 3);
      if (reach < 4) { say(g, ['Lúč dopadol na ďalšie zrkadlo ({0}/3)', reach]); P.T[3].list = spawn(g, P, 3, P.T[3].mirrors[reach], 7, { awake: 1, elite: reach > 1 ? 1 : 0 }); }
      g.ev('task', { z: 3, k: 'mirror', n: reach });
    }
  });
}
function tickMirrors(g, P, dt) {
  const t = state(g, 3), T = P.T[3], B = T.beam; if (t.ok || !B.hit || g.p.dead || d2(g.p, T.gate) > 70) return;
  const want = t.b < .5 ? 1 : 2;
  if (t.bw < want || !T.list) { t.bw = want; T.list = spawn(g, P, 3, T.gate, 8, { awake: 1, elite: want, r0: 5, r1: 13 }); say(g, want > 1 ? 'Pečať praská! Poslední strážcovia sa vrhajú na lúč.' : 'Pečať sa rozhorela! Ubráň sa, kým neprehorí.', '#ffb070'); g.snd('ohen'); }
  t.b = Math.min(1, t.b + dt / BURN);
  if (t.b >= 1) { if (alive(P, T.list, T.gate).length > 2) { t.b = .99; wake(T.list.filter(m => m.hp > 0)); if (!T.told) { T.told = true; say(g, 'Poraz zostávajúcich strážcov', '#ffb070'); } return; } solve(g, P, 3, .2); }
}
// ---------- región 4: ohne duší ----------
export function fireOrder(g) { return rnd(g, 4).shuffle([0, 1, 2]); }
function fireUse(g, P, u) {
  const t = state(g, 4), F = P.T[4]; if (t.ok || u.lit) return; if (F.wait) { g.snd('err'); return say(g, 'Najprv ubráň práve zapálený oheň', '#ff9a6a'); }
  const foes = alive(P, u.mobs, u, 11); if (foes.length) { wake(foes); g.snd('err'); return say(g, 'Strážcovia ohňa ti nedovolia priblížiť plameň', '#ff9a6a'); }
  // zlé poradie potrestá len raz; kto už pozná obe stély alebo sa raz pomýlil, dostane radu namiesto ďalších príšer
  const dalsi = fireOrder(g)[t.f], vie = t.c.filter(Boolean).length > 1; if (dalsi !== u.i && (vie || t.zle)) { g.snd('err'); return say(g, vie ? ['Tento oheň ešte nie. Teraz je na rade oheň {0}.', FIRES[dalsi]] : 'Tento oheň ešte nie je na rade. Poradie prezradia stély.', '#ffe28a'); }
  act(g, P, u, 1.5, () => {
    if (fireOrder(g)[t.f] === u.i) {
      u.lit = 1; fx(g, u, 'light'); g.snd('ohen'); F.wait = { u, list: spawn(g, P, 4, u, 9, { awake: 1, elite: t.f ? 2 : 1, r0: 5, r1: 10 }) }; say(g, 'Plameň sa chytá… ubráň ho!', '#9fe8ff');
    } else if (F.wait) { /* medzitým sa chytil iný oheň */ } else {
      t.zle = 1; t.f = 0; for (const f of F.fires) { f.lit = 0; f.used = false; fx(g, f, 'out'); } g.snd('roar'); g.ev('shake', { a: .4 }); F.trap = spawn(g, P, 4, u, 10, { awake: 1, elite: 2, r0: 4, r1: 9, weak: 1 }); say(g, 'Zlé poradie! Ohne zhasli a duše zaútočili.', '#ff7a7a');
    }
  });
}
function tickFires(g, P) {
  const t = state(g, 4), F = P.T[4], W = F.wait; if (!W) return;
  if (g.p.dead || d2(g.p, W.u) > 40) { W.u.lit = 0; F.wait = null; fx(g, W.u, 'out'); return; }
  if (alive(P, W.list, W.u).length) return;
  F.wait = null; W.u.lit = 2; W.u.used = true; t.f++; fx(g, W.u, 'burn'); g.snd('ohen'); g.addXp(XP(g.zlvl(4)) * 5); say(g, ['Oheň duší horí ({0}/3)', t.f]); g.ev('task', { z: 4, k: 'fire', n: t.f }); g.ev('save');
  if (t.f >= 3) solve(g, P, 4, 1);
}
// ---------- brány regiónov a Veľká brána ----------
const bossName = (z) => BOSSES[ZONES[z].boss].name;
function rgateUse(g, u) { if (!u.open) { g.snd('err'); say(g, ['Brána sa otvorí, až padne {0}.', bossName(u.reg)], '#bfe8ff'); } }
function greatUse(g, u) {
  const a = g.w.act; if (!u.open) { g.snd('err'); return say(g, ['Veľká brána spí. Prebudí ju až pád boha Sutecha.', 'Veľká brána do Ríma spí. Prebudí ju až pád Dia.'][a], '#bfe8ff'); }
  g.snd('portal'); g.scene = null; g.ret = null; const f = () => g.enterTown(a + 1); if (g.prechod) g.prechod(f); else f();
}
// otvorenie bez kamerovej scény
function hned(g, P, u, k, dur) { P.queue = P.queue.filter(q => q.u !== u); u.wait = false; u.anim = g.time; u.dur = dur; if (u.kind === 'regiongate') u.used = true; setFlag(g, k); g.snd(k.startsWith('great') ? 'velkabrana' : 'gate'); g.ev('shake', { a: .3 }); g.ev('save'); }
function tickGates(g, P) {
  const h = g.hero, p = g.p;
  // brána, ktorej boh padol práve teraz, sa ukáže hneď; nevidená brána zo staršej hry, keď sa k nej hrdina priblíži
  for (const u of P.rg) {
    if (!u.open) { if (!h.done.includes(u.reg)) continue; u.open = true; u.anim = Infinity; block(P, u, false); say(g, ['Brána do kraja {0} sa otvorila!', ZONES[u.reg + 1].name]); queue(P, { u, kind: 'gate', min: 4.5 }); }
    // čaká sa, kým hrdina naozaj príde; pri samej bráne sa otvorí aj počas boja, nech sa nikdy neprechádza cez zavreté krídla
    else if (u.wait && d2(p, u) < 22 && !p.dead) { u.wait = false; queue(P, { u, kind: 'gate', min: 0 }); }
    if (u.anim === Infinity && d2(p, u) < 11 && !p.dead && (P.queue.some(q => q.u === u && q.age > .3) || !P.queue.some(q => q.u === u))) hned(g, P, u, 'gate' + u.reg, 2.6);
  }
  const G = P.great; if (!G) return;
  if (!G.open) { if (!h.done.includes(P.w.L.zb + 4)) return; G.open = true; if (flag(g, velka(g))) G.anim = -99; else { G.anim = Infinity; say(g, ['Na pobreží Červenej púšte sa prebudila Veľká brána!', 'Na pobreží pod Olympom sa prebudila Veľká brána do Ríma!'][P.w.act]); queue(P, { u: G, kind: 'great', min: 4.5 }); } }
  else if (G.wait && d2(p, G) < 24 && !p.dead) { G.wait = false; queue(P, { u: G, kind: 'great', min: 0 }); }
  if (G.anim === Infinity && d2(p, G) < 9 && !p.dead && (P.queue.some(q => q.u === G && q.age > .3) || !P.queue.some(q => q.u === G))) hned(g, P, G, velka(g), 4);
}

// ---------- postavenie ----------
// ---------- predmety úloh Egypta ----------
function egypt(g, L, P, { mk, pois, fill }) {
  // 0: tri kolesá
  P.T[0].wheels = pois('wheel', 0).slice(0, 3).map((q, i) => mk('wheel', q, ['Stavidlové koleso (ešte {0}×)', TURNS - (state(g, 0).w[i] || 0)], { i, r: 2.9, solid: 1.3, turns: state(g, 0).w[i] || 0, used: !!state(g, 0).ok || state(g, 0).w[i] >= TURNS }));
  // najbližšie koleso od mesta je prvé, ktoré hráč nájde: stráži ho menej a bez elít
  { const c = L.sites[0]; for (const u of P.T[0].wheels) u.calm = hyp(u.x - c.x, u.z - c.z2) < NEAR; const near = [...P.T[0].wheels].sort((a, b) => hyp(a.x - c.x, a.z - c.z2) - hyp(b.x - c.x, b.z - c.z2))[0]; if (near) near.soft = 1; }
  // 1: štyri hrobky a tri stély
  { const t = state(g, 1), plan = tombPlan(g), tq = pois('tomb', 1).slice(0, 4);
    P.T[1].tombs = tq.map((q, i) => mk('tomb', q, ['Hrobka so znakom {0}', TOMBS[plan.sym[i]]], { i, sym: plan.sym[i], r: 3.8, solid: 2.4, opened: !!(t.o && t.o[i]), keyHere: i === plan.key, used: !!t.ok || !!t.k || !!t.o[i] && i !== plan.key }));
    if (tq.length) P.T[1].steles = fill(pois('stele', 1), 3, tq, 1).map((q, i) => mk('stele', q, 'Stará stéla', { i, r: 2.5, solid: .9 })); }
  // 2: dva piliere
  { const t = state(g, 2), G = P.T[2].gate;
    P.T[2].pillars = pois('pillar', 2).slice(0, 2).map((q, i) => { const f = t.ok ? 0 : t.p[i]; return mk('pillar', q, 'Nosný pilier', { i, r: 3.1, solid: 1.4, f, used: f <= 0 }); });
    P.T[2].px = t.ok ? [] : P.T[2].pillars.map(u => pillarProxy(g, P, u)); if (G) G.piers = P.T[2].pillars; }
  // 3: štyri zrkadlá
  { const mq = pois('mirror', 3).slice(0, 4), gt = P.T[3].gate;
    if (mq.length === 4 && gt) {
      const sx = Math.sin(gt.ry), sz = Math.cos(gt.ry), y = gt.y; let B = null;
      for (const k of [3.3, 3.9, 2.7, 1.6]) { const seal = { x: gt.x + sx * k, z: gt.z + sz * k, y }; B = solveBeam(L, mq, seal, rnd(g, 3)); if (B) { B.seal = seal; break; } }
      if (B) { const i = L.i(B.S.x, B.S.z); B.S.y = L.ht[i]; P.T[3].beam = B; P.T[3].mirrors = B.order.map((j, k) => mk('mirror', mq[j], 'Bronzové zrkadlo', { i: k, r: 2.7, solid: 1.1, used: !!state(g, 3).ok })); P.T[3].mirrors.forEach(u => u.B = B); gt.B = B; const t = state(g, 3); if (!t.m) t.m = B.start.slice(); beam(g, P); }
    } }
  // 4: tri ohne a tri stély
  { const fq = pois('fire', 4).slice(0, 3), t = state(g, 4), o = fireOrder(g);
    P.T[4].fires = fq.map((q, i) => { const lit = t.ok || o.indexOf(i) < t.f; return mk('fire', q, ['Oheň {0}', FIRES[i]], { i, r: 2.9, solid: 1.3, lit: lit ? 2 : 0, used: !!lit }); });
    if (fq.length) // stačia dve stély (spolu určia celé poradie): berú sa tie bližšie k ohňom, nech sa netreba toľko vracať
      P.T[4].steles = fill(pois('stele', 4), 3, fq, 4).sort((a, b) => fq.reduce((v, f) => v + d2(a, f) - d2(b, f), 0)).slice(0, 2).map((q, i) => mk('stele', q, 'Stará stéla', { i, r: 2.5, solid: .9 })); }
}
const NAMES_GATE = ['Hrádza k Sobekovmu chrámu', 'Brána Anubisovej hrobky', 'Brána Krvavej levice', 'Pečať Slnečnej pyramídy', 'Brána Duatu'];
export function placeTasks(g, w) {
  const L = w.L; if (w.prek) return w.prek; const zb = L.zb || 0, P = w.prek = { w, T: {}, list: [], rg: [], act: null, queue: [] }; for (let z = zb; z < zb + 5; z++) P.T[z] = {}; g.L = L; g.scene = null;
  const zz = (q) => q.z2 ?? q.zz, pois = (k, z) => L.poi.filter(q => q.kind === k && (z == null || q.z === z)).sort((a, b) => a.id < b.id ? -1 : 1).map(q => ({ id: q.id, x: q.x, z: zz(q), reg: q.z, ry: q.ry || 0, r: q.r, w: q.w, len: q.len, causeway: q.causeway }));
  const mk = (kind, q, label, o = {}) => { const u = g.mkUse(kind, q.x, q.z, label, { pid: q.id, reg: q.reg, ry: q.ry || 0, ...o }), i = L.i(u.x, u.z); u.y = i >= 0 ? L.ht[i] : 0; w.uses.push(u); P.list.push(u); return u; };
  // chýbajúce miesta (stély) sa doplnia vedľa predmetov úlohy
  const fill = (list, n, base, z) => { while (list.length < n) { const b = base[list.length % base.length], q = spot(L, b.x, b.z, 7 + list.length, list.length * 2.4); list.push({ id: 'z' + z + '_stele_x' + list.length, x: q.x, z: q.z, reg: z }); } return list.slice(0, n); };
  for (let z = zb; z < zb + 5; z++) {
    const bg = pois('bossgate', z)[0]; if (!bg) continue; const ok = !!state(g, z).ok, half = (bg.len || 4) / 2;
    const u = P.T[z].gate = mk('bossgate', bg, NAMES_GATE[z] || MENA_BRAN[z], { r: half + 3.2, wide: bg.w || 6, len: bg.len || 4, shift: bg.causeway ? 0 : 1, open: ok, used: ok, anim: ok ? -99 : null, dur: 4 });
    u.shut = null; block(P, u, !ok);
    // uložené medzi vyriešením a scénou: scéna sa ešte ukáže
    if (ok && state(g, z).sc) { u.anim = Infinity; block(P, u, true); queue(P, { u, kind: 'task', z, min: 1 }); }
  }
  if (zb) DVA.postav(g, w, P, { mk, pois }); else egypt(g, L, P, { mk, pois, fill });
  // brány medzi regiónmi (reg = kraj, ktorého boh ich otvára) a Veľká brána
  for (const q of pois('regiongate')) {
    const open = g.hero.done.includes(q.reg), seen = flag(g, 'gate' + q.reg);
    const u = mk('regiongate', q, ['Brána do kraja {0}', ZONES[q.reg + 1].name], { r: 5.5, wide: q.w || 10, shift: 1, open, wait: open && !seen, used: open && seen, anim: open && seen ? -99 : null, dur: 4 }); if (open && !seen) u.anim = Infinity; u.shut = null; block(P, u, !open); P.rg.push(u);
  }
  const gq = pois('greatgate')[0]; if (gq) { const open = g.hero.done.includes(zb + 4), seen = flag(g, velka({ w })); P.great = mk('greatgate', gq, 'Veľká brána', { r: 4.5, open, wait: open && !seen, anim: open && seen ? -99 : null, dur: 5 }); if (open && !seen) P.great.anim = Infinity; }
  hook(g);
  return P;
}
const KINDS = { wheel: wheelUse, tomb: tombUse, stele: steleUse, pillar: pillarUse, mirror: mirrorUse, fire: fireUse, bossgate: gateUse };
const DVA = ulohy2({ state, say, spot, spawn, alive, wake, fx, act, solve, rnd }); Object.assign(KINDS, DVA.POUZI);
function hook(g) {
  const reg = g.useKind || (g.useKind = {});
  for (const k in KINDS) reg[k] = (u) => { const P = g.w.prek; if (P) KINDS[k](g, P, u); };
  reg.regiongate = (u) => rgateUse(g, u); reg.greatgate = (u) => greatUse(g, u);
  if (g._prek) return; g._prek = true;
  const up = g.update.bind(g); g.update = (dt) => { const P = g.w && g.w.prek; if (P && g.scene) sceneInput(g); up(dt); if (P && g.w.prek === P) tick(g, P, Math.min(dt, .05)); };
  // počas scény sa príšery, strely ani plochy nehýbu
  for (const k of ['updMobs', 'updAllies', 'updProjs', 'updAreas', 'updTrig']) { const f = g[k].bind(g); g[k] = (dt) => { if (!(g.scene && g.w.prek)) f(dt); }; }
  // piliere sú ciele útokov, ale nie príšery: pridajú sa medzi zasiahnuteľných a ich zásah sa ráta po svojom
  const near = g.near.bind(g); g.near = (x, z, r) => { const l = near(x, z, r), P = g.w.prek; if (P && P.T[2]) for (const m of P.T[2].px || []) if (m.hp > 0 && (m.x - x) ** 2 + (m.z - z) ** 2 < (r + m.r) ** 2) l.push(m); return l; };
  const hit = g.hitMob.bind(g); g.hitMob = (m, mult, type, o) => { if (m.pillar) { if (g.w.prek) pillarHit(g, g.w.prek, m, mult, type); return; } return hit(m, mult, type, o); };
}
// stojace predmety nepustia hrdinu do seba
// stĺpy, rám a koše Veľkej brány (miestne x, z, polomer); brána je otočená o 45° ku kamere
const GREAT = [[5.3, 1.4, 1.25], [-5.3, 1.4, 1.25], [3.6, 2.9, .75], [-3.6, 2.9, .75], [3.5, 0, .9], [-3.5, 0, .9]];
function solidGreat(P, p) { const u = P.great; if (!u) return; const c = Math.SQRT1_2; for (const [x, z, r] of GREAT) { const dx = p.x - (u.x + (x + z) * c), dz = p.z - (u.z + (z - x) * c), d = hyp(dx, dz); if (d < r && d > 1e-3) P.w.L.move(p, dx / d * (r - d), dz / d * (r - d)); } }
const solid = (g, P) => { const p = g.p; solidGreat(P, p); if (g.rollS) return; for (const u of P.list) if (u.solid) { const dx = p.x - u.x, dz = p.z - u.z, d = hyp(dx, dz); if (d < u.solid && d > 1e-3 && !(u.kind === 'pillar' && u.f <= 0)) P.w.L.move(p, dx / d * (u.solid - d), dz / d * (u.solid - d)); } };
const GUARDS = { wheel: [6, 1], tomb: [4, 1], stele: [4, 0], pillar: [5, 1], mirror: [4, 0], fire: [5, 1], ...STRAZ };
export function tick(g, P, dt) {
  tickAct(g, P, dt); tickGates(g, P); tickScene(g, P, dt); solid(g, P);
  // strážne skupiny vzniknú, keď sa hrdina priblíži k nevyriešenému predmetu
  for (const u of P.list) { const G = u.soft || u.calm ? [5, 0] : GUARDS[u.kind]; if (!G || u.used || u.guarded) continue; const D = d2(g.p, u); if (D < 36 && D > 15 && !state(g, u.reg).ok && !(u.kind === 'stele' && state(g, u.reg).c[u.i])) { u.guarded = true; u.mobs = spawn(g, P, u.reg, u, G[0], { elite: G[1], r0: 3, r1: 6, easy: u.soft }); } }
  const zb = P.w.L.zb || 0; if (zb) DVA.tick(g, P, dt); else tickEgypt(g, P, dt);
  // hrádza a dvere sa stanú schodnými, keď dohrá ich pohyb
  for (let z = zb; z < zb + 5; z++) { const u = P.T[z].gate; if (u && u.open && u.shut && g.time - u.anim >= u.dur * .8) block(P, u, false); }
}
function tickEgypt(g, P, dt) {
  for (const u of P.T[0].wheels) { u.turns = state(g, 0).ok ? TURNS : state(g, 0).w[u.i]; u.label = ['Stavidlové koleso (ešte {0}×)', TURNS - u.turns]; }
  if (P.T[1].tombs.length) tickKeeper(g, P);
  if (P.T[2].px.length) { tickPillars(g, P, dt); const t = state(g, 2); if (!t.ok) for (const u of P.T[2].pillars) u.f = t.p[u.i]; else for (const u of P.T[2].pillars) u.f = 0; }
  if (P.T[3].beam) { if (P.T[3].gate) P.T[3].gate.burn = state(g, 3).ok ? 1 : state(g, 3).b; tickMirrors(g, P, dt); }
  if (P.T[4].fires.length) tickFires(g, P);
}

// ---------- stav pre denník, stopovač a navigáciu ----------
// done/need = počet hotových krokov; hotová úloha má done === need
export function taskState(g, z) {
  if (!(z >= 0 && z <= 14)) return { done: 0, need: 0, text: '', targets: [] }; if (z > 4) return DVA.stav(g, z);
  const t = state(g, z), P = g.w && g.w.prek, T = P && P.T[z] || {}, at = (l) => (l || []).filter(Boolean).map(u => ({ x: u.x, z: u.z }));
  const need = [3, 2, 2, 4, 3][z]; if (t.ok) return { done: need, need, text: Tr('Cesta je otvorená'), targets: [] };
  if (z === 0) { const n = t.w.filter(v => v >= TURNS).length; return { done: n, need, text: Tr('Otoč tri stavidlové kolesá, nech voda klesne ({0}/3)', n), targets: at((T.wheels || []).filter(u => t.w[u.i] < TURNS)) }; }
  if (z === 1) {
    if (t.k) return { done: 1, need, text: Tr('Máš kľúč. Otvor Anubisovu hrobku'), targets: at([T.gate]) };
    const plan = tombPlan(g), seen = t.c.map((v, i) => v ? TOMBS[plan.clue[i]] : null).filter(Boolean), found = t.o[plan.key];
    const text = found ? Tr('Poraz strážcu kľúča') : seen.length ? Tr('Nájdi strážcu kľúča. Nespí pod znakom: {0}', seen.map(s => Tr(s)).join(', ')) : Tr('Nájdi kľúč v jednej zo štyroch hrobiek. Stély poradia, v ktorej nie je');
    const out = new Set(t.c.map((v, i) => v ? plan.clue[i] : -1));
    let tg = found ? [(T.tombs || [])[plan.key]] : (T.tombs || []).filter(u => !t.o[u.i] && !out.has(u.sym));
    if (!found && seen.length < 3 && tg.length > 1) tg = (T.steles || []).filter(u => !t.c[u.i]).concat(tg);
    return { done: 0, need, text, targets: at(tg) };
  }
  if (z === 2) { const n = t.p.filter(v => v <= 0).length; return { done: n, need, text: Tr('Zbor dva nosné piliere: {0} % a {1} %', Math.ceil(t.p[0] * 100), Math.ceil(t.p[1] * 100)), targets: at((T.pillars || []).filter(u => t.p[u.i] > 0)) }; }
  if (z === 3) {
    const B = T.beam; if (B && B.hit) return { done: 3, need, text: t.b >= .99 ? Tr('Poraz zostávajúcich strážcov') : Tr('Pečať horí: {0} %. Ubráň sa!', Math.floor(t.b * 100)), targets: at([T.gate]) };
    const n = B ? clamp(B.reach - 1, 0, 3) : Math.min(3, t.h);
    return { done: n, need, text: Tr('Natoč zrkadlá tak, aby slnečný lúč dopadol na pečať ({0}/3)', n), targets: at(T.mirrors ? [T.mirrors[n]] : []) };
  }
  const o = fireOrder(g), read = t.c.filter(Boolean).length, unread = (T.steles || []).filter(u => !t.c[u.i]);
  if (read > 1 && t.f < 3) return { done: t.f, need, text: Tr('Zapáľ ohne duší ({0}/3). Teraz je na rade oheň {1}.', t.f, Tr(FIRES[o[t.f]])), targets: at((T.fires || []).filter(u => u.i === o[t.f])) }; // poradie je známe: ukáže a pripomenie len ďalší oheň
  return { done: t.f, need, text: Tr('Zapáľ tri ohne duší v správnom poradí ({0}/3). Poradie prezradia stély ({1}/2)', t.f, Math.min(2, read)), targets: at(read < 2 && unread.length ? unread : (T.fires || []).filter(u => o.indexOf(u.i) >= t.f)) };
}
