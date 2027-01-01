// created by Samuel 24.12.2026
// edited by Samuel 31.12.2026
import { LOOKS, TOWNS } from './looks.js'; import { Tr, LANG, dec } from './jazyk.js'; import { outer } from './hviezdy.js';
// ===== Všetky herné dáta =====
export const TITLE = 'Súmrak Panteónov';

// ---- Štatistiky ----
export const STATS = {
  dmg: ['zvýšené poškodenie', 1], phys: ['fyzické poškodenie', 1], fire: ['ohnivé poškodenie', 1], cold: ['ľadové poškodenie', 1],
  light: ['bleskové poškodenie', 1], pois: ['jedové poškodenie', 1], add: ['pridané poškodenie zbrane', 0], crit: ['šanca na kritický zásah', 1], critd: ['kritické poškodenie', 1],
  as: ['rýchlosť útoku a kúzlenia', 1], hp: ['maximálny život', 0], hpp: ['maximálny život', 1], mp: ['maximálna mana', 0], mpp: ['maximálna mana', 1],
  hpr: ['regenerácia života za s', 0], mpr: ['regenerácia many za s', 0], arm: ['brnenie', 0], armp: ['brnenie', 1], res: ['všetky odolnosti', 1],
  rfire: ['odolnosť voči ohňu', 1], rcold: ['odolnosť voči ľadu', 1], rlight: ['odolnosť voči blesku', 1], rpois: ['odolnosť voči jedu', 1],
  ms: ['rýchlosť pohybu', 1], ls: ['kradnutie života', 1], hok: ['život za zabitie', 0], cdr: ['skrátenie prebíjania', 1], aoe: ['oblasť účinku', 1],
  mf: ['šanca na lepšiu korisť', 1], gf: ['nájdené zlato', 1], evade: ['šanca uhnúť sa', 1], thorns: ['odrazené poškodenie', 1], proj: ['projektil navyše', 0],
  sk: ['ku všetkým schopnostiam', 0], bossd: ['poškodenie bossom', 1], dr: ['znížené prijaté poškodenie', 1], minion: ['poškodenie privolaných', 1],
  flask: ['účinok fľaštičiek', 1], rollcd: ['rýchlejší úskok', 1], xp: ['získané skúsenosti', 1],
  lowd: ['poškodenie nepriateľom pod 35 % života', 1], fulld: ['poškodenie nepriateľom, ktorí majú aspoň 90 % života', 1], ccd: ['poškodenie omráčeným, zmrazeným a spomaleným', 1], near: ['poškodenie zblízka', 1], far: ['poškodenie na diaľku', 1],
  packd: ['poškodenie, keď sú pri tebe aspoň štyria nepriatelia', 1], wound: ['poškodenie, keď máš menej ako 40 % života', 1], eld: ['poškodenie elitným nepriateľom', 1], dotd: ['poškodenie horením, jedom a krvácaním', 1],
  lowdr: ['znížené poškodenie, keď máš menej ako 40 % života', 1], bossdr: ['znížené poškodenie od bossov', 1], mok: ['mana za zabitie', 0], wind: ['druhý dych: prežiješ smrteľný úder (raz za 60 s)', 0],
};
// projektily sa hre započítajú len celé, úrovne schopností na dve desatinné miesta
export const statText = (k, v) => { const s = STATS[k]; return `${v >= 0 ? '+' : ''}${dec(k === 'proj' ? Math.round(v) : k === 'sk' ? Math.round(v * 100) / 100 : Math.abs(v) >= 100 ? Math.round(v) : s[1] || Number.isInteger(v) ? Math.round(v * 10) / 10 : v.toFixed(1))}${s[1] ? LANG === 'en' ? '%' : ' %' : ''} ${Tr(s[0])}`; };
export const TYPES = { phys: ['Fyzické', '#e8dcc0'], fire: ['Oheň', '#ff7a2a'], cold: ['Ľad', '#7fd4ff'], light: ['Blesk', '#ffe95a'], pois: ['Jed', '#8fe04a'] };

// ---- Triedy a schopnosti ----
// k = druh: melee, proj, dash, nova, target, spin, buff, summon, trap, chain, corpse, curse, volley
const S = (id, name, ico, lvl, cost, cd, mult, type, k, desc, p = {}, up = []) => ({ id, name, ico, lvl, cost, cd, mult, type, k, desc, up, ...p });
export const CLASSES = {
  war: {
    name: 'Gladiátor', sv: 2, res: 'Zúrivosť', desc: 'Majster arény. Bojuje zblízka, vydrží najviac a drví celé zástupy.', wpn: 'sword', hp: 1.3, mp: 0.9, arm: 1.4, range: 2.6,
    col: { skin: 0xc68a5e, cloth: 0x8c1f1f, metal: 0xc9a24a },
    skills: [
      S('w0', 'Úder', '⚔️', 1, -5, 0, 1.2, 'phys', 'melee', 'Rýchly úder. Dopĺňa zúrivosť a každý zásah pridá bod hnevu.', { arc: 1.5, range: 2.9, t: .42 }, [[5, 'Širší oblúk', { arc: .7 }], [10, '+35 % poškodenie', { multP: .35 }], [15, 'Každý tretí úder vyšle tlakovú vlnu', { x15: { every: 3, do: 'wave', m: .9 } }], [20, 'Päsť Titana: každý štvrtý úder je obrovské dupnutie, ktoré omráči všetko okolo', { x20: { every: 4, do: 'stomp', m: 1.7, r: 6.5 } }]]),
      S('w1', 'Drvivé dupnutie', '🦶', 1, 9, 1.8, 2.2, 'phys', 'dupot', 'Dupneš a pred teba sa vyvalí tlaková vlna, ktorá odhodí celý zástup. Minie hnev: za každý bod je silnejšia a siaha ďalej.', { arc: 1.75, r: 6.4, t: .5, knock: 5, hs: 1 }, [[5, 'Zasiahnutých omráči na 0,8 s', { stun: .8 }], [10, 'Dosah +25 %', { r: 1.6 }], [15, '+40 % poškodenie a mohutné odhodenie', { multP: .4, knock: 3 }], [20, 'Rozpoltenie sveta: každé druhé dupnutie roztrhne zem do šiestich strán', { x20: { every: 2, do: 'rift', type: 'fire', m: .75, n: 6 } }]]),
      S('w2', 'Skok do davu', '🦘', 3, 10, 5, 2.4, 'phys', 'skok', 'Vysoko vyskočíš, preletíš ponad nepriateľov a dopadom vyrazíš do zeme kráter. Minie hnev: za každý bod je dopad silnejší a širší.', { dist: 11, t: .16, stun: .8, r: 3.7, hs: 1 }, [[5, 'Prebíjanie −1,5 s', { cd: -1.5 }], [10, 'Po dopade sa rozbehne druhá tlaková vlna', { lw: 1 }], [15, 'Kráter ostane 4 s horieť', { pool: .09 }], [20, 'Skok Minotaura: po dopade obrovské dupnutie s tlakovou vlnou', { x20: { at: 'end', do: 'stomp', m: 1.4, r: 8 } }]]),
      S('w3', 'Zemetrasenie', '🌋', 6, 18, 6, 3.1, 'fire', 'nova', 'Úder o zem zapáli a omráči všetko okolo.', { r: 5.5, t: .6, stun: 1.2 }, [[5, 'Oblasť +30 %', { r: 1.7 }], [10, 'Druhá vlna otrasov', { waves: 1 }], [15, 'Zem ostane 4 s horieť', { pool: .09 }], [20, 'Kataklizma: ďalšie dve vlny otrasov a dážď meteoritov', { waves: 2, x20: { do: 'mwave', m: .55, n: 12 } }]]),
      S('w4', 'Vír čepelí', '🌀', 10, 22, 7, .78, 'phys', 'spin', 'Točíš sa a sekáš všetko okolo. Počas víru sa môžeš hýbať.', { r: 3.3, dur: 3, tick: .22, t: .1 }, [[5, '+1 s trvanie', { dur: 1 }], [10, 'Lieči pri zásahu', { leech: .03 }], [15, 'Vťahuje nepriateľov, oblasť +20 %', { vac: 1, r: .7 }], [20, 'Tornádo čepelí: z víru lietajú čepele do všetkých strán', { blades: 1 }]]),
      S('w5', 'Vojnový pokrik', '📯', 14, 20, 16, 1.2, 'phys', 'buff', 'Posilní poškodenie a obranu, odhodí nepriateľov a naplní hnev až po okraj.', { hnf: 1, dur: 9, r: 6, t: .35, bag: { dmg: 35, dr: 20, as: 10 }, knock: 7 }, [[5, '+4 s trvanie', { dur: 4 }], [10, 'Obnoví 25 % života', { heal: .25 }], [15, 'Pridá +15 % kritickú šancu a kradnutie života', { bag2: { crit: 15, ls: 2.5 } }], [20, 'Pokrik bohov: povolá štyroch prízračných legionárov', { x20: { do: 'legion', unit: 'legion', n: 4, m: 1.1, dur: 15 } }]]),
      S('w6', 'Hnev Titanov', '🗿', 20, 40, 45, 5, 'light', 'buff', 'Premeníš sa na Titana: obrovský, zúrivý, údery vysielajú rázové vlny a hnev nevyprchá.', { dur: 12, r: 8, t: .7, bag: { dmg: 60, dr: 30, as: 20 }, titan: 1, stun: 1.5 }, [[5, '+4 s trvanie', { dur: 4 }], [10, 'Prebíjanie −12 s', { cd: -12 }], [15, '+5 s trvanie a +30 % poškodenie', { dur: 5, bag2: { dmg: 30 } }], [20, 'Titanomachia: počas premeny každé 2 s dupneš a z neba bijú blesky', { pulse: { T: 2, l: [{ do: 'stomp', type: 'phys', m: .45, r: 7 }, { do: 'lwave', type: 'light', m: .35, r: 10 }] } }]]),
      S('w7', 'Hod štítom', '🛡️', 8, 12, 4.5, 2.4, 'phys', 'stit', 'Hodíš štít, ktorý skáče z nepriateľa na nepriateľa a vráti sa ti do ruky. Minie hnev: za každý bod sa odrazí ešte raz.', { t: .4, speed: 21, n: 1, ric: 3, hs: 1 }, [[5, '+2 odrazy', { ric: 2 }], [10, 'Zasiahnutých omráči na 1 s', { stun: 1 }], [15, 'Každý odraz je o 12 % silnejší', { ricd: .12 }], [20, 'Aegida: prvé štyri zásahy vyvolajú tlakovú vlnu', { hx: 2.6 }]]),
      S('w8', 'Odveta', '🔰', 12, 14, 9, 3.4, 'phys', 'odveta', 'Zdvihneš štít a zachytíš tri štvrtiny každej rany. Po pustení sa zachytená sila vráti výbuchom. Každá zachytená rana pridá bod hnevu, výbuch hnev minie.', { t: .12, dur: 1.8, r: 5.2, blk: .75 }, [[5, 'Štít zachytí 90 % rany', { blk: .15 }], [10, 'Každá zachytená rana vylieči 3 % života', { gh: .03 }], [15, 'Oblasť +30 %', { r: 1.6 }], [20, 'Hnev Achilla: po výbuchu 5 s +50 % poškodenie a o 20 % nižšie prijaté poškodenie', { rel: { dmg: 50, dr: 20 } }]]),
      S('w9', 'Sieť', '🕸️', 5, 10, 8, 1.3, 'phys', 'siet', 'Hodíš ťažkú sieť, ktorá spúta celú skupinu a pritiahne ju k tebe. Za ulovených pribudne hnev. Skok, dupnutie a iné rany potom trafia všetkých naraz.', { t: .45, dist: 11, r: 3.4, dur: 1.7 }, [[5, 'Spútanie dlhšie o 0,6 s', { dur: .6 }], [10, 'Sieť je o 25 % väčšia', { r: .85 }], [15, 'Spútaní dostávajú 4 s o 20 % vyššie poškodenie', { vn: 20 }], [20, 'Sieť Skylly: na mieste dopadu sa otvorí vír, ktorý vťahuje celé okolie', { x20: { at: 'aim', do: 'vortex', m: 1, r: 8 } }]]),
      S('w10', 'Poprava', '🪓', 16, 14, 6, 9.5, 'phys', 'poprava', 'Jeden ťažký úder na jedného nepriateľa. Čím menej života mu ostáva, tým viac ho zraní, až do dva a pol násobku. Minie všetok hnev.', { t: .62, range: 3.6, r: 2.4, hnp: 6, hs: 1 }, [[5, '+30 % poškodenie', { multP: .3 }], [10, 'Zabitie vráti dva body hnevu', { hnz: 2 }], [15, 'Prebíjanie −1,5 s', { cd: -1.5 }], [20, 'Posledný výkrik: popravený vybuchne a zraní okolie', { kx: 100 }]]),
      S('w11', 'Kruh arény', '🔥', 18, 22, 20, 1.6, 'fire', 'kruh', 'Okolo teba vyšľahne ohnivý kruh. Kto je vnútri, neutečie, a plamene pália každého, kto sa k nim priblíži. Kým v kruhu stojíš, sám pribúda hnev.', { t: .5, r: 6.2, dur: 6, hnt: 1.2 }, [[5, '+2 s trvanie', { dur: 2 }], [10, 'Prebíjanie −4 s', { cd: -4 }], [15, 'Nepriatelia vnútri dostávajú o 20 % vyššie poškodenie', { vul: 20 }], [20, 'Výzva bohom: zem sa roztrhne do ôsmich strán', { x20: { do: 'rift', m: .9, n: 8 } }]]),
    ],
  },
  ran: {
    name: 'Lovkyňa', sv: 1, res: 'Sústredenie', desc: 'Strelkyňa z rádu Artemis. Rýchla, smrtiaca na diaľku, kladie pasce.', wpn: 'bow', hp: 1.0, mp: 1.0, arm: 1, range: 15,
    col: { skin: 0xd9a179, cloth: 0x2f6b3c, metal: 0x9c7a3a },
    skills: [
      S('r0', 'Strela', '🏹', 1, -4, 0, .95, 'phys', 'proj', 'Presná strela. Dopĺňa sústredenie.', { n: 1, speed: 27, t: .42, model: 'arrow' }, [[5, '+1 šíp', { n: 1 }], [10, 'Prierazné šípy', { pierce: 2 }], [15, '+1 šíp', { n: 1 }], [20, 'Hnev Artemis: každý piaty výstrel zasype cieľ dažďom šípov', { x20: { every: 5, at: 'aim', do: 'rain', m: .75, r: 4.5 } }]]),
      S('r1', 'Vejár šípov', '🎯', 1, 9, 0, .68, 'phys', 'proj', 'Vystrelí vejár šípov naraz.', { n: 5, spread: .16, speed: 25, t: .52, model: 'arrow' }, [[5, '+2 šípy', { n: 2 }], [10, 'Prieraz +1', { pierce: 1 }], [15, '+3 šípy', { n: 3 }], [20, 'Hviezdny vejár: každý tretí výstrel vyletí do všetkých strán', { x20: { every: 3, do: 'ring', m: 1.1, n: 26, model: 'arrow' } }]]),
      S('r2', 'Tieňový skok', '🦊', 3, 8, 4, 1.5, 'cold', 'dash', 'Bleskový presun, ktorý za sebou nechá mrazivý výbuch.', { dist: 10, t: .22, r: 2.6, startNova: 1, inv: 1 }, [[5, 'Prebíjanie −1,5 s', { cd: -1.5 }], [10, 'Výbuch aj na konci', { endNova: 1 }], [15, 'Po skoku +25 % rýchlosť a +15 % poškodenie na 4 s', { after: { ms: 25, as: 25, dmg: 15 } }], [20, 'Zimný slnovrat: na konci skoku zamrzne celé okolie', { x20: { at: 'end', do: 'frost', m: 1.6, r: 10 } }]]),
      S('r3', 'Ľadový prieraz', '❄️', 6, 14, 2, 2.9, 'cold', 'proj', 'Obrovský šíp prerazí všetkých a spomalí ich.', { n: 1, speed: 32, pierce: 99, t: .6, model: 'icearrow', pr: 1 }, [[5, '+1 šíp', { n: 1, spread: .2 }], [10, 'Prebíjanie −1 s', { cd: -1 }], [15, 'Zásah zmrazí na 1,2 s, +30 % poškodenie', { fz: 1.2, multP: .3 }], [20, 'Dych zimy: za šípom vyrazia zo zeme ľadové hroty', { x20: { do: 'lane', m: .75 } }]]),
      S('r4', 'Dážď šípov', '🌧️', 10, 20, 6, .62, 'phys', 'target', 'Na cieľ prší záplava šípov. Keď je nablízku korisť, dážď ide za ňou.', { kor: 3.2, r: 4.6, dur: 3.2, tick: .25, t: .45, fxk: 'rain' }, [[5, 'Oblasť +25 %', { r: 1.2 }], [10, '+1,5 s trvanie', { dur: 1.5 }], [15, '+30 % poškodenie a zem pod dažďom horí', { multP: .3, pool: .12 }], [20, 'Nebo plné šípov: naraz prší na troch miestach', { rains: 2 }]]),
      S('r5', 'Hydrine čeľuste', '🐍', 14, 16, 8, 1.0, 'pois', 'trap', 'Tri železné čeľuste. Kto do nich stúpi, toho chytia, nechajú na ňom tri stopy a vypustia jedovatý mrak.', { celu: 1.6, n: 3, r: 3.6, dur: 4, t: .35 }, [[5, '+1 pasca', { n: 1 }], [10, 'Oblasť +35 %', { r: 1.3 }], [15, '+2 pasce', { n: 2 }], [20, 'Hlavy hydry: z každej pasce vyletí päť jedovatých lebiek', { heads: 5 }]]),
      S('r6', 'Artemidina svorka', '🐺', 20, 40, 40, 1.2, 'phys', 'summon', 'Privolá tri strieborné vlky. Najprv idú po koristi a zraňujú ju o štvrtinu viac.', { unit: 'wolf', n: 3, max: 3, dur: 22, t: .6 }, [[5, '+1 vlk', { n: 1, max: 1 }], [10, '+8 s trvanie', { dur: 8 }], [15, '+2 vlci', { n: 2, max: 2 }], [20, 'Divý hon: obrovskí vlci zasahujú celé okolie a pri privolaní udrie mesačná búrka', { leg: 1, multP: .5, x20: { do: 'lwave', type: 'cold', m: 1.5, r: 11 } }]]),
      S('r7', 'Sokol', '🦅', 5, 12, 6, 4.2, 'phys', 'sokol', 'Na korisť sa z výšky vrhne sokol a potom udrie ešte dvoch nepriateľov nablízku. Stopy na zasiahnutých sa minú a rana je o to silnejšia.', { t: .45, ut: 3, range: 16, hs: 1 }, [[5, '+1 úder', { ut: 1 }], [10, 'Prebíjanie −1,5 s', { cd: -1.5 }], [15, 'Údery omráčia na 0,8 s', { stun: .8 }], [20, 'Oko Hora: z miesta útoku vyletí dvanásť pierok ostrých ako šípy', { x20: { at: 'aim', do: 'ring', m: .5, n: 12, model: 'arrow' } }]]),
      S('r8', 'Spoločný povraz', '🪢', 8, 12, 10, 1.4, 'phys', 'puto', 'Šíp s povrazom zviaže až päť nepriateľov. Pätinu rany, ktorú dostane jeden, dostanú aj všetci ostatní.', { t: .5, n: 5, r: 6, dur: 6, zd: .2 }, [[5, '+2 zviazaní', { n: 2 }], [10, '+2 s trvanie', { dur: 2 }], [15, 'Zviazaní cítia tretinu každej rany', { zd: .1 }], [20, 'Uzol osudu: pri zviazaní vtiahne vír celé okolie', { x20: { at: 'aim', do: 'vortex', m: 1, r: 7 } }]]),
      S('r9', 'Číhanie', '🌫️', 12, 10, 14, 1.4, 'phys', 'cihanie', 'Zmizneš v dyme a nepriatelia ťa na 3 s stratia z očí. Prvá rana z úkrytu zraní o 120 % viac a hneď nechá na koristi všetky stopy.', { t: .3, r: 3.6, dur: 3, cb: 1.2 }, [[5, '+1 s trvanie', { dur: 1 }], [10, 'Prebíjanie −3 s', { cd: -3 }], [15, 'Rana z úkrytu zraní o ďalších 60 % viac', { cb: .6 }], [20, 'Tieň Artemis: na mieste zmiznutia ostane dvojník, ktorý 5 s strieľa', { x20: { do: 'turret', m: .6, T: .3, dur: 5, model: 'arrow' } }]]),
      S('r10', 'Smrtiaca strela', '💘', 16, 18, 7, 8.5, 'phys', 'proj', 'Dlho mierená strela, ktorá prerazí až troch nepriateľov. Na každom minie stopy a je o to silnejšia.', { n: 1, jed: 1, speed: 46, pierce: 2, t: .95, model: 'arrow', pr: .75, psc: 1.9, hs: 1 }, [[5, '+30 % poškodenie', { multP: .3 }], [10, 'Mierenie je o 25 % rýchlejšie', { t: -.24 }], [15, 'Prebíjanie −2 s', { cd: -2 }], [20, 'Koniec lovu: nepriatelia pod 30 % života dostanú trojnásobné poškodenie', { ex: .3 }]]),
      S('r11', 'Mesačný revír', '🌙', 18, 24, 20, 1.1, 'cold', 'revir', 'Mesiac osvetlí časť lesa. Kto je vo svetle, spomalí a každú sekundu na ňom pribudne stopa. Ty v ňom strieľaš o 15 % rýchlejšie.', { t: .5, r: 6.4, dur: 7 }, [[5, '+2 s trvanie', { dur: 2 }], [10, 'Prebíjanie −4 s', { cd: -4 }], [15, 'Oblasť +25 %', { r: 1.6 }], [20, 'Spln: do svetla udrú tri vlny mesačných bleskov', { x20: { at: 'aim', do: 'lwave', m: 3, r: 7 } }]]),
    ],
  },
  mag: {
    name: 'Mág Heliopolu', sv: 1, res: 'Mana', desc: 'Živly na povel. Krehké telo, no kúzla menia bojisko na popol.', wpn: 'staff', hp: .9, mp: 1.5, arm: .8, range: 14,
    col: { skin: 0x9b6a45, cloth: 0x27408c, metal: 0xe0b84c },
    skills: [
      S('m0', 'Iskra', '✨', 1, -4, 0, .95, 'light', 'proj', 'Iskra, ktorá sama vyhľadáva cieľ. Dopĺňa manu.', { n: 1, speed: 20, t: .42, model: 'spark', home: 3 }, [[5, '+1 iskra', { n: 1, spread: .25 }], [10, '+35 % poškodenie', { multP: .35 }], [15, '+1 iskra', { n: 1 }], [20, 'Kráľovská iskra: každý štvrtý výstrel vypustí reťazový blesk cez desať cieľov', { x20: { every: 4, at: 'aim', do: 'chain', m: 1.3, n: 10 } }]]),
      S('m1', 'Ohnivá guľa', '🔥', 1, 11, 0, 1.55, 'fire', 'proj', 'Vybuchne pri náraze a podpáli okolie.', { n: 1, speed: 19, t: .5, model: 'fireball', explode: 2.9 }, [[5, 'Výbuch +25 %', { explode: .75 }], [10, '+1 guľa', { n: 1, spread: .25 }], [15, 'Po výbuchu ostane horiaca zem', { pool: .16 }], [20, 'Srdce slnka: každá guľa sa po výbuchu rozpadne na šesť ďalších', { split: 6 }]]),
      S('m2', 'Teleport', '🌌', 3, 12, 4, 1.4, 'light', 'dash', 'Okamžitý presun s bleskovým výbojom na konci.', { dist: 11, t: .16, r: 3, endNova: 1, blink: 1, inv: 1 }, [[5, 'Prebíjanie −1,5 s', { cd: -1.5 }], [10, 'Výboj aj na začiatku', { startNova: 1 }], [15, 'Výboj omráči na 1,2 s a +40 % poškodenie', { multP: .4, st: 1.2 }], [20, 'Trhlina v priestore: na mieste odchodu ostane čierna diera', { x20: { at: 'start', do: 'vortex', m: 1.4, r: 8 } }]]),
      S('m3', 'Ľadová nova', '🧊', 6, 16, 5, 2.3, 'cold', 'nova', 'Zmrazí všetkých okolo teba a zem ostane pokrytá ľadom, ktorý ďalej zraňuje.', { lad: .05, r: 6, t: .4, freeze: 1.6 }, [[5, 'Oblasť +25 %', { r: 1.5 }], [10, '+1 s zmrazenie', { freeze: 1 }], [15, 'Do strán vyletia ľadové črepy', { x15: { do: 'ring', m: .5, n: 14 } }], [20, 'Doba ľadová: o chvíľu zamrzne všetko na dohľad', { x20: { delay: .5, do: 'frost', m: 1.2, r: 15 } }]]),
      S('m4', 'Reťazový blesk', '⚡', 10, 15, 0, 1.35, 'light', 'chain', 'Blesk preskakuje medzi nepriateľmi.', { n: 5, t: .5, range: 14 }, [[5, '+3 preskoky', { n: 3 }], [10, '+30 % poškodenie', { multP: .3 }], [15, '+4 preskoky', { n: 4 }], [20, 'Diov hnev: na každý zasiahnutý cieľ udrie blesk z neba', { sky: .35 }]]),
      S('m5', 'Meteor', '☄️', 14, 28, 8, 6, 'fire', 'target', 'Po krátkej chvíli dopadne na cieľ horiaca skala. Minie súzvuk: za každý bod je silnejšia a širšia.', { hs: 1, r: 4.4, delay: .8, t: .5, fxk: 'meteor', burnPool: 1 }, [[5, 'Prebíjanie −2 s', { cd: -2 }], [10, 'Padnú tri meteory', { n: 2 }], [15, '+2 meteory', { n: 2 }], [20, 'Apokalypsa: za prvým meteorom príde vlna ďalších štrnástich', { x20: { at: 'aim', delay: .5, do: 'mwave', m: .4, n: 14, r: 3.2 } }]]),
      S('m6', 'Búrka Amona', '🌩️', 20, 45, 40, 1.9, 'light', 'volley', 'Okolo teba zúri búrka. Striedavo z nej bije blesk, oheň a ľad, preto sa živly spájajú samy.', { strd: 1, dur: 9, tick: .16, r: 11, t: .5, mode: 'storm' }, [[5, '+3 s trvanie', { dur: 3 }], [10, 'Prebíjanie −10 s', { cd: -10 }], [15, '+3 s trvanie, oblasť +20 %', { dur: 3, r: 2.2 }], [20, 'Súdny deň: búrka každé 2 s vyšle vlnu bleskov a meteority', { volp: [{ do: 'lwave', m: 1.1, r: 11 }, { do: 'mwave', type: 'fire', m: 1.3, n: 6 }] }]]),
      S('m7', 'Dych zimy', '🌬️', 5, 14, 5, .62, 'cold', 'dych', 'Vydýchneš pred seba ľadový vietor, ktorý môžeš otáčať. Kto v ňom ostane do konca, zamrzne.', { t: .25, r: 7.5, arc: 1.05, dur: 1.3, tick: .16 }, [[5, '+0,5 s trvanie', { dur: .5 }], [10, 'Dosah +20 %', { r: 1.5 }], [15, 'Zmrazí o 1 s dlhšie', { dfz: 1 }], [20, 'Severák: na konci sa pred tebou otvorí ľadová priepasť', { x20: { at: 'aim', delay: 1, do: 'frost', m: 2.5, r: 7 } }]]),
      S('m8', 'Ohnivá stena', '🔥', 8, 18, 9, 1.4, 'fire', 'stena', 'Na mieste, kam mieriš, vyrastie stena ohňa. Páli každého, kto v nej stojí alebo cez ňu prejde.', { t: .5, len: 9, dur: 6 }, [[5, 'Stena je o tretinu dlhšia', { len: 3 }], [10, '+2 s trvanie', { dur: 2 }], [15, '+35 % poškodenie', { multP: .35 }], [20, 'Flegetón: pred stenou vybuchne sopka', { x20: { at: 'aim', do: 'mwave', m: 3, n: 8 } }]]),
      S('m9', 'Kryštálový štít', '💎', 12, 16, 14, 2.4, 'cold', 'krystal', 'Obalí ťa ľadový kryštál, ktorý zachytí rany do výšky štvrtiny tvojho života. Keď praskne alebo sa roztopí, vybuchne a zmrazí okolie. Minie súzvuk.', { t: .3, r: 4.6, dur: 7, stk: .25, hs: 1 }, [[5, 'Kryštál vydrží o 40 % viac', { stk: .1 }], [10, 'Z prasknutého kryštálu vyletí dvanásť črepov', { crp: 12 }], [15, 'Prebíjanie −3 s', { cd: -3 }], [20, 'Srdce ľadovca: pri prasknutí zamrzne všetko na dohľad', { x20: { at: 'end', do: 'frost', m: .8, r: 13 } }]]),
      S('m10', 'Slnečný lúč', '☀️', 16, 22, 8, 1.15, 'fire', 'luc', 'Z palice vyšľahne lúč, ktorý prepáli všetkých pred tebou. Môžeš ním otáčať a čím dlhšie svieti, tým viac páli. Minie súzvuk.', { t: .35, len: 14, sir: .55, dur: 1.6, tick: .16, hs: 1 }, [[5, '+30 % poškodenie', { multP: .3 }], [10, '+0,6 s trvanie', { dur: .6 }], [15, 'Lúč je dvakrát širší', { sir: .55 }], [20, 'Oko Ra: na konci lúča nastane obrovský výbuch', { kon: 4.5 }]]),
      S('m11', 'Presýpacie hodiny', '⏳', 18, 26, 22, 3.4, 'light', 'hodiny', 'Na chvíľu zastavíš čas. Nepriatelia vnútri stoja a tretina všetkých rán, ktoré dostanú, sa uloží. Na konci dopadne na všetkých naraz.', { t: .5, r: 5.4, dur: 3.2, ulk: .34 }, [[5, '+0,8 s trvanie', { dur: .8 }], [10, 'Oblasť +25 %', { r: 1.35 }], [15, 'Uloží sa polovica rán', { ulk: .16 }], [20, 'Koniec vekov: v hodinách padajú horiace skaly', { x20: { at: 'aim', do: 'mwave', type: 'fire', m: .45, n: 10 } }]]),
    ],
  },
  nec: {
    name: 'Anubisov kňaz', sv: 1, res: 'Esencia', desc: 'Velí mŕtvym. Armáda kostlivcov bojuje zaňho, zatiaľ čo on šíri mor.', wpn: 'scythe', hp: 1.05, mp: 1.25, arm: .95, range: 13,
    col: { skin: 0x8a8f86, cloth: 0x2b2236, metal: 0x4fae8f },
    skills: [
      S('n0', 'Morová strela', '💀', 1, -4, 0, .95, 'pois', 'proj', 'Lebka plná moru. Dopĺňa esenciu.', { n: 1, speed: 20, t: .44, model: 'skull', home: 1.5 }, [[5, 'Prieraz +1', { pierce: 1 }], [10, '+1 lebka', { n: 1, spread: .25 }], [15, 'Lebka vybuchne', { explode: 2 }], [20, 'Morová procesia: každý štvrtý výstrel vypustí desať lebiek, ktoré si samy nájdu cieľ', { x20: { every: 4, do: 'souls', m: .8, n: 10 } }]]),
      S('n1', 'Kostený oštep', '🦴', 1, 10, 0, 1.4, 'phys', 'proj', 'Oštep prerazí celý rad nepriateľov.', { n: 1, speed: 26, pierce: 99, t: .5, model: 'bone', pr: .6 }, [[5, '+30 % poškodenie', { multP: .3 }], [10, '+2 oštepy', { n: 2, spread: .22 }], [15, 'Oštepy omráčia na 0,6 s, +30 % poškodenie', { stun: .6, multP: .3 }], [20, 'Kostený les: za oštepom vyrazia zo zeme kosti', { x20: { every: 2, do: 'lane', m: .8 } }]]),
      S('n2', 'Privolaj kostlivcov', '☠️', 2, 14, 3, .5, 'phys', 'summon', 'Povolá kostlivcov, ktorí bojujú po tvojom boku.', { unit: 'skel', n: 2, max: 4, dur: 60, t: .5 }, [[5, '+2 kostlivci', { max: 2, n: 1 }], [10, '+2 kostlivci', { max: 2 }], [15, '+2 kostlivci', { max: 2, n: 1 }], [20, 'Nesmrteľná légia: údery kostlivcov zasahujú celé okolie, +60 % poškodenie', { leg: 1, multP: .6 }]]),
      S('n3', 'Prechod tieňom', '👻', 5, 10, 5, 1.4, 'pois', 'dash', 'Prejdeš svetom mŕtvych a zraníš všetkých, cez ktorých prejdeš. Za každých troch získaš dušu.', { dist: 10, t: .28, r: 2, inv: 1 }, [[5, 'Prebíjanie −1,5 s', { cd: -1.5 }], [10, 'Výbuch na konci', { endNova: 1 }], [15, 'Vylieči 15 % života', { heal: .15 }], [20, 'Sprievod mŕtvych: na začiatku aj na konci sa uvoľní roj duší', { x15: { at: 'start', do: 'souls', m: .8, n: 8 }, x20: { at: 'end', do: 'souls', m: .8, n: 8 } }]]),
      S('n4', 'Výbuch mŕtvol', '💥', 9, 12, .6, 2.1, 'pois', 'corpse', 'Mŕtvoly pri cieli vybuchnú. Bez mŕtvol udrie slabšie.', { r: 4, n: 3, t: .4 }, [[5, '+2 mŕtvoly', { n: 2 }], [10, 'Oblasť +25 %', { r: 1 }], [15, '+2 mŕtvoly', { n: 2 }], [20, 'Reťazová skaza: každý výbuch o chvíľu vybuchne znova a väčší', { again: .8 }]]),
      S('n5', 'Kliatba Osirisa', '👁️', 13, 18, 9, .5, 'pois', 'target', 'Preklína oblasť: spomaľuje a nepriatelia dostávajú +35 % poškodenia. Kto zomrie prekliaty, dá o dušu viac.', { r: 5.5, dur: 6, tick: .5, t: .4, curse: 1, fxk: 'curse' }, [[5, 'Oblasť +25 %', { r: 1.4 }], [10, '+3 s trvanie', { dur: 3 }], [15, '+50 % poškodenie a spomalenie', { multP: .5 }], [20, 'Súd Osirisa: kliatba vtiahne prekliatych do stredu a roztrhne ich', { x20: { at: 'aim', do: 'vortex', m: 7, r: 8 } }]]),
      S('n6', 'Strážca Duatu', '🐕', 20, 45, 40, 2.6, 'pois', 'summon', 'Obrovský šakalí strážca drví všetko naokolo. Minie duše: za každú je silnejší a ostane o sekundu dlhšie.', { hs: 1, unit: 'guard', n: 1, max: 1, dur: 25, t: .7 }, [[5, '+10 s trvanie', { dur: 10 }], [10, 'Dvaja strážcovia', { n: 1, max: 1 }], [15, '+10 s trvanie a +30 % poškodenie', { dur: 10, multP: .3 }], [20, 'Anubis zostupuje: strážca každé 3 s dupne a vyšle tlakovú vlnu', { stomper: 1 }]]),
      S('n7', 'Obeta', '🕯️', 5, 8, 6, 2.3, 'pois', 'obeta', 'Až štyria tvoji kostlivci vybuchnú tam, kde stoja. Z každého získaš dušu. Keď žiadneho nemáš, zaplatíš vlastnou krvou.', { t: .4, n: 4, r: 3.4 }, [[5, 'Každý obetovaný ťa vylieči o 3 % života', { ohe: .03 }], [10, 'Oblasť +25 %', { r: .85 }], [15, 'Výbuchy omráčia na 1 s', { stun: 1 }], [20, 'Povolanie z hrobu: hneď po obete vstanú traja noví', { ovs: 3 }]]),
      S('n8', 'Kostená stena', '🦴', 8, 14, 11, 1.6, 'phys', 'kosti', 'Zo zeme vyrastie stena z rebier a lebiek. Nepriatelia cez ňu neprejdú, zastaví aj ich strely a zraňuje každého, kto sa jej dotkne. Bossov nezadrží.', { t: .5, len: 8, dur: 6 }, [[5, 'Stena je o tretinu dlhšia', { len: 2.7 }], [10, '+2 s trvanie', { dur: 2 }], [15, 'Stena na konci vybuchne', { kvy: 1.6 }], [20, 'Pohrebisko: z hrotov steny vyletia kosti na všetky strany', { x20: { at: 'aim', do: 'ring', m: .8, n: 16, model: 'bone' } }]]),
      S('n9', 'Žatva', '🌾', 12, 9, 5, 2.7, 'phys', 'zatva', 'Veľký oblúk kosou. Každý zasiahnutý ti dá kúsok života a za každých troch získaš dušu.', { t: .5, r: 4.6, arc: 3.4 }, [[5, '+30 % poškodenie', { multP: .3 }], [10, 'Každý zasiahnutý vylieči o 1 % života viac', { zhe: .01 }], [15, 'Dosah +20 %', { r: .9 }], [20, 'Koniec úrody: nepriatelia pod 25 % života dostanú trojnásobné poškodenie', { ex: .25 }]]),
      S('n10', 'Roj duší', '👻', 16, 16, 7, 1.7, 'pois', 'roj', 'Vypustíš štyri duše, ktoré si samy nájdu cieľ, a jednu navyše za každú, ktorú si nazbieral. Duše sa pritom minú.', { t: .45, n: 4, hs: 1, hnp: -8 }, [[5, '+2 duše', { n: 2 }], [10, '+30 % poškodenie', { multP: .3 }], [15, 'Duše preletia cez jedného nepriateľa', { pierce: 1 }], [20, 'Náreky: každá duša pri zásahu vybuchne', { hx: 2.2 }]]),
      S('n11', 'Brána Duatu', '⚰️', 18, 26, 24, .75, 'pois', 'brana', 'V zemi sa otvorí brána podsvetia. Ruky mŕtvych chytajú nepriateľov za nohy a každé dve sekundy z nej vylezie kostlivec.', { t: .55, r: 5.2, dur: 7 }, [[5, '+2 s trvanie', { dur: 2 }], [10, 'Oblasť +20 %', { r: 1 }], [15, 'Kostlivci vychádzajú dvakrát častejšie', { bra: 1 }], [20, 'Vláda Anubisa: brána vťahuje nepriateľov a na začiatku vypustí desať duší', { bpu: 4, x20: { at: 'aim', do: 'souls', m: 2, n: 10 } }]]),
    ],
  },
};

// ---- Pasívne súhvezdia ----
const ARMS = [
  { n: 'Ares', c: '#e0503a', s: [{ dmg: 6 }, { phys: 9 }, { dmg: 7 }, { add: 4 }, { bossd: 8 }, { dmg: 7 }], a: ['Krvavý hnev', { dmg: 18, as: 5 }], b: ['Rozhorčenie', { phys: 25, ls: 1.5 }], k: ['Boh vojny', { dmg: 40, dr: -10, bossd: 20 }] },
  { n: 'Osiris', c: '#4fc07a', s: [{ hpp: 5 }, { hpr: 3 }, { hpp: 5 }, { hok: 6 }, { hpp: 6 }, { flask: 12 }], a: ['Znovuzrodenie', { hpp: 12, hpr: 8 }], b: ['Sudca mŕtvych', { minion: 40, hok: 15 }], k: ['Večný život', { hpp: 25, hpr: 20, dmg: -8 }] },
  { n: 'Aténa', c: '#7fb0e8', s: [{ armp: 10 }, { res: 5 }, { armp: 12 }, { dr: 2 }, { res: 6 }, { thorns: 15 }], a: ['Aegis', { armp: 25, dr: 4 }], b: ['Múdrosť stratéga', { res: 12, cdr: 8 }], k: ['Nezlomná', { dr: 14, armp: 40, ms: -5 }] },
  { n: 'Merkúr', c: '#e8c95a', s: [{ as: 4 }, { ms: 3 }, { as: 4 }, { evade: 3 }, { as: 5 }, { rollcd: 15 }], a: ['Okrídlené sandále', { ms: 8, evade: 5 }], b: ['Rýchlosť blesku', { as: 14 }], k: ['Posol bohov', { as: 20, ms: 10, hpp: -8 }] },
  { n: 'Thovt', c: '#b07fe8', s: [{ mpp: 10 }, { fire: 9 }, { cold: 9 }, { light: 9 }, { pois: 9 }, { mpr: 2 }], a: ['Živelná múdrosť', { fire: 16, cold: 16, light: 16, pois: 16 }], b: ['Kniha mŕtvych', { cdr: 12, mpr: 4 }], k: ['Pán slov', { sk: 2, aoe: 15 }] },
  { n: 'Fortuna', c: '#f09ad0', s: [{ crit: 3 }, { critd: 14 }, { crit: 3 }, { mf: 12 }, { critd: 16 }, { crit: 3 }], a: ['Koleso šťasteny', { crit: 6, critd: 25 }], b: ['Zlatý dotyk', { mf: 35, gf: 50 }], k: ['Osudová rana', { critd: 80, crit: 5, as: -6 }] },
];
export const NODES = [{ id: 0, x: 0, y: 0, name: 'Iskra', bag: {}, adj: [], t: 0, c: '#fff' }];
(() => {
  const add = (x, y, name, bag, t, c) => { NODES.push({ id: NODES.length, x, y, name, bag, adj: [], t, c }); return NODES.length - 1; };
  const link = (a, b) => { NODES[a].adj.push(b); NODES[b].adj.push(a); };
  const first = [], side = [];
  ARMS.forEach((A, i) => {
    const an = i / 6 * Math.PI * 2 - Math.PI / 2, P = (r, o) => [Math.cos(an) * r - Math.sin(an) * o, Math.sin(an) * r + Math.cos(an) * o];
    const N = (r, o, nm, bag, t) => add(...P(r, o), nm, bag, t, A.c);
    const s1 = N(75, 0, A.n, A.s[0], 1), s2 = N(125, 12, A.n, A.s[1], 1), nA = N(160, 62, A.a[0], A.a[1], 2);
    const s3 = N(175, -8, A.n, A.s[2], 1), s4 = N(225, 10, A.n, A.s[3], 1), nB = N(262, 58, A.b[0], A.b[1], 2);
    const s5 = N(275, -12, A.n, A.s[4], 1), kk = N(335, 0, A.k[0], A.k[1], 3), s6 = N(200, -72, A.n, A.s[5], 1);
    link(0, s1); link(s1, s2); link(s2, nA); link(s2, s3); link(s3, s4); link(s4, nB); link(s4, s5); link(s5, kk); link(s3, s6);
    first.push(nA); side.push(s6);
  });
  ARMS.forEach((_, i) => link(first[i], side[(i + 1) % 6]));
  outer(NODES, ARMS, add, link);
})();
export const ARM_NAMES = ARMS.map(a => [a.n, a.c]);

// ---- Predmety ----
export const SLOTS = { weapon: 'Zbraň', off: 'Vedľajšia ruka', helm: 'Prilba', chest: 'Zbroj', gloves: 'Rukavice', boots: 'Topánky', amulet: 'Amulet', ring1: 'Prsteň', ring2: 'Prsteň' };
export const RAR = [['Obyčajný', '#d8d2c4'], ['Magický', '#6f9dff'], ['Vzácny', '#ffe15a'], ['Legendárny', '#ff8b2a'], ['Božský', '#4ff0d0'], ['Chaos', '#ff4fc3'], ['Immortal', '#ff3b3b']];
export const OFFS = { war: 'shield', ran: 'quiver', mag: 'orb', nec: 'skull' };
export const BASES = { // [egypt, grécko, rím] × 2 úrovne
  sword: ['Bronzový chopeš', 'Faraónov chopeš', 'Hoplitský xiphos', 'Titánska kopis', 'Legionársky gladius', 'Cézarova spatha'],
  bow: ['Tŕstinový luk', 'Rohový luk Núbie', 'Olivový luk', 'Artemidin luk', 'Skýtsky luk', 'Pretoriánsky luk'],
  staff: ['Palica pisára', 'Žezlo Heliopolu', 'Palica veštkyne', 'Kaduceus', 'Lituus augura', 'Palica pontifika'],
  scythe: ['Žatevná kosa', 'Kosa Duatu', 'Kosa Charóna', 'Kosa Erínyí', 'Kosa Lemúrov', 'Kosa Orka'],
  shield: ['Kožený štít', 'Štít medžaja', 'Aspis', 'Štít Myrmidona', 'Scutum', 'Štít Prétoria'],
  quiver: ['Kožený tulec', 'Tulec lovca levov', 'Tulec Dryády', 'Tulec Amazonky', 'Tulec velita', 'Dianin tulec'],
  orb: ['Hlinený skarabeus', 'Oko z lazuritu', 'Orfická sféra', 'Oko Graií', 'Sibylina guľa', 'Vestin plameň'],
  skull: ['Kanopa', 'Kráľovská kanopa', 'Maska tieňov', 'Lebka kentaura', 'Maska predka', 'Lebka tyrana'],
  helm: ['Nemes', 'Šakalia maska', 'Korintská prilba', 'Hrivnatá prilba', 'Galea', 'Vavrínový veniec'],
  chest: ['Ľanová zbroj', 'Šupinová zbroj Théb', 'Linothorax', 'Hrudný pancier', 'Lorica hamata', 'Lorica segmentata'],
  gloves: ['Náramky', 'Zlaté náramky', 'Kožené rukavice', 'Bronzové rukavice', 'Manica', 'Rukavice centuriona'],
  boots: ['Papyrusové sandále', 'Sandále púšte', 'Kožené sandále', 'Holene hoplita', 'Caligae', 'Čižmy tribúna'],
  amulet: ['Amulet anch', 'Oko Hora', 'Gorgoneion', 'Perla Tethys', 'Bulla', 'Medailón Senátu'],
  ring: ['Medený prsteň', 'Pečatný prsteň', 'Strieborný prsteň', 'Prsteň nymfy', 'Zlatý prsteň', 'Prsteň patricija'],
};
// [štatistika, prípona, základ, rast na úroveň, sloty]
const ALL = 'weapon off helm chest gloves boots amulet ring'.split(' ');
export const AFFIX = [
  ['dmg', 'vojny', 8, .5, ['weapon', 'off', 'gloves', 'amulet', 'ring']], ['add', 'ostria', 1.5, .75, ['weapon', 'ring', 'gloves', 'amulet']],
  ['crit', 'osudu', 3, .1, ['weapon', 'off', 'gloves', 'ring', 'amulet', 'helm']], ['critd', 'popravy', 14, .8, ['weapon', 'gloves', 'ring', 'amulet']],
  ['as', 'náhlenia', 4, .22, ['weapon', 'gloves', 'ring', 'off']], ['hp', 'života', 12, 4.2, ALL], ['mp', 'mysle', 8, 1, ['helm', 'off', 'ring', 'amulet', 'chest']],
  ['hpr', 'obnovy', 1, .45, ['helm', 'chest', 'boots', 'amulet', 'ring']], ['mpr', 'prameňa', .6, .07, ['off', 'helm', 'amulet', 'ring']],
  ['arm', 'pevnosti', 6, 2.6, ['off', 'helm', 'chest', 'gloves', 'boots']], ['res', 'ochrany', 4, .22, ['off', 'chest', 'boots', 'amulet', 'ring', 'helm']],
  ['rfire', 'popola', 9, .5, ALL], ['rcold', 'severu', 9, .5, ALL], ['rlight', 'búrky', 9, .5, ALL], ['rpois', 'protijedu', 9, .5, ALL],
  ['ms', 'vetra', 6, .2, ['boots']], ['ls', 'krvi', 1, .05, ['weapon', 'ring', 'amulet']], ['hok', 'hodovania', 3, .9, ['weapon', 'gloves', 'off']],
  ['cdr', 'času', 4, .15, ['helm', 'off', 'amulet']], ['aoe', 'dosahu', 6, .3, ['weapon', 'off', 'amulet']], ['mf', 'šťasteny', 8, .5, ['helm', 'boots', 'ring', 'amulet']],
  ['fire', 'plameňov', 9, .7, ['weapon', 'off', 'ring', 'amulet']], ['cold', 'mrazu', 9, .7, ['weapon', 'off', 'ring', 'amulet']], ['light', 'hromu', 9, .7, ['weapon', 'off', 'ring', 'amulet']],
  ['pois', 'hadov', 9, .7, ['weapon', 'off', 'ring', 'amulet']], ['phys', 'drvenia', 9, .7, ['weapon', 'off', 'ring', 'amulet']], ['evade', 'tieňov', 2, .1, ['boots', 'chest', 'gloves']],
];
export const RARE_A = ['Hnev', 'Srdce', 'Tieň', 'Oko', 'Dych', 'Kliatba', 'Sláva', 'Prísaha', 'Plač', 'Osud', 'Triumf', 'Sen', 'Popol', 'Pazúr', 'Koruna'];
export const RARE_B = [['Duatu', 'faraóna', 'Níla', 'sfingy', 'Memfisu', 'skarabea'], ['Titanov', 'hydry', 'Delf', 'Olympu', 'Tartaru', 'Moir'], ['légie', 'cézara', 'arény', 'Rubikonu', 'vlčice', 'Senátu']];
// Legendy: sila = proc {on, ch, do, type, mult, r, n, txt}
const U = (name, slot, act, bag, proc, lore) => ({ name, slot, act, bag, proc, lore });
export const UNIQUES = [
  U('Chopeš Ramzesa', 'weapon', 0, { dmg: 25, as: 8, hok: 10 }, { on: 'hit', ch: .12, do: 'nova', type: 'fire', mult: 1.3, r: 4, txt: '12 % šanca pri zásahu na výbuch slnečného ohňa' }, 'Pri Kadéši neporazil nikoho. V legendách všetkých.'),
  U('Maska Tutanchamóna', 'helm', 0, { hp: 40, mf: 30, res: 10 }, { on: 'hurt', ch: .2, do: 'heal', mult: .08, txt: '20 % šanca vyliečiť 8 % života pri zranení' }, 'Chlapec, ktorého svet nezabudol.'),
  U('Kroky po Níle', 'boots', 0, { ms: 18, hp: 25 }, { on: 'roll', ch: 1, do: 'nova', type: 'cold', mult: 1.2, r: 3.5, txt: 'Úskok zanechá mrazivú vlnu' }, 'Voda si pamätá každý krok.'),
  U('Skarabeov prsteň', 'ring', 0, { crit: 6, as: 6 }, { on: 'kill', ch: .3, do: 'bolt', type: 'pois', mult: .8, n: 5, txt: '30 % šanca pri zabití vypustiť roj skarabeov' }, 'Niečo v ňom stále škrabe.'),
  U('Hrom Kyklopov', 'weapon', 1, { dmg: 30, crit: 6 }, { on: 'hit', ch: .15, do: 'chain', type: 'light', mult: 1.1, n: 4, txt: '15 % šanca pri zásahu na reťazový blesk' }, 'Ukuté pre Dia, stratené v kocke.'),
  U('Achillova zbroj', 'chest', 1, { hp: 90, arm: 90, dr: 5 }, { on: 'hurt', ch: .15, do: 'nova', type: 'phys', mult: 2, r: 4.5, txt: '15 % šanca pri zranení odraziť rázovú vlnu' }, 'Pätu si kryte sami.'),
  U('Ariadnina niť', 'amulet', 1, { cdr: 14, ms: 6, mpr: 3 }, { on: 'kill', ch: .12, do: 'cdr', txt: '12 % šanca pri zabití okamžite prebiť všetky schopnosti' }, 'Vždy vedie von. Raz viedla aj dnu.'),
  U('Rukavice Midasa', 'gloves', 1, { gf: 120, mf: 25, critd: 30 }, { on: 'crit', ch: .1, do: 'gold', txt: '10 % šanca pri kritickom zásahu vysypať zlato' }, 'Nedotýkaj sa jedla.'),
  U('Vlčica Kapitolu', 'weapon', 2, { dmg: 40, ls: 2, as: 10 }, { on: 'hit', ch: .15, do: 'bolt', type: 'phys', mult: .9, n: 6, txt: '15 % šanca pri zásahu vyslať šesť čepelí' }, 'Vychovala mesto. Nakŕm ju.'),
  U('Vavrín Cézara', 'helm', 2, { dmg: 20, hp: 90, bossd: 20 }, { on: 'kill', ch: .1, do: 'meteor', type: 'fire', mult: 4, r: 4, txt: '10 % šanca pri zabití privolať meteor' }, 'Prišiel. Videl. Ostal tu len veniec.'),
  U('Prsteň Kaliguly', 'ring', 2, { critd: 50, dmg: 20, dr: -4 }, { on: 'crit', ch: .12, do: 'nova', type: 'pois', mult: 1.6, r: 4, txt: '12 % šanca pri kritickom zásahu na jedový výbuch' }, 'Vymenoval koňa za konzula. Kôň bol lepší.'),
  U('Caligae Hannibala', 'boots', 2, { ms: 22, arm: 60, res: 10 }, { on: 'roll', ch: 1, do: 'nova', type: 'fire', mult: 2, r: 4, txt: 'Úskok zapáli zem' }, 'Cez Alpy, v zime, so slonmi.'),
];

// ---- Príšery ----
// ai: melee, swarm, ranged, caster, charge, leap, slam, explode, blink, heal, summon
const M = (name, ai, hp, dmg, spd, type, model) => ({ name, ai, hp, dmg, spd, type, model });
export const MOBS = {
  skel: M('Kostlivý pešiak', 'melee', 1, 1, 4.6, 'phys', { b: 'hum', head: 'skull', skin: 0xd8cba8, cloth: 0x7a5a2a, metal: 0xb08a3a, wpn: 'sword', thin: 1 }),
  skelb: M('Kostlivý lukostrelec', 'ranged', .8, .85, 4.2, 'phys', { b: 'hum', head: 'skull', skin: 0xd8cba8, cloth: 0x36506a, metal: 0xb08a3a, wpn: 'bow', thin: 1 }),
  mummy: M('Múmia', 'melee', 1.9, 1.35, 3, 'pois', { b: 'hum', head: 'mummy', skin: 0xc9b88c, cloth: 0xb5a377, metal: 0x8a7a50, glow: 0x7dff6a }),
  scarab: M('Skarabeus', 'swarm', .35, .5, 7, 'phys', { b: 'bug', skin: 0x1f5a5a, metal: 0xd8a83a, s: .8 }),
  scorp: M('Obrí škorpión', 'charge', 1.5, 1.2, 5, 'pois', { b: 'bug', skin: 0x5a2a1a, metal: 0x2a1510, tail: 1, s: 1.5 }),
  jackal: M('Šakalí bojovník', 'leap', 1.2, 1.15, 5.4, 'phys', { b: 'hum', head: 'jackal', skin: 0x26221f, cloth: 0x1f4f7a, metal: 0xd8a83a, wpn: 'spear' }),
  priest: M('Kňaz chaosu', 'caster', 1, 1.2, 4, 'fire', { b: 'hum', head: 'hood', skin: 0x7a4a30, cloth: 0x7a1f1a, metal: 0xd8a83a, wpn: 'staff', robe: 1, glow: 0xff6a2a }),
  ushabti: M('Socha ušebti', 'slam', 3.4, 1.8, 3, 'phys', { b: 'hum', head: 'pharaoh', skin: 0x3f8a8a, cloth: 0x2a5f6a, metal: 0xd8a83a, bulk: 1.5, s: 1.45, glow: 0x5affff }),
  cobra: M('Kráľovská kobra', 'ranged', .9, 1, 4.6, 'pois', { b: 'naga', head: 'cobra', skin: 0x6a7a2a, metal: 0xd8c05a }),
  croc: M('Praveký krokodíl', 'charge', 2.9, 1.5, 4.4, 'phys', { b: 'quad', skin: 0x6a5a34, metal: 0x3a3020, s: 1.35 }),
  hyena: M('Hyena púšte', 'swarm', .6, .7, 7.2, 'phys', { b: 'quad', skin: 0x9a7a4a, metal: 0x4a3520, s: .95 }),
  satyr: M('Satyr', 'melee', 1, 1, 5.2, 'phys', { b: 'hum', head: 'goat', skin: 0x9a5f3a, cloth: 0x5a3a20, metal: 0x8a6a4a, wpn: 'axe' }),
  satyrb: M('Satyrí lovec', 'ranged', .85, .9, 5, 'phys', { b: 'hum', head: 'goat', skin: 0x8a5535, cloth: 0x3a5a2a, metal: 0x8a6a4a, wpn: 'bow' }),
  harpy: M('Harpya', 'leap', .8, .95, 6.6, 'phys', { b: 'fly', skin: 0xc09a80, metal: 0x6a4a6a, wing: 0x5a4560 }),
  cyclops: M('Kyklop', 'slam', 4, 2, 3.4, 'phys', { b: 'hum', head: 'cyclops', skin: 0xa88a6a, cloth: 0x5a4a35, metal: 0x4a4a4a, bulk: 1.7, s: 1.7, wpn: 'club' }),
  mino: M('Minotaur', 'charge', 2.8, 1.7, 4.6, 'phys', { b: 'hum', head: 'bull', skin: 0x5a3322, cloth: 0x7a2a1a, metal: 0xb08a3a, bulk: 1.5, s: 1.4, wpn: 'axe' }),
  gorgon: M('Gorgona', 'caster', 1.3, 1.25, 4.2, 'pois', { b: 'naga', head: 'gorgon', skin: 0x5a8a5a, metal: 0xc0a040, wpn: 'bow', glow: 0x9aff5a }),
  hoplite: M('Kamenný hoplita', 'melee', 1.8, 1.1, 4, 'phys', { b: 'hum', head: 'helm', skin: 0xb0aca0, cloth: 0x8a8678, metal: 0xc8c4b4, wpn: 'spear', off: 'shield' }),
  shade: M('Tieň z Hádu', 'blink', .9, 1.1, 5, 'cold', { b: 'ghost', skin: 0x4a8a8a, glow: 0x4affd0 }),
  hound: M('Pekelný pes', 'swarm', .7, .8, 7.6, 'fire', { b: 'quad', skin: 0x2a1a1a, metal: 0xff5a1a, glow: 0xff5a1a, s: 1.05 }),
  lampad: M('Lampáda', 'heal', 1, .9, 4.4, 'fire', { b: 'hum', head: 'hood', skin: 0xb0a0c0, cloth: 0x4a2a6a, metal: 0xa07ae0, wpn: 'staff', robe: 1, glow: 0xc07aff }),
  triton: M('Tritón', 'ranged', 1.2, 1.05, 4.6, 'cold', { b: 'naga', head: 'fish', skin: 0x2f6a8a, metal: 0x9ad8d0, wpn: 'spear' }),
  crab: M('Kráľovský krab', 'charge', 1.9, 1.2, 5, 'phys', { b: 'bug', crab: 1, skin: 0x8a4030, metal: 0xd8c0a4, s: 1.4 }),
  legion: M('Prízračný legionár', 'melee', 1.6, 1.1, 4.4, 'phys', { b: 'hum', head: 'galea', skin: 0x8a9a9a, cloth: 0x8a1f1f, metal: 0x9a9aa0, wpn: 'sword', off: 'scutum' }),
  pilum: M('Vrhač pila', 'ranged', 1, 1.05, 4.6, 'phys', { b: 'hum', head: 'galea', skin: 0x8a9a9a, cloth: 0x7a2a4a, metal: 0x9a9aa0, wpn: 'spear' }),
  gladi: M('Krvavý gladiátor', 'leap', 1.4, 1.25, 5.4, 'phys', { b: 'hum', head: 'gladi', skin: 0xb07a50, cloth: 0x5a1a1a, metal: 0xc09040, wpn: 'sword', off: 'shield' }),
  wolf: M('Vlk z Nemi', 'swarm', .75, .85, 7.8, 'phys', { b: 'quad', skin: 0x5a6470, metal: 0x2a3038, s: 1.05 }),
  lemur: M('Lemúr', 'blink', 1, 1.15, 5, 'cold', { b: 'ghost', skin: 0x8a8ab0, glow: 0xa0a0ff }),
  golem: M('Lávový golem', 'slam', 3.8, 1.9, 3.2, 'fire', { b: 'hum', head: 'rock', skin: 0x3a2a28, cloth: 0x2a1a18, metal: 0x4a3530, bulk: 1.8, s: 1.6, glow: 0xff5a1a }),
  ember: M('Živý uhlík', 'explode', .6, 2.2, 6.4, 'fire', { b: 'orb', skin: 0x3a1a10, glow: 0xff7a1a }),
  augur: M('Temný augur', 'caster', 1.2, 1.3, 4.2, 'light', { b: 'hum', head: 'hood', skin: 0xa08a80, cloth: 0x5a4a7a, metal: 0xd8c060, wpn: 'staff', robe: 1, glow: 0xffe06a }),
  vestal: M('Padlá vestálka', 'heal', 1.1, 1, 4.4, 'fire', { b: 'hum', head: 'hood', skin: 0xc0a8a0, cloth: 0xd0c8c0, metal: 0xd8b060, wpn: 'staff', robe: 1, glow: 0xff9a4a }),
  strix: M('Strix', 'leap', .9, 1.05, 7, 'phys', { b: 'fly', skin: 0x4a3a35, metal: 0x2a2020, wing: 0x3a2a2a, glow: 0xff3a3a }),
  centur: M('Centurion', 'charge', 3, 1.7, 4.6, 'phys', { b: 'hum', head: 'centurion', skin: 0x8a9a9a, cloth: 0xa01f1f, metal: 0xd0b060, bulk: 1.35, s: 1.35, wpn: 'sword', off: 'scutum', cape: 0xa01f1f }),
  golden: M('Zlatý automat', 'slam', 3.6, 1.8, 3.6, 'light', { b: 'hum', head: 'helm', skin: 0xd8a83a, cloth: 0xa07a2a, metal: 0xffd870, bulk: 1.5, s: 1.5, wpn: 'spear', glow: 0x7ad8ff }),
  chrono: M('Požierač hodín', 'blink', 1.4, 1.3, 5.2, 'light', { b: 'ghost', skin: 0xc0a050, glow: 0xffd060 }),
  // privolaní spojenci
  a_wolf: M('Strieborný vlk', 'melee', 1, 1, 9, 'phys', { b: 'quad', skin: 0xb8c8d8, metal: 0x7090b0, glow: 0x9ad8ff, s: 1.15 }),
  a_skel: M('Kostlivý sluha', 'melee', 1, 1, 7.5, 'phys', { b: 'hum', head: 'skull', skin: 0xc8d8c0, cloth: 0x2a4a3a, metal: 0x4fae8f, wpn: 'sword', thin: 1, glow: 0x4affb0 }),
  a_legion: M('Prízračný legionár', 'melee', 1, 1, 8, 'phys', { b: 'hum', head: 'galea', skin: 0x8a9a9a, cloth: 0x8a1f1f, metal: 0x9a9aa0, wpn: 'sword', off: 'scutum', glow: 0xffb050, s: 1.1 }),
  a_guard: M('Strážca Duatu', 'melee', 1, 1, 8, 'pois', { b: 'hum', head: 'jackal', skin: 0x1a2a26, cloth: 0x1f6a55, metal: 0x4fe0b0, bulk: 1.5, s: 1.9, wpn: 'axe', glow: 0x4affb0 }),
  urn: M('Urna', 'urn', .01, 0, 0, 'phys', { b: 'urn' }),
};
export const ELITE = { fast: 'Rýchly', vamp: 'Upírsky', fire: 'Ohnivý', ice: 'Mrazivý', storm: 'Búrkový', tank: 'Nezlomný', pois: 'Morový', might: 'Drvivý', tele: 'Prízračný' };
export const NAMED = [['Nebtáwi', 'Hotep', 'Senusret', 'Apofisov syn', 'Mereret', 'Chnum-Ka', 'Ankhaf', 'Setnacht'], ['Lykáón', 'Alkyoneus', 'Eurymedón', 'Stenó', 'Polybótés', 'Damastés', 'Échidnis', 'Agrios'], ['Brutus Sivý', 'Crixus', 'Tarquinius', 'Varus Stratený', 'Agrippina', 'Catilina', 'Numitor', 'Sulla Krvavý']];

// ---- Bossovia ----
// ph: fázy, každá je zoznam [schopnosť, parametre]
const B = (id, name, title, type, col, hp, model, intro, death, ph, boons) => ({ id, name, title, type, col, hp, model, intro, death, ph, boons });
export const BOSSES = {
  sobek: B('sobek', 'Sobek', 'Pán Nílu', 'cold', 0x4ac0c0, 1, { b: 'hum', head: 'croc', skin: 0x4a7a4a, cloth: 0x1f6a7a, metal: 0xd8a83a, bulk: 1.5, s: 2, wpn: 'spear', skirt: 1, tail: 1 },
    'Rieka patrí mne. A všetko, čo do nej spadne, tiež.', 'Voda... je zase... čistá...',
    [[['aimed', { n: 3 }], ['bite', {}], ['charge', {}], ['wave', {}]], [['tides', {}], ['charge', { n: 2 }], ['bite', {}], ['summon', { u: 'cobra', n: 3 }], ['aimed', { n: 5 }]], [['pull', {}], ['tides', { n: 2 }], ['charge', { n: 3 }], ['ring', { n: 16 }]]],
    [['Krokodília koža', { armp: 20, dr: 3 }], ['Hlad rieky', { ls: 1.5, dmg: 6 }], ['Prúd Nílu', { ms: 5, cold: 18 }]]),
  anubis: B('anubis', 'Anubis', 'Strážca váh', 'pois', 0x5affb0, 1.05, { b: 'hum', head: 'jackal', skin: 0x1a1a1e, cloth: 0x1f3f3a, metal: 0xe0b040, bulk: 1.15, s: 2, wpn: 'staff', skirt: 1, cape: 0x1a2a2a },
    'Tvoje srdce položím na váhu. Pierko je už pripravené.', 'Ľahké... ako... pierko...',
    [[['aimed', { n: 5 }], ['meteors', { n: 5 }], ['cone', {}], ['summon', { u: 'mummy', n: 2 }]], [['spiral', {}], ['blink', {}], ['cone', { n: 2 }], ['pools', { n: 4 }], ['summon', { u: 'jackal', n: 3 }]], [['safe', {}], ['spiral', { arms: 3 }], ['blink', {}], ['cross', { n: 2 }], ['meteors', { n: 9 }]]],
    [['Pierko pravdy', { evade: 5, ms: 4 }], ['Pakt mŕtvych', { minion: 30, hok: 10, pois: 15 }], ['Súdna moc', { dmg: 12 }]]),
  sekhmet: B('sekhmet', 'Sachmet', 'Krvavá levica', 'fire', 0xff4a2a, 1.05, { b: 'hum', head: 'lion', skin: 0xb07a3a, cloth: 0xa01a1a, metal: 0xf0c050, bulk: 1.15, s: 1.95, wpn: 'claws', skirt: 1, glow: 0xff5a2a },
    'Krv! Púšť ju pije a ja tiež!', 'Konečne... smäd... ustal...',
    [[['leap', {}], ['claws', {}], ['cone', {}], ['aimed', { n: 5 }]], [['leap', { n: 2 }], ['claws', {}], ['ring', { n: 18 }], ['pools', { n: 5 }]], [['leap', { n: 4 }], ['spiral', { arms: 2 }], ['claws', {}], ['wave', { n: 2 }], ['meteors', { n: 8 }]]],
    [['Levie srdce', { hpp: 10, hpr: 4 }], ['Krvilačnosť', { as: 8, ls: 1 }], ['Dych púšte', { fire: 22 }]]),
  ra: B('ra', 'Ra', 'Slnko v zenite', 'fire', 0xffc040, 1.1, { b: 'hum', head: 'falcon', skin: 0xb07a45, cloth: 0xe8e0c8, metal: 0xffd050, bulk: 1.2, s: 2.05, wpn: 'staff', skirt: 1, disc: 1, wings: 0xffc040, glow: 0xffc040 },
    'Pozri sa na mňa. Bude to posledné, čo uvidíš.', 'Západ... prišiel... príliš skoro...',
    [[['beam', {}], ['aimed', { n: 5 }], ['meteors', { n: 6 }]], [['beam', { n: 2 }], ['cross', {}], ['ring', { n: 16, w: 2 }], ['meteors', { n: 8 }]], [['safe', {}], ['beam', { n: 4 }], ['spiral', { arms: 4 }], ['cross', { n: 3 }]]],
    [['Slnečný kotúč', { fire: 15, light: 15 }], ['Zlatý úsvit', { hpr: 8, res: 6 }], ['Zenit', { critd: 25, crit: 3 }]]),
  set: B('set', 'Sutech', 'Kráľ chaosu', 'light', 0xe04aff, 1.25, { b: 'hum', head: 'set', skin: 0x7a2a2a, cloth: 0x3a1a3a, metal: 0xc04a3a, bulk: 1.35, s: 2.2, wpn: 'axe', skirt: 1, cape: 0x5a1a1a, glow: 0xe04aff },
    'Zabil som vlastného brata. Prečo by som mal šetriť teba?', 'Čo za bláhovosť... Saturn už je hore... Už zjedol... Olymp...',
    [[['charge', { n: 2 }], ['tornado', {}], ['bite', {}], ['aimed', { n: 5 }]], [['clones', {}], ['tornado', { n: 4 }], ['cross', { n: 2 }], ['leap', { n: 2 }]], [['pull', {}], ['tornado', { n: 5 }], ['spiral', { arms: 3 }], ['safe', {}], ['charge', { n: 3 }], ['summon', { u: 'ushabti', n: 2 }]]],
    [['Pán búrok', { light: 20, as: 4 }], ['Bratovražda', { bossd: 22 }], ['Srdce chaosu', { dmg: 10, critd: 20 }]]),
  poseidon: B('poseidon', 'Poseidón', 'Otriasač zeme', 'cold', 0x3aa0ff, 1.05, { b: 'hum', head: 'beard', skin: 0x7aa8b0, cloth: 0x1f4f8a, metal: 0x9ad8e0, bulk: 1.5, s: 2.1, wpn: 'trident', skirt: 1, crown: 1, hair: 0xb0e0e0 },
    'Každá loď raz klesne. Aj ty.', 'Hladina... je... pokojná...',
    [[['tides', {}], ['aimed', { n: 5 }], ['slam', {}]], [['tides', { n: 2 }], ['pull', {}], ['wave', { n: 2 }], ['summon', { u: 'triton', n: 3 }]], [['tides', { n: 3 }], ['tornado', { n: 4 }], ['slam', {}], ['ring', { n: 22, w: 2 }], ['wave', { n: 3 }]]],
    [['Trojzubec', { cold: 15, crit: 4 }], ['Hlboká krv', { hpp: 12 }], ['Príliv', { mpp: 20, mpr: 4 }]]),
  hecate: B('hecate', 'Hekaté', 'Trojtvará', 'pois', 0xb04aff, 1, { b: 'hum', head: 'triple', skin: 0xb0a0b8, cloth: 0x3a1f5a, metal: 0x9a6ae0, s: 1.95, wpn: 'staff', robe: 1, glow: 0xb04aff },
    'Tri cesty máš pred sebou. Na konci každej stojím ja.', 'Križovatka... je... prázdna...',
    [[['clones', {}], ['aimed', { n: 3 }], ['pools', { n: 4 }]], [['blink', {}], ['spiral', { arms: 3 }], ['cross', {}], ['summon', { u: 'hound', n: 4 }]], [['clones', { n: 3 }], ['blink', { n: 2 }], ['spiral', { arms: 3 }], ['meteors', { n: 10 }], ['safe', {}]]],
    [['Tretia cesta', { cdr: 10 }], ['Mesačná mágia', { pois: 18, aoe: 8 }], ['Sprievodkyňa', { mf: 30, xp: 6 }]]),
  athena: B('athena', 'Aténa', 'Dokonalá stratégia', 'light', 0xfff0b0, 1.1, { b: 'hum', head: 'corinth', skin: 0xd8b898, cloth: 0xf0ece0, metal: 0xe8c860, bulk: 1.1, s: 2, wpn: 'spear', off: 'shield', skirt: 1, cape: 0x2a4a8a },
    'Videla som tento boj tisíckrát. Vždy končí rovnako.', 'Tento koniec... som... nevidela...',
    [[['charge', {}], ['bite', {}], ['cross', {}], ['aimed', { n: 5 }]], [['shield', { u: 'hoplite', n: 3 }], ['charge', { n: 2 }], ['cross', { n: 2 }], ['ring', { n: 18 }]], [['shield', { u: 'hoplite', n: 4 }], ['charge', { n: 4 }], ['cross', { n: 3 }], ['beam', { n: 2 }]]],
    [['Aegis', { dr: 5, armp: 15 }], ['Stratég', { bossd: 15, cdr: 5 }], ['Sova múdrosti', { sk: 1 }]]),
  hades: B('hades', 'Hádes', 'Kráľ podsvetia', 'pois', 0x4aff9a, 1.15, { b: 'hum', head: 'beard', skin: 0x7a8a90, cloth: 0x1a1a26, metal: 0x4a8a7a, bulk: 1.35, s: 2.15, wpn: 'scythe', robe: 1, crown: 1, cape: 0x15151f, hair: 0x202028, glow: 0x4aff9a },
    'Vitaj doma. Všetci sem raz prídu, len ty sa nevieš dočkať.', 'Brána... ostáva... otvorená...',
    [[['cone', {}], ['pools', { n: 5 }], ['summon', { u: 'shade', n: 3 }], ['aimed', { n: 5 }]], [['blink', {}], ['cone', { n: 3 }], ['spiral', { arms: 2 }], ['summon', { u: 'hound', n: 4 }]], [['safe', {}], ['cone', { n: 3 }], ['pull', {}], ['pools', { n: 9 }], ['ring', { n: 24, w: 3 }]]],
    [['Neviditeľná prilba', { evade: 7 }], ['Bohatstvo hlbín', { gf: 60, mf: 25 }], ['Pán duší', { hok: 20, minion: 35, pois: 12 }]]),
  zeus: B('zeus', 'Zeus', 'Vládca hromu', 'light', 0x8ad0ff, 1.15, { b: 'hum', head: 'beard', skin: 0xd0a888, cloth: 0xf0f0f0, metal: 0xffd860, bulk: 1.55, s: 2.3, wpn: 'bolt', skirt: 1, crown: 1, cape: 0x3a5aa0, hair: 0xf0f0f8, glow: 0x8ad0ff },
    'Smrteľná krv na Olympe! Titani padli za menej!', 'Otče... čo si to... so mnou... urobil...',
    [[['storm', {}], ['aimed', { n: 5 }], ['cross', {}], ['slam', {}]], [['storm', { n: 10 }], ['cross', { n: 3 }], ['leap', { n: 2 }], ['ring', { n: 20, w: 2 }]], [['safe', { n: 2 }], ['storm', { n: 13 }], ['beam', { n: 3 }], ['spiral', { arms: 4 }], ['leap', { n: 3 }]]],
    [['Hromovládca', { light: 28 }], ['Kráľovská krv', { hpp: 8, dmg: 8, res: 4 }], ['Blesková ruka', { as: 10 }]]),
  vulcan: B('vulcan', 'Vulcanus', 'Kováč skazy', 'fire', 0xff6a1a, 1.1, { b: 'hum', head: 'beard', skin: 0x8a4a30, cloth: 0x3a2a20, metal: 0x5a5a60, bulk: 1.8, s: 2.15, wpn: 'hammer', skirt: 1, hair: 0x3a1a10, glow: 0xff6a1a },
    'Mesto som pochoval jedným kýchnutím. Teba stihnem medzi dvoma údermi.', 'Výheň... hasne...',
    [[['slam', {}], ['meteors', { n: 7 }], ['cone', {}]], [['slam', { n: 2 }], ['pools', { n: 7 }], ['wave', { n: 2 }], ['summon', { u: 'ember', n: 5 }]], [['meteors', { n: 14 }], ['slam', { n: 3 }], ['beam', { n: 2 }], ['summon', { u: 'golem', n: 2 }], ['wave', { n: 3 }]]],
    [['Kladivo výhne', { phys: 15, fire: 15 }], ['Kovaná koža', { armp: 30, rfire: 20 }], ['Majstrovstvo', { add: 14 }]]),
  diana: B('diana', 'Diana', 'Lovkyňa mesiaca', 'cold', 0xb0d8ff, 1.05, { b: 'hum', head: 'tiara', skin: 0xd8c0b0, cloth: 0x8aa8c8, metal: 0xe0e8f0, s: 1.95, wpn: 'bow', skirt: 1, hair: 0x4a3a50, cape: 0x3a5070, glow: 0xb0d8ff },
    'Utekaj. Dám ti náskok. Lov má byť pekný.', 'Dobrá... trefa...',
    [[['aimed', { n: 7 }], ['charge', {}], ['traps', {}], ['blink', {}]], [['volley', {}], ['summon', { u: 'wolf', n: 5 }], ['blink', {}], ['cross', { n: 2 }]], [['volley', { n: 5 }], ['traps', { n: 9 }], ['blink', { n: 2 }], ['spiral', { arms: 3 }], ['ring', { n: 24, w: 2 }]]],
    [['Strieborný luk', { proj: 1 }], ['Krok jelenice', { ms: 7, rollcd: 20 }], ['Mesačný svit', { cold: 20, crit: 4 }]]),
  janus: B('janus', 'Ianus', 'Dvojtvárny strážca brán', 'light', 0xc07aff, 1.1, { b: 'hum', head: 'janus', skin: 0xc8c0b0, cloth: 0x5a3a7a, metal: 0xe0c060, bulk: 1.2, s: 2.1, wpn: 'staff', robe: 1, glow: 0xc07aff },
    'Každú bránu na tvojej ceste som ti otvoril ja. Aj tú jeho. Odpusť mi to, alebo zomri.', 'Posledná brána... je otvorená. Choď... a zavri ju za sebou.',
    [[['blink', { n: 2 }], ['aimed', { n: 5 }], ['cross', {}]], [['clones', { n: 2 }], ['blink', { n: 3 }], ['spiral', { arms: 2 }], ['pull', {}]], [['clones', { n: 3 }], ['cross', { n: 4 }], ['blink', { n: 3 }], ['safe', { n: 2 }], ['ring', { n: 26, w: 3 }]]],
    [['Dve tváre', { dmg: 8, dr: 4 }], ['Kľúč brán', { cdr: 12 }], ['Nový začiatok', { flask: 40, hpr: 8 }]]),
  mars: B('mars', 'Mars', 'Boh légií', 'phys', 0xff3a3a, 1.2, { b: 'hum', head: 'centurion', skin: 0xb07a5a, cloth: 0xa01a1a, metal: 0xd8b050, bulk: 1.6, s: 2.25, wpn: 'sword', off: 'scutum', skirt: 1, cape: 0xb01a1a, glow: 0xff3a2a },
    'Dav chce krv! Ukáž mu, akú máš farbu!', 'Čestný... boj... Konečne...',
    [[['charge', { n: 2 }], ['bite', {}], ['claws', {}], ['slam', {}]], [['shield', { u: 'legion', n: 4 }], ['charge', { n: 3 }], ['leap', { n: 2 }], ['volley', {}]], [['claws', {}], ['leap', { n: 4 }], ['charge', { n: 4 }], ['summon', { u: 'gladi', n: 3 }], ['wave', { n: 3 }], ['volley', { n: 5 }]]],
    [['Triumf', { dmg: 15 }], ['Korytnačka', { armp: 25, dr: 4 }], ['Bojová horúčka', { as: 7, ls: 1.5 }]]),
  saturn: B('saturn', 'Saturn', 'Požierač času', 'light', 0xffc040, 1.7, { b: 'hum', head: 'saturn', skin: 0x6a5a50, cloth: 0x1a1420, metal: 0xffc850, bulk: 1.7, s: 2.8, wpn: 'scythe', robe: 1, cape: 0x120a18, crown: 1, hair: 0x9a9090, glow: 0xffb030 },
    'Zjedol som vlastné deti. Zjem aj hodinu tvojho narodenia.', 'Čas... ide... ďalej... bezo mňa...',
    [[['clock', {}], ['cone', {}], ['aimed', { n: 7 }], ['pools', { n: 6 }]], [['clock', { n: 2 }], ['pull', {}], ['clones', { n: 2 }], ['spiral', { arms: 3 }], ['summon', { u: 'chrono', n: 4 }]], [['safe', { n: 2 }], ['storm', { n: 10 }], ['tides', { n: 2 }], ['meteors', { n: 12 }], ['leap', { n: 2 }]], [['clock', { n: 3 }], ['safe', { n: 3 }], ['spiral', { arms: 5 }], ['cone', { n: 4 }], ['ring', { n: 28, w: 4 }], ['cross', { n: 4 }]]],
    [['Zlatý vek', { dmg: 20, hpp: 10 }], ['Mimo času', { cdr: 15, as: 8 }], ['Úroda', { mf: 60, xp: 15, sk: 1 }]]),
};
BOSSES.sekhmet.dm = .72; BOSSES.sekhmet.hp *= .82; BOSSES.zeus.dm = .8; // Zeus má najhustejšie útoky, preto slabšie zásahy
// Božské relikvie – garantovaný poklad za prvé zabitie
const G = (slot, name, bag, proc) => ({ slot, name, bag, proc });
export const RELICS = {
  sobek: G('gloves', 'Sobekove čeľuste', { dmg: 14, crit: 5, hp: 25 }, { on: 'hit', ch: .1, do: 'nova', type: 'cold', mult: 1.3, r: 4, txt: '10 % šanca pri zásahu na prílivovú vlnu' }),
  anubis: G('amulet', 'Anubisove váhy', { hpp: 8, dmg: 12, cdr: 6 }, { on: 'kill', ch: .25, do: 'nova', type: 'pois', mult: 1.5, r: 3.6, txt: '25 % šanca, že zabitý nepriateľ morovo vybuchne' }),
  sekhmet: G('ring', 'Pazúr Sachmet', { as: 9, ls: 2 }, { on: 'crit', ch: .2, do: 'bolt', type: 'fire', mult: .8, n: 4, txt: '20 % šanca pri kritickom zásahu na ohnivé pazúry' }),
  ra: G('helm', 'Koruna Ra', { fire: 25, hp: 50, res: 10 }, { on: 'hit', ch: .06, do: 'meteor', type: 'fire', mult: 3.5, r: 3.6, txt: '6 % šanca pri zásahu privolať slnečný meteor' }),
  set: G('weapon', 'Sutechov zub', { dmg: 35, crit: 6, critd: 25 }, { on: 'hit', ch: .14, do: 'chain', type: 'light', mult: 1.2, n: 5, txt: '14 % šanca pri zásahu na blesk chaosu' }),
  poseidon: G('off', 'Srdce oceánu', { hp: 70, cold: 25, mpr: 3 }, { on: 'hurt', ch: .2, do: 'nova', type: 'cold', mult: 2.2, r: 5, txt: '20 % šanca pri zranení zaplaviť okolie' }),
  hecate: G('ring', 'Kľúč križovatiek', { cdr: 10, pois: 20, mf: 20 }, { on: 'kill', ch: .15, do: 'cdr', txt: '15 % šanca pri zabití prebiť všetky schopnosti' }),
  athena: G('chest', 'Aegis Atény', { arm: 90, dr: 7, res: 12, hp: 60 }, { on: 'hurt', ch: .18, do: 'nova', type: 'light', mult: 2, r: 5, txt: '18 % šanca pri zranení oslepiť okolie svetlom' }),
  hades: G('helm', 'Prilba neviditeľnosti', { evade: 10, hp: 80, dmg: 14 }, { on: 'roll', ch: 1, do: 'nova', type: 'pois', mult: 2, r: 4, txt: 'Úskok uvoľní zblúdilé duše' }),
  zeus: G('weapon', 'Diov blesk', { dmg: 45, light: 30, as: 12 }, { on: 'hit', ch: .2, do: 'chain', type: 'light', mult: 1.5, n: 6, txt: '20 % šanca pri zásahu na Diov blesk' }),
  vulcan: G('gloves', 'Rukavice výhne', { add: 22, fire: 25, hp: 80 }, { on: 'hit', ch: .08, do: 'meteor', type: 'fire', mult: 3.5, r: 4, txt: '8 % šanca pri zásahu na lávový úder' }),
  diana: G('boots', 'Dianine sandále', { ms: 24, evade: 8, crit: 6 }, { on: 'roll', ch: 1, do: 'bolt', type: 'cold', mult: 1.4, n: 8, txt: 'Úskok vystrelí osem mesačných šípov' }),
  janus: G('amulet', 'Kľúč Iana', { sk: 1, cdr: 12, dmg: 18 }, { on: 'crit', ch: .06, do: 'cdr', txt: '6 % šanca pri kritickom zásahu prebiť schopnosti' }),
  mars: G('weapon', 'Hnev Marsa', { dmg: 60, ls: 2, bossd: 20 }, { on: 'hit', ch: .15, do: 'nova', type: 'phys', mult: 1.8, r: 5, txt: '15 % šanca pri zásahu na bojovú rázovú vlnu' }),
  saturn: G('ring', 'Saturnov prstenec', { dmg: 30, cdr: 15, as: 12, hpp: 10 }, { on: 'kill', ch: .2, do: 'meteor', type: 'light', mult: 5, r: 5, txt: '20 % šanca pri zabití zrútiť čas' }),
};

// ---- Zóny ----
const T = (o) => o;
export const ZONES = [
  { act: 0, name: 'Brehy Nílu', lvl: 1, boss: 'sobek', mobs: ['skel', 'scarab', 'cobra', 'hyena', 'skelb', 'croc'], hazard: null,
    th: T({ floor: 'sand', fc: 0xd8b880, wall: 0xb08a58, trim: 0x3f8f8a, under: 'water', uc: [0x0f5a5a, 0x4fc0a8], fog: 0x9fc0a8, far: 120, sun: 0xffe0a8, si: 2.9, hemi: [0xbfe0e0, 0x7a6040, 1.1], torch: 0xffa040, props: ['column', 'palm', 'palm', 'reed', 'urnbig'], back: ['pyramid', 'obelisk', 'sphinx', 'palms'], air: 'mote' }),
    story: 'Níl stúpa a neklesá. Kto sa napije, zabudne, ktorý je rok. Sobek už nepozná vlastných kňazov.', goal: 'Rozbi tri Pečate času a poraz Sobeka.' },
  { act: 0, name: 'Údolie kráľov', lvl: 3, boss: 'anubis', mobs: ['mummy', 'skel', 'skelb', 'scarab', 'jackal'], hazard: null,
    th: T({ floor: 'stone', fc: 0xa8967a, wall: 0x6c5c4a, trim: 0xc09a40, under: 'fog', uc: [0x05100e, 0x1a4a40], fog: 0x0c1c1a, far: 75, sun: 0xb0e8d8, si: 1.9, hemi: [0x3f6a68, 0x2a2018, 1.0], torch: 0x4affc0, props: ['column', 'sarcoph', 'jackalst', 'urnbig', 'brokencol'], back: ['ruincol', 'obelisk', 'anubisst'], air: 'mote' }),
    story: 'Hroby sa otvorili zvnútra. Mŕtvi hovoria, že ich dávno súdili, no Anubis chce súdiť znova. A znova.', goal: 'Rozbi tri Pečate času a poraz Anubisa.' },
  { act: 0, name: 'Chrám krvavej levice', lvl: 6, boss: 'sekhmet', mobs: ['jackal', 'priest', 'hyena', 'scorp', 'skelb', 'mummy'], hazard: 'fire',
    th: T({ floor: 'stone', fc: 0xb8987c, wall: 0x7a4030, trim: 0xd8a040, under: 'water', uc: [0x3a0508, 0xa01a18], fog: 0x5a2018, far: 95, tele: 0xfff27a, sun: 0xffc090, si: 2.5, hemi: [0xc09a88, 0x402820, 1.0], torch: 0xff5a20, props: ['column', 'column', 'lionst', 'brazierbig', 'banner'], back: ['ruincol', 'pyramid', 'sphinx'], air: 'ember' }),
    story: 'Kedysi ju opili pivom zafarbeným načerveno, aby prestala vraždiť. Pivo došlo.', goal: 'Rozbi tri Pečate času a poraz Sachmet.' },
  { act: 0, name: 'Slnečná pyramída', lvl: 8, boss: 'ra', mobs: ['ushabti', 'priest', 'jackal', 'scorp', 'cobra', 'scarab'], hazard: 'sun',
    th: T({ floor: 'marble', fc: 0xe8cc90, wall: 0xc09848, trim: 0x2f5fa0, under: 'fog', uc: [0xc08a40, 0xffe0a0], fog: 0xe8c080, far: 130, sun: 0xfff0c0, si: 3.4, hemi: [0xfff0d0, 0x9a7040, 1.0], torch: 0xffd060, props: ['column', 'obelisksm', 'pharst', 'urnbig'], back: ['pyramid', 'pyramid', 'obelisk'], air: 'mote' }),
    story: 'Slnko nad pyramídou nezapadlo už deväťdesiat dní. Ra ho nepustí, lebo sa bojí, že ráno nepríde.', goal: 'Rozbi tri Pečate času a poraz Ra.' },
  { act: 0, name: 'Červená púšť Duatu', lvl: 10, boss: 'set', mobs: ['ushabti', 'scorp', 'priest', 'mummy', 'jackal', 'hyena', 'skelb'], hazard: 'storm',
    th: T({ floor: 'sand', fc: 0xb07a62, wall: 0x6a3a38, trim: 0xb04ad0, under: 'fog', uc: [0x1a0514, 0x7a1a4a], fog: 0x4a1424, far: 85, tele: 0xfff27a, sun: 0xffb8a4, si: 2.1, hemi: [0xa07a98, 0x3a2028, 1.1], torch: 0xd050ff, props: ['brokencol', 'crystal', 'deadtree', 'setst'], back: ['ruincol', 'crystalbig', 'pyramid'], air: 'sand' }),
    story: 'Za hranicou hrobov leží púšť, v ktorej ešte nikto nezomrel dvakrát. Sutech tu čaká a smeje sa.', goal: 'Rozbi tri Pečate času a poraz Sutecha.' },

  { act: 1, name: 'Utopený prístav', lvl: 12, boss: 'poseidon', mobs: ['triton', 'crab', 'satyr', 'harpy', 'hoplite'], hazard: 'wave',
    th: T({ floor: 'stone', fc: 0x98a8a0, wall: 0x5a6a70, trim: 0x3a7ab0, under: 'water', uc: [0x062a4a, 0x2a80b0], fog: 0x4a7088, far: 95, sun: 0xc0e0f0, si: 2.0, hemi: [0x90b8d0, 0x3a4a50, 1.1], torch: 0x60c0ff, props: ['greekcol', 'coral', 'amphora', 'brokencol', 'anchor'], back: ['ship', 'ruincol', 'rock'], air: 'rain' }),
    story: 'More vstúpilo do mesta po špičkách. Rybári vravia, že Poseidón hľadá niečo, čo mu Saturn vzal v detstve.', goal: 'Rozbi tri Pečate času a poraz Poseidóna.' },
  { act: 1, name: 'Les križovatiek', lvl: 14, boss: 'hecate', mobs: ['satyr', 'satyrb', 'lampad', 'hound', 'cyclops', 'harpy'], hazard: null,
    th: T({ floor: 'grass', fc: 0x86b07a, wall: 0x6e6258, trim: 0x7a68a8, under: 'fog', uc: [0x080a18, 0x2a2050], fog: 0x141a30, far: 72, sun: 0xb8c4ff, si: 2.7, hemi: [0x5a6aa0, 0x202a20, 1.05], torch: 0xb060ff, props: ['tree', 'tree', 'mushroom', 'brokencol', 'hecatest'], back: ['bigtree', 'bigtree', 'rock'], air: 'firefly' }),
    story: 'V lese sú tri cesty a všetky vedú na to isté miesto. Kto zapáli lampáš, ten sa nevráti.', goal: 'Rozbi tri Pečate času a poraz Hekaté.' },
  { act: 1, name: 'Padlá Akropola', lvl: 16, boss: 'athena', mobs: ['hoplite', 'golden', 'satyrb', 'harpy', 'mino', 'gorgon'], hazard: 'light',
    th: T({ floor: 'marble', fc: 0xe0dcd0, wall: 0xb8b0a0, trim: 0xd0a848, under: 'fog', uc: [0x6a90c0, 0xf0f0ff], fog: 0xb8cce0, far: 130, sun: 0xfff0d8, si: 3.0, hemi: [0xd0e4ff, 0x9a9080, 1.1], torch: 0xffc060, props: ['greekcol', 'greekcol', 'athenast', 'amphora', 'olive'], back: ['temple', 'ruincol', 'temple'], air: 'mote' }),
    story: 'Sochy zišli z podstavcov a stoja v bojovom šiku. Aténa plánuje vojnu, ktorá sa ešte nezačala.', goal: 'Rozbi tri Pečate času a poraz Aténu.' },
  { act: 1, name: 'Brány Hádu', lvl: 18, boss: 'hades', mobs: ['shade', 'hound', 'lampad', 'gorgon', 'cyclops', 'skel'], hazard: 'soul',
    th: T({ floor: 'dark', fc: 0x7c8a8c, wall: 0x48545a, trim: 0x3aa078, under: 'water', uc: [0x02140f, 0x1a7a50], fog: 0x061410, far: 72, sun: 0xa8ffd8, si: 1.9, hemi: [0x2f6a58, 0x101818, 1.15], torch: 0x4aff9a, props: ['deadtree', 'brokencol', 'skullpile', 'crystal', 'greekcol'], back: ['rock', 'crystalbig', 'ruincol'], air: 'soul' }),
    story: 'Charón odložil veslo. Duše prekračujú Styx pešo a voda im siaha po členky.', goal: 'Rozbi tri Pečate času a poraz Háda.' },
  { act: 1, name: 'Vrchol Olympu', lvl: 20, boss: 'zeus', mobs: ['golden', 'hoplite', 'mino', 'harpy', 'gorgon', 'cyclops', 'lampad'], hazard: 'storm',
    th: T({ floor: 'marble', fc: 0xd0d8e8, wall: 0x9aa8c8, trim: 0xe8c050, under: 'fog', uc: [0x2a3a6a, 0xb0c8f0], fog: 0x6a80b0, far: 115, sun: 0xe8f0ff, si: 2.4, hemi: [0xb0c8ff, 0x606880, 1.15], torch: 0x80d0ff, props: ['greekcol', 'greekcol', 'zeusst', 'brazierbig', 'crystal'], back: ['temple', 'temple', 'rock'], air: 'snow' }),
    story: 'Trón je prevrátený. Zeus sedí na zemi a počíta hromy. Medzi bleskom a hromom už nie je žiadny čas.', goal: 'Rozbi tri Pečate času a poraz Dia.' },

  { act: 2, name: 'Pompeje v popole', lvl: 22, boss: 'vulcan', mobs: ['ember', 'golem', 'legion', 'pilum', 'lemur', 'hound'], hazard: 'fire',
    th: T({ floor: 'dark', fc: 0x8c7a74, wall: 0x5c4642, trim: 0xb05a20, under: 'lava', uc: [0x3a0800, 0xff7a10], fog: 0x3a1410, far: 85, tele: 0xfff27a, sun: 0xffc4a0, si: 2.3, hemi: [0xa07868, 0x3a2018, 1.1], torch: 0xff6a20, props: ['romancol', 'brokencol', 'ashman', 'lavarock', 'amphora'], back: ['volcano', 'ruincol', 'rock'], air: 'ash' }),
    story: 'Hodiny v Pompejach ukazujú stále poludnie. Popol padá, ale nikdy nedopadne.', goal: 'Rozbi tri Pečate času a poraz Vulcana.' },
  { act: 2, name: 'Háj Diany', lvl: 24, boss: 'diana', mobs: ['wolf', 'strix', 'pilum', 'vestal', 'lemur', 'centur'], hazard: null,
    th: T({ floor: 'grass', fc: 0x86aaa2, wall: 0x5e666e, trim: 0xb0c8e0, under: 'water', uc: [0x0a1a3a, 0x4a78b0], fog: 0x1a2a48, far: 85, sun: 0xc0d8ff, si: 2.0, hemi: [0x7090c8, 0x283038, 1.1], torch: 0xa0d0ff, props: ['tree', 'cypress', 'cypress', 'stagst', 'romancol'], back: ['bigtree', 'temple', 'rock'], air: 'firefly' }),
    story: 'Mesiac sa v jazere Nemi odráža dvakrát. Druhý odraz strieľa šípy.', goal: 'Rozbi tri Pečate času a poraz Dianu.' },
  { act: 2, name: 'Fórum tisícich brán', lvl: 26, boss: 'janus', mobs: ['legion', 'augur', 'lemur', 'pilum', 'strix', 'golden', 'chrono'], hazard: 'void',
    th: T({ floor: 'marble', fc: 0xb0a4b8, wall: 0x6a5a80, trim: 0xe0b850, under: 'stars', uc: [0x0a0418, 0x6a30b0], fog: 0x201038, far: 95, sun: 0xe0c0ff, si: 2.1, hemi: [0x8a70c0, 0x302040, 1.15], torch: 0xc070ff, props: ['romancol', 'gate', 'augst', 'banner'], back: ['arch', 'arch', 'temple'], air: 'soul' }),
    story: 'Ianus drží kľúče od každej brány na tvojej ceste. Vrátane tej, za ktorou bol väznený Saturn.', goal: 'Rozbi tri Pečate času a postav sa Ianovi.' },
  { act: 2, name: 'Krvavé Koloseum', lvl: 28, boss: 'mars', mobs: ['gladi', 'legion', 'centur', 'pilum', 'wolf', 'golem', 'augur'], hazard: 'spear',
    th: T({ floor: 'sand', fc: 0xc09870, wall: 0x9a7a5a, trim: 0xb02a20, under: 'fog', uc: [0x2a0a08, 0x8a3a20], fog: 0x6a3a28, far: 100, tele: 0xfff27a, sun: 0xffc890, si: 2.7, hemi: [0xe0a880, 0x503020, 1.0], torch: 0xff8030, props: ['romancol', 'banner', 'banner', 'weaponrack', 'marsst'], back: ['arch', 'arch', 'ruincol'], air: 'sand' }),
    story: 'Dav na tribúnach je mŕtvy už storočia. Aj tak kričí. Palec ukazuje nadol od rána.', goal: 'Rozbi tri Pečate času a poraz Marsa.' },
  { act: 2, name: 'Trón času', lvl: 30, boss: 'saturn', mobs: ['chrono', 'golden', 'centur', 'augur', 'golem', 'strix', 'gladi', 'shade'], hazard: 'void',
    th: T({ floor: 'dark', fc: 0x7a6c86, wall: 0x443658, trim: 0xffc040, under: 'stars', uc: [0x040208, 0xb07820], fog: 0x120a1c, far: 95, sun: 0xffd890, si: 2.0, hemi: [0x80609a, 0x302018, 1.15], torch: 0xffc040, props: ['romancol', 'hourglass', 'crystal', 'brokencol', 'gearst'], back: ['gear', 'arch', 'crystalbig'], air: 'soul' }),
    story: 'Pod Kapitolom je miestnosť, v ktorej sa ešte nič nestalo. V nej sedí Saturn a je.', goal: 'Rozbi tri Pečate času a ukonči hostinu Saturna.' },
];
export const ACTS = [
  { name: 'Dejstvo I — Egypt', town: 'Oáza Heliopolis', intro: ['Bohovia nezomierajú. Dá sa im však ukradnúť čas.', 'Pod Rímom sa prebudil Saturn, ktorý kedysi zožral vlastné deti. Tentoraz je hladnejší: požiera celé panteóny. Z jeho úst sa sype Prach času a každý boh, ktorý ho vdýchne, zabudne, kým bol.', 'V tebe ostala Iskra, posledná hodina, ktorú nestihol zjesť. Začni pri Níle.'],
    th: { ...ZONES[0].th, far: 130, fog: 0xc8b890, sun: 0xffd8a0, uc: [0x1a7070, 0x70d8c0] }, npcs: [['Nefret, kňažka', 'story', { b: 'hum', head: 'pharaohf', skin: 0xb07a50, cloth: 0xf0ece0, metal: 0xe0b040, robe: 1 }], ['Baki, obchodník', 'shop', { b: 'hum', head: 'turban', skin: 0x8a5a38, cloth: 0x2f7a7a, metal: 0xd8a83a, robe: 1, bulk: 1.3 }], ['Ptahotep, kováč', 'smith', { b: 'hum', head: 'bald', skin: 0x7a4a30, cloth: 0x5a4030, metal: 0x8a8a8a, bulk: 1.4, wpn: 'hammer', skirt: 1 }]] },
  { name: 'Dejstvo II — Grécko', town: 'Delfy', intro: ['Sutechova smrť otvorila bránu cez more.', 'Olymp mlčí. Zeus je Saturnov syn a hanbí sa to priznať: jeho otec sa vrátil a ani jeden z Olympanov to nepovedal nahlas.', 'Pýthia v Delfách ťa vraj čaká. Už tridsať rokov.'],
    th: { ...ZONES[7].th, uc: [0x3a6a90, 0xd8ecff], fog: 0xb0c8d8 }, npcs: [['Pýthia, veštkyňa', 'story', { b: 'hum', head: 'hood', skin: 0xd8b090, cloth: 0xe8e0d0, metal: 0xc0a040, robe: 1, glow: 0xa0ffd0 }], ['Eumaios, obchodník', 'shop', { b: 'hum', head: 'beard', skin: 0xc08a60, cloth: 0x7a4a2a, metal: 0xa08040, robe: 1, bulk: 1.3, hair: 0x6a4a30 }], ['Daidalos, majster', 'smith', { b: 'hum', head: 'beard', skin: 0xc09070, cloth: 0x3a5a7a, metal: 0xd0a040, wpn: 'hammer', skirt: 1, hair: 0xd0d0d0 }]] },
  { name: 'Dejstvo III — Rím', town: 'Ostrov na Tibere', intro: ['Zeus padol a s ním posledný zámok.', 'Rím ešte stojí, lebo Saturn si ho necháva na koniec. Večné mesto chutí najlepšie.', 'Niekto však Saturnovi otvoril dvere. Niekto, kto má kľúče od všetkých brán.'],
    th: { ...ZONES[11].th, floor: 'stone', fc: 0xb09a80, fog: 0x8a7078, sun: 0xffc8a0, si: 2.6, far: 120, hemi: [0xd8b0b0, 0x504038, 1.1], torch: 0xffa050, props: ['romancol', 'cypress', 'amphora', 'banner'], air: 'mote' }, npcs: [['Sibyla, prorokyňa', 'story', { b: 'hum', head: 'hood', skin: 0xc8a890, cloth: 0x6a1f3a, metal: 0xd8b050, robe: 1, glow: 0xffc060 }], ['Crassus, obchodník', 'shop', { b: 'hum', head: 'bald', skin: 0xd0a080, cloth: 0xf0ece0, metal: 0xb01a3a, robe: 1, bulk: 1.5 }], ['Livia, zbrojárka', 'smith', { b: 'hum', head: 'tiara', skin: 0xc89070, cloth: 0x7a2a20, metal: 0xb0b0b8, wpn: 'hammer', skirt: 1, hair: 0x5a2a1a }]] },
];
export const TALK = [ // rozhovor pred zónou podľa počtu porazených bossov
  'Púšť bez vody je za tebou a tvoj tieň sa neskracuje. Takže je to pravda: máš v sebe Iskru. Sobek zaplavil dolné brehy. V jeho svätyni sú tri Pečate času. Rozbi ich, inak ho nezraníš.',
  'Voda klesá, videla som to z terasy. Teraz sa však hýbu hroby. Anubis váži srdcia živých. Choď, kým sa nedostane k môjmu.',
  'Anubis bol najláskavejší z nich. Pamätaj si ho takého. Sachmet láskavá nebola nikdy, ani pred Prachom. Neukazuj jej chrbát.',
  'Deväťdesiat dní bez noci. Deti už nevedia, čo sú hviezdy. Ra nie je zlý, len vystrašený. Boh, ktorý sa bojí, je však horší než ten, ktorý zúri.',
  'Ostal Sutech. Prach mu netreba, zradil by nás aj bez neho. Ale práve on vie, kto Saturna pustil. Vypáč to z neho.',
  'Meškáš tridsať rokov. Nevadí, víno je aspoň lepšie. More zobralo prístav a Poseidón v ňom chodí po uliciach. Hľadá svoje detstvo.',
  'Počula som, že more dýcha. Dobre. V lese za Delfami stojí Hekaté na každej križovatke naraz. Neodpovedaj, keď ťa osloví menom.',
  'Hekaté mi kedysi držala lampáš. Hore na Akropole je to horšie: Aténa vypočítala, že ľudstvo prehrá, a tak ho chce poraziť prvá.',
  'Pre Aténu budem plakať neskôr. Hádova brána je otvorená dokorán a mŕtvi si pýtajú cestu domov. Zíď dolu. Neobzeraj sa.',
  'Zostup do Hádu aj návrat sú za tebou. To zvládli štyria a jeden z nich sa obzrel. Zostáva Zeus. Je to syn, ktorý raz už otca porazil. Preto ho Saturn zlomil prvého.',
  'Čítala som o tebe v knihe, ktorú som spálila. Vulcanus kuje pre Saturna zuby. Áno, zuby. Pompeje za to zaplatili. Zastav výheň.',
  'Kladivo stíchlo. Diana loví v háji pri Nemi všetko, čo má tep. Ty ho máš hlasný.',
  'Teraz pravda, ktorej sa nikto nepotešil. Saturna väznila brána a každú bránu stráži Ianus. Otvoril ju sám. Choď na Fórum a opýtaj sa ho prečo.',
  'Ianus videl budúcnosť, kde Saturn umrie, len ak ho niekto pustí von. Takže ťa vlastne poslal on. Medzi tebou a trónom už stojí iba Mars. Dav ho miluje.',
  'Mars padol v stoji, ako chcel. Teraz už len on. Saturn ti ponúkne čas: roky a stratených blízkych. Neber si ani minútu.',
  'Počuješ? Zvony v meste bijú rôzne hodiny. Nikto ich nezladil. Znamená to, že čas zasa patrí všetkým.',
];
export const ENDING = ['Saturn sa rozsypal na piesok a každé zrnko bolo niečí deň.', 'V Heliopolise po deväťdesiatich dňoch zapadlo slnko. V Delfách sa Pýthia prvýkrát netušila, čo bude zajtra, a smiala sa. V Ríme nikto nič nezbadal, ako to v Ríme býva.', 'Iskra v tebe dohorela. Ostal po nej obyčajný tep. Bije presne raz za sekundu.', 'Ďakujeme za hranie.'];
export const TIPS = ['Úskok (medzerník) ťa na okamih urobí nezraniteľným. Preskoč ním rázové vlny.', 'Oranžové plochy na zemi ukazujú, kam dopadne úder.', 'Schopnosti na úrovni 5, 10 a 15 získajú vylepšenie. Na úrovni 20 sa premenia na vrcholnú formu.', 'Kováč vie predmet vylepšiť aj prekovať jeho vlastnosti.', 'Klávesa T otvorí portál do mesta. Po návrate pokračuješ z toho istého miesta.', 'V každej zóne je ukrytá Relikvia, ktorá dáva pasívny bod.', 'Fľaštičky sa dopĺňajú zabíjaním.', 'Po každom bohovi si vyberieš jeden dar. Voľba je trvalá.', 'Elitní nepriatelia majú farebnú auru a lepšiu korisť.', 'Klávesou X zdvihneš všetku korisť okolo seba.', 'Ružová žiara znamená predmet triedy Chaos. Sú rovnako silné ako božské, len oveľa divokejšie.', 'Červená žiara znamená predmet triedy Immortal. Padá až v Novej hre+ a nesie dve až štyri pasívne schopnosti. Vlastnosti s hviezdičkou sú o polovicu silnejšie.'];
// ---- názvy zložené z viacerých slov ----
const WHEN = { hit: '{0} % šanca pri zásahu', kill: '{0} % šanca pri zabití', crit: '{0} % šanca pri kritickom zásahu', hurt: '{0} % šanca pri zranení', roll: 'Pri úskoku' };
export const procText = (q) => q.txt ? Tr(q.txt) : `${Tr(WHEN[q.on], Math.round(q.ch * 100))}: ${Tr(q.e)}${q.icd >= 1.5 ? ` (${Tr('najviac raz za {0} s', q.icd)})` : ''}`;
export function itName(it) {
  const n = it.name; if (LANG === 'sk' || it.rar === 0 || it.rar > 2) return Tr(n);
  if (it.rar === 1) { const b = (BASES[it.ico] || []).filter(q => n.startsWith(q)).sort((x, y) => y.length - x.length)[0]; return b ? n === b ? Tr(b) : Tr(b) + ' ' + Tr(n.slice(b.length + 1)) : Tr(n); }
  const a = RARE_A.find(q => n.startsWith(q + ' ')); return a ? Tr(a) + ' ' + Tr(n.slice(a.length + 1)) : Tr(n);
}
// prívlastky elity podľa rodu mena (nemecké prídavné mená majú v slovníku tvar bez koncovky)
const FSK = ['mummy', 'cobra', 'hyena', 'harpy', 'gorgon', 'lampad', 'vestal', 'ushabti', 'strix'], FDE = [...FSK, 'crab', 'ember'], low = (s) => s[0].toLowerCase() + s.slice(1);
export function eliteName(id, mods, n) {
  const F = (LANG === 'de' ? FDE : FSK).includes(id), l = mods.map(k => Tr(ELITE[k])); if (LANG === 'en') return [...l, n].join(' ');
  return l.map((a, i) => { if (LANG === 'de') a += F ? 'e' : 'er'; else if (F) a = a.replace(/ý$/, 'á').replace(/y$/, 'a'); return i ? low(a) : a; }).join(' ') + ' ' + (LANG === 'sk' || /^[\p{L}]+er? \p{Lu}/u.test(n) ? low(n) : n);
}
export function mobName(m) {
  if (!m) return ''; if (m.named) return m.uq ? Tr(m.nm) : Tr('{0}, strážca pečate', m.nm); if (m.boss || !m.mods || !m.mods.length) return Tr(m.name);
  return eliteName(m.def, m.mods, Tr(m.d.name));
}
ZONES.forEach((z, i) => { z.th.look = LOOKS[i]; }); ACTS.forEach((a, i) => { a.th.look = TOWNS[i]; });
