// created by Samuel 26.12.2026
// edited by Samuel 31.12.2026
// ===== Vedľajšie úlohy a ľudia Egypta (Grécko a Rím: ulohy_data2.js). Nová úloha = nový záznam v QUESTS. =====
// Miesta: at: [oblasť, poradie voľného miesta (questspot)]. Kroky: talk, find, hunt, camp, defend, stele, gather, drop, race, choice.
import { ZONES } from './data.js'; import { ludia2, ulohy2 } from './ulohy_data2.js';

// model postavy (rovnaký formát ako ľudia v mestách)
const M = (head, cloth, skin = 0x9a6a44, o = {}) => ({ b: 'hum', head, skin, cloth, metal: 0xd8a83a, robe: 1, ...o });

// ľudia: [meno, oblasť, druh osady, poradie miesta pre ľudí, model, pozdrav keď nič nechce]
const P = (name, z, site, slot, model, hi) => ({ name, z, site, slot, model, hi });
export const PEOPLE = {
  tia: P('Tia, matka', 0, 'city', 0, M('pharaohf', 0x3a7a9a, 0xb07a50), 'Nech ťa Níl obíde suchou nohou.'),
  menna: P('Menna, pisár', 0, 'city', 1, M('bald', 0xe8e0c8), 'Píšem si všetko. Inak by som do večera zabudol, čo bolo ráno.'),
  sitre: P('Sitre, tkáčka', 0, 'city', 2, M('pharaohf', 0x9a3a5a, 0xa06a48), 'Plátno nepočká, ani keď sa bohovia bláznia.'),
  huy: P('Huy, voňavkár', 0, 'city', 3, M('turban', 0x6a3a8a, 0x8a5a38, { bulk: 1.25 }), 'Myrha, ľalia, santal. Dnes so zľavou pre hrdinov.'),
  paser: P('Paser, strážnik', 0, 'city', 4, M('turban', 0x8a2a1a, 0x7a4a30, { robe: 0, skirt: 1, wpn: 'spear', bulk: 1.2 }), 'Drž sa na hrádzi. Krokodíly dnes nevyberajú.'),
  meri: P('Meri, rybár', 0, 'village', 0, M('beard', 0x2f6a5a, 0x8a5a38, { robe: 0, skirt: 1, hair: 0x2a1a10 }), 'Ryba berie, keď je ticho. Tak šepkaj ešte tichšie.'),
  nechet: P('Nechet, roľník', 0, 'village', 1, M('bald', 0x8a7a3a, 0x7a4a30, { robe: 0, skirt: 1, bulk: 1.3 }), 'Pole čaká na vodu a voda nevie, kedy má odísť.'),
  amen: P('Amenemhat, pisár hrobov', 1, 'town', 0, M('bald', 0xd8d0b8, 0x8a5a38), 'Mŕtvi majú lepšiu pamäť než živí. Preto ich čítam.'),
  nubi: P('Nubi, balzamovač', 1, 'town', 1, M('hood', 0x4a3a2a, 0x6a4028), 'Neboj sa zápachu. Po týždni si ho prestaneš všímať.'),
  henu: P('Henutsen, vdova', 1, 'town', 2, M('pharaohf', 0x2a2a3a, 0xb08058), 'Môj muž staval hroby pre kráľov. Sám žiadny nedostal.'),
  kamose: P('Kamose, vodca karavány', 2, 'village', 0, M('turban', 0xa0642a, 0x6a4028, { hair: 0x1a1008 }), 'Ťavy cítia krv skôr než ja. Dnes sú nervózne.'),
  baket: P('Baket, pivovarníčka', 2, 'village', 1, M('pharaohf', 0xb03a2a, 0x9a6a44), 'Dobré pivo potrebuje čas. Toho je teraz akosi málo.'),
  teti: P('Teti, vodonoška', 2, 'village', 2, M('pharaohf', 0x3a8ab0, 0x8a5a38), 'Napi sa, kým je voda ešte chladná.'),
  nofret: P('Nofret, dievča', 3, 'town', 0, M('pharaohf', 0xf0e0b0, 0xb07a50, { s: .72 }), 'Aké sú hviezdy? Vraj ich je viac než zrniek piesku.'),
  ipuy: P('Ipuy, kňaz slnka', 3, 'town', 1, M('bald', 0xf0c860, 0xa06a48, { glow: 0xffd060 }), 'Modlím sa za západ slnka. Za to ma ešte pred rokom vyhnali z chrámu.'),
  hori: P('Hori, správca sýpky', 3, 'town', 2, M('turban', 0x7a8a4a, 0x8a5a38, { bulk: 1.45 }), 'Zrna je dosť. Len nikto nevie, na koľko dní.'),
  ramose: P('Ramose, veterán', 4, 'village', 0, M('beard', 0x6a2a2a, 0x7a4a30, { robe: 0, skirt: 1, wpn: 'spear', hair: 0xa0a0a0 }), 'Ďalej už nie sú cesty. Len piesok a to, čo v ňom čaká.'),
  yuya: P('Yuya, strážkyňa ohňa', 4, 'village', 1, M('hood', 0xa02a1a, 0x9a6a44, { glow: 0xff7a30 }), 'Kým horí oheň, sme ešte niekto.'),
  // ľudia, ktorí sa stratili: v osade sa objavia, až keď ich nájdeš
  ipi: P('Ipi, stratený chlapec', 0, 'city', 5, M('bald', 0xe8e0c8, 0xb07a50, { s: .62, bulk: .8 }), 'Už sa do tŕstia nevrátim. Sľubujem.'),
  neb: P('Neb, prieskumník', 4, 'village', 2, M('hood', 0x5a5a3a, 0x8a5a38, { robe: 0, skirt: 1, wpn: 'bow' }), 'Ticho v piesku je dobré ticho. Teraz to už viem.'),
  ...ludia2(P, M),
};

// ---- kroky ----
const talk = (who, log, say) => ({ t: 'talk', who, log, say });
const stele = (at, log, text, o = {}) => ({ t: 'stele', at, log, text, label: 'Stéla s nápisom', obj: 'stele', ...o });
const gather = (spots, obj, label, log, o = {}) => ({ t: 'gather', spots, obj, label, log, ...o });
const hunt = (at, mob, name, log, o = {}) => ({ t: 'hunt', at, mob, name, log, ...o });
const camp = (at, mobs, n, leader, log, o = {}) => ({ t: 'camp', at, mobs, n, leader, log, ...o });
const find = (at, person, mob, n, log, say, o = {}) => ({ t: 'find', at, person, mob, n, log, say, ...o });
const drop = (from, n, chance, item, log) => ({ t: 'drop', from, n, chance, item, log });

// reward: xp = podiel úrovne v danej oblasti, gold = násobok, special = šanca na legendárny (alebo Chaos) predmet
const Q = (id, z, giver, name, offer, steps, prog, done, reward, o = {}) => ({ id, z, giver, name, offer, steps, prog, done, reward, ...o });
const RW = (xp, gold, special) => ({ xp, gold, special });

export const QUESTS = [
  // ---------- Brehy Nílu ----------
  Q('boy', 0, 'tia', 'Chlapec v tŕstí',
    ['Môj Ipi šiel ráno po tŕstie a nevrátil sa. Stráž hovorí, že voda ho vzala.', 'Ja tomu neverím. Vie plávať lepšie než chodiť. Nájdi ho, prosím.'],
    [find([0, 0], 'ipi', 'scarab', 9, 'Nájdi Ipiho a odožeň od neho skarabeov.', ['Sedím tu od rána. Vždy keď sa pohnem, chrobáky zašuštia.', 'Cestu domov už trafím. Povedz mame, že tŕstie mám!'])],
    'Stále nič? Hľadaj tam, kde tŕstie rastie najvyššie.', 'Je doma. Špinavý, hladný a celý. Vezmi si toto, patrilo jeho otcovi.', RW(.3, 1, .15), { walk: 1 }),
  Q('memory', 0, 'menna', 'Mesto, ktoré zabúda',
    ['Pekár dnes nevedel, ako sa volá. Včera tkáčka zabudla na vlastnú dcéru.', 'Toto nie je staroba, je to Prach. Niekto ho nosí medzi ľudí. Vypytuj sa a zisti kto.'],
    [talk('sitre', 'Vypočuj tkáčku Sitre.', ['Meno mojej dcéry? Mala som ho na jazyku.', 'Pamätám len vôňu. Sladkú, ako nová masť od voňavkára.']),
      talk('paser', 'Vypočuj strážnika Pasera.', ['V noci som nikoho cudzieho nevidel.', 'Iba Huy vykladal nové džbány. Tvrdil, že ich vylovil z rieky.']),
      talk('huy', 'Opýtaj sa voňavkára Huya na džbány.', ['Ten prášok? Našiel som ho na brehu, krásne sa leskne. Dal som ho do mastí.', 'Zvyšok som schoval za mestom, aby ho neukradli. Nič zlé som nechcel.']),
      gather([[0, 1]], 'jar', 'Džbán s Prachom', 'Rozbi džbán s Prachom, ktorý Huy ukryl.', { guard: { mob: 'cobra', n: 5 } })],
    'Ešte vieš, po čo ideš? Žartujem. Dúfam.', 'Sitre práve volala dcéru menom. Zapíšem si tento deň, aby sme ho nestratili ani my.', RW(.35, 1.2, .18)),
  Q('croc', 0, 'meri', 'Matka hadov',
    ['Niečo mi trhá siete a žerie úlovok aj s košom. Volajú ju Mehit a je stará ako prievoz.', 'Kopije sa od nej odrážajú. Skús to ty.'],
    [hunt([0, 2], 'cobra', 'Mehit, matka hadov', 'Ulov obrovskú kobru Mehit.', { twist: { mob: 'cobra', n: 6, sc: .65, msg: 'Z piesku sa hrnie jej znáška!' } })],
    'Mehit sa stále plazí. Dnes ráno zmizol ďalší kôš.', 'Aj s mláďatami? Tak preto žrala za desiatich. Na, toto som kedysi vytiahol zo siete.', RW(.3, 1.3, .15)),
  Q('well', 0, 'nechet', 'Posledná čistá studňa',
    ['Táto studňa jediná ešte nepáchne riekou. Mŕtvi ju chcú zasypať.', 'Postav sa k nej a nepusť ich. Keď zažneš lampu, prídu.'],
    [{ t: 'defend', at: [0, 3], waves: 3, mobs: ['skel', 'hyena', 'skelb'], obj: 'well', label: 'Studňa: zažni lampu', log: 'Ubráň studňu pred tromi vlnami.' }],
    'Studňa čaká. Zažni lampu, až budeš chcieť.', 'Voda je čistá. Dnes večer sa celá osada napije a nikto na nič nezabudne.', RW(.35, 1, .15)),
  // ---------- Údolie kráľov ----------
  Q('heir', 1, 'henu', 'Srdcový skarabeus',
    ['Vykrádači otvorili hrob môjho muža. Vzali mu srdcového skarabea.', 'Bez neho pred Anubisom neobstojí. Prines mi ho.'],
    [gather([[1, 0]], 'bones', 'Skrýša vykrádačov', 'Nájdi skrýšu vykrádačov hrobov.', { guard: { mob: 'jackal', n: 6 } }),
      { t: 'choice', who: 'amen', log: 'Poraď sa s Amenemhatom a rozhodni o skarabeovi.', say: ['To je on. Henutsen ho chce predať, to viem. Nemá z čoho žiť.', 'Ak ho vrátim do hrobu, muž obstojí pred váhami. Ak jej ho dáš, deti budú jesť. Vyber.'],
        opts: [{ id: 'widow', label: 'Dať skarabea vdove', reply: 'Živí pred mŕtvymi. Dúfam, že Anubis to vidí rovnako.', gold: 2, xp: .8, end: 'Kúpim zrno na celý rok. Odpusť mi, manžel môj. Vezmi si svoj podiel.' },
          { id: 'tomb', label: 'Vrátiť skarabea do hrobu', reply: 'Uložím ho na hruď vlastnou rukou. Vdove pošlem zrno zo svojej dávky.', gold: .5, xp: 1.4, end: 'Snívalo sa mi o ňom. Stál pri váhach a usmieval sa. Ďakujem ti.' }] }],
    'Skarabeus je zelený kameň veľký ako dlaň. Nemôžeš si ho pomýliť.', '', RW(.35, 1.2, .2)),
  Q('stele', 1, 'amen', 'Pisárova skrýša',
    ['Môj učiteľ ukryl svoju poslednú knihu a cestu k nej vytesal do stél.', 'Sám tam nedôjdem. Choď od nápisu k nápisu.'],
    [stele([1, 1], 'Prečítaj prvú stélu.', '„Stojím chrbtom k rieke. Hľadaj môjho brata, ktorý vidí slnko vychádzať.“'),
      stele([1, 2], 'Nájdi a prečítaj druhú stélu.', '„Vidím ráno, ale nie večer. Tretí z nás stráži tam, kde šakaly spia.“'),
      stele([1, 3], 'Nájdi a prečítaj tretiu stélu.', '„Kúsok odo mňa mlčí truhla. Kto ju otvorí, zobudí tých, čo mlčali s ňou.“'),
      gather([[1, 0]], 'cache', 'Ukrytá truhla', 'Otvor ukrytú truhlu.', { ambush: { mob: 'mummy', n: 5 } })],
    'Stély sa čítajú po poradí. Jedna ukazuje na druhú.', 'Jeho rukopis... Píše, že Saturnovi ktosi otvoril bránu. Vezmi si, čo ležalo pri knihe.', RW(.4, 1, .2)),
  Q('linen', 1, 'nubi', 'Obväzy pre nepokojných',
    ['Mŕtvi vstávajú zle zabalení. Kto je zle zabalený, hnevá sa.', 'Prines mi šesť posvätených obväzov z múmií. Napíšem na ne nové zaklínadlá a ďalší mŕtvi budú spať v pokoji.'],
    [drop(['mummy'], 6, .6, 'obväz', 'Získaj posvätené obväzy z múmií.')],
    'Múmie sa potulujú po celom údolí. Obväzy nedávajú ochotne.', 'Sú to tie pravé. Dnes v noci bude v údolí o niečo tichšie.', RW(.3, 1.4, .15)),
  // ---------- Chrám krvavej levice ----------
  Q('camp', 2, 'kamose', 'Tábor pri studni',
    ['Šakalí bojovníci sa usadili pri jedinej studni na ceste. Karavána nemá ako prejsť.', 'Vyčisti ten tábor. Aj s ich náčelníkom.'],
    [camp([2, 0], ['jackal', 'priest', 'hyena'], 14, 'Upuaut Zlomené kopije', 'Vyhlaď tábor šakalích bojovníkov.')],
    'Kým tam sedia, ťavy sa nepohnú.', 'Ťavy už pijú. Vyber si z nákladu, patrí ti to.', RW(.35, 1.5, .15)),
  Q('race', 2, 'teti', 'Voda pre pastierov',
    ['Dvaja pastieri ležia ranení v púšti. Voda v mechu vydrží chladná len chvíľu.', 'Bež k obom a vráť sa. Ak zaváhaš, začneme odznova.'],
    [{ t: 'race', points: [[2, 1], [2, 2]], back: 'teti', obj: 'man', label: 'Ranený pastier', log: 'Zanes vodu obom pastierom a vráť sa k Teti, kým neuplynie čas.' }],
    'Ideme na to? Keď sa ma opýtaš, mech naplním znova.', 'Obaja dýchajú. Bežíš rýchlejšie než zlé správy.', RW(.3, 1.2, .15)),
  Q('beer', 2, 'baket', 'Červené pivo',
    ['Sachmet kedysi uspali pivom farby krvi. Ja ten recept poznám, chýba mi len farba.', 'Červená hlinka ležala v džbánoch po celom okolí. Pozbieraj štyri.'],
    [gather([[2, 0], [2, 1], [2, 2], [2, 3]], 'jar', 'Džbán červenej hlinky', 'Pozbieraj štyri džbány červenej hlinky.')],
    'Bez hlinky je to obyčajné pivo. Na bohyňu neplatí.', 'Krásne červené. Nechaj to prekvasiť a potom sa porozprávame o tej levici.', RW(.3, 1, .12)),
  Q('lion', 2, 'baket', 'Smäd levice',
    ['Jej najvyššia kňažka pije krv tak ako jej pani. Kým žije, chrám neutíchne.', 'Polož džbán s pivom na jej obetný kameň. Na tú vôňu príde.'],
    [gather([[2, 3]], 'altar', 'Obetný kameň: polož džbán', 'Polož džbán s pivom na obetný kameň.'),
      hunt([2, 3], 'priest', 'Mutemwia, levia kňažka', 'Poraz opitú kňažku Mutemwiu.', { twist: { mob: 'hyena', n: 7, msg: 'Kňažka privoláva svoju svorku!' } })],
    'Obetný kameň stojí mimo cesty. A z toho džbána radšej nepi.', 'Po prvý raz za mesiac je v chráme ticho. Prvý hlt z ďalšej várky patrí tebe.', RW(.45, 1.5, .25), { req: 'beer' }),
  // ---------- Slnečná pyramída ----------
  Q('star', 3, 'nofret', 'Hviezda pre Nofret',
    ['Narodila som sa, keď už slnko stálo na oblohe. Nikdy som nevidela hviezdu.', 'Kňaz Ipuy vraví, že z hviezdneho skla by jednu vyrobil. Prinesieš štyri črepy?'],
    [drop(['ushabti', 'priest'], 4, .7, 'črep skla', 'Získaj črepy hviezdneho skla zo sôch ušebti a kňazov chaosu.'),
      talk('ipuy', 'Zanes črepy kňazovi Ipuymu.', ['Hviezdne sklo! Videl som ho naposledy ako novic.', 'Vybrúsim z neho zrkadielko. Keď sa doň pozrie v tieni, uvidí nočnú oblohu. Odnes jej ho.'])],
    'Sklo nosia v sebe sochy a kňazi. Ja počkám, mne sa deň nekončí.', 'Toľko ich je! A tá jedna bliká na mňa. Toto je môj poklad, vezmi si ho ty.', RW(.35, 1, .2)),
  Q('shadow', 3, 'ipuy', 'Zlodeji tieňa',
    ['Kňazi chaosu zbierajú tiene do nádob, aby noc nemala z čoho vzniknúť.', 'Majú tábor za mestom. Rozbi ho.'],
    [camp([3, 0], ['priest', 'jackal', 'ushabti'], 14, 'Seth-herchepšef, lapač tieňov', 'Znič tábor kňazov, ktorí lovia tiene.')],
    'Bez tieňa niet chládku a bez chládku niet noci.', 'Pozri, pod stenou je tieň. Malý, ale náš. Slnko ho už nevyženie.', RW(.35, 1.3, .15)),
  Q('letter', 3, 'hori', 'List pre veterána',
    ['Ramose slúžil s mojím otcom. Jeho syn odišiel so zásobami do Duatu a nevrátil sa.', 'Zanes mu tento list. Sedí v poslednom tábore za Červenou púšťou.'],
    [talk('ramose', 'Doruč list veteránovi Ramosemu v poslednom tábore (Červená púšť Duatu).', ['List od Horiho? Prečítaj mi ho, oči mi piesok zjedol.', 'Píše, že mi stále drží miesto pri sýpke... Dobrý chlapec. Na, za tú dlhú cestu.'])],
    'Ramose je za púšťou. Cesta tam sa ti otvorí, keď padne Ra.', 'Ak pôjdeš okolo sýpky, pozdrav Horiho. Povedz mu, že to miesto si raz prídem obsadiť.', RW(.35, 1.2, .15), { turn: 'ramose' }),
  // ---------- Červená púšť Duatu ----------
  Q('son', 4, 'ramose', 'Kde leží môj syn',
    ['Syn sa nevráti, to viem. Ale bez hrobu bude blúdiť.', 'Nájdi jeho kosti a potom popros Yuyu, nech mu zapáli oheň.'],
    [gather([[4, 0]], 'bones', 'Kosti vojaka', 'Nájdi v púšti kosti Ramoseho syna.', { guard: { mob: 'scorp', n: 4 } }),
      talk('yuya', 'Popros Yuyu o pohrebný oheň.', ['Jeho meno? Pachom. Vyslovím ho do plameňa, aby si ho Duat zapamätal.', 'Hotovo. Dym ide rovno hore. Povedz to otcovi.'])],
    'Hľadaj jeho štít. Mal na ňom namaľovanú modrú rybu.', 'Dym som videl aj odtiaľto. Toto som mu chcel dať, keď sa vráti. Teraz je to tvoje.', RW(.45, 1.5, .3), { req: 'letter' }),
  Q('voices', 4, 'yuya', 'Hlas v piesku',
    ['Náš prieskumník Neb chodí na nočné hliadky sám. Teraz ho ktosi volá z dún mojím hlasom.', 'Nič som mu nekričala. Utíš to a priveď ho.'],
    [hunt([4, 1], 'skel', 'Ozvena, čo kradne hlasy', 'Nájdi a umlč to, čo napodobňuje hlasy.', { twist: { mob: 'skelb', n: 6, msg: 'Ozvena sa rozpadá na mnoho hlasov!' } }),
      find([4, 2], 'neb', 'scorp', 3, 'Nájdi prieskumníka Neba a ubráň ho.', ['Nie si len hlas? Povedz niečo, čo by piesok nevymyslel.', 'Dobre. Počkaj, zbieram si luk a vraciam sa do tábora.'])],
    'Neodpovedaj hlasom, ktoré nevidíš.', 'Neb spí pri ohni. Prvýkrát po týždni bez noža v ruke.', RW(.45, 1.4, .3)),
  ...ulohy2({ Q, RW, talk, stele, gather, hunt, camp, find, drop }),
];
export const QMAP = Object.fromEntries(QUESTS.map(q => [q.id, q]));

// hlavný príbeh: názvy oblastí 0–14 (úlohu a počty dodáva prekazky.js)
export const MAIN = ZONES.map(z => z.name);
