// created by Samuel 27.12.2026
// ===== Čo postavy samy od seba povedia, keď k nim prídeš alebo na ne klikneš (okrem rozhovorov o úlohách) =====
import { Tr, LANG } from './jazyk.js'; import { hyp } from './util.js'; import { PEOPLE } from './ulohy_data.js'; import { markOf } from './ulohy.js';
export const HLASKY = {
  smith: ['Ukáž čepeľ. Hrdzu cítim na tri kroky.', 'Dobrá oceľ sa neponáhľa. Ani ja.', 'Prines esenciu a spravím z toho kus, na ktorý budeš pyšný.', 'Oheň je dnes poslušný. Využi to.'],
  shop: ['Len sa pozri! Pozeranie je zadarmo.', 'Pre teba špeciálna cena. Pre všetkých, ale pre teba najmä.', 'Zlato v mešci nehreje. U mňa áno.', 'Dnes ráno prišiel nový tovar. Skoro celý je naozaj nový.'],
  story: ['Iskra v tebe svieti jasnejšie než včera.', 'Pýtaj sa. Bohovia mlčia, ja nie.', 'Aj najdlhšia noc má svoj úsvit.', 'Vedela som, že prídeš.'],
};
// druhá a tretia hláška ľudí z osád (prvá je ich pozdrav v ulohy_data.js)
export const LUDIA = {
  tia: ['Pozor na schody pri brehu, sú klzké.', 'Dieťa neustrážiš. Môžeš ho len čakať.'], menna: ['Ako sa píše tvoje meno? Radšej mi ho povedz dvakrát.', 'Čo nie je zapísané, to sa nestalo.'],
  sitre: ['Tento vzor ma naučila stará mama.', 'Červená niť je dnes vzácna.'], huy: ['Privoňaj. Nie, z druhej strany.', 'Vôňa prezradí o človeku viac než reči.'],
  paser: ['Zatiaľ je pokoj. Nepáči sa mi to.', 'Bránu zatvárame so súmrakom.'], meri: ['Sieť treba plátať skôr, než sa roztrhne.', 'Dnes som chytil topánku. Aspoň bola veľká.'],
  nechet: ['Zem je dobrá. Len chrbát už nie.', 'Keď žaby stíchnu, choď od vody preč.'], amen: ['Každé meno na stene niekomu chýba.', 'Našľapuj potichu. Niektorí spia veľmi dlho.'],
  nubi: ['Plátno, živica, trpezlivosť. Viac netreba.', 'Nikto sa mi ešte nesťažoval.'], henu: ['Večer mu zapálim lampu. Vždy.', 'Kameň vydrží dlhšie než sľuby.'],
  kamose: ['Naplň si mech, kým môžeš.', 'Púšť nemá cesty. Má len spomienky na ne.'], baket: ['Ochutnaj. Ak ťa nezloží, je slabé.', 'Kto pije so mnou, ten sa vráti.'],
  teti: ['Dve nádoby ráno, dve večer. A tak stále.', 'Voda si pamätá, kto si ju váži.'], nofret: ['Videla som chrobáka väčšieho než pes!', 'Keď budem veľká, vyleziem na pyramídu.'],
  ipuy: ['Tieň je dar. Dnes to už viem.', 'Aj slnko by si malo niekedy oddýchnuť.'], hori: ['Rátam zrno. Vyšlo mi zakaždým iné číslo.', 'Myši jedia lepšie než ja.'],
  ramose: ['Drž sa svetla a meč maj voľne v pošve.', 'Boj neprežije ten silnejší. Prežije ho ten pozornejší.'], yuya: ['Prilož poleno, ak ideš okolo.', 'Plameň sa nakláňa. Niečo ide.'],
  ipi: ['Mama hovorí, že mám domáce väzenie. Asi navždy.', 'Vieš plávať? Ja veľmi dobre!'], neb: ['Stopy sa stáčajú na východ. Nechoď za nimi.', 'Oči mi už privykli na tmu.'],
};
// kto akým hlasom hovorí, keď nemá nahranú vetu
const DETI = ['nofret', 'ipi'], ZENY = ['tia', 'sitre', 'henu', 'baket', 'teti', 'yuya'], HL = { smith: 'kovac', shop: 'obchodnik', story: 'knazka' };
export const typHlasu = (kto) => HL[kto] || (DETI.includes(kto) ? 'dieta' : ZENY.includes(kto) ? 'zena' : 'muz');
export const zvukReci = { f: null }; // main.js sem dá prehrávanie
export const zahovor = (kto, k = '') => { if (zvukReci.f) zvukReci.f(k, typHlasu(kto), LANG); };
const linky = (u) => u.role === 'ulohy' ? [PEOPLE[u.q].hi, ...(LUDIA[u.q] || [])] : HLASKY[u.role] || [];
const DLZKA = (t) => Math.min(7, 2.2 + Tr(t).length * .055);
export function prehovor(u) { const l = linky(u); if (!l.length || u.sayT > 0) return; u._ri = ((u._ri == null ? (u.id * 7) % l.length : u._ri) + 1) % l.length; u.say = l[u._ri]; u.sayT = u.sayM = DLZKA(u.say); u._ticho = 28; const kto = u.role === 'ulohy' ? u.q : u.role; zahovor(kto, kto + u._ri); }
// kto je blízko, sám pozdraví; pri úlohe mlčí, tú povie v rozhovore
export function tickReci(g, dt, ticho) {
  for (const u of g.uses) { if (u.kind !== 'npc') continue; if (u.sayT > 0) u.sayT -= dt; if (u._ticho > 0) u._ticho -= dt; if (ticho || u.sayT > 0 || u._ticho > 0 || hyp(u.x - g.p.x, u.z - g.p.z) > 5) continue; if (u.role === 'ulohy' && '!?'.includes(markOf(g, u.q) || '-')) continue; prehovor(u); }
}
