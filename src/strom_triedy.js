// created by Samuel 31.12.2026
// ===== Stromy nových schopností lovkyne, mága a kňaza a vetvy pasívok ku všetkým ich schopnostiam =====
export const stromyTried = ({ S, F, D, A, C, T, N, X }) => ({
  // ---------- Lovkyňa ----------
  r7: S([
    F('Hniezdo na skale', 'Sokol udrie o tri razy viac.', 'wind-sky-3', { ut: 3 }, D(35), ['+2 údery', { ut: 2 }]),
    F('Pár sokolov', 'Naraz zaútočia dva sokoly, každý má 70 % sily.', 'link-royal-1', { par: 2 }, D(35), C(25)),
    F('Orol Diov', 'Namiesto sokola príde orol. Udrie len raz, no päťnásobnou silou a zraní aj okolie.', 'beam-orange-3', { '=ut': 1, '*dm': 5, psc: .8, r2: 3 }, D(50), ['Nepriatelia pod 30 % života dostanú trojnásobné poškodenie', { ex: .3 }]),
  ], ['fire', 'light', 'cold'], ['dm', 'cr', 'cd'], ['Kráľ neba', 'Kam sokol udrie, tam sa otvorí nebo a zasypú to šípy.', 'light-air-fire-3', { multP: .5, ut: 1, xs: [{ at: 'aim', delay: .4, do: 'rain', m: .3, r: 4 }, { at: 'aim', delay: .5, do: 'lwave', type: 'light', m: .6, r: 7 }] }]),
  r8: S([
    F('Sťahujúca slučka', 'Povraz zviazaných pritiahne tesne k sebe.', 'vines-plain-2', { stah: 1 }, A(25), D(50)),
    F('Medený drôt', 'Povrazom beží prúd: zviazaní cítia o desatinu každej rany viac.', 'lightning-orange-2', { zd: .1, zv: 1 }, D(40), ['Zviazaní cítia ešte o 5 % každej rany viac', { zd: .05 }]),
    F('Dlhá reťaz', 'Zviaže o štyroch nepriateľov viac.', 'link-spirit-2', { n: 4 }, A(30), T(35)),
  ], ['fire', 'cold', 'pois'], ['du', 'cd', 'vn'], ['Ariadnina niť', 'Povraz zviaže o štyroch nepriateľov viac, na každom nechá dve stopy a do uzla udrie vlna bleskov.', 'link-royal-2', { n: 4, zk: 2, xs: [{ at: 'aim', delay: .4, do: 'lwave', type: 'light', m: 1.2, r: 7 }] }]),
  r9: S([
    F('Vlčí krok', 'Počas číhania sa pohybuješ o ďalších 40 % rýchlejšie a dostávaš o 30 % nižšie poškodenie.', 'haste-sky-2', { cms: 40, cdr: 30 }, T(40), C(25)),
    F('Dýmovnica', 'Dym omráči a otrávi široké okolie.', 'fog-acid-2', { '*r': 1.6, xs: [{ do: 'nova', type: 'pois', m: .8, r: 5.5 }] }, D(60), ['Zasiahnutí dostávajú o 30 % vyššie poškodenie', { vn: 30 }]),
    F('Prvá krv', 'Rana z úkrytu zraní o ďalších 80 % viac.', 'evil-eye-red-3', { cb: .8 }, ['Rana z úkrytu zraní o ďalších 40 % viac', { cb: .4 }], ['Po použití +20 % rýchlosť útoku na 4 s', { aft: { as: 20 } }]),
  ], ['cold', 'fire', 'pois'], ['cd', 'sh', 'wi'], ['Bohyňa v lese', 'Číhanie ťa vylieči o štvrtinu života a zostanú po ňom dvaja dvojníci.', 'evil-eye-eerie-3', { cih: .25, cb: .5, xs: [{ do: 'turret', m: .6, T: .3, dur: 5, model: 'arrow' }, { at: 'aim', do: 'turret', m: .6, T: .3, dur: 5, model: 'arrow' }] }]),
  r10: S([
    F('Kosť a brnenie', 'Strela prerazí každého a po zásahu z nej vyletia črepy.', 'needles-fire-3', { pierce: 20, frag: 5 }, D(40), ['+3 črepy', { frag: 3 }]),
    F('Smrteľný výdych', 'Každá minutá stopa pridá strele ešte o 15 % viac.', 'horror-red-2', { hnp: 15 }, D(35), C(25)),
    F('Hrom v tulci', 'Strela pri zásahu vybuchne a omráči.', 'explosion-orange-3', { hx: 3.2, stun: .8 }, ['Oblasť +35 %', { '*hx': 1.35 }], D(45)),
  ], ['fire', 'light', 'cold'], ['dm', 'cr', 'bo'], ['Posledný šíp Artemis', 'Strela má o 60 % vyššie poškodenie a zem v jej dráhe sa roztrhne.', 'beam-royal-2', { multP: .6, xs: [{ do: 'rift', type: 'fire', m: .25, n: 1 }, { at: 'aim', do: 'hunt', m: .15, n: 6 }] }]),
  r11: S([
    F('Kráčajúci mesiac', 'Svetlo ide samo za korisťou.', 'light-sky-3', { fol: 4 }, T(35), A(20)),
    F('Posvätný háj', 'Zo svetla nikto neujde a nepriatelia vnútri dostávajú o 30 % vyššie poškodenie.', 'vines-jade-2', { fence: 1, vul: 30 }, ['Vnútri o ďalších 30 % vyššie poškodenie', { vul: 30 }], T(30)),
    F('Nočné krídla', 'Každé dve sekundy na niekoho vo svetle zaútočí sokol.', 'wild-jade-2', { rsok: 4 }, D(50), ['Strieľaš v ňom o ďalších 15 % rýchlejšie', { ras: 15 }]),
  ], ['fire', 'light', 'pois'], ['du', 'ar', 'cd'], ['Noc bez konca', 'Vo svetle pribúdajú dve stopy naraz, máš o 15 % vyššiu kritickú šancu a pri vzniku pribehne svorka.', 'runes-blue-3', { zk: 1, rcr: 15, multP: .6, xs: [{ do: 'legion', unit: 'wolf', m: 1.6, n: 3, dur: 12 }] }]),
  // ---------- Mág ----------
  m7: S([
    F('Široký nádych', 'Vietor fúka do polkruhu a siaha ďalej.', 'fog-sky-2', { arc: 1.6, '*r': 1.15 }, D(35), T(35)),
    F('Víchrica', 'Vietor nepriateľov odtláča a na konci pred tebou vybuchne ľad.', 'wind-blue-2', { dkn: 1, kon: 3.5 }, D(40), ['Počas vetra kráčaš takmer normálne', { kms: 1 }]),
    F('Hlboký mráz', 'Zamrznutie trvá o 1,5 s dlhšie a zasiahnutí dostávajú o 25 % vyššie poškodenie.', 'ice-blue-2', { dfz: 1.5, vn: 25 }, D(40), C(30)),
  ], ['fire', 'light', 'pois'], ['ar', 'du', 'vn'], ['Boreas', 'Z vetra vyletia ľadové črepy na všetky strany a zem zamrzne.', 'ice-sky-3', { multP: .5, xs: [{ do: 'ring', m: 1.6, n: 16 }, { delay: .7, do: 'ring', m: 1.6, n: 16 }, { delay: 1.2, do: 'frost', m: 2, r: 9 }] }]),
  m8: S([
    F('Dvojitá stena', 'Za prvou stenou vyrastie druhá.', 'fireball-red-2', { sn: 1 }, D(30), ['Ešte jedna stena', { sn: 1 }]),
    F('Kráčajúci oheň', 'Stena sa pomaly valí od teba.', 'fire-arrows-2', { posun: 1.7 }, D(45), T(35)),
    F('Ohnivá pevnosť', 'Stena je o 60 % dlhšia a na začiatku omráči všetkých, na ktorých vyrastie.', 'shielding-fire-2', { len: 5.4, xs: [{ at: 'aim', do: 'nova', m: 2.4, r: 4 }] }, D(40), C(25)),
  ], ['cold', 'light', 'pois'], ['du', 'dm', 'vn'], ['Hradby Karnaku', 'Vyrastú dve steny naviac a z neba na ne padajú skaly.', 'light-air-fire-3', { sn: 2, multP: .25, xs: [{ at: 'aim', do: 'mwave', m: 2.6, n: 10 }] }]),
  m9: S([
    F('Hrubý kryštál', 'Kryštál zachytí o 80 % viac.', 'protect-sky-1', { stk: .2 }, ['Kryštál zachytí ešte o 40 % viac', { stk: .1 }], T(40)),
    F('Mrazivá žiara', 'Kým kryštál drží, mrazí a zraňuje všetkých blízko teba.', 'ice-sky-2', { kmr: .14 }, D(50), T(40)),
    F('Prasknutý ľad', 'Po prasknutí máš 5 s o 40 % vyššie poškodenie.', 'explosion-sky-2', { krel: { dmg: 40 } }, D(50), ['Zmrazí o 1 s dlhšie', { kfz: 1 }]),
  ], ['fire', 'light', 'pois'], ['cd', 'ar', 'sh'], ['Večný ľad', 'Kryštál zachytí dvojnásobok a prasknutie vyšle tri vlny bleskov a črepy.', 'ice-sky-3', { stk: .25, crp: 14, xs: [{ at: 'end', do: 'lwave', type: 'light', m: .7, r: 10 }] }]),
  m10: S([
    F('Priama žiara', 'Lúč je o 60 % dlhší a silnejší.', 'beam-orange-3', { '*len': 1.6, multP: .25 }, D(35), ['Bossom a elitám ešte o 50 % viac', { bd: 50 }]),
    F('Hranol', 'Lúč je trikrát širší.', 'light-royal-2', { '*sir': 3 }, D(35), T(30)),
    F('Kráčajúce slnko', 'Pri svietení môžeš chodiť a lúč trvá o 40 % dlhšie.', 'haste-fire-2', { kms: 1, '*dur': 1.4 }, D(40), C(25)),
  ], ['cold', 'light', 'pois'], ['dm', 'du', 'cd'], ['Ra na poludnie', 'Na konci lúča sa zrúti obloha a kde svietil, tam horí zem.', 'beam-royal-2', { multP: .4, kon: 4, xs: [{ at: 'aim', delay: 1.2, do: 'mwave', m: 1.8, n: 12 }] }]),
  m11: S([
    F('Zlomené hodiny', 'Uloží sa ešte štvrtina rán navyše.', 'runes-orange-3', { ulk: .25 }, D(50), T(20)),
    F('Zberač času', 'Kým stojíš v hodinách, tvoje schopnosti sa prebíjajú trikrát rýchlejšie.', 'haste-royal-2', { hcd: 2 }, T(25), C(20)),
    F('Hrobka storočí', 'Nepriatelia vnútri dostávajú o 35 % vyššie poškodenie a na konci ostanú omráčení.', 'runes-magenta-2', { vul: 35, hst: 1.2 }, A(25), D(50)),
  ], ['fire', 'cold', 'pois'], ['ar', 'du', 'cd'], ['Pán času', 'Keď hodiny dotečú, čas sa zastaví všade a obloha udrie bleskami.', 'runes-royal-1', { multP: .7, ulk: .15, xs: [{ at: 'aim', delay: 3, do: 'time', m: .5 }, { at: 'aim', delay: 3.1, do: 'lwave', m: .7, r: 9 }] }]),
  // ---------- Anubisov kňaz ----------
  n7: S([
    F('Kostený ohňostroj', 'Z každého obetovaného sa rozletí osem kostí.', 'needles-acid-2', { ofr: 8 }, D(35), A(25)),
    F('Krv za krv', 'Každý obetovaný ťa vylieči o 4 % života a dá o dušu viac.', 'heal-jade-2', { ohe: .04, odu: 1 }, D(40), C(25)),
    F('Hnijúce telá', 'Po obetovaných ostane jedové jazero.', 'fog-water-air-2', { pool: .16 }, D(40), ['Obetuješ o dvoch viac', { n: 2 }]),
  ], ['fire', 'cold', 'phys'], ['dm', 'ar', 'cd'], ['Veľká obeta', 'Obetuješ všetkých. Vybuchne aj zem pod tebou a z popola vstanú traja noví.', 'explosion-magenta-2', { n: 6, multP: .4, ovs: 3, xs: [{ do: 'rift', m: .5, n: 6 }] }]),
  n8: S([
    F('Dva rady rebier', 'Za prvou stenou vyrastie druhá.', 'vines-acid-2', { sn: 1 }, D(40), T(35)),
    F('Bodliaky z kostí', 'Stena zraňuje trikrát viac.', 'needles-royal-2', { tr: .4 }, D(40), ['Zasiahnutí krvácajú', { bl: 1 }]),
    F('Krehký val', 'Stena na konci vybuchne a rozmetá úlomky.', 'explosion-magenta-3', { kvy: 2.4 }, D(45), C(30)),
  ], ['fire', 'cold', 'pois'], ['du', 'cd', 'vn'], ['Labyrint mŕtvych', 'Vyrastú dve steny naviac a strážia ich traja kostlivci.', 'vines-eerie-2', { sn: 2, multP: .4, xs: [{ at: 'aim', do: 'legion', m: .6, n: 3, dur: 12 }] }]),
  n9: S([
    F('Celý lán', 'Kosa opíše plný kruh.', 'slice-acid-2', { '=arc': 6.3 }, A(20), D(35)),
    F('Dvojitá kosba', 'Po prvom oblúku príde druhý.', 'slice-spirit-2', { rep: 1 }, D(30), ['Ešte jeden oblúk', { rep: 1 }]),
    F('Smädná čepeľ', 'Každý zasiahnutý vylieči o 1,5 % života viac a žatva dá o dušu viac.', 'rip-jade-2', { zhe: .015, zdu: 1 }, D(45), ['Zasiahnutí krvácajú', { bl: 1 }]),
  ], ['pois', 'cold', 'fire'], ['dm', 'lh', 'cd'], ['Kosa Anubisa', 'Z každej žatvy vyletí šesť duší a nepriatelia pod 30 % života dostanú trojnásobné poškodenie.', 'slice-acid-2', { multP: .5, ex: .3, xs: [{ do: 'souls', type: 'pois', m: .4, n: 6 }] }]),
  n10: S([
    F('Zástup', 'Za každú dušu vyletia dve.', 'evil-eye-eerie-2', { dvd: 1 }, D(30), ['+3 duše', { n: 3 }]),
    F('Mrznúce výkriky', 'Duše pri zásahu zmrazia na 1 s.', 'ice-jade-2', { fz: 1 }, D(40), C(25)),
    F('Hladné duše', 'Duše preletia cez dvoch nepriateľov a každý zásah ťa vylieči.', 'horror-eerie-2', { pierce: 2, lh: .5 }, D(40), ['+2 duše', { n: 2 }]),
  ], ['cold', 'fire', 'phys'], ['dm', 'cr', 'kx'], ['Rieka mŕtvych', 'Vyletí o šesť duší viac a otvorí sa vír, ktorý k nim všetkých stiahne.', 'horror-eerie-3', { n: 6, multP: .3, xs: [{ at: 'aim', do: 'vortex', m: .9, r: 8 }] }]),
  n11: S([
    F('Prekliaty prah', 'Kto stojí v bráne, je prekliaty a dostáva o 35 % vyššie poškodenie.', 'evil-eye-red-3', { bkl: 1 }, D(50), A(25)),
    F('Tisíc rúk', 'Ruky chytajú dvakrát častejšie.', 'vines-eerie-2', { bch: .35 }, D(50), T(30)),
    F('Nábor podsvetia', 'Kostlivci vychádzajú dvakrát častejšie a vydržia o 8 s dlhšie.', 'horror-acid-2', { bra: 1, bdl: 8 }, D(60), C(20)),
  ], ['fire', 'cold', 'phys'], ['du', 'ar', 'cd'], ['Osirisov trón', 'Brána vťahuje všetko okolo, trhá zem a každú chvíľu z nej vyletia duše.', 'air-burst-jade-3', { bpu: 5, multP: .5, xs: [{ at: 'aim', do: 'rift', m: 1.6, n: 6 }, { at: 'aim', delay: 1.5, do: 'souls', m: 2, n: 8 }, { at: 'aim', delay: 3.5, do: 'souls', m: 2, n: 8 }] }]),
});
// ku každej schopnosti dve vetvy po piatich uzloch, piaty je najsilnejší
export const vetvyTried = ({ B, D, A, C, T, st, cr }) => {
  const li = (k) => [`Každý zásah vylieči o ${String(k).replace('.', ',')} % života viac`, { lh: k }], sp = [`Strely letia o 10 % rýchlejšie`, { '*speed': 1.1 }], mi = (k) => [`Privolaní útočia o ${k} % rýchlejšie`, { mas: k }];
  return {
    r0: [B('Skúsené oko', 'Strela nechá o stopu viac.', 'evil-eye-red-1', { zk: 1 }, [.5, .2, .5, .8, .5], D(5), cr(3), D(5), cr(4)), B('Tenký hrot', 'Šíp prerazí jedného nepriateľa a letí ďalej.', 'needles-royal-1', { pierce: 1 }, [.85, .6, .7, .3, .15], sp, D(5), sp, D(7))],
    r1: [B('Hustý vejár', 'Vyletí o dva šípy viac.', 'needles-sky-3', { n: 2 }, [.15, .4, .15, .6, .85], D(5), cr(3), D(5), cr(3)), B('Perie na šípoch', 'Šípy sa mierne stáčajú za nepriateľmi.', 'wind-sky-3', { home: 1.2 }, [.8, .8, .4, .4, .15], sp, D(5), sp, D(7))],
    r2: [B('Ľadová šľapaj', 'Zasiahnutí dostávajú 4 s o 20 % vyššie poškodenie.', 'ice-blue-2', { vn: 20 }, [.2, .7, .2, .7, .5], A(6), D(8), A(6), D(10)), B('Ľahké nohy', 'Po skoku máš 4 s o 15 % vyššiu rýchlosť pohybu aj útoku.', 'haste-sky-1', { aft: { ms: 15, as: 15 } }, [.8, .5, .2, .5, .8], C(4), D(8), C(4), C(5))],
    r3: [B('Ostrý mráz', 'Nepriatelia pod 20 % života dostanú trojnásobné poškodenie.', 'ice-blue-3', { ex: .2 }, [.5, .5, .15, .5, .85], D(6), cr(3), D(6), cr(5)), B('Námraza', 'Zásah zmrazí o 0,8 s dlhšie.', 'ice-sky-2', { fz: .8 }, [.15, .5, .5, .85, .6], C(4), A(5), C(4), A(6))],
    r4: [B('Olovené hroty', 'Zasiahnutí dostávajú 4 s o 15 % vyššie poškodenie.', 'horror-red-1', { vn: 15 }, [.8, .4, .8, .4, .2], A(5), D(6), A(5), D(8)), B('Hustý lejak', 'Šípy dopadajú o 20 % častejšie.', 'fire-arrows-sky-2', { '*tick': .83 }, [.2, .2, .5, .5, .8], T(8), D(6), T(8), C(6))],
    r5: [B('Zubaté železo', 'Čeľuste držia o 1 s dlhšie.', 'slice-acid-2', { celu: 1 }, [.5, .85, .5, .15, .5], D(6), A(6), D(6), A(8)), B('Skryté pružiny', 'Položíš o jedny čeľuste viac.', 'runes-orange-3', { n: 1 }, [.85, .5, .7, .3, .5], C(4), D(6), C(4), C(6))],
    r6: [B('Vlčie tesáky', 'Po hryznutí nepriatelia hlboko krvácajú.', 'rip-water-2', { bl: 1 }, [.2, .5, .2, .5, .85], D(6), mi(6), D(6), mi(10)), B('Verná svorka', 'Pribehne o jedného vlka viac.', 'wild-orange-1', { n: 1, max: 1 }, [.8, .65, .5, .35, .2], T(8), C(4), T(8), C(6))],
    r7: [B('Ostré pazúry', 'Zasiahnutí dostávajú 4 s o 20 % vyššie poškodenie.', 'rip-magenta-2', { vn: 20 }, [.5, .15, .85, .15, .5], D(6), cr(3), D(6), cr(5)), B('Poslušné krídla', 'Sokol udrie ešte raz.', 'wind-sky-3', { ut: 1 }, [.15, .35, .55, .75, .85], C(4), D(6), C(4), C(6))],
    r8: [B('Pevný uzol', 'Zviazaní cítia ešte o 5 % každej rany viac.', 'link-royal-1', { zd: .05 }, [.5, .8, .2, .8, .5], T(8), D(8), T(8), D(10)), B('Značka na povraze', 'Na každom zviazanom ostane stopa.', 'evil-eye-red-1', { zk: 1 }, [.85, .5, .5, .5, .15], C(4), A(6), C(4), A(8))],
    r9: [B('Trpezlivosť', 'Rana z úkrytu zraní o ďalších 40 % viac.', 'evil-eye-eerie-2', { cb: .4 }, [.2, .2, .8, .8, .5], D(8), C(4), D(8), C(6)), B('Lesné bylinky', 'Číhanie vylieči 10 % života.', 'heal-jade-1', { cih: .1 }, [.8, .3, .6, .3, .2], T(8), C(4), T(8), T(10))],
    r10: [B('Pokojná ruka', 'Každá minutá stopa pridá strele ešte o 8 % viac.', 'beam-red-3', { hnp: 8 }, [.5, .5, .2, .8, .8], D(6), cr(4), D(6), cr(5)), B('Napnutá tetiva', 'Mierenie je o 15 % rýchlejšie.', 'haste-fire-3', { '*t': .85 }, [.85, .2, .5, .2, .15], C(4), D(6), C(4), C(6))],
    r11: [B('Svetlo na hrote', 'V revíri máš o 10 % vyššiu kritickú šancu.', 'light-sky-3', { rcr: 10 }, [.15, .15, .5, .85, .85], T(8), D(8), T(8), D(10)), B('Mesačná tetiva', 'V revíri strieľaš o ďalších 12 % rýchlejšie.', 'runes-blue-2', { ras: 12 }, [.8, .5, .2, .2, .5], A(5), C(4), A(5), C(6))],
    m0: [B('Verné iskry', 'Iskra zasiahne jedného nepriateľa a letí ďalej.', 'lightning-blue-2', { pierce: 1 }, [.2, .5, .8, .5, .2], D(5), cr(3), D(5), cr(4)), B('Statická koža', 'Každý zásah iskrou ťa vylieči o 0,3 % života.', 'heal-jade-2', { lh: .3 }, [.85, .6, .35, .6, .5], sp, D(5), sp, D(7))],
    m1: [B('Biely žiar', 'Zasiahnutí dostávajú 4 s o 15 % vyššie poškodenie.', 'fireball-red-3', { vn: 15 }, [.5, .2, .5, .2, .8], D(5), A(5), D(5), A(8)), B('Žeravé uhlie', 'Zabití nepriatelia majú 25 % šancu vybuchnúť.', 'explosion-orange-2', { kx: 25 }, [.8, .8, .5, .2, .2], sp, cr(3), sp, cr(4))],
    m2: [B('Fázový závoj', 'Po teleporte dostávaš 4 s o 20 % nižšie poškodenie.', 'protect-sky-1', { aft2: { dr: 20 } }, [.15, .5, .85, .5, .5], C(4), D(8), C(4), C(5)), B('Preťaženie', 'Po teleporte máš 4 s o 20 % vyššie poškodenie.', 'lightning-magenta-2', { aft: { dmg: 20 } }, [.8, .4, .2, .4, .8], A(6), D(8), A(6), D(10))],
    m3: [B('Večne zamrznutá zem', 'Ľad na zemi zraňuje dvakrát viac.', 'ice-blue-3', { lad: .05 }, [.5, .8, .5, .2, .5], A(5), D(6), A(5), D(8)), B('Krehké telá', 'Omráčení a zmrznutí dostanú od novy o 50 % viac.', 'explosion-sky-3', { sd: 50 }, [.2, .35, .65, .35, .85], C(4), D(6), C(4), C(6))],
    m4: [B('Vedenie', 'Blesk preskočí o tri razy viac.', 'lightning-jade-2', { n: 3 }, [.85, .15, .7, .3, .5], D(5), cr(3), D(5), cr(4)), B('Výboj v cieli', 'Pri prvom zásahu blesk vybuchne.', 'lighting-sky-3', { hx: 2.4 }, [.2, .5, .2, .8, .8], C(3), D(5), C(3), D(8))],
    m5: [B('Ťažké jadro', 'Každý minutý bod súzvuku pridá meteoru ešte 6 %.', 'rock-orange-2', { hnp: 6 }, [.5, .2, .8, .2, .5], D(6), A(5), D(6), A(6)), B('Dlhý chvost', 'Zasiahnutí dostávajú 4 s o 20 % vyššie poškodenie.', 'fire-arrows-royal-2', { vn: 20 }, [.8, .5, .2, .5, .2], C(4), D(6), C(4), C(6))],
    m6: [B('Srdce mračna', 'Búrka udiera o 15 % častejšie.', 'lighting-royal-2', { '*tick': .87 }, [.15, .85, .5, .15, .85], D(6), T(6), D(6), T(8)), B('Pokojné oko', 'Prvé štyri sekundy búrky dostávaš o 25 % nižšie poškodenie.', 'protect-sky-1', { aft2: { dr: 25 } }, [.8, .6, .4, .6, .8], C(4), A(5), C(4), A(8))],
    m7: [B('Biele pľúca', 'Vietor zraňuje bossov a elity o 30 % viac.', 'fog-blue-2', { bd: 30 }, [.2, .5, .5, .8, .5], D(6), T(6), D(6), T(8)), B('Ostrie vetra', 'Nepriatelia pod 20 % života dostanú trojnásobné poškodenie.', 'wind-blue-2', { ex: .2 }, [.8, .3, .5, .7, .2], A(5), C(4), A(5), C(6))],
    m8: [B('Smola a síra', 'Zasiahnutí dostávajú 4 s o 20 % vyššie poškodenie.', 'fireball-acid-2', { vn: 20 }, [.5, .85, .15, .5, .5], T(8), D(6), T(8), D(8)), B('Dlhý múr', 'Stena je o štvrtinu dlhšia.', 'shielding-fire-2', { '*len': 1.25 }, [.15, .5, .85, .85, .5], C(4), D(6), C(4), C(6))],
    m9: [B('Druhá vrstva', 'Kryštál zachytí o tretinu viac.', 'protect-sky-1', { stk: .08 }, [.5, .15, .5, .85, .5], T(8), C(4), T(8), C(6)), B('Ostré hrany', 'Z prasknutého kryštálu vyletí osem črepov navyše.', 'ice-sky-3', { crp: 8 }, [.85, .7, .2, .7, .4], D(8), A(6), D(8), A(8))],
    m10: [B('Zaostrenie', 'Lúč zraňuje bossov a elity o 30 % viac.', 'beam-orange-3', { bd: 30 }, [.2, .8, .5, .2, .8], D(6), cr(3), D(6), cr(5)), B('Vypálená stopa', 'Každý minutý bod súzvuku pridá lúču ešte 5 %.', 'light-air-fire-2', { hnp: 5 }, [.8, .5, .8, .5, .2], T(6), C(4), T(6), C(6))],
    m11: [B('Zlatý piesok', 'Uloží sa o desatinu rán viac.', 'runes-orange-3', { ulk: .1 }, [.5, .3, .1, .3, .7], D(8), A(5), D(8), A(6)), B('Obrátené sklo', 'Kým stojíš v hodinách, schopnosti sa prebíjajú o 60 % rýchlejšie.', 'haste-royal-2', { hcd: .6 }, [.15, .5, .85, .5, .15], C(4), T(5), C(4), C(5))],
    n0: [B('Plesnivé zuby', 'Otrava z lebiek je dvakrát silnejšia.', 'fog-acid-2', { bl: 1 }, [.5, .8, .5, .2, .5], D(5), cr(3), D(5), cr(4)), B('Rozprávajúce sa lebky', 'Lebky sa oveľa lepšie stáčajú za nepriateľmi.', 'evil-eye-eerie-3', { home: 2.5 }, [.15, .6, .3, .6, .85], sp, D(5), sp, D(7))],
    n1: [B('Hrubá kosť', 'Nepriatelia pod 20 % života dostanú trojnásobné poškodenie.', 'beam-acid-2', { ex: .2 }, [.85, .5, .15, .5, .5], D(5), cr(3), D(5), cr(5)), B('Rozštiepený hrot', 'Oštep sa pri zásahu rozletí na tri úlomky.', 'needles-acid-3', { frag: 3 }, [.2, .2, .6, .2, .8], sp, A(5), sp, D(8))],
    n2: [B('Ostrená hrdza', 'Po údere kostlivcov nepriatelia krvácajú.', 'slice-acid-2', { bl: 1 }, [.5, .15, .5, .85, .85], D(6), mi(6), D(6), mi(8)), B('Hlbší hrob', 'Bojuje za teba o jedného kostlivca viac.', 'horror-acid-2', { max: 1 }, [.8, .3, .7, .2, .5], T(8), D(6), T(8), C(6))],
    n3: [B('Hmla podsvetia', 'Po prechode dostávaš 4 s o 20 % nižšie poškodenie.', 'fog-acid-2', { aft2: { dr: 20 } }, [.2, .5, .8, .8, .5], C(4), D(8), C(4), C(5)), B('Chladný dotyk', 'Zasiahnutí dostávajú 4 s o 20 % vyššie poškodenie.', 'horror-eerie-2', { vn: 20 }, [.85, .15, .5, .5, .15], A(6), D(8), A(6), D(10))],
    n4: [B('Prebytočné telá', 'Vybuchnú o dve mŕtvoly viac.', 'explosion-magenta-3', { n: 2 }, [.5, .7, .3, .7, .5], D(5), A(5), D(5), A(6)), B('Krvavá hmla', 'Každý zásah výbuchom ťa vylieči o 0,3 % života.', 'heal-jade-1', { lh: .3 }, [.15, .85, .15, .5, .85], C(4), cr(3), C(4), cr(5))],
    n5: [B('Ťažké viečka', 'Kliatba zasahuje o 25 % častejšie.', 'evil-eye-eerie-2', { '*tick': .8 }, [.8, .2, .2, .8, .8], T(8), D(8), T(8), D(10)), B('Spoločný hriech', 'Prekliati majú pri smrti 25 % šancu vybuchnúť.', 'explosion-magenta-2', { kx: 25 }, [.5, .15, .5, .15, .5], A(5), C(4), A(5), C(6))],
    n6: [B('Posvätná sekera', 'Každá minutá duša pridá strážcovi ešte 6 %.', 'slice-spirit-2', { hnp: 6 }, [.15, .5, .15, .5, .85], D(6), mi(6), D(6), mi(8)), B('Reťaz z Duatu', 'Úder strážcu nepriateľov hlboko poraní a krvácajú.', 'rip-jade-2', { bl: 1.2 }, [.8, .6, .8, .4, .2], T(8), C(4), T(8), C(6))],
    n7: [B('Tichý súhlas', 'Každý obetovaný dá o dušu viac.', 'link-eerie-2', { odu: 1 }, [.5, .85, .5, .5, .15], C(4), D(6), C(4), D(8)), B('Teplý popol', 'Každý obetovaný ťa vylieči o 2 % života viac.', 'heal-jade-2', { ohe: .02 }, [.2, .5, .2, .8, .5], A(5), D(6), A(5), A(6))],
    n8: [B('Hlboké korene', 'Stena je o štvrtinu dlhšia.', 'vines-jade-2', { '*len': 1.25 }, [.85, .2, .85, .2, .5], T(8), D(6), T(8), T(10)), B('Živé hroty', 'Dotyk steny zraňuje dvakrát viac.', 'needles-royal-1', { tr: .2 }, [.15, .3, .5, .85, .7], D(6), C(4), D(6), C(6))],
    n9: [B('Bohatá úroda', 'Žatva dá o dušu viac.', 'link-spirit-2', { zdu: 1 }, [.5, .2, .35, .2, .7], C(4), D(6), C(4), C(6)), B('Brúsená čepeľ', 'Zasiahnutí dostávajú 4 s o 20 % vyššie poškodenie.', 'slice-acid-2', { vn: 20 }, [.8, .65, .8, .5, .15], A(5), cr(3), A(5), cr(5))],
    n10: [B('Nepokoj', 'Vyletia o dve duše viac.', 'evil-eye-eerie-2', { n: 2 }, [.2, .8, .35, .65, .5], D(6), cr(3), D(6), cr(4)), B('Dlhý dych', 'Zabití nepriatelia majú 30 % šancu vybuchnúť.', 'horror-eerie-2', { kx: 30 }, [.85, .5, .2, .35, .2], C(4), li(.2), C(4), li(.3))],
    n11: [B('Lepkavé ruky', 'Ruky chytajú o polovicu častejšie.', 'vines-eerie-2', { bch: .15 }, [.5, .5, .85, .2, .2], T(8), D(8), T(8), D(10)), B('Hlad brány', 'Brána pomaly vťahuje nepriateľov.', 'air-burst-jade-3', { bpu: 2.5 }, [.8, .35, .5, .65, .8], A(5), C(4), A(5), C(6))],
  };
};
export const IKONY_TRIED = {
  r7: '@sokol', r8: '@puto', r9: 'evil-eye-eerie-2', r10: 'beam-red-3', r11: '@mesiac', m7: 'fog-blue-2', m8: '@stena', m9: '@krystal', m10: 'beam-orange-3', m11: '@hodiny', n7: 'explosion-magenta-2', n8: '@kosti', n9: 'slice-acid-2', n10: 'horror-eerie-3', n11: '@brana',
};
