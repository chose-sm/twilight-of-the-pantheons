// created by Samuel 26.12.2026
// edited by Samuel 31.12.2026
// ===== Vedľajšie úlohy a ľudia: pravidlá (bez grafiky, beží aj v Node) =====
import { R, TAU, hyp } from './util.js'; import { Tr } from './jazyk.js'; import * as I from './items.js'; import { BOSSES, ZONES } from './data.js'; import { need } from './sim.js'; import { taskState } from './prekazky.js';
import { PEOPLE, QUESTS, QMAP } from './ulohy_data.js';

const INV = 48, STASH = 64, NEAR = 46;
// stav úloh v hrdinovi; v Novej hre+ sa úlohy začínajú odznova
export function state(h) { if (!h.q || h.q.ng !== (h.ng || 0)) h.q = { act: {}, done: [], track: 'main', ng: h.ng || 0 }; return h.q; }
export const status = (h, q) => { const s = state(h); return s.done.includes(q.id) ? 'done' : s.act[q.id] ? 'act' : !q.req || s.done.includes(q.req) ? 'avail' : 'locked'; };
export const isReady = (h, q) => { const a = state(h).act[q.id]; return !!a && a.step >= q.steps.length; };
const curStep = (h, q) => { const a = state(h).act[q.id]; return a && q.steps[a.step]; };
const turnId = (q) => q.turn || q.giver, list = (h) => QUESTS.filter(q => state(h).act[q.id]);
// krajina úlohy či človeka; vo svete stoja len veci krajiny, v ktorej hrdina je
export const krajina = (o) => o.z / 5 | 0; const tu = (g) => list(g.hero).filter(q => krajina(q) === (g.uqw && g.uqw.act || 0));

// ---------- miesta na ostrove ----------
export function site(L, z, kind) { const S = L.sites || []; return S.find(s => s.z === z && s.kind === kind) || S.find(s => s.z === z) || null; }
function free(L, x, z) { const c = L.near(x, z, 12); return c < 0 ? { x, z } : { x: L.cx(c), z: L.cz(c) }; }
export function spot(L, at) {
  const [z, k] = at, S = (L.poi || []).filter(p => p.kind === 'questspot' && p.z === z).sort((a, b) => a.id < b.id ? -1 : 1);
  if (S.length) { const p = S[k % S.length], a = k >= S.length ? 6 : 0; return free(L, p.x + a, p.z2 + a); }
  const r = (L.regs || []).find(r => r.z === z), s = r ? r.start : { x: 0, z: 0 }; return free(L, s.x + Math.cos(k * 1.9) * 24, s.z + Math.sin(k * 1.9) * 24);
}
export function homeOf(L, pid) {
  const P = PEOPLE[pid], s = site(L, P.z, P.site); if (!s) return spot(L, [P.z, 0]); const A = (s.spots && s.spots.people) || [];
  if (A[P.slot]) return free(L, A[P.slot].x, A[P.slot].z); const a = P.slot * 1.05, r = Math.max(4, (s.r || 14) * .4); return free(L, s.x + Math.cos(a) * r, s.z2 + Math.sin(a) * r);
}
// kde práve stojí človek (stratený pred nájdením je v divočine)
export function personAt(g, L, pid) { for (const q of list(g.hero)) { const t = curStep(g.hero, q); if (t && t.t === 'find' && t.person === pid) return spot(L, t.at); } return homeOf(L, pid); }
// či sa stratený človek už ukáže doma
function atHome(h, pid) { const q = QUESTS.find(q => q.steps.some(t => t.t === 'find' && t.person === pid)); if (!q) return true; const s = state(h), a = s.act[q.id]; return s.done.includes(q.id) || !!a && a.step > q.steps.findIndex(t => t.t === 'find'); }

// ---------- svet: ľudia, predmety a príšery úloh ----------
const mkPerson = (g, pid, p) => g.mkUse('npc', p.x, p.z, PEOPLE[pid].name, { role: 'ulohy', q: pid, model: PEOPLE[pid].model, r: 3 });
const mkObj = (g, key, o, p, label, extra) => g.mkUse('qobj', p.x, p.z, label, { key, obj: o, r: 2.6, lh: 2.3, ...extra });
const unuse = (w, u) => { const i = w.uses.indexOf(u); if (i >= 0) w.uses.splice(i, 1); };
function mob(g, key, z, def, p, o = {}) {
  const L = g.uqw.L; let x = p.x, zz = p.z; for (let k = 0; k < 14; k++) { const a = R() * TAU, l = 1.5 + R() * (o.rad || 6), nx = p.x + Math.sin(a) * l, nz = p.z + Math.cos(a) * l; if (L.free(nx, nz, .6, L.hAt(p.x, p.z))) { x = nx; zz = nz; break; } }
  const m = g.mkMob(def, x, zz, g.zlvl(z)); m.quest = key; if (o.sc) { m.sc *= o.sc; m.r *= o.sc; m.mhp *= .5; m.hp = m.mhp; } if (o.awake) { m.awake = true; m.born = .7; g.ev('spawn', { x, z: zz, type: m.d.type }); }
  g.addMob(m); return m;
}
function named(g, key, z, def, p, name) { const m = mob(g, key, z, def, p, { rad: 1 }); g.elite(m, 2); m.mhp *= 1.6; m.hp = m.mhp; m.name = m.nm = name; m.named = true; m.uq = 1; return m; }
const alive = (D) => D.mobs.filter(m => m.hp > 0 && !m.gone).length;
// preč so všetkým, čo patrí kroku; prebudené príšery (all = false) necháme dobojovať
function clear(w, D, all) { for (const u of D.uses) unuse(w, u); for (const m of D.mobs) if (m.hp > 0 && (all || !m.awake)) { const i = w.mobs.indexOf(m); if (i >= 0) w.mobs.splice(i, 1); } }

// čo má stáť vo svete pre krok úlohy
function build(g, q, a, t, key) {
  const w = g.uqw, L = w.L, D = { key, uses: [], mobs: [], q: q.id, spawned: false };
  const add = (u) => { D.uses.push(u); w.uses.push(u); return u; };
  if (t.t === 'stele') { D.at = spot(L, t.at); add(mkObj(g, key, 'stele', D.at, t.label)); }
  if (t.t === 'gather') t.spots.forEach((s, i) => { if (a.got && a.got.includes(i)) return; const p = spot(L, s); D.at = D.at || p; add(mkObj(g, key, t.obj, p, t.label, { i })); });
  if (t.t === 'defend') { D.at = spot(L, t.at); add(mkObj(g, key, t.obj, D.at, t.label, { r: 3.2 })); }
  if (t.t === 'hunt' || t.t === 'camp') { D.at = spot(L, t.at); if (t.t === 'camp') add(mkObj(g, key, 'campfire', D.at, 'Ohnisko tábora', { noUse: 1 })); }
  if (t.t === 'find') { D.at = spot(L, t.at); add(mkPerson(g, t.person, D.at)).key = key; }
  return D;
}
// príšery sa postavia, až keď sa hrdina priblíži
function spawn(g, q, a, t, D) {
  const key = D.key, z = q.z; D.spawned = true;
  if (t.t === 'hunt') { if (!a.tw) { D.boss = named(g, key, z, t.mob, D.at, t.name); D.mobs.push(D.boss); for (let k = 0; k < 2; k++) D.mobs.push(mob(g, key, z, t.mob, D.at)); } else for (let k = 0; k < t.twist.n; k++) D.mobs.push(mob(g, key, z, t.twist.mob, D.at, { sc: t.twist.sc })); }
  if (t.t === 'camp') { const n = Math.max(2, t.n - (a.n || 0)); for (let k = 0; k < n; k++) D.mobs.push(mob(g, key, z, t.mobs[k % t.mobs.length], D.at, { rad: 7 })); D.mobs.push(named(g, key, z, t.mobs[0], D.at, t.leader)); }
  if (t.t === 'find') for (let k = 0; k < t.n; k++) D.mobs.push(mob(g, key, z, t.mob, D.at, { rad: 7 }));
  if (t.t === 'gather' && t.guard) for (const u of D.uses) for (let k = 0; k < t.guard.n; k++) D.mobs.push(mob(g, key, z, t.guard.mob, u, { rad: 5 }));
}
// porovná stav úloh s tým, čo vo svete stojí
export function sync(g) {
  const w = g.uqw; if (!w) return; const h = g.hero, s = state(h), W = w.qs, want = new Map();
  for (const q of tu(g)) { const a = s.act[q.id], t = q.steps[a.step]; if (t) want.set(q.id + ':' + a.step, [q, a, t]); }
  for (const [k, D] of W) if (!want.has(k)) { clear(w, D, D.run); W.delete(k); }
  for (const [k, [q, a, t]] of want) if (!W.has(k)) W.set(k, build(g, q, a, t, k));
  // ľudia doma: stratený sa objaví až po nájdení
  for (const pid in PEOPLE) { if (krajina(PEOPLE[pid]) !== (w.act || 0)) continue; const has = w.people[pid], should = atHome(h, pid) && !(w.walk && w.walk.pid === pid) && w.stay !== pid; if (should && !has) { const u = w.people[pid] = mkPerson(g, pid, homeOf(w.L, pid)); w.uses.push(u); } else if (!should && has) { unuse(w, has); delete w.people[pid]; } }
}
// nájdený sa vydá domov (walk), alebo počká na mieste, kým neodídeš
function goHome(g, pid, from, walk) {
  const w = g.uqw, to = homeOf(w.L, pid);
  if (!walk) { w.stay = pid; w.stayU = mkPerson(g, pid, from); w.uses.push(w.stayU); return; }
  const path = (w.L.path && w.L.path(from.x, from.z, to.x, to.z)) || [to]; const u = g.mkUse('qwalk', from.x, from.z, PEOPLE[pid].name, { model: PEOPLE[pid].model, rot: 0, r: 2, lh: 2.2, noUse: 1 }); w.uses.push(u); w.walk = { pid, u, path: path.slice(), t: 0 };
}
function walkers(g, dt) {
  const w = g.uqw, p = g.p;
  if (w.stay && hyp(w.stayU.x - p.x, w.stayU.z - p.z) > 40) { unuse(w, w.stayU); w.stay = w.stayU = null; }
  const W = w.walk; if (!W) return; const u = W.u, n = W.path[0]; W.t += dt;
  if (n) { const dx = n.x - u.x, dz = n.z - u.z, d = hyp(dx, dz), v = 4.6 * dt; u.rot = Math.atan2(dx, dz); if (d <= v) { u.x = n.x; u.z = n.z; W.path.shift(); } else { u.x += dx / d * v; u.z += dz / d * v; } }
  if (!n || W.t > 90 || hyp(u.x - p.x, u.z - p.z) > 34) { unuse(w, u); w.walk = null; }
}

// ---------- postup ----------
const tell = (g, txt, col = '#ffe28a') => g.msg(txt, col);
export function advance(g, q) {
  const s = state(g.hero), a = s.act[q.id]; if (!a) return; a.step++; a.n = 0; delete a.got; delete a.tw;
  const t = q.steps[a.step]; tell(g, t ? ['Úloha pokračuje: {0}', t.log] : ['Splnené: {0}. Vráť sa za odmenou.', q.name]); g.snd('node'); sync(g); g.ev('save');
}
export function accept(g, id) {
  const q = QMAP[id]; if (!q || status(g.hero, q) !== 'avail') return false; const s = state(g.hero); s.act[id] = { step: 0, n: 0 }; tell(g, ['Nová úloha: {0}', q.name]); g.snd('dennik'); sync(g);
  if (q.steps[0].t === 'race') startRace(g, q); g.ev('save'); return true;
}
export function fail(g, key, why) { const w = g.uqw, D = w.qs.get(key); if (!D) return; clear(w, D, true); w.qs.delete(key); sync(g); tell(g, why, '#ff9a6a'); g.snd('err'); }
// preteky: čas podľa dĺžky trasy
export function raceSecs(g, q) { const L = g.uqw.L, t = q.steps[0]; let p = homeOf(L, t.back), d = 0; for (const s of [...t.points.map(x => spot(L, x)), p]) { d += hyp(s.x - p.x, s.z - p.z); p = s; } return Math.round(d * 1.35 / 6 + 14); }
export function startRace(g, q) {
  const w = g.uqw; if (!w) return; sync(g); const a = state(g.hero).act[q.id], t = a && q.steps[a.step]; if (!t || t.t !== 'race') return; const key = q.id + ':' + a.step, D = w.qs.get(key); if (D.run) return;
  D.run = true; D.t = raceSecs(g, q); D.done = []; t.points.forEach((x, i) => { const u = mkObj(g, key, t.obj, spot(w.L, x), t.label, { i }); D.uses.push(u); w.uses.push(u); }); tell(g, ['Čas beží: {0} s', D.t]); g.snd('roar');
}
const krokD = (g, D) => QMAP[D.q].steps[state(g.hero).act[D.q].step] || {};
function touch(g, D, u) { if (!D.run || D.done.includes(u.i)) return; D.done.push(u.i); u.used = true; g.snd('gold'); g.ev('nova', { x: u.x, z: u.z, r: 2.5, type: 'cold' }); tell(g, D.done.length < D.uses.length ? [krokD(g, D).pocet || 'Napojených: {0}/{1}', D.done.length, D.uses.length] : krokD(g, D).hotovo || 'Obaja sa napili. Teraz späť!'); }

export function useObj(g, u) {
  const w = g.uqw; if (!w || u.noUse || u.used) return; const D = w.qs.get(u.key); if (!D) return; const q = QMAP[D.q], a = state(g.hero).act[q.id], t = q.steps[a.step];
  if (t.t === 'stele') { g.ev('uqwin', { title: t.label, text: t.text }); advance(g, q); }
  else if (t.t === 'gather') {
    if (!D.spawned) spawn(g, q, a, t, D);
    const G = D.mobs.filter(m => m.hp > 0 && hyp(m.x - u.x, m.z - u.z) < 16); if (G.length) { tell(g, 'Najprv odožeň stráž', '#ff9a6a'); g.snd('err'); for (const m of G) m.awake = true; return; }
    (a.got = a.got || []).push(u.i); u.used = true; unuse(w, u); D.uses.splice(D.uses.indexOf(u), 1); g.snd('chest'); g.ev('nova', { x: u.x, z: u.z, r: 3, type: 'light' });
    if (t.ambush) { g.snd('roar'); tell(g, 'Prepad!', '#ff7a7a'); for (let k = 0; k < t.ambush.n; k++) mob(g, u.key + 'x', q.z, t.ambush.mob, u, { awake: 1 }); }
    if (a.got.length >= t.spots.length) advance(g, q); else { tell(g, ['{0}: {1}/{2}', q.name, a.got.length, t.spots.length]); g.ev('save'); }
  }
  else if (t.t === 'defend') { if (D.run) return; D.run = true; D.wave = 0; D.t = 1.2; u.used = true; tell(g, t.start || 'Lampa horí. Prichádzajú!', '#ffb07a'); g.snd('roar'); }
  else if (t.t === 'race') touch(g, D, u);
}
// pravidelný krok (beží spolu s hrou)
export function tick(g, dt) {
  const w = g.uqw; if (!w || g.w !== w) return; const p = g.p, s = state(g.hero);
  walkers(g, dt);
  if ((w.tt = (w.tt || 0) - dt) <= 0) { w.tt = .3; sync(g); }
  for (const [key, D] of w.qs) {
    const q = QMAP[D.q], a = s.act[q.id], t = a && q.steps[a.step]; if (!t) continue;
    if (!D.spawned && D.at && (t.t === 'hunt' || t.t === 'camp' || t.t === 'find' || t.t === 'gather') && !p.dead && [D.at, ...D.uses].some(u => hyp(u.x - p.x, u.z - p.z) < NEAR)) spawn(g, q, a, t, D);
    if (D.spawned && (t.t === 'camp' ? !alive(D) : t.t === 'hunt' && (a.tw ? !alive(D) : D.boss.hp <= 0))) { if (t.twist && !a.tw) twist(g, q, a, t, D); else advance(g, q); continue; }
    if (!D.run) continue;
    if (t.t === 'defend') {
      if (p.dead || hyp(D.at.x - p.x, D.at.z - p.z) > 34) { fail(g, key, t.zle || 'Obrana zlyhala. Zažni lampu znova.'); continue; }
      if (!alive(D) && (D.t -= dt) <= 0) {
        if (D.wave >= t.waves) { advance(g, q); continue; } D.wave++; D.t = 2.5; const a0 = R() * TAU;
        for (let k = 0; k < 4 + D.wave * 2; k++) { const d = a0 + k % 2 * 2.4, m = mob(g, key, q.z, t.mobs[(k + D.wave) % t.mobs.length], { x: D.at.x + Math.sin(d) * 9, z: D.at.z + Math.cos(d) * 9 }, { awake: 1, rad: 3 }); if (D.wave === t.waves && !k) g.elite(m, 1); D.mobs.push(m); } tell(g, ['Vlna {0}/3', D.wave], '#ffb07a');
      }
    }
    if (t.t === 'race') { D.t -= dt; for (const u of D.uses) if (hyp(u.x - p.x, u.z - p.z) < 3.2) touch(g, D, u); if (p.dead || D.t <= 0) fail(g, key, t.zle || 'Príliš neskoro. Vypýtaj si od Teti nový mech.'); }
  }
}
function twist(g, q, a, t, D) { a.tw = 1; a.n = 0; const at = D.boss ? { x: D.boss.x, z: D.boss.z } : D.at; D.mobs = []; for (let k = 0; k < t.twist.n; k++) D.mobs.push(mob(g, D.key, q.z, t.twist.mob, at, { sc: t.twist.sc, awake: 1 })); tell(g, t.twist.msg, '#ff7a7a'); g.snd('roar'); g.ev('save'); }
const regionAt = (w, m) => { const L = w.L, i = L.i(m.x, m.z); return L.reg && i >= 0 && L.reg[i] !== 255 ? L.reg[i] : w.z; };
export function onKill(g, m) {
  const w = g.uqw; if (!m || !w || g.w !== w) return; const h = g.hero, s = state(h);
  for (const q of tu(g)) {
    const a = s.act[q.id], t = q.steps[a.step]; if (!t) continue;
    if (t.t === 'camp' && m.quest === q.id + ':' + a.step) a.n = (a.n || 0) + 1;
    else if (t.t === 'drop' && t.from.includes(m.def) && regionAt(w, m) === q.z && R.chance(t.chance)) { a.n = (a.n || 0) + 1; g.ev('nova', { x: m.x, z: m.z, r: 1.2, type: 'light' }); g.snd('pick'); if (a.n >= t.n) advance(g, q); else tell(g, ['{0}: {1}/{2}', t.item, a.n, t.n]); }
  }
}

// ---------- napojenie na hru (volá generátor ostrova) ----------
export function placeQuests(g, w) {
  g.uqw = w; w.qs = new Map(); w.people = {}; w.walk = null; w.stay = w.stayU = null; state(g.hero);
  if (g.useKind) g.useKind.qobj = g.useKind.qwalk = (u) => useObj(g, u);
  // Nová hra+ vymaže odberateľov, obal g.update však ostáva (druhý by časovače zrýchlil)
  if (g.on && g.uqBus !== g._bus) { g.uqBus = g._bus; g.on('kill', (e) => onKill(g, e && (e.m || e))); }
  if (!g.uqOn) {
    g.uqOn = 1;
    const up = g.update.bind(g); g.update = (dt) => { up(dt); tick(g, Math.min(dt, .05)); };
  }
  sync(g);
}

// ---------- odmeny ----------
export const chosen = (h, q) => { const a = state(h).act[q.id], t = q.steps.find(t => t.t === 'choice'); return t && a && a.c ? t.opts.find(o => o.id === a.c) || null : null; };
export function rewardOf(g, q, opt) {
  const l = g.zlvl(q.z), r = q.reward, c = opt || chosen(g.hero, q);
  return { xp: Math.round(need(l) * r.xp * (c ? c.xp : 1)), gold: Math.round((40 + 14 * l) * r.gold * (c ? c.gold : 1)), special: r.special, lvl: l + 1, act: krajina(q) };
}
// predmet pre triedu hrdinu: aspoň vzácny, so šancou na legendárny (od úrovne 8 aj Chaos); vzácny padne na niektoré z najslabších miest
export function rewardItem(g, rw, rnd = R) {
  const h = g.hero, E = h.eq, lv = (s) => s === 'ring' ? Math.min(E.ring1 ? E.ring1.lvl : 0, E.ring2 ? E.ring2.lvl : 0) : E[s] ? E[s].lvl : 0;
  if (rnd.chance(rw.special)) return I.makeItem(h.cls, rw.lvl, rw.act || 0, rw.lvl >= 8 && rnd.chance(.25) ? 5 : 3);
  return I.makeItem(h.cls, rw.lvl, rw.act || 0, 2, rnd.pick(rnd.shuffle(I.GEAR.slice()).sort((a, b) => lv(a) - lv(b)).slice(0, 4)));
}
export const roomFor = (h) => h.inv.length < INV ? h.inv : h.stash.length < STASH ? h.stash : null;
export function claim(g, id) {
  const q = QMAP[id], h = g.hero, s = state(h); if (!isReady(h, q)) return null; const bag = roomFor(h); if (!bag) { tell(g, 'Inventár aj truhlica sú plné. Uvoľni si miesto a príď znova.', '#ff9a6a'); g.snd('err'); return null; }
  const rw = rewardOf(g, q), it = rewardItem(g, rw); bag.push(it); h.gold += rw.gold; delete s.act[id]; s.done.push(id); if (s.track === id) s.track = 'main'; g.addXp(rw.xp); g.snd(it.rar >= 3 ? 'legend' : 'gold'); g.ev('got', { item: it });
  if (bag === h.stash) tell(g, 'Inventár je plný, predmet čaká v truhlici.', '#ffb07a'); tell(g, ['Úloha dokončená: {0}', q.name], '#a8f0a0'); sync(g); g.ev('save'); return { q, item: it, rw, stash: bag === h.stash };
}

// ---------- rozhovory ----------
// obrazovka: { who, text, title, rw, buttons: [{ label, sub, go: () => ďalšia obrazovka alebo null }] }
const scr = (pid, text, buttons, o = {}) => ({ who: pid, text, buttons, ...o });
const pages = (pid, lines, last) => last(lines); // celá reč naraz: v okienku sa posúva sama
const bye = (label = 'Zbohom') => ({ label, go: () => null });
function rewardScr(g, pid, q) {
  const c = chosen(g.hero, q), o = { title: q.name }, line = c ? c.end : q.done || PEOPLE[pid].hi;
  return scr(pid, line, [{ label: 'Prevziať odmenu', go: () => { const r = claim(g, q.id); return r ? { who: pid, reward: r, buttons: [] } : null; } }, bye('Neskôr')], { ...o, rw: rewardOf(g, q) });
}
const offerScr = (g, pid, q) => pages(pid, q.offer, (text) => scr(pid, text, [{ label: 'Prijať', go: () => { accept(g, q.id); return null; } }, bye('Odmietnuť')], { rw: rewardOf(g, q), title: q.name, offer: q.id }), { title: q.name });
export function talkTo(g, pid) {
  const h = g.hero, s = state(h), P = PEOPLE[pid], w = g.uqw;
  for (const q of list(h)) if (isReady(h, q) && turnId(q) === pid) return rewardScr(g, pid, q);
  for (const q of list(h)) {
    const a = s.act[q.id], t = q.steps[a.step]; if (!t) continue; const o = { title: q.name }, D = w && w.qs.get(q.id + ':' + a.step);
    const next = () => { advance(g, q); return isReady(h, q) && turnId(q) === pid ? rewardScr(g, pid, q) : null; };
    if (t.t === 'talk' && t.who === pid) return pages(pid, t.say, (text) => scr(pid, text, [{ label: 'Rozumiem', go: next }], o), o);
    if (t.t === 'choice' && t.who === pid) return pages(pid, t.say, (text) => scr(pid, text, [...t.opts.map(c => ({ label: c.label, sub: rewardOf(g, q, c), go: () => { a.c = c.id; advance(g, q); return scr(pid, c.reply, [bye('Rozumiem')], o); } })), bye('Ešte premyslím')], o), o);
    if (t.t === 'find' && t.person === pid) {
      if (D && !D.spawned) spawn(g, q, a, t, D); if (D && alive(D)) return scr(pid, 'Pozor, ešte sú tu! Zbav sa ich.', [bye('Vydrž')], o);
      return pages(pid, t.say, (text) => scr(pid, text, [{ label: 'Choď', go: () => { const from = D && D.at; advance(g, q); if (from) { goHome(g, pid, from, q.walk); sync(g); } return null; } }], o), o);
    }
    if (t.t === 'race' && t.back === pid) {
      if (D && D.run && D.done.length >= t.points.length) { advance(g, q); return rewardScr(g, pid, q); }
      if (D && D.run) return scr(pid, 'Ešte čakajú! Bež!', [bye('Bežím')], o);
      return scr(pid, q.prog, [{ label: 'Vyraziť', go: () => { startRace(g, q); return null; } }, bye('Neskôr')], o);
    }
  }
  const own = QUESTS.find(q => q.giver === pid && status(h, q) === 'avail'); if (own) return offerScr(g, pid, own);
  const act = QUESTS.find(q => q.giver === pid && status(h, q) === 'act'); return act ? scr(pid, act.prog, [bye()], { title: act.name }) : { who: pid, len: 1, text: P.hi, buttons: [] }; // len pozdrav: povie ho v bubline
}
// značka nad hlavou: '!' nová úloha, '?' čaká na teba, '…' rozrobená (sivý otáznik)
export function markOf(g, pid) {
  const h = g.hero, s = state(h); let grey = false;
  for (const q of list(h)) { const a = s.act[q.id], t = q.steps[a.step]; if (!t) { if (turnId(q) === pid) return '?'; continue; }
    if ((t.t === 'talk' || t.t === 'choice') && t.who === pid || t.t === 'find' && t.person === pid) return '?';
    if (t.t === 'race' && t.back === pid) { const D = g.uqw && g.uqw.qs.get(q.id + ':' + a.step); if (!D || !D.run || D.done.length >= t.points.length) return '?'; }
    if (q.giver === pid) grey = true; }
  if (QUESTS.some(q => q.giver === pid && status(h, q) === 'avail')) return '!'; return grey ? '…' : '';
}

// ---------- denník, sledovanie, ciele ----------
export function objective(g, q) {
  const a = state(g.hero).act[q.id]; if (!a) return ''; const t = q.steps[a.step]; if (!t) return Tr('Vráť sa za odmenou: {0}', PEOPLE[turnId(q)].name);
  let s = Tr(t.log); const D = g.uqw && g.uqw.qs.get(q.id + ':' + a.step);
  if (t.t === 'drop') s += ` (${a.n || 0}/${t.n})`; if (t.t === 'gather' && t.spots.length > 1) s += ` (${(a.got || []).length}/${t.spots.length})`;
  if (t.t === 'camp' && D && D.spawned) s += ' (' + Tr('ostáva {0}', alive(D)) + ')'; if (t.t === 'defend' && D && D.run) s += ' · ' + Tr('Vlna {0}/3', Math.max(1, D.wave));
  if (t.t === 'race' && D && D.run) s += ` · ${D.done.length}/${t.points.length} · ${Math.ceil(D.t)} s`; return s;
}
// kde je ďalší cieľ úlohy
export function targetsOf(g, q) {
  const w = g.uqw, a = state(g.hero).act[q.id]; if (!w || !a || krajina(q) !== (w.act || 0)) return []; const L = w.L, t = q.steps[a.step], P = (p, r = 4) => ({ x: p.x, z: p.z, r }), person = (id) => P(personAt(g, L, id), 2), near = (p) => hyp(p.x - g.p.x, p.z - g.p.z);
  if (!t) return [person(turnId(q))]; const D = w.qs.get(q.id + ':' + a.step);
  if (t.t === 'talk' || t.t === 'choice') return [person(t.who)];
  if (t.t === 'gather') return t.spots.map((s, i) => [s, i]).filter(([, i]) => !(a.got || []).includes(i)).map(([s]) => P(spot(L, s)));
  if (t.t === 'drop') { let m = null; for (const e of w.mobs) if (e.hp > 0 && t.from.includes(e.def) && regionAt(w, e) === q.z && (!m || near(e) < near(m))) m = e; return [m ? P(m, 18) : P(spot(L, [q.z, 0]), 30)]; }
  if (t.t === 'race') { if (!D || !D.run || D.done.length >= t.points.length) return [person(t.back)]; return t.points.map((s, i) => [s, i]).filter(([, i]) => !D.done.includes(i)).map(([s]) => P(spot(L, s), 2)); }
  return [P(spot(L, t.at), t.t === 'camp' || t.t === 'hunt' ? 10 : 4)];
}
// hlavný príbeh: úloha oblasti -> boh -> ďalšia oblasť -> veľká brána
export function mainGoal(g) {
  const h = g.hero, w = g.uqw, act = w && w.act || 0; let z = 0; while (z < 15 && h.done.includes(z)) z++;
  const bod = (p) => { const at = p ? { x: p.x, z: p.z2 ?? p.z } : null; return { at, targets: at ? [at] : [] }; };
  if (z > 14) { const u = act === 2 && w.uses.find(u => u.kind === 'exit'); return { z: 14, title: 'Kampaň dokončená', text: Tr(act === 2 ? 'Prejdi portálom na Tróne času.' : 'Čas znova plynie. Krajiny sú ti otvorené.'), ...bod(u) }; }
  const cielA = z / 5 | 0; // kam príbeh vedie, keď je hrdina v inej krajine
  if (cielA > act) { const p = w && (w.L.poi || []).find(p => p.kind === 'greatgate'); return { z: act * 5 + 4, title: act ? 'Cesta do Ríma' : 'Cesta do Grécka', text: Tr(act ? 'Prejdi Veľkou bránou na pobreží pod Olympom.' : 'Prejdi Veľkou bránou na pobreží Červenej púšte Duatu.'), ...bod(p) }; }
  if (cielA < act) return { z, title: ZONES[z].name, text: Tr('Tvoja cesta teraz vedie inam. Cez mapu sveta prejdi do krajiny: {0}', ['Egypt', 'Grécko', 'Rím'][cielA]), ...bod(null) };
  const Z = ZONES[z], ts = w ? taskState(g, z) : null;
  if (ts && ts.done < ts.need) { const T = (ts.targets || []).slice().sort((a, b) => hyp(a.x - g.p.x, a.z - g.p.z) - hyp(b.x - g.p.x, b.z - g.p.z)); return { z, title: Z.name, text: ts.text, at: T[0] || null, targets: T }; }
  const r = w && (w.L.regs || []).find(r => r.z === z), b = r && r.boss, at = b ? { x: b.x, z: b.z } : null; return { z, title: Z.name, text: Tr('Poraz: {0}', BOSSES[Z.boss].name), at, targets: at ? [at] : [] };
}
export function goal(g) {
  if (!g.w || !g.w.open) return null; const s = state(g.hero), q = s.track !== 'main' && QMAP[s.track];
  if (q && s.act[q.id]) { const T = targetsOf(g, q).sort((a, b) => hyp(a.x - g.p.x, a.z - g.p.z) - hyp(b.x - g.p.x, b.z - g.p.z))[0]; if (T) return { x: T.x, z: T.z, label: Tr(q.name) }; }
  const m = mainGoal(g); return m.at ? { x: m.at.x, z: m.at.z, label: m.text } : null;
}
export function questTargets(g) {
  if (!g.w || !g.w.open) return []; const out = [], m = mainGoal(g);
  for (const t of m.targets) out.push({ x: t.x, z: t.z, r: t.r || 4, main: true, label: m.text });
  for (const q of tu(g)) for (const t of targetsOf(g, q)) out.push({ x: t.x, z: t.z, r: t.r, main: false, label: Tr(q.name) });
  return out;
}
