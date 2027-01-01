// created by Samuel 31.12.2026
// ===== Úlohy krajov Grécka a Ríma (zóny 5–14): pravidlá bez grafiky =====
// Každý kraj má vlastnú prekážku. Spoločné pomôcky (H) dodá prekazky.js; stav ostáva v h.isl.task[z].
import { clamp, hyp, d2, TAU } from './util.js';
import { XP, DM } from './sim.js';
import { Tr } from './jazyk.js';

const num = (v, a, b, d = a) => Number.isFinite(v) ? clamp(v, a, b) : d;
const arr = (v, n, a, b, d) => Array.from({ length: n }, (_, i) => num(v && v[i], a, b, d));
const bity = (v, n) => arr(v, n, 0, 1).map(Math.floor);
const sucet = (l) => l.reduce((a, v) => a + (v ? 1 : 0), 0);
export const KRUH = 7, NABOJE = 2, KOLA = 3, KOLO = 3, PIESOK = 45, ZABITI = 12, TLAK = 55, SOSKY = ['sovy', 'olivy', 'štítu', 'hada'];
// predmety, ktoré od začiatku stráži skupina: [počet, elita]
export const STRAZ = { majak: [5, 1], bylina: [5, 1], hrom: [4, 1], ventil: [4, 0], hodiny: [4, 1] };

// poškodený stav sa oreže na platné hodnoty
export function uprav(t, z, R) {
  if (z === 5) t.w = arr(t.w, 3, 0, 1); else if (z === 6) { t.b = bity(t.b, 3); t.k = num(t.k, 0, 3) | 0; if (t.k && t.b[t.k - 1]) t.k = 0; }
  else if (z === 7) t.r = num(t.r, 0, KOLA) | 0; else if (z === 8) t.k = bity(t.k, 3); else if (z === 9) t.c = arr(t.c, 3, 0, NABOJE).map(Math.floor);
  else if (z === 10) t.z = num(t.z, 0, 9) | 0; else if (z === 11) t.s = num(t.s, 0, 4) | 0;
  // sochy: každý dotyk otočí dve susedné, preto je začiatok vždy riešiteľný (párny počet otočených)
  else if (z === 12) { if (!Array.isArray(t.m) || (sucet(bity(t.m, 4)) & 1)) { t.m = [1, 1, 1, 1]; const a = R().int(0, 3); for (const i of [a, (a + 2) % 4, ...(R().chance(.5) ? [] : [(a + 1) % 4])]) dotyk(t.m, i); } else t.m = bity(t.m, 4); }
  else if (z === 13) t.d = num(t.d, 0, 1); else if (z === 14) { t.h = bity(t.h, 3); t.z = num(t.z, 0, 9) | 0; }
}
const dotyk = (m, i) => { m[i] ^= 1; m[(i + 1) % 4] ^= 1; };

export const HOTOVO = { 5: 'Tri majáky horia a reťaz prístavu klesla!', 6: 'Kotol zovrel a Hekatina brána sa rozplynula!', 7: 'Sova prikývla. Brána Aténinho chrámu je otvorená!', 8: 'Charón si vzal oboly a otvoril prievoz k Hádovi!', 9: 'Bleskozvody sú nabité a hrom rozrazil bránu!', 10: 'Tlak klesol a dvere vyhne sa otvorili!', 11: 'Laň vošla do hája a tŕne sa rozostúpili!', 12: 'Všetky tváre hľadia do budúcnosti. Brána sa otvorila!', 13: 'Baranidlo rozbilo bránu Kolosea!', 14: 'Čas sa zastavil a brána k Saturnovi povolila!' };
export const RADA = { 5: 'Prístav zatvára reťaz. Povolí, keď budú horieť tri majáky.', 6: 'Bránu drží kúzlo. Kotol pred ňou čaká na tri nočné byliny.', 7: 'Bránu otvorí len ten, kto si zapamätá, čo mu sova ukáže.', 8: 'Charón žiada tri oboly. Nesú ich velitelia mŕtvych.', 9: 'Bránu poháňa hrom. Naláka ho len ten, kto stojí pri bleskozvode.', 10: 'Dvere drží para. Zatvor tri ventily, kým tlak nestúpne.', 11: 'Háj sa otvorí len Dianinej lani. Priveď ju sem.', 12: 'Brána čaká, kým všetky sochy ukážu tú istú tvár.', 13: 'Bránu rozbije len baranidlo. Doprevaď ho sem.', 14: 'Brána stojí mimo času. Vyhraj svoj čas pri troch presýpacích hodinách.' };
export const MENA_BRAN = { 5: 'Reťaz Poseidónovho prístavu', 6: 'Brána troch ciest', 7: 'Brána Aténinho chrámu', 8: 'Prievoz cez Styx', 9: 'Brána hromu', 10: 'Dvere Vulkánovej vyhne', 11: 'Tŕne posvätného hája', 12: 'Brána dvoch tvárí', 13: 'Brána Kolosea', 14: 'Brána času' };
const VELITELIA = ['Tichý kormidelník', 'Kapitán utopených', 'Hlásnik mŕtvych'];

export function ulohy2(H) {
  const { state, say, spot, spawn, alive, wake, fx, act, solve, rnd } = H, xp = (g, z, k) => g.addXp(XP(g.zlvl(z)) * k);
  const pokrok = (g, z, k, n) => { g.ev('task', { z, k, n }); g.ev('save'); };
  // strážcovia pri predmete musia padnúť prvý
  const strazia = (g, P, u, r = 11) => { const f = alive(P, u.mobs, u, r); if (!f.length) return false; wake(f); g.snd('err'); say(g, 'Najprv odožeň stráž', '#ff9a6a'); return true; };

  // ---------- 5: majáky – oheň rastie, len kým hrdina stojí v kruhu ----------
  function majak(g, P, u) { const t = state(g, 5); if (t.ok || t.w[u.i] >= 1 || u.hori || strazia(g, P, u)) return; act(g, P, u, 1.2, () => { u.hori = 1; u.vlna = 1; u.list = spawn(g, P, 5, u, 6, { awake: 1, elite: 1, r0: 8, r1: 12 }); fx(g, u, 'light'); g.snd('ohen'); say(g, 'Maják sa chytá. Ostaň v kruhu, kým sa nerozhorí!', '#9fe8ff'); }); }
  function tickMajaky(g, P, dt) {
    const t = state(g, 5); if (t.ok) return;
    for (const u of P.T[5].veci || []) {
      if (!u.hori) continue; const D = d2(g.p, u); if (g.p.dead || D > 45) { u.hori = 0; continue; }
      t.w[u.i] = clamp(t.w[u.i] + (D < KRUH ? dt / 20 : -dt / 30), 0, 1);
      if ((u.vlna += dt) > 7) { u.vlna = 0; const l = u.list = alive(P, u.list, u); if (l.length < 7) l.push(...spawn(g, P, 5, u, 3, { awake: 1, weak: 1, quiet: 1, r0: 9, r1: 13 })); }
      if (t.w[u.i] >= 1) { u.hori = 0; u.used = true; fx(g, u, 'burn'); g.snd('ohen'); xp(g, 5, 6); const n = t.w.filter(v => v >= 1).length; say(g, ['Maják horí ({0}/3)', n]); pokrok(g, 5, 'majak', n); if (n >= 3) solve(g, P, 5, 1); }
    }
  }
  // ---------- 6: byliny do kotla – nesie sa vždy len jedna a duchovia idú po vôni ----------
  function bylina(g, P, u) { const t = state(g, 6); if (t.ok || t.b[u.i] || t.k === u.i + 1) return; if (t.k) { g.snd('err'); return say(g, 'Najprv zanes bylinu, ktorú už nesieš', '#ff9a6a'); } if (strazia(g, P, u)) return; act(g, P, u, 1, () => { t.k = u.i + 1; u.used = true; P.T[6].duch = 5; fx(g, u, 'key'); g.snd('kluc'); say(g, 'Bylina vonia ďaleko. Zanes ju do kotla!', '#d0a8ff'); g.ev('save'); }); }
  function kotol(g, P, u) { const t = state(g, 6); if (t.ok) return; if (!t.k) { g.snd('err'); return say(g, 'Kotol je prázdny. Prines nočnú bylinu.', '#bfe8ff'); } act(g, P, u, 1, () => { t.b[t.k - 1] = 1; t.k = 0; const n = sucet(t.b); fx(g, u, 'light'); g.snd('voda'); xp(g, 6, 6); say(g, ['Bylina sa rozpustila ({0}/3)', n]); pokrok(g, 6, 'bylina', n); if (n >= 3) solve(g, P, 6, 1); else spawn(g, P, 6, u, 6, { awake: 1, elite: 1, r0: 6, r1: 10, weak: 1 }); }); }
  function tickByliny(g, P, dt) {
    const t = state(g, 6), T = P.T[6]; if (t.ok || !t.k) return; const u = (T.veci || [])[t.k - 1]; if (g.p.dead) { t.k = 0; if (u) u.used = false; return; }
    if (g.w.z === 6 && (T.duch -= dt) <= 0) { T.duch = 9; T.duchovia = alive(P, T.duchovia, g.p); if (T.duchovia.length < 6) T.duchovia.push(...spawn(g, P, 6, g.p, 2, { awake: 1, weak: 1, quiet: 1, r0: 9, r1: 13 })); }
  }
  // ---------- 7: sova ukáže poradie sošiek, hrdina ho zopakuje ----------
  const poradie = (g, k) => { const R = rnd(g, 7), out = []; for (let i = 0; i <= k; i++) { out.length = 0; for (let q = 0; q < KOLO + i; q++) { let v = R.int(0, 3); if (v === out[q - 1]) v = (v + 1) % 4; out.push(v); } } return out; };
  function sova(g, P, u) { const t = state(g, 7), T = P.T[7]; if (t.ok || T.ukaz) return; const f = alive(P, T.list, u, 30); if (f.length) { wake(f); g.snd('err'); return say(g, 'Sova mlčí, kým sú tu nepriatelia', '#ff9a6a'); } act(g, P, u, .7, () => { T.seq = poradie(g, t.r); T.ukaz = { i: -1, t: .5 }; T.krok = -1; fx(g, u, 'read'); say(g, 'Pozorne sleduj, ktoré sošky sa rozžiaria', '#bfe8ff'); }); }
  function soska(g, P, u) {
    const t = state(g, 7), T = P.T[7]; if (t.ok || T.ukaz) return; if (!(T.krok >= 0)) { g.snd('err'); return say(g, 'Najprv sa opýtaj zlatej sovy', '#bfe8ff'); } g.goal = null; u.zar = g.time;
    if (T.seq[T.krok] !== u.i) { T.krok = -1; g.snd('err'); fx(g, u, 'out'); say(g, 'Zlá soška! Opýtaj sa sovy znova.', '#ff7a7a'); T.list = spawn(g, P, 7, u, T.chyba ? 4 : 6, { awake: 1, weak: 1, elite: T.chyba ? 0 : 1, r0: 6, r1: 10 }); T.chyba = 1; return; }
    g.snd('zrkadlo'); fx(g, u, 'read'); if (++T.krok < T.seq.length) return; T.krok = -1; t.r++; xp(g, 7, 6); say(g, ['Správne! Kolo {0}/3', t.r]); pokrok(g, 7, 'sova', t.r); if (t.r >= KOLA) solve(g, P, 7, 1); else T.list = spawn(g, P, 7, T.sova, 5 + t.r * 2, { awake: 1, elite: t.r, r0: 8, r1: 13 });
  }
  function tickSova(g, P, dt) { const T = P.T[7], K = T.ukaz; if (!K) return; if (g.p.dead) { T.ukaz = null; return; } if ((K.t -= dt) > 0) return; if (++K.i >= T.seq.length) { T.ukaz = null; T.krok = 0; say(g, 'Teraz ty. Dotkni sa sošiek v rovnakom poradí.', '#ffe28a'); return; } K.t = .85; const u = T.sosky[T.seq[K.i]]; u.zar = g.time; g.snd('zrkadlo'); }
  // ---------- 8: velitelia mŕtvych nesú oboly pre Charóna ----------
  function kapitan(g, P, u) { say(g, state(g, 8).k[u.i] ? 'Tento velitel už svoj obol vydal' : 'Tu kotví velitel mŕtvych. Poraz ho a vezmi mu obol.', '#bfe8ff'); }
  function tickKapitani(g, P) {
    const t = state(g, 8); if (t.ok) return;
    for (const u of P.T[8].veci || []) {
      if (t.k[u.i]) continue; const m = u.vel;
      if (m && m.hp <= 0) { t.k[u.i] = 1; u.used = true; u.vel = null; fx(g, u, 'key'); g.snd('kluc'); xp(g, 8, 7); const n = sucet(t.k); say(g, ['Máš obol pre Charóna ({0}/3)', n]); pokrok(g, 8, 'kapitan', n); continue; }
      if (m && !P.w.mobs.includes(m)) u.vel = null; if (u.vel || g.p.dead || d2(g.p, u) > 34) continue;
      const v = u.vel = spawn(g, P, 8, u, 1, { elite: 2, r0: 2, r1: 4 })[0]; v.mhp *= 2.2; v.hp = v.mhp; v.sc *= 1.18; v.named = true; v.uq = 1; v.name = v.nm = VELITELIA[u.i]; u.mobs = spawn(g, P, 8, u, 6, { elite: 1, r0: 3, r1: 7 });
    }
  }
  // ---------- 9: blesk udrie tam, kde hrdina stojí; pri bleskozvode ho nabije ----------
  function hrom(g, P, u) { const t = state(g, 9); say(g, t.c[u.i] >= NABOJE ? 'Bleskozvod je nabitý' : 'Stoj pri bleskozvode, kým sa blesk nezjaví, potom uskoč!', '#bfe8ff'); }
  function tickHromy(g, P, dt) {
    const t = state(g, 9), T = P.T[9]; if (t.ok) return;
    if (T.blesk && (T.blesk.t -= dt) <= 0) {
      const B = T.blesk, u = B.u; T.blesk = null; if (t.c[u.i] >= NABOJE) return;
      if (d2(B, u) < 4.6) { t.c[u.i]++; fx(g, u, 'burn'); g.snd('luc'); g.ev('shake', { a: .3 }); if (t.c[u.i] >= NABOJE) { u.used = true; xp(g, 9, 6); const n = t.c.filter(v => v >= NABOJE).length; say(g, ['Bleskozvod je nabitý ({0}/3)', n]); pokrok(g, 9, 'hrom', n); if (n >= 3) solve(g, P, 9, 1); } else { say(g, 'Zásah! Ešte jeden blesk.'); u.list = spawn(g, P, 9, u, 5, { awake: 1, elite: 1, r0: 7, r1: 11, weak: 1 }); } }
      else say(g, 'Blesk minul bleskozvod. Stoj bližšie pri ňom.', '#ff9a6a');
      return;
    }
    if (T.blesk || g.p.dead) return; const u = (T.veci || []).find(q => t.c[q.i] < NABOJE && d2(g.p, q) < 9); if (!u) { T.cak = 1.6; return; }
    if ((T.cak = (T.cak ?? 1.6) - dt) > 0) return; T.cak = 2.6; const p = g.p; T.blesk = { x: p.x, z: p.z, t: 1.5, u }; g.addArea({ shape: 'circle', x: p.x, z: p.z, r: 2.4, delay: 1.5, dmg: DM(g.zlvl(9)) * 1.5, type: 'light', team: 1, boom: 1, sky: 1 });
  }
  // ---------- 10: tri ventily treba zatvoriť, kým nestúpne tlak ----------
  function ventil(g, P, u) {
    const t = state(g, 10), T = P.T[10]; if (t.ok || u.zav || strazia(g, P, u, 8)) return;
    act(g, P, u, 1.1, () => { u.zav = 1; const n = T.veci.filter(q => q.zav).length; fx(g, u, 'turn'); g.snd('koleso'); if (n === 1) { T.tlak = T.max = TLAK + t.z * 12; } if (n >= 3) { T.tlak = 0; for (const q of T.veci) q.used = true; xp(g, 10, 14); return solve(g, P, 10, .8); } spawn(g, P, 10, u, 4, { awake: 1, r0: 5, r1: 9, weak: 1 }); say(g, ['Ventil je zatvorený ({0}/3). Ponáhľaj sa!', n], '#ffb070'); });
  }
  function tickVentily(g, P, dt) { const t = state(g, 10), T = P.T[10]; if (t.ok || !(T.tlak > 0)) return; T.tlak -= dt; if (T.tlak > 0 && !g.p.dead) return; T.tlak = 0; t.z++; for (const q of T.veci) { if (q.zav) fx(g, q, 'out'); q.zav = 0; } g.snd('roar'); g.ev('shake', { a: .5 }); say(g, 'Para vyrazila ventily! Skús to znova, tlak už stúpa pomalšie.', '#ff7a7a'); }
  // ---------- 11: Dianina laň vedie k háju, ale na každej čistine ju dobehnú lovci ----------
  function lan(g, P, u) { say(g, 'Laň sa ťa nebojí. Kde zastane, tam na ňu číhajú.', '#bfe8ff'); }
  function tickLan(g, P, dt) {
    const t = state(g, 11), T = P.T[11], u = T.lan; if (!u || t.ok) return;
    if (T.cesta) { let v = 8.5 * dt; while (v > 0 && T.cesta.length) { const n = T.cesta[0], dx = n.x - u.x, dz = n.z - u.z, d = hyp(dx, dz); if (d > .01) u.rot = Math.atan2(dx, dz); if (d <= v) { u.x = n.x; u.z = n.z; v -= d; T.cesta.shift(); } else { u.x += dx / d * v; u.z += dz / d * v; v = 0; } } u.y = g.L.hAt(u.x, u.z); if (!T.cesta.length) T.cesta = null; if (!T.cesta && t.s > 3) solve(g, P, 11, .4); return; }
    if (g.p.dead) return; const D = d2(g.p, u); if (t.s > 3) return solve(g, P, 11, .4);
    if (T.lovci) { if (alive(P, T.lovci, u, 40).length) return; T.lovci = null; t.s++; xp(g, 11, 4); g.snd('node'); const c = T.miesta[t.s] || T.brana; T.cesta = (g.L.path && g.L.path(u.x, u.z, c.x, c.z) || [c]).slice(); say(g, t.s > 3 ? 'Laň beží k háju. Choď za ňou!' : ['Laň beží ďalej ({0}/4). Nestrať ju!', t.s]); pokrok(g, 11, 'lan', t.s); return; }
    if (D < 9) { T.lovci = spawn(g, P, 11, u, 6 + (t.s > 1 ? 2 : 0), { awake: 1, elite: t.s ? 2 : 1, r0: 7, r1: 11 }); say(g, 'Lovci! Ochráň laň.', '#ff9a6a'); }
  }
  // ---------- 12: sochy s dvoma tvárami – dotyk otočí sochu aj jej susedku ----------
  function janus(g, P, u) {
    const t = state(g, 12), T = P.T[12]; if (t.ok) return; const f = alive(P, T.list, u, 24); if (f.length) { wake(f); g.snd('err'); return say(g, 'Najprv odožeň stráž', '#ff9a6a'); }
    act(g, P, u, .7, () => { dotyk(t.m, u.i); T.sochy.forEach(q => { q.tvar = t.m[q.i]; }); fx(g, u, 'turn'); g.snd('zrkadlo'); const n = sucet(t.m); pokrok(g, 12, 'janus', n); if (n === 4) { xp(g, 12, 14); return solve(g, P, 12, 1); } T.tahy = (T.tahy || 0) + 1; if (T.tahy % 3 === 1) { T.list = spawn(g, P, 12, u, 6, { awake: 1, elite: 1, r0: 7, r1: 12, weak: T.tahy > 1 ? 1 : 0 }); say(g, 'Otočili sa dve sochy naraz a stráž sa prebudila', '#ffb070'); } else say(g, ['Do budúcnosti hľadia sochy: {0}/4', n]); });
  }
  // ---------- 13: baranidlo sa hýbe, len keď je hrdina pri ňom a cesta je voľná ----------
  const ZASTAVKY = [.12, .36, .6, .84];
  function baran(g, P, u) { const T = P.T[13]; if (state(g, 13).ok) return; if (T.ide) return say(g, 'Drž sa pri baranidle a čisti mu cestu', '#bfe8ff'); T.ide = 1; g.snd('koleso'); say(g, 'Baranidlo sa pohlo. Drž sa pri ňom!', '#9fe8ff'); }
  const naCeste = (T, f) => { let v = f * T.dlzka, i = 0; const C = T.cesta; for (; i < C.length - 2 && v > C[i].l; i++) v -= C[i].l; const a = C[i], b = C[i + 1], k = clamp(v / (a.l || 1), 0, 1); return { x: a.x + (b.x - a.x) * k, z: a.z + (b.z - a.z) * k, rot: Math.atan2(b.x - a.x, b.z - a.z) }; };
  function tickBaran(g, P, dt) {
    const t = state(g, 13), T = P.T[13], u = T.baran; if (!u || t.ok || !T.ide || g.p.dead) { if (u) u.ide = 0; return; }
    u.ide = 0; if (t.d >= 1) { if ((T.uder = (T.uder ?? 1.2) - dt) > 0) return; T.uder = 1.1; T.rany = (T.rany || 0) + 1; u.naraz = g.time; g.snd('stlp'); g.ev('shake', { a: .5 }); fx(g, u, 'crack'); if (T.rany >= 3) { xp(g, 13, 14); solve(g, P, 13, .3); } return; }
    const k = ZASTAVKY.findIndex((f, i) => t.d >= f && !((T.vlny || 0) & 1 << i)); if (k >= 0) { T.vlny = (T.vlny || 0) | (1 << (k + 1)) - 1; T.list = spawn(g, P, 13, u, 7 + k, { awake: 1, elite: k > 1 ? 2 : 1, r0: 7, r1: 12 }); say(g, ['Útok na baranidlo! ({0}/4)', k + 1], '#ff9a6a'); }
    if (d2(g.p, u) > 9 || alive(P, T.list, u, 16).length) return;
    u.ide = 1; t.d = Math.min(1, t.d + 2.7 * dt / T.dlzka); const q = naCeste(T, t.d); u.x = q.x; u.z = q.z; u.rot = q.rot; u.y = g.L.hAt(u.x, u.z); if (t.d >= 1) { say(g, 'Baranidlo je pri bráne!'); g.ev('save'); }
  }
  // ---------- 14: presýpacie hodiny – nepriatelia musia padnúť, kým sa piesok presype ----------
  function hodiny(g, P, u) { const t = state(g, 14), T = P.T[14]; if (t.ok || t.h[u.i] || T.beh || strazia(g, P, u)) return; act(g, P, u, 1, () => { const s = PIESOK + t.z * 15; T.beh = { u, t: s, max: s, k: 0, list: spawn(g, P, 14, u, 7, { awake: 1, elite: 1, r0: 6, r1: 11, weak: 1 }), rat: new Set() }; fx(g, u, 'turn'); g.snd('koleso'); say(g, ['Piesok sa sype! Poraz {0} nepriateľov, kým dobehne.', ZABITI], '#ffb070'); }); }
  function tickHodiny(g, P, dt) {
    const t = state(g, 14), T = P.T[14], B = T.beh; if (!B) return; const u = B.u; B.t -= dt; for (const m of B.list) if (m.hp <= 0 && !B.rat.has(m)) { B.rat.add(m); B.k++; } u.sype = clamp(1 - B.t / B.max, 0, 1);
    if (B.k >= ZABITI) { T.beh = null; t.h[u.i] = 1; u.used = true; u.sype = 1; fx(g, u, 'burn'); g.snd('luc'); xp(g, 14, 7); const n = sucet(t.h); say(g, ['Tento čas patrí tebe ({0}/3)', n]); pokrok(g, 14, 'hodiny', n); if (n >= 3) solve(g, P, 14, 1); return; }
    if (g.p.dead || d2(g.p, u) > 42 || B.t <= 0) { T.beh = null; u.sype = 0; t.z = Math.min(9, t.z + 1); fx(g, u, 'out'); g.snd('err'); say(g, 'Piesok dobehol. Otoč hodiny znova, dostaneš viac času.', '#ff9a6a'); return; }
    if (B.k + alive(P, B.list, u, 60).length < ZABITI + 1 && alive(P, B.list, u, 60).length < 4) B.list.push(...spawn(g, P, 14, u, 5, { awake: 1, weak: 1, quiet: 1, r0: 7, r1: 12 }));
  }

  const POUZI = { majak, bylina, kotol, sova, soska, kapitan, hrom, ventil, lan, janus, baran, hodiny };
  // brána chrámu: len Charón si pýta zaplatiť priamo pri nej
  function brana(g, P, u) { const t = state(g, u.reg); if (u.reg === 8 && sucet(t.k) >= 3) return act(g, P, u, 1.4, () => { g.snd('kluc'); solve(g, P, 8, .3); }); g.snd('err'); say(g, RADA[u.reg], '#bfe8ff'); }

  function postav(g, w, P, { mk, pois }) {
    const L = w.L, zb = L.zb, okolo = (c, n, r, a0) => Array.from({ length: n }, (_, i) => { const a = a0 + i * TAU / n; return { id: c.id + '_' + i, x: c.x + Math.sin(a) * r, z: c.z + Math.cos(a) * r, reg: c.reg, ry: 0 }; });
    const T = P.T;
    if (zb === 5) {
      { const t = state(g, 5); T[5].veci = pois('majak', 5).map((q, i) => mk('majak', q, 'Maják', { i, r: 3.6, solid: 2.2, used: !!t.ok || t.w[i] >= 1 })); }
      { const t = state(g, 6), G = T[6].gate; T[6].veci = pois('bylina', 6).map((q, i) => mk('bylina', q, 'Nočná bylina', { i, r: 2.4, used: !!t.ok || !!t.b[i] || t.k === i + 1 })); T[6].duch = 5; if (G) { const a = G.ry || 0, q = spot(L, G.x + Math.sin(a) * 10, G.z + Math.cos(a) * 10, 5, a + 1.4, 1.6); T[6].kotol = mk('kotol', { id: 'z6_kotol', x: q.x, z: q.z, reg: 6 }, 'Hekatin kotol', { r: 3.2, solid: 1.4, used: !!t.ok }); } }
      { const t = state(g, 7), c = pois('sova', 7)[0]; if (c) { T[7].sova = mk('sova', c, 'Zlatá sova', { i: 0, r: 2.8, solid: 1.2, used: !!t.ok }); T[7].sosky = okolo(c, 4, 7.5, .785).map((q, i) => mk('soska', q, ['Soška {0}', SOSKY[i]], { i, r: 2.6, solid: 1, used: !!t.ok })); } }
      { const t = state(g, 8); T[8].veci = pois('kapitan', 8).map((q, i) => mk('kapitan', q, 'Člnok mŕtvych', { i, r: 2.8, solid: 1.6, used: !!t.ok || !!t.k[i] })); }
      { const t = state(g, 9); T[9].veci = pois('hrom', 9).map((q, i) => mk('hrom', q, 'Bleskozvod', { i, r: 2.8, solid: 1.1, used: !!t.ok || t.c[i] >= NABOJE })); }
    } else {
      { const t = state(g, 10); T[10].veci = pois('ventil', 10).map((q, i) => mk('ventil', q, 'Parný ventil', { i, r: 2.9, solid: 1.4, zav: t.ok ? 1 : 0, used: !!t.ok })); }
      { const t = state(g, 11), m = pois('lan', 11).reverse(), G = T[11].gate; if (m.length === 4 && G) { T[11].miesta = m; const a = G.ry || 0; T[11].brana = spot(L, G.x + Math.sin(a) * 7, G.z + Math.cos(a) * 7, 2, a, .8); const q = t.ok || t.s > 3 ? T[11].brana : m[t.s]; T[11].lan = mk('lan', { id: 'z11_lan', x: q.x, z: q.z, reg: 11 }, 'Dianina laň', { r: 2.6, used: !!t.ok }); } }
      { const t = state(g, 12), c = pois('janus', 12)[0]; if (c) T[12].sochy = okolo(c, 4, 7, 0).map((q, i) => mk('janus', q, 'Socha s dvoma tvárami', { i, r: 2.7, solid: 1.2, tvar: t.ok ? 1 : t.m[i], ciel: T[12].gate, used: !!t.ok })); }
      { const t = state(g, 13), c = pois('baran', 13)[0], G = T[13].gate; if (c && G) { const a = G.ry || 0, k = spot(L, G.x + Math.sin(a) * 6, G.z + Math.cos(a) * 6, .5, a, .8), s = spot(L, c.x, c.z, .5, 0, .8); let C = L.path && L.path(s.x, s.z, k.x, k.z) || []; C = [s, ...C, { x: G.x + Math.sin(a) * 4.5, z: G.z + Math.cos(a) * 4.5 }].map(q => ({ x: q.x, z: q.z })); T[13].dlzka = 0; for (let i = 0; i + 1 < C.length; i++) { C[i].l = hyp(C[i + 1].x - C[i].x, C[i + 1].z - C[i].z); T[13].dlzka += C[i].l; } T[13].cesta = C; const q = naCeste(T[13], t.ok ? 1 : t.d); T[13].baran = mk('baran', { id: 'z13_baran', x: q.x, z: q.z, reg: 13 }, 'Baranidlo', { r: 3.4, rot: q.rot, used: !!t.ok }); T[13].vlny = ZASTAVKY.reduce((v, f, i) => t.d > f + .02 ? v | 1 << i : v, 0); } }
      { const t = state(g, 14); T[14].veci = pois('hodiny', 14).map((q, i) => mk('hodiny', q, 'Presýpacie hodiny', { i, r: 3, solid: 1.5, sype: t.h[i] ? 1 : 0, used: !!t.ok || !!t.h[i] })); }
    }
  }
  function tick(g, P, dt) { if (P.w.act === 1) { tickMajaky(g, P, dt); tickByliny(g, P, dt); tickSova(g, P, dt); tickKapitani(g, P); tickHromy(g, P, dt); } else { tickVentily(g, P, dt); tickLan(g, P, dt); tickBaran(g, P, dt); tickHodiny(g, P, dt); } }

  // stav pre denník, stopovač a mapu
  function stav(g, z) {
    const t = state(g, z), P = g.w && g.w.prek, T = P && P.T[z] || {}, at = (l) => (l || []).filter(Boolean).map(u => ({ x: u.x, z: u.z })), need = { 5: 3, 6: 3, 7: 3, 8: 4, 9: 3, 10: 3, 11: 4, 12: 4, 13: 1, 14: 3 }[z]; if (t.ok) return { done: need, need, text: Tr('Cesta je otvorená'), targets: [] };
    const V = T.veci || [], o = (done, text, l) => ({ done, need, text, targets: at(l) });
    if (z === 5) { const n = t.w.filter(v => v >= 1).length, h = V.find(u => u.hori); return h ? o(n, Tr('Drž sa v kruhu pri majáku: {0} %', Math.floor(t.w[h.i] * 100)), [h]) : o(n, Tr('Zapáľ tri majáky na pobreží ({0}/3)', n), V.filter(u => t.w[u.i] < 1)); }
    if (z === 6) { const n = sucet(t.b); return t.k ? o(n, Tr('Zanes bylinu do kotla pred bránou ({0}/3)', n), [T.kotol]) : o(n, Tr('Nazbieraj nočné byliny pre kotol ({0}/3)', n), V.filter(u => !t.b[u.i])); }
    if (z === 7) return T.krok >= 0 ? o(t.r, Tr('Zopakuj, čo ukázala sova: {0}/{1}', T.krok, T.seq.length), [T.sova]) : o(t.r, Tr('Zapamätaj si, čo ukáže zlatá sova (kolo {0}/3)', Math.min(3, t.r + 1)), [T.sova]);
    if (z === 8) { const n = sucet(t.k); return n >= 3 ? o(3, Tr('Zaplať Charónovi pri prievoze'), [T.gate]) : o(n, Tr('Poraz veliteľov mŕtvych a získaj oboly ({0}/3)', n), V.filter(u => !t.k[u.i])); }
    if (z === 9) { const n = t.c.filter(v => v >= NABOJE).length; return o(n, Tr('Nalákaj blesky k trom bleskozvodom ({0}/3)', n), V.filter(u => t.c[u.i] < NABOJE)); }
    if (z === 10) { const n = V.filter(u => u.zav).length; return T.tlak > 0 ? o(n, Tr('Zatvor ventily, kým stúpa tlak ({0}/3) · {1} s', n, Math.ceil(T.tlak)), V.filter(u => !u.zav)) : o(0, Tr('Zatvor rýchlo po sebe tri parné ventily'), V); }
    if (z === 11) return o(Math.min(3, t.s), t.s > 3 ? Tr('Doprevaď laň k háju') : Tr('Sleduj a chráň Dianinu laň ({0}/4)', t.s), [T.lan]);
    if (z === 12) { const n = sucet(t.m); return o(Math.min(3, n), Tr('Otoč všetky sochy tvárou do budúcnosti ({0}/4). Dotyk otočí aj susednú.', n), (T.sochy || []).filter(u => !t.m[u.i])); }
    if (z === 13) return o(0, T.ide ? Tr('Doprevaď baranidlo k bráne: {0} %', Math.floor(t.d * 100)) : Tr('Spusti baranidlo a doprevaď ho k bráne Kolosea'), [T.baran]);
    const n = sucet(t.h), B = T.beh; return B ? o(n, Tr('Poraz nepriateľov: {0}/{1} · {2} s', Math.min(B.k, ZABITI), ZABITI, Math.ceil(B.t)), [B.u]) : o(n, Tr('Vyhraj svoj čas pri presýpacích hodinách ({0}/3)', n), V.filter(u => !t.h[u.i]));
  }
  return { POUZI, brana, postav, tick, stav };
}
