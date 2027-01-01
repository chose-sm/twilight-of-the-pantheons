// created by Samuel 31.12.2026
// ===== Osobitosti tried: hnev gladiátora, jeho schopnosti a spoločná cesta triedy =====
import { R, clamp, hyp, d2, angTo, angDiff } from './util.js'; import { RAN, MAG, NEC } from './triedy_udaje.js'; import { fxOf } from './mechaniky.js'; import { fireRan, tikRan, zasahRan, smrtRan, silaRan, zUkrytu } from './lovkyna.js'; import { fireMag, tikMag, zasahMag, silaMag, ranaMag, odrazKrystal } from './mag.js'; import { fireNec, tikNec, zasahNec, smrtNec, predNec } from './knaz.js';

// ---- cesta triedy: štyri vetvy po piatich pasívkach, piata je najsilnejšia ----
// uzol = [popis, vlastnosti postavy, vlastnosti hnevu]
export const CESTA = {
  war: { name: 'Cesta arény', desc: 'Pasívky, ktoré platia pre všetky schopnosti gladiátora. Údery nabíjajú hnev, dupnutie, skok a štít ho míňajú.', v: [
    { n: 'Hnev', ico: 'explosion-red-3', c: '#ff6a4a', k: [['Hnev vyprchá o 3 s neskôr', {}, { tim: 3 }], ['Hnev pojme o bod viac', {}, { max: 1 }], ['Úder má 20 % šancu pridať o bod hnevu viac', {}, { dbl: 20 }], ['Každý minutý bod hnevu pridá ďalšie 2 % poškodenia', {}, { pw: 2 }]], e: ['Večný hnev', 'Hnev pojme o ďalší bod viac a s 30 % šancou sa pri použití neminie.', {}, { max: 1, keep: 30 }, 'beam-red-3'] },
    { n: 'Krv', ico: 'heal-jade-2', c: '#ff8aa0', k: [['', { hpp: 5 }], ['', { hok: 10 }], ['', { ls: .6 }], ['', { hpp: 6 }]], e: ['Krv arény', 'Každý minutý bod hnevu ťa vylieči o 1,5 % života.', { hpp: 5 }, { heal: 1.5 }, 'enchant-red-2'] },
    { n: 'Štít', ico: 'protect-sky-1', c: '#8fc4ff', k: [['', { armp: 10 }], ['', { res: 4 }], ['', { armp: 12 }], ['', { thorns: 18 }]], e: ['Živá hradba', 'Za každý nazbieraný bod hnevu dostávaš o 3 % nižšie poškodenie.', { dr: 2 }, { dr: 3 }, 'shielding-fire-2'] },
    { n: 'Kolos', ico: 'rock-orange-3', c: '#e8b45a', k: [['', { aoe: 5 }], ['', { ccd: 8 }], ['', { aoe: 6 }], ['', { bossd: 9 }]], e: ['Dedičstvo Titanov', 'Tvoje omráčenia trvajú o 50 % dlhšie a omráčení dostávajú vyššie poškodenie.', { ccd: 25 }, { stun: 50 }, 'rock-plain-3'] },
  ] },
  ran: RAN.cesta, mag: MAG.cesta, nec: NEC.cesta,
};
// ---- štýly hrania: ku ktorému štýlu schopnosť patrí (poradie ako v data.js) ----
export const STYL = { war: { n: ['Hnev', 'Štít', 'Kolos'], c: ['#ff7a5a', '#8fc4ff', '#f0be62'], d: ['Rýchle údery, veľa hnevu, silné zakončenie.', 'Vydržíš, držíš nepriateľov na mieste a vraciaš rany.', 'Ťažké rany do celého davu.'], s: [0, 2, 2, 2, 0, 0, 2, 1, 1, 1, 0, 1] }, ran: RAN.styl, mag: MAG.styl, nec: NEC.styl };
// ---- spojenia: pasívka, ktorá platí, len keď sú naučené obe schopnosti ----
export const SPOJ = { war: [
  { a: 9, b: 2, st: 2, n: 'Dopad na úlovok', d: 'Skok do davu zraní spútaných nepriateľov dvojnásobne.' },
  { a: 7, b: 8, st: 1, n: 'Vrátená stráž', d: 'Štít, ktorý sa ti vráti do ruky, zachytí tri štvrtiny najbližšej rany a pridá bod hnevu. Platí 4 s.' },
  { a: 10, b: 5, st: 0, n: 'Výkrik víťaza', d: 'Zabitie popravou skráti prebíjanie Vojnového pokriku o 4 s.' },
  { a: 4, b: 11, st: 0, n: 'Tanec v ohni', d: 'Vír čepelí zraňuje v Kruhu arény o 40 % viac.' },
  { a: 1, b: 3, st: 2, n: 'Dozvuk', d: 'Prvé dupnutie do 5 s po Zemetrasení vyvolá ešte jednu vlnu na všetky strany.' },
  { a: 8, b: 11, st: 1, n: 'Ozvena arény', d: 'Odveta použitá v Kruhu arény sa odrazí od plameňov a zasiahne všetkých vnútri ešte raz.' },
], ran: RAN.spoj, mag: MAG.spoj, nec: NEC.spoj };
export const SJC = 3, sjSpent = (h) => (h.sj || []).reduce((a, v) => a + (v ? SJC : 0), 0), spoj = (g, k) => { const h = g.hero, q = (SPOJ[h.cls] || [])[k]; return !!(q && h.sj && h.sj[k] && h.ranks[q.a] && h.ranks[q.b]); };
export const KMAX = 5, klCost = (i) => i === KMAX - 1 ? 2 : 1, klSpent = (h) => (h.kl || []).reduce((a, v) => a + v + (v >= KMAX ? 1 : 0), 0);
// čo cesta dáva: do vlastností postavy a do hnevu
export function cesta(h, add) {
  const Q = CESTA[h.cls], K = { max: 0, tim: 0, dbl: 0, pw: 0, keep: 0, heal: 0, dr: 0, stun: 0, rk: 0 }; if (!Q || !h.kl) return K;
  Q.v.forEach((B, i) => { for (let k = 0; k < (h.kl[i] || 0); k++) { const o = k < 4 ? B.k[k] : [0, B.e[2], B.e[3]]; add(o[1]); for (const q in o[2] || {}) K[q] += o[2][q]; } }); return K;
}

// ---- hnev ----
// každá trieda má vlastnú zásobu: gladiátor hnev, lovkyňa stopy na koristi, mág súzvuk, kňaz duše
export const ZASOBA = { war: { max: 5, meno: 'Hnev', popis: 'Údery a prijaté rany ho nabíjajú. Dupnutie, skok, hod štítom, odveta a poprava ho minú a sú o to silnejšie.', sila: 15, r: .04, t: 7, dt: .8 }, ran: { ...RAN, sila: 15 }, mag: { ...MAG, sila: 13, r: .03, t: 10, dt: 1.2 }, nec: { ...NEC, sila: 8, r: .02, t: 18, dt: 2 } };
const zas = (g) => ZASOBA[g.hero.cls];
export const hnevMa = (g) => !!zas(g), hnevMax = (g) => zas(g).max + g.st.k.max;
export function hnev(g, n = 1) { if (g.hero.cls === 'ran') return; const p = g.p, m = hnevMax(g), o = p.hn || 0; p.hn = Math.min(m, o + n); p.hnT = zas(g).t + g.st.k.tim; if (p.hn > o) g.ev('hnev', { n: p.hn, plny: p.hn === m && o < m }); }
export function hnevTik(g, dt) { const p = g.p; if (g.hero.cls === 'ran' || !(p.hn > 0) || g.st.titan) return; if ((p.hnT -= dt) <= 0) { p.hn--; p.hnT = zas(g).dt; } }
// schopnosť, ktorá zásobu míňa, sa ňou posilní; vráti upravenú schopnosť (lovkyňa míňa stopy až pri zásahu)
export function hnevMin(g, s) {
  if (g.hero.cls === 'ran') return s; const p = g.p, n = Math.floor(p.hn || 0), K = g.st.k, Z = zas(g); if (!n) return { ...s, hn: 0 }; if (!(K.keep && R.chance(K.keep / 100))) p.hn = 0; if (K.heal) p.hp = Math.min(g.st.mhp, p.hp + g.st.mhp * K.heal / 100 * n);
  return { ...s, hn: n, dm: s.dm * (1 + n * (Z.sila + K.pw + (s.hnp || 0)) / 100), r: s.r * (1 + n * Z.r) };
}
// ---- spoločné háčiky tried ----
export function odchod(g, s, x, z) { // čo ostane na mieste, odkiaľ hrdina skočil
  if (s.id === 'm2') odrazKrystal(g, x, z); if (s.id === 'r2' && spoj(g, 4)) { const t = g.skill(5); g.addArea({ shape: 'circle', x, z, r: t.r, trap: 1.6, delay: .4, life: 14, dm: t.dm, burst: 1.8, dur: t.dur, tick: .5, type: t.type, team: 0, fx: fxOf(t.type), hm: t.dm, sk: t }); }
}
const FT = { ran: fireRan, mag: fireMag, nec: fireNec };
export const fireTrieda = (g, c, a, D, X) => (FT[g.hero.cls] || fireWar)(g, c, a, D, X);
export const predTriedou = (g, c) => g.hero.cls === 'ran' ? zUkrytu(g, c) : g.hero.cls === 'nec' ? predNec(g, c) : c;
export function triedaTik(g, dt) { const c = g.hero.cls; if (c === 'ran') tikRan(g, dt); else if (c === 'mag') tikMag(g, dt); else if (c === 'nec') tikNec(g, dt); else kruhTik(g, dt); }
export function poZasahu(g, m, o, mult, d, type, sk) { const c = g.hero.cls; if (c === 'ran') zasahRan(g, m, o, mult, type, sk); else if (c === 'mag') zasahMag(g, m, o, mult, d, type, sk); else if (c === 'nec') zasahNec(g, m, o, sk); }
export function poSmrti(g, m) { const c = g.hero.cls; if (c === 'ran') smrtRan(g, m); else if (c === 'nec') smrtNec(g, m); }
export const ranaTriedy = (g, d, dot, src) => g.p.kst ? ranaMag(g, d, dot) : stitRana(g, d, dot, src);
export const zrusTriedu = (p, g) => { if (g) { for (const k of ['kos', 'ohs', 'puta']) if (g[k]) { for (const q of g[k]) q.t = 0; g[k].length = 0; } for (const m of g.mobs || []) m.put = null; g.kor = null; } p.odv = p.kr = p.cih = p.rv = p.kan = p.kst = p.hd = p.br = null; };

// ---- schopnosti gladiátora ----
export function fireWar(g, c, a, D, X) {
  const p = g.p, s = c.s, ty = s.type, W = g.w;
  if (s.id === 'w3') p.ot = g.time + 5;
  if (s.k === 'dupot') { // dupnutie: vlna sa valí pred seba a zasahuje postupne podľa vzdialenosti
    const T = g.st.titan ? 1.35 : 1, n = 1 + (s.dw || 0); for (let k = 0; k < n; k++) g.after(k * .34, () => {
      if (p.dead || g.w !== W) return; const b = k ? angTo(p, g.inp.aim) : a, r = s.r * T * (k ? .9 : 1), f = k ? .55 : 1; if (k) p.rot = b; g.ev('dupot', { x: p.x, z: p.z, a: b, r, arc: s.arc, n: s.hn, type: ty, k }); g.snd('boom');
      if (!k && p.ot > g.time && spoj(g, 4)) { p.ot = 0; g.after(.42, () => { const q = s.r * 1.15; g.ev('vlna', { x: p.x, z: p.z, r: q, type: ty }); g.snd('boom'); for (const m of g.near(p.x, p.z, q)) g.hitMob(m, s.dm * .7, ty, { stun: .5, knock: 5 }); }); }
      for (const m of g.near(p.x, p.z, r)) { const d = Math.max(0, d2(m, p) - m.r); if (s.arc < 6 && d > .6 && Math.abs(angDiff(b, angTo(p, m))) > s.arc / 2 + .2) continue; const h = (v) => g.hitMob(m, ...v), v = [s.dm * f * (d < 2 ? 1.2 : 1), ty, { knock: (s.knock || 5) * (1.25 - d / r * .6), stun: s.stun, me: !k }]; if (d < 1.2) h(v); else g.after(d / 26, () => { if (g.w === W) h(v); }); }
      if (s.pool) g.addArea({ shape: 'line', x: p.x, z: p.z, ang: b, len: r, w: 3.6, delay: .3, dur: 3, tick: .5, dm: s.dm * s.pool, type: ty, team: 0, fx: ty === 'phys' ? 'curse' : fxOf(ty), pr: 1 });
    }); return true;
  }
  if (s.k === 'skok') { // skok oblúkom, dopad vyrazí kráter
    const di = clamp(D, 2.5, s.dist), T = .36 + di * .017; g.ev('odraz', { x: p.x, z: p.z, a }); g.snd('roll'); p.rot = a; p.inv = Math.max(p.inv || 0, T + .15); p.anim = { s: 'leap', t: 0, T };
    g.rollS = { t: T, T, dx: Math.sin(a), dz: Math.cos(a), sp: di / T, H: 1.5 + di * .13, sk: s, end: () => {
      const r = s.r, hit = (q, f, o) => { for (const m of g.near(p.x, p.z, q)) { const d = Math.max(0, d2(m, p) - m.r); g.hitMob(m, s.dm * f * (d < 1.8 ? s.core ? 2 : 1.2 : 1), ty, o); } };
      g.ev('dopad', { x: p.x, z: p.z, r, n: s.hn, type: ty }); g.snd('boom'); hit(r, 1, { stun: s.stun, knock: 4, me: 1 }); for (let k = 1; k <= (s.lw || 0); k++) g.after(.3 * k, () => { g.ev('vlna', { x: p.x, z: p.z, r: r * (1.25 + k * .3), type: ty }); g.snd('boom'); hit(r * (1.25 + k * .3), .5, { stun: .4, knock: 5 }); });
      if (s.pool) g.addArea({ shape: 'circle', x: p.x, z: p.z, r: r * .9, delay: .2, dur: 4, tick: .5, dm: s.dm * s.pool, type: 'fire', team: 0, fx: 'burn', pr: 1 }); X('end', p.x, p.z);
    } }; g.cast = null; return true;
  }
  if (s.k === 'stit') { // hod štítom: skáče z cieľa na cieľ a vráti sa do ruky
    const n = Math.round(s.n), orb = s.orb; if (orb) for (let k = g.projs.length; k--;) if (g.projs[k].orb && !g.projs[k].team) g.projs.splice(k, 1); g.snd('swing');
    for (let k = 0; k < n; k++) g.addProj({ x: p.x, z: p.z, a: a + (k - (n - 1) / 2) * .32, sp: s.speed, r: .75, pierce: 0, dm: s.dm, type: ty, team: 0, model: 'stit', fx: 1, kn: 2.5, stun: s.stun, ...(orb ? { orb: 1, life: 6, oa: a + k / n * 6.283, ol: .4, ghost: 1 } : { life: 16 / s.speed, ric: Math.round((s.ric || 0) + s.hn), ricd: s.ricd, bmr: 1, hx: s.hx }) }); return true;
  }
  if (s.k === 'siet') { // sieť letí oblúkom, rozprestrie sa, spúta a dotiahne úlovok k hrdinovi
    const n = 1 + (s.sn || 0), L = clamp(D, 2.5, s.dist), T = .2 + L * .024, dm = s.dm * (n > 1 ? .75 : 1), D0 = s.dur; g.snd('swing');
    for (let i = 0; i < n; i++) {
      const b = a + (i - (n - 1) / 2) * Math.min(1.1, s.r * 1.7 / L), x = p.x + Math.sin(b) * L, z = p.z + Math.cos(b) * L, Q = { x, z, x0: p.x, z0: p.z, r: s.r, T, D: D0, tah: s.tah, type: ty, l: [], a: b }; g.ev('siet', { q: Q });
      g.after(T, () => {
        if (g.w !== W || p.dead) return; g.snd('zbroj'); for (const m of g.near(x, z, s.r)) { const u = m.def === 'urn'; g.hitMob(m, dm, ty, { stun: D0, me: 1 }); if (u || m.hp <= 0) continue; m.st.net = m.boss ? 3 : D0 + 1.2; if (!m.boss && m.sc < 2) Q.l.push(m); }
        const k = Q.l.length; Q.on = 1; if (!i) hnev(g, (k ? Math.min(3, Math.ceil(k / 3)) : 0) + (s.hnn || 0)); if (s.nd) for (let q = .4; q < D0; q += .4) g.after(q, () => { if (g.w === W) for (const m of g.mobs) if (m.hp > 0 && m.st.net > 0 && (Q.l.includes(m) || m.boss && d2(m, Q) < s.r + m.r)) g.hitMob(m, dm * s.nd, ty, { proc: 1, quiet: 1 }); });
        const min = s.tah ? 1.5 : 2.4; for (let q = 0; q < (s.tah ? 6 : 4); q++) g.after(.2 + q * .11, () => { if (g.w !== W || p.dead) return; for (const m of Q.l) if (m.hp > 0) { const e = d2(m, p) - m.r; if (e > min) { const c = angTo(m, p), v = Math.min(s.tah ? 20 : 13, (e - min) * 7); m.kx = Math.sin(c) * v; m.kz = Math.cos(c) * v; } } });
        if (s.tah) g.after(.95, () => { if (g.w !== W || p.dead) return; const l = Q.l.filter(m => m.hp > 0 && d2(m, p) < 4.5); if (!l.length) return; g.ev('vlna', { x: p.x, z: p.z, r: 3.2, type: ty }); g.snd('boom'); for (const m of l) g.hitMob(m, dm * .9, ty, { stun: .5 }); });
      });
    } return true;
  }
  if (s.k === 'poprava') { // jeden ťažký úder; chýbajúci život ho zosilní
    const R0 = s.range * (g.st.titan ? 1.35 : 1); let t = null, bd = 1e9; for (const m of g.near(p.x, p.z, R0)) { if (m.inv) continue; const f = Math.abs(angDiff(a, angTo(p, m))), q = d2(m, c.aim) + f * 2.5 + (m.def === 'urn' ? 9 : 0); if (f < 1.25 && q < bd) { bd = q; t = m; } }
    const b = t ? angTo(p, t) : a, x = t ? t.x : p.x + Math.sin(b) * 2.2, z = t ? t.z : p.z + Math.cos(b) * 2.2; p.rot = b; const u = t && t.def !== 'urn', ch = u ? 1 - clamp(t.hp / t.mhp, 0, 1) : 0; if (t) g.hitMob(t, s.dm * (1 + ch * 1.5), ty, { me: 1, knock: 2, stun: .6 }); const zab = !!(u && t.hp <= 0);
    g.ev('poprava', { x: p.x, z: p.z, x2: x, z2: z, a: b, k: ch, n: s.hn, zab, type: ty }); g.snd('boom'); for (const m of g.near(x, z, s.r)) if (m !== t) g.hitMob(m, s.dm * .22, ty, { knock: 3 });
    if (zab) { if (s.hnz) g.after(.05, () => hnev(g, s.hnz)); if (s.zh) { p.hp = Math.min(g.st.mhp, p.hp + g.st.mhp * s.zh); g.ev('heal'); } if (s.ret) p.cds[c.i] = Math.min(p.cds[c.i], .3); if (spoj(g, 2)) p.cds[5] = Math.max(0, p.cds[5] - 4); if (s.str) { for (const m of g.near(x, z, 7)) if (m !== t && !m.boss) m.st.stun = Math.max(m.st.stun || 0, s.str * (m.el ? .4 : 1)); g.ev('vlna', { x, z, r: 5.5, type: ty }); } } X('end', x, z); return true;
  }
  if (s.k === 'kruh') { // ohnivý kruh: nikto neujde, okraj páli a hrdinovi vnútri pribúda hnev
    if (p.kr) p.kr.t = 0; const K = p.kr = { x: p.x, z: p.z, r: s.r, r0: s.r, t: s.dur, T: s.dur, s, w: W, hk: s.hnt * .5, k: .5, type: ty }; g.ev('kruh', { q: K }); g.snd('meteor'); g.snd('roar'); for (const m of g.near(p.x, p.z, s.r)) g.hitMob(m, s.dm, ty, { stun: .5, me: 1 });
    K.a = g.addArea({ shape: 'circle', x: p.x, z: p.z, r: s.r, delay: .1, dur: s.dur, tick: 99, dm: s.dm * .1, type: ty, team: 0, fence: 1, vul: s.vul, pr: 1, kruh: 1 }); if (s.pool) g.addArea({ shape: 'circle', x: p.x, z: p.z, r: s.r * .92, delay: .3, dur: s.dur, tick: .5, dm: s.dm * s.pool, type: ty, team: 0, fx: fxOf(ty), pr: 1 }); return true;
  }
  if (s.k === 'odveta') { p.odv = { t: s.dur, T: s.dur, s, X, abs: 0, n: 0, w: W, up: 0 }; p.anim = { s: 'guard', t: 0, T: s.dur }; p.hnev0 = p.hn; g.cast = null; g.ev('stoj', { x: p.x, z: p.z }); g.snd('zbroj'); return true; }
  return false;
}
// štít hore: kým ho drží, pohltí väčšinu rán; pustenie alebo koniec vyvolá výbuch
export function odvetaTik(g, dt, znova, preruš) {
  const p = g.p, q = p.odv; if (!q) return; q.t -= dt; const b = angTo(p, g.inp.aim); p.rot += clamp(angDiff(p.rot, b), -dt * 9, dt * 9); if (!znova) q.up = 1; if (q.t > 0 && !preruš && !(znova && q.up && q.T - q.t > .25)) return; odveta(g);
}
export function odveta(g) {
  const p = g.p, q = p.odv; p.odv = null; if (!q || q.w !== g.w || p.dead) return; const s = hnevMin(g, q.s), k = 1 + Math.min(2.5, q.abs * 5 * (1 + (s.absk || 0))), r = s.r * (1 + Math.min(.35, q.abs * .8)); p.anim = { s: 'slam', t: .2, T: .55 };
  g.as(q.s, () => {
    const hit = (R0, f, o) => { for (const m of g.near(p.x, p.z, R0)) g.hitMob(m, s.dm * f, s.type, o); }; g.ev('odveta', { x: p.x, z: p.z, r, k, n: s.hn, type: s.type }); g.snd('boom'); hit(r, k, { stun: s.stun || .7, knock: 7, me: 1 }); if (vKruhu(g) && spoj(g, 5)) { const K = p.kr; g.after(.38, () => { g.ev('ozvena', { q: K }); g.snd('boom'); for (const m of g.near(K.x, K.z, K.r)) g.hitMob(m, s.dm * k * .7, s.type, { stun: .5 }); }); }
    for (let i = 1; i <= (s.lw || 0); i++) g.after(.32 * i, () => { g.ev('vlna', { x: p.x, z: p.z, r: r * 1.5, type: s.type }); g.snd('boom'); hit(r * 1.5, k * .5, { stun: .4, knock: 6 }); }); q.X('end', p.x, p.z);
    if (s.rel) g.buff({ id: s.id + 'r', name: s.name, ico: s.ico, t: 5, T: 5, bag: s.rel }); if (s.hnk) hnev(g, s.hnk);
  });
}
// rana počas držania štítu; vráti, koľko z nej prejde
export function blok(g, d, dot, src) {
  const q = g.p.odv; if (!q || dot) return d; const s = q.s, b = Math.min(1, s.blk); q.abs += d * b / g.st.mhp; q.n++; hnev(g, 1); if (s.gh) g.p.hp = Math.min(g.st.mhp, g.p.hp + g.st.mhp * s.gh);
  g.ev('blok', { x: g.p.x, z: g.p.z, a: src ? angTo(g.p, src) : g.p.rot, d: d / g.st.mhp }); g.snd('zbroj'); if (s.rfl && src && src.hp > 0 && hyp(src.x - g.p.x, src.z - g.p.z) < 14) g.as(s, () => g.hitMob(src, s.dm * s.rfl, s.type, { proc: 1, knock: 3 })); return d * (1 - b);
}
// ---- kruh arény ----
export const vKruhu = (g) => { const K = g.p.kr; return !!K && K.t > 0 && K.w === g.w && d2(g.p, K) < K.r + .3; };
export function kruhTik(g, dt) {
  const p = g.p, K = p.kr; if (!K) return; if (K.w !== g.w || p.dead) K.t = 0; if ((K.t -= dt) <= 0) { p.kr = null; return; } const s = K.s; if (s.stah) { K.r = K.r0 * (.5 + .5 * Math.min(1, K.t / K.T * 1.15)); if (K.a) K.a.r = K.r; }
  if (vKruhu(g)) { if ((K.hk -= dt) <= 0) { K.hk = s.hnt; hnev(g, 1); } if (s.kh) p.hp = Math.min(g.st.mhp, p.hp + g.st.mhp * s.kh * dt); if ((s.kdr || s.kas) && (K.bt = (K.bt || 0) - dt) <= 0) { K.bt = .5; g.buff({ id: 'w11k', name: s.name, ico: s.ico, t: .8, T: .8, bag: { dr: s.kdr || 0, as: s.kas || 0 } }); } }
  if ((K.k -= dt) <= 0) { K.k = .5; g.as(s, () => { for (const m of g.near(K.x, K.z, K.r + .6)) if (d2(m, K) > K.r - 1.7 - m.r) g.hitMob(m, s.dm * .3 * (1 + (s.okr || 0)), s.type, { proc: 1, quiet: 1 }); }); }
}
// ---- čo k zásahu pridajú spojenia ----
export const spojSila = (g, m, sk) => g.hero.cls === 'ran' ? silaRan(g, m, sk) : g.hero.cls === 'mag' ? silaMag(g, m, sk) : (sk.k === 'skok' && m.st.net > 0 && spoj(g, 0) ? 2 : 1) * (sk.k === 'spin' && vKruhu(g) && spoj(g, 3) ? 1.4 : 1);
// štít sa vrátil do ruky: chvíľu stráži najbližšiu ranu
export const stitSpat = (g) => { if (spoj(g, 1)) g.p.stz = g.time + 4; };
export function stitRana(g, d, dot, src) { const p = g.p; if (dot || p.odv || !(p.stz > g.time)) return d; p.stz = 0; hnev(g, 1); g.ev('blok', { x: p.x, z: p.z, a: src ? angTo(p, src) : p.rot, d: d / g.st.mhp }); g.snd('zbroj'); return d * .25; }
