// created by Samuel 24.12.2026
// edited by Samuel 24.12.2026
// ===== Predmety s pasívnymi vlastnosťami a triedy Chaos a Immortal =====
// proc: { on: kedy, ch: šanca, do: účinok, e: názov účinku, icd: najmenší odstup v sekundách }
const P = (on, ch, d, type, mult, e, o = {}) => ({ on, ch, do: d, type, mult, e, ...o });
// vlastnosti, ktoré môžu padnúť na vzácnych (občas aj magických) predmetoch
export const PASS = [
  [['weapon', 'gloves', 'ring'], P('hit', .07, 'nova', 'fire', .9, 'ohnivý výbuch', { r: 3.4 })],
  [['weapon', 'gloves', 'ring'], P('hit', .07, 'nova', 'cold', .8, 'mrazivý výbuch', { r: 3.6 })],
  [['weapon', 'amulet', 'off'], P('hit', .08, 'chain', 'light', .7, 'reťazový blesk', { n: 4 })],
  [['weapon', 'off'], P('hit', .06, 'souls', 'pois', .7, 'tri zblúdilé duše', { n: 3 })],
  [['weapon', 'gloves'], P('crit', .12, 'lane', 'phys', .8, 'trhlina v zemi')],
  [['off', 'chest', 'helm'], P('hurt', .15, 'wave', 'phys', .8, 'tlaková vlna', { n: 8, life: .5 })],
  [['chest', 'helm', 'amulet'], P('hurt', .1, 'heal', '', .06, 'vyliečenie 6 % života')],
  [['helm', 'amulet', 'ring'], P('kill', .12, 'ring', 'fire', .7, 'ohnivý veniec', { n: 8 })],
  [['ring', 'amulet'], P('kill', .07, 'cdr', '', 0, 'prebitie všetkých schopností')],
  [['boots'], P('roll', 1, 'nova', 'light', 1, 'bleskový výboj', { r: 3.4 })],
  [['boots'], P('roll', 1, 'nova', 'pois', 1, 'jedový oblak', { r: 3.4 })],
  [['gloves', 'chest', 'boots'], P('kill', .1, 'gold', '', 0, 'hŕstka zlata')],
];
const U = (name, slot, act, bag, proc, lore) => ({ name, slot, act, bag, proc, lore });
export const UNIQ2 = [
  U('Hathorin náhrdelník', 'amulet', 0, { hpr: 6, hpp: 6, mpr: 2 }, P('hurt', .18, 'heal', '', .1, 'vyliečenie 10 % života'), 'Bohyňa radosti nosila bolesť za druhých.'),
  U('Štít tisícich trstín', 'off', 0, { arm: 40, res: 8, hp: 20 }, P('hurt', .22, 'wave', 'cold', 1.2, 'tlaková vlna', { n: 8, life: .6 }), 'Ohne sa. Nezlomí sa.'),
  U('Zlodej hrobiek', 'gloves', 0, { gf: 60, as: 7, crit: 4 }, P('crit', .12, 'lane', 'pois', 1.1, 'trhlina v zemi'), 'Prsty rýchlejšie než kliatba.'),
  U('Púštna búrka', 'chest', 0, { hp: 45, evade: 5, ms: 4 }, P('hurt', .15, 'vortex', 'phys', .8, 'pieskový vír', { r: 6, icd: 4 }), 'Niekto ju utkal z vetra a zlosti.'),
  U('Medúzin pohľad', 'helm', 1, { cold: 18, hp: 50, crit: 4 }, P('hit', .06, 'frost', 'cold', .8, 'skamenenie okolia', { r: 6, icd: 3 }), 'Zrkadlo priložené nie je.'),
  U('Prsteň Persefony', 'ring', 1, { hpp: 6, mpr: 3, pois: 15 }, P('kill', .18, 'souls', 'pois', 1.1, 'päť zblúdilých duší', { n: 5 }), 'Pol roka hreje, pol roka studí.'),
  U('Ikarove krídla', 'boots', 1, { ms: 20, evade: 6, dmg: 10 }, P('roll', 1, 'ring', 'fire', 1.1, 'ohnivý veniec', { n: 10 }), 'Tentoraz bez vosku.'),
  U('Lýra Orfea', 'off', 1, { cdr: 10, mpr: 3, aoe: 12 }, P('kill', .1, 'legion', 'cold', .8, 'povolanie troch padlých', { n: 3, icd: 8 }), 'Mŕtvi stále poznajú tú pieseň.'),
  U('Štít Scipiona', 'off', 2, { arm: 120, dr: 5, hp: 90 }, P('hurt', .2, 'stomp', 'phys', 1.4, 'dupnutie s tlakovou vlnou', { r: 5, icd: 2 }), 'Kartágo si ho pamätá. Málokto iný.'),
  U('Päste Spartaka', 'gloves', 2, { dmg: 22, as: 10, hp: 70 }, P('crit', .12, 'wave', 'phys', 1.3, 'tri tlakové vlny', { n: 3 }), 'Reťaze z nich spadli ako prvé.'),
  U('Oheň Vesty', 'amulet', 2, { fire: 30, hpr: 14, res: 8 }, P('hit', .07, 'nova', 'fire', 2, 'ohnivý výbuch', { r: 4.6 }), 'Nesmie zhasnúť. Nikdy.'),
  U('Neronov plášť', 'chest', 2, { hp: 130, fire: 25, critd: 25 }, P('kill', .15, 'nova', 'fire', 2.2, 'ohnivý výbuch', { r: 4.6 }), 'Hral, kým horelo.'),
];
// ---- Chaos: rovnaká sila ako božské, ale divoké účinky ----
export const CHAOS = [
  U('Hnev padajúcich hviezd', 'weapon', 0, { dmg: 38, fire: 22, crit: 5 }, P('hit', .08, 'mwave', 'fire', 1.5, 'vlna meteoritov', { n: 10, icd: 2.2 }), 'Obloha si vyberá dlhy.'),
  U('Hlas Tartaru', 'weapon', 0, { dmg: 34, light: 26, as: 10 }, P('hit', .1, 'lwave', 'light', 1.3, 'vlna bleskov', { r: 10, icd: 1.6 }), 'Šepká. Potom kričí.'),
  U('Rozkol svetov', 'weapon', 0, { dmg: 42, critd: 35, add: 8 }, P('crit', .16, 'rift', 'fire', 1.4, 'zem puká do šiestich strán', { n: 6, icd: 1.6 }), 'Tam, kde udrie, ostávajú dva svety.'),
  U('Hlad Apofisa', 'weapon', 0, { dmg: 36, pois: 26, ls: 2 }, P('kill', .16, 'vortex', 'pois', 1.8, 'čierna diera, ktorá vtiahne a roztrhne nepriateľov', { r: 9, icd: 2 }), 'Had, ktorý zjedol vlastný tieň.'),
  U('Srdce Týfóna', 'chest', 0, { hp: 90, arm: 60, dr: 6 }, P('hurt', .22, 'stomp', 'phys', 2.2, 'obrovské dupnutie a tlaková vlna', { r: 8, icd: 1.8 }), 'Ešte stále bije. Zem to cíti.'),
  U('Pancier zrútenej hviezdy', 'chest', 0, { hp: 75, res: 12, dmg: 14 }, P('hurt', .16, 'mwave', 'light', 1.6, 'vlna meteoritov', { n: 10, icd: 3 }), 'Vyrobený z niečoho, čo malo svietiť.'),
  U('Kroky obrov', 'boots', 0, { ms: 20, hp: 50, dr: 3 }, P('roll', 1, 'stomp', 'phys', 1.9, 'obrovské dupnutie a tlaková vlna', { r: 7, icd: 1.5 }), 'Malé topánky. Veľké stopy.'),
  U('Sandále zastaveného času', 'boots', 0, { ms: 24, cdr: 8, evade: 5 }, P('roll', 1, 'time', 'light', .8, 'zastavenie času a polovičné prebíjanie', { icd: 12 }), 'Medzi dvoma krokmi sa zmestí celý život.'),
  U('Koruna Chaosu', 'helm', 0, { dmg: 16, hp: 60, sk: 1 }, P('kill', .16, 'lwave', 'light', 1.6, 'vlna bleskov', { r: 11, icd: 1.8 }), 'Prvý kráľ nemal kráľovstvo ani tvar.'),
  U('Maska tisíc tvárí', 'helm', 0, { minion: 30, hp: 70, cdr: 8 }, P('kill', .1, 'legion', 'phys', 1.2, 'povolanie prízračnej légie', { n: 4, dur: 16, icd: 9 }), 'Každá tvár má svoj meč.'),
  U('Päste Atlasa', 'gloves', 0, { dmg: 16, critd: 30, hp: 45 }, P('crit', .12, 'stomp', 'phys', 1.7, 'obrovské dupnutie a tlaková vlna', { r: 6.5, icd: 1.6 }), 'Na chvíľu odložil nebo.'),
  U('Dotyk prvotnej zimy', 'gloves', 0, { cold: 28, crit: 6, as: 6 }, P('hit', .06, 'frost', 'cold', 1.7, 'doba ľadová, ktorá zmrazí celé okolie', { r: 12, icd: 4 }), 'Pred ohňom bola iba ona.'),
  U('Oko búrky', 'amulet', 0, { light: 25, as: 8, dmg: 14 }, P('crit', .13, 'lwave', 'light', 1.4, 'vlna bleskov', { r: 9, icd: 1.6 }), 'Uprostred je ticho. Všade inde nie.'),
  U('Semeno skazy', 'amulet', 0, { pois: 24, hok: 12, aoe: 15 }, P('kill', .22, 'souls', 'pois', 1.5, 'roj desiatich duší', { n: 10, icd: 1 }), 'Nesaď ho. Prosím.'),
  U('Prsteň padlých hviezd', 'ring', 0, { fire: 18, crit: 5, dmg: 10 }, P('crit', .08, 'mwave', 'fire', 1.4, 'vlna meteoritov', { n: 8, icd: 2.6 }), 'Želanie sa splnilo. Nie tebe.'),
  U('Zvrátený prstenec', 'ring', 0, { aoe: 14, cdr: 8, dmg: 12 }, P('hit', .05, 'vortex', 'light', 1.6, 'čierna diera, ktorá vtiahne a roztrhne nepriateľov', { r: 8, icd: 3 }), 'Má len vnútornú stranu.'),
  U('Krv prvých bohov', 'ring', 0, { ls: 2, hpp: 8, as: 7 }, P('kill', .07, 'rage', 'fire', 0, 'Hnev Chaosu: +45 % poškodenie a +25 % rýchlosť na 7 s', { icd: 9 }), 'Ešte teplá.'),
  U('Zrkadlo prázdnoty', 'off', 0, { res: 14, hp: 60, dr: 4 }, P('hurt', .25, 'wave', 'phys', 1.9, 'tlaková vlna do všetkých strán', { n: 12, icd: 1.2 }), 'Neodráža teba.'),
  U('Pandorina skrinka', 'off', 0, { dmg: 18, mf: 25, sk: 1 }, P('hit', .08, 'any', 'fire', 1.5, 'náhodná katastrofa', { icd: 2 }), 'Nádej ostala dnu. Zvyšok vyšiel.'),
];
// ---- Immortal: najvyššia trieda, padá až v Nových hrách+; o štvrtinu silnejšie než Chaos ----
export const IMMORTAL = [
  U('Posledný úsvit Ra', 'weapon', 0, { dmg: 48, fire: 28, crit: 7, bossd: 14 }, P('hit', .1, 'mwave', 'fire', 1.9, 'dážď úlomkov slnka', { n: 14, icd: 2 }), 'Slnko malo jedno náhradné. Toto je ono.'),
  U('Rozsudok Jupitera', 'weapon', 0, { dmg: 44, light: 33, as: 13 }, P('hit', .12, 'lwave', 'light', 1.8, 'súd bleskov', { r: 12, icd: 1.5 }), 'Odvolanie sa podáva hromu.'),
  U('Hodina Kronova', 'weapon', 0, { dmg: 52, critd: 44, add: 10 }, P('crit', .17, 'rift', 'phys', 1.9, 'zem puká do ôsmich strán', { n: 8, icd: 1.5 }), 'Zjedol vlastné deti. Zbraň si nechal na potom.'),
  U('Osirisovo srdce', 'off', 0, { hpp: 10, res: 17, dr: 5 }, P('kill', .16, 'legion', 'pois', 1.6, 'povolanie piatich súdených', { n: 5, dur: 18, icd: 9 }), 'Skladali ho zo štrnástich kusov. Návod sa stratil.'),
  U('Maják z Alexandrie', 'off', 0, { dmg: 22, fire: 28, aoe: 17, mpr: 4 }, P('hit', .08, 'turret', 'fire', .9, 'maják, ktorý páli na nepriateľov', { dur: 6, model: 'fireball', icd: 6 }), 'Siedmy div sveta. Prvý, čo strieľa.'),
  U('Tretie oko Hora', 'helm', 0, { dmg: 20, hp: 75, crit: 6, sk: 1 }, P('hit', .08, 'hunt', 'light', 1.6, 'sedem sokolích striel', { n: 7, icd: 1.4 }), 'Dve oči mu nestačili. Jedno aj tak stratil.'),
  U('Koža nemejského leva', 'chest', 0, { hp: 112, arm: 75, dr: 7.5 }, P('hurt', .24, 'stomp', 'phys', 2.8, 'dupnutie, pred ktorým kľakajú hory', { r: 9, icd: 1.6 }), 'Lev ju nosil lepšie. Raz.'),
  U('Rúcho Fénixa', 'chest', 0, { hpp: 10, fire: 26, dmg: 18, hpr: 8 }, P('hurt', .18, 'rain', 'fire', .7, 'dážď žeravého popola', { n: 3, r: 5, icd: 3 }), 'Prať pri tisíc stupňoch.'),
  U('Päste Herkula', 'gloves', 0, { dmg: 20, critd: 38, as: 8, hp: 56 }, P('crit', .14, 'wave', 'phys', 2, 'päť drvivých vĺn', { n: 5, icd: 1.4 }), 'Dvanásť úloh má za sebou. Trinásta stojí pred tebou.'),
  U('Merkúrove sandále', 'boots', 0, { ms: 30, cdr: 10, evade: 6, as: 8 }, P('roll', 1, 'ring', 'light', 1.9, 'veniec štrnástich bleskov', { n: 14, icd: 1 }), 'Doručené skôr, než si objednal.'),
  U('Izidina slza', 'amulet', 0, { hpp: 10, cdr: 10, sk: 1 }, P('hurt', .2, 'frost', 'cold', 2.1, 'ľadová záplava, ktorá znehybní okolie', { r: 13, icd: 3.5 }), 'Z jednej bol Níl. Toto je tá druhá.'),
  U('Gordický uzol', 'amulet', 0, { dmg: 18, aoe: 19, crit: 6 }, P('kill', .16, 'any', 'fire', 2, 'katastrofa podľa nálady bohov', { icd: 1.6 }), 'Mečom to už skúšali. Uzol sa len zasmial.'),
  U('Uroboros', 'ring', 0, { dmg: 15, as: 9, ls: 2.5 }, P('hit', .06, 'vortex', 'pois', 2.1, 'had, ktorý zje celé okolie', { r: 10, icd: 2.5 }), 'Začína sa tam, kde sa končí. Preto sa nekončí.'),
  U('Pečať Plutona', 'ring', 0, { crit: 6, critd: 32, dmg: 14 }, P('kill', .22, 'souls', 'pois', 2, 'zástup dvanástich duší', { n: 12, icd: 1 }), 'Mŕtvi platia vždy načas.'),
];
// vlastnosti len pre Chaos a Immortal: [štatistika, prípona, základ, rast na úroveň, sloty, šanca, že sa vôbec ponúkne]
export const EXTRA = [
  ['sk', '', 1, 0, ['weapon', 'off', 'helm', 'amulet'], .35], ['proj', '', 1, 0, ['weapon', 'off'], .2],
  ['bossd', '', 6, .35, ['weapon', 'off', 'helm', 'gloves', 'amulet', 'ring']], ['dr', '', 2, .05, ['off', 'helm', 'chest', 'gloves', 'boots']],
  ['cdr', '', 3, .1, ['weapon', 'gloves', 'boots', 'ring']], ['hpp', '', 3, .1, ['off', 'helm', 'chest', 'boots', 'amulet', 'ring']],
  ['armp', '', 6, .35, ['off', 'helm', 'chest', 'gloves', 'boots']], ['minion', '', 10, .6, ['weapon', 'off', 'helm', 'chest', 'gloves', 'amulet', 'ring']],
];
