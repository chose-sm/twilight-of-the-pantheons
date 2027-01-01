// created by Samuel 31.12.2026
// ===== Zásoby, cesty, štýly a spojenia lovkyne, mága a kňaza =====
export const RAN = {
  max: 5, meno: 'Stopa', popis: 'Strely nechávajú na nepriateľovi stopy a robia z neho korisť. Sokol a Smrtiaca strela stopy minú: za každú zrania o 15 % viac.',
  cesta: { name: 'Cesta lovu', desc: 'Pasívky, ktoré platia pre všetky schopnosti lovkyne. Strely nechávajú na koristi stopy, sokol a Smrtiaca strela ich míňajú.', v: [
    { n: 'Stopa', ico: 'evil-eye-red-1', c: '#ff8a5a', k: [['Stopy vydržia o 3 s dlhšie', {}, { tim: 3 }], ['Korisť unesie o jednu stopu viac', {}, { max: 1 }], ['Strela má 20 % šancu nechať o stopu viac', {}, { dbl: 20 }], ['Každá minutá stopa pridá ďalšie 3 % poškodenia', {}, { pw: 3 }]], e: ['Neomylná', 'Korisť unesie o ďalšiu stopu viac a s 30 % šancou sa stopy neminú.', {}, { max: 1, keep: 30 }, 'evil-eye-red-3'] },
    { n: 'Luk', ico: 'needles-royal-2', c: '#ffd98a', k: [['', { crit: 2 }], ['', { as: 4 }], ['', { critd: 10 }], ['', { far: 8 }]], e: ['Ruka Artemis', 'Tvoje rany z diaľky sú oveľa silnejšie a presnejšie.', { crit: 4, critd: 20, far: 12 }, {}, 'beam-jade-3'] },
    { n: 'Pasce', ico: 'vines-jade-2', c: '#9adf7a', k: [['', { aoe: 5 }], ['', { ccd: 8 }], ['', { pois: 10 }], ['', { ccd: 10 }]], e: ['Lovecká trpezlivosť', 'Tvoje omráčenia trvajú o 50 % dlhšie a omráčení dostávajú vyššie poškodenie.', { ccd: 20 }, { stun: 50 }, 'vines-eerie-2'] },
    { n: 'Svorka', ico: 'wild-orange-1', c: '#a8d0ff', k: [['', { minion: 8 }], ['', { ms: 3 }], ['', { minion: 10 }], ['', { hpp: 6 }]], e: ['Krv svorky', 'Každá minutá stopa ťa vylieči o 1,5 % života a spojenci sú silnejší.', { minion: 20 }, { heal: 1.5 }, 'wild-jade-2'] },
  ] },
  styl: { n: ['Korisť', 'Pasce', 'Svorka'], c: ['#ff8a5a', '#9adf7a', '#a8d0ff'], d: ['Vyberieš si cieľ, označíš ho a jednou ranou zložíš.', 'Pripravíš miesto, nepriatelia doň vojdú a už neodídu.', 'Vlci a sokol lovia s tebou.'], s: [0, 0, 1, 0, 1, 1, 2, 2, 1, 2, 0, 2] },
  spoj: [
    { a: 7, b: 8, st: 2, n: 'Sokol na povraze', d: 'Prvý úder sokola zasiahne aj všetkých zviazaných nepriateľov.' },
    { a: 5, b: 4, st: 1, n: 'Zavreté dvere', d: 'Dážď šípov zraňuje nepriateľov v čeľustiach o 40 % viac.' },
    { a: 9, b: 10, st: 0, n: 'Rana z tieňa', d: 'Smrtiaca strela vystrelená z Číhania prerazí všetkých a má o 4 s kratšie prebíjanie.' },
    { a: 6, b: 11, st: 2, n: 'Nočný lov', d: 'Vlci v Mesačnom revíri zraňujú o 50 % viac.' },
    { a: 2, b: 5, st: 1, n: 'Falošná stopa', d: 'Tieňový skok nechá na mieste odchodu jedny čeľuste.' },
    { a: 0, b: 7, st: 0, n: 'Dva páry očí', d: 'Každý dvanásty zásah koristi Strelou zavolá sokola na jeden úder.' },
  ],
};
export const MAG = {
  max: 5, meno: 'Súzvuk', popis: 'Keď nepriateľa zasiahnu po sebe dva rôzne živly, spoja sa: oheň a ľad vybuchnú parou, blesk preskočí zo zmrznutého na ďalších, blesk a oheň omráčia. Každé spojenie pridá bod súzvuku. Meteor, Slnečný lúč a Kryštálový štít ho minú a sú silnejšie.',
  cesta: { name: 'Cesta živlov', desc: 'Pasívky, ktoré platia pre všetky kúzla mága. Spájanie rôznych živlov nabíja súzvuk, veľké kúzla ho míňajú.', v: [
    { n: 'Súzvuk', ico: 'runes-magenta-2', c: '#c9a0ff', k: [['Súzvuk vyprchá o 3 s neskôr', {}, { tim: 3 }], ['Súzvuk pojme o bod viac', {}, { max: 1 }], ['Spojenie živlov má 20 % šancu pridať o bod viac', {}, { dbl: 20 }], ['Každý minutý bod súzvuku pridá ďalšie 2 % poškodenia', {}, { pw: 2 }]], e: ['Dokonalý súzvuk', 'Súzvuk pojme o ďalší bod viac a s 30 % šancou sa pri použití neminie.', {}, { max: 1, keep: 30 }, 'runes-magenta-3'] },
    { n: 'Živly', ico: 'light-air-fire-2', c: '#ff9a5a', k: [['', { fire: 7 }], ['', { cold: 7 }], ['', { light: 7 }], ['', { aoe: 5 }]], e: ['Zrážka živlov', 'Spojenia živlov zraňujú o 50 % viac.', { dmg: 4 }, { rk: 50 }, 'explosion-magenta-2'] },
    { n: 'Prameň', ico: 'fog-water-air-2', c: '#7ac8ff', k: [['', { mpp: 10 }], ['', { mpr: 2 }], ['', { cdr: 4 }], ['', { mok: 2 }]], e: ['Bezodný prameň', 'Každý minutý bod súzvuku ťa vylieči o 1,5 % života a kúzla sa rýchlejšie prebíjajú.', { cdr: 8 }, { heal: 1.5 }, 'heal-jade-2'] },
    { n: 'Závoj', ico: 'protect-sky-1', c: '#a8e8e0', k: [['', { hpp: 5 }], ['', { res: 4 }], ['', { evade: 2 }], ['', { hpp: 6 }]], e: ['Živelný plášť', 'Za každý bod súzvuku dostávaš o 3 % nižšie poškodenie.', { dr: 2 }, { dr: 3 }, 'protect-sky-1'] },
  ] },
  styl: { n: ['Oheň', 'Ľad', 'Blesk'], c: ['#ff8a4a', '#8fd8ff', '#ffe27a'], d: ['Spáliš všetko a zem horí ďalej.', 'Zastavíš nepriateľov a potom ich rozbiješ.', 'Si rýchly a zasiahneš celé okolie.'], s: [2, 0, 2, 1, 2, 0, 2, 1, 0, 1, 0, 1] },
  spoj: [
    { a: 7, b: 1, st: 0, n: 'Tepelný šok', d: 'Ohnivá guľa zraňuje zmrznutých a podchladených nepriateľov o 50 % viac.' },
    { a: 8, b: 0, st: 0, n: 'Iskra cez plameň', d: 'Iskra, ktorá preletí Ohnivou stenou, sa vznieti a zraňuje o 60 % viac.' },
    { a: 9, b: 2, st: 1, n: 'Odraz v kryštáli', d: 'Teleport počas Kryštálového štítu nechá na mieste odchodu výbuch ľadových črepov.' },
    { a: 11, b: 5, st: 1, n: 'Zastavená hviezda', d: 'Meteor zraňuje nepriateľov v Presýpacích hodinách o 60 % viac.' },
    { a: 10, b: 6, st: 2, n: 'Slnko v búrke', d: 'Slnečný lúč zraňuje počas Búrky Amona o 40 % viac.' },
    { a: 3, b: 4, st: 2, n: 'Ľadový vodič', d: 'Reťazový blesk nestráca silu na zmrznutých: za každého preskočí o jedného nepriateľa ďalej.' },
  ],
};
export const NEC = {
  max: 8, meno: 'Duše', popis: 'Duše padlých nepriateľov prídu k tebe. Obeta, Žatva a Prechod tieňom ich pridávajú tiež. Roj duší a Strážca Duatu ich minú: čím viac duší, tým sú silnejší.',
  cesta: { name: 'Cesta podsvetia', desc: 'Pasívky, ktoré platia pre všetky schopnosti kňaza. Mŕtvi ti nechávajú duše, Roj duší a Strážca Duatu ich míňajú.', v: [
    { n: 'Duše', ico: 'link-eerie-2', c: '#8ff0c0', k: [['Duše vydržia o 3 s dlhšie', {}, { tim: 3 }], ['Uneseš o dušu viac', {}, { max: 1 }], ['Padlý má 20 % šancu nechať o dušu viac', {}, { dbl: 20 }], ['Každá minutá duša pridá ďalšie 2 % poškodenia', {}, { pw: 2 }]], e: ['Prievozník', 'Uneseš o ďalšiu dušu viac a s 30 % šancou sa duše neminú.', {}, { max: 1, keep: 30 }, 'link-eerie-3'] },
    { n: 'Armáda', ico: 'horror-acid-2', c: '#d8d0a8', k: [['', { minion: 8 }], ['', { hpp: 5 }], ['', { minion: 10 }], ['', { armp: 10 }]], e: ['Vojvodca mŕtvych', 'Tvoji mŕtvi sú oveľa silnejší a za každú dušu dostávaš o 2 % nižšie poškodenie.', { minion: 22 }, { dr: 2 }, 'horror-acid-3'] },
    { n: 'Kliatby', ico: 'evil-eye-eerie-2', c: '#b48aff', k: [['', { pois: 8 }], ['', { dotd: 8 }], ['', { ccd: 8 }], ['', { aoe: 6 }]], e: ['Dych hrobky', 'Tvoje jedy a krvácania sú oveľa silnejšie a omráčenia trvajú o 50 % dlhšie.', { dotd: 20, pois: 8 }, { stun: 50 }, 'fog-acid-3'] },
    { n: 'Večnosť', ico: 'heal-jade-2', c: '#7ae0a0', k: [['', { hpp: 5 }], ['', { hok: 8 }], ['', { ls: .5 }], ['', { mpr: 2 }]], e: ['Druhé srdce', 'Každá minutá duša ťa vylieči o 1,2 % života.', { hpp: 6 }, { heal: 1.2 }, 'heal-jade-2'] },
  ] },
  styl: { n: ['Duše', 'Armáda', 'Kosti a kliatby'], c: ['#8ff0c0', '#e0d6a8', '#b48aff'], d: ['Zbieraš duše a posielaš ich na nepriateľov.', 'Bojujú za teba mŕtvi. Môžeš ich aj obetovať.', 'Uzavrieš cestu, prekľaješ dav a roztrhneš ho.'], s: [0, 2, 1, 0, 2, 2, 1, 1, 2, 0, 0, 1] },
  spoj: [
    { a: 2, b: 7, st: 1, n: 'Nový nábor', d: 'Po Obete vstanú z popola dvaja kostlivci, ktorí bojujú 12 s.' },
    { a: 8, b: 1, st: 2, n: 'Kosť ku kosti', d: 'Kostený oštep, ktorý preletí Kostenou stenou, zraňuje o 60 % viac.' },
    { a: 5, b: 9, st: 0, n: 'Žatva prekliatych', d: 'Žatva zraňuje prekliatych o 50 % viac a každý z nich dá dušu.' },
    { a: 11, b: 6, st: 1, n: 'Doma', d: 'Strážca udiera v Bráne Duatu o 50 % silnejšie.' },
    { a: 10, b: 4, st: 0, n: 'Nepokojné telá', d: 'Nepriateľ zabitý Rojom duší hneď vybuchne.' },
    { a: 3, b: 0, st: 0, n: 'Z druhej strany', d: 'Po Prechode tieňom sa ďalšie tri Morové strely rozdelia na tri lebky.' },
  ],
};
