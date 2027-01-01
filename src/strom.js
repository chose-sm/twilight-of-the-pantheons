// created by Samuel 24.12.2026
// edited by Samuel 31.12.2026
// ===== Stromy schopností: každá má tri podoby, tri živly, tri pasívky a jeden vrchol =====
import { klSpent, sjSpent } from './triedy.js'; import { stromyTried, vetvyTried, IKONY_TRIED } from './strom_triedy.js';
// kľúče úprav: číslo sa pripočíta, '*k' násobí, '=k' nastaví, xs = účinky navyše (pozri efekty.js)
const D = (k) => [`+${k} % poškodenie`, { multP: k / 100 }], A = (k) => [`Oblasť +${k} %`, { '*r': 1 + k / 100, '*explode': 1 + k / 100, '*range': 1 + k / 100 }], C = (k) => [`Prebíjanie −${k} %`, { '*cd': 1 - k / 100 }], T = (k) => [`+${k} % trvanie`, { '*dur': 1 + k / 100 }];
const N = (k) => [`+${k} projektily`, { n: k }], CH = ['+1 použitie navyše', { chg: 1 }], X = (t, ...l) => [t, { xs: l }];
const F = (name, desc, ico, mod, a, b) => ({ name, desc, ico, mod, up: [a, b] });
const S = (f, el, pas, ult, ch) => ({ f, el, pas, ch, ult: { name: ult[0], desc: ult[1], ico: ult[2], mod: ult[3] } });

export const ELEM = {
  fire: ['Oheň', 'Schopnosť zraňuje ohňom. Popáleniny sú dvakrát silnejšie a zásahy občas vybuchnú.', 'light-air-fire-2'],
  cold: ['Ľad', 'Schopnosť zraňuje ľadom. Zásahy spomaľujú a majú 18 % šancu zmraziť.', 'ice-blue-2'],
  pois: ['Jed', 'Schopnosť zraňuje jedom. Otrava je dvakrát silnejšia a z mŕtvych sa občas šíri ďalej.', 'fog-acid-2'],
  light: ['Blesk', 'Schopnosť zraňuje bleskom. Zásahy občas preskočia na dvoch ďalších nepriateľov.', 'lightning-blue-2'],
  phys: ['Krv', 'Schopnosť zraňuje fyzicky. Zásahy spôsobia hlboké krvácanie.', 'rip-water-2'],
};
// pasívky: [názov, popis s {0}, ikona, hodnota za stupeň, úprava]
export const PAS = {
  dm: ['Majstrovstvo', '+{0} % poškodenie tejto schopnosti', 'enchant-orange-1', 8, (v) => ({ multP: v / 100 })],
  cr: ['Presný zásah', '+{0} % kritická šanca tejto schopnosti', 'needles-royal-1', 4, (v) => ({ crb: v })],
  cd: ['Rýchla ruka', 'Prebíjanie tejto schopnosti −{0} %', 'haste-sky-1', 6, (v) => ({ '*cd': 1 - v / 100 })],
  ar: ['Dlhé rameno', '+{0} % oblasť a dosah tejto schopnosti', 'air-burst-air-1', 7, (v) => ({ '*r': 1 + v / 100, '*explode': 1 + v / 100, '*range': 1 + v / 100, '*pr': 1 + v / 100 })],
  lh: ['Pijavica', 'Každý zásah vylieči {0} % života', 'heal-jade-1', .2, (v) => ({ lh: v })],
  bo: ['Lovec bohov', '+{0} % poškodenie bossom a elitám', 'evil-eye-red-1', 12, (v) => ({ bd: v })],
  kx: ['Reťazová smrť', '{0} % šanca, že zabitý nepriateľ vybuchne', 'explosion-orange-1', 9, (v) => ({ kx: v })],
  vn: ['Slabé miesto', 'Zasiahnutí dostávajú 4 s o {0} % vyššie poškodenie', 'horror-red-1', 5, (v) => ({ vn: v })],
  du: ['Dlhé trvanie', '+{0} % trvanie tejto schopnosti', 'runes-royal-1', 10, (v) => ({ '*dur': 1 + v / 100 })],
  wi: ['Rozbeh', 'Po použití +{0} % rýchlosť pohybu a útoku na 4 s', 'wind-sky-1', 5, (v) => ({ aft: { ms: v, as: v } })],
  sh: ['Ochranný plášť', 'Po použití dostávaš 4 s o {0} % nižšie poškodenie', 'protect-sky-1', 4, (v) => ({ aft2: { dr: v } })],
  dc: ['Ozvena', '{0} % šanca, že sa schopnosť zopakuje zadarmo', 'link-royal-1', 6, (v) => ({ dc: v })],
  mi: ['Vodca svorky', 'Privolaní útočia o {0} % rýchlejšie', 'wild-orange-1', 10, (v) => ({ mas: v })],
};

export const TREE = {
  // ---------- Gladiátor ----------
  w0: S([
    F('Dvojitý úder', 'Každý úder sa po okamihu zopakuje so 60 % silou.', 'slice-orange-2', { rep: 1 }, ['Ešte jedna ozvena úderu', { rep: 1 }], D(50)),
    F('Rázové ostrie', 'Každý úder vyšle tlakovú vlnu, ktorá prerazí všetkých.', 'air-burst-sky-2', { xs: [{ do: 'wave', m: .55 }] }, D(40), X('Každý tretí úder vyšle tri vlny', { every: 3, do: 'wave', m: .9, n: 3 })),
    F('Krvavá čepeľ', 'Údery spôsobia hlboké krvácanie a liečia ťa.', 'rip-magenta-2', { bl: .8, lh: .5 }, ['Krvácanie je dvakrát silnejšie', { bl: .8 }], ['Nepriatelia pod 25 % života dostanú trojnásobné poškodenie', { ex: .25 }]),
  ], ['fire', 'cold', 'light'], ['dm', 'cr', 'lh'], ['Rozsudok arény', 'Každý štvrtý úder rozpoltí zem, z neba udrú blesky a poškodenie stúpne o 60 %.', 'beam-red-3', { multP: .6, xs: [{ every: 4, do: 'rift', type: 'fire', m: 1.2, n: 8 }, { every: 4, do: 'lwave', type: 'light', m: 1.1, r: 9 }] }]),
  w1: S([
    F('Trojitá vlna', 'Za prvou vlnou sa vyvalia ešte dve slabšie.', 'air-burst-sky-3', { dw: 2 }, ['Ešte jedna vlna', { dw: 1 }], D(40)),
    F('Kruh skazy', 'Tlaková vlna sa valí na všetky strany.', 'air-burst-magenta-2', { '=arc': 6.3 }, A(20), ['Zasiahnutých omráči o 0,7 s dlhšie', { stun: .7 }]),
    F('Kat', 'Nepriatelia pod 30 % života dostanú trojnásobné poškodenie.', 'horror-red-2', { ex: .3 }, D(45), ['Zabití často vybuchnú a zrania okolie', { kx: 60 }]),
  ], ['fire', 'cold', 'pois'], ['dm', 'ar', 'vn'], ['Koniec sveta', 'Každé dupnutie roztrhne zem do ôsmich strán a každé druhé privolá meteority.', 'explosion-red-3', { multP: .4, xs: [{ do: 'rift', type: 'fire', m: .6, n: 8 }, { every: 2, do: 'mwave', type: 'fire', m: .7, n: 8 }] }]),
  w2: S([
    F('Séria skokov', 'Skočiť môžeš dvakrát po sebe.', 'haste-fire-2', { chg: 1 }, CH, D(50)),
    F('Pád hviezdy', 'Z miesta dopadu sa rozbehne šesť ohnivých trhlín.', 'fire-arrows-2', { xs: [{ at: 'end', do: 'rift', type: 'fire', m: .7, n: 6 }] }, D(50), X('Po dopade sa zosypú horiace skaly', { at: 'end', do: 'mwave', type: 'fire', m: .7, n: 7 })),
    F('Jama levova', 'Dopad vtiahne nepriateľov z okolia a rozdrví ich.', 'rock-plain-2', { xs: [{ at: 'end', do: 'vortex', type: 'phys', m: 1.1, r: 8 }] }, C(30), ['Po skoku dostávaš 4 s o 40 % nižšie poškodenie', { aft2: { dr: 40 } }]),
  ], ['cold', 'light', 'pois'], ['cd', 'sh', 'vn'], ['Rohy Minotaura', 'Po dopade sa zem roztrhne a okolie zasypú meteority.', 'beam-orange-3', { multP: .5, xs: [{ at: 'end', do: 'rift', type: 'fire', m: 1.3, n: 8 }, { at: 'end', do: 'mwave', type: 'fire', m: 1.1, n: 12 }] }]),
  w3: S([
    F('Kráčajúce otrasy', 'Zem sa okolo teba trasie ešte 5 s a otrasy idú s tebou.', 'wind-red-2', { aura: 5 }, T(40), D(40)),
    F('Trhliny', 'Z úderu vybehne šesť ohnivých trhlín.', 'lighting-fire-2', { xs: [{ do: 'rift', type: 'fire', m: .6, n: 6 }] }, D(40), X('Trhliny vybehnú ešte raz', { delay: .5, do: 'rift', type: 'fire', m: .6, n: 7 })),
    F('Epicentrum', 'Úder vtiahne nepriateľov k tebe a potom ich omráči výbuch.', 'air-burst-magenta-2', { xs: [{ do: 'vortex', m: .9, r: 9 }] }, A(30), C(30)),
  ], ['cold', 'light', 'phys'], ['ar', 'cd', 'dc'], ['Zánik Pompejí', 'Otrasy prebudia sopku: vlna za vlnou padajú horiace skaly.', 'explosion-orange-3', { multP: .5, xs: [{ do: 'mwave', type: 'fire', m: .75, n: 18 }, { delay: 1.4, do: 'mwave', type: 'fire', m: .75, n: 18 }] }]),
  w4: S([
    F('Tornáda', 'Z víru sa odtŕhajú tornáda, ktoré naháňajú nepriateľov.', 'air-burst-air-2', { tor: 1 }, ['Dvojnásobok tornád', { tor: 1 }], D(35)),
    F('Oceľová búrka', 'Vír je o 60 % väčší a seká rýchlejšie.', 'slice-spirit-2', { '*r': 1.6, '*tick': .75 }, D(35), T(40)),
    F('Krvavý tanec', 'Každý zásah víru lieči a na konci príde dupnutie.', 'rip-jade-2', { lh: .5, fin: { do: 'stomp', kn: 0, m: 4, r: 8 } }, ['Nepriatelia vo víre krvácajú', { bl: .8 }], T(40)),
  ], ['fire', 'cold', 'pois'], ['du', 'lh', 'vn'], ['Oko Tartaru', 'Počas víru vťahuješ všetko naokolo a každú sekundu udrú blesky a trhliny.', 'wind-magenta-3', { multP: .35, vac: 1, spx: [{ do: 'lwave', type: 'light', m: 1.1, r: 9 }, { do: 'rift', type: 'fire', m: 1, n: 6 }] }]),
  w5: S([
    F('Zástava légie', 'Pokrik privolá troch prízračných legionárov.', 'link-royal-2', { xs: [{ do: 'legion', unit: 'legion', n: 3, m: 1.2, dur: 14 }] }, X('Prídu ďalší dvaja', { do: 'legion', unit: 'legion', n: 2, m: 1.2, dur: 14 }), T(40)),
    F('Pokrik hrôzy', 'Omráči okolie na 2 s a prekľaje ho: nepriatelia dostávajú o 30 % vyššie poškodenie.', 'horror-eerie-2', { stun: 2, vn: 30 }, A(50), D(80)),
    F('Krvilačnosť', 'Posilnenie pridá aj 25 % rýchlosť útoku a kradnutie života.', 'enchant-red-2', { bag2: { as: 25, ls: 2 } }, T(50), ['Posilnenie pridá aj 40 % poškodenie', { bag2: { dmg: 40 } }]),
  ], ['fire', 'cold', 'light'], ['du', 'cd', 'sh'], ['Hlas boha vojny', 'Kým pokrik trvá, každé 2 s sa z teba vyvalí vlna bleskov a tlaková vlna.', 'light-air-fire-3', { bag2: { dmg: 50, crit: 15 }, pulse2: { T: 2, l: [{ do: 'lwave', type: 'light', m: 1.1, r: 9 }, { do: 'stomp', kn: 0, type: 'phys', m: 1, r: 6 }] } }]),
  w6: S([
    F('Titan ohňa', 'Každé 2 s okolo Titana dopadnú horiace skaly.', 'rock-royal-2', { pulse2: { T: 2, l: [{ do: 'mwave', type: 'fire', m: .35, n: 8 }] } }, D(50), T(40)),
    F('Titan kameňa', 'Titan znesie oveľa viac a jeho kroky drvia zem.', 'rock-plain-3', { bag2: { dr: 20, hpp: 40 }, pulse2: { T: 1.5, l: [{ do: 'stomp', kn: 0, type: 'phys', m: .4, r: 7 }] } }, T(40), ['Titan sa rýchlo lieči', { bag2: { hpr: 60, ls: 4 } }]),
    F('Titan blesku', 'Titan útočí o 40 % rýchlejšie a metá blesky.', 'lighting-royal-2', { bag2: { as: 40 }, pulse2: { T: 1.5, l: [{ do: 'lwave', type: 'light', m: .32, r: 9 }] } }, D(50), C(30)),
  ], ['fire', 'cold', 'pois'], ['du', 'cd', 'dm'], ['Kronov syn', 'Premena ťa vylieči, pridá 100 % poškodenie a zastaví čas.', 'runes-orange-3', { heal: 1, bag2: { dmg: 100, crit: 20 }, xs: [{ do: 'time', type: 'light', m: 1 }] }]),
  w7: S([
    F('Dva štíty', 'Hodíš naraz dva štíty.', 'link-royal-1', { n: 1 }, ['Ešte jeden štít', { n: 1 }], D(35)),
    F('Nabrúsená hrana', 'Zasiahnutí hlboko krvácajú.', 'slice-sky-2', { bl: 1.2 }, ['+3 odrazy', { ric: 3 }], ['Nepriatelia pod 25 % života dostanú trojnásobné poškodenie', { ex: .25 }]),
    F('Štít Perzea', 'Štít sa nevráti: 6 s okolo teba krúži a drví všetko, čoho sa dotkne.', 'runes-orange-3', { orb: 1, n: 1 }, ['Ešte jeden štít', { n: 1 }], D(45)),
  ], ['light', 'cold', 'fire'], ['cr', 'cd', 'bo'], ['Diova Aegida', 'Kam štít letí, tam udrie vlna bleskov. Odrazí sa ešte štyrikrát.', 'lighting-sky-3', { multP: .5, ric: 4, xs: [{ at: 'aim', do: 'lwave', type: 'light', m: 1, r: 8 }] }]),
  w8: S([
    F('Zrkadlo hnevu', 'Každá zachytená rana udrie späť útočníka.', 'evil-eye-red-1', { rfl: .7 }, D(40), ['Štít zachytí ranu celú', { blk: .25 }]),
    F('Dlhá stráž', 'Štít udržíš dvakrát dlhšie a každá rana ťa vylieči.', 'protect-sky-1', { '*dur': 2, gh: .03 }, ['So štítom hore nespomalíš', { gms: 1 }], A(25)),
    F('Prasknutie hrádze', 'Po výbuchu sa rozbehne druhá, väčšia tlaková vlna.', 'air-burst-air-2', { lw: 1 }, D(45), X('Zem sa roztrhne do ôsmich strán', { at: 'end', do: 'rift', type: 'fire', m: .8, n: 8 })),
  ], ['fire', 'cold', 'light'], ['ar', 'cd', 'sh'], ['Tristo Sparťanov', 'Výbuch zastaví čas a povolá štyroch prízračných legionárov.', 'enchant-orange-2', { multP: .6, xs: [{ at: 'end', do: 'time', type: 'light', m: .6 }, { at: 'end', do: 'legion', unit: 'legion', n: 4, m: 1.2, dur: 12 }] }]),
  w9: S([
    F('Tri siete', 'Hodíš tri siete vedľa seba, každá však zraňuje o niečo menej.', 'needles-royal-2', { sn: 2 }, A(20), D(40)),
    F('Ostnatá sieť', 'Povrazy sú samý háčik: spútaní krvácajú a sieť ich stále zraňuje.', 'needles-fire-3', { bl: 1, nd: .3 }, D(40), ['Spútaní dostávajú o 30 % vyššie poškodenie', { vn: 30 }]),
    F('Rybárov ťah', 'Sieť dotiahneš až k nohám a spútaných rozdrví náraz.', 'wind-red-2', { tah: 1 }, D(50), C(30)),
  ], ['cold', 'light', 'pois'], ['cd', 'ar', 'vn'], ['Héfaistova sieť', 'Sieť z čarovného kovu drží o 1,5 s dlhšie a po celej ploche do nej bijú blesky.', 'lighting-sky-3', { multP: .7, dur: 1.5, xs: [{ at: 'aim', do: 'lwave', type: 'light', m: 1.3, r: 8 }] }]),
  w10: S([
    F('Rozťatie', 'Úder rozpoltí zem a trhliny zrania všetkých za cieľom.', 'rock-orange-2', { xs: [{ at: 'end', do: 'rift', type: 'fire', m: .18, n: 5 }] }, D(40), X('Z trhliny vyletia horiace skaly', { at: 'end', do: 'mwave', type: 'fire', m: .17, n: 6 })),
    F('Séria kata', 'Keď poprava zabije, môžeš ju hneď použiť znova.', 'haste-fire-2', { ret: 1 }, D(35), ['Zabitie vráti ďalšie tri body hnevu', { hnz: 3 }]),
    F('Postrach davu', 'Keď poprava zabije, celé okolie na 2 s zmeravie od hrôzy.', 'horror-red-2', { str: 2 }, D(40), ['Zabitie vylieči 10 % života', { zh: .1 }]),
  ], ['fire', 'cold', 'light'], ['dm', 'cr', 'bo'], ['Hádov rozsudok', 'Nepriatelia pod 35 % života dostanú trojnásobné poškodenie a z miesta popravy vyletia duše.', 'evil-eye-red-3', { multP: .5, ex: .35, xs: [{ at: 'end', do: 'souls', type: 'pois', m: .3, n: 8 }] }]),
  w11: S([
    F('Rozpálený piesok', 'V celom kruhu horí zem.', 'fireball-red-2', { pool: .16 }, D(50), T(40)),
    F('Domáca aréna', 'Kým stojíš v kruhu, dostávaš o 25 % nižšie poškodenie a liečiš sa.', 'shielding-fire-2', { kdr: 25, kh: .012 }, ['V kruhu útočíš o 25 % rýchlejšie', { kas: 25 }], T(40)),
    F('Slučka', 'Kruh sa sťahuje a tlačí nepriateľov k tebe.', 'explosion-orange-2', { stah: 1 }, D(50), ['Nepriatelia vnútri dostávajú o 30 % vyššie poškodenie', { vul: 30 }]),
  ], ['cold', 'light', 'pois'], ['du', 'cd', 'sh'], ['Koloseum', 'Do kruhu vstúpia traja prízrační legionári a po obvode udierajú blesky.', 'light-air-fire-3', { multP: .6, xs: [{ do: 'legion', unit: 'legion', n: 3, m: 1.2, dur: 12 }, { do: 'lwave', type: 'light', m: 1.3, r: 9 }, { delay: 2, do: 'lwave', type: 'light', m: 1.3, r: 9 }] }]),
  // ---------- Lovkyňa ----------
  r0: S([
    F('Odrazené strely', 'Šíp sa odrazí na ďalších dvoch nepriateľov.', 'needles-sky-2', { ric: 2 }, ['+2 odrazy', { ric: 2 }], ['Každý odraz je o 20 % silnejší', { ricd: .2 }]),
    F('Rýchlopaľba', 'Strieľaš o 45 % rýchlejšie.', 'haste-royal-2', { '*t': .69 }, D(30), ['+1 šíp', { n: 1 }]),
    F('Výbušné hroty', 'Každý šíp pri zásahu vybuchne.', 'explosion-orange-2', { '=explode': 2.3 }, A(35), D(40)),
  ], ['fire', 'cold', 'pois'], ['dm', 'cr', 'vn'], ['Luk Artemis', 'Za každým výstrelom vyletí päť duchovných šípov, ktoré si cieľ nájdu samy.', 'beam-jade-3', { multP: .6, xs: [{ do: 'hunt', m: 1, n: 5 }] }]),
  r1: S([
    F('Vracajúce sa šípy', 'Šípy sa na konci letu otočia a zasiahnu nepriateľov ešte raz.', 'wind-blue-2', { bmr: 1 }, D(40), ['Cestou späť majú dvojnásobné poškodenie', { bmd: 1 }]),
    F('Hadie šípy', 'Šípy sa vlnia vzduchom a zatáčajú za nepriateľmi.', 'vines-jade-2', { wav: 1, home: 3.2, pierce: 1 }, N(2), ['Odrazia sa na ďalšieho nepriateľa', { ric: 1 }]),
    F('Nebeská salva', 'Na cieľ zároveň dopadnú šípy z oblohy.', 'fire-arrows-sky-2', { xs: [{ at: 'aim', do: 'rain', m: .45, r: 3.8 }] }, D(40), X('Každá druhá salva prší na troch miestach', { every: 2, at: 'aim', do: 'rain', m: .5, r: 3.8, n: 3 })),
  ], ['fire', 'cold', 'pois'], ['dm', 'dc', 'kx'], ['Tisíc šípov', 'Každý výstrel sa rozletí aj do všetkých strán a šípy sa vracajú.', 'needles-fire-3', { multP: .25, bmr: 1, xs: [{ do: 'ring', m: .7, n: 22, model: 'arrow' }] }]),
  r2: S([
    F('Živelná stopa', 'Skok je o 60 % dlhší a prejdená cesta za tebou vybuchne.', 'fire-arrows-royal-2', { '*dist': 1.6, tb: 1 }, D(60), ['Stopa vybuchne dvakrát', { tb2: 1 }]),
    F('Dvojskok', 'Skočiť môžeš dvakrát po sebe.', 'haste-sky-2', { chg: 1 }, CH, ['Po skoku +40 % poškodenie na 4 s', { aft: { dmg: 40 } }]),
    F('Tieňový dvojník', 'Na mieste skoku ostane dvojník, ktorý 5 s strieľa.', 'link-spirit-2', { xs: [{ at: 'start', do: 'turret', m: .6, T: .3, dur: 5, model: 'arrow' }] }, D(60), ['Dvojník strieľa tri šípy naraz', { tn: 2 }]),
  ], ['fire', 'light', 'pois'], ['cd', 'wi', 'sh'], ['Kométa Artemis', 'Skok zanechá čiernu dieru a na konci dopadne vlna mesačných skál.', 'beam-sky-3', { multP: .6, xs: [{ at: 'start', do: 'vortex', m: 2, r: 8 }, { at: 'end', do: 'mwave', m: 1.3, n: 12 }] }]),
  r3: S([
    F('Päť zím', 'Vystrelíš naraz päť ľadových šípov, ktoré pri zásahu vybuchnú.', 'ice-blue-2', { n: 4, hx: 1.7, '=spread': .13 }, N(2), ['Šípy sa stáčajú za nepriateľmi', { home: 1.6 }]),
    F('Trieštivý ľad', 'Každý zásah vybuchne a rozletia sa z neho črepy.', 'ice-sky-2', { hx: 2.4, frag: 4 }, ['+3 črepy', { frag: 3 }], ['Oblasť +35 %', { '*hx': 1.35 }]),
    F('Kopija zimy', 'Vyletí vždy len jeden obrovský šíp so šesťnásobným poškodením.', 'beam-blue-2', { '=n': 1, '*dm': 6, '*pr': 2.4, psc: 2.4 }, D(60), ['Bossom a elitám ešte o 60 % viac', { bd: 60 }]),
  ], ['fire', 'light', 'pois'], ['dm', 'cd', 'vn'], ['Absolútna nula', 'Zem pod letiacim šípom zamrzne a v celej jeho dráhe z nej vyrazia ľadové hroty.', 'explosion-sky-3', { multP: .5, xs: [{ do: 'lane', type: 'cold', m: 1.7, len: 24, fz: 2.4, all: 1 }] }]),
  r4: S([
    F('Dvojitá salva', 'Prší oveľa hustejšie a po chvíli príde druhá salva.', 'fire-arrows-jade-2', { '*tick': .6, dbl: 1 }, D(30), T(35)),
    F('Oplotok', 'Okolo zóny vyrastie ohrada. Nikto neujde a nepriatelia vnútri dostávajú o 40 % vyššie poškodenie.', 'vines-plain-2', { fence: 1, vul: 40 }, ['Vnútri o ďalších 40 % vyššie poškodenie', { vul: 40 }], A(30)),
    F('Lovecký mrak', 'Dážď prenasleduje nepriateľov a trvá dlhšie.', 'fog-blue-2', { fol: 5, '*dur': 1.5 }, D(40), ['Mrak je rýchlejší a zmrazuje', { fol: 4, afz: .5 }]),
  ], ['fire', 'cold', 'pois'], ['dm', 'ar', 'du'], ['Súd Artemis', 'Prší na ďalších štyroch miestach a do zóny udrú z neba blesky a meteority.', 'beam-eerie-3', { multP: .35, rains: 4, xs: [{ at: 'aim', delay: .4, do: 'lwave', m: 3, r: 7 }, { at: 'aim', delay: 1.6, do: 'mwave', m: 3, n: 10 }] }]),
  r5: S([
    F('Reťazová pasca', 'Pasca navyše vtiahne nepriateľov a potom vybuchne ešte raz.', 'vines-eerie-2', { tfx: { do: 'vortex', m: 1.2, r: 7 } }, D(50), A(30)),
    F('Hydrine hlavy', 'Položené pasce samy strieľajú na okolie.', 'horror-acid-2', { tsh: .7 }, D(40), ['Strieľajú dvakrát rýchlejšie', { '*tsh': .5 }]),
    F('Mínové pole', 'Položíš o štyri pasce viac.', 'explosion-magenta-2', { n: 4 }, C(35), ['Zabití nepriatelia často vybuchnú', { kx: 50 }]),
  ], ['fire', 'cold', 'light'], ['dm', 'cd', 'vn'], ['Matka hydra', 'Každá pasca vypustí roj lebiek a vlnu bleskov.', 'horror-eerie-3', { multP: .5, heads: 6, tfx2: { do: 'lwave', m: 1.2, r: 8 } }]),
  r6: S([
    F('Alfa samec', 'Namiesto svorky príde jeden obrovský vlk s päťnásobnou silou.', 'wild-orange-2', { '=n': 1, '=max': 1, '*dm': 5, psc: 1.9, leg: 1 }, D(50), ['Dupne a omráči okolie', { stomper: 1 }]),
    F('Veľká svorka', 'Príde o štyroch vlkov viac.', 'wild-eerie-2', { n: 4, max: 4 }, T(50), D(40)),
    F('Mesačná svorka', 'Vlci hryzením zmrazujú a po smrti vybuchnú.', 'wild-jade-2', { mfz: .7, mbx: 3 }, D(40), ['Okolo vlkov kvitne mráz', { mpx: { do: 'nova', type: 'cold', m: .7, r: 3.5 } }]),
  ], ['cold', 'fire', 'pois'], ['mi', 'du', 'dm'], ['Vlčí spln', 'Kým svorka beží, každé 2 s z mesiaca udrú blesky a svorka je o 60 % silnejšia.', 'light-sky-3', { multP: .6, abuff: { T: 2, l: [{ do: 'lwave', type: 'cold', m: 1.4, r: 10 }] } }]),
  // ---------- Mág ----------
  m0: S([
    F('Obiehajúce iskry', 'Iskry okolo teba krúžia a pália všetko, čoho sa dotknú.', 'runes-blue-2', { orb: 1, n: 1 }, N(2), D(40)),
    F('Vidlicový výboj', 'Zásah preskočí na troch ďalších nepriateľov.', 'lightning-magenta-2', { hch: 3 }, D(35), ['+3 preskoky', { hch: 3 }]),
    F('Preťaženie', 'Namiesto iskier letí veľká guľa, ktorá cestou metá blesky.', 'light-magenta-2', { '=n': 1, '=home': 0, '*speed': .45, '*dm': 1.8, psc: 1.7, pierce: 99, emit: .22 }, D(50), ['Na konci letu vybuchne', { ebx: 4 }]),
  ], ['fire', 'cold', 'pois'], ['dm', 'cr', 'dc'], ['Srdce Amona', 'Každý výstrel vypustí reťazový blesk a každý tretí vlnu bleskov.', 'lightning-orange-3', { multP: .3, xs: [{ at: 'aim', do: 'chain', m: .9, n: 8 }, { every: 3, at: 'aim', do: 'lwave', m: .9, r: 7 }] }]),
  m1: S([
    F('Trojité slnko', 'Letia o dve gule viac.', 'light-royal-2', { n: 2, '=spread': .2 }, N(2), D(30)),
    F('Kométa', 'Jediná obrovská guľa so štvornásobným poškodením a výbuchom.', 'fireball-red-2', { '=n': 1, '*dm': 4, '*explode': 1.7, psc: 2.2, '=pr': .8 }, D(50), ['Po výbuchu dopadnú ďalšie skaly', { pfx: { do: 'mwave', m: .3, n: 5 } }]),
    F('Skákajúci oheň', 'Guľa po výbuchu odskočí a vybuchne ešte dvakrát.', 'rock-orange-3', { skip: 2 }, ['+2 odskoky', { skip: 2 }], A(30)),
  ], ['cold', 'light', 'pois'], ['dm', 'ar', 'kx'], ['Hélios', 'Každý druhý výstrel vytvorí nad cieľom malé slnko, ktoré 4 s chrlí oheň.', 'light-air-fire-3', { multP: .3, xs: [{ every: 2, at: 'aim', do: 'turret', m: .8, T: .18, dur: 4, model: 'fireball' }] }]),
  m2: S([
    F('Dvojitý presun', 'Presunúť sa môžeš dvakrát po sebe.', 'haste-royal-2', { chg: 1 }, CH, D(60)),
    F('Zrkadlový obraz', 'Na mieste odchodu ostane obraz, ktorý 5 s metá blesky.', 'link-blue-2', { xs: [{ at: 'start', do: 'turret', m: .8, T: .3, dur: 5, model: 'spark' }] }, D(60), ['Obraz strieľa tri iskry naraz', { tn: 2 }]),
    F('Živelná stopa', 'Presun je o 50 % dlhší a prejdená cesta za tebou vybuchne.', 'beam-magenta-2', { '*dist': 1.5, tb: 1 }, D(60), ['Stopa vybuchne dvakrát', { tb2: 1 }]),
  ], ['fire', 'cold', 'pois'], ['cd', 'wi', 'sh'], ['Medzi svetmi', 'Presun zastaví čas, skráti prebíjanie a na konci udrie vlna bleskov.', 'runes-magenta-3', { multP: .5, xs: [{ at: 'start', do: 'time', m: .8 }, { at: 'end', do: 'lwave', m: 1.6, r: 10 }] }]),
  m3: S([
    F('Mrazivá aura', 'Mráz okolo teba ostane ešte 5 s a ide s tebou.', 'fog-sky-2', { aura: 5, afz: .4 }, T(40), D(40)),
    F('Trojitá vlna', 'Za prvou vlnou prídu ešte dve.', 'air-burst-sky-3', { waves: 2 }, A(25), D(40)),
    F('Väzenie z ľadu', 'Okolo teba vyrastie ohrada. Nepriatelia vnútri dostávajú o 40 % vyššie poškodenie.', 'runes-blue-3', { fence: 1, vul: 40 }, ['Vnútri o ďalších 40 % vyššie poškodenie', { vul: 40 }], C(30)),
  ], ['fire', 'light', 'pois'], ['ar', 'cd', 'sh'], ['Koniec leta', 'Zamrzne všetko na dohľad a z oblohy padajú ľadové skaly.', 'ice-blue-3', { multP: .6, xs: [{ do: 'frost', m: 1.4, r: 16 }, { do: 'mwave', m: .8, n: 16 }] }]),
  m4: S([
    F('Trojzubec', 'Blesk vyrazí naraz na troch nepriateľov.', 'lightning-jade-2', { fork: 2 }, D(35), ['+3 preskoky', { n: 3 }]),
    F('Guľový blesk', 'Vypustíš pomalú guľu, ktorá metá blesky na všetko okolo.', 'light-blue-2', { orbl: 1 }, ['+2 projektily', { orbl: 2 }], D(40)),
    F('Hromozvod', 'Celá sila udrie do jediného cieľa: päťnásobné poškodenie a výbuch.', 'beam-royal-2', { '=n': 1, '*dm': 5, hx: 3 }, D(50), ['Bossom a elitám ešte o 60 % viac', { bd: 60 }]),
  ], ['fire', 'cold', 'pois'], ['dm', 'cr', 'vn'], ['Diov trón', 'Každý blesk privolá búrku nad cieľom.', 'lighting-sky-3', { multP: .3, sky: .6, xs: [{ at: 'aim', do: 'lwave', m: .8, r: 8 }] }]),
  m5: S([
    F('Meteorický roj', 'S meteorom dopadne ďalších desať menších.', 'fire-arrows-3', { xs: [{ at: 'aim', delay: .3, do: 'mwave', m: .28, n: 10 }] }, D(35), C(30)),
    F('Vyhynutie', 'Jediná obrovská skala: dopadne neskôr, no s trojnásobnou silou.', 'rock-royal-3', { '=n': 0, '*dm': 3, '*r': 1.6, delay: .3 }, D(50), A(25)),
    F('Slnečné väzenie', 'Miesto dopadu obklopí ohrada. Nepriatelia vnútri dostávajú o 40 % vyššie poškodenie a zem horí.', 'shielding-fire-2', { fence: 1, vul: 40, pool2: .1 }, ['Vnútri o ďalších 40 % vyššie poškodenie', { vul: 40 }], D(40)),
  ], ['cold', 'light', 'pois'], ['ar', 'cd', 'dc'], ['Pád slnka', 'Po dopade sa otvorí čierna diera a obloha sa zrúti v dvoch vlnách.', 'explosion-royal-3', { multP: .4, xs: [{ at: 'aim', delay: .9, do: 'vortex', m: .7, r: 9 }, { at: 'aim', delay: 1.2, do: 'mwave', m: .4, n: 14 }, { at: 'aim', delay: 2.6, do: 'mwave', m: .4, n: 14 }] }]),
  m6: S([
    F('Oko búrky', 'Búrka je o 50 % väčšia a vťahuje nepriateľov.', 'wind-magenta-2', { '*r': 1.5, vpl: 1 }, D(35), T(35)),
    F('Guľové blesky', 'Búrka vypúšťa gule, ktoré naháňajú nepriateľov.', 'light-eerie-2', { volp2: { do: 'hunt', m: 1.5, n: 6, model: 'spark' } }, D(35), C(25)),
    F('Prehriatie', 'Búrka trvá kratšie, ale bije dvakrát častejšie.', 'lighting-fire-3', { '*tick': .45, '*dur': .7 }, D(35), T(40)),
  ], ['fire', 'cold', 'pois'], ['du', 'cd', 'vn'], ['Hnev všetkých nebies', 'Búrku sprevádzajú meteority, vlny bleskov a trhliny naraz.', 'lightning-magenta-3', { multP: .5, volp2: { do: 'rift', type: 'fire', m: 1.6, n: 8 }, volp3: { do: 'mwave', type: 'fire', m: 1.6, n: 10 } }]),
  // ---------- Anubisov kňaz ----------
  n0: S([
    F('Trieštivé lebky', 'Lebka sa pri zásahu rozpadne na štyri kostené črepy.', 'needles-acid-2', { frag: 4 }, ['+3 črepy', { frag: 3 }], D(40)),
    F('Kolotoč lebiek', 'Lebky okolo teba krúžia a hryzú všetko, čoho sa dotknú.', 'horror-acid-3', { orb: 1, n: 2 }, N(2), D(40)),
    F('Nákaza', 'Otrava je dvakrát silnejšia a zabití občas vybuchnú.', 'fog-acid-3', { bl: 1, kx: 35 }, D(40), ['Lebky preletia cez dvoch ďalších', { pierce: 2 }]),
  ], ['fire', 'cold', 'phys'], ['dm', 'lh', 'dc'], ['Hlas Anubisa', 'Za každým výstrelom letí päť duší, ktoré si nájdu cieľ.', 'evil-eye-eerie-3', { multP: .6, xs: [{ do: 'souls', m: 1, n: 5 }] }]),
  n1: S([
    F('Kostený vejár', 'Vyletia o štyri oštepy viac.', 'needles-royal-2', { n: 4, '=spread': .16 }, D(35), N(2)),
    F('Vracajúce sa kosti', 'Oštep sa na konci letu otočí a zasiahne ešte raz.', 'slice-acid-2', { bmr: 1 }, D(40), ['Cestou späť majú dvojnásobné poškodenie', { bmd: 1 }]),
    F('Rebro Apofisa', 'Jeden obrovský oštep so štvornásobným poškodením.', 'beam-acid-2', { '=n': 1, '*dm': 4, '*pr': 2.4, psc: 2.4 }, D(50), ['Nepriatelia pod 30 % života dostanú trojnásobné poškodenie', { ex: .3 }]),
  ], ['fire', 'cold', 'pois'], ['dm', 'cr', 'kx'], ['Chrbtica sveta', 'Zo zeme vyrazia kosti do ôsmich strán.', 'beam-jade-2', { multP: .3, xs: [{ do: 'rift', m: .75, n: 8 }] }]),
  n2: S([
    F('Kostení lukostrelci', 'Kostlivci strieľajú na diaľku.', 'needles-acid-3', { mrg: 1, '*dm': 1.5 }, D(50), ['Strieľajú tri šípy naraz', { mrn: 2 }]),
    F('Kráľ kostlivcov', 'Namiesto zástupu povstane jeden obrovský kráľ so šesťnásobnou silou.', 'horror-eerie-2', { '=n': 1, '=max': 1, '*dm': 6, psc: 1.8, leg: 1 }, D(50), ['Dupne a omráči okolie', { stomper: 1 }]),
    F('Nestabilné kosti', 'Údery kostlivcov občas vybuchnú a po smrti vybuchnú vždy.', 'explosion-sky-2', { mbx: 3, mhx: .25 }, D(40), ['+2 kostlivci', { max: 2, n: 1 }]),
  ], ['fire', 'cold', 'pois'], ['mi', 'dm', 'vn'], ['Armáda Duatu', 'O štyroch kostlivcov viac, sú o 60 % silnejší a každý šíri vlnu moru.', 'horror-acid-3', { multP: .6, n: 2, max: 4, mpx: { do: 'nova', type: 'pois', m: 1, r: 3.5 } }]),
  n3: S([
    F('Morová stopa', 'Prechod je o 50 % dlhší a prejdená cesta za tebou vybuchne.', 'fog-acid-2', { '*dist': 1.5, tb: 1 }, D(60), ['Stopa vybuchne dvakrát', { tb2: 1 }]),
    F('Dvojitý prechod', 'Prejsť môžeš dvakrát po sebe.', 'haste-sky-3', { chg: 1 }, CH, ['Po použití +40 % poškodenie na 4 s', { aft: { dmg: 40 } }]),
    F('Hrobári', 'Pri odchode vstanú traja kostlivci.', 'link-eerie-2', { xs: [{ at: 'start', do: 'legion', m: .9, n: 3, dur: 10 }] }, X('Na konci vstanú ďalší dvaja', { at: 'end', do: 'legion', m: .9, n: 2, dur: 10 }), C(25)),
  ], ['fire', 'cold', 'phys'], ['cd', 'sh', 'wi'], ['Brána Duatu', 'Na začiatku aj na konci sa otvorí čierna diera a v cieli sa vyroja duše.', 'air-burst-jade-3', { multP: .5, xs: [{ at: 'start', do: 'vortex', m: 1.8, r: 8 }, { at: 'end', do: 'vortex', m: 1.8, r: 8 }, { at: 'end', do: 'souls', m: 1, n: 10 }] }]),
  n4: S([
    F('Vzkriesenie', 'Každé druhé použitie vzkriesi dvoch kostlivcov, ktorí za teba bojujú.', 'link-eerie-3', { xs: [{ every: 2, at: 'aim', do: 'legion', m: .5, n: 2, dur: 12 }] }, D(40), X('Vstanú ďalší dvaja', { every: 2, do: 'legion', m: .5, n: 2, dur: 12 })),
    F('Kostené črepiny', 'Z každého výbuchu sa rozletia kosti.', 'needles-sky-3', { cfx: { do: 'ring', m: .35, n: 8, model: 'bone' } }, D(40), A(25)),
    F('Morové hroby', 'Po výbuchu ostane na zemi jedové jazero.', 'fog-water-air-2', { pool: .18 }, D(40), ['Zasiahnutí dostávajú o 25 % vyššie poškodenie', { vn: 25 }]),
  ], ['fire', 'cold', 'phys'], ['dm', 'ar', 'kx'], ['Hekatomba', 'Každý výbuch sa zopakuje, omráči okolie a vypustí duše.', 'explosion-red-3', { multP: .3, again: .7, cfx2: { do: 'souls', m: .5, n: 4 } }]),
  n5: S([
    F('Hradba mŕtvych', 'Kliatbu obklopí ohrada z kostí. Nepriatelia vnútri dostávajú o ďalších 40 % vyššie poškodenie.', 'vines-acid-2', { fence: 1, vul: 40 }, ['Vnútri o ďalších 40 % vyššie poškodenie', { vul: 40 }], A(30)),
    F('Vysávanie duší', 'Kliatba ťa lieči za každého zasiahnutého nepriateľa.', 'heal-jade-2', { lh: .6 }, D(80), T(40)),
    F('Putujúca kliatba', 'Kliatba prenasleduje nepriateľov.', 'evil-eye-eerie-2', { fol: 5 }, D(80), ['Je rýchlejšia a zmrazuje', { fol: 4, afz: .5 }]),
  ], ['fire', 'cold', 'phys'], ['ar', 'du', 'cd'], ['Posledný súd', 'Do kliatby bijú blesky z podsvetia a nakoniec všetko pohltí čierna diera.', 'evil-eye-red-3', { multP: .8, xs: [{ at: 'aim', delay: .5, do: 'lwave', m: 5, r: 9 }, { at: 'aim', delay: 2, do: 'lwave', m: 5, r: 9 }, { at: 'aim', delay: 3, do: 'vortex', m: 6, r: 9 }] }]),
  n6: S([
    F('Kerberos', 'Strážca je väčší, o 80 % silnejší a chrlí oheň okolo seba.', 'fireball-acid-2', { '*dm': 1.8, psc: 1.35, mpx: { do: 'ring', type: 'fire', m: .5, n: 12 } }, D(40), T(40)),
    F('Dvojičky', 'Privoláš o jedného strážcu viac.', 'link-spirit-3', { n: 1, max: 1 }, D(40), ['Ešte jeden strážca', { n: 1, max: 1 }]),
    F('Mrazivý dych', 'Údery strážcu zmrazujú a okolo neho mrzne zem.', 'ice-jade-2', { mfz: .8, mpx: { do: 'nova', type: 'cold', m: .7, r: 5 } }, D(40), C(25)),
  ], ['fire', 'cold', 'light'], ['mi', 'du', 'dm'], ['Vláda podsvetia', 'Kým strážca žije, každé 2 s vyjdú duše a zem sa trhá.', 'beam-acid-3', { multP: .7, abuff: { T: 2, l: [{ do: 'souls', type: 'pois', m: 1.3, n: 8 }, { do: 'rift', type: 'pois', m: 1.2, n: 6 }] } }]),
};
// ---- vetvy pasívok: ku každej schopnosti dve po piatich uzloch, piaty je najsilnejší; s = tvar vetvy na obrazovke (výšky uzlov 0-1) ----
const st = (k) => [`Omráčenie dlhšie o ${String(k).replace('.', ',')} s`, { stun: k }], cr = (k) => [`+${k} % kritická šanca tejto schopnosti`, { crb: k }], kn = ['Silnejšie odhodenie', { knock: 1.5 }], od = ['+1 odraz', { ric: 1 }], gl = ['Zachytená rana vylieči o 1 % života viac', { gh: .01 }], hp = (k) => [`+${k} % poškodenie za každý minutý bod hnevu`, { hnp: k }];
const B = (name, desc, ico, mod, s, ...k) => ({ e: [name, desc, mod, ico], s, k });
const VETVY = {
  w0: [B('Zúrivý rytmus', 'Každý druhý úder pridá o bod hnevu viac.', 'haste-fire-3', { hng: 2 }, [.5, .15, .5, .85, .5], D(6), cr(3), D(6), cr(4)), B('Dobiť ležiaceho', 'Omráčení nepriatelia dostanú od úderu o 60 % vyššie poškodenie.', 'explosion-orange-1', { sd: 60 }, [.2, .2, .5, .8, .8], A(5), D(6), A(5), D(8))],
  w1: [B('Rozbitá dlažba', 'Zem v dráhe vlny sa 3 s trasie a zraňuje všetkých, čo na nej stoja.', 'rock-orange-2', { pool: .12 }, [.85, .6, .35, .6, .15], A(6), D(6), A(6), D(8)), B('Váha hnevu', 'Každý minutý bod hnevu pridá dupnutiu ešte 8 % poškodenia.', 'explosion-red-3', { hnp: 8 }, [.15, .5, .85, .5, .15], kn, D(6), hp(2), D(8))],
  w2: [B('Srdce krátera', 'V strede dopadu dostanú nepriatelia dvojnásobné poškodenie.', 'explosion-orange-3', { core: 1 }, [.8, .25, .15, .25, .8], A(6), st(.2), A(6), D(8)), B('Nenásytný', 'Po dopade ti ostanú dva body hnevu.', 'wild-orange-1', { hnk: 2 }, [.5, .8, .5, .2, .5], C(4), D(6), C(4), D(8))],
  w3: [B('Dych sopky', 'Zemetrasenie pridá dva body hnevu.', 'fireball-red-2', { hnk: 2 }, [.85, .85, .5, .15, .5], C(4), D(6), C(4), D(8)), B('Popraskané brnenia', 'Zasiahnutí dostávajú 4 s o 20 % vyššie poškodenie.', 'horror-red-1', { vn: 20 }, [.2, .5, .35, .65, .8], A(6), st(.2), A(6), st(.3))],
  w4: [B('Oko víru', 'Prvé štyri sekundy víru dostávaš o 25 % nižšie poškodenie.', 'wind-red-2', { aft2: { dr: 25 } }, [.5, .2, .35, .65, .8], T(8), D(6), T(8), D(8)), B('Rozkrútená oceľ', 'Čepele sekajú o 20 % rýchlejšie.', 'slice-spirit-2', { '*tick': .83 }, [.8, .5, .15, .5, .2], A(5), cr(3), A(5), cr(4))],
  w5: [B('Vôňa krvi', 'Pokrik pridá aj 8 % kritickú šancu a kradnutie života.', 'enchant-red-2', { bag2: { crit: 8, ls: 1.5 } }, [.2, .65, .2, .65, .2], T(8), D(6), T(8), T(10)), B('Ohlušujúci rev', 'Pokrik omráči okolie na 1,5 s.', 'air-burst-air-3', { stun: 1.5 }, [.85, .5, .5, .5, .15], C(4), A(8), C(4), A(10))],
  w6: [B('Tieň kolosa', 'Titan má o 25 % väčšiu oblasť účinku všetkých schopností.', 'rock-royal-3', { bag2: { aoe: 25 } }, [.5, .5, .15, .15, .6], T(6), D(8), T(6), D(10)), B('Krok cez hory', 'Titan je o 20 % rýchlejší a útočí o 15 % rýchlejšie.', 'haste-sky-1', { bag2: { ms: 20, as: 15 } }, [.15, .45, .75, .45, .85], C(4), A(8), C(4), C(5))],
  w7: [B('Nekonečný odraz', 'Každý odraz je o ďalších 10 % silnejší.', 'wind-sky-3', { ricd: .1 }, [.8, .2, .7, .3, .5], od, D(6), od, D(8)), B('Verný štít', 'Keď sa ti štít vráti do ruky, vylieči 4 % života.', 'heal-jade-1', { shl: .04 }, [.15, .3, .5, .7, .85], C(4), cr(3), C(4), st(.3))],
  w8: [B('Protiúder', 'Po použití máš 4 s o 40 % vyššie poškodenie.', 'slice-orange-3', { aft: { dmg: 40 } }, [.5, .15, .15, .5, .85], T(10), gl, T(10), gl), B('Uväznená sila', 'Zachytená sila posilní výbuch o polovicu viac.', 'light-air-fire-2', { absk: .5 }, [.85, .5, .2, .2, .5], A(6), D(6), A(6), D(8))],
  w9: [B('Bohatý úlovok', 'Sieť pridá dva body hnevu navyše.', 'wild-orange-1', { hnn: 2 }, [.2, .5, .8, .5, .2], C(4), D(6), C(4), D(8)), B('Olovené závažia', 'Spútaní dostávajú 4 s o 25 % vyššie poškodenie.', 'horror-red-1', { vn: 25 }, [.8, .3, .8, .3, .6], T(8), A(6), T(8), A(8))],
  w10: [B('Palec dolu', 'Nepriatelia pod 20 % života dostanú trojnásobné poškodenie.', 'evil-eye-red-3', { ex: .2 }, [.15, .15, .5, .85, .85], D(6), cr(4), D(6), cr(5)), B('Pocta víťazovi', 'Zabitie popravou vylieči 8 % života.', 'heal-jade-2', { zh: .08 }, [.85, .7, .5, .3, .15], C(4), hp(2), C(4), hp(3))],
  w11: [B('Rev tribún', 'V kruhu pribúda hnev o 40 % rýchlejšie.', 'air-burst-air-3', { '*hnt': .6 }, [.5, .2, .8, .2, .5], T(8), D(6), T(8), D(8)), B('Žiadny únik', 'Plamene na okraji zraňujú dvakrát viac.', 'fireball-red-3', { okr: 1 }, [.3, .7, .3, .7, .5], D(6), A(5), D(6), A(8))],
};
Object.assign(TREE, stromyTried({ S, F, D, A, C, T, N, X })); Object.assign(VETVY, vetvyTried({ B, D, A, C, T, st, cr }));
for (const k in VETVY) TREE[k].ch = VETVY[k];
// ikony samotných schopností; '@' = miniatúra z 3D modelu
export const SKICO = {
  w0: 'enchant-orange-2', w1: 'rock-plain-3', w2: 'air-burst-air-1', w3: 'rock-orange-3', w4: 'air-burst-air-3', w5: 'light-air-fire-2', w6: '@titan', w7: 'protect-sky-1', w8: 'shielding-fire-2', w9: '@siet', w10: 'slice-orange-3', w11: 'fireball-red-3',
  r0: 'needles-royal-3', r1: 'fire-arrows-jade-3', r2: 'wind-sky-3', r3: 'ice-blue-3', r4: 'fire-arrows-3', r5: 'horror-acid-3', r6: '@wolf',
  m0: 'lightning-orange-2', m1: 'fireball-red-3', m2: 'runes-magenta-2', m3: 'ice-sky-3', m4: 'lightning-blue-3', m5: 'rock-royal-3', m6: 'lighting-royal-3',
  n0: 'fog-acid-3', n1: 'beam-acid-3', n2: '@skel', n3: 'link-eerie-3', n4: 'explosion-magenta-3', n5: 'evil-eye-eerie-3', n6: '@guard', ...IKONY_TRIED,
};

// ---- stav stromu hrdinu ----
export const EMPTY = () => ({ f: -1, u: [0, 0, 0], e: -1, b: [0, 0, 0], p: [0, 0, 0], x: 0, c: [0, 0] }); // f/e = zapnuté, u = 0 nič, 1 podoba, 2–3 vylepšenia
export const COST = { f: 1, u1: 1, u2: 2, e: 1, p: 1, x: 5, c: (v) => v > 3 ? 2 : 1 }, PMAX = 5, XR = 15, XP_ = 10;
export const spent = (t) => t.u.reduce((a, v) => a + [0, 1, 2, 4][v], 0) + t.b.reduce((a, v) => a + v, 0) + t.p.reduce((a, v) => a + v, 0) + (t.x ? COST.x : 0) + (t.c || []).reduce((a, v) => a + v + (v > 4 ? 1 : 0), 0);
export const tpAll = (h) => h.lvl - 1 + (h.again ? 90 : Math.min(5, h.ng || 0) * 15 + (h.done || []).length); // bod za úroveň a za každého boha
export const tpFree = (h) => { let n = tpAll(h) - klSpent(h) - sjSpent(h); for (const k in h.tr || {}) n -= spent(h.tr[k]); return n; };
// všetky úpravy, ktoré strom dáva schopnosti
export const ER = 5; // živel potrebuje celkovú úroveň 5, vrchol XR
export const live = (n, r) => n === 'e' ? r >= ER : n === 'x' ? r >= XR : true;
export function mods(id, t, r = 99) {
  const Q = TREE[id], l = []; if (!t || !Q) return l; if (t.f >= 0 && t.u[t.f]) { const f = Q.f[t.f]; l.push(f.mod); for (let k = 1; k < t.u[t.f]; k++) l.push(f.up[k - 1][1]); }
  if (t.e >= 0 && t.b[t.e] && live('e', r)) l.push({ el: Q.el[t.e] }); t.p.forEach((v, k) => { if (v) { const P = PAS[Q.pas[k]]; l.push(P[4](Math.round(P[3] * v * 100) / 100)); } }); if (Q.ch && t.c) Q.ch.forEach((B, k) => { for (let j = 0; j < (t.c[k] || 0); j++) l.push(j < 4 ? B.k[j][1] : B.e[2]); }); if (t.x && live('x', r)) l.push(Q.ult.mod); return l;
}
const BAGS = ['aft', 'aft2', 'bag2', 'rel', 'krel'];
export function applyMods(s, l) {
  const mul = {}, set = {}; for (const m of l) for (const k in m) { const v = m[k]; if (k === 'xs') s.xs = [...(s.xs || []), ...v]; else if (k[0] === '*') mul[k.slice(1)] = (mul[k.slice(1)] || 1) * v; else if (k[0] === '=') set[k.slice(1)] = v; else if (BAGS.includes(k)) { s[k] = { ...(s[k] || {}) }; for (const q in v) s[k][q] = (s[k][q] || 0) + v[q]; } else if (typeof v === 'number') s[k] = (s[k] || 0) + v; else s[k] = v; }
  s._mul = mul; s._set = set; return s;
}
