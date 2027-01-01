// created by Samuel 27.12.2026
// edited by Samuel 31.12.2026
// ===== Čo postavy samy od seba povedia, keď k nim prídeš alebo na ne klikneš (okrem rozhovorov o úlohách) =====
import { Tr, LANG } from './jazyk.js'; import { hyp } from './util.js'; import { PEOPLE } from './ulohy_data.js'; import { markOf } from './ulohy.js';
// Grécko a Rím: prvá hláška má miestny pozdrav, hovoria ich iné hlasy s miestnym prízvukom
const POZDRAV = [null, { smith: 'Chaire! Ukáž čepeľ. Hrdzu cítim na tri kroky.', shop: 'Chaire! Len sa pozri! Pozeranie je zadarmo.', story: 'Chaire! Iskra v tebe svieti jasnejšie než včera.' }, { smith: 'Salve! Ukáž čepeľ. Hrdzu cítim na tri kroky.', shop: 'Salve! Len sa pozri! Pozeranie je zadarmo.', story: 'Salve! Iskra v tebe svieti jasnejšie než včera.' }];
let KDE = 0; // dejstvo, v ktorom hráč je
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
  korinna: ['Filon sedí doma. Tentoraz som zamkla aj okno.', 'Osud je vraj tiež len priadza. Tú by som rada videla.'], lysander: ['Pýthia hovorí v hádankách. Ja aspoň píšem čitateľne.', 'Tú o tebe som si prepísal dvakrát.'],
  melitta: ['Stoj pokojne. Cítia, keď sa bojíš.', 'Tymianový med. Lepší nemajú ani na Olympe.'], nikias: ['Do svätyne sa vchádza s čistými rukami. Alebo aspoň umytými.', 'Stráž si chrbát. Ja strážim dvere.'],
  glaukos: ['Čajky zmĺkli. To nemám rád.', 'Dobrý čln pozná cestu domov aj sám.'], thaleia: ['More vždy niečo vráti. Len nie to, čo chceš.', 'Podrž mi tento koniec. Dobre, už môžeš ísť.'],
  myron: ['Ruky mám čierne, svedomie menej.', 'V noci stromy praskajú. Aj tie, čo už dávno ležia.'], ione: ['Toto nejedz. Ani tamto. Najlepšie nejedz nič.', 'Najsilnejšie byliny rastú tam, kam sa nechodí.'],
  xenia: ['Hlina si pamätá každý prst.', 'Na tejto váze si ty. Nos ešte doladím.'], feidon: ['V každom kameni niekto stojí. Ja mu len otvorím.', 'Nehýb sa! Škoda. To bola dobrá póza.'],
  diokles: ['Moji žiaci sa ma prestali pýtať. To ma desí najviac.', 'Viem, že nič neviem. A platia mi za to.'], nestor: ['Na druhý breh sa každý ponáhľa len raz.', 'Veslo je staršie než ja. A drží lepšie.'],
  filina: ['Na stôl dávam stále dva taniere.', 'Hmla prichádza od rieky. Vždy od rieky.'], kassia: ['Sadni si, kde chceš. Len nie pod tú dieru.', 'Víno, olivy, syr. A strecha, keď ju opravím.'],
  leandros: ['Kedysi som hrom počítal. Teraz počítam ticho.', 'Na vrchol vedie veľa schodov. Dolu len jeden krok.'], filon: ['Mama zamkla okno. Dvere nie!', 'Keď vyrastiem, budem mať vlastného tritóna.'],
  timon: ['Kozy ma majú rady. Dúfam.', 'Harpyje spievajú falošne. Ale nahlas.'], cornelia: ['Stoj rovno. Hľadia na nás predkovia.', 'V tomto dome sa nepanikári pred obedom.'],
  varro: ['Poriadok je polovica pravdy. Druhú práve hľadám.', 'Nedotýkaj sa zvitkov. Dýchaj tamtým smerom.'], gaius: ['Cez rieku za jednu mincu. Späť za dve.', 'Rieka je starší pán. Neponáhľaj ju.'],
  brutia: ['Štít vyššie! Tak. Teraz ťa hneď nezabijú.', 'Otec by ti povedal, že máš slabý postoj.'], plautus: ['Múka, voda, soľ. A žiadny popol, prosím.', 'Kto je hladný, nech zdvihne ruku. Aj ty? Dobre.'],
  aemilia: ['Ukáž jazyk. Prežiješ.', 'Najlepší liek je odísť včas.'], silvanus: ['Našľapuj na mach, nie na konáre.', 'Les ťa videl skôr než ty jeho.'],
  egeria: ['Hladina je dnes nepokojná. Niekto sa díva zdola.', 'Mince do vody nehádž. Vracia ich.'], titus: ['Zámok sa neláme. Zámok sa presviedča.', 'Tieto dvere včera viedli do kuchyne.'],
  lucia: ['Čerstvý chlieb! No, dnešný. Teda, asi dnešný.', 'Kto sa naje, ten sa menej bojí.'], seneca: ['Hovoriť krátko je umenie. Preto mi to trvá dlho.', 'Senát by to odložil na budúci týždeň.'],
  spurius: ['Nohy, nohy, nohy! Meč je len ozdoba.', 'Videl som horších. Aj tí sa volali hrdinovia.'], flavia: ['V aréne neplač. Piesok to aj tak vypije.', 'Potlesk trvá krátko. Jazvy dlhšie.'],
  marcella: ['Stoj, máš roztrhnutý rukáv. A nielen rukáv.', 'Purpur je na víťazov. Na ostatných mám šedú.'], horatius: ['Idú presne. Len nie všetky rovnakým smerom.', 'Prišiel si skoro. Alebo už odchádzaš?'],
  aurelia: ['Nefúkaj. Prosím ťa, nefúkaj.', 'Boli sme šesť. Oheň je stále jeden.'], livius: ['Nesiem olej do lampy. Alebo som ho už priniesol?', 'Zajtra som ťa videl! Mal si nový plášť.'],
};
// kto akým hlasom hovorí, keď nemá nahranú vetu
const DETI = ['nofret', 'ipi', 'filon', 'livius'], ZENY = ['tia', 'sitre', 'henu', 'baket', 'teti', 'yuya', 'korinna', 'melitta', 'thaleia', 'ione', 'xenia', 'filina', 'kassia', 'cornelia', 'brutia', 'aemilia', 'egeria', 'lucia', 'flavia', 'marcella', 'aurelia'], HL = { smith: 'kovac', shop: 'obchodnik', story: 'knazka' };
export const jeZena = (id) => ZENY.includes(id) || id === 'nofret';
export const typHlasu = (kto) => kto === 'smith_r' ? 'zena' : HL[kto.replace(/_[gr]$/, '')] || (DETI.includes(kto) ? 'dieta' : ZENY.includes(kto) ? 'zena' : 'muz');
export const zvukReci = { f: null }; // main.js sem dá prehrávanie
export const zahovor = (kto, k = '') => { if (zvukReci.f) zvukReci.f(k, typHlasu(kto), LANG); };
const linky = (u) => u.role === 'ulohy' ? [PEOPLE[u.q].hi, ...(LUDIA[u.q] || [])] : (HLASKY[u.role] || []).map((t, i) => i === 0 && KDE ? POZDRAV[KDE][u.role] : t);
const DLZKA = (t) => Math.min(7, 2.2 + Tr(t).length * .055);
export function prehovor(u) { const l = linky(u); if (!l.length || u.sayT > 0) return; u._ri = ((u._ri == null ? (u.id * 7) % l.length : u._ri) + 1) % l.length; u.say = l[u._ri]; u.sayT = u.sayM = DLZKA(u.say); u._ticho = 28; const kto = u.role === 'ulohy' ? u.q : u.role + ['', '_g', '_r'][KDE]; zahovor(kto, kto + u._ri); }
// kto je blízko, sám pozdraví; pri úlohe mlčí, tú povie v rozhovore
export function tickReci(g, dt, ticho) {
  KDE = g.w.act;
  for (const u of g.uses) { if (u.kind !== 'npc') continue; if (u.sayT > 0) u.sayT -= dt; if (u._ticho > 0) u._ticho -= dt; if (ticho || u.sayT > 0 || u._ticho > 0 || hyp(u.x - g.p.x, u.z - g.p.z) > 5) continue; if (u.role === 'ulohy' && '!?'.includes(markOf(g, u.q) || '-')) continue; prehovor(u); }
}
