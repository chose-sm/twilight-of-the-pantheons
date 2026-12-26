// created by Samuel 24.12.2026
// edited by Samuel 25.12.2026
// ===== Slovník: slovensky|anglicky|nemecky =====
export const SLOVA = {};
for (const l of `
Inventár (I|Inventory (I|Inventar (I
Postava (C|Character (C|Charakter (C
Schopnosti (K|Skills (K|Fähigkeiten (K
Súhvezdia (P|Constellations (P|Sternbilder (P
Mapa sveta (M|World map (M|Weltkarte (M
Ponuka (Esc|Menu (Esc|Menu (Esc
Načítavam svet|Loading the world|Welt wird geladen
ĽTM|LMB|LMT
Fľaška many|Mana flask|Manaflasche
Fľaška života|Life flask|Lebensflasche
Dopĺňa sa zabíjaním nepriateľov.|Refills as you kill enemies.|Füllt sich durch das Töten von Feinden.
Úroveň|Level|Stufe
nenaučená|not learned|nicht erlernt
od úrovne postavy|from character level|ab Charakterstufe
poškodenie:|damage:|Schaden:
za úder|per strike|pro Schlag
Cena:|Cost:|Kosten:
Dopĺňa:|Restores:|Stellt wieder her:
Prebíjanie:|Cooldown:|Abklingzeit:
fáza {0} z {1}|phase {0} of {1}|Phase {0} von {1}
Bránou svetov choď do:|Take the Gate of Worlds to:|Reise durch das Weltentor nach:
Kampaň dokončená|Campaign complete|Kampagne abgeschlossen
Pečate času:|Seals of Time:|Siegel der Zeit:
Poraz:|Defeat:|Besiege:
Relikvia:|Relic:|Relikt:
nájdená|found|gefunden
ukrytá|hidden|verborgen
Klik: zdvihnúť|Click: pick up|Klick: aufheben
úroveň|level|Stufe
Poškodenie:|Damage:|Schaden:
Brnenie:|Armour:|Rüstung:
poškodenie zbrane|weapon damage|Waffenschaden
brnenie|armour|Rüstung
stratíš: {0}|you lose: {0}|du verlierst: {0}
získaš: {0}|you gain: {0}|du erhältst: {0}
zl.|gold|Gold
Predaj:|Sells for:|Verkaufswert:
Útok|Offence|Angriff
Výdrž|Toughness|Zähigkeit
Sila postavy|Character power|Charakterstärke
Na tomto mieste nemáš nič.|You have nothing in this slot.|Auf diesem Platz trägst du nichts.
Máš na sebe|You are wearing|Du trägst gerade
Po výmene|After swapping|Nach dem Wechsel
Inventár|Inventory|Inventar
Postava|Character|Charakter
Schopnosti|Skills|Fähigkeiten
Súhvezdia|Constellations|Sternbilder
Brána svetov|Gate of Worlds|Weltentor
Obchod|Shop|Laden
Kováčska dielňa|Smithy|Schmiede
Truhlica|Chest|Truhe
Zavrieť|Close|Schließen
Klik: vybrať do dielne|Click: place in the smithy|Klick: in die Schmiede legen
Klik: zložiť|Click: take off|Klick: ablegen
esencie|essence|Essenz
Nasadiť najlepšie|Equip best|Bestes anlegen
Zoradiť|Sort|Sortieren
Predať obyčajné a magické|Sell common and magic|Gewöhnliches und Magisches verkaufen
Rozobrať obyčajné a magické|Salvage common and magic|Gewöhnliches und Magisches zerlegen
Klik: predať · Pravý klik: nasadiť|Click: sell · Right click: equip|Klick: verkaufen · Rechtsklick: anlegen
Klik: do dielne · Pravý klik: rozobrať|Click: place in the smithy · Right click: salvage|Klick: in die Schmiede legen · Rechtsklick: zerlegen
Klik: uložiť do truhlice|Click: store in the chest|Klick: in die Truhe legen
Klik: nasadiť · Pravý klik: zahodiť|Click: equip · Right click: drop|Klick: anlegen · Rechtsklick: wegwerfen
Večný cyklus|Eternal Cycle|Ewiger Zyklus
Poškodenie zbrane|Weapon damage|Waffenschaden
Zvýšené poškodenie|Increased damage|Erhöhter Schaden
Kritická šanca|Critical chance|Kritische Chance
Kritické poškodenie|Critical damage|Kritischer Schaden
Rýchlosť útoku|Attack speed|Angriffstempo
Skrátenie prebíjania|Cooldown reduction|Abklingzeitverringerung
Kradnutie života|Life steal|Lebensraub
Obrana|Defence|Verteidigung
Život|Life|Leben
Regenerácia|Regeneration|Regeneration
Brnenie|Armour|Rüstung
Odolnosť:|Resistance:|Widerstand:
Šanca uhnúť sa|Dodge chance|Ausweichchance
Rýchlosť pohybu|Movement speed|Lauftempo
Šanca na lepšiu korisť|Better loot chance|Chance auf bessere Beute
Dary bohov|Gifts of the gods|Gaben der Götter
Poraz boha a vyber si jeho dar.|Defeat a god and choose a gift.|Besiege einen Gott und wähle seine Gabe.
Kronika|Chronicle|Chronik
Čas hry|Time played|Spielzeit
Zabití nepriatelia|Enemies slain|Getötete Feinde
Porazení bohovia|Gods defeated|Besiegte Götter
Smrti|Deaths|Tode
Voľné body:|Free points:|Freie Punkte:
Každá úroveň schopnosti pridá 11 % poškodenia. Body dostaneš za úrovne.|Each skill level adds 11% damage. You earn points by levelling up.|Jede Fähigkeitsstufe bringt 11 % Schaden. Punkte erhältst du bei Stufenaufstiegen.
ľavé tlačidlo|left button|linke Taste
pravé tlačidlo|right button|rechte Taste
Od úr.|From lv.|Ab St.
Vylepšiť|Upgrade|Verbessern
Naučiť|Learn|Erlernen
Voľné hviezdy:|Free stars:|Freie Sterne:
Zabudnúť všetko|Forget everything|Alles verlernen
Hviezdy aj schopnosti sú opäť voľné|Your stars and skills are free again|Sterne und Fähigkeiten sind wieder frei
Hviezda|Star|Stern
Žiarivá hviezda|Bright star|Heller Stern
Kľúčová hviezda|Keystone star|Schlüsselstern
Odomknutá|Unlocked|Freigeschaltet
Klik: odomknúť|Click: unlock|Klick: freischalten
Potrebuje susednú hviezdu a voľný bod|Needs a neighbouring star and a free point|Benötigt einen benachbarten Stern und einen freien Punkt
Cestovať sa dá len pri bráne. Portál do mesta otvoríš klávesom T.|You can only travel from a gate. Press T to open a town portal.|Reisen kannst du nur an einem Tor. Mit T öffnest du ein Stadtportal.
Mesto: obchod, kováč, truhlica|Town: shop, smith, chest|Stadt: Laden, Schmied, Truhe
Neznáma krajina|Unknown land|Unbekanntes Land
úr.|lv.|St.
Začiatok|Start|Anfang
Stred|Middle|Mitte
Svätyňa|Sanctuary|Heiligtum
Klikni na tovar, ktorý chceš kúpiť. Ponuka sa obnoví po novej úrovni.|Click the goods you want to buy. The stock changes when you gain a level.|Klicke auf die Ware, die du kaufen willst. Das Angebot wechselt mit jeder neuen Stufe.
Nemáš dosť zlata alebo miesta|Not enough gold or space|Nicht genug Gold oder Platz
Hazard s osudom|Gamble with fate|Glücksspiel mit dem Schicksal
Neznámy predmet za|An unknown item for|Ein unbekannter Gegenstand für
Aspoň magický, s kúskom šťastia legendárny.|(at least magic, legendary with a bit of luck)|(mindestens magisch, mit etwas Glück legendär)
Obnoviť ponuku|Refresh stock|Angebot erneuern
Vyber predmet v inventári alebo vo výstroji. Esenciu získaš rozoberaním predmetov (pravý klik) a z elitných nepriateľov.|Choose an item from your inventory or equipment. Essence comes from salvaging items (right click) and from elite enemies.|Wähle einen Gegenstand aus Inventar oder Ausrüstung. Essenz erhältst du durch Zerlegen (Rechtsklick) und von Elitegegnern.
Maximálne vylepšené|Fully upgraded|Voll verbessert
Vylepšiť na|Upgrade to|Verbessern auf
všetko o 6 %|everything by 6%|alles um 6 %
Prekovať vlastnosti (náhodne nové|Reforge properties (new random ones|Eigenschaften umschmieden (neu ausgewürfelt
Klik: vybrať|Click: select|Klick: auswählen
Ďalej|Next|Weiter
Pokračovať|Continue|Weiterspielen
Tvoja cesta sem ešte len povedie.|Your path will lead here in time.|Dein Weg führt dich erst noch hierher.
Tu si už všetko dokončil. Ďalšie dejstvo ťa čaká za Bránou svetov.|You have finished everything here. The next act awaits beyond the Gate of Worlds.|Hier hast du alles vollbracht. Der nächste Akt wartet hinter dem Weltentor.
Rozumiem|Understood|Verstanden
{0} padol. Vyber si dar.|{0} has fallen. Choose a gift.|{0} ist gefallen. Wähle eine Gabe.
Iskra pohasla|The Spark went out|Der Funke ist erloschen
Zabil ťa:|Killed by:|Getötet von:
Podľahol si svojim ranám.|You succumbed to your wounds.|Du bist deinen Wunden erlegen.
Vstať pri bráne|Rise at the gate|Am Tor auferstehen
Ľavé tlačidlo|Left button|Linke Taste
Klik na zem: chôdza, na nepriateľa: útok|Click the ground: walk, click an enemy: attack|Klick auf den Boden: laufen, auf Feinde: angreifen
Pravé tlačidlo|Right button|Rechte Taste
Druhá schopnosť na kurzor|Second skill towards the cursor|Zweite Fähigkeit zum Mauszeiger
Kúzla a schopnosti na kurzor|Spells and skills towards the cursor|Zauber und Fähigkeiten zum Mauszeiger
Pohyb klávesnicou|Keyboard movement|Bewegung per Tastatur
Medzerník|Space|Leertaste
Úskok (nezraniteľnosť|Dodge (invulnerable|Ausweichen (unverwundbar
Útok na mieste|Attack without moving|Angriff im Stehen
Fľaška života / many|Life / mana flask|Lebens- / Manaflasche
Portál do mesta|Town portal|Stadtportal
Zdvihnúť všetko|Pick up everything|Alles aufheben
Zobraziť všetku korisť|Show all loot|Alle Beute anzeigen
Veľká mapa|Large map|Große Karte
Rýchlo uložiť hru|Quick save|Schnellspeichern
Načítať hru|Load game|Spiel laden
Koliesko|Mouse wheel|Mausrad
Priblíženie|Zoom|Zoom
Inventár / Postava|Inventory / Character|Inventar / Charakter
Schopnosti / Súhvezdia|Skills / Constellations|Fähigkeiten / Sternbilder
Mapa sveta|World map|Weltkarte
Interakcia s najbližším|Interact with the nearest object|Mit dem Nächstgelegenen interagieren
Nastavenia|Settings|Einstellungen
Jazyk|Language|Sprache
Zvuky|Sounds|Geräusche
Hudba|Music|Musik
Kvalita grafiky|Graphics quality|Grafikqualität
Pohyb klávesmi WASD|WASD movement|Bewegung mit WASD
Späť do hry|Back to game|Zurück zum Spiel
Uložiť hru|Save game|Spiel speichern
Celá obrazovka|Full screen|Vollbild
Autori modelov|Model credits|Modell-Urheber
Autori modelov a ikon|Model and icon credits|Urheber der Modelle und Symbole
Ikony schopností sú zmenšené maľby zo zbierky na OpenGameArt.|The skill icons are resized paintings from a collection on OpenGameArt.|Die Fähigkeitssymbole sind verkleinerte Bilder aus einer Sammlung auf OpenGameArt.
O krok späť|One step back|Einen Schritt zurück
Späť|Back|Zurück
Vypnutý|Off|Aus
Zapnutý|On|An
Nízka|Low|Niedrig
Stredná|Medium|Mittel
Vysoká|High|Hoch
Autori 3D modelov|3D model credits|Urheber der 3D-Modelle
Telá postáv, bohov a príšer, brány a kusy ľadu, skál a kostí v efektoch vznikli úpravou voľne šíriteľných modelov zo Sketchfabu (upravené, zjednodušené a poskladané pre túto hru). Ďakujeme autorom.|The bodies of the characters, gods and monsters, the gates and the ice, rock and bone pieces in the effects were made from freely licensed Sketchfab models (edited, simplified and assembled for this game). Thank you to their authors.|Die Körper der Figuren, Götter und Monster, die Tore sowie die Eis-, Fels- und Knochenstücke in den Effekten entstanden aus frei lizenzierten Sketchfab-Modellen (für dieses Spiel bearbeitet, vereinfacht und zusammengesetzt). Danke an die Urheber.
Hudba a zvuky vznikli priamo pre túto hru.|The music and sounds were made for this game.|Musik und Geräusche entstanden eigens für dieses Spiel.
Nastavenia a ovládanie|Settings and controls|Einstellungen und Steuerung
Uložiť a odísť do menu|Save and quit to menu|Speichern und zum Menü
Koniec|The End|Ende
Čas:|Time:|Zeit:
min · Zabití:|min · Slain:|min · Getötet:
Smrti:|Deaths:|Tode:
Svet sa môže začať odznova, silnejší. Svoju výbavu a schopnosti si ponecháš.|The world can begin anew, stronger. You keep your gear and skills.|Die Welt kann von Neuem beginnen, stärker als zuvor. Ausrüstung und Fähigkeiten behältst du.
Začať Večný cyklus|Begin the Eternal Cycle|Ewigen Zyklus beginnen
Ostať v Ríme|Stay in Rome|In Rom bleiben
Súmrak končí|The twilight ends|Die Dämmerung endet
Pätnásť bohov Egypta, Grécka a Ríma. Jedna Iskra času.|Fifteen gods of Egypt, Greece and Rome. One Spark of time.|Fünfzehn Götter Ägyptens, Griechenlands und Roms. Ein Funke der Zeit.
Nová hra|New game|Neues Spiel
Meno hrdinu|Hero name|Name des Helden
Vstúpiť do sveta|Enter the world|Welt betreten
Hru sa nepodarilo uložiť|The game could not be saved|Das Spiel konnte nicht gespeichert werden
Hru sa nepodarilo načítať|The game could not be loaded|Das Spiel konnte nicht geladen werden
Uložené dáta sú poškodené alebo grafická karta odmietla spustenie.|The save data is damaged or the graphics card refused to start.|Der Spielstand ist beschädigt oder die Grafikkarte hat den Start verweigert.
Späť do menu|Back to menu|Zurück zum Menü
Ovládanie|Controls|Steuerung
Porozprávaj sa s kňažkou, potom vykroč hore po schodoch k Bráne svetov.|Speak with the priestess, then climb the stairs to the Gate of Worlds.|Sprich mit der Priesterin und steige dann die Treppe zum Weltentor hinauf.
Začať|Begin|Beginnen
Už si v meste|You are already in town|Du bist bereits in der Stadt
Z arény sa neuteká|There is no escape from the arena|Aus der Arena gibt es kein Entkommen
Nedostatok:|Not enough:|Zu wenig:
Vykročiť|Set out|Aufbrechen
Fáza {0} z {1}|Phase {0} of {1}|Phase {0} von {1}
{0} padol|{0} has fallen|{0} ist gefallen
Získavaš bod schopností a hviezdu|You gain a skill point and a star|Du erhältst einen Fähigkeitspunkt und einen Stern
Kvalita grafiky znížená kvôli plynulosti|Graphics quality lowered for smoother play|Grafikqualität für flüssigeres Spiel gesenkt
Chyba:|Error:|Fehler:
Máš už|You already have|Du hast bereits
uložených hier. Niektorú zmaž alebo prepíš.|saved games. Delete or overwrite one.|gespeicherte Spiele. Lösche oder überschreibe eines.
Prehliadač nemá miesto na uloženie. Zmaž staršiu hru alebo ju ulož do súboru.|The browser has no room for this save. Delete an older one or save it to a file.|Der Browser hat keinen Platz für den Spielstand. Lösche einen älteren oder speichere ihn als Datei.
odohrané|played|gespielt
bohovia|gods|Götter
Bojuješ s bohom. Po načítaní začneš pri poslednej bráne pred ním.|You are fighting a god. After loading you will start at the last gate before them.|Du kämpfst gegen einen Gott. Nach dem Laden beginnst du am letzten Tor davor.
Názov uloženej hry|Save name|Name des Spielstands
Hra je uložená.|Game saved.|Spiel gespeichert.
Uložiť ako novú|Save as new|Neu speichern
Zatiaľ nemáš žiadnu uloženú hru.|You have no saved games yet.|Du hast noch keine gespeicherten Spiele.
Prepísať|Overwrite|Überschreiben
Naozaj?|Are you sure?|Wirklich?
Uložená hra je zmazaná.|Saved game deleted.|Spielstand gelöscht.
Zmazať?|Delete?|Löschen?
Zmazať|Delete|Löschen
Postup od posledného uloženia tejto postavy sa načítaním stratí.|Loading discards this character's progress since the last save.|Beim Laden geht der Fortschritt dieser Figur seit dem letzten Speichern verloren.
Načítať zo súboru|Load from file|Aus Datei laden
Hra zo súboru je pridaná do zoznamu.|The game from the file was added to the list.|Das Spiel aus der Datei wurde zur Liste hinzugefügt.
Tento súbor nie je uložená hra Súmraku Panteónov.|This file is not a Twilight of the Pantheons save.|Diese Datei ist kein Spielstand von Dämmerung der Pantheons.
Uložené hry|Saved games|Gespeicherte Spiele
Načítať|Load|Laden
Uložiť do súboru|Save to file|Als Datei speichern
Automaticky uložené postavy|Autosaved characters|Automatisch gespeicherte Figuren
Postava je zmazaná.|Character deleted.|Figur gelöscht.
Hra je uložená|Game saved|Spiel gespeichert
najviac raz za {0} s|at most once every {0} s|höchstens einmal alle {0} s
{0}, strážca pečate|{0}, Keeper of the Seal|{0}, Hüter des Siegels
začiatok|start|Anfang
stred zóny|middle of the zone|Mitte der Zone
pred svätyňou|before the sanctuary|vor dem Heiligtum
Pečať času|Seal of Time|Siegel der Zeit
Relikvia zabudnutých|Relic of the Forgotten|Relikt der Vergessenen
Zlatá truhlica|Golden chest|Goldene Truhe
Oltár|Shrine|Schrein
Portál ďalej|Portal onward|Portal weiter
Brána prebudená|Gate awakened|Tor erwacht
Imúnny|Immune|Immun
Milosť Iskry|Mercy of the Spark|Gnade des Funkens
Milosť Iskry ťa posilňuje|The Mercy of the Spark strengthens you|Die Gnade des Funkens stärkt dich
Strážca pečate sa prebúdza!|The Keeper of the Seal awakens!|Der Hüter des Siegels erwacht!
Všetky pečate padli. Brána do svätyne je otvorená!|All the seals have fallen. The gate to the sanctuary is open!|Alle Siegel sind gefallen. Das Tor zum Heiligtum ist offen!
Relikvia nájdená: +1 pasívny bod|Relic found: +1 passive point|Relikt gefunden: +1 passiver Punkt
Oltár hnevu|Shrine of Wrath|Schrein des Zorns
Oltár vetra|Shrine of Wind|Schrein des Windes
Oltár kameňa|Shrine of Stone|Schrein des Steins
Oltár šťasteny|Shrine of Fortune|Schrein des Glücks
Hrdina|Hero|Held
Boss|Boss|Boss
Rozprávač|Storyteller|Erzähler
Truhlica na predmety|Stash|Truhe
Elitný nepriateľ|Elite enemy|Elitegegner
Nepriateľ|Enemy|Gegner
Truhlica je plná|The stash is full|Die Truhe ist voll
Spojenec|Ally|Verbündeter
Na pomoc ti prišli prízračné kosti|Spectral bones have come to your aid|Geisterknochen eilen dir zu Hilfe
Na pomoc ti prišli prízračné kosti ({0})|Spectral bones have come to your aid ({0})|Geisterknochen eilen dir zu Hilfe ({0})
Na pomoc ti prišli prízrační legionári|Spectral legionaries have come to your aid|Geisterlegionäre eilen dir zu Hilfe
Na pomoc ti prišli prízrační legionári ({0})|Spectral legionaries have come to your aid ({0})|Geisterlegionäre eilen dir zu Hilfe ({0})
Inventár je plný. Predmet ostal na zemi.|Inventory is full. The item stays on the ground.|Inventar voll. Der Gegenstand bleibt liegen.
Nablízku neleží žiadny predmet|No items lying nearby|Keine Gegenstände in der Nähe
Inventár je plný. Na zemi ostalo vecí: {0}|Inventory is full. Items left on the ground: {0}|Inventar voll. Liegen gebliebene Gegenstände: {0}
Kliatba zlomená|Curse broken|Fluch gebrochen
Boh je chránený. Pobi jeho stráž!|The god is shielded. Slay the guards!|Der Gott ist geschützt. Töte seine Wachen!
Krokodílie čeľuste|Crocodile Jaws|Krokodilkiefer
Slzy Nílu|Tears of the Nile|Tränen des Nils
Vír hlbín|Whirlpool of the Deep|Strudel der Tiefe
Váženie srdca|Weighing of the Heart|Wägung des Herzens
Prepadnuté hroby|Collapsed Graves|Eingestürzte Gräber
Obväzy múmie|Mummy's Bandages|Bandagen der Mumie
Pohrebný sprievod|Funeral Procession|Trauerzug
Krvavé pazúry|Bloody Claws|Blutige Klauen
Rev púšte|Roar of the Desert|Gebrüll der Wüste
Krvavý hod|Blood Feast|Blutmahl
Sedem šípov Sachmet|Seven Arrows of Sekhmet|Sieben Pfeile der Sachmet
Slnečné hodiny|Sundial|Sonnenuhr
Slnečná erupcia|Solar Eruption|Sonneneruption
Slnečná bárka|Solar Barque|Sonnenbarke
Rozštiepená obloha|Splintered Sky|Zersplitterter Himmel
Piesočný hrob|Sand Grave|Sandgrab
Čistý chaos|Pure Chaos|Reines Chaos
Úder trojzubca|Trident Strike|Dreizackstoß
Morské zemetrasenie|Seaquake|Seebeben
Chápadlá Krakena|Kraken's Tentacles|Tentakel des Kraken
Fázy mesiaca|Phases of the Moon|Mondphasen
Čarodejný kotol|Witch's Cauldron|Hexenkessel
Križovatka duší|Crossroads of Souls|Kreuzweg der Seelen
Pohľad Medúzy|Medusa's Gaze|Blick der Medusa
Šachovnica vojny|Chessboard of War|Schachbrett des Krieges
Kruh kopijí|Ring of Spears|Speerkreis
Prilba neviditeľnosti|Helm of Invisibility|Helm der Unsichtbarkeit
Rieka duší|River of Souls|Fluss der Seelen
Blesková klietka|Lightning Cage|Blitzkäfig
Reťazový hrom|Chain Thunder|Kettendonner
Orlí úder|Eagle Strike|Adlerschlag
Lávové rieky|Rivers of Lava|Lavaströme
Rytmus nákovy|Rhythm of the Anvil|Rhythmus des Ambosses
Rozžeravené reťaze|Red-Hot Chains|Glühende Ketten
Mesačný lov|Moon Hunt|Mondjagd
Strieborný lejak|Silver Downpour|Silberregen
Svorka z tieňov|Pack of Shadows|Schattenrudel
Dve tváre|Two Faces|Zwei Gesichter
Štyri brány|Four Gates|Vier Tore
Včera a zajtra|Yesterday and Tomorrow|Gestern und Morgen
Zrkadlový krok|Mirror Step|Spiegelschritt
Korytnačka|Testudo|Schildkröte
Salva kopijí|Volley of Spears|Speersalve
Gladiátorská jama|Gladiator Pit|Gladiatorengrube
Triumfálny pochod|Triumphal March|Triumphmarsch
Presýpacie hodiny|Hourglass|Sanduhr
Zastavený čas|Stopped Time|Angehaltene Zeit
Rieka stúpa!|The river is rising!|Der Fluss steigt!
Celý Níl ťa pohltí!|The whole Nile will swallow you!|Der ganze Nil wird dich verschlingen!
Tvoje srdce je ťažké.|Your heart is heavy.|Dein Herz ist schwer.
Otvorte hroby. Všetky.|Open the graves. All of them.|Öffnet die Gräber. Alle.
Cítim krv. Je tvoja?|I smell blood. Is it yours?|Ich rieche Blut. Ist es deines?
Žiadne pivo ma už nezastaví!|No beer will stop me this time!|Diesmal hält mich kein Bier mehr auf!
Poludnie prichádza.|Noon is coming.|Der Mittag kommt.
Konečne sa začínam baviť.|Now I am starting to enjoy this.|Endlich macht es mir Spaß.
Počuješ ten hukot?|Do you hear that roar?|Hörst du das Tosen?
More si berie späť, čo mu patrí!|The sea is taking back what it is owed!|Das Meer holt sich zurück, was ihm gehört!
Vybral si si zlú cestu.|You chose the wrong path.|Du hast den falschen Weg gewählt.
Všetky tri ma vedú k tebe.|All three lead me to you.|Alle drei führen mich zu dir.
Predvídateľné. Mením plán.|Predictable. Changing the plan.|Vorhersehbar. Ich ändere den Plan.
Tento ťah som ešte nikdy nepotrebovala.|I have never needed this move before.|Diesen Zug habe ich noch nie gebraucht.
Mŕtvi vstávajú na môj rozkaz.|The dead rise at my command.|Die Toten erheben sich auf meinen Befehl.
Odtiaľto sa dvakrát neodchádza.|No one leaves here twice.|Von hier geht niemand zweimal fort.
Dosť bolo hier!|Enough games!|Genug gespielt!
Uvidíš, prečo sa ma báli Titani!|You will see why the Titans feared me!|Du wirst sehen, warum die Titanen mich fürchteten!
Oheň je len vlažný. Prikladám.|The fire is only lukewarm. Adding coal.|Das Feuer ist nur lauwarm. Ich lege nach.
Roztavím aj samotnú zem!|I will melt the earth itself!|Ich schmelze selbst die Erde!
Teraz lovím naozaj.|Now the real hunt begins.|Jetzt jage ich wirklich.
Druhá tvár sa prebúdza.|The second face awakens.|Das zweite Gesicht erwacht.
Všetky brány naraz!|All the gates at once!|Alle Tore auf einmal!
Dobre! Ešte!|Good! More!|Gut! Mehr!
Légie, ku mne!|Legions, to me!|Legionen, zu mir!
Zjedol som tvoje včera.|I have eaten your yesterday.|Ich habe dein Gestern gefressen.
Zajtra už nebude!|There will be no tomorrow!|Ein Morgen gibt es nicht mehr!
Zatmenie! Drž sa pri bohu, potom uteč!|Eclipse! Stay close to the god, then run!|Finsternis! Bleib nah beim Gott, dann lauf!
Nepozeraj na štít! Za jej chrbát!|Don't look at the shield! Get behind her!|Sieh nicht auf den Schild! Hinter ihren Rücken!
Čas sa vráti po tvojich stopách!|Time will return along your footsteps!|Die Zeit kehrt auf deinen Spuren zurück!
Korytnačka! Hľadaj medzeru!|Testudo! Find the gap!|Schildkröte! Such die Lücke!
Čas sa zastavil…|Time has stopped…|Die Zeit steht still…
Vlna {0}/3|Wave {0}/3|Welle {0}/3
Prelud|Phantom|Trugbild
Súmrak Panteónov|Twilight of the Pantheons|Dämmerung der Pantheons
zvýšené poškodenie|increased damage|erhöhter Schaden
fyzické poškodenie|physical damage|physischer Schaden
ohnivé poškodenie|fire damage|Feuerschaden
ľadové poškodenie|cold damage|Eisschaden
bleskové poškodenie|lightning damage|Blitzschaden
jedové poškodenie|poison damage|Giftschaden
pridané poškodenie zbrane|added weapon damage|zusätzlicher Waffenschaden
šanca na kritický zásah|critical hit chance|kritische Trefferchance
kritické poškodenie|critical damage|kritischer Schaden
rýchlosť útoku a kúzlenia|attack and cast speed|Angriffs- und Zaubertempo
maximálny život|maximum life|maximales Leben
maximálna mana|maximum mana|maximales Mana
regenerácia života za s|life regeneration per s|Lebensregeneration pro s
regenerácia many za s|mana regeneration per s|Manaregeneration pro s
všetky odolnosti|all resistances|alle Widerstände
odolnosť voči ohňu|fire resistance|Feuerwiderstand
odolnosť voči ľadu|cold resistance|Eiswiderstand
odolnosť voči blesku|lightning resistance|Blitzwiderstand
odolnosť voči jedu|poison resistance|Giftwiderstand
rýchlosť pohybu|movement speed|Lauftempo
kradnutie života|life steal|Lebensraub
život za zabitie|life per kill|Leben pro Tötung
skrátenie prebíjania|cooldown reduction|Abklingzeitverringerung
oblasť účinku|area of effect|Wirkungsbereich
šanca na lepšiu korisť|better loot chance|Chance auf bessere Beute
nájdené zlato|gold found|gefundenes Gold
šanca uhnúť sa|dodge chance|Ausweichchance
odrazené poškodenie|reflected damage|reflektierter Schaden
projektil navyše|extra projectile|zusätzliches Geschoss
ku všetkým schopnostiam|to all skills|auf alle Fähigkeiten
poškodenie bossom|damage to bosses|Schaden gegen Bosse
znížené prijaté poškodenie|reduced damage taken|verringerter erlittener Schaden
poškodenie privolaných|minion damage|Schaden der Diener
účinok fľaštičiek|flask effect|Flaschenwirkung
rýchlejší úskok|faster dodge|schnelleres Ausweichen
získané skúsenosti|experience gained|erhaltene Erfahrung
Fyzické|Physical|Physisch
Oheň|Fire|Feuer
Ľad|Cold|Eis
Blesk|Lightning|Blitz
Jed|Poison|Gift
Gladiátor|Gladiator|Gladiator
Zúrivosť|Rage|Wut
Majster arény. Bojuje zblízka, vydrží najviac a drví celé zástupy.|Master of the arena. Fights up close, endures the most and crushes whole crowds.|Meister der Arena. Kämpft im Nahkampf, hält am meisten aus und zermalmt ganze Scharen.
Úder|Strike|Schlag
Rýchly úder. Dopĺňa zúrivosť.|A quick strike. Builds rage.|Ein schneller Schlag. Baut Wut auf.
Širší oblúk|Wider arc|Breiterer Bogen
+35 % poškodenie|+35% damage|+35 % Schaden
Každý tretí úder vyšle tlakovú vlnu|Every third strike sends out a shockwave|Jeder dritte Schlag sendet eine Druckwelle aus
Päsť Titana: každý štvrtý úder je obrovské dupnutie, ktoré omráči všetko okolo|Fist of the Titan: every fourth strike is a huge stomp that stuns everything around you|Faust des Titanen: Jeder vierte Schlag ist ein gewaltiges Stampfen, das alles ringsum betäubt
Rozštiepenie|Cleave|Spalten
Mohutný široký sek, ktorý zasiahne všetkých pred tebou.|A mighty wide cut that hits everyone in front of you.|Ein mächtiger, breiter Hieb, der alle vor dir trifft.
Zasiahne dookola|Hits all around you|Trifft rundherum
Dosah +30 %|Range +30%|Reichweite +30 %
+40 % poškodenie a mohutné odhodenie|+40% damage and a powerful knockback|+40 % Schaden und starker Rückstoß
Rozpoltenie sveta: každý druhý sek roztrhne zem do šiestich strán|Sundering of the World: every second cut tears the ground open in six directions|Spaltung der Welt: Jeder zweite Hieb reißt den Boden in sechs Richtungen auf
Výpad|Charge|Ansturm
Prerazí nepriateľov a omráči ich.|Breaks through enemies and stuns them.|Durchbricht Feinde und betäubt sie.
Prebíjanie −1,5 s|Cooldown −1.5 s|Abklingzeit −1,5 s
Na konci výbuch|Explosion at the end|Explosion am Ende
Zanechá horiacu stopu|Leaves a burning trail|Hinterlässt eine brennende Spur
Výpad Minotaura: na konci obrovské dupnutie s tlakovou vlnou|Charge of the Minotaur: ends in a huge stomp with a shockwave|Ansturm des Minotaurus: endet mit gewaltigem Stampfen und Druckwelle
Zemetrasenie|Earthquake|Erdbeben
Úder o zem zapáli a omráči všetko okolo.|A blow to the ground that burns and stuns everything around you.|Ein Schlag auf den Boden, der alles ringsum entzündet und betäubt.
Oblasť +30 %|Area +30%|Bereich +30 %
Druhá vlna otrasov|A second wave of tremors|Zweite Bebenwelle
Zem ostane 4 s horieť|The ground burns for 4 s|Der Boden brennt 4 s lang
Kataklizma: ďalšie dve vlny otrasov a dážď meteoritov|Cataclysm: two more waves of tremors and a rain of meteors|Kataklysmus: zwei weitere Bebenwellen und ein Meteorregen
Vír čepelí|Blade Whirl|Klingenwirbel
Točíš sa a sekáš všetko okolo. Počas víru sa môžeš hýbať.|You spin and cut everything around you. You can move while whirling.|Du wirbelst und zerschneidest alles ringsum. Dabei kannst du dich bewegen.
+1 s trvanie|+1 s duration|+1 s Dauer
Lieči pri zásahu|Heals on hit|Heilt bei Treffern
Vťahuje nepriateľov, oblasť +20 %|Pulls enemies in, area +20%|Zieht Feinde heran, Bereich +20 %
Tornádo čepelí: z víru lietajú čepele do všetkých strán|Tornado of Blades: blades fly out of the whirl in every direction|Klingentornado: Aus dem Wirbel fliegen Klingen in alle Richtungen
Vojnový pokrik|War Cry|Kriegsschrei
Posilní poškodenie a obranu, odhodí nepriateľov.|Boosts damage and defence, knocks enemies back.|Stärkt Schaden und Verteidigung, stößt Feinde zurück.
+4 s trvanie|+4 s duration|+4 s Dauer
Obnoví 25 % života|Restores 25% life|Stellt 25 % Leben wieder her
Pridá +15 % kritickú šancu a kradnutie života|Adds +15% critical chance and life steal|Gibt +15 % kritische Chance und Lebensraub
Pokrik bohov: povolá štyroch prízračných legionárov|Cry of the Gods: summons four spectral legionaries|Schrei der Götter: ruft vier geisterhafte Legionäre
Hnev Titanov|Wrath of the Titans|Zorn der Titanen
Premeníš sa na Titana: obrovský, zúrivý, údery vysielajú rázové vlny.|You become a Titan: huge, furious, your strikes send out shockwaves.|Du wirst zum Titanen: riesig, rasend, deine Schläge senden Druckwellen aus.
Prebíjanie −12 s|Cooldown −12 s|Abklingzeit −12 s
+5 s trvanie a +30 % poškodenie|+5 s duration and +30% damage|+5 s Dauer und +30 % Schaden
Titanomachia: počas premeny každé 2 s dupneš a z neba bijú blesky|Titanomachy: while transformed you stomp every 2 s and lightning strikes from the sky|Titanomachie: Während der Verwandlung stampfst du alle 2 s und Blitze schlagen vom Himmel
Lovkyňa|Huntress|Jägerin
Sústredenie|Focus|Fokus
Strelkyňa z rádu Artemis. Rýchla, smrtiaca na diaľku, kladie pasce.|An archer of the order of Artemis. Fast, deadly at range, lays traps.|Schützin aus dem Orden der Artemis. Schnell, tödlich auf Distanz, legt Fallen.
Strela|Shot|Schuss
Presná strela. Dopĺňa sústredenie.|A precise shot. Builds focus.|Ein präziser Schuss. Baut Fokus auf.
+1 šíp|+1 arrow|+1 Pfeil
Prierazné šípy|Piercing arrows|Durchschlagende Pfeile
Hnev Artemis: každý piaty výstrel zasype cieľ dažďom šípov|Wrath of Artemis: every fifth shot showers the target with a rain of arrows|Zorn der Artemis: Jeder fünfte Schuss überschüttet das Ziel mit einem Pfeilregen
Vejár šípov|Fan of Arrows|Pfeilfächer
Vystrelí vejár šípov naraz.|Fires a fan of arrows at once.|Verschießt einen Fächer von Pfeilen auf einmal.
+2 šípy|+2 arrows|+2 Pfeile
Prieraz +1|Pierce +1|Durchschlag +1
+3 šípy|+3 arrows|+3 Pfeile
Hviezdny vejár: každý tretí výstrel vyletí do všetkých strán|Star Fan: every third shot flies out in all directions|Sternenfächer: Jeder dritte Schuss fliegt in alle Richtungen
Tieňový skok|Shadow Leap|Schattensprung
Bleskový presun, ktorý za sebou nechá mrazivý výbuch.|A lightning-fast dash that leaves a freezing burst behind.|Ein blitzschneller Sprung, der eine frostige Explosion hinterlässt.
Výbuch aj na konci|A burst at the end too|Explosion auch am Ende
Po skoku +25 % rýchlosť a +15 % poškodenie na 4 s|After the leap +25% speed and +15% damage for 4 s|Nach dem Sprung 4 s lang +25 % Tempo und +15 % Schaden
Zimný slnovrat: na konci skoku zamrzne celé okolie|Winter Solstice: everything around you freezes when you land|Wintersonnenwende: Am Ende des Sprungs gefriert die ganze Umgebung
Ľadový prieraz|Ice Lance|Eislanze
Obrovský šíp prerazí všetkých a spomalí ich.|A huge arrow pierces everyone and slows them.|Ein riesiger Pfeil durchschlägt alle und verlangsamt sie.
Prebíjanie −1 s|Cooldown −1 s|Abklingzeit −1 s
Zásah zmrazí na 1,2 s, +30 % poškodenie|The hit freezes for 1.2 s, +30% damage|Der Treffer friert 1,2 s lang ein, +30 % Schaden
Dych zimy: za šípom vyrazia zo zeme ľadové hroty|Breath of Winter: ice spikes burst from the ground behind the arrow|Atem des Winters: Hinter dem Pfeil brechen Eisspitzen aus dem Boden
Dážď šípov|Rain of Arrows|Pfeilregen
Na cieľ prší záplava šípov.|A flood of arrows rains on the target.|Eine Flut von Pfeilen geht auf das Ziel nieder.
Oblasť +25 %|Area +25%|Bereich +25 %
+1,5 s trvanie|+1.5 s duration|+1,5 s Dauer
+30 % poškodenie a zem pod dažďom horí|+30% damage and the ground under the rain burns|+30 % Schaden und der Boden unter dem Regen brennt
Nebo plné šípov: naraz prší na troch miestach|Sky Full of Arrows: it rains in three places at once|Himmel voller Pfeile: Es regnet an drei Stellen zugleich
Hydrin jed|Hydra Venom|Hydragift
Tri pasce, ktoré po dotyku vybuchnú jedovatým mrakom.|Three traps that burst into a poison cloud when touched.|Drei Fallen, die bei Berührung zu einer Giftwolke zerplatzen.
+1 pasca|+1 trap|+1 Falle
Oblasť +35 %|Area +35%|Bereich +35 %
+2 pasce|+2 traps|+2 Fallen
Hlavy hydry: z každej pasce vyletí päť jedovatých lebiek|Heads of the Hydra: five poison skulls fly out of each trap|Häupter der Hydra: Aus jeder Falle fliegen fünf Giftschädel
Artemidina svorka|Artemis's Pack|Rudel der Artemis
Privolá tri strieborné vlky, ktoré trhajú tvojich nepriateľov.|Summons three silver wolves that tear at your enemies.|Ruft drei silberne Wölfe, die deine Feinde zerreißen.
+1 vlk|+1 wolf|+1 Wolf
+8 s trvanie|+8 s duration|+8 s Dauer
+2 vlci|+2 wolves|+2 Wölfe
Divý hon: obrovskí vlci zasahujú celé okolie a pri privolaní udrie mesačná búrka|Wild Hunt: giant wolves hit the whole area and a moon storm strikes when they arrive|Wilde Jagd: Riesenwölfe treffen die ganze Umgebung, bei ihrer Ankunft tobt ein Mondsturm
Mág Heliopolu|Mage of Heliopolis|Magier von Heliopolis
Mana|Mana|Mana
Vládca živlov. Krehký, no jeho kúzla menia bojisko na popol.|Master of the elements. Fragile, but the spells turn the battlefield to ash.|Herr der Elemente. Zerbrechlich, doch die Zauber verwandeln das Schlachtfeld in Asche.
Iskra|Spark|Funke
Iskra, ktorá sama vyhľadáva cieľ. Dopĺňa manu.|A spark that seeks its own target. Restores mana.|Ein Funke, der sein Ziel selbst sucht. Stellt Mana wieder her.
+1 iskra|+1 spark|+1 Funke
Kráľovská iskra: každý štvrtý výstrel vypustí reťazový blesk cez desať cieľov|Royal Spark: every fourth shot releases chain lightning through ten targets|Königsfunke: Jeder vierte Schuss entfesselt einen Kettenblitz durch zehn Ziele
Ohnivá guľa|Fireball|Feuerball
Vybuchne pri náraze a podpáli okolie.|Explodes on impact and sets the area on fire.|Explodiert beim Aufprall und entzündet die Umgebung.
Výbuch +25 %|Explosion +25%|Explosion +25 %
+1 guľa|+1 fireball|+1 Feuerball
Po výbuchu ostane horiaca zem|Burning ground remains after the explosion|Nach der Explosion bleibt brennender Boden zurück
Srdce slnka: každá guľa sa po výbuchu rozpadne na šesť ďalších|Heart of the Sun: each fireball splits into six more when it explodes|Herz der Sonne: Jeder Feuerball zerfällt nach der Explosion in sechs weitere
Teleport|Teleport|Teleport
Okamžitý presun s bleskovým výbojom na konci.|An instant jump with a lightning discharge at the end.|Ein sofortiger Sprung mit einer Blitzentladung am Ende.
Výboj aj na začiatku|A discharge at the start too|Entladung auch am Anfang
Výboj omráči na 1,2 s a +40 % poškodenie|The discharge stuns for 1.2 s and +40% damage|Die Entladung betäubt 1,2 s lang und +40 % Schaden
Trhlina v priestore: na mieste odchodu ostane čierna diera|Rift in Space: a black hole remains where you left|Riss im Raum: Am Ausgangsort bleibt ein Schwarzes Loch zurück
Ľadová nova|Frost Nova|Frostnova
Zmrazí všetkých okolo teba.|Freezes everyone around you.|Friert alle um dich herum ein.
+1 s zmrazenie|+1 s freeze|+1 s Einfrieren
Do strán vyletia ľadové črepy|Ice shards fly out to all sides|Eissplitter fliegen nach allen Seiten
Doba ľadová: o chvíľu zamrzne všetko na dohľad|Ice Age: a moment later everything in sight freezes|Eiszeit: Kurz darauf gefriert alles in Sichtweite
Reťazový blesk|Chain Lightning|Kettenblitz
Blesk preskakuje medzi nepriateľmi.|Lightning jumps between enemies.|Der Blitz springt zwischen Feinden über.
+3 preskoky|+3 jumps|+3 Sprünge
+30 % poškodenie|+30% damage|+30 % Schaden
+4 preskoky|+4 jumps|+4 Sprünge
Diov hnev: na každý zasiahnutý cieľ udrie blesk z neba|Wrath of Zeus: lightning from the sky strikes every target hit|Zorn des Zeus: Jedes getroffene Ziel wird vom Blitz aus dem Himmel getroffen
Meteor|Meteor|Meteor
Po krátkej chvíli dopadne na cieľ horiaca skala.|After a short moment a burning rock falls on the target.|Nach kurzer Zeit stürzt ein brennender Fels auf das Ziel.
Prebíjanie −2 s|Cooldown −2 s|Abklingzeit −2 s
Padnú tri meteory|Three meteors fall|Drei Meteore fallen
+2 meteory|+2 meteors|+2 Meteore
Apokalypsa: za prvým meteorom príde vlna ďalších štrnástich|Apocalypse: a wave of fourteen more follows the first meteor|Apokalypse: Dem ersten Meteor folgt eine Welle von vierzehn weiteren
Búrka Amona|Storm of Amun|Sturm des Amun
Okolo teba zúri búrka, ktorá bije do všetkého v dosahu.|A storm rages around you and strikes everything in reach.|Um dich tobt ein Sturm, der alles in Reichweite trifft.
+3 s trvanie|+3 s duration|+3 s Dauer
Prebíjanie −10 s|Cooldown −10 s|Abklingzeit −10 s
+3 s trvanie, oblasť +20 %|+3 s duration, area +20%|+3 s Dauer, Bereich +20 %
Súdny deň: búrka každé 2 s vyšle vlnu bleskov a meteority|Judgement Day: every 2 s the storm sends out a wave of lightning and meteors|Jüngstes Gericht: Alle 2 s entsendet der Sturm eine Welle aus Blitzen und Meteoren
Anubisov kňaz|Priest of Anubis|Priester des Anubis
Esencia|Essence|Essenz
Velí mŕtvym. Armáda kostlivcov bojuje zaňho, zatiaľ čo on šíri mor.|Commands the dead. An army of skeletons does the fighting while the priest spreads plague.|Gebietet über die Toten. Eine Armee von Skeletten kämpft, während der Priester die Seuche verbreitet.
Morová strela|Plague Bolt|Seuchengeschoss
Lebka plná moru. Dopĺňa esenciu.|A skull full of plague. Restores essence.|Ein Schädel voller Seuche. Stellt Essenz wieder her.
+1 lebka|+1 skull|+1 Schädel
Lebka vybuchne|The skull explodes|Der Schädel explodiert
Morová procesia: každý štvrtý výstrel vypustí desať lebiek, ktoré si samy nájdu cieľ|Plague Procession: every fourth shot releases ten skulls that find their own targets|Seuchenprozession: Jeder vierte Schuss entlässt zehn Schädel, die ihr Ziel selbst finden
Kostený oštep|Bone Spear|Knochenspeer
Oštep prerazí celý rad nepriateľov.|The spear pierces a whole line of enemies.|Der Speer durchbohrt eine ganze Reihe von Feinden.
+2 oštepy|+2 spears|+2 Speere
Oštepy omráčia na 0,6 s, +30 % poškodenie|Spears stun for 0.6 s, +30% damage|Speere betäuben 0,6 s lang, +30 % Schaden
Kostený les: za oštepom vyrazia zo zeme kosti|Forest of Bone: bones burst from the ground behind the spear|Knochenwald: Hinter dem Speer brechen Knochen aus dem Boden
Privolaj kostlivcov|Summon Skeletons|Skelette beschwören
Povolá kostlivcov, ktorí bojujú po tvojom boku.|Summons skeletons that fight at your side.|Beschwört Skelette, die an deiner Seite kämpfen.
+2 kostlivci|+2 skeletons|+2 Skelette
Nesmrteľná légia: údery kostlivcov zasahujú celé okolie, +60 % poškodenie|Immortal Legion: skeleton strikes hit the whole area, +60% damage|Unsterbliche Legion: Skelettschläge treffen die ganze Umgebung, +60 % Schaden
Prechod tieňom|Shadow Passage|Schattengang
Prejdeš svetom mŕtvych a zraníš všetkých, cez ktorých prejdeš.|You pass through the world of the dead and wound everyone in your way.|Du durchquerst die Welt der Toten und verletzt alle auf deinem Weg.
Výbuch na konci|Explosion at the end|Explosion am Ende
Vylieči 15 % života|Heals 15% life|Heilt 15 % Leben
Sprievod mŕtvych: na začiatku aj na konci sa uvoľní roj duší|Procession of the Dead: a swarm of souls is released at the start and at the end|Geleit der Toten: Am Anfang und am Ende wird ein Seelenschwarm frei
Výbuch mŕtvol|Corpse Explosion|Leichenexplosion
Mŕtvoly pri cieli vybuchnú. Bez mŕtvol udrie slabšie.|Corpses near the target explode. Without corpses the blast is weaker.|Leichen am Ziel explodieren. Ohne Leichen ist der Schlag schwächer.
+2 mŕtvoly|+2 corpses|+2 Leichen
Reťazová skaza: každý výbuch o chvíľu vybuchne znova a väčší|Chain of Ruin: each explosion soon bursts again, larger|Kette des Verderbens: Jede Explosion wiederholt sich kurz darauf und größer
Kliatba Osirisa|Curse of Osiris|Fluch des Osiris
Preklína oblasť: spomaľuje a nepriatelia dostávajú +35 % poškodenia.|Curses an area: enemies are slowed and take +35% damage.|Verflucht ein Gebiet: Feinde werden langsamer und erleiden +35 % Schaden.
+50 % poškodenie a spomalenie|+50% damage and slow|+50 % Schaden und Verlangsamung
Súd Osirisa: kliatba vtiahne prekliatych do stredu a roztrhne ich|Judgement of Osiris: the curse pulls the cursed to its centre and tears them apart|Gericht des Osiris: Der Fluch zieht die Verfluchten in die Mitte und zerreißt sie
Strážca Duatu|Guardian of the Duat|Wächter der Duat
Obrovský šakalí strážca drví všetko naokolo.|A huge jackal guardian crushes everything around it.|Ein riesiger Schakalwächter zermalmt alles ringsum.
+10 s trvanie|+10 s duration|+10 s Dauer
Dvaja strážcovia|Two guardians|Zwei Wächter
+10 s trvanie a +30 % poškodenie|+10 s duration and +30% damage|+10 s Dauer und +30 % Schaden
Anubis zostupuje: strážca každé 3 s dupne a vyšle tlakovú vlnu|Anubis Descends: every 3 s the guardian stomps and sends out a shockwave|Anubis steigt herab: Alle 3 s stampft der Wächter und sendet eine Druckwelle aus
Ares|Ares|Ares
Krvavý hnev|Bloody Wrath|Blutiger Zorn
Rozhorčenie|Fury|Raserei
Boh vojny|God of War|Gott des Krieges
Osiris|Osiris|Osiris
Znovuzrodenie|Rebirth|Wiedergeburt
Sudca mŕtvych|Judge of the Dead|Richter der Toten
Večný život|Eternal Life|Ewiges Leben
Aténa|Athena|Athene
Aegis|Aegis|Ägis
Múdrosť stratéga|Strategist's Wisdom|Weisheit der Strategin
Nezlomná|Unbroken|Unbeugsam
Merkúr|Mercury|Merkur
Okrídlené sandále|Winged Sandals|Geflügelte Sandalen
Rýchlosť blesku|Speed of Lightning|Blitzesschnelle
Posol bohov|Messenger of the Gods|Götterbote
Thovt|Thoth|Thot
Živelná múdrosť|Elemental Wisdom|Weisheit der Elemente
Kniha mŕtvych|Book of the Dead|Totenbuch
Pán slov|Lord of Words|Herr der Worte
Fortuna|Fortuna|Fortuna
Koleso šťasteny|Wheel of Fortune|Rad des Glücks
Zlatý dotyk|Golden Touch|Goldene Berührung
Osudová rana|Fateful Wound|Schicksalswunde
Zbraň|Weapon|Waffe
Vedľajšia ruka|Off hand|Nebenhand
Prilba|Helmet|Helm
Zbroj|Armour|Rüstung
Rukavice|Gloves|Handschuhe
Topánky|Boots|Stiefel
Amulet|Amulet|Amulett
Prsteň|Ring|Ring
Obyčajný|Common|Gewöhnlich
Magický|Magic|Magisch
Vzácny|Rare|Selten
Legendárny|Legendary|Legendär
Božský|Divine|Göttlich
Chaos|Chaos|Chaos
Bronzový chopeš|Bronze Khopesh|Bronze-Chepesch
Faraónov chopeš|Pharaoh's Khopesh|Chepesch des Pharaos
Hoplitský xiphos|Hoplite Xiphos|Hopliten-Xiphos
Titánska kopis|Titanic Kopis|Titanen-Kopis
Legionársky gladius|Legionary Gladius|Legionärsgladius
Cézarova spatha|Caesar's Spatha|Cäsars Spatha
Tŕstinový luk|Reed Bow|Schilfbogen
Rohový luk Núbie|Nubian Horn Bow|Nubischer Hornbogen
Olivový luk|Olive Bow|Olivenbogen
Artemidin luk|Artemis Bow|Bogen der Artemis
Skýtsky luk|Scythian Bow|Skythenbogen
Pretoriánsky luk|Praetorian Bow|Prätorianerbogen
Palica pisára|Scribe's Staff|Schreiberstab
Žezlo Heliopolu|Heliopolis Sceptre|Zepter von Heliopolis
Palica veštkyne|Oracle's Staff|Orakelstab
Kaduceus|Caduceus|Hermesstab
Lituus augura|Augur's Lituus|Lituus des Auguren
Palica pontifika|Pontiff's Staff|Stab des Pontifex
Žatevná kosa|Harvest Scythe|Erntesense
Kosa Duatu|Duat Scythe|Sense der Duat
Kosa Charóna|Charon's Scythe|Charons Sense
Kosa Erínyí|Erinyes Scythe|Sense der Erinnyen
Kosa Lemúrov|Lemures Scythe|Sense der Lemuren
Kosa Orka|Orcus Scythe|Sense des Orcus
Kožený štít|Leather Shield|Lederschild
Štít medžaja|Medjay Shield|Medjai-Schild
Aspis|Aspis|Aspis
Štít Myrmidona|Myrmidon Shield|Myrmidonenschild
Scutum|Scutum|Scutum
Štít Prétoria|Praetorian Shield|Prätorianerschild
Kožený tulec|Leather Quiver|Lederköcher
Tulec lovca levov|Lion Hunter's Quiver|Köcher des Löwenjägers
Tulec Dryády|Dryad Quiver|Dryadenköcher
Tulec Amazonky|Amazon Quiver|Amazonenköcher
Tulec velita|Velite Quiver|Velitenköcher
Dianin tulec|Diana's Quiver|Dianas Köcher
Hlinený skarabeus|Clay Scarab|Tonskarabäus
Oko z lazuritu|Lapis Eye|Lapislazuli-Auge
Orfická sféra|Orphic Sphere|Orphische Sphäre
Oko Graií|Graeae Eye|Auge der Graien
Sibylina guľa|Sibyl's Orb|Kugel der Sibylle
Vestin plameň|Vestal Flame|Flamme der Vesta
Kanopa|Canopic Jar|Kanope
Kráľovská kanopa|Royal Canopic Jar|Königliche Kanope
Maska tieňov|Shadow Mask|Schattenmaske
Lebka kentaura|Centaur Skull|Kentaurenschädel
Maska predka|Ancestor's Mask|Ahnenmaske
Lebka tyrana|Tyrant's Skull|Tyrannenschädel
Nemes|Nemes|Nemes
Šakalia maska|Jackal Mask|Schakalmaske
Korintská prilba|Corinthian Helmet|Korinthischer Helm
Hrivnatá prilba|Crested Helmet|Helm mit Mähne
Galea|Galea|Galea
Vavrínový veniec|Laurel Wreath|Lorbeerkranz
Ľanová zbroj|Linen Armour|Leinenrüstung
Šupinová zbroj Théb|Theban Scale Armour|Schuppenpanzer von Theben
Linothorax|Linothorax|Linothorax
Hrudný pancier|Breastplate|Brustpanzer
Lorica hamata|Lorica Hamata|Lorica Hamata
Lorica segmentata|Lorica Segmentata|Lorica Segmentata
Náramky|Bracers|Armreife
Zlaté náramky|Golden Bracers|Goldene Armreife
Kožené rukavice|Leather Gloves|Lederhandschuhe
Bronzové rukavice|Bronze Gloves|Bronzehandschuhe
Manica|Manica|Manica
Rukavice centuriona|Centurion's Gloves|Handschuhe des Zenturios
Papyrusové sandále|Papyrus Sandals|Papyrussandalen
Sandále púšte|Desert Sandals|Wüstensandalen
Kožené sandále|Leather Sandals|Ledersandalen
Holene hoplita|Hoplite Greaves|Beinschienen des Hopliten
Caligae|Caligae|Caligae
Čižmy tribúna|Tribune's Boots|Stiefel des Tribuns
Amulet anch|Ankh Amulet|Anch-Amulett
Oko Hora|Horus Eye|Auge des Horus
Gorgoneion|Gorgoneion|Gorgoneion
Perla Tethys|Tethys Pearl|Perle der Tethys
Bulla|Bulla|Bulla
Medailón Senátu|Senate Medallion|Senatsmedaillon
Medený prsteň|Copper Ring|Kupferring
Pečatný prsteň|Signet Ring|Siegelring
Strieborný prsteň|Silver Ring|Silberring
Prsteň nymfy|Nymph's Ring|Nymphenring
Zlatý prsteň|Gold Ring|Goldring
Prsteň patricija|Patrician's Ring|Patrizierring
vojny|of War|des Krieges
ostria|of the Edge|der Schneide
osudu|of Fate|des Schicksals
popravy|of Execution|der Hinrichtung
náhlenia|of Haste|der Eile
života|of Life|des Lebens
mysle|of the Mind|des Geistes
obnovy|of Renewal|der Erneuerung
prameňa|of the Spring|der Quelle
pevnosti|of the Fortress|der Festung
ochrany|of Protection|des Schutzes
popola|of Ash|der Asche
severu|of the North|des Nordens
búrky|of the Storm|des Sturms
protijedu|of the Antidote|des Gegengifts
vetra|of the Wind|des Windes
krvi|of Blood|des Blutes
hodovania|of Feasting|des Festmahls
času|of Time|der Zeit
dosahu|of Reach|der Reichweite
šťasteny|of Fortune|des Glücks
plameňov|of Flames|der Flammen
mrazu|of Frost|des Frostes
hromu|of Thunder|des Donners
hadov|of Serpents|der Schlangen
drvenia|of Crushing|des Zermalmens
tieňov|of Shadows|der Schatten
Hnev|Rage|Zorn
Srdce|Heart|Herz
Tieň|Shadow|Schatten
Oko|Eye|Auge
Dych|Breath|Atem
Kliatba|Curse|Fluch
Sláva|Glory|Ruhm
Prísaha|Oath|Schwur
Plač|Lament|Klage
Osud|Fate|Schicksal
Triumf|Triumph|Triumph
Sen|Dream|Traum
Popol|Ash|Asche
Pazúr|Claw|Klaue
Koruna|Crown|Krone
Duatu|of the Duat|der Duat
faraóna|of the Pharaoh|des Pharaos
Níla|of the Nile|des Nils
sfingy|of the Sphinx|der Sphinx
Memfisu|of Memphis|von Memphis
skarabea|of the Scarab|des Skarabäus
Titanov|of the Titans|der Titanen
hydry|of the Hydra|der Hydra
Delf|of Delphi|von Delphi
Olympu|of Olympus|des Olymps
Tartaru|of Tartarus|des Tartaros
Moir|of the Moirai|der Moiren
légie|of the Legion|der Legion
cézara|of Caesar|des Cäsaren
arény|of the Arena|der Arena
Rubikonu|of the Rubicon|des Rubikon
vlčice|of the She-Wolf|der Wölfin
Senátu|of the Senate|des Senats
Chopeš Ramzesa|Khopesh of Ramesses|Chepesch des Ramses
12 % šanca pri zásahu na výbuch slnečného ohňa|12% chance on hit to erupt with solar fire|12 % Chance bei Treffern auf eine Explosion aus Sonnenfeuer
Pri Kadéši neporazil nikoho. V legendách všetkých.|He defeated no one at Kadesh. In the legends, everyone.|Bei Kadesch besiegte er niemanden. In den Legenden alle.
Maska Tutanchamóna|Mask of Tutankhamun|Maske des Tutanchamun
20 % šanca vyliečiť 8 % života pri zranení|20% chance to heal 8% life when wounded|20 % Chance, bei Verletzung 8 % Leben zu heilen
Chlapec, ktorého svet nezabudol.|A boy the world never forgot.|Ein Junge, den die Welt nicht vergaß.
Kroky po Níle|Steps on the Nile|Schritte auf dem Nil
Úskok zanechá mrazivú vlnu|Dodging leaves a wave of frost|Ausweichen hinterlässt eine Frostwelle
Voda si pamätá každý krok.|Water remembers every step.|Wasser erinnert sich an jeden Schritt.
Skarabeov prsteň|Scarab Ring|Skarabäusring
30 % šanca pri zabití vypustiť roj skarabeov|30% chance on kill to release a swarm of scarabs|30 % Chance beim Töten, einen Skarabäenschwarm freizusetzen
Niečo v ňom stále škrabe.|Something inside is still scratching.|Etwas darin kratzt noch immer.
Hrom Kyklopov|Thunder of the Cyclopes|Donner der Kyklopen
15 % šanca pri zásahu na reťazový blesk|15% chance on hit for chain lightning|15 % Chance bei Treffern auf einen Kettenblitz
Ukuté pre Dia, stratené v kocke.|Forged for Zeus, lost at dice.|Für Zeus geschmiedet, beim Würfeln verloren.
Achillova zbroj|Armour of Achilles|Rüstung des Achilles
15 % šanca pri zranení odraziť rázovú vlnu|15% chance to release a shockwave when wounded|15 % Chance, bei Verletzung eine Druckwelle auszulösen
Pätu si kryte sami.|Cover the heel yourself.|Die Ferse schützt ihr selbst.
Ariadnina niť|Ariadne's Thread|Faden der Ariadne
12 % šanca pri zabití okamžite prebiť všetky schopnosti|12% chance on kill to reset all cooldowns at once|12 % Chance beim Töten, alle Fähigkeiten sofort aufzuladen
Vždy vedie von. Raz viedla aj dnu.|It always leads out. Once it also led in.|Er führt immer hinaus. Einmal führte er auch hinein.
Rukavice Midasa|Gloves of Midas|Handschuhe des Midas
10 % šanca pri kritickom zásahu vysypať zlato|10% chance on critical hit to spill gold|10 % Chance bei kritischen Treffern, Gold zu verstreuen
Nedotýkaj sa jedla.|Don't touch the food.|Fass das Essen nicht an.
Vlčica Kapitolu|She-Wolf of the Capitol|Wölfin des Kapitols
15 % šanca pri zásahu vyslať šesť čepelí|15% chance on hit to send out six blades|15 % Chance bei Treffern, sechs Klingen auszusenden
Vychovala mesto. Nakŕm ju.|She raised a city. Feed her.|Sie zog eine Stadt groß. Füttere sie.
Vavrín Cézara|Caesar's Laurels|Cäsars Lorbeer
10 % šanca pri zabití privolať meteor|10% chance on kill to call down a meteor|10 % Chance beim Töten, einen Meteor zu rufen
Prišiel. Videl. Ostal tu len veniec.|He came. He saw. Only the wreath stayed.|Er kam. Er sah. Nur der Kranz blieb hier.
Prsteň Kaliguly|Ring of Caligula|Ring des Caligula
12 % šanca pri kritickom zásahu na jedový výbuch|12% chance on critical hit for a poison explosion|12 % Chance bei kritischen Treffern auf eine Giftexplosion
Vymenoval koňa za konzula. Kôň bol lepší.|He made his horse a consul. The horse was better.|Er machte sein Pferd zum Konsul. Das Pferd war besser.
Caligae Hannibala|Hannibal's Caligae|Hannibals Caligae
Úskok zapáli zem|Dodging sets the ground on fire|Ausweichen setzt den Boden in Brand
Cez Alpy, v zime, so slonmi.|Over the Alps, in winter, with elephants.|Über die Alpen, im Winter, mit Elefanten.
Hathorin náhrdelník|Necklace of Hathor|Halskette der Hathor
vyliečenie 10 % života|heal 10% life|heilt 10 % Leben
Bohyňa radosti nosila bolesť za druhých.|The goddess of joy carried pain for others.|Die Göttin der Freude trug den Schmerz der anderen.
Štít tisícich trstín|Shield of a Thousand Reeds|Schild der tausend Schilfrohre
tlaková vlna|a shockwave|eine Druckwelle
Ohne sa. Nezlomí sa.|It bends. It does not break.|Er biegt sich. Er bricht nicht.
Zlodej hrobiek|Tomb Robber|Grabräuber
trhlina v zemi|a rift in the ground|ein Riss im Boden
Prsty rýchlejšie než kliatba.|Fingers faster than the curse.|Finger, schneller als der Fluch.
Púštna búrka|Desert Storm|Wüstensturm
pieskový vír|a sand vortex|ein Sandstrudel
Niekto ju utkal z vetra a zlosti.|Someone wove it from wind and spite.|Jemand hat ihn aus Wind und Groll gewebt.
Medúzin pohľad|Gaze of Medusa|Medusas Blick
skamenenie okolia|petrifies everything nearby|versteinert die Umgebung
Zrkadlo priložené nie je.|Mirror not included.|Spiegel nicht im Lieferumfang.
Prsteň Persefony|Ring of Persephone|Ring der Persephone
päť zblúdilých duší|five wandering souls|fünf verirrte Seelen
Pol roka hreje, pol roka studí.|Warm for half the year, cold for the other half.|Ein halbes Jahr wärmt er, ein halbes Jahr kühlt er.
Ikarove krídla|Wings of Icarus|Flügel des Ikarus
ohnivý veniec|a ring of fire|ein Feuerkranz
Tentoraz bez vosku.|No wax this time.|Diesmal ohne Wachs.
Lýra Orfea|Lyre of Orpheus|Leier des Orpheus
povolanie troch padlých|summons three of the fallen|ruft drei Gefallene
Mŕtvi stále poznajú tú pieseň.|The dead still know that song.|Die Toten kennen dieses Lied noch immer.
Štít Scipiona|Shield of Scipio|Schild des Scipio
dupnutie s tlakovou vlnou|a stomp with a shockwave|ein Stampfen mit Druckwelle
Kartágo si ho pamätá. Málokto iný.|Carthage remembers it. Few others can.|Karthago erinnert sich an ihn. Sonst kaum jemand.
Päste Spartaka|Fists of Spartacus|Fäuste des Spartacus
tri tlakové vlny|three shockwaves|drei Druckwellen
Reťaze z nich spadli ako prvé.|The chains came off these first.|Von ihnen fielen die Ketten zuerst.
Oheň Vesty|Fire of Vesta|Feuer der Vesta
ohnivý výbuch|a fiery explosion|eine Feuerexplosion
Nesmie zhasnúť. Nikdy.|It must not go out. Ever.|Es darf nicht erlöschen. Niemals.
Neronov plášť|Nero's Cloak|Neros Umhang
Hral, kým horelo.|He played while it burned.|Er spielte, während es brannte.
Hnev padajúcich hviezd|Wrath of Falling Stars|Zorn der fallenden Sterne
vlna meteoritov|a wave of meteors|eine Meteorwelle
Obloha si vyberá dlhy.|The sky is collecting its debts.|Der Himmel treibt seine Schulden ein.
Hlas Tartaru|Voice of Tartarus|Stimme des Tartaros
vlna bleskov|a wave of lightning|eine Blitzwelle
Šepká. Potom kričí.|It whispers. Then it screams.|Sie flüstert. Dann schreit sie.
Rozkol svetov|Schism of Worlds|Spaltung der Welten
zem puká do šiestich strán|the ground cracks in six directions|der Boden bricht in sechs Richtungen auf
Tam, kde udrie, ostávajú dva svety.|Where it strikes, two worlds remain.|Wo sie zuschlägt, bleiben zwei Welten zurück.
Hlad Apofisa|Hunger of Apophis|Hunger des Apophis
čierna diera, ktorá vtiahne a roztrhne nepriateľov|a black hole that pulls enemies in and tears them apart|ein Schwarzes Loch, das Feinde einsaugt und zerreißt
Had, ktorý zjedol vlastný tieň.|The serpent that ate its own shadow.|Die Schlange, die ihren eigenen Schatten fraß.
Srdce Týfóna|Heart of Typhon|Herz des Typhon
obrovské dupnutie a tlaková vlna|a huge stomp and a shockwave|ein gewaltiges Stampfen und eine Druckwelle
Ešte stále bije. Zem to cíti.|It is still beating. The earth can feel it.|Es schlägt noch immer. Die Erde spürt es.
Pancier zrútenej hviezdy|Armour of the Collapsed Star|Panzer des kollabierten Sterns
Vyrobený z niečoho, čo malo svietiť.|Made of something that was meant to shine.|Gemacht aus etwas, das leuchten sollte.
Kroky obrov|Steps of Giants|Schritte der Riesen
Malé topánky. Veľké stopy.|Small shoes. Large footprints.|Kleine Schuhe. Große Spuren.
Sandále zastaveného času|Sandals of Stopped Time|Sandalen der angehaltenen Zeit
zastavenie času a polovičné prebíjanie|stops time and halves cooldowns|hält die Zeit an und halbiert Abklingzeiten
Medzi dvoma krokmi sa zmestí celý život.|A whole life fits between two steps.|Zwischen zwei Schritte passt ein ganzes Leben.
Koruna Chaosu|Crown of Chaos|Krone des Chaos
Prvý kráľ nemal kráľovstvo ani tvar.|The first king had neither a kingdom nor a shape.|Der erste König hatte weder ein Reich noch eine Gestalt.
Maska tisíc tvárí|Mask of a Thousand Faces|Maske der tausend Gesichter
povolanie prízračnej légie|summons a spectral legion|ruft eine Geisterlegion
Každá tvár má svoj meč.|Every face has its own sword.|Jedes Gesicht hat sein eigenes Schwert.
Päste Atlasa|Fists of Atlas|Fäuste des Atlas
Na chvíľu odložil nebo.|He put the sky down for a moment.|Für einen Moment setzte er den Himmel ab.
Dotyk prvotnej zimy|Touch of the First Winter|Berührung des ersten Winters
doba ľadová, ktorá zmrazí celé okolie|an ice age that freezes everything around you|eine Eiszeit, die die ganze Umgebung einfriert
Pred ohňom bola iba ona.|Before fire there was only winter.|Vor dem Feuer gab es nur sie.
Oko búrky|Eye of the Storm|Auge des Sturms
Uprostred je ticho. Všade inde nie.|It is quiet in the middle. Nowhere else.|In der Mitte ist es still. Sonst nirgends.
Semeno skazy|Seed of Ruin|Samen des Verderbens
roj desiatich duší|a swarm of ten souls|ein Schwarm aus zehn Seelen
Nesaď ho. Prosím.|Don't plant it. Please.|Pflanze ihn nicht. Bitte.
Prsteň padlých hviezd|Ring of Fallen Stars|Ring der gefallenen Sterne
Želanie sa splnilo. Nie tebe.|The wish came true. Not yours.|Der Wunsch ging in Erfüllung. Nicht deiner.
Zvrátený prstenec|Twisted Band|Verdrehter Ring
Má len vnútornú stranu.|It only has an inside.|Er hat nur eine Innenseite.
Krv prvých bohov|Blood of the First Gods|Blut der ersten Götter
Hnev Chaosu: +45 % poškodenie a +25 % rýchlosť na 7 s|Wrath of Chaos: +45% damage and +25% speed for 7 s|Zorn des Chaos: 7 s lang +45 % Schaden und +25 % Tempo
Ešte teplá.|Still warm.|Noch warm.
Zrkadlo prázdnoty|Mirror of the Void|Spiegel der Leere
tlaková vlna do všetkých strán|a shockwave in all directions|eine Druckwelle in alle Richtungen
Neodráža teba.|It does not reflect you.|Er spiegelt nicht dich.
Pandorina skrinka|Pandora's Box|Büchse der Pandora
náhodná katastrofa|a random catastrophe|eine zufällige Katastrophe
Nádej ostala dnu. Zvyšok vyšiel.|Hope stayed inside. The rest got out.|Die Hoffnung blieb drin. Der Rest kam heraus.
mrazivý výbuch|a freezing burst|eine Frostexplosion
reťazový blesk|chain lightning|ein Kettenblitz
tri zblúdilé duše|three wandering souls|drei verirrte Seelen
vyliečenie 6 % života|heal 6% life|heilt 6 % Leben
prebitie všetkých schopností|resets all cooldowns|lädt alle Fähigkeiten auf
bleskový výboj|a lightning discharge|eine Blitzentladung
jedový oblak|a poison cloud|eine Giftwolke
hŕstka zlata|a handful of gold|eine Handvoll Gold
Božská relikvia|Divine relic|Göttliches Relikt
Sobekove čeľuste|Jaws of Sobek|Kiefer des Sobek
10 % šanca pri zásahu na prílivovú vlnu|10% chance on hit for a tidal wave|10 % Chance bei Treffern auf eine Flutwelle
Anubisove váhy|Scales of Anubis|Waage des Anubis
25 % šanca, že zabitý nepriateľ morovo vybuchne|25% chance for a slain enemy to burst with plague|25 % Chance, dass ein getöteter Feind in einer Seuchenwolke explodiert
Pazúr Sachmet|Claw of Sekhmet|Klaue der Sachmet
20 % šanca pri kritickom zásahu na ohnivé pazúry|20% chance on critical hit for fiery claws|20 % Chance bei kritischen Treffern auf feurige Klauen
Koruna Ra|Crown of Ra|Krone des Ra
6 % šanca pri zásahu privolať slnečný meteor|6% chance on hit to call down a solar meteor|6 % Chance bei Treffern, einen Sonnenmeteor zu rufen
Sutechov zub|Fang of Set|Zahn des Seth
14 % šanca pri zásahu na blesk chaosu|14% chance on hit for chaos lightning|14 % Chance bei Treffern auf einen Chaosblitz
Srdce oceánu|Heart of the Ocean|Herz des Ozeans
20 % šanca pri zranení zaplaviť okolie|20% chance to flood the area when wounded|20 % Chance, bei Verletzung die Umgebung zu überfluten
Kľúč križovatiek|Key of the Crossroads|Schlüssel der Kreuzwege
15 % šanca pri zabití prebiť všetky schopnosti|15% chance on kill to reset all cooldowns|15 % Chance beim Töten, alle Fähigkeiten aufzuladen
Aegis Atény|Aegis of Athena|Ägis der Athene
18 % šanca pri zranení oslepiť okolie svetlom|18% chance to blind everyone nearby with light when wounded|18 % Chance, bei Verletzung die Umgebung mit Licht zu blenden
Úskok uvoľní zblúdilé duše|Dodging releases wandering souls|Ausweichen setzt verirrte Seelen frei
Diov blesk|Lightning of Zeus|Blitz des Zeus
20 % šanca pri zásahu na Diov blesk|20% chance on hit for the lightning of Zeus|20 % Chance bei Treffern auf den Blitz des Zeus
Rukavice výhne|Gloves of the Forge|Handschuhe der Esse
8 % šanca pri zásahu na lávový úder|8% chance on hit for a lava strike|8 % Chance bei Treffern auf einen Lavaschlag
Dianine sandále|Diana's Sandals|Dianas Sandalen
Úskok vystrelí osem mesačných šípov|Dodging fires eight moon arrows|Ausweichen verschießt acht Mondpfeile
Kľúč Iana|Key of Janus|Schlüssel des Janus
6 % šanca pri kritickom zásahu prebiť schopnosti|6% chance on critical hit to reset cooldowns|6 % Chance bei kritischen Treffern, Fähigkeiten aufzuladen
Hnev Marsa|Wrath of Mars|Zorn des Mars
15 % šanca pri zásahu na bojovú rázovú vlnu|15% chance on hit for a battle shockwave|15 % Chance bei Treffern auf eine Kampfdruckwelle
Saturnov prstenec|Ring of Saturn|Ring des Saturn
20 % šanca pri zabití zrútiť čas|20% chance on kill to collapse time|20 % Chance beim Töten, die Zeit kollabieren zu lassen
Kostlivý pešiak|Skeleton Footman|Skelettsoldat
Kostlivý lukostrelec|Skeleton Archer|Skelettschütze
Múmia|Mummy|Mumie
Skarabeus|Scarab|Skarabäus
Obrí škorpión|Giant Scorpion|Riesenskorpion
Šakalí bojovník|Jackal Warrior|Schakalkrieger
Kňaz chaosu|Priest of Chaos|Chaospriester
Socha ušebti|Ushabti Statue|Uschebti-Statue
Kráľovská kobra|King Cobra|Königskobra
Hyena púšte|Desert Hyena|Wüstenhyäne
Satyr|Satyr|Satyr
Satyrí lovec|Satyr Hunter|Satyrjäger
Harpya|Harpy|Harpyie
Kyklop|Cyclops|Kyklop
Minotaur|Minotaur|Minotaurus
Gorgona|Gorgon|Gorgone
Kamenný hoplita|Stone Hoplite|Steinhoplit
Tieň z Hádu|Shade of Hades|Schatten des Hades
Pekelný pes|Hellhound|Höllenhund
Lampáda|Lampad|Lampade
Tritón|Triton|Triton
Kráľovský krab|King Crab|Königskrabbe
Prízračný legionár|Spectral Legionary|Geisterlegionär
Vrhač pila|Pilum Thrower|Pilumwerfer
Krvavý gladiátor|Bloody Gladiator|Blutiger Gladiator
Vlk z Nemi|Wolf of Nemi|Wolf von Nemi
Lemúr|Lemure|Lemur
Lávový golem|Lava Golem|Lavagolem
Živý uhlík|Living Ember|Lebende Glut
Temný augur|Dark Augur|Dunkler Augur
Padlá vestálka|Fallen Vestal|Gefallene Vestalin
Strix|Strix|Strix
Centurion|Centurion|Zenturio
Zlatý automat|Golden Automaton|Goldener Automat
Požierač hodín|Devourer of Hours|Stundenfresser
Strieborný vlk|Silver Wolf|Silberwolf
Kostlivý sluha|Skeleton Servant|Skelettdiener
Urna|Urn|Urne
Rýchly|Swift|Schnell
Upírsky|Vampiric|Vampirisch
Ohnivý|Burning|Brennend
Mrazivý|Freezing|Eisig
Búrkový|Stormy|Stürmisch
Nezlomný|Unbreakable|Unbeugsam
Morový|Plagued|Verseucht
Drvivý|Crushing|Zermalmend
Prízračný|Spectral|Geisterhaft
Nebtáwi|Nebtawi|Nebtaui
Hotep|Hotep|Hotep
Senusret|Senusret|Sesostris
Apofisov syn|Son of Apophis|Sohn des Apophis
Mereret|Mereret|Mereret
Chnum-Ka|Khnum-Ka|Chnum-Ka
Ankhaf|Ankhhaf|Anchhaf
Setnacht|Setnakht|Sethnacht
Lykáón|Lycaon|Lykaon
Alkyoneus|Alcyoneus|Alkyoneus
Eurymedón|Eurymedon|Eurymedon
Stenó|Stheno|Stheno
Polybótés|Polybotes|Polybotes
Damastés|Damastes|Damastes
Échidnis|Echidnis|Echidnis
Agrios|Agrius|Agrios
Brutus Sivý|Brutus the Grey|Brutus der Graue
Crixus|Crixus|Crixus
Tarquinius|Tarquinius|Tarquinius
Varus Stratený|Varus the Lost|Varus der Verlorene
Agrippina|Agrippina|Agrippina
Catilina|Catiline|Catilina
Numitor|Numitor|Numitor
Sulla Krvavý|Sulla the Bloody|Sulla der Blutige
Sobek|Sobek|Sobek
Pán Nílu|Lord of the Nile|Herr des Nils
Rieka patrí mne. A všetko, čo do nej spadne, tiež.|The river is mine. So is everything that falls into it.|Der Fluss gehört mir. Und alles, was hineinfällt, auch.
Voda... je zase... čistá...|The water... is clean... again...|Das Wasser... ist wieder... rein...
Krokodília koža|Crocodile Hide|Krokodilhaut
Hlad rieky|Hunger of the River|Hunger des Flusses
Prúd Nílu|Current of the Nile|Strömung des Nils
Smrtiaci valec|Death Roll|Todesrolle
Anubis|Anubis|Anubis
Strážca váh|Guardian of the Scales|Hüter der Waage
Tvoje srdce položím na váhu. Pierko je už pripravené.|I will lay your heart on the scales. The feather is ready.|Ich lege dein Herz auf die Waage. Die Feder liegt schon bereit.
Ľahké... ako... pierko...|Light... as... a feather...|Leicht... wie... eine Feder...
Pierko pravdy|Feather of Truth|Feder der Wahrheit
Pakt mŕtvych|Pact of the Dead|Pakt der Toten
Súdna moc|Power of Judgement|Macht des Gerichts
Sachmet|Sekhmet|Sachmet
Krvavá levica|The Blood Lioness|Die Blutlöwin
Krv! Púšť ju pije a ja tiež!|Blood! The desert drinks it, and so do I!|Blut! Die Wüste trinkt es, und ich trinke es auch!
Konečne... smäd... ustal...|At last... the thirst... is gone...|Endlich... der Durst... vergeht...
Levie srdce|Lion's Heart|Löwenherz
Krvilačnosť|Bloodlust|Blutdurst
Dych púšte|Breath of the Desert|Atem der Wüste
Ra|Ra|Ra
Slnko v zenite|Sun at its Zenith|Sonne im Zenit
Pozri sa na mňa. Bude to posledné, čo uvidíš.|Look at me. It will be the last thing you see.|Sieh mich an. Es wird das Letzte sein, was du siehst.
Západ... prišiel... príliš skoro...|Sunset... came... too soon...|Der Sonnenuntergang... kam... zu früh...
Slnečný kotúč|Solar Disc|Sonnenscheibe
Zlatý úsvit|Golden Dawn|Goldene Morgenröte
Zenit|Zenith|Zenit
Zatmenie|Eclipse|Finsternis
Zhor so mnou!|Burn with me!|Verbrenne mit mir!
Sutech|Set|Seth
Kráľ chaosu|King of Chaos|König des Chaos
Zabil som vlastného brata. Prečo by som mal šetriť teba?|I killed my own brother. Why should I spare you?|Ich habe meinen eigenen Bruder getötet. Warum sollte ich dich verschonen?
Hlupák... Saturn už je hore... Už zjedol... Olymp...|Fool... Saturn is already up there... He has eaten... Olympus...|Narr... Saturn ist längst oben... Er hat... den Olymp... gefressen...
Pán búrok|Lord of Storms|Herr der Stürme
Bratovražda|Fratricide|Brudermord
Srdce chaosu|Heart of Chaos|Herz des Chaos
Osirisova rakva|Coffin of Osiris|Sarg des Osiris
Rozbijem aj oblohu!|I will shatter the sky as well!|Ich zerschlage auch den Himmel!
Poseidón|Poseidon|Poseidon
Otriasač zeme|Earthshaker|Erderschütterer
Každá loď raz klesne. Aj ty.|Every ship sinks one day. So will you.|Jedes Schiff sinkt einmal. Auch du.
Hladina... je... pokojná...|The surface... is... calm...|Die Oberfläche... ist... ruhig...
Trojzubec|Trident|Dreizack
Hlboká krv|Deep Blood|Tiefes Blut
Príliv|High Tide|Flut
Potopa|The Deluge|Sintflut
Potopa! Do stredu!|The Deluge! Get to the centre!|Die Sintflut! In die Mitte!
Hekaté|Hecate|Hekate
Trojtvará|The Threefold|Die Dreigestaltige
Tri cesty máš pred sebou. Na konci každej stojím ja.|Three roads lie before you. I stand at the end of each.|Drei Wege liegen vor dir. Am Ende eines jeden stehe ich.
Križovatka... je... prázdna...|The crossroads... are... empty...|Der Kreuzweg... ist... leer...
Tretia cesta|The Third Road|Der dritte Weg
Mesačná mágia|Moon Magic|Mondmagie
Sprievodkyňa|The Guide|Die Wegführerin
Tri cesty|Three Roads|Drei Wege
Dokonalá stratégia|The Perfect Strategy|Die vollkommene Strategie
Videla som tento boj tisíckrát. Vždy končí rovnako.|I have seen this battle a thousand times. It always ends the same way.|Ich habe diesen Kampf tausendmal gesehen. Er endet immer gleich.
Tento koniec... som... nevidela...|This ending... I never... saw...|Dieses Ende... habe ich... nicht gesehen...
Stratég|Strategist|Strategin
Sova múdrosti|Owl of Wisdom|Eule der Weisheit
Falanga|Phalanx|Phalanx
Hádes|Hades|Hades
Kráľ podsvetia|King of the Underworld|König der Unterwelt
Vitaj doma. Všetci sem raz prídu, ty si len netrpezlivý.|Welcome home. Everyone comes here one day, you are merely impatient.|Willkommen zu Hause. Alle kommen einmal her, du bist nur ungeduldig.
Brána... ostáva... otvorená...|The gate... stays... open...|Das Tor... bleibt... offen...
Neviditeľná prilba|Invisible Helm|Unsichtbarer Helm
Bohatstvo hlbín|Riches of the Deep|Reichtum der Tiefe
Pán duší|Lord of Souls|Herr der Seelen
Ruky zo Styxu|Hands from the Styx|Hände aus dem Styx
Tri hlavy Kerbera|Three Heads of Cerberus|Drei Köpfe des Kerberos
Zeus|Zeus|Zeus
Vládca hromu|Ruler of Thunder|Herrscher des Donners
Smrteľník na Olympe! Titani padli za menej!|A mortal on Olympus! Titans fell for less!|Ein Sterblicher auf dem Olymp! Titanen fielen für weniger!
Otče... čo si to... so mnou... urobil...|Father... what have you... done... to me...|Vater... was hast du... mir... angetan...
Hromovládca|Thunderer|Donnerer
Kráľovská krv|Royal Blood|Königliches Blut
Blesková ruka|Hand of Lightning|Hand des Blitzes
Hnev Olympu|Wrath of Olympus|Zorn des Olymps
Vulcanus|Vulcan|Vulcanus
Kováč skazy|Smith of Ruin|Schmied des Verderbens
Mesto som pochoval jedným kýchnutím. Teba stihnem medzi dvoma údermi.|I buried a city with one sneeze. You I will manage between two strikes.|Ich habe eine Stadt mit einem Niesen begraben. Dich schaffe ich zwischen zwei Schlägen.
Výheň... hasne...|The forge... goes cold...|Die Esse... erlischt...
Kladivo výhne|Hammer of the Forge|Hammer der Esse
Kovaná koža|Forged Skin|Geschmiedete Haut
Majstrovstvo|Mastery|Meisterschaft
Erupcia Vezuvu|Eruption of Vesuvius|Ausbruch des Vesuvs
Diana|Diana|Diana
Lovkyňa mesiaca|Huntress of the Moon|Jägerin des Mondes
Utekaj. Dám ti náskok. Lov má byť pekný.|Run. I'll give you a head start. A hunt should be beautiful.|Lauf. Ich gebe dir Vorsprung. Eine Jagd soll schön sein.
Dobrá... trefa...|A fine... shot...|Ein guter... Schuss...
Strieborný luk|Silver Bow|Silberner Bogen
Krok jelenice|Step of the Doe|Schritt der Hirschkuh
Mesačný svit|Moonlight|Mondlicht
Polmesiac|Crescent Moon|Halbmond
Mesiac je v splne.|The moon is full.|Der Mond ist voll.
Ianus|Janus|Janus
Dvojtvárny strážca brán|Two-Faced Keeper of Gates|Zweigesichtiger Hüter der Tore
Každú bránu, ktorou si prešiel, som ti otvoril ja. Aj tú jeho. Odpusť mi to, alebo zomri.|I opened every gate you walked through. Even his. Forgive me for it, or die.|Jedes Tor, durch das du gingst, habe ich dir geöffnet. Auch seines. Vergib mir, oder stirb.
Posledná brána... je otvorená. Choď... a zavri ju za sebou.|The last gate... is open. Go... and close it behind you.|Das letzte Tor... ist offen. Geh... und schließ es hinter dir.
Kľúč brán|Key of the Gates|Schlüssel der Tore
Nový začiatok|New Beginning|Neuer Anfang
Mars|Mars|Mars
Boh légií|God of Legions|Gott der Legionen
Dav chce krv! Ukáž mu, akú máš farbu!|The crowd wants blood! Show them the colour of yours!|Die Menge will Blut! Zeig ihr, welche Farbe deines hat!
Čestný... boj... Konečne...|An honest... fight... At last...|Ein ehrlicher... Kampf... Endlich...
Bojová horúčka|Battle Fever|Kampfesfieber
Saturn|Saturn|Saturn
Požierač času|Devourer of Time|Verschlinger der Zeit
Zjedol som vlastné deti. Zjem aj hodinu, v ktorej si sa narodil.|I ate my own children. I will eat the hour you were born in too.|Ich habe meine eigenen Kinder gefressen. Auch die Stunde deiner Geburt werde ich fressen.
Čas... ide... ďalej... bezo mňa...|Time... goes... on... without me...|Die Zeit... geht... weiter... ohne mich...
Zlatý vek|Golden Age|Goldenes Zeitalter
Mimo času|Outside Time|Außerhalb der Zeit
Úroda|Harvest|Ernte
Hostina Saturna|Saturn's Feast|Das Festmahl des Saturn
Kosa vekov|Scythe of Ages|Sense der Zeitalter
Saturnove prstence|Rings of Saturn|Die Ringe des Saturn
Zjem tvoje dnes.|I will eat your today.|Ich fresse dein Heute.
Brehy Nílu|Banks of the Nile|Ufer des Nils
Níl stúpa a neklesá. Kto sa napije, zabudne, ktorý je rok. Sobek už nepozná vlastných kňazov.|The Nile rises and never falls. Whoever drinks forgets what year it is. Sobek no longer knows his own priests.|Der Nil steigt und sinkt nicht mehr. Wer trinkt, vergisst, welches Jahr es ist. Sobek erkennt seine eigenen Priester nicht mehr.
Rozbi tri Pečate času a poraz Sobeka.|Break the three Seals of Time and defeat Sobek.|Zerbrich die drei Siegel der Zeit und besiege Sobek.
Údolie kráľov|Valley of the Kings|Tal der Könige
Hroby sa otvorili zvnútra. Mŕtvi hovoria, že ich dávno súdili, no Anubis chce súdiť znova. A znova.|The tombs opened from within. The dead say they were judged long ago, but Anubis wants to judge them again. And again.|Die Gräber öffneten sich von innen. Die Toten sagen, sie seien längst gerichtet, doch Anubis will wieder richten. Und wieder.
Rozbi tri Pečate času a poraz Anubisa.|Break the three Seals of Time and defeat Anubis.|Zerbrich die drei Siegel der Zeit und besiege Anubis.
Chrám krvavej levice|Temple of the Blood Lioness|Tempel der Blutlöwin
Kedysi ju opili pivom zafarbeným načerveno, aby prestala vraždiť. Pivo došlo.|They once got her drunk on beer dyed red so that she would stop killing. The beer has run out.|Einst machte man sie mit rot gefärbtem Bier betrunken, damit sie aufhörte zu morden. Das Bier ist alle.
Rozbi tri Pečate času a poraz Sachmet.|Break the three Seals of Time and defeat Sekhmet.|Zerbrich die drei Siegel der Zeit und besiege Sachmet.
Slnečná pyramída|Pyramid of the Sun|Sonnenpyramide
Slnko nad pyramídou nezapadlo už deväťdesiat dní. Ra ho nepustí, lebo sa bojí, že ráno nepríde.|The sun above the pyramid has not set for ninety days. Ra will not let it go, for he fears the morning will not come.|Die Sonne über der Pyramide ist seit neunzig Tagen nicht untergegangen. Ra lässt sie nicht los, weil er fürchtet, dass kein Morgen kommt.
Rozbi tri Pečate času a poraz Ra.|Break the three Seals of Time and defeat Ra.|Zerbrich die drei Siegel der Zeit und besiege Ra.
Červená púšť Duatu|Red Desert of the Duat|Rote Wüste der Duat
Za hranicou hrobov leží púšť, v ktorej ešte nikto nezomrel dvakrát. Sutech tu čaká a smeje sa.|Beyond the tombs lies a desert where no one has yet died twice. Set waits here and laughs.|Jenseits der Gräber liegt eine Wüste, in der noch niemand zweimal gestorben ist. Hier wartet Seth und lacht.
Rozbi tri Pečate času a poraz Sutecha.|Break the three Seals of Time and defeat Set.|Zerbrich die drei Siegel der Zeit und besiege Seth.
Utopený prístav|The Drowned Harbour|Der versunkene Hafen
More vstúpilo do mesta po špičkách. Rybári vravia, že Poseidón hľadá niečo, čo mu Saturn vzal v detstve.|The sea came into the city on tiptoe. Fishermen say Poseidon is looking for something Saturn took from him in childhood.|Das Meer kam auf Zehenspitzen in die Stadt. Die Fischer sagen, Poseidon suche etwas, das Saturn ihm in der Kindheit nahm.
Rozbi tri Pečate času a poraz Poseidóna.|Break the three Seals of Time and defeat Poseidon.|Zerbrich die drei Siegel der Zeit und besiege Poseidon.
Les križovatiek|Forest of Crossroads|Wald der Kreuzwege
V lese sú tri cesty a všetky vedú na to isté miesto. Kto zapáli lampáš, ten sa nevráti.|There are three roads in the forest and all lead to the same place. Whoever lights a lantern does not return.|Im Wald gibt es drei Wege, und alle führen an denselben Ort. Wer eine Laterne anzündet, kehrt nicht zurück.
Rozbi tri Pečate času a poraz Hekaté.|Break the three Seals of Time and defeat Hecate.|Zerbrich die drei Siegel der Zeit und besiege Hekate.
Padlá Akropola|The Fallen Acropolis|Die gefallene Akropolis
Sochy zišli z podstavcov a stoja v bojovom šiku. Aténa plánuje vojnu, ktorá sa ešte nezačala.|The statues stepped off their pedestals and stand in battle order. Athena is planning a war that has not begun.|Die Statuen sind von ihren Sockeln gestiegen und stehen in Schlachtordnung. Athene plant einen Krieg, der noch nicht begonnen hat.
Rozbi tri Pečate času a poraz Aténu.|Break the three Seals of Time and defeat Athena.|Zerbrich die drei Siegel der Zeit und besiege Athene.
Brány Hádu|Gates of Hades|Tore des Hades
Charón odložil veslo. Duše prekračujú Styx pešo a voda im siaha po členky.|Charon has laid down his oar. Souls cross the Styx on foot and the water reaches their ankles.|Charon hat das Ruder niedergelegt. Die Seelen überqueren den Styx zu Fuß, und das Wasser reicht ihnen bis zu den Knöcheln.
Rozbi tri Pečate času a poraz Háda.|Break the three Seals of Time and defeat Hades.|Zerbrich die drei Siegel der Zeit und besiege Hades.
Vrchol Olympu|Summit of Olympus|Gipfel des Olymps
Trón je prevrátený. Zeus sedí na zemi a počíta hromy. Medzi bleskom a hromom už nie je žiadny čas.|The throne lies overturned. Zeus sits on the ground counting thunderclaps. Between lightning and thunder there is no time left.|Der Thron ist umgestürzt. Zeus sitzt am Boden und zählt die Donnerschläge. Zwischen Blitz und Donner ist keine Zeit mehr.
Rozbi tri Pečate času a poraz Dia.|Break the three Seals of Time and defeat Zeus.|Zerbrich die drei Siegel der Zeit und besiege Zeus.
Pompeje v popole|Pompeii in Ash|Pompeji in Asche
Hodiny v Pompejach ukazujú stále poludnie. Popol padá, ale nikdy nedopadne.|The clocks of Pompeii always show noon. The ash falls but never lands.|Die Uhren in Pompeji zeigen immer Mittag. Die Asche fällt, doch sie landet nie.
Rozbi tri Pečate času a poraz Vulcana.|Break the three Seals of Time and defeat Vulcan.|Zerbrich die drei Siegel der Zeit und besiege Vulcanus.
Háj Diany|Grove of Diana|Hain der Diana
Mesiac sa v jazere Nemi odráža dvakrát. Druhý odraz strieľa šípy.|The moon is reflected twice in Lake Nemi. The second reflection shoots arrows.|Der Mond spiegelt sich im Nemisee zweimal. Das zweite Spiegelbild schießt Pfeile.
Rozbi tri Pečate času a poraz Dianu.|Break the three Seals of Time and defeat Diana.|Zerbrich die drei Siegel der Zeit und besiege Diana.
Fórum tisícich brán|Forum of a Thousand Gates|Forum der tausend Tore
Ianus drží kľúče od každej brány, ktorou si prešiel. Vrátane tej, za ktorou bol väznený Saturn.|Janus holds the keys to every gate you have walked through. Including the one that imprisoned Saturn.|Janus hält die Schlüssel zu jedem Tor, durch das du gegangen bist. Auch zu jenem, hinter dem Saturn gefangen war.
Rozbi tri Pečate času a postav sa Ianovi.|Break the three Seals of Time and face Janus.|Zerbrich die drei Siegel der Zeit und stelle dich Janus.
Krvavé Koloseum|The Blood Colosseum|Das blutige Kolosseum
Dav na tribúnach je mŕtvy už storočia. Aj tak kričí. Palec ukazuje nadol od rána.|The crowd in the stands has been dead for centuries. It still screams. The thumb has pointed down since morning.|Die Menge auf den Rängen ist seit Jahrhunderten tot. Sie schreit trotzdem. Der Daumen zeigt seit dem Morgen nach unten.
Rozbi tri Pečate času a poraz Marsa.|Break the three Seals of Time and defeat Mars.|Zerbrich die drei Siegel der Zeit und besiege Mars.
Trón času|Throne of Time|Thron der Zeit
Pod Kapitolom je miestnosť, v ktorej sa ešte nič nestalo. V nej sedí Saturn a je.|Beneath the Capitol is a room in which nothing has happened yet. Saturn sits in it and eats.|Unter dem Kapitol liegt ein Raum, in dem noch nichts geschehen ist. Darin sitzt Saturn und frisst.
Rozbi tri Pečate času a ukonči hostinu Saturna.|Break the three Seals of Time and end Saturn's feast.|Zerbrich die drei Siegel der Zeit und beende das Festmahl des Saturn.
Dejstvo I — Egypt|Act I — Egypt|Akt I — Ägypten
Oáza Heliopolis|Heliopolis Oasis|Oase Heliopolis
Bohovia nezomierajú. Dá sa im však ukradnúť čas.|Gods do not die. But their time can be stolen.|Götter sterben nicht. Doch man kann ihnen die Zeit stehlen.
Pod Rímom sa prebudil Saturn, ktorý kedysi zožral vlastné deti. Tentoraz je hladnejší: požiera celé panteóny. Z jeho úst sa sype Prach času a každý boh, ktorý ho vdýchne, zabudne, kým bol.|Beneath Rome, Saturn has awakened, he who once devoured his own children. This time he is hungrier: he swallows whole pantheons. The Dust of Time spills from his mouth, and every god who breathes it in forgets who they were.|Unter Rom ist Saturn erwacht, der einst seine eigenen Kinder verschlang. Diesmal ist er hungriger: Er frisst ganze Pantheons. Aus seinem Mund rieselt der Staub der Zeit, und jeder Gott, der ihn einatmet, vergisst, wer er war.
V tebe ostala Iskra, posledná hodina, ktorú nestihol zjesť. Začni pri Níle.|A Spark remains in you, the last hour he did not manage to eat. Begin at the Nile.|In dir blieb ein Funke, die letzte Stunde, die er nicht mehr fressen konnte. Beginne am Nil.
Nefret, kňažka|Nefret, priestess|Nefret, Priesterin
Baki, obchodník|Baki, merchant|Baki, Händler
Ptahotep, kováč|Ptahhotep, smith|Ptahhotep, Schmied
Dejstvo II — Grécko|Act II — Greece|Akt II — Griechenland
Tábor v Delfách|Camp at Delphi|Lager in Delphi
Sutechova smrť otvorila bránu cez more.|Set's death opened a gate across the sea.|Seths Tod öffnete ein Tor über das Meer.
Olymp mlčí. Zeus je Saturnov syn a hanbí sa to priznať: jeho otec sa vrátil a ani jeden z Olympanov to nepovedal nahlas.|Olympus is silent. Zeus is Saturn's son and ashamed to admit it: his father is back, and not one of the Olympians has said so aloud.|Der Olymp schweigt. Zeus ist Saturns Sohn und schämt sich, es zuzugeben: Sein Vater ist zurück, und keiner der Olympier hat es laut gesagt.
Pýthia v Delfách ťa vraj čaká. Už tridsať rokov.|They say the Pythia is waiting for you in Delphi. She has been for thirty years.|Die Pythia in Delphi soll auf dich warten. Seit dreißig Jahren schon.
Pýthia, veštkyňa|Pythia, oracle|Pythia, Seherin
Eumaios, obchodník|Eumaeus, merchant|Eumaios, Händler
Daidalos, majster|Daedalus, craftsman|Daidalos, Meister
Dejstvo III — Rím|Act III — Rome|Akt III — Rom
Ostrov na Tibere|Tiber Island|Tiberinsel
Zeus padol a s ním posledný zámok.|Zeus has fallen, and the last lock with him.|Zeus ist gefallen und mit ihm das letzte Schloss.
Rím ešte stojí, lebo Saturn si ho necháva na koniec. Večné mesto chutí najlepšie.|Rome still stands, because Saturn is saving it for last. The eternal city tastes best.|Rom steht noch, weil Saturn es sich bis zum Schluss aufhebt. Die Ewige Stadt schmeckt am besten.
Niekto však Saturnovi otvoril dvere. Niekto, kto má kľúče od všetkých brán.|But someone opened the door for Saturn. Someone who holds the keys to every gate.|Doch jemand hat Saturn die Tür geöffnet. Jemand, der die Schlüssel zu allen Toren besitzt.
Sibyla, prorokyňa|Sibyl, prophetess|Sibylle, Prophetin
Crassus, obchodník|Crassus, merchant|Crassus, Händler
Livia, zbrojárka|Livia, armourer|Livia, Waffenschmiedin
Prešiel si púšťou bez vody a tvoj tieň sa neskracuje. Takže je to pravda: máš v sebe Iskru. Sobek zaplavil dolné brehy. V jeho svätyni sú tri Pečate času. Rozbi ich, inak ho nezraníš.|You crossed the desert without water and your shadow does not shorten. So it is true: the Spark is in you. Sobek has flooded the lower banks. There are three Seals of Time in his sanctuary. Break them, or you cannot wound him.|Du hast die Wüste ohne Wasser durchquert, und dein Schatten wird nicht kürzer. Also ist es wahr: Du trägst den Funken in dir. Sobek hat die unteren Ufer überflutet. In seinem Heiligtum gibt es drei Siegel der Zeit. Zerbrich sie, sonst kannst du ihn nicht verwunden.
Voda klesá, videla som to z terasy. Teraz sa však hýbu hroby. Anubis váži srdcia živých. Choď, kým sa nedostane k môjmu.|The water is falling, I saw it from the terrace. But now the tombs are moving. Anubis is weighing the hearts of the living. Go, before he gets to mine.|Das Wasser sinkt, ich sah es von der Terrasse. Doch nun bewegen sich die Gräber. Anubis wiegt die Herzen der Lebenden. Geh, bevor er zu meinem kommt.
Anubis bol najláskavejší z nich. Pamätaj si ho takého. Sachmet láskavá nebola nikdy, ani pred Prachom. Neukazuj jej chrbát.|Anubis was the kindest of them. Remember him that way. Sekhmet was never kind, not even before the Dust. Don't turn your back on her.|Anubis war der gütigste von ihnen. Behalte ihn so in Erinnerung. Sachmet war niemals gütig, auch vor dem Staub nicht. Kehr ihr nicht den Rücken zu.
Deväťdesiat dní bez noci. Deti už nevedia, čo sú hviezdy. Ra nie je zlý, len vystrašený. Boh, ktorý sa bojí, je však horší než ten, ktorý zúri.|Ninety days without night. The children no longer know what stars are. Ra is not evil, only afraid. But a god who is afraid is worse than one who rages.|Neunzig Tage ohne Nacht. Die Kinder wissen nicht mehr, was Sterne sind. Ra ist nicht böse, nur verängstigt. Doch ein Gott, der sich fürchtet, ist schlimmer als einer, der wütet.
Ostal Sutech. Prach mu netreba, zradil by nás aj bez neho. Ale práve on vie, kto Saturna pustil. Vypáč to z neho.|Set remains. He needs no Dust, he would betray us without it. But he is the one who knows who set Saturn free. Make him tell you.|Bleibt noch Seth. Er braucht keinen Staub, er würde uns auch so verraten. Aber gerade er weiß, wer Saturn freigelassen hat. Hol es aus ihm heraus.
Meškáš tridsať rokov. Nevadí, víno je aspoň lepšie. More zobralo prístav a Poseidón v ňom chodí po uliciach. Hľadá svoje detstvo.|You are thirty years late. Never mind, at least the wine has improved. The sea has taken the harbour and Poseidon walks its streets. He is looking for his childhood.|Du kommst dreißig Jahre zu spät. Macht nichts, der Wein ist wenigstens besser geworden. Das Meer hat den Hafen genommen, und Poseidon geht durch seine Straßen. Er sucht seine Kindheit.
Počula som, že more dýcha. Dobre. V lese za Delfami stojí Hekaté na každej križovatke naraz. Neodpovedaj, keď ťa osloví menom.|I heard the sea is breathing. Good. In the forest beyond Delphi, Hecate stands at every crossroads at once. Don't answer when she calls you by name.|Ich hörte, das Meer atmet. Gut. Im Wald hinter Delphi steht Hekate an jedem Kreuzweg zugleich. Antworte nicht, wenn sie dich beim Namen ruft.
Hekaté mi kedysi držala lampáš. Hore na Akropole je to horšie: Aténa vypočítala, že ľudstvo prehrá, a tak ho chce poraziť prvá.|Hecate once held a lantern for me. Up on the Acropolis it is worse: Athena has calculated that humankind will lose, so she wants to defeat it first.|Hekate hielt mir einst die Laterne. Oben auf der Akropolis ist es schlimmer: Athene hat berechnet, dass die Menschheit verlieren wird, und will sie deshalb als Erste besiegen.
Pre Aténu budem plakať neskôr. Hádova brána je otvorená dokorán a mŕtvi si pýtajú cestu domov. Zíď dolu. Neobzeraj sa.|I will weep for Athena later. The gate of Hades stands wide open and the dead are asking the way home. Go down. Don't look back.|Um Athene weine ich später. Das Tor des Hades steht weit offen, und die Toten fragen nach dem Heimweg. Steig hinab. Sieh dich nicht um.
Bol si v Háde a vrátil si sa. To zvládli štyria a jeden z nich sa obzrel. Zostáva Zeus. Je to syn, ktorý raz už otca porazil. Preto ho Saturn zlomil prvého.|You went to Hades and came back. Four have managed that, and one of them looked back. Zeus remains. He is the son who once defeated his father. That is why Saturn broke him first.|Du warst im Hades und bist zurückgekehrt. Das schafften vier, und einer davon sah sich um. Bleibt Zeus. Er ist der Sohn, der den Vater schon einmal besiegte. Darum hat Saturn ihn als Ersten gebrochen.
Čítala som o tebe v knihe, ktorú som spálila. Vulcanus kuje pre Saturna zuby. Áno, zuby. Pompeje za to zaplatili. Zastav výheň.|I read about you in a book I burned. Vulcan is forging teeth for Saturn. Yes, teeth. Pompeii paid for it. Stop the forge.|Ich las über dich in einem Buch, das ich verbrannt habe. Vulcanus schmiedet Zähne für Saturn. Ja, Zähne. Pompeji hat dafür bezahlt. Halte die Esse an.
Kladivo stíchlo. Diana loví v háji pri Nemi všetko, čo má tep. Ty ho máš hlasný.|The hammer has fallen silent. In the grove at Nemi, Diana hunts everything with a pulse. Yours is loud.|Der Hammer schweigt. Diana jagt im Hain bei Nemi alles, was einen Puls hat. Deiner ist laut.
Teraz pravda, ktorej sa nikto nepotešil. Saturna väznila brána a každú bránu stráži Ianus. Otvoril ju sám. Choď na Fórum a opýtaj sa ho prečo.|Now a truth that pleased no one. A gate imprisoned Saturn, and every gate is kept by Janus. He opened it himself. Go to the Forum and ask him why.|Jetzt eine Wahrheit, über die sich niemand freute. Ein Tor hielt Saturn gefangen, und jedes Tor bewacht Janus. Er hat es selbst geöffnet. Geh zum Forum und frag ihn, warum.
Ianus videl budúcnosť, kde Saturn umrie, len ak ho niekto pustí von. Takže ťa vlastne poslal on. Medzi tebou a trónom už stojí iba Mars. Dav ho miluje.|Janus saw a future in which Saturn dies only if someone lets him out. So it was he who sent you. Only Mars now stands between you and the throne. The crowd loves him.|Janus sah eine Zukunft, in der Saturn nur stirbt, wenn ihn jemand freilässt. Also hat eigentlich er dich geschickt. Zwischen dir und dem Thron steht nur noch Mars. Die Menge liebt ihn.
Mars padol v stoji, ako chcel. Teraz už len on. Saturn ti ponúkne čas: roky, ľudí, ktorých si stratil. Neber si ani minútu.|Mars died on his feet, as he wished. Now only one is left. Saturn will offer you time: years, the people you have lost. Do not take even a minute.|Mars fiel im Stehen, wie er es wollte. Jetzt nur noch er. Saturn wird dir Zeit anbieten: Jahre, Menschen, die du verloren hast. Nimm nicht einmal eine Minute.
Počuješ? Zvony v meste bijú rôzne hodiny. Nikto ich nezladil. Znamená to, že čas zasa patrí všetkým.|Do you hear it? The bells in the city strike different hours. No one has set them. It means that time belongs to everyone again.|Hörst du? Die Glocken der Stadt schlagen verschiedene Stunden. Niemand hat sie gestellt. Das heißt, die Zeit gehört wieder allen.
Saturn sa rozsypal na piesok a každé zrnko bolo niečí deň.|Saturn crumbled into sand, and every grain was someone's day.|Saturn zerfiel zu Sand, und jedes Korn war jemandes Tag.
V Heliopolise po deväťdesiatich dňoch zapadlo slnko. V Delfách sa Pýthia prvýkrát netušila, čo bude zajtra, a smiala sa. V Ríme nikto nič nezbadal, ako to v Ríme býva.|In Heliopolis the sun set after ninety days. In Delphi the Pythia, for the first time, had no idea what tomorrow would bring, and she laughed. In Rome no one noticed anything, as is usual in Rome.|In Heliopolis ging nach neunzig Tagen die Sonne unter. In Delphi ahnte die Pythia zum ersten Mal nicht, was morgen sein würde, und lachte. In Rom bemerkte niemand etwas, wie es in Rom so ist.
Iskra v tebe dohorela. Ostal po nej obyčajný tep. Bije presne raz za sekundu.|The Spark in you burned out. It left behind an ordinary heartbeat. It beats exactly once a second.|Der Funke in dir ist verglüht. Geblieben ist ein gewöhnlicher Herzschlag. Er schlägt genau einmal pro Sekunde.
Ďakujeme za hranie.|Thank you for playing.|Danke fürs Spielen.
Úskok (medzerník) ťa na okamih urobí nezraniteľným. Preskoč ním rázové vlny.|Dodging (space bar) makes you invulnerable for a moment. Use it to leap over shockwaves.|Ausweichen (Leertaste) macht dich kurz unverwundbar. Überspringe damit Druckwellen.
Oranžové plochy na zemi ukazujú, kam dopadne úder.|Orange areas on the ground show where a blow will land.|Orangefarbene Flächen am Boden zeigen, wo ein Schlag landet.
Schopnosti na úrovni 5, 10 a 15 získajú vylepšenie. Na úrovni 20 sa premenia na vrcholnú formu.|Skills gain an upgrade at levels 5, 10 and 15. At level 20 they turn into their ultimate form.|Fähigkeiten werden auf Stufe 5, 10 und 15 verbessert. Auf Stufe 20 erreichen sie ihre höchste Form.
Kováč vie predmet vylepšiť aj prekovať jeho vlastnosti.|The smith can upgrade an item and reforge its properties.|Der Schmied kann Gegenstände verbessern und ihre Eigenschaften umschmieden.
Klávesa T otvorí portál do mesta. Po návrate pokračuješ, kde si skončil.|T opens a portal to town. When you return, you continue where you left off.|Mit T öffnest du ein Portal in die Stadt. Danach machst du dort weiter, wo du aufgehört hast.
V každej zóne je ukrytá Relikvia, ktorá dáva pasívny bod.|Every zone hides a Relic that grants a passive point.|In jeder Zone ist ein Relikt versteckt, das einen passiven Punkt gibt.
Fľaštičky sa dopĺňajú zabíjaním.|Flasks refill as you kill.|Flaschen füllen sich durch das Töten.
Po každom bohovi si vyberieš jeden dar. Voľba je trvalá.|After each god you choose one gift. The choice is permanent.|Nach jedem Gott wählst du eine Gabe. Die Wahl ist endgültig.
Elitní nepriatelia majú farebnú auru a lepšiu korisť.|Elite enemies have a coloured aura and better loot.|Elitegegner haben eine farbige Aura und bessere Beute.
Klávesou X zdvihneš všetku korisť okolo seba.|Press X to pick up all the loot around you.|Mit X hebst du alle Beute in deiner Nähe auf.
Ružová žiara znamená predmet triedy Chaos. Sú rovnako silné ako božské, len oveľa divokejšie.|A pink glow marks a Chaos item. They are as strong as divine ones, only far wilder.|Rosa Leuchten bedeutet einen Chaos-Gegenstand. Sie sind so stark wie göttliche, nur viel wilder.
, strážca pečate|, Keeper of the Seal|, Hüter des Siegels
Pečať chráni jej strážca|Its keeper guards the seal|Das Siegel wird von seinem Hüter beschützt
Koniec času|End of Time|Ende der Zeit
Prepad!|Ambush!|Hinterhalt!
Truhlica bola prekliata!|The chest was cursed!|Die Truhe war verflucht!
Prekliata truhlica|Cursed chest|Verfluchte Truhe
Uhol si|Dodged|Ausgewichen
Ukry sa vo svetlom kruhu!|Take cover in the bright circle!|Rette dich in den hellen Kreis!
Hnev Chaosu|Wrath of Chaos|Zorn des Chaos
Portál: {0}|Portal: {0}|Portal: {0}
Brána: {0}|Gate: {0}|Tor: {0}
{0} · úroveň {1}|{0} · level {1}|{0} · Stufe {1}
+{0} esencia|+{0} essence|+{0} Essenz
Pečať času rozbitá ({0}/3)|Seal of Time broken ({0}/3)|Siegel der Zeit zerbrochen ({0}/3)
{0} % šanca pri zásahu|{0}% chance on hit|{0} % Chance bei Treffern
{0} % šanca pri zabití|{0}% chance on kill|{0} % Chance beim Töten
{0} % šanca pri kritickom zásahu|{0}% chance on critical hit|{0} % Chance bei kritischen Treffern
{0} % šanca pri zranení|{0}% chance when wounded|{0} % Chance bei Verletzung
Pri úskoku|On dodge|Beim Ausweichen
Boh zúri!|The god rages!|Der Gott tobt!
Rýchle uloženie|Quick save|Schnellspeicherung
PTM|RMB|RMT
Schopnosť zraňuje ohňom. Popáleniny sú dvakrát silnejšie a zásahy občas vybuchnú.|The skill deals fire damage. Burns are twice as strong and hits sometimes explode.|Die Fähigkeit verursacht Feuerschaden. Verbrennungen sind doppelt so stark und Treffer explodieren manchmal.
Schopnosť zraňuje ľadom. Zásahy spomaľujú a majú 18 % šancu zmraziť.|The skill deals cold damage. Hits slow and have an 18% chance to freeze.|Die Fähigkeit verursacht Eisschaden. Treffer verlangsamen und frieren mit 18 % Chance ein.
Schopnosť zraňuje jedom. Otrava je dvakrát silnejšia a z mŕtvych sa šíri ďalej.|The skill deals poison damage. Poison is twice as strong and sometimes spreads from the dead.|Die Fähigkeit verursacht Giftschaden. Vergiftungen sind doppelt so stark und breiten sich manchmal von Toten aus.
Schopnosť zraňuje bleskom. Zásahy preskakujú na dvoch ďalších nepriateľov.|The skill deals lightning damage. Hits sometimes jump to two more enemies.|Die Fähigkeit verursacht Blitzschaden. Treffer springen manchmal auf zwei weitere Feinde über.
Krv|Blood|Blut
Schopnosť zraňuje fyzicky. Zásahy spôsobia hlboké krvácanie.|The skill deals physical damage. Hits cause deep bleeding.|Die Fähigkeit verursacht physischen Schaden. Treffer verursachen tiefe Blutungen.
+{0} % poškodenie tejto schopnosti|+{0}% damage with this skill|+{0} % Schaden dieser Fähigkeit
Presný zásah|Precise Strike|Präziser Treffer
+{0} % kritická šanca tejto schopnosti|+{0}% critical chance with this skill|+{0} % kritische Chance dieser Fähigkeit
Rýchla ruka|Quick Hand|Schnelle Hand
Prebíjanie tejto schopnosti −{0} %|Cooldown of this skill −{0}%|Abklingzeit dieser Fähigkeit −{0} %
Dlhé rameno|Long Reach|Langer Arm
+{0} % oblasť a dosah tejto schopnosti|+{0}% area and range of this skill|+{0} % Bereich und Reichweite dieser Fähigkeit
Pijavica|Leech|Blutegel
Každý zásah vylieči {0} % života|Each hit heals {0}% life|Jeder Treffer heilt {0} % Leben
Lovec bohov|Godhunter|Götterjäger
+{0} % poškodenie bossom a elitám|+{0}% damage to bosses and elites|+{0} % Schaden gegen Bosse und Elitegegner
Reťazová smrť|Chain of Death|Kettentod
{0} % šanca, že zabitý nepriateľ vybuchne|{0}% chance for a slain enemy to explode|{0} % Chance, dass ein getöteter Feind explodiert
Slabé miesto|Weak Spot|Schwachstelle
Zasiahnutí dostávajú 4 s o {0} % vyššie poškodenie|Enemies hit take {0}% more damage for 4 s|Getroffene erleiden 4 s lang {0} % mehr Schaden
+{0} % trvanie tejto schopnosti|+{0}% duration of this skill|+{0} % Dauer dieser Fähigkeit
Rozbeh|Momentum|Schwung
Po použití +{0} % rýchlosť pohybu a útoku na 4 s|After use +{0}% movement and attack speed for 4 s|Nach dem Einsatz 4 s lang +{0} % Lauf- und Angriffstempo
Ochranný plášť|Protective Cloak|Schutzmantel
Po použití o {0} % nižšie prijaté poškodenie na 4 s|After use you take {0}% less damage for 4 s|Nach dem Einsatz erleidest du 4 s lang {0} % weniger Schaden
Ozvena|Echo|Echo
{0} % šanca, že sa schopnosť zopakuje zadarmo|{0}% chance to repeat the skill for free|{0} % Chance, dass sich die Fähigkeit kostenlos wiederholt
Vodca svorky|Pack Leader|Rudelführer
Privolaní útočia o {0} % rýchlejšie|Minions attack {0}% faster|Diener greifen {0} % schneller an
Dvojitý úder|Double Strike|Doppelschlag
Každý úder sa po okamihu zopakuje so 60 % silou.|Each strike repeats a moment later at 60% power.|Jeder Schlag wiederholt sich kurz darauf mit 60 % Stärke.
Ešte jedna ozvena úderu|One more echo of the strike|Ein weiteres Echo des Schlags
+50 % poškodenie|+50% damage|+50 % Schaden
Rázové ostrie|Shock Edge|Druckklinge
Každý úder vyšle tlakovú vlnu, ktorá prerazí všetkých.|Each strike sends out a shockwave that pierces everyone.|Jeder Schlag sendet eine Druckwelle aus, die alle durchschlägt.
+40 % poškodenie|+40% damage|+40 % Schaden
Každý tretí úder vyšle tri vlny|Every third strike sends out three waves|Jeder dritte Schlag sendet drei Wellen aus
Krvavá čepeľ|Bloody Blade|Blutige Klinge
Údery spôsobia hlboké krvácanie a liečia ťa.|Strikes cause deep bleeding and heal you.|Schläge verursachen tiefe Blutungen und heilen dich.
Krvácanie je dvakrát silnejšie|Bleeding is twice as strong|Blutungen sind doppelt so stark
Nepriatelia pod 25 % života dostanú trojnásobný zásah|Enemies below 25% life take triple damage|Feinde unter 25 % Leben erleiden dreifachen Schaden
Rozsudok arény|Verdict of the Arena|Urteil der Arena
Každý štvrtý úder rozpoltí zem, z neba udrú blesky a poškodenie stúpne o 60 %.|Every fourth strike splits the ground and lightning strikes from the sky. Damage rises by 60%.|Jeder vierte Schlag spaltet den Boden und Blitze schlagen vom Himmel. Der Schaden steigt um 60 %.
Hod sekerou|Axe Throw|Axtwurf
Vyhodíš letiacu sekeru, ktorá prerazí všetkých a vráti sa k tebe.|You also throw an axe that pierces everyone and returns to you.|Du wirfst zusätzlich eine Axt, die alle durchschlägt und zu dir zurückkehrt.
+2 sekery|+2 axes|+2 Äxte
Drvivý dopad|Crushing Impact|Zermalmender Aufprall
Sek ukončí dupnutie, ktoré omráči okolie.|The cut ends in a stomp that stuns everything around you.|Der Hieb endet mit einem Stampfen, das alles ringsum betäubt.
Dopad zapáli zem|The impact erupts in fire|Der Aufprall löst eine Feuerexplosion aus
Kat|Executioner|Henker
Nepriatelia pod 30 % života dostanú trojnásobný zásah.|Enemies below 30% life take triple damage.|Feinde unter 30 % Leben erleiden dreifachen Schaden.
+45 % poškodenie|+45% damage|+45 % Schaden
Zabití vybuchnú a zrania okolie|Slain enemies often explode and wound those nearby|Getötete explodieren häufig und verletzen die Umgebung
Koniec sveta|End of the World|Weltuntergang
Každý sek roztrhne zem do ôsmich strán a privolá meteority.|Every cut tears the ground open in eight directions, every second one calls down meteors.|Jeder Hieb reißt den Boden in acht Richtungen auf, jeder zweite ruft Meteore herab.
Séria výpadov|Serial Charge|Ansturmserie
Výpad môžeš použiť dvakrát po sebe.|You can use Charge twice in a row.|Du kannst Ansturm zweimal hintereinander einsetzen.
+1 použitie navyše|+1 extra use|+1 zusätzlicher Einsatz
Ohnivá brázda|Furrow of Fire|Feuerschneise
Výpad je o 50 % dlhší a stopa za tebou vybuchne.|The charge is 50% longer and the trail behind you explodes.|Der Ansturm ist 50 % länger und die Spur hinter dir explodiert.
Stopa vybuchne dvakrát|The trail explodes twice|Die Spur explodiert zweimal
Nezastaviteľný|Unstoppable|Unaufhaltsam
Strhneš nepriateľov so sebou a na konci ich rozdrvíš.|You drag enemies along and crush them at the end.|Du reißt Feinde mit und zermalmst sie am Ende.
Prebíjanie −30 %|Cooldown −30%|Abklingzeit −30 %
Po výpade 40 % menšie poškodenie na 4 s|After the charge you take 40% less damage for 4 s|Nach dem Ansturm erleidest du 4 s lang 40 % weniger Schaden
Rohy Minotaura|Horns of the Minotaur|Hörner des Minotaurus
Na konci výpadu sa zem roztrhne a okolie zasypú meteority.|At the end of the charge the ground tears open and meteors shower the area.|Am Ende des Ansturms reißt der Boden auf und Meteore gehen auf die Umgebung nieder.
Kráčajúce otrasy|Walking Tremors|Wandelndes Beben
Zem sa trasie okolo teba ešte 5 s a ide s tebou.|The ground keeps shaking around you for 5 s and the tremors follow you.|Die Erde bebt noch 5 s lang um dich und das Beben folgt dir.
+40 % trvanie|+40% duration|+40 % Dauer
Trhliny|Fissures|Erdspalten
Z úderu vybehne šesť ohnivých trhlín.|Six fiery fissures burst from the blow.|Aus dem Schlag brechen sechs feurige Erdspalten hervor.
Trhliny vybehnú ešte raz|The fissures burst out once more|Die Erdspalten brechen noch einmal hervor
Epicentrum|Epicentre|Epizentrum
Úder najprv vtiahne nepriateľov k tebe a potom ich vyhodí.|The blow also pulls enemies towards you, then bursts and stuns them.|Der Schlag zieht Feinde zu dir heran, dann folgt eine Explosion, die sie betäubt.
Zánik Pompejí|Fall of Pompeii|Untergang von Pompeji
Otrasy prebudia sopku: vlna za vlnou padajú horiace skaly.|The tremors wake a volcano: burning rocks fall in wave after wave.|Das Beben weckt einen Vulkan: Welle um Welle stürzen brennende Felsen herab.
Tornáda|Tornadoes|Tornados
Z víru sa odtŕhajú tornáda, ktoré naháňajú nepriateľov.|Tornadoes break away from the whirl and chase enemies.|Aus dem Wirbel lösen sich Tornados, die Feinde jagen.
Dvojnásobok tornád|Twice as many tornadoes|Doppelt so viele Tornados
Oceľová búrka|Storm of Steel|Stahlsturm
Vír je o 60 % väčší a seká rýchlejšie.|The whirl is 60% larger and cuts faster.|Der Wirbel ist 60 % größer und schneidet schneller.
Krvavý tanec|Blood Dance|Bluttanz
Každý zásah víru lieči a na konci príde dupnutie.|Every hit of the whirl heals you and it ends in a stomp.|Jeder Treffer des Wirbels heilt dich, am Ende folgt ein Stampfen.
Nepriatelia vo víre krvácajú|Enemies in the whirl bleed|Feinde im Wirbel bluten
Oko Tartaru|Eye of Tartarus|Auge des Tartarus
Počas víru vťahuješ všetko naokolo a každú sekundu udrú blesky a trhliny.|While whirling you pull in everything around you, and lightning and fissures strike every second.|Während des Wirbels ziehst du alles ringsum heran, jede Sekunde schlagen Blitze ein und Erdspalten brechen auf.
Zástava légie|Banner of the Legion|Banner der Legion
Pokrik privolá troch prízračných legionárov.|The cry summons three spectral legionaries.|Der Schrei ruft drei geisterhafte Legionäre.
Prídu ďalší dvaja|Two more arrive|Zwei weitere erscheinen
Pokrik hrôzy|Cry of Terror|Schrei des Schreckens
Omráči okolie na 2 s a prekľaje ho: 30 % vyššie poškodenie.|Stuns nearby enemies for 2 s and curses them: they take 30% more damage.|Betäubt Feinde ringsum 2 s lang und verflucht sie: Sie erleiden 30 % mehr Schaden.
Oblasť +50 %|Area +50%|Bereich +50 %
+80 % poškodenie|+80% damage|+80 % Schaden
Posilnenie pridá aj 25 % rýchlosť a kradnutie života.|The boost also grants 25% attack speed and life steal.|Die Stärkung gibt auch 25 % Angriffstempo und Lebensraub.
+50 % trvanie|+50% duration|+50 % Dauer
Posilnenie pridá aj 40 % poškodenie|The boost also grants 40% damage|Die Stärkung gibt auch 40 % Schaden
Hlas boha vojny|Voice of the War God|Stimme des Kriegsgottes
Kým pokrik trvá, každé 2 s sa z teba vyvalí vlna bleskov a tlaková vlna.|While the cry lasts, a wave of lightning and a shockwave burst from you every 2 s.|Solange der Schrei wirkt, brechen alle 2 s eine Blitzwelle und eine Druckwelle aus dir hervor.
Titan ohňa|Titan of Fire|Titan des Feuers
Každé 2 s okolo Titana dopadnú horiace skaly.|Burning rocks fall around the Titan every 2 s.|Alle 2 s stürzen rund um den Titanen brennende Felsen herab.
Titan kameňa|Titan of Stone|Titan des Steins
Titan znesie oveľa viac a jeho kroky drvia zem.|The Titan endures far more and its steps crush the ground.|Der Titan hält viel mehr aus und seine Schritte zermalmen den Boden.
Titan sa rýchlo lieči|The Titan heals quickly|Der Titan heilt sich schnell
Titan blesku|Titan of Lightning|Titan des Blitzes
Titan útočí o 40 % rýchlejšie a metá blesky.|The Titan attacks 40% faster and hurls lightning.|Der Titan greift 40 % schneller an und schleudert Blitze.
Kronov syn|Son of Cronus|Sohn des Kronos
Premena ťa vylieči, pridá 100 % poškodenie a zastaví čas.|The transformation heals you, grants 100% damage and stops time.|Die Verwandlung heilt dich, gibt 100 % Schaden und hält die Zeit an.
Odrazené strely|Ricochet|Querschläger
Šíp sa odrazí na ďalších dvoch nepriateľov.|The arrow bounces to two more enemies.|Der Pfeil prallt auf zwei weitere Feinde ab.
+2 odrazy|+2 bounces|+2 Abpraller
Každý odraz je o 20 % silnejší|Each bounce is 20% stronger|Jeder Abpraller ist 20 % stärker
Rýchlopaľba|Rapid Fire|Schnellfeuer
Strieľaš o 45 % rýchlejšie.|You shoot 45% faster.|Du schießt 45 % schneller.
Výbušné hroty|Explosive Tips|Sprengspitzen
Každý šíp pri zásahu vybuchne.|Every arrow explodes on hit.|Jeder Pfeil explodiert beim Treffer.
Luk Artemis|Bow of Artemis|Bogen der Artemis
Za každým výstrelom vyletí päť duchovných šípov, ktoré si cieľ nájdu samy.|Every shot is followed by five spirit arrows that find their own targets.|Jedem Schuss folgen fünf Geisterpfeile, die ihr Ziel selbst finden.
Vracajúce sa šípy|Returning Arrows|Wiederkehrende Pfeile
Šípy sa na konci letu otočia a zasiahnu nepriateľov ešte raz.|Arrows turn around at the end of their flight and hit enemies once more.|Pfeile kehren am Ende ihres Flugs um und treffen Feinde noch einmal.
Cestou späť majú dvojnásobné poškodenie|Double damage on the way back|Doppelter Schaden auf dem Rückweg
Hadie šípy|Serpent Arrows|Schlangenpfeile
Šípy sa vlnia vzduchom a zatáčajú za nepriateľmi.|Arrows weave through the air and turn after enemies.|Pfeile schlängeln sich durch die Luft und folgen Feinden.
+2 projektily|+2 projectiles|+2 Geschosse
Odrazia sa na ďalšieho nepriateľa|They bounce to one more enemy|Sie prallen auf einen weiteren Feind ab
Nebeská salva|Heavenly Volley|Himmelssalve
Na cieľ zároveň dopadnú šípy z oblohy.|Arrows also fall on the target from the sky.|Zugleich gehen Pfeile vom Himmel auf das Ziel nieder.
Každá druhá salva prší na troch miestach|Every second volley rains in three places|Jede zweite Salve regnet an drei Stellen nieder
Tisíc šípov|Thousand Arrows|Tausend Pfeile
Každý výstrel sa rozletí aj do všetkých strán a šípy sa vracajú.|Every shot also flies out in all directions and the arrows return.|Jeder Schuss fliegt auch in alle Richtungen und die Pfeile kehren zurück.
Živelná stopa|Elemental Trail|Elementarspur
Skok je o 60 % dlhší a prejdená cesta za tebou vybuchne.|The leap is 60% longer and the path behind you explodes.|Der Sprung ist 60 % weiter und der Weg hinter dir explodiert.
+60 % poškodenie|+60% damage|+60 % Schaden
Dvojskok|Double Leap|Doppelsprung
Skočiť môžeš dvakrát po sebe.|You can leap twice in a row.|Du kannst zweimal hintereinander springen.
Po skoku +40 % poškodenie na 4 s|After the leap +40% damage for 4 s|Nach dem Sprung 4 s lang +40 % Schaden
Tieňový dvojník|Shadow Double|Schattendoppelgänger
Na mieste skoku ostane dvojník, ktorý 5 s strieľa.|A double remains where you leapt from and shoots for 5 s.|Am Absprungort bleibt ein Doppelgänger zurück, der 5 s lang schießt.
Dvojník strieľa tri šípy naraz|The double shoots three arrows at once|Der Doppelgänger schießt drei Pfeile auf einmal
Kometa Artemis|Comet of Artemis|Komet der Artemis
Skok zanechá čiernu dieru a na konci dopadne vlna mesačných skál.|The leap leaves a black hole behind and ends in a wave of falling moon rocks.|Der Sprung hinterlässt ein Schwarzes Loch, am Ende stürzt eine Welle von Mondfelsen herab.
Päť zím|Five Winters|Fünf Winter
Vystrelíš naraz päť ľadových šípov, ktoré pri zásahu vybuchnú.|Fire five ice arrows at once that explode on impact.|Du schießt fünf Eispfeile auf einmal, die beim Aufprall explodieren.
Šípy sa stáčajú za nepriateľmi|Arrows curve towards enemies|Pfeile lenken auf Feinde zu
Trieštivý ľad|Shattering Ice|Splitterndes Eis
Každý zásah vybuchne a rozletia sa z neho črepy.|Every hit explodes and sends shards flying.|Jeder Treffer explodiert und schleudert Splitter umher.
+3 črepy|+3 shards|+3 Splitter
Kopija zimy|Lance of Winter|Lanze des Winters
Namiesto viacerých vyletí jeden obrovský šíp so šesťnásobným poškodením.|Always fires a single gigantic arrow that deals six times the damage.|Verschießt immer nur einen gewaltigen Pfeil mit sechsfachem Schaden.
Bossom a elitám ešte o 60 % viac|Another 60% more to bosses and elites|Weitere 60 % mehr gegen Bosse und Elitegegner
Absolútna nula|Absolute Zero|Absoluter Nullpunkt
Za šípmi zamrzne celá krajina a z ľadu vyrazia hroty do šiestich strán.|The whole land freezes behind the arrows and spikes burst from the ice in six directions.|Hinter den Pfeilen gefriert das ganze Land und Spitzen brechen in sechs Richtungen aus dem Eis.
Dvojitá salva|Double Volley|Doppelsalve
Prší dvakrát hustejšie a po chvíli príde druhá salva.|The rain is much denser and a second volley soon follows.|Der Regen ist viel dichter und kurz darauf folgt eine zweite Salve.
+35 % trvanie|+35% duration|+35 % Dauer
Oplotok|Palisade|Palisade
Okolo zóny vyrastie ohrada. Nikto neujde a vnútri dostáva o 40 % vyššie poškodenie.|A palisade rises around the zone. Nobody escapes and enemies inside take 40% more damage.|Um die Zone wächst eine Palisade. Niemand entkommt und Feinde darin erleiden 40 % mehr Schaden.
Vnútri o ďalších 40 % vyššie poškodenie|Another 40% more damage inside|Weitere 40 % mehr Schaden im Inneren
Lovecký mrak|Hunting Cloud|Jagdwolke
Dážď prenasleduje nepriateľov a trvá dlhšie.|The rain follows enemies and lasts longer.|Der Regen verfolgt Feinde und hält länger an.
Mrak je rýchlejší a zmrazuje|The cloud is faster and freezes|Die Wolke ist schneller und friert Feinde ein
Súd Artemis|Judgement of Artemis|Gericht der Artemis
Prší na ďalších štyroch miestach a do zóny udrú obrovské šípy z neba.|It rains in four more places, and lightning and meteors strike the zone from the sky.|Es regnet an vier weiteren Stellen, dazu schlagen Blitze und Meteore vom Himmel in die Zone ein.
Reťazová pasca|Chain Trap|Kettenfalle
Pasca najprv vtiahne nepriateľov a potom vybuchne.|The trap also pulls enemies in and then bursts again.|Die Falle zieht zusätzlich Feinde heran und explodiert dann erneut.
Hydrine hlavy|Hydra Heads|Hydraköpfe
Položené pasce samy strieľajú na okolie.|Placed traps shoot at nearby enemies on their own.|Gelegte Fallen schießen von selbst auf Feinde in der Nähe.
Strieľajú dvakrát rýchlejšie|They shoot twice as fast|Sie schießen doppelt so schnell
Mínové pole|Minefield|Minenfeld
Položíš o štyri pasce viac.|You place four more traps.|Du legst vier Fallen mehr.
Prebíjanie −35 %|Cooldown −35%|Abklingzeit −35 %
Zabití nepriatelia vybuchnú|Slain enemies often explode|Getötete Feinde explodieren häufig
Matka hydra|Mother Hydra|Mutter Hydra
Každá pasca vypustí roj lebiek a rozleje jedové jazero.|Every trap releases a swarm of skulls and a wave of lightning.|Jede Falle entlässt einen Schwarm Schädel und eine Blitzwelle.
Alfa samec|Alpha Male|Alphawolf
Namiesto svorky príde jeden obrovský vlk s päťnásobnou silou.|Instead of a pack, one gigantic wolf comes with five times the power.|Statt des Rudels kommt ein riesiger Wolf mit fünffacher Stärke.
Dupne a omráči okolie|Stomps and stuns everything around|Stampft und betäubt alles ringsum
Veľká svorka|Great Pack|Großes Rudel
Príde o štyroch vlkov viac.|Four more wolves come.|Es kommen vier Wölfe mehr.
Mesačná svorka|Moon Pack|Mondrudel
Hryzenie vlkov zmrazuje a po smrti vybuchnú.|The wolves' bites freeze and they explode when they die.|Die Bisse der Wölfe frieren Feinde ein und beim Tod explodieren sie.
Okolo vlkov kvitne mráz|Frost blooms around the wolves|Um die Wölfe erblüht Frost
Vlčí spln|Wolf Moon|Wolfsmond
Kým svorka beží, každé 2 s z mesiaca udrú blesky a svorka je o 60 % silnejšia.|While the pack runs, lightning strikes from the moon every 2 s and the pack is 60% stronger.|Solange das Rudel jagt, schlagen alle 2 s Blitze vom Mond ein und das Rudel ist 60 % stärker.
Obiehajúce iskry|Orbiting Sparks|Kreisende Funken
Iskry okolo teba krúžia a pália všetko, čoho sa dotknú.|Sparks circle around you and burn everything they touch.|Funken kreisen um dich und versengen alles, was sie berühren.
Vidlicový výboj|Forked Discharge|Gegabelte Entladung
Zásah preskočí na troch ďalších nepriateľov.|The hit jumps to three more enemies.|Der Treffer springt auf drei weitere Feinde über.
Preťaženie|Overload|Überladung
Namiesto iskier letí veľká guľa, ktorá cestou metá blesky.|Instead of sparks, one large orb flies out and hurls lightning on its way.|Statt der Funken fliegt eine große Kugel, die unterwegs Blitze schleudert.
Na konci letu vybuchne|Explodes at the end of its flight|Explodiert am Ende des Flugs
Srdce Amona|Heart of Amun|Herz des Amun
Každý výstrel vypustí reťazový blesk a každý tretí vlnu bleskov.|Every shot releases chain lightning and every third a wave of lightning.|Jeder Schuss entfesselt einen Kettenblitz und jeder dritte eine Blitzwelle.
Trojité slnko|Triple Sun|Dreifache Sonne
Letia o dve gule viac.|Two more fireballs fly.|Es fliegen zwei Feuerbälle mehr.
Kométa|Comet|Komet
Jediná obrovská guľa so štvornásobným poškodením a výbuchom.|A single gigantic fireball with four times the damage and a larger explosion.|Ein einziger gewaltiger Feuerball mit vierfachem Schaden und größerer Explosion.
Po výbuchu dopadnú ďalšie skaly|More rocks fall after the explosion|Nach der Explosion stürzen weitere Felsen herab
Skákajúci oheň|Bouncing Fire|Springendes Feuer
Guľa po výbuchu odskočí a vybuchne ešte dvakrát.|After exploding the fireball bounces on and explodes twice more.|Der Feuerball springt nach der Explosion weiter und explodiert noch zweimal.
+2 odskoky|+2 bounces|+2 Sprünge
Hélios|Helios|Helios
Každý výstrel vytvorí nad cieľom malé slnko, ktoré 4 s chrlí oheň.|Every second shot creates a small sun above the target that spews fire for 4 s.|Jeder zweite Schuss erschafft über dem Ziel eine kleine Sonne, die 4 s lang Feuer speit.
Dvojitý presun|Double Teleport|Doppelter Teleport
Presunúť sa môžeš dvakrát po sebe.|You can teleport twice in a row.|Du kannst dich zweimal hintereinander teleportieren.
Zrkadlový obraz|Mirror Image|Spiegelbild
Na mieste odchodu ostane obraz, ktorý 5 s metá blesky.|An image remains where you left and hurls lightning for 5 s.|Am Ausgangsort bleibt ein Spiegelbild zurück, das 5 s lang Blitze schleudert.
Obraz strieľa tri iskry naraz|The image shoots three sparks at once|Das Spiegelbild schießt drei Funken auf einmal
Presun je o 50 % dlhší a prejdená cesta za tebou vybuchne.|The teleport is 50% longer and the path behind you explodes.|Der Teleport reicht 50 % weiter und der Weg hinter dir explodiert.
Medzi svetmi|Between Worlds|Zwischen den Welten
Presun zastaví čas, skráti prebíjanie a na konci udrie vlna bleskov.|The teleport stops time, shortens cooldowns and ends in a wave of lightning.|Der Teleport hält die Zeit an, verkürzt Abklingzeiten und endet mit einer Blitzwelle.
Mrazivá aura|Freezing Aura|Frostaura
Mráz okolo teba ostane ešte 5 s a ide s tebou.|The frost stays around you for 5 s and moves with you.|Der Frost bleibt noch 5 s lang um dich und folgt dir.
Trojitá vlna|Triple Wave|Dreifache Welle
Za prvou vlnou prídu ešte dve.|Two more waves follow the first.|Der ersten Welle folgen zwei weitere.
Väzenie z ľadu|Prison of Ice|Eisgefängnis
Okolo teba vyrastie ohrada, vnútri dostávajú nepriatelia o 40 % vyššie poškodenie.|A barrier rises around you. Enemies inside take 40% more damage.|Um dich wächst eine Barriere. Feinde darin erleiden 40 % mehr Schaden.
Koniec leta|End of Summer|Ende des Sommers
Zamrzne všetko na dohľad a z oblohy padajú ľadové skaly.|Everything in sight freezes and icy rocks fall from the sky.|Alles in Sichtweite gefriert und eisige Felsen stürzen vom Himmel.
Blesk vyrazí naraz na troch nepriateľov.|Lightning strikes out at three enemies at once.|Der Blitz schießt auf drei Feinde zugleich.
Guľový blesk|Ball Lightning|Kugelblitz
Vypustíš pomalú guľu, ktorá metá blesky na všetko okolo.|You also release a slow orb that hurls lightning at everything around it.|Du entlässt zusätzlich eine langsame Kugel, die Blitze auf alles ringsum schleudert.
Hromozvod|Lightning Rod|Blitzableiter
Celá sila udrie do jediného cieľa: päťnásobné poškodenie a výbuch.|All the power strikes a single target: five times the damage and an explosion.|Die ganze Kraft trifft ein einziges Ziel: fünffacher Schaden und eine Explosion.
Diov trón|Throne of Zeus|Thron des Zeus
Každý blesk privolá búrku nad cieľom.|Every lightning bolt calls a storm down on the target.|Jeder Blitz ruft einen Sturm über dem Ziel herbei.
Meteorický roj|Meteor Swarm|Meteorschwarm
S meteorom dopadne ďalších desať menších.|Ten smaller meteors fall along with the main one.|Mit dem Meteor stürzen zehn kleinere herab.
Vyhynutie|Extinction|Auslöschung
Jediná obrovská skala: dopadne neskôr, no s trojnásobnou silou.|A single gigantic rock: it lands later, but with triple power.|Ein einziger gewaltiger Fels: Er schlägt später ein, aber mit dreifacher Kraft.
Slnečné väzenie|Solar Prison|Sonnengefängnis
Miesto dopadu obklopí ohrada, vnútri o 40 % vyššie poškodenie a horiaca zem.|A barrier surrounds the point of impact. Enemies inside take 40% more damage and the ground burns.|Eine Barriere umschließt den Einschlagsort. Feinde darin erleiden 40 % mehr Schaden und der Boden brennt.
Pád slnka|Sunfall|Sonnensturz
Po dopade sa otvorí čierna diera a obloha sa zrúti v dvoch vlnách.|After the impact a black hole opens and the sky collapses in two waves of meteors.|Nach dem Einschlag öffnet sich ein Schwarzes Loch und der Himmel stürzt in zwei Meteorwellen herab.
Búrka je o 50 % väčšia a vťahuje nepriateľov.|The storm is 50% larger and pulls enemies in.|Der Sturm ist 50 % größer und zieht Feinde heran.
Guľové blesky|Lightning Orbs|Kugelblitze
Búrka vypúšťa gule, ktoré naháňajú nepriateľov.|The storm releases orbs that chase enemies.|Der Sturm entlässt Kugeln, die Feinde jagen.
Prebíjanie −25 %|Cooldown −25%|Abklingzeit −25 %
Prehriatie|Overheat|Überhitzung
Búrka trvá kratšie, ale bije dvakrát častejšie.|The storm is shorter but strikes twice as often.|Der Sturm ist kürzer, schlägt aber doppelt so oft ein.
Hnev všetkých nebies|Wrath of All Heavens|Zorn aller Himmel
Búrku sprevádzajú meteority, vlny bleskov a trhliny naraz.|Meteors, waves of lightning and fissures accompany the storm all at once.|Meteore, Blitzwellen und Erdspalten begleiten den Sturm zugleich.
Trieštivé lebky|Shattering Skulls|Splitternde Schädel
Lebka sa pri zásahu rozpadne na štyri kostené črepy.|On hit the skull shatters into four bone shards.|Der Schädel zerspringt beim Treffer in vier Knochensplitter.
Kolotoč lebiek|Skull Carousel|Schädelreigen
Lebky okolo teba krúžia a hryzú všetko, čoho sa dotknú.|Skulls circle around you and bite everything they touch.|Schädel kreisen um dich und beißen alles, was sie berühren.
Nákaza|Contagion|Ansteckung
Otrava je trojnásobná a mŕtvi ju šíria ďalej.|Poison is twice as strong and slain enemies sometimes explode.|Vergiftungen sind doppelt so stark und Getötete explodieren manchmal.
Lebky preletia cez dvoch ďalších|Skulls pierce two more enemies|Schädel durchschlagen zwei weitere Feinde
Hlas Anubisa|Voice of Anubis|Stimme des Anubis
Za každým výstrelom letí päť duší, ktoré si nájdu cieľ.|Every shot is followed by five souls that find their own targets.|Jedem Schuss folgen fünf Seelen, die ihr Ziel selbst finden.
Kostený vejár|Bone Fan|Knochenfächer
Vyletia o štyri oštepy viac.|Four more spears fly out.|Es fliegen vier Speere mehr.
Vracajúce sa kosti|Returning Bones|Wiederkehrende Knochen
Oštep sa na konci letu otočí a zasiahne ešte raz.|The spear turns around at the end of its flight and hits once more.|Der Speer kehrt am Ende seines Flugs um und trifft noch einmal.
Rebro Apofisa|Rib of Apophis|Rippe des Apophis
Jeden obrovský oštep so štvornásobným poškodením.|One gigantic spear with four times the damage.|Ein gewaltiger Speer mit vierfachem Schaden.
Nepriatelia pod 30 % života dostanú trojnásobný zásah|Enemies below 30% life take triple damage|Feinde unter 30 % Leben erleiden dreifachen Schaden
Chrbtica sveta|Spine of the World|Rückgrat der Welt
Zo zeme vyrazia kosti do ôsmich strán.|Bones burst from the ground in eight directions.|Knochen brechen in acht Richtungen aus dem Boden.
Kostení lukostrelci|Bone Archers|Knochenschützen
Kostlivci strieľajú na diaľku.|Skeletons shoot from a distance.|Skelette schießen aus der Ferne.
Strieľajú tri šípy naraz|They shoot three arrows at once|Sie schießen drei Pfeile auf einmal
Kráľ kostlivcov|Skeleton King|Skelettkönig
Namiesto zástupu povstane jeden obrovský kráľ so šesťnásobnou silou.|Instead of a horde, one gigantic king rises with six times the power.|Statt der Schar erhebt sich ein riesiger König mit sechsfacher Stärke.
Nestabilné kosti|Volatile Bones|Instabile Knochen
Údery kostlivcov občas vybuchnú a po smrti vybuchnú vždy.|Skeleton strikes sometimes explode, and skeletons always explode when they die.|Skelettschläge explodieren manchmal, beim Tod explodieren Skelette immer.
Armáda Duatu|Army of the Duat|Armee der Duat
O štyroch kostlivcov viac, sú o 60 % silnejší a každý šíri vlnu moru.|Four more skeletons. They are 60% stronger and each spreads waves of plague.|Vier Skelette mehr. Sie sind 60 % stärker und jedes verbreitet Seuchenwellen.
Morová stopa|Plague Trail|Seuchenspur
Prechod je o 50 % dlhší a prejdená cesta za tebou vybuchne.|The passage is 50% longer and the path behind you explodes.|Der Schattengang ist 50 % länger und der Weg hinter dir explodiert.
Dvojitý prechod|Double Passage|Doppelter Schattengang
Prejsť môžeš dvakrát po sebe.|You can pass twice in a row.|Du kannst zweimal hintereinander hindurchgehen.
Po použití +40 % poškodenie na 4 s|After use +40% damage for 4 s|Nach dem Einsatz 4 s lang +40 % Schaden
Hrobári|Gravediggers|Totengräber
Na mieste odchodu vstanú traja kostlivci.|Three skeletons rise when you set off.|Beim Aufbruch erheben sich drei Skelette.
Na konci vstanú ďalší dvaja|Two more rise at the end|Am Ende erheben sich zwei weitere
Brána Duatu|Gate of the Duat|Tor der Duat
Na začiatku aj na konci sa otvorí čierna diera plná duší.|A black hole opens at the start and at the end, and souls swarm out where you arrive.|Am Anfang und am Ende öffnet sich ein Schwarzes Loch, am Ziel schwärmen Seelen aus.
Vzkriesenie|Resurrection|Auferstehung
Pri výbuchu vstane kostlivec, ktorý za teba bojuje.|Every second use raises two skeletons that fight for you.|Jeder zweite Einsatz erweckt zwei Skelette, die für dich kämpfen.
Vstanú ďalší dvaja|Two more rise|Zwei weitere erheben sich
Kostené črepiny|Bone Shrapnel|Knochensplitter
Z každého výbuchu sa rozletia kosti.|Bones fly out of every explosion.|Aus jeder Explosion fliegen Knochen.
Morové hroby|Plague Graves|Seuchengräber
Po výbuchu ostane na zemi jedové jazero.|A pool of poison remains on the ground after the explosion.|Nach der Explosion bleibt eine Giftlache am Boden zurück.
Zasiahnutí dostávajú o 25 % vyššie poškodenie|Enemies hit take 25% more damage|Getroffene erleiden 25 % mehr Schaden
Hekatomba|Hecatomb|Hekatombe
Každý výbuch sa zopakuje, zmrazí okolie a vypustí duše.|Every explosion repeats, stuns the area and releases souls.|Jede Explosion wiederholt sich, betäubt die Umgebung und setzt Seelen frei.
Hradba mŕtvych|Wall of the Dead|Mauer der Toten
Kliatbu obklopí ohrada z kostí. Vnútri dostávajú o ďalších 40 % vyššie poškodenie.|A wall of bone surrounds the curse. Enemies inside take another 40% more damage.|Eine Knochenmauer umschließt den Fluch. Feinde darin erleiden weitere 40 % mehr Schaden.
Vysávanie duší|Soul Drain|Seelenraub
Kliatba ťa lieči za každého zasiahnutého nepriateľa.|The curse heals you for every enemy it hits.|Der Fluch heilt dich für jeden getroffenen Feind.
Putujúca kliatba|Wandering Curse|Wandernder Fluch
Kliatba prenasleduje nepriateľov.|The curse follows enemies.|Der Fluch verfolgt Feinde.
Je rýchlejšia a zmrazuje|It is faster and freezes|Er ist schneller und friert Feinde ein
Posledný súd|Last Judgement|Letztes Gericht
Do kliatby bijú blesky z podsvetia a nakoniec všetko pohltí čierna diera.|Lightning from the underworld strikes the curse and finally a black hole swallows everything.|Blitze aus der Unterwelt schlagen in den Fluch ein und zuletzt verschlingt ein Schwarzes Loch alles.
Kerberos|Cerberus|Kerberos
Strážca je väčší, o 80 % silnejší a chrlí oheň okolo seba.|The guardian is larger, 80% stronger and spews fire all around.|Der Wächter ist größer, 80 % stärker und speit Feuer um sich.
Dvojičky|Twins|Zwillinge
Privoláš o jedného strážcu viac.|You summon one more guardian.|Du beschwörst einen Wächter mehr.
Ešte jeden strážca|One more guardian|Noch ein Wächter
Mrazivý dych|Freezing Breath|Eisiger Atem
Údery strážcu zmrazujú a okolo neho mrzne zem.|The guardian's strikes freeze and the ground around it turns to frost.|Die Schläge des Wächters frieren Feinde ein und der Boden um ihn gefriert.
Vláda podsvetia|Reign of the Underworld|Herrschaft der Unterwelt
Kým strážca žije, každé 2 s vyjdú duše a zem sa trhá.|While the guardian lives, souls rise and the ground splits every 2 s.|Solange der Wächter lebt, steigen alle 2 s Seelen auf und der Boden reißt auf.
Schopnosť zraňuje jedom. Otrava je dvakrát silnejšia a z mŕtvych sa občas šíri ďalej.|The skill deals poison damage. Poison is twice as strong and sometimes spreads from the dead.|Die Fähigkeit verursacht Giftschaden. Vergiftungen sind doppelt so stark und breiten sich manchmal von Toten aus.
Schopnosť zraňuje bleskom. Zásahy občas preskočia na dvoch ďalších nepriateľov.|The skill deals lightning damage. Hits sometimes jump to two more enemies.|Die Fähigkeit verursacht Blitzschaden. Treffer springen manchmal auf zwei weitere Feinde über.
Nepriatelia pod 25 % života dostanú trojnásobné poškodenie|Enemies below 25% life take triple damage|Feinde unter 25 % Leben erleiden dreifachen Schaden
Nepriatelia pod 30 % života dostanú trojnásobné poškodenie.|Enemies below 30% life take triple damage.|Feinde unter 30 % Leben erleiden dreifachen Schaden.
Nepriatelia pod 30 % života dostanú trojnásobné poškodenie|Enemies below 30% life take triple damage|Feinde unter 30 % Leben erleiden dreifachen Schaden
Hodíš aj sekeru, ktorá prerazí všetkých a vráti sa k tebe.|You also throw an axe that pierces everyone and returns to you.|Du wirfst zusätzlich eine Axt, die alle durchschlägt und zu dir zurückkehrt.
Dopad vyvolá ohnivý výbuch|The impact erupts in fire|Der Aufprall löst eine Feuerexplosion aus
Zabití často vybuchnú a zrania okolie|Slain enemies often explode and wound those nearby|Getötete explodieren häufig und verletzen die Umgebung
Každý sek roztrhne zem do ôsmich strán a každý druhý privolá meteority.|Every cut tears the ground open in eight directions, every second one calls down meteors.|Jeder Hieb reißt den Boden in acht Richtungen auf, jeder zweite ruft Meteore herab.
Po výpade dostávaš 4 s o 40 % nižšie poškodenie|After the charge you take 40% less damage for 4 s|Nach dem Ansturm erleidest du 4 s lang 40 % weniger Schaden
Po použití dostávaš 4 s o {0} % nižšie poškodenie|After use you take {0}% less damage for 4 s|Nach dem Einsatz erleidest du 4 s lang {0} % weniger Schaden
Zem sa okolo teba trasie ešte 5 s a otrasy idú s tebou.|The ground keeps shaking around you for 5 s and the tremors follow you.|Die Erde bebt noch 5 s lang um dich und das Beben folgt dir.
Úder vtiahne nepriateľov k tebe a potom ich omráči výbuch.|The blow also pulls enemies towards you, then bursts and stuns them.|Der Schlag zieht Feinde zu dir heran, dann folgt eine Explosion, die sie betäubt.
Omráči okolie na 2 s a prekľaje ho: nepriatelia dostávajú o 30 % vyššie poškodenie.|Stuns nearby enemies for 2 s and curses them: they take 30% more damage.|Betäubt Feinde ringsum 2 s lang und verflucht sie: Sie erleiden 30 % mehr Schaden.
Posilnenie pridá aj 25 % rýchlosť útoku a kradnutie života.|The boost also grants 25% attack speed and life steal.|Die Stärkung gibt auch 25 % Angriffstempo und Lebensraub.
Kométa Artemis|Comet of Artemis|Komet der Artemis
Vyletí vždy len jeden obrovský šíp so šesťnásobným poškodením.|Always fires a single gigantic arrow that deals six times the damage.|Verschießt immer nur einen gewaltigen Pfeil mit sechsfachem Schaden.
Prší oveľa hustejšie a po chvíli príde druhá salva.|The rain is much denser and a second volley soon follows.|Der Regen ist viel dichter und kurz darauf folgt eine zweite Salve.
Okolo zóny vyrastie ohrada. Nikto neujde a nepriatelia vnútri dostávajú o 40 % vyššie poškodenie.|A palisade rises around the zone. Nobody escapes and enemies inside take 40% more damage.|Um die Zone wächst eine Palisade. Niemand entkommt und Feinde darin erleiden 40 % mehr Schaden.
Prší na ďalších štyroch miestach a do zóny udrú z neba blesky a meteority.|It rains in four more places, and lightning and meteors strike the zone from the sky.|Es regnet an vier weiteren Stellen, dazu schlagen Blitze und Meteore vom Himmel in die Zone ein.
Pasca navyše vtiahne nepriateľov a potom vybuchne ešte raz.|The trap also pulls enemies in and then bursts again.|Die Falle zieht zusätzlich Feinde heran und explodiert dann erneut.
Zabití nepriatelia často vybuchnú|Slain enemies often explode|Getötete Feinde explodieren häufig
Každá pasca vypustí roj lebiek a vlnu bleskov.|Every trap releases a swarm of skulls and a wave of lightning.|Jede Falle entlässt einen Schwarm Schädel und eine Blitzwelle.
Vlci hryzením zmrazujú a po smrti vybuchnú.|The wolves' bites freeze and they explode when they die.|Die Bisse der Wölfe frieren Feinde ein und beim Tod explodieren sie.
Každý druhý výstrel vytvorí nad cieľom malé slnko, ktoré 4 s chrlí oheň.|Every second shot creates a small sun above the target that spews fire for 4 s.|Jeder zweite Schuss erschafft über dem Ziel eine kleine Sonne, die 4 s lang Feuer speit.
Okolo teba vyrastie ohrada. Nepriatelia vnútri dostávajú o 40 % vyššie poškodenie.|A barrier rises around you. Enemies inside take 40% more damage.|Um dich wächst eine Barriere. Feinde darin erleiden 40 % mehr Schaden.
Miesto dopadu obklopí ohrada. Nepriatelia vnútri dostávajú o 40 % vyššie poškodenie a zem horí.|A barrier surrounds the point of impact. Enemies inside take 40% more damage and the ground burns.|Eine Barriere umschließt den Einschlagsort. Feinde darin erleiden 40 % mehr Schaden und der Boden brennt.
Otrava je dvakrát silnejšia a zabití občas vybuchnú.|Poison is twice as strong and slain enemies sometimes explode.|Vergiftungen sind doppelt so stark und Getötete explodieren manchmal.
Pri odchode vstanú traja kostlivci.|Three skeletons rise when you set off.|Beim Aufbruch erheben sich drei Skelette.
Na začiatku aj na konci sa otvorí čierna diera a v cieli sa vyroja duše.|A black hole opens at the start and at the end, and souls swarm out where you arrive.|Am Anfang und am Ende öffnet sich ein Schwarzes Loch, am Ziel schwärmen Seelen aus.
Každé druhé použitie vzkriesi dvoch kostlivcov, ktorí za teba bojujú.|Every second use raises two skeletons that fight for you.|Jeder zweite Einsatz erweckt zwei Skelette, die für dich kämpfen.
Každý výbuch sa zopakuje, omráči okolie a vypustí duše.|Every explosion repeats, stuns the area and releases souls.|Jede Explosion wiederholt sich, betäubt die Umgebung und setzt Seelen frei.
Kliatbu obklopí ohrada z kostí. Nepriatelia vnútri dostávajú o ďalších 40 % vyššie poškodenie.|A wall of bone surrounds the curse. Enemies inside take another 40% more damage.|Eine Knochenmauer umschließt den Fluch. Feinde darin erleiden weitere 40 % mehr Schaden.
Dlhé trvanie|Lasting Power|Lange Wirkung
Zopakovať Novú hru+ {0}|Replay New Game+ {0}|Neues Spiel+ {0} wiederholen
Nová hra+ {0}|New Game+ {0}|Neues Spiel+ {0}
Nepriatelia majú vyššiu úroveň, viac života a tvrdšie údery.|Enemies have a higher level, more life and harder strikes.|Feinde haben eine höhere Stufe, mehr Leben und härtere Schläge.
Bohovia vydržia viac, útočia rýchlejšie a zúrivejšie.|The gods endure more and attack faster and more fiercely.|Die Götter halten mehr aus und greifen schneller und wütender an.
Padajú lepšie predmety, aj tie najvzácnejšie: {0}.|Better items drop, even the rarest ones: {0}.|Es fallen bessere Gegenstände, auch die seltensten: {0}.
Úroveň, výbava, zlato, hviezdy aj schopnosti ti ostanú.|You keep your level, equipment, gold, stars and skills.|Stufe, Ausrüstung, Gold, Sterne und Fähigkeiten behältst du.
Schopnosti sa budú dať vylepšiť až na úroveň {0} (o 2 viac).|Skills can then be upgraded up to level {0} (2 more).|Fähigkeiten lassen sich dann bis Stufe {0} verbessern (2 mehr).
Najvyšší priechod máš za sebou. Môžeš si ho zahrať znova, koľkokrát chceš.|You have finished the highest playthrough. You can replay it as often as you like.|Den höchsten Durchgang hast du geschafft. Du kannst ihn beliebig oft wiederholen.
Svet sa začne odznova od prvej krajiny Egypta, silnejší než predtým.|The world starts over from the first land of Egypt, stronger than before.|Die Welt beginnt von Neuem im ersten Land Ägyptens, stärker als zuvor.
Na zemi ti ostala vzácna korisť. Najprv si ju zober, inak sa stratí.|Rare loot is still on the ground. Pick it up first or it will be lost.|Auf dem Boden liegt noch seltene Beute. Hebe sie zuerst auf, sonst geht sie verloren.
Ešte nie|Not yet|Noch nicht
Nová hra+ čaká pod portrétom|New Game+ awaits below your portrait|Neues Spiel+ wartet unter deinem Porträt
Vlastnosti: {0}|Properties: {0}|Eigenschaften: {0}
Výnimočné: {0}|Exceptional: {0}|Außergewöhnlich: {0}
Pasívne: {0}|Passive: {0}|Passiv: {0}
Schopnosti a ich stromy|Skills and their trees|Fähigkeiten und ihre Bäume
Novú hru+ spustíš aj neskôr tlačidlom pod portrétom.|You can also start New Game+ later with the button below your portrait.|Neues Spiel+ kannst du auch später über die Taste unter deinem Porträt starten.
Získavaš bod schopností, bod majstrovstva a hviezdu|You gain a skill point, a mastery point and a star|Du erhältst einen Fähigkeitspunkt, einen Meisterschaftspunkt und einen Stern
Zuby draka|Dragon's Teeth|Drachenzähne
Kopija Achilla|Spear of Achilles|Speer des Achilles
Synovia vlčice|Sons of the She-Wolf|Söhne der Wölfin
Pád Tróje|Fall of Troy|Fall Trojas
Večná hviezda|Eternal Star|Ewiger Stern
Sprievod Anubisa|Procession of Anubis|Geleit des Anubis
Stĺp večnosti|Pillar of Eternity|Säule der Ewigkeit
Slzy Esety|Tears of Isis|Tränen der Isis
Kráľ Duatu|King of the Duat|König der Duat
Pohľad Gorgony|Gaze of the Gorgon|Blick der Gorgone
Múry Tróje|Walls of Troy|Mauern Trojas
Sova z Akropoly|Owl of the Acropolis|Eule der Akropolis
Hnev Pallas|Wrath of Pallas|Zorn der Pallas
Vietor Zefyros|Zephyr Wind|Zephyrwind
Hermova palica|Staff of Hermes|Stab des Hermes
Zlodej Apolónovho stáda|Thief of Apollo's Herd|Dieb von Apollons Herde
Krok mimo čas|Step Outside Time|Schritt aus der Zeit
Smaragdová doska|Emerald Tablet|Smaragdtafel
Oko mesiaca|Eye of the Moon|Auge des Mondes
Slová stvorenia|Words of Creation|Worte der Schöpfung
Štyridsaťdva kníh|Forty-Two Books|Zweiundvierzig Bücher
Roh hojnosti|Horn of Plenty|Füllhorn
Nite Moír|Threads of the Moirai|Fäden der Moiren
Palamédove kocky|Dice of Palamedes|Würfel des Palamedes
Hra bohov|Game of the Gods|Spiel der Götter
Hlad Sachmet|Hunger of Sekhmet|Hunger der Sachmet
Štít bohyne Neity|Shield of Neith|Schild der Neith
Perzeov let|Flight of Perseus|Flug des Perseus
Tretí Hermes|Thrice-Great Hermes|Hermes Trismegistos
Hádanka sfingy|Riddle of the Sphinx|Rätsel der Sphinx
Prekročený Rubikon|Crossed Rubicon|Überschrittener Rubikon
Immortal|Immortal|Immortal
Posledný úsvit Ra|Last Dawn of Ra|Letzte Dämmerung des Ra
Slnko malo jedno náhradné. Toto je ono.|The sun had one spare. This is it.|Die Sonne hatte einen Ersatz. Das ist er.
dážď úlomkov slnka|a rain of sun fragments|ein Regen aus Sonnensplittern
Rozsudok Jupitera|Verdict of Jupiter|Urteil des Jupiter
Odvolanie sa podáva hromu.|Appeals are to be filed with the thunder.|Berufung ist beim Donner einzulegen.
súd bleskov|a judgement of lightning|ein Gericht der Blitze
Hodina Kronova|Hour of Cronus|Stunde des Kronos
Zjedol vlastné deti. Zbraň si nechal na potom.|He ate his own children. He saved the weapon for later.|Er fraß seine eigenen Kinder. Die Waffe hob er sich für später auf.
zem puká do ôsmich strán|the ground cracks in eight directions|der Boden reißt in acht Richtungen auf
Osirisovo srdce|Heart of Osiris|Herz des Osiris
Skladali ho zo štrnástich kusov. Návod sa stratil.|He was put together from fourteen pieces. The instructions were lost.|Er wurde aus vierzehn Teilen zusammengesetzt. Die Anleitung ging verloren.
povolanie piatich súdených|the summoning of five of the judged|die Beschwörung von fünf Gerichteten
Maják z Alexandrie|Lighthouse of Alexandria|Leuchtturm von Alexandria
Siedmy div sveta. Prvý, čo strieľa.|The seventh wonder of the world. The first one that shoots.|Das siebte Weltwunder. Das erste, das schießt.
maják, ktorý páli na nepriateľov|a lighthouse that fires at enemies|ein Leuchtturm, der auf Feinde feuert
Tretie oko Hora|Third Eye of Horus|Drittes Auge des Horus
Dve oči mu nestačili. Jedno aj tak stratil.|Two eyes were not enough for him. He lost one anyway.|Zwei Augen reichten ihm nicht. Eines verlor er ohnehin.
sedem sokolích striel|seven falcon bolts|sieben Falkengeschosse
Koža nemejského leva|Hide of the Nemean Lion|Fell des Nemeischen Löwen
Lev ju nosil lepšie. Raz.|The lion wore it better. Once.|Der Löwe trug es besser. Einmal.
dupnutie, pred ktorým kľakajú hory|a stomp that brings mountains to their knees|ein Stampfen, vor dem Berge niederknien
Rúcho Fénixa|Robe of the Phoenix|Gewand des Phönix
Prať pri tisíc stupňoch.|Wash at a thousand degrees.|Bei tausend Grad waschen.
dážď žeravého popola|a rain of glowing ash|ein Regen aus glühender Asche
Päste Herkula|Fists of Hercules|Fäuste des Herkules
Dvanásť úloh má za sebou. Trinásta stojí pred tebou.|Twelve labours are done. The thirteenth stands before you.|Zwölf Aufgaben sind erledigt. Die dreizehnte steht vor dir.
päť drvivých vĺn|five crushing waves|fünf zermalmende Wellen
Merkúrove sandále|Sandals of Mercury|Sandalen des Merkur
Doručené skôr, než si objednal.|Delivered before you ordered.|Geliefert, bevor du bestellt hast.
veniec štrnástich bleskov|a ring of fourteen lightning bolts|ein Kranz aus vierzehn Blitzen
Izidina slza|Tear of Isis|Träne der Isis
Z jednej bol Níl. Toto je tá druhá.|One became the Nile. This is the other.|Aus einer wurde der Nil. Das ist die andere.
ľadová záplava, ktorá znehybní okolie|an icy flood that immobilises everything around you|eine eisige Flut, die alles ringsum erstarren lässt
Gordický uzol|Gordian Knot|Gordischer Knoten
Mečom to už skúšali. Uzol sa len zasmial.|They already tried a sword. The knot just laughed.|Mit dem Schwert wurde es schon versucht. Der Knoten lachte nur.
katastrofa podľa nálady bohov|a catastrophe to suit the mood of the gods|eine Katastrophe nach Laune der Götter
Uroboros|Ouroboros|Ouroboros
Začína sa tam, kde sa končí. Preto sa nekončí.|It begins where it ends. That is why it never ends.|Er beginnt dort, wo er endet. Darum endet er nie.
had, ktorý zje celé okolie|a serpent that devours everything around you|eine Schlange, die alles ringsum verschlingt
Pečať Plutona|Seal of Pluto|Siegel des Pluto
Mŕtvi platia vždy načas.|The dead always pay on time.|Die Toten zahlen immer pünktlich.
zástup dvanástich duší|a host of twelve souls|eine Schar von zwölf Seelen
Červená žiara znamená predmet triedy Immortal. Padá až v Novej hre+ a nesie dve až štyri pasívne schopnosti. Vlastnosti s hviezdičkou sú o polovicu silnejšie.|A red glow marks an Immortal item. It drops only in New Game+ and carries two to four passive abilities. Properties with a star are half again as strong.|Ein rotes Leuchten kennzeichnet einen Gegenstand der Klasse Immortal. Er fällt erst im Neuen Spiel+ und trägt zwei bis vier passive Fähigkeiten. Eigenschaften mit Stern sind um die Hälfte stärker.
Najprv sa nauč túto schopnosť.|Learn this skill first.|Erlerne zuerst diese Fähigkeit.
Najprv odomkni predchádzajúci uzol.|Unlock the previous node first.|Schalte zuerst den vorherigen Knoten frei.
Schopnosť musí mať úroveň {0}.|The skill must be level {0}.|Die Fähigkeit muss Stufe {0} haben.
V tomto strome treba mať najprv {0} bodov.|Spend {0} points in this tree first.|Investiere zuerst {0} Punkte in diesen Baum.
Málo bodov majstrovstva: treba {0}, máš {1}.|Not enough mastery points: need {0}, have {1}.|Zu wenig Meisterschaftspunkte: {0} nötig, {1} vorhanden.
body schopností|skill points|Fähigkeitspunkte
body majstrovstva|mastery points|Meisterschaftspunkte
{0} bod majstrovstva|{0} mastery point|{0} Meisterschaftspunkt
{0} body majstrovstva|{0} mastery points|{0} Meisterschaftspunkte
{0} bodov majstrovstva|{0} mastery points|{0} Meisterschaftspunkte
Body v strome:|Points in tree:|Punkte im Baum:
Vrátiť body|Refund points|Punkte zurück
Body tohto stromu sú opäť voľné|The points of this tree are free again|Die Punkte dieses Baums sind wieder frei
Vylepšenie podoby|Form upgrade|Formverbesserung
Podoba: naraz platí iba jedna|Form: only one active at a time|Form: nur eine zugleich aktiv
Živel: naraz platí iba jeden|Element: only one active at a time|Element: nur eines zugleich aktiv
Vrchol stromu|Tree capstone|Baumkrone
Pasívka|Passive|Passiv
stupeň|rank|Rang
Ďalší stupeň:|Next rank:|Nächster Rang:
Aktívne|Active|Aktiv
Odomknuté, ale vypnuté|Unlocked but switched off|Freigeschaltet, aber aus
Klik: vypnúť|Click: switch off|Klick: ausschalten
Klik: zapnúť|Click: switch on|Klick: einschalten
Živly|Elements|Elemente
platí jeden|one active|eines aktiv
platia všetky|all active|alle aktiv
Pasívky|Passives|Passive
Aktívna|Active|Aktiv
Vypnutá|Off|Aus
Aktívny|Active|Aktiv
Odomknuté|Unlocked|Freigeschaltet
Úroveň schopnosti|Skill level|Fähigkeitsstufe
Ťahaj myšou: posun · Koliesko: priblíženie|Drag: move · Wheel: zoom|Ziehen: bewegen · Mausrad: Zoom
Celá obloha|Whole sky|Ganzer Himmel
Na stred|Centre|Zur Mitte
Oddialiť|Zoom out|Verkleinern
Priblížiť|Zoom in|Vergrößern
Vrchol súhvezdia|Constellation peak|Gipfel des Sternbilds
Nekonečná hviezda|Endless star|Endloser Stern
spolu|total|gesamt
Za každý bod sa bonus pripočíta znova.|Each point adds the bonus again.|Jeder Punkt gibt den Bonus erneut.
Najvyšší stupeň|Highest rank|Höchster Rang
Klik: ďalší stupeň|Click: next rank|Klick: nächster Rang
Hviezd na ceste sem: {0}|Stars on the way here: {0}|Sterne bis hierher: {0}
Odobrať|Remove|Entfernen
Spí|Asleep|Ruht
Nemáš dosť zlata, treba {0} zl.|Not enough gold, you need {0}.|Nicht genug Gold, du brauchst {0}.
Najprv odober ďalšie vylepšenie tejto podoby.|Remove this form's next upgrade first.|Entferne zuerst die nächste Verbesserung dieser Form.
Odomknutý vrchol potrebuje v strome {0} bodov. Najprv odober vrchol.|The unlocked capstone needs {0} points in the tree. Remove the capstone first.|Die freigeschaltete Baumkrone braucht {0} Punkte im Baum. Entferne zuerst die Baumkrone.
Prvá úroveň tejto schopnosti je základ, odobrať sa nedá.|The first level of this skill is basic and cannot be removed.|Die erste Stufe dieser Fähigkeit gehört zur Grundausstattung und lässt sich nicht entfernen.
Túto schopnosť ešte nemáš naučenú.|You have not learned this skill yet.|Du hast diese Fähigkeit noch nicht erlernt.
Najprv odober body v strome tejto schopnosti.|Remove the points in this skill's tree first.|Entferne zuerst die Punkte im Baum dieser Fähigkeit.
Odoberie jednu úroveň a vráti bod schopností ({0} zl.).|Removes one level and returns a skill point ({0} gold).|Entfernt eine Stufe und gibt einen Fähigkeitspunkt zurück ({0} Gold).
Dostupné od úrovne postavy {0}.|Available from character level {0}.|Verfügbar ab Charakterstufe {0}.
Schopnosť má najvyššiu úroveň.|This skill is at its highest level.|Diese Fähigkeit hat die höchste Stufe.
Nemáš voľný bod schopností.|You have no free skill point.|Du hast keinen freien Fähigkeitspunkt.
V tomto strome nemáš žiadne body.|You have no points in this tree.|Du hast keine Punkte in diesem Baum.
Pravý klik: odobrať bod ({0} zl.)|Right click: remove point ({0} gold)|Rechtsklick: Punkt entfernen ({0} Gold)
Pravý klik: odobrať hviezdu ({0} zl.)|Right click: remove star ({0} gold)|Rechtsklick: Stern entfernen ({0} Gold)
Pravý klik: odobrať ({0} zl.)|Right click: remove ({0} gold)|Rechtsklick: entfernen ({0} Gold)
Spí: treba celkovú úroveň schopnosti {0}, máš {1}.|Asleep: needs total skill level {0}, you have {1}.|Ruht: braucht Gesamtstufe {0}, du hast {1}.
Ťahaj myšou: posun · Koliesko: priblíženie · Pravý klik: odobrať bod|Drag: move · Wheel: zoom · Right click: remove point|Ziehen: bewegen · Mausrad: Zoom · Rechtsklick: Punkt entfernen
Ešte nemáš čo zabudnúť.|There is nothing to forget yet.|Es gibt noch nichts zu verlernen.
Vráti všetky hviezdy, body schopností aj body majstrovstva.|Returns all stars, skill points and mastery points.|Gibt alle Sterne, Fähigkeits- und Meisterschaftspunkte zurück.
Odobrať sa nedá, odpojili by sa ďalšie hviezdy: {0}.|Cannot be removed, other stars would be cut off: {0}.|Nicht entfernbar, weitere Sterne würden abgetrennt: {0}.
Zaspí vrchol stromu: {0} ({1})|Capstone falls asleep: {0} ({1})|Baumkrone ruht dann: {0} ({1})
Zaspí živel: {0} ({1})|Element falls asleep: {0} ({1})|Element ruht dann: {0} ({1})
Bonus ku všetkým schopnostiam|Bonus to all skills|Bonus auf alle Fähigkeiten
Projektily navyše|Extra projectiles|Zusätzliche Geschosse
{0}: vrchol stromu zaspal, treba úroveň {1}|{0}: capstone fell asleep, level {1} needed|{0}: Baumkrone ruht, Stufe {1} nötig
{0}: živel zaspal, treba úroveň {1}|{0}: element fell asleep, level {1} needed|{0}: Element ruht, Stufe {1} nötig
`.trim().split('\n')) { const p = l.split('|'); SLOVA[p[0]] = [p[1], p[2]]; }
