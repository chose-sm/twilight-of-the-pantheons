// created by Samuel 26.12.2026
// edited by Samuel 31.12.2026
// ===== Obyvatelia osád: chodia po uliciach, postávajú, pracujú, pozdravia hrdinu a ustúpia mu. Len kresba, hru nemenia. =====
import { CELL } from './level.js';
import { Tr } from './jazyk.js';
import { PEOPLE } from './ulohy_data.js'; import { jeZena } from './reci.js';
import { ACTS } from './data.js';
import { rng, hyp, clamp, angDiff, TAU } from './util.js';

const POCET = { city: 26, town: 7, village: 4 };
// čo vravia okoloidúci, podľa kraja
const RECI = [
  ['Nech ti Níl požehná!', 'Tohto roku voda stúpa priveľmi.', 'Čerstvé datle, priamo z palmy!', 'Sobek sa hnevá. Cítiš to?', 'Nefret sa za teba modlí.', 'Loď z juhu dnes neprišla.', 'Chlieb a pivo, viac netreba.', 'Deti sa boja chodiť k brehu.', 'Chrám z prístavu je nádherný pohľad.', 'Opatrne na krokodíly.', 'Mačka mi zasa zjedla rybu.', 'Šťastnú cestu!'],
  ['Hrobky treba dokončiť, nech sa deje čokoľvek.', 'V noci počuť kroky spod zeme.', 'Toto veko tesám už tri mesiace.', 'Strážca hrobiek zmizol aj s kľúčom.', 'Nesiahaj na to, farba ešte schne.', 'Anubis váži srdcia. Aj naše.', 'Dobré dláto je nad zlato.', 'Faraón chce mať hrob hotový včera.', 'Mŕtvi majú lepšie domy ako my.', 'Neotvárať, čo sme raz zapečatili.', 'Prach mám aj v chlebe.', 'Choď so svetlom.'],
  ['Voda je dnes drahšia ako zlato.', 'Ťavy sú nepokojné.', 'K chrámu levice nechoďte po zotmení.', 'Piesok zavial celú cestu.', 'Máme korenie z ďalekého juhu.', 'Pod skalou je jediný tieň na míle.', 'Sachmet má stále hlad.', 'Zajtra pokračujeme, ak prežijeme.', 'Pozri, aká látka! Lacno.', 'Môj brat šiel k pilierom a nevrátil sa.', 'Pi pomaly, mech je takmer prázdny.', 'Nech ťa púšť ušetrí.'],
  ['Ťahaj! Kameň sa sám nepohne.', 'Slnko nezapadlo už celé týždne.', 'Pyramída rastie, aj keď nechceme.', 'Sýpky sú ešte plné. Zatiaľ.', 'Zrkadlá kedysi viedli svetlo do brány.', 'Ra sa na nás pozerá a nevidí nás.', 'Pozor na rampu, klzká je.', 'Chrbát ma bolí od rána do rána.', 'Kto nepracuje, nedostane pivo.', 'Ten obelisk sme zlomili. Nevravieť nikomu.', 'Tieň by som vymenil za mesačnú mzdu.', 'Nech ti svieti mierne.'],
  ['Prikladaj, oheň nesmie zhasnúť.', 'Za kruhom ohňa nič dobré nie je.', 'Duše sa vracajú, keď fúka od východu.', 'Ty tam naozaj ideš?', 'Spím s nožom v ruke.', 'Kedysi nás bolo tridsať.', 'Červený piesok sa lepí na všetko.', 'Sutech počuje aj šepot.', 'Ohne treba zapáliť v správnom poradí.', 'Nepozeraj sa dlho do tmy.', 'Sadni si, kým môžeš.', 'Hlavne sa vráť.'],
  ['More sa v noci nadýchlo až po schody.', 'Čerstvé olivy! Zeusom prisahám, že čerstvé!', 'Pýthia sa dnes usmiala. Bojím sa.', 'Majáky nehoria už týždeň.', 'Môj čln je na streche suseda.', 'Poseidón chodí po uliciach. Kľaňaj sa hlboko.', 'Reťaz v prístave drží aj proti bohu.', 'Ryba? Dnes len tie, čo utekali po súši.'],
  ['Neodpovedaj, keď ťa les zavolá menom.', 'Na križovatke nechaj chlieb. A nepozeraj sa.', 'Psy v noci štekajú na nikoho.', 'Uhlie je teplé, noc studená. Sadni si.', 'Vždy je tretia cesta. Tou nechoď.', 'Videl som tri mesiace. Bol som triezvy.'],
  ['Sochy sa v noci pohli. Zasa o krok.', 'Kedysi sme tu hrali divadlo, nie vojnu.', 'Aténa vie všetko. Aj čo máš na večeru.', 'Mramor chladí nohy aj hlavu.', 'Kto zaplatí za tie rozbité stĺpy?', 'Sova na streche ráta do štyroch.', 'Olivový olej lieči všetko okrem hoplitov.'],
  ['Tu sa nehovorí zbohom. Vezmú to doslova.', 'Voda siaha mŕtvym po členky. A nám?', 'Mincu si nechaj. Raz sa zíde.', 'Počul som babku. Je mŕtva dvadsať rokov.', 'Kerberos má tri hlavy a všetky majú hlad.', 'Neobzeraj sa. To nie je povera.'],
  ['Hrmí bez oblakov. Už tretí deň.', 'Drž sa ďalej od stĺpov z bronzu.', 'Zeus kedysi hádzal blesky presnejšie.', 'Vzduch je riedky, ceny husté.', 'Hore je trón. A pri ňom starý smutný boh.', 'Orly odleteli na juh. V lete.'],
  ['Popol v polievke, popol v posteli.', 'Cisár mlčí. Asi hľadá, komu dať vinu.', 'Všetky cesty vedú do Ríma. Aj tie zlé.', 'Ryby z Tiberu? Radšej nie.', 'Z Pompejí prišlo dvesto ľudí. A jedna sliepka.', 'Kováč v hore búši aj v noci.', 'Sibyla spálila ďalšiu knihu.', 'Ave! Pozor na nohy, mramor kĺže.'],
  ['Šepkaj. Háj počúva.', 'V jazere sú dva mesiace. Neverím ani jednému.', 'Laň som videl raz. Potom som mesiac nehovoril.', 'Strieborný šíp v dverách. To je varovanie.', 'Lovci sem chodia. Domov nie.'],
  ['Vošiel som dverami a vyšiel včera.', 'Nájom stúpol. Dom medzitým spadol.', 'Ianus sa usmieva. Otázka je, ktorou tvárou.', 'Chlieb! Čerstvý, zajtrajší!', 'Kto stratil kľúč? Našiel som ich tridsať.', 'Senát zasadá. Teda sedí. Teda spí.', 'Nechoď tou bránou, je pokazená.'],
  ['Tribúny sú plné, ale nikto nedýcha.', 'Stavil som na teba. Nesklam ma.', 'Palec dole od rána. Bolí ma len pohľad naň.', 'Levy sú dnes smutné. Nemajú chuť.', 'Baranidlo je hotové. Chýba len odvaha.', 'Mars má rád víťazov. Porazených ešte viac.'],
  ['Bolo to včera, alebo to ešte len bude?', 'Moje deti sú staršie ako ja.', 'Zvony bijú trinástu.', 'Neponúkaj mu ani minútu.', 'Listy padajú nahor. Zvykneš si.', 'Ešte sme tu. To je najlepšia správa dňa.'],
];
// Obyvatelia majú skutočné telá z real.js (muž a žena), no vlastný odev z geometrie (doplnky.js) a civilný postoj.
// Telá hrdinov sa nepoužívajú holé: nik nenosí zbraň okrem stráže a nik nevyzerá ako hrdina z výberu.
const PLET = [0x9c8a72, 0x7c6a58, 0x625244, 0xb4a088];
const PLETZ = [0xf0e4d8, 0xc8b4a0, 0xffffff, 0xac9886];
const CIERNE = 0x120d0a, HNEDE = 0x2c1a0e, SEDE = 0x8c8880, PLATNO = 0xe8e0cc;
const telo = (n, plet, odev, o = {}) => ({ b: 'hum', civ: 1, skin: 0x8a5a38, cloth: odev.sukna || odev.saty || PLATNO, metal: 0xb09050, head: 'none', im: { n, tc: odev.saty || odev.sukna || PLATNO, tm: (n === 'muz' ? PLET : PLETZ)[plet], odev, ...o } });
const MUZ = (plet, odev, o) => telo('muz', plet, odev, o), ZENA = (plet, odev, o) => telo('bohyna', plet, odev, o);
const M1 = MUZ(0, { hlava: 'vlasy', hc: CIERNE, sukna: PLATNO, pas: 0x8a3020 });
const M2 = MUZ(1, { hlava: 'holy', hc: 0x241810, sukna: 0xb86a30, brada: CIERNE }, { w: 1.12 });
const M3 = MUZ(2, { hlava: 'satka', hc: PLATNO, pasik: 0x2a5a80, sukna: 0x3f6a48, pas: 0xd0b060 }, { w: .9, s: 1.16 });
const M4 = MUZ(3, { hlava: 'vlasy', hc: HNEDE, sukna: 0x40607a, brada: HNEDE, pas: 0xb8922e }, { w: 1.02, s: 1.06 });
const M5 = MUZ(0, { hlava: 'satka', hc: 0xc8a050, sukna: PLATNO, lem: 0x2a5a80, dlzka: -.36 }, { w: 1.16, s: 1.08 });
const M6 = MUZ(1, { hlava: 'vlasy', hc: SEDE, brada: SEDE, saty: 0xc8b48a, pas: 0x6a4a30, dlzka: -.48 }, { s: 1.09 });
const Z1 = ZENA(0, { hlava: 'parochna', hc: CIERNE, saty: PLATNO, lem: 0x2a6a8a, golier: 0xd8a830, celenka: 0xd8a830 });
const Z2 = ZENA(1, { hlava: 'parochna', hc: CIERNE, saty: 0xa04030, pas: 0xe0c060 }, { w: .94 });
const Z3 = ZENA(3, { hlava: 'satka', hc: 0xc87830, pasik: 0x3a2a60, saty: 0x2f6f8a }, { s: 1.07 });
const Z4 = ZENA(2, { hlava: 'vlasy', hc: HNEDE, saty: 0x7a8a40, lem: 0xe8e0cc, golier: 0x3a8a7a }, { w: 1.08 });
const Z5 = ZENA(0, { hlava: 'satka', hc: PLATNO, saty: 0x6a4a78, pas: PLATNO }, { w: 1.14, s: 1.05 });
// priateľský kňaz: vyholená hlava, biele rúcho a zlatý golier
const KNAZ = MUZ(3, { hlava: 'holy', hc: 0x6a4a34, saty: 0xf4f0e4, golier: 0xe0b040, pas: 0xd8a830, dlzka: -.58 }, { s: 1.11 });
// každý kraj má inú zmes
const SKUPINA = [[M1, Z1, M4, Z3, M2, Z2, M3, Z4, M5, KNAZ, Z5, M6], [M5, Z1, M1, M6, Z2, M3], [M4, Z4, M6, Z5, M2, M3], [M1, M2, M3, Z3, M4, KNAZ, Z2], [M6, Z5, M2, Z4, M5]];
// Gréci: ľanové chitóny s farebným lemom, brady a stuhy vo vlasoch
const PLETG = [0xc8ac90, 0xb09478, 0xdcc4a8], BIELA = 0xe8e4d8;
const muzG = (p, odev, o) => { const m = MUZ(0, odev, o); m.im.tm = PLETG[p]; return m; }, zenaG = (p, odev, o) => { const m = ZENA(0, odev, o); m.im.tm = [0xffffff, 0xf0e4d8, 0xe0d0c0][p]; return m; };
const G1 = muzG(0, { hlava: 'vlasy', hc: HNEDE, brada: HNEDE, saty: BIELA, lem: 0x2f5f9a, pas: 0x2f5f9a, dlzka: -.3 }, { s: 1.08 }), G2 = muzG(1, { hlava: 'vlasy', hc: SEDE, brada: SEDE, saty: 0xd8d0bc, lem: 0x8a3a2a, dlzka: -.58 }, { s: 1.1 }), G3 = muzG(2, { hlava: 'vlasy', hc: 0x5a3a1c, sukna: 0x5a7a9a, pas: 0xc8a050 }, { w: 1.04 }), G4 = muzG(0, { hlava: 'satka', hc: 0xb89a60, pasik: 0x6a4a28, sukna: 0xa88a5a, pas: 0x5a3a20, brada: CIERNE }, { w: 1.14 }), G5 = muzG(1, { hlava: 'vlasy', hc: CIERNE, saty: 0x9a4a3a, lem: 0xe0c080, pas: 0xd8b050, dlzka: -.34 });
const H1 = zenaG(0, { hlava: 'vlasy', hc: HNEDE, saty: BIELA, lem: 0x3a6aa8, golier: 0xd8b050, pas: 0xd8b050 }), H2 = zenaG(1, { hlava: 'vlasy', hc: 0x6a4020, saty: 0x6a94b8, pas: BIELA }, { w: 1.04 }), H3 = zenaG(0, { hlava: 'satka', hc: BIELA, pasik: 0xa84a3a, saty: 0xc87a5a, lem: BIELA }), H4 = zenaG(2, { hlava: 'vlasy', hc: CIERNE, saty: 0x7a9a6a, lem: 0xe0d8a0, pas: 0x5a6a3a }, { s: 1.06 });
// Rimania: tuniky s pruhom, tógy, stoly
const R1 = muzG(0, { hlava: 'vlasy', hc: CIERNE, saty: 0xf0ece0, lem: 0x9a1f30, golier: 0x9a1f30, dlzka: -.58 }, { s: 1.1, w: 1.06 }), R2 = muzG(1, { hlava: 'vlasy', hc: HNEDE, saty: 0xa03a28, pas: 0x4a2c18, dlzka: -.3 }), R3 = muzG(2, { hlava: 'holy', hc: 0x5a4030, saty: 0xc8b48c, pas: 0x6a4a2a, dlzka: -.32 }, { w: 1.18 }), R4 = muzG(0, { hlava: 'vlasy', hc: SEDE, saty: 0xf0ece0, lem: 0xc8a040, dlzka: -.6 }), R5 = muzG(1, { hlava: 'vlasy', hc: 0x3a2414, sukna: 0x6a5a48, pas: 0x3a2414, brada: 0x3a2414 }, { w: 1.12 });
const S1 = zenaG(0, { hlava: 'vlasy', hc: 0x4a2814, saty: 0x9a2f4a, lem: 0xe0c070, golier: 0xe0c070, pas: 0xe0c070 }), S2 = zenaG(1, { hlava: 'satka', hc: 0xe8dcc8, pasik: 0x9a2f4a, saty: 0xe8dcc8, lem: 0x9a2f4a }), S3 = zenaG(2, { hlava: 'vlasy', hc: CIERNE, saty: 0xc8903a, pas: 0x7a3a20 }, { w: 1.06 }), S4 = zenaG(0, { hlava: 'vlasy', hc: 0x7a4a24, saty: 0x5a6a8a, lem: 0xd8d8d0 }, { s: 1.05 });
SKUPINA.push([G1, H1, G3, H2, G2, H3, G5, H4, G4], [G4, H4, G5, H3, G3], [G2, H1, G1, H2, G5, H3, G3], [G2, H4, G4, H3], [G1, H2, G4, H1, G2, H4], [R1, S1, R2, S2, R3, S3, R4, S4, R5], [R5, S4, R3, S2], [R4, S3, R1, S1, R2, S4, R3, S2], [R2, S3, R5, S1, R3, S4, R1], [R4, S2, R3, S4, R2]);
// stáli obyvatelia (predavači, rozprávači, zadávatelia úloh)
const DETI = { ipi: .82, nofret: .9, filon: .82, livius: .92 }, KROJ = [[[Z1, Z2, Z3, Z4, Z5], [M1, M4, M2, M6, M3, M5]], [[H1, H2, H3, H4], [G1, G2, G3, G5, G4]], [[S1, S2, S3, S4], [R1, R2, R3, R4, R5]]];
Object.keys(PEOPLE).forEach((id, i) => {
  const m = PEOPLE[id].model; if (!m || m.b !== 'hum') return; const kraj = PEOPLE[id].z / 5 | 0, zena = jeZena(id), straz = m.wpn === 'spear', knaz = id === 'ipuy';
  const vzor = knaz ? KNAZ : KROJ[kraj][zena ? 0 : 1][i % KROJ[kraj][zena ? 0 : 1].length];
  const odev = { ...vzor.im.odev }; if (!knaz) { if (odev.saty != null) odev.saty = m.cloth; else odev.sukna = m.cloth; }
  if (kraj && !zena) { if (m.head === 'bald') { odev.hlava = 'holy'; delete odev.brada; } else if (m.head === 'beard') { odev.hlava = 'vlasy'; odev.hc = odev.brada = m.hair ?? HNEDE; } } if (kraj && zena && m.head === 'hood') { odev.hlava = 'satka'; odev.hc = m.cloth; }
  if (straz) Object.assign(odev, { hlava: 'satka', hc: 0xd8c890, pasik: 0x8a2a1a, pas: 0x3a2a1a });
  m.im = { ...vzor.im, tc: m.cloth, odev, ...(DETI[id] ? { s: DETI[id] } : {}), ...(m.bulk > 1.1 ? { w: 1.14 } : {}) };
  if (!straz) { delete m.wpn; m.civ = 1; }
});
// predavač tábora a rozprávačka
for (const [, rola, m] of ACTS[0].npcs) {
  if (rola === 'shop') { m.im = { n: 'muz', tm: PLET[0], w: 1.14, odev: { hlava: 'satka', hc: 0x2f7a7a, pasik: 0xd8a83a, sukna: 0x2f7a7a, pas: 0xd8a83a, brada: CIERNE, dlzka: -.4 } }; m.civ = 1; }
  // kováč tábora: statný Egypťan v koženej zástere
  if (rola === 'smith') { m.im = { n: 'muz', tc: 0x5a3820, tm: PLET[1], w: 1.26, s: 1.14, odev: { hlava: 'holy', hc: 0x241810, brada: CIERNE, sukna: 0x6a4228, pas: 0x3a2414, dlzka: -.45 } }; delete m.wpn; m.civ = 1; }
  if (rola === 'story') { m.im = { ...Z1.im, s: 1.13 }; m.civ = 1; }
}

// stáli ľudia hlavných miest Grécka a Ríma: veštkyňa, prorokyňa, obchodníci a kováči
for (const [a, rola, vzor, o, zmena] of [[1, 'story', H1, { s: 1.13 }, { hlava: 'satka', hc: 0xe8e0d0, pasik: 0xc0a040, saty: 0xe8e0d0, golier: 0xd8b050 }], [1, 'shop', G4, { w: 1.16 }, { sukna: 0x7a4a2a }], [1, 'smith', G2, { w: 1.24, s: 1.13 }, { saty: null, sukna: 0x3a5a7a, dlzka: -.45 }], [2, 'story', S1, { s: 1.13 }, { hlava: 'satka', hc: 0x6a1f3a, pasik: 0xd8b050, saty: 0x6a1f3a }], [2, 'shop', R1, { w: 1.24 }, { hlava: 'holy', hc: 0x6a5040 }], [2, 'smith', S3, { w: 1.12, s: 1.1 }, { hc: 0x5a2a1a, saty: 0x7a2a20, pas: 0x3a2414 }]]) { const n = ACTS[a].npcs.find(q => q[1] === rola), m = n && n[2]; if (!m) continue; m.im = { ...vzor.im, ...o, odev: { ...vzor.im.odev, ...zmena } }; delete m.wpn; m.civ = 1; }

// po jednej postave z každého druhu tela: render.js ich pripraví už pri načítaní, inak by sa shader prekladal až pri stretnutí
export function vzoryLudi() {
  const M = new Map(), add = (m) => { if (m && m.im) M.set(m.im.n + (m.robe ? 'r' : ''), m); };
  for (const l of SKUPINA) l.forEach(add); for (const k in PEOPLE) add(PEOPLE[k].model); for (const a of ACTS) for (const [, , m] of a.npcs) add(m);
  return [...M.values()];
}

const sady = new WeakMap(); // view -> stav
let KECY = 0; // kedy naposledy niekto prehovoril

function cesta(L, s, a, b) { // hľadanie do šírky len v okne osady
  const r = (s.cells || 20) + 2, n = 2 * r + 1, ci = Math.floor(s.x / CELL) - r, cj = Math.floor(s.z2 / CELL) - r, W = L.w;
  const li = (x, z) => { const i = Math.floor(x / CELL) - ci, j = Math.floor(z / CELL) - cj; return i < 0 || j < 0 || i >= n || j >= n ? -1 : j * n + i; };
  const A = li(a.x, a.z), B = li(b.x, b.z); if (A < 0 || B < 0) return null;
  const from = s._from && s._from.length === n * n ? s._from : (s._from = new Int16Array(n * n)), q = s._q && s._q.length === n * n ? s._q : (s._q = new Int16Array(n * n)); from.fill(-1); from[B] = B;
  const ok = (k) => { const q = (cj + (k / n | 0)) * W + ci + k % n; return L.flag[q] === 1 && !(L.bc && L.bc[q] === 2); }; let h = 0, t = 0; q[t++] = B;
  while (h < t) { const c = q[h++]; if (c === A) break; const i = c % n; for (const o of [i < n - 1 ? 1 : 0, i > 0 ? -1 : 0, n, -n]) { const d = c + o; if (o && d >= 0 && d < n * n && from[d] < 0 && ok(d)) { from[d] = c; q[t++] = d; } } }
  if (from[A] < 0) return null;
  const pts = []; for (let c = A; c !== B; ) { c = from[c]; pts.push({ x: (ci + c % n + .5) * CELL, z: (cj + (c / n | 0) + .5) * CELL }); }
  // skratky: preskoč body, na ktoré sa dá ísť priamo
  const out = []; let p = a, k = 0; while (k < pts.length) { let j = Math.min(pts.length - 1, k + 8); while (j > k && !L.line(p.x, p.z, pts[j].x, pts[j].z, .55)) j--; p = pts[j]; out.push(p); k = j + 1; }
  return out;
}

function zaloz(L, s) {
  const R = rng(((s.x * 7 + s.z2 * 13) | 0) >>> 0), list = [], walk = s.volne = (s.walk || []).filter(q => L.free(q.x, q.z, .4, L.hAt(q.x, q.z))); if (!walk.length) return list;
  const skup = SKUPINA[s.z] || SKUPINA[0], n = POCET[s.kind] || 3;
  for (let i = 0; i < n; i++) {
    let p = null; for (let t = 0; t < 30; t++) { const q = walk[R.int(0, walk.length - 1)]; if (list.every(o => hyp(o.x - q.x, o.z - q.z) > 3)) { p = q; break; } } if (!p) continue;
    const child = i % 9 === 4, praca = i % 6 === 2;
    list.push({ x: p.x, z: p.z, y: L.hAt(p.x, p.z), rot: R() * TAU, sc: child ? .7 : R.range(.97, 1.06), id: i + 1, spec: skup[i % skup.length], praca, spd: child ? 2.4 : R.range(1.15, 1.7), path: null, wait: R.range(0, 6), anim: { s: 'idle', t: R() * 5, T: 1 }, R: rng(i * 991 + 7), say: null, sayT: 0, cool: R.range(0, 8), v: null });
  }
  // na laviciach sedia ľudia, na niektorých dvaja
  let k = 0; for (const h of s.houses || []) if (h.t === 'lavica') { const a = h.f * Math.PI / 2; for (const q of k % 3 === 1 ? [-.45, .45] : [k % 2 ? .3 : -.3]) { const x = h.x + Math.cos(a) * q + Math.sin(a) * .04, z = h.z - Math.sin(a) * q + Math.cos(a) * .04; list.push({ sedi: 1, x, z, y: L.hAt(x, z), rot: a, rot0: a, sc: R.range(.97, 1.04), id: 60 + k * 2 + (q > 0 ? 1 : 0), spec: skup[(k * 5 + (q > 0 ? 2 : 0)) % skup.length], spd: 0, path: null, wait: 0, anim: { s: 'idle', t: R() * 5, T: 1 }, R: rng(k * 77 + 5), say: null, sayT: 0, cool: R.range(0, 8), v: null }); } k++; }
  return list;
}

function krok(L, s, o, g, dt, time, blizki) {
  const p = g.p, dx = o.x - p.x, dz = o.z - p.z, D = hyp(dx, dz); let tx = 0, tz = 0, want = null;
  o.cool -= dt; if (o.sayT > 0) o.sayT -= dt;
  if (D < 4.5 && o.cool <= 0 && time - KECY > 4.5 && o.R() < dt * .9) { const l = RECI[s.z] || RECI[0]; o.say = l[Math.floor(o.R() * l.length)]; o.sayT = 3.2; o.cool = 22; o.wait = Math.max(o.wait, 3.4); KECY = time; }
  if (o.sedi) { o.anim.t += dt; return; }
  if (D < 1.25) { const k = (1.25 - D) / Math.max(D, .1) * Math.min(1, dt * 6); tx = dx * k; tz = dz * k; if (D < .05) tx = 1.2 * dt; }
  if (o.path && o.wait <= 0) {
    const q = o.path[0], ex = q.x - o.x, ez = q.z - o.z, l = hyp(ex, ez);
    if (l < .25) { o.path.shift(); if (!o.path.length) { o.path = null; o.wait = 2 + o.R() * (o.praca ? 14 : 7); } }
    else { const v = Math.min(l, o.spd * dt); tx += ex / l * v; tz += ez / l * v; want = Math.atan2(ex, ez); }
  } else if (o.wait > 0) o.wait -= dt;
  else { const walk = s.volne; let q = null; for (let t = 0; t < 6; t++) { const c = walk[Math.floor(o.R() * walk.length)], l = hyp(c.x - o.x, c.z - o.z); if (l > 4 && l < 30) { q = c; break; } } o.path = q ? cesta(L, s, o, q) : null; if (!o.path || !o.path.length) { o.path = null; o.wait = 1; } }
  // nestoja v sebe
  for (const q of blizki) if (q !== o) { const ex = o.x - q.x, ez = o.z - q.z, l = hyp(ex, ez); if (l < .85 && l > .01) { const k = (.85 - l) / l * Math.min(1, dt * 4); tx += ex * k; tz += ez * k; } }
  if (tx || tz) { const y = L.hAt(o.x, o.z, o.y); if (L.free(o.x + tx, o.z + tz, .35, y)) { o.x += tx; o.z += tz; } else if (L.free(o.x + tx, o.z, .35, y)) o.x += tx; else if (L.free(o.x, o.z + tz, .35, y)) o.z += tz; else if (o.path) { o.path = null; o.wait = .6; } }
  o.y = L.hAt(o.x, o.z);
  if (want == null && (o.sayT > 0 || D < 3.2 && !o.praca)) want = Math.atan2(-dx, -dz);
  if (want != null) o.rot += clamp(angDiff(o.rot, want), -dt * 7, dt * 7);
  // práca: občas sa zohnú k dielu
  const robi = o.praca && !o.path && o.sayT <= 0 && D > 3;
  if (robi) { o.anim.t += dt; if (o.anim.s !== 'atk' || o.anim.t > o.anim.T) o.anim = { s: o.anim.s === 'atk' ? 'idle' : 'atk', t: 0, T: o.anim.s === 'atk' ? 1.1 : .9 }; }
  else { if (o.anim.s !== 'idle') o.anim = { s: 'idle', t: 0, T: 1 }; o.anim.t += dt; }
}

// sed: panva na lavici, stehná vodorovne, ruky na kolenách, hlava sa občas obzrie
function sed(r, o, time) {
  const P = r.parts, y = .5, w = Math.sin(time * .5 + o.id) * .5; if (!P.legL || !P.armL) return; P.body.position.set(0, y, -.04); P.body.rotation.set(.06 + Math.sin(time * 1.4 + o.id) * .012, 0, 0); P.head.rotation.set(-.02, w * Math.abs(w) * 1.6, 0); if (P.torso) P.torso.rotation.set(0, 0, 0);
  for (const [S, q] of [['L', 1], ['R', -1]]) { P['leg' + S].position.y = y; P['leg' + S].rotation.set(-1.42, q * -.1, 0); P['shin' + S].rotation.set(1.42, 0, 0); P['arm' + S].rotation.set(-.62, 0, q * .1); P['fore' + S].rotation.set(-.72, 0, q * -.18); } r.flush();
}

function zrus(view, o) { if (o.v) { view.sc.remove(o.v.rig.root); o.v.rig.free(); o.v.mat.dispose(); o.v = null; } }

// volá sa každú snímku z render.js (po kamere); mimo ostrova len uprace
export function tickLudia(view, g, dt) {
  let st = sady.get(view); const L = g.L;
  if (!st || st.L !== L) { if (st) for (const l of st.m.values()) for (const o of l) zrus(view, o); st = { L, m: new Map() }; sady.set(view, st); view.ludia = st; }
  if (!L.open || !L.sites) return;
  const p = g.p, time = view.time, animate = view.constructor.animate; let novy = 1;
  for (const s of L.sites) {
    const d = hyp(s.x - p.x, s.z2 - p.z), reach = (s.cells || 20) * CELL;
    let list = st.m.get(s.id);
    if (d > reach + 55) { if (list) { for (const o of list) zrus(view, o); st.m.delete(s.id); } continue; }
    if (d > reach + 40) continue;
    if (!list) st.m.set(s.id, list = zaloz(L, s));
    const blizki = list.filter(o => Math.abs(o.x - p.x) < 34 && Math.abs(o.z - p.z) < 34);
    for (const o of list) {
      const D = hyp(o.x - p.x, o.z - p.z);
      if (D < 45) krok(L, s, o, g, Math.min(dt, .05), time, blizki);
      // postavy sa stavajú po jednej za snímku
      if (D < 30 && !o.v && novy > 0) { novy--; o.v = view.newRig(o.spec, o.sc, 0xffe0b0, .18); o.v.rig.root.position.set(o.x, o.y, o.z); }
      if (o.v) {
        const vis = D < 28, r = o.v.rig; r.root.visible = vis;
        if (vis) { r.root.position.set(o.x, o.y, o.z); r.root.rotation.y = o.rot; if (r.mesh) r.mesh.castShadow = D < 14; animate(r, o.anim, time, dt, o); if (o.sedi) sed(r, o, time); r.root.updateMatrixWorld(true); }
      }
    }
  }
}

// bubliny s pozdravom; kreslí sa do prekryvného plátna po ostatných popisoch
export function bublinyLudi(view, g) {
  const st = g.L.open && sady.get(view), x = view.ox, L = []; if (view.bezReci) return; if (st) for (const list of st.m.values()) for (const o of list) if (o.say && o.sayT > 0 && o.v && o.v.rig.root.visible) L.push(o);
  for (const u of g.uses) if (u.kind === 'npc' && u.say && u.sayT > 0) L.push({ x: u.x, y: g.L.hAt(u.x, u.z), z: u.z, sc: 1.36, say: u.say, sayT: u.sayT, max: u.sayM });
  for (const o of L) {
    const [a, b, c] = view.proj(o.x, o.y + 2.35 * o.sc, o.z); if (c > 1) continue;
    x.save(); x.font = '14px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
    const words = Tr(o.say).split(' '), lines = ['']; for (const w of words) { const t = lines[lines.length - 1] ? lines[lines.length - 1] + ' ' + w : w; if (x.measureText(t).width > 210 && lines[lines.length - 1]) lines.push(w); else lines[lines.length - 1] = t; }
    const w = Math.max(...lines.map(l => x.measureText(l).width)) + 20, h = lines.length * 18 + 10, y = b - h - 8;
    x.globalAlpha = Math.min(1, o.sayT * 2.5, ((o.max || 3.2) - o.sayT) * 6); x.fillStyle = 'rgba(30,20,12,.86)'; x.strokeStyle = 'rgba(214,170,90,.9)'; x.lineWidth = 1.5;
    x.beginPath(); x.roundRect(a - w / 2, y, w, h, 8); x.fill(); x.stroke();
    x.beginPath(); x.moveTo(a - 6, y + h); x.lineTo(a, y + h + 7); x.lineTo(a + 6, y + h); x.closePath(); x.fill();
    x.fillStyle = '#f6e6c4'; lines.forEach((l, i) => x.fillText(l, a, y + 14 + i * 18)); x.restore();
  }
}
