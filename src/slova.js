// created by Samuel 24.12.2026
// edited by Samuel 31.12.2026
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
Klik: zložiť · Ťahaj: preniesť inam|Click: take off · Drag: move elsewhere|Klick: ablegen · Ziehen: verschieben
Inventár je plný|Inventory is full|Inventar voll
esencie|essence|Essenz
Nasadiť najlepšie|Equip best|Bestes anlegen
Zoradiť|Sort|Sortieren
Predať obyčajné a magické|Sell common and magic|Gewöhnliches und Magisches verkaufen
Rozobrať obyčajné a magické|Salvage common and magic|Gewöhnliches und Magisches zerlegen
Klik: predať · Pravý klik: nasadiť|Click: sell · Right click: equip|Klick: verkaufen · Rechtsklick: anlegen
Klik: do dielne · Pravý klik: rozobrať|Click: place in the smithy · Right click: salvage|Klick: in die Schmiede legen · Rechtsklick: zerlegen
Klik: uložiť do truhlice|Click: store in the chest|Klick: in die Truhe legen
Klik: nasadiť · Ťahaj: do zvoleného miesta · Pravý klik: zahodiť|Click: equip · Drag: to a chosen slot · Right click: drop|Klick: anlegen · Ziehen: auf einen gewählten Platz · Rechtsklick: wegwerfen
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
Rany boli silnejšie.|You succumbed to your wounds.|Du bist deinen Wunden erlegen.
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
Tento oheň ešte nie. Teraz je na rade oheň {0}.|Not this fire yet. The fire of {0} comes next.|Dieses Feuer noch nicht. Als nächstes ist das Feuer {0} an der Reihe.
Tento oheň ešte nie je na rade. Poradie prezradia stély.|This fire is not next. The steles reveal the order.|Dieses Feuer ist noch nicht an der Reihe. Die Stelen verraten die Reihenfolge.
Zapáľ ohne duší ({0}/3). Teraz je na rade oheň {1}.|Light the soul fires ({0}/3). The fire of {1} comes next.|Entzünde die Seelenfeuer ({0}/3). Als nächstes ist das Feuer {1} an der Reihe.
Hlasy postáv|Character voices|Stimmen der Figuren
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
Hudba a zvuky vznikli priamo pre túto hru, len zvuky meteoritu, okien, výstroja a mincí sú zložené z voľných nahrávok z OpenGameArt.|The music and sounds were made for this game; only the meteor, window, gear and coin sounds are put together from free recordings on OpenGameArt.|Musik und Klänge entstanden für dieses Spiel, nur die Klänge des Meteors, der Fenster, der Ausrüstung und der Münzen sind aus freien Aufnahmen von OpenGameArt zusammengesetzt.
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
Porozprávaj sa s kňažkou, potom choď po čiare na mapke. Mapu ostrova otvoríš klávesom Tab.|Talk to the priestess, then follow the line on the minimap. Press Tab for the island map.|Sprich mit der Priesterin und folge dann der Linie auf der Minikarte. Mit Tab öffnest du die Inselkarte.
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
Toto bola zlá cesta.|You chose the wrong path.|Du hast den falschen Weg gewählt.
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
Živly na povel. Krehké telo, no kúzla menia bojisko na popol.|Master of the elements. Fragile, but the spells turn the battlefield to ash.|Herr der Elemente. Zerbrechlich, doch die Zauber verwandeln das Schlachtfeld in Asche.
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
Hnev|Fury|Zorn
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
Čo za bláhovosť... Saturn už je hore... Už zjedol... Olymp...|Fool... Saturn is already up there... He has eaten... Olympus...|Narr... Saturn ist längst oben... Er hat... den Olymp... gefressen...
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
Vitaj doma. Všetci sem raz prídu, len ty sa nevieš dočkať.|Welcome home. Everyone comes here one day, you are merely impatient.|Willkommen zu Hause. Alle kommen einmal her, du bist nur ungeduldig.
Brána... ostáva... otvorená...|The gate... stays... open...|Das Tor... bleibt... offen...
Neviditeľná prilba|Invisible Helm|Unsichtbarer Helm
Bohatstvo hlbín|Riches of the Deep|Reichtum der Tiefe
Pán duší|Lord of Souls|Herr der Seelen
Ruky zo Styxu|Hands from the Styx|Hände aus dem Styx
Tri hlavy Kerbera|Three Heads of Cerberus|Drei Köpfe des Kerberos
Zeus|Zeus|Zeus
Vládca hromu|Ruler of Thunder|Herrscher des Donners
Smrteľná krv na Olympe! Titani padli za menej!|A mortal on Olympus! Titans fell for less!|Ein Sterblicher auf dem Olymp! Titanen fielen für weniger!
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
Každú bránu na tvojej ceste som ti otvoril ja. Aj tú jeho. Odpusť mi to, alebo zomri.|I opened every gate you walked through. Even his. Forgive me for it, or die.|Jedes Tor, durch das du gingst, habe ich dir geöffnet. Auch seines. Vergib mir, oder stirb.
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
Zjedol som vlastné deti. Zjem aj hodinu tvojho narodenia.|I ate my own children. I will eat the hour you were born in too.|Ich habe meine eigenen Kinder gefressen. Auch die Stunde deiner Geburt werde ich fressen.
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
Ianus drží kľúče od každej brány na tvojej ceste. Vrátane tej, za ktorou bol väznený Saturn.|Janus holds the keys to every gate you have walked through. Including the one that imprisoned Saturn.|Janus hält die Schlüssel zu jedem Tor, durch das du gegangen bist. Auch zu jenem, hinter dem Saturn gefangen war.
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
Púšť bez vody je za tebou a tvoj tieň sa neskracuje. Takže je to pravda: máš v sebe Iskru. Sobek zaplavil dolné brehy. V jeho svätyni sú tri Pečate času. Rozbi ich, inak ho nezraníš.|You crossed the desert without water and your shadow does not shorten. So it is true: the Spark is in you. Sobek has flooded the lower banks. There are three Seals of Time in his sanctuary. Break them, or you cannot wound him.|Du hast die Wüste ohne Wasser durchquert, und dein Schatten wird nicht kürzer. Also ist es wahr: Du trägst den Funken in dir. Sobek hat die unteren Ufer überflutet. In seinem Heiligtum gibt es drei Siegel der Zeit. Zerbrich sie, sonst kannst du ihn nicht verwunden.
Voda klesá, videla som to z terasy. Teraz sa však hýbu hroby. Anubis váži srdcia živých. Choď, kým sa nedostane k môjmu.|The water is falling, I saw it from the terrace. But now the tombs are moving. Anubis is weighing the hearts of the living. Go, before he gets to mine.|Das Wasser sinkt, ich sah es von der Terrasse. Doch nun bewegen sich die Gräber. Anubis wiegt die Herzen der Lebenden. Geh, bevor er zu meinem kommt.
Anubis bol najláskavejší z nich. Pamätaj si ho takého. Sachmet láskavá nebola nikdy, ani pred Prachom. Neukazuj jej chrbát.|Anubis was the kindest of them. Remember him that way. Sekhmet was never kind, not even before the Dust. Don't turn your back on her.|Anubis war der gütigste von ihnen. Behalte ihn so in Erinnerung. Sachmet war niemals gütig, auch vor dem Staub nicht. Kehr ihr nicht den Rücken zu.
Deväťdesiat dní bez noci. Deti už nevedia, čo sú hviezdy. Ra nie je zlý, len vystrašený. Boh, ktorý sa bojí, je však horší než ten, ktorý zúri.|Ninety days without night. The children no longer know what stars are. Ra is not evil, only afraid. But a god who is afraid is worse than one who rages.|Neunzig Tage ohne Nacht. Die Kinder wissen nicht mehr, was Sterne sind. Ra ist nicht böse, nur verängstigt. Doch ein Gott, der sich fürchtet, ist schlimmer als einer, der wütet.
Ostal Sutech. Prach mu netreba, zradil by nás aj bez neho. Ale práve on vie, kto Saturna pustil. Vypáč to z neho.|Set remains. He needs no Dust, he would betray us without it. But he is the one who knows who set Saturn free. Make him tell you.|Bleibt noch Seth. Er braucht keinen Staub, er würde uns auch so verraten. Aber gerade er weiß, wer Saturn freigelassen hat. Hol es aus ihm heraus.
Meškáš tridsať rokov. Nevadí, víno je aspoň lepšie. More zobralo prístav a Poseidón v ňom chodí po uliciach. Hľadá svoje detstvo.|You are thirty years late. Never mind, at least the wine has improved. The sea has taken the harbour and Poseidon walks its streets. He is looking for his childhood.|Du kommst dreißig Jahre zu spät. Macht nichts, der Wein ist wenigstens besser geworden. Das Meer hat den Hafen genommen, und Poseidon geht durch seine Straßen. Er sucht seine Kindheit.
Počula som, že more dýcha. Dobre. V lese za Delfami stojí Hekaté na každej križovatke naraz. Neodpovedaj, keď ťa osloví menom.|I heard the sea is breathing. Good. In the forest beyond Delphi, Hecate stands at every crossroads at once. Don't answer when she calls you by name.|Ich hörte, das Meer atmet. Gut. Im Wald hinter Delphi steht Hekate an jedem Kreuzweg zugleich. Antworte nicht, wenn sie dich beim Namen ruft.
Hekaté mi kedysi držala lampáš. Hore na Akropole je to horšie: Aténa vypočítala, že ľudstvo prehrá, a tak ho chce poraziť prvá.|Hecate once held a lantern for me. Up on the Acropolis it is worse: Athena has calculated that humankind will lose, so she wants to defeat it first.|Hekate hielt mir einst die Laterne. Oben auf der Akropolis ist es schlimmer: Athene hat berechnet, dass die Menschheit verlieren wird, und will sie deshalb als Erste besiegen.
Pre Aténu budem plakať neskôr. Hádova brána je otvorená dokorán a mŕtvi si pýtajú cestu domov. Zíď dolu. Neobzeraj sa.|I will weep for Athena later. The gate of Hades stands wide open and the dead are asking the way home. Go down. Don't look back.|Um Athene weine ich später. Das Tor des Hades steht weit offen, und die Toten fragen nach dem Heimweg. Steig hinab. Sieh dich nicht um.
Zostup do Hádu aj návrat sú za tebou. To zvládli štyria a jeden z nich sa obzrel. Zostáva Zeus. Je to syn, ktorý raz už otca porazil. Preto ho Saturn zlomil prvého.|You went to Hades and came back. Four have managed that, and one of them looked back. Zeus remains. He is the son who once defeated his father. That is why Saturn broke him first.|Du warst im Hades und bist zurückgekehrt. Das schafften vier, und einer davon sah sich um. Bleibt Zeus. Er ist der Sohn, der den Vater schon einmal besiegte. Darum hat Saturn ihn als Ersten gebrochen.
Čítala som o tebe v knihe, ktorú som spálila. Vulcanus kuje pre Saturna zuby. Áno, zuby. Pompeje za to zaplatili. Zastav výheň.|I read about you in a book I burned. Vulcan is forging teeth for Saturn. Yes, teeth. Pompeii paid for it. Stop the forge.|Ich las über dich in einem Buch, das ich verbrannt habe. Vulcanus schmiedet Zähne für Saturn. Ja, Zähne. Pompeji hat dafür bezahlt. Halte die Esse an.
Kladivo stíchlo. Diana loví v háji pri Nemi všetko, čo má tep. Ty ho máš hlasný.|The hammer has fallen silent. In the grove at Nemi, Diana hunts everything with a pulse. Yours is loud.|Der Hammer schweigt. Diana jagt im Hain bei Nemi alles, was einen Puls hat. Deiner ist laut.
Teraz pravda, ktorej sa nikto nepotešil. Saturna väznila brána a každú bránu stráži Ianus. Otvoril ju sám. Choď na Fórum a opýtaj sa ho prečo.|Now a truth that pleased no one. A gate imprisoned Saturn, and every gate is kept by Janus. He opened it himself. Go to the Forum and ask him why.|Jetzt eine Wahrheit, über die sich niemand freute. Ein Tor hielt Saturn gefangen, und jedes Tor bewacht Janus. Er hat es selbst geöffnet. Geh zum Forum und frag ihn, warum.
Ianus videl budúcnosť, kde Saturn umrie, len ak ho niekto pustí von. Takže ťa vlastne poslal on. Medzi tebou a trónom už stojí iba Mars. Dav ho miluje.|Janus saw a future in which Saturn dies only if someone lets him out. So it was he who sent you. Only Mars now stands between you and the throne. The crowd loves him.|Janus sah eine Zukunft, in der Saturn nur stirbt, wenn ihn jemand freilässt. Also hat eigentlich er dich geschickt. Zwischen dir und dem Thron steht nur noch Mars. Die Menge liebt ihn.
Mars padol v stoji, ako chcel. Teraz už len on. Saturn ti ponúkne čas: roky a stratených blízkych. Neber si ani minútu.|Mars died on his feet, as he wished. Now only one is left. Saturn will offer you time: years, the people you have lost. Do not take even a minute.|Mars fiel im Stehen, wie er es wollte. Jetzt nur noch er. Saturn wird dir Zeit anbieten: Jahre, Menschen, die du verloren hast. Nimm nicht einmal eine Minute.
Počuješ? Zvony v meste bijú rôzne hodiny. Nikto ich nezladil. Znamená to, že čas zasa patrí všetkým.|Do you hear it? The bells in the city strike different hours. No one has set them. It means that time belongs to everyone again.|Hörst du? Die Glocken der Stadt schlagen verschiedene Stunden. Niemand hat sie gestellt. Das heißt, die Zeit gehört wieder allen.
Saturn sa rozsypal na piesok a každé zrnko bolo niečí deň.|Saturn crumbled into sand, and every grain was someone's day.|Saturn zerfiel zu Sand, und jedes Korn war jemandes Tag.
V Heliopolise po deväťdesiatich dňoch zapadlo slnko. V Delfách sa Pýthia prvýkrát netušila, čo bude zajtra, a smiala sa. V Ríme nikto nič nezbadal, ako to v Ríme býva.|In Heliopolis the sun set after ninety days. In Delphi the Pythia, for the first time, had no idea what tomorrow would bring, and she laughed. In Rome no one noticed anything, as is usual in Rome.|In Heliopolis ging nach neunzig Tagen die Sonne unter. In Delphi ahnte die Pythia zum ersten Mal nicht, was morgen sein würde, und lachte. In Rom bemerkte niemand etwas, wie es in Rom so ist.
Iskra v tebe dohorela. Ostal po nej obyčajný tep. Bije presne raz za sekundu.|The Spark in you burned out. It left behind an ordinary heartbeat. It beats exactly once a second.|Der Funke in dir ist verglüht. Geblieben ist ein gewöhnlicher Herzschlag. Er schlägt genau einmal pro Sekunde.
Ďakujeme za hranie.|Thank you for playing.|Danke fürs Spielen.
Úskok (medzerník) ťa na okamih urobí nezraniteľným. Preskoč ním rázové vlny.|Dodging (space bar) makes you invulnerable for a moment. Use it to leap over shockwaves.|Ausweichen (Leertaste) macht dich kurz unverwundbar. Überspringe damit Druckwellen.
Oranžové plochy na zemi ukazujú, kam dopadne úder.|Orange areas on the ground show where a blow will land.|Orangefarbene Flächen am Boden zeigen, wo ein Schlag landet.
Schopnosti na úrovni 5, 10 a 15 získajú vylepšenie. Na úrovni 20 sa premenia na vrcholnú formu.|Skills gain an upgrade at levels 5, 10 and 15. At level 20 they turn into their ultimate form.|Fähigkeiten werden auf Stufe 5, 10 und 15 verbessert. Auf Stufe 20 erreichen sie ihre höchste Form.
Kováč vie predmet vylepšiť aj prekovať jeho vlastnosti.|The smith can upgrade an item and reforge its properties.|Der Schmied kann Gegenstände verbessern und ihre Eigenschaften umschmieden.
Klávesa T otvorí portál do mesta. Po návrate pokračuješ z toho istého miesta.|T opens a portal to town. When you return, you continue where you left off.|Mit T öffnest du ein Portal in die Stadt. Danach machst du dort weiter, wo du aufgehört hast.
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
Úhyb|Dodged|Ausgewichen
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
Zem pod letiacim šípom zamrzne a v celej jeho dráhe z nej vyrazia ľadové hroty.|The ground freezes beneath the flying arrow and ice spikes burst from it along its whole path.|Der Boden unter dem fliegenden Pfeil gefriert, und entlang seiner ganzen Bahn brechen Eisspitzen hervor.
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
Doručené ešte pred objednávkou.|Delivered before you ordered.|Geliefert, bevor du bestellt hast.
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
Obchodník|Merchant|Händler
Kováč|Smith|Schmied
Ohnisko: oddýchnuť si|Campfire: take a rest|Lagerfeuer: ausruhen
Oddych padol dobre. Do táborov sa vrátili nepriatelia.|You have rested. The enemies have returned to their camps.|Du hast dich ausgeruht. Die Feinde sind in ihre Lager zurückgekehrt.
Rybárska osada|Fishing hamlet|Fischerweiler
Set-Maat|Set-Maat|Set-Maat
Karavána pri skale|Caravan by the Rock|Karawane am Felsen
Men-Nefer|Men-Nefer|Men-Nefer
Posledný oheň|The Last Fire|Das letzte Feuer
ibisa|the Ibis|des Ibis
šakala|the Jackal|des Schakals
kobry|the Cobra|der Kobra
sokola|the Falcon|des Falken
Anubisova hrobka je otvorená!|The Tomb of Anubis is open!|Das Grab des Anubis ist offen!
Bronzové zrkadlo|Bronze Mirror|Bronzespiegel
Brána Anubisovej hrobky je zamknutá. Kľúč nesie jeho strážca.|The gate of Anubis' tomb is locked. Its keeper carries the key.|Das Tor zum Grab des Anubis ist verschlossen. Sein Wächter trägt den Schlüssel.
Brána Anubisovej hrobky|Gate of the Tomb of Anubis|Tor zum Grab des Anubis
Brána Krvavej levice|Gate of the Blood Lioness|Tor der Blutlöwin
Brána do kraja {0} sa otvorila!|The gate to {0} has opened!|Das Tor nach {0} hat sich geöffnet!
Brána do kraja {0}|Gate to {0}|Tor nach {0}
Brána sa otvorí, až padne {0}.|The gate will open once {0} falls.|Das Tor öffnet sich, wenn {0} fällt.
Bránu drží kamenný preklad na dvoch pilieroch. Zbor ich!|A stone lintel on two pillars holds the gate. Tear them down!|Ein steinerner Sturz auf zwei Pfeilern hält das Tor. Reiße sie ein!
Cesta je otvorená|The way is open|Der Weg ist offen
Duše strážia cestu. Zapáľ tri ohne v správnom poradí.|Souls guard the way. Light the three fires in the right order.|Seelen bewachen den Weg. Entzünde die drei Feuer in der richtigen Reihenfolge.
Hrobka ožila: toto je strážca kľúča!|The tomb stirs: this is the keeper of the key!|Das Grab erwacht: Dies ist der Hüter des Schlüssels!
Hrobka so znakom {0}|Tomb with the sign of {0}|Grab mit dem Zeichen {0}
Hrádza k Sobekovmu chrámu|Causeway to the Temple of Sobek|Damm zum Tempel des Sobek
Na pobreží Červenej púšte sa prebudila Veľká brána!|The Great Gate has awoken on the shore of the Red Desert!|An der Küste der Roten Wüste ist das Große Tor erwacht!
Kliatba povolila. Udri do piliera!|The curse has weakened. Strike the pillar!|Der Fluch lässt nach. Schlag auf den Pfeiler!
Koleso zaškrípalo. Ešte posledné otočenie!|The wheel creaks. One last turn!|Das Rad knarrt. Noch eine letzte Drehung!
Lúč dopadol na ďalšie zrkadlo ({0}/3)|The beam reached the next mirror ({0}/3)|Der Strahl trifft den nächsten Spiegel ({0}/3)
Máš Kľúč Anubisovej hrobky!|You have the Key of Anubis' Tomb!|Du hast den Schlüssel zum Grab des Anubis!
Máš kľúč. Otvor Anubisovu hrobku|You have the key. Open the Tomb of Anubis|Du hast den Schlüssel. Öffne das Grab des Anubis
Na stéle: „Oheň {0} horí skôr ako oheň {1}.“|The stele reads: “The fire of {0} burns before the fire of {1}.”|Auf der Stele: „Das Feuer {0} brennt vor dem Feuer {1}.“
Na stéle: „Oheň {0} nikdy nehorí ako prvý.“|The stele reads: “The fire of {0} never burns first.”|Auf der Stele: „Das Feuer {0} brennt niemals als erstes.“
Na stéle: „Strážca kľúča nespí pod znakom {0}.“|The stele reads: “The keeper of the key does not sleep under the sign of {0}.”|Auf der Stele: „Der Hüter des Schlüssels schläft nicht unter dem Zeichen {0}.“
Najprv poraz strážcu kľúča|Defeat the keeper of the key first|Besiege zuerst den Hüter des Schlüssels
Najprv ubráň práve zapálený oheň|First defend the fire you just lit|Verteidige zuerst das eben entzündete Feuer
Natoč zrkadlá tak, aby slnečný lúč dopadol na pečať ({0}/3)|Turn the mirrors so the sunbeam strikes the seal ({0}/3)|Drehe die Spiegel, bis der Sonnenstrahl das Siegel trifft ({0}/3)
Nosný pilier|Support Pillar|Stützpfeiler
Nájdi kľúč v jednej zo štyroch hrobiek. Stély poradia, v ktorej nie je|Find the key in one of the four tombs. The steles tell where it is not|Finde den Schlüssel in einem der vier Gräber. Die Stelen verraten, wo er nicht ist
Nájdi strážcu kľúča. Nespí pod znakom: {0}|Find the keeper of the key. Not under the sign of: {0}|Finde den Hüter des Schlüssels. Nicht unter dem Zeichen: {0}
Oheň duší horí ({0}/3)|A soul fire is burning ({0}/3)|Ein Seelenfeuer brennt ({0}/3)
Oheň {0}|Fire of {0}|Feuer {0}
Ohne duší horia. Cesta k Sutechovi je voľná!|The soul fires are burning. The way to Set is open!|Die Seelenfeuer brennen. Der Weg zu Seth ist frei!
Otoč tri stavidlové kolesá, nech voda klesne ({0}/3)|Turn the three sluice wheels to lower the water ({0}/3)|Drehe die drei Schleusenräder, damit das Wasser sinkt ({0}/3)
Pečať Slnečnej pyramídy|Seal of the Sun Pyramid|Siegel der Sonnenpyramide
Pečať horí: {0} %. Ubráň sa!|The seal is burning: {0}%. Hold your ground!|Das Siegel brennt: {0} %. Halte stand!
Pečať praská! Poslední strážcovia sa vrhajú na lúč.|The seal is cracking! The last guardians rush the beam.|Das Siegel bricht! Die letzten Wächter stürzen sich auf den Strahl.
Pečať roztaví len sústredený slnečný lúč. Natoč zrkadlá.|Only a focused sunbeam can melt the seal. Turn the mirrors.|Nur ein gebündelter Sonnenstrahl schmilzt das Siegel. Drehe die Spiegel.
Pečať sa rozhorela! Ubráň sa, kým neprehorí.|The seal has caught fire! Survive until it burns through.|Das Siegel hat Feuer gefangen! Halte durch, bis es durchgebrannt ist.
Pilier chráni kliatba – poraz jeho strážcov|A curse protects the pillar – defeat its guardians|Ein Fluch schützt den Pfeiler – besiege seine Wächter
Pilier puká! Kým žijú jeho strážcovia, chráni ho kliatba.|The pillar is cracking! A curse protects it while its guardians live.|Der Pfeiler bekommt Risse! Solange seine Wächter leben, schützt ihn ein Fluch.
Pilier sa zrútil ({0}/2)|A pillar has collapsed ({0}/2)|Ein Pfeiler ist eingestürzt ({0}/2)
Plameň sa chytá… ubráň ho!|The flame is catching… defend it!|Die Flamme greift um sich … verteidige sie!
Poraz strážcu kľúča|Defeat the keeper of the key|Besiege den Hüter des Schlüssels
Preklad spadol a rozdrvil bránu!|The lintel fell and crushed the gate!|Der Sturz ist gefallen und hat das Tor zermalmt!
Prázdna hrobka! Zo stien lezú strážcovia|An empty tomb! Guardians crawl from the walls|Ein leeres Grab! Wächter kriechen aus den Wänden
Rachot pilierov privolal stráž!|The din of the pillars has drawn the guard!|Das Dröhnen der Pfeiler hat die Wache gerufen!
Silný zásah ťa prerušil|A heavy blow interrupted you|Ein schwerer Treffer hat dich unterbrochen
Slnečný lúč prepálil pečať pyramídy!|The sunbeam has burned through the pyramid's seal!|Der Sonnenstrahl hat das Siegel der Pyramide durchgebrannt!
Stará stéla|Old Stele|Alte Stele
Stavidlo povolilo ({0}/3)|A sluice has given way ({0}/3)|Eine Schleuse hat nachgegeben ({0}/3)
Stavidlové koleso|Sluice Wheel|Schleusenrad
Strážca kľúča sa kryje za svojou strážou – najprv ju pobi!|The keeper of the key hides behind the guard – cut them down first!|Der Hüter des Schlüssels verschanzt sich hinter seiner Wache – erschlage sie zuerst!
Strážca kľúča stratil ochranu!|The keeper of the key has lost its protection!|Der Hüter des Schlüssels hat seinen Schutz verloren!
Strážca kľúča|Keeper of the Key|Hüter des Schlüssels
Strážcovia ohňa ti nedovolia priblížiť plameň|The guardians of the fire will not let you bring the flame|Die Wächter des Feuers lassen dich die Flamme nicht heranbringen
Stráže hrobky ti nedovolia otvoriť ju|The tomb guards will not let you open it|Die Grabwächter lassen dich das Grab nicht öffnen
Stráže ti nedovolia točiť kolesom|The guards will not let you turn the wheel|Die Wachen lassen dich das Rad nicht drehen
Veľká brána spí. Prebudí ju až pád boha Sutecha.|The Great Gate sleeps. Only the fall of the god Set will wake it.|Das Große Tor schläft. Erst der Sturz des Gottes Seth wird es wecken.
Veľká brána|Great Gate|Das Große Tor
Voda opadla a z Nílu sa vynorila hrádza k Sobekovmu chrámu!|The water has fallen and the causeway to Sobek's temple rises from the Nile!|Das Wasser ist gesunken, und der Damm zum Tempel des Sobek taucht aus dem Nil auf!
Voda zaplavila hrádzu. Stavidlá otvoria tri kolesá.|Water has flooded the causeway. Three wheels open the sluices.|Wasser hat den Damm überflutet. Drei Räder öffnen die Schleusen.
Zapáľ tri ohne duší v správnom poradí ({0}/3). Poradie prezradia stély ({1}/3)|Light the three soul fires in the right order ({0}/3). The steles reveal it ({1}/3)|Entzünde die drei Seelenfeuer in der richtigen Reihenfolge ({0}/3). Die Stelen verraten sie ({1}/3)
Zbor dva nosné piliere: {0} % a {1} %|Tear down both support pillars: {0}% and {1}%|Reiße beide Stützpfeiler ein: {0} % und {1} %
Zlé poradie! Ohne zhasli a duše zaútočili.|Wrong order! The fires went out and the souls attack.|Falsche Reihenfolge! Die Feuer sind erloschen und die Seelen greifen an.
Útoč na pilier, kým nepadne|Attack the pillar until it falls|Greife den Pfeiler an, bis er fällt
Šum vody prebudil strážcov stavidla!|The rushing water has woken the sluice guardians!|Das Rauschen des Wassers hat die Schleusenwächter geweckt!
Tia, matka|Tia, a mother|Tia, eine Mutter
Nech ťa Níl obíde suchou nohou.|May the Nile leave your feet dry.|Möge der Nil deine Füße trocken lassen.
Menna, pisár|Menna, the scribe|Menna, der Schreiber
Píšem si všetko. Inak by som do večera zabudol, čo bolo ráno.|I write everything down. Otherwise by evening I would forget the morning.|Ich schreibe alles auf. Sonst hätte ich abends den Morgen vergessen.
Sitre, tkáčka|Sitre, the weaver|Sitre, die Weberin
Plátno nepočká, ani keď sa bohovia bláznia.|Linen will not wait, even when the gods go mad.|Das Leinen wartet nicht, auch wenn die Götter verrücktspielen.
Huy, voňavkár|Huy, the perfumer|Huy, der Salbenmischer
Myrha, ľalia, santal. Dnes so zľavou pre hrdinov.|Myrrh, lily, sandalwood. Today with a discount for heroes.|Myrrhe, Lilie, Sandelholz. Heute mit Rabatt für Helden.
Paser, strážnik|Paser, the watchman|Paser, der Wächter
Drž sa na hrádzi. Krokodíly dnes nevyberajú.|Stay on the dyke. The crocodiles are not picky today.|Bleib auf dem Damm. Die Krokodile sind heute nicht wählerisch.
Meri, rybár|Meri, the fisherman|Meri, der Fischer
Ryba berie, keď je ticho. Tak šepkaj ešte tichšie.|Fish bite when you keep quiet. So be quiet more quietly.|Fische beißen, wenn man schweigt. Also schweig leiser.
Nechet, roľník|Nekhet, the farmer|Nechet, der Bauer
Pole čaká na vodu a voda nevie, kedy má odísť.|The field waits for water, and the water does not know when to leave.|Das Feld wartet auf Wasser, und das Wasser weiß nicht, wann es gehen soll.
Amenemhat, pisár hrobov|Amenemhat, scribe of the tombs|Amenemhat, Schreiber der Gräber
Mŕtvi majú lepšiu pamäť než živí. Preto ich čítam.|The dead remember better than the living. That is why I read them.|Die Toten erinnern sich besser als die Lebenden. Deshalb lese ich sie.
Nubi, balzamovač|Nubi, the embalmer|Nubi, der Einbalsamierer
Neboj sa zápachu. Po týždni si ho prestaneš všímať.|Never mind the smell. After a week you stop noticing it.|Stör dich nicht am Geruch. Nach einer Woche merkst du ihn nicht mehr.
Henutsen, vdova|Henutsen, a widow|Henutsen, eine Witwe
Môj muž staval hroby pre kráľov. Sám žiadny nedostal.|My husband built tombs for kings. He never got one of his own.|Mein Mann baute Gräber für Könige. Er selbst bekam keines.
Kamose, vodca karavány|Kamose, caravan master|Kamose, Karawanenführer
Ťavy cítia krv skôr než ja. Dnes sú nervózne.|The camels smell blood before I do. Today they are restless.|Die Kamele riechen Blut vor mir. Heute sind sie unruhig.
Baket, pivovarníčka|Baket, the brewer|Baket, die Brauerin
Dobré pivo potrebuje čas. Toho je teraz akosi málo.|Good beer needs time. There seems to be little of it lately.|Gutes Bier braucht Zeit. Davon gibt es gerade irgendwie wenig.
Teti, vodonoška|Teti, the water carrier|Teti, die Wasserträgerin
Napi sa, kým je voda ešte chladná.|Drink while the water is still cool.|Trink, solange das Wasser noch kühl ist.
Nofret, dievča|Nofret, a young girl|Nofret, ein Mädchen
Aké sú hviezdy? Vraj ich je viac než zrniek piesku.|What are stars like? They say there are more of them than grains of sand.|Wie sind Sterne? Es soll mehr davon geben als Sandkörner.
Ipuy, kňaz slnka|Ipuy, priest of the sun|Ipuy, Priester der Sonne
Modlím sa za západ slnka. Za to ma ešte pred rokom vyhnali z chrámu.|I pray for sunset. A year ago that would have got me thrown out of the temple.|Ich bete um den Sonnenuntergang. Vor einem Jahr hätte man mich dafür aus dem Tempel gejagt.
Hori, správca sýpky|Hori, keeper of the granary|Hori, Verwalter des Kornspeichers
Zrna je dosť. Len nikto nevie, na koľko dní.|There is grain enough. Only nobody knows for how many days.|Korn ist genug da. Nur weiß niemand, für wie viele Tage.
Ramose, veterán|Ramose, a veteran|Ramose, ein Veteran
Ďalej už nie sú cesty. Len piesok a to, čo v ňom čaká.|There are no roads past here. Only sand and what waits in it.|Weiter gibt es keine Wege. Nur Sand und das, was darin wartet.
Yuya, strážkyňa ohňa|Yuya, keeper of the fire|Yuya, Hüterin des Feuers
Kým horí oheň, sme ešte niekto.|While the fire burns, we are still somebody.|Solange das Feuer brennt, sind wir noch jemand.
Ipi, stratený chlapec|Ipi, a lost boy|Ipi, ein verirrter Junge
Už sa do tŕstia nevrátim. Sľubujem.|I will never go into the reeds again. Promise.|Ich gehe nie wieder ins Schilf. Versprochen.
Neb, prieskumník|Neb, the scout|Neb, der Späher
Ticho v piesku je dobré ticho. Teraz to už viem.|A silent desert is a good silence. I know that now.|Stille im Sand ist gute Stille. Das weiß ich jetzt.
Chlapec v tŕstí|The Boy in the Reeds|Der Junge im Schilf
Môj Ipi šiel ráno po tŕstie a nevrátil sa. Stráž hovorí, že voda ho vzala.|My Ipi went to cut reeds this morning and never came back. The watch says the water took him.|Mein Ipi ging heute früh Schilf holen und kam nicht zurück. Die Wache sagt, das Wasser hat ihn geholt.
Ja tomu neverím. Vie plávať lepšie než chodiť. Nájdi ho, prosím.|I do not believe it. He swam before he could walk. Find him, please.|Ich glaube das nicht. Er schwimmt besser, als er läuft. Finde ihn, bitte.
Stále nič? Hľadaj tam, kde tŕstie rastie najvyššie.|Not found him yet? Look where the reeds grow tallest.|Hast du ihn noch nicht gefunden? Such dort, wo das Schilf am höchsten steht.
Je doma. Špinavý, hladný a celý. Vezmi si toto, patrilo jeho otcovi.|He is home. Filthy, hungry and whole. Take this, it was his father's.|Er ist daheim. Dreckig, hungrig und heil. Nimm das, es gehörte seinem Vater.
Nájdi Ipiho a odožeň od neho skarabeov.|Find Ipi and drive the scarabs away from him.|Finde Ipi und vertreibe die Skarabäen um ihn herum.
Sedím tu od rána. Vždy keď sa pohnem, chrobáky zašuštia.|I have been sitting here since morning. Every time I move, the beetles rustle.|Ich sitze seit dem Morgen hier. Sobald ich mich rühre, raschelt es von Käfern.
Cestu domov už trafím. Povedz mame, že tŕstie mám!|I can find my way home now. Tell mother I got the reeds!|Den Heimweg finde ich jetzt. Sag Mama, dass ich das Schilf habe!
Mesto, ktoré zabúda|The City That Forgets|Die Stadt, die vergisst
Pekár dnes nevedel, ako sa volá. Včera tkáčka zabudla na vlastnú dcéru.|The baker did not know his own name today. Yesterday the weaver forgot her own daughter.|Der Bäcker wusste heute seinen Namen nicht. Gestern vergaß die Weberin ihre eigene Tochter.
Toto nie je staroba, je to Prach. Niekto ho nosí medzi ľudí. Vypytuj sa a zisti kto.|This is not old age, it is the Dust. Someone is carrying it among the people. Ask around and find out who.|Das ist nicht das Alter, das ist der Staub. Jemand trägt ihn unter die Leute. Frag herum und finde heraus, wer.
Ešte vieš, po čo ideš? Žartujem. Dúfam.|You have not forgotten what you went for? I am joking. I hope.|Hast du vergessen, weshalb du losgezogen bist? Ein Scherz. Hoffe ich.
Sitre práve volala dcéru menom. Zapíšem si tento deň, aby sme ho nestratili ani my.|Sitre just called her daughter by name. I will write this day down, so we do not lose it too.|Sitre hat eben ihre Tochter beim Namen gerufen. Ich schreibe diesen Tag auf, damit wir ihn nicht auch verlieren.
Vypočuj tkáčku Sitre.|Question Sitre the weaver.|Befrage die Weberin Sitre.
Meno mojej dcéry? Mala som ho na jazyku.|My daughter's name? I had it on the tip of my tongue.|Der Name meiner Tochter? Er lag mir auf der Zunge.
Pamätám len vôňu. Sladkú, ako nová masť od voňavkára.|All I remember is a scent. Sweet, like the perfumer's new ointment.|Ich erinnere mich nur an einen Duft. Süß, wie die neue Salbe vom Salbenmischer.
Vypočuj strážnika Pasera.|Question Paser the watchman.|Befrage den Wächter Paser.
V noci som nikoho cudzieho nevidel.|I saw no strangers in the night.|Nachts habe ich keinen Fremden gesehen.
Iba Huy vykladal nové džbány. Tvrdil, že ich vylovil z rieky.|Only Huy, unloading new jars. He said he had fished them out of the river.|Nur Huy, der neue Krüge ablud. Er sagte, er habe sie aus dem Fluss gefischt.
Opýtaj sa voňavkára Huya na džbány.|Ask Huy the perfumer about the jars.|Frag den Salbenmischer Huy nach den Krügen.
Ten prášok? Našiel som ho na brehu, krásne sa leskne. Dal som ho do mastí.|That powder? I found it on the bank, it glitters so prettily. I put it in my ointments.|Das Pulver? Ich fand es am Ufer, es glitzert so schön. Ich habe es in die Salben gemischt.
Zvyšok som schoval za mestom, aby ho neukradli. Nič zlé som nechcel.|The rest I hid outside the city so no one would steal it. I meant no harm.|Den Rest habe ich vor der Stadt versteckt, damit ihn niemand stiehlt. Ich wollte nichts Böses.
Rozbi džbán s Prachom, ktorý Huy ukryl.|Smash the jar of Dust that Huy hid.|Zerschlage den Krug mit Staub, den Huy versteckt hat.
Džbán s Prachom|Jar of Dust|Krug mit Staub
Matka hadov|Mother of Serpents|Die Schlangenmutter
Niečo mi trhá siete a žerie úlovok aj s košom. Volajú ju Mehit a je stará ako prievoz.|Something tears my nets and eats the catch, basket and all. They call her Mehit, and she is as old as the ferry.|Etwas zerreißt meine Netze und frisst den Fang samt Korb. Man nennt sie Mehit, und sie ist so alt wie die Fähre.
Kopije sa od nej odrážajú. Skús to ty.|Spears bounce off her. You try.|Speere prallen an ihr ab. Versuch du es.
Mehit sa stále plazí. Dnes ráno zmizol ďalší kôš.|Mehit still crawls. Another basket vanished this morning.|Mehit kriecht noch immer. Heute früh ist wieder ein Korb verschwunden.
Aj s mláďatami? Tak preto žrala za desiatich. Na, toto som kedysi vytiahol zo siete.|Young ones too? So that is why she ate for ten. Here, I once pulled this out of my net.|Samt Jungen? Deshalb hat sie für zehn gefressen. Hier, das habe ich einmal aus dem Netz gezogen.
Ulov obrovskú kobru Mehit.|Hunt down Mehit, the giant cobra.|Erlege Mehit, die riesige Kobra.
Mehit, matka hadov|Mehit, Mother of Serpents|Mehit, die Schlangenmutter
Z piesku sa hrnie jej znáška!|Her brood bursts out of the sand!|Ihre Brut bricht aus dem Sand!
Posledná čistá studňa|The Last Clean Well|Der letzte reine Brunnen
Táto studňa jediná ešte nepáchne riekou. Mŕtvi ju chcú zasypať.|This well alone does not stink of the river yet. The dead want to bury it.|Nur dieser Brunnen riecht noch nicht nach dem Fluss. Die Toten wollen ihn zuschütten.
Postav sa k nej a nepusť ich. Keď zažneš lampu, prídu.|Stand by it and do not let them through. When you light the lamp, they will come.|Stell dich davor und lass sie nicht durch. Wenn du die Lampe anzündest, kommen sie.
Studňa čaká. Zažni lampu, až budeš chcieť.|The well is waiting. Light the lamp when you are ready.|Der Brunnen wartet. Zünde die Lampe an, wenn du bereit bist.
Voda je čistá. Dnes večer sa celá osada napije a nikto na nič nezabudne.|The water is clean. Tonight the whole hamlet will drink and no one will forget a thing.|Das Wasser ist rein. Heute Abend trinkt das ganze Dorf, und niemand vergisst etwas.
Ubráň studňu pred tromi vlnami.|Defend the well against three waves.|Verteidige den Brunnen gegen drei Wellen.
Studňa: zažni lampu|Well: light the lamp|Brunnen: Lampe anzünden
Srdcový skarabeus|The Heart Scarab|Der Herzskarabäus
Vykrádači otvorili hrob môjho muža. Vzali mu srdcového skarabea.|Robbers opened my husband's grave. They took his heart scarab.|Räuber haben das Grab meines Mannes geöffnet. Sie haben seinen Herzskarabäus genommen.
Bez neho pred Anubisom neobstojí. Prines mi ho.|Without it he cannot stand before Anubis. Bring it to me.|Ohne ihn besteht er nicht vor Anubis. Bring ihn mir.
Skarabeus je zelený kameň veľký ako dlaň. Nemôžeš si ho pomýliť.|The scarab is a green stone the size of your palm. You cannot mistake it.|Der Skarabäus ist ein grüner Stein, so groß wie eine Handfläche. Man kann ihn nicht verwechseln.
Nájdi skrýšu vykrádačov hrobov.|Find the grave robbers' stash.|Finde das Versteck der Grabräuber.
Skrýša vykrádačov|Robbers' stash|Räuberversteck
Poraď sa s Amenemhatom a rozhodni o skarabeovi.|Consult Amenemhat and decide what happens to the scarab.|Berate dich mit Amenemhat und entscheide über den Skarabäus.
To je on. Henutsen ho chce predať, to viem. Nemá z čoho žiť.|That is the one. Henutsen means to sell it, I know. She has nothing to live on.|Das ist er. Henutsen will ihn verkaufen, das weiß ich. Sie hat nichts zum Leben.
Ak ho vrátim do hrobu, muž obstojí pred váhami. Ak jej ho dáš, deti budú jesť. Vyber.|If I return it to the grave, her husband will pass the scales. If you give it to her, the children will eat. Choose.|Lege ich ihn ins Grab zurück, besteht ihr Mann vor der Waage. Gibst du ihn ihr, haben die Kinder zu essen. Wähle.
Dať skarabea vdove|Give the scarab to the widow|Den Skarabäus der Witwe geben
Živí pred mŕtvymi. Dúfam, že Anubis to vidí rovnako.|The living before the dead. I hope Anubis sees it the same way.|Die Lebenden vor den Toten. Ich hoffe, Anubis sieht das auch so.
Kúpim zrno na celý rok. Odpusť mi, manžel môj. Vezmi si svoj podiel.|I will buy grain for a whole year. Forgive me, my husband. Take your share.|Ich kaufe Korn für ein ganzes Jahr. Vergib mir, mein Mann. Nimm deinen Anteil.
Vrátiť skarabea do hrobu|Return the scarab to the grave|Den Skarabäus ins Grab zurücklegen
Uložím ho na hruď vlastnou rukou. Vdove pošlem zrno zo svojej dávky.|I will lay it on his chest with my own hand. The widow will get grain from my ration.|Ich lege ihn ihm eigenhändig auf die Brust. Der Witwe schicke ich Korn von meiner Ration.
Snívalo sa mi o ňom. Stál pri váhach a usmieval sa. Ďakujem ti.|I dreamed of him. He stood by the scales, smiling. Thank you.|Ich habe von ihm geträumt. Er stand an der Waage und lächelte. Ich danke dir.
Pisárova skrýša|The Scribe's Cache|Das Versteck des Schreibers
Môj učiteľ ukryl svoju poslednú knihu a cestu k nej vytesal do stél.|My teacher hid his last book and carved the way to it into steles.|Mein Lehrer hat sein letztes Buch versteckt und den Weg dorthin in Stelen gemeißelt.
Sám tam nedôjdem. Choď od nápisu k nápisu.|I cannot make it there myself. Go from inscription to inscription.|Allein komme ich nicht dorthin. Geh von Inschrift zu Inschrift.
Stély sa čítajú po poradí. Jedna ukazuje na druhú.|The steles are read in order. One points to the next.|Die Stelen liest man der Reihe nach. Eine weist zur nächsten.
Jeho rukopis... Píše, že Saturnovi ktosi otvoril bránu. Vezmi si, čo ležalo pri knihe.|His handwriting... He writes that someone opened a gate for Saturn. Take what lay beside the book.|Seine Handschrift ... Er schreibt, jemand habe Saturn ein Tor geöffnet. Nimm, was bei dem Buch lag.
Prečítaj prvú stélu.|Read the first stele.|Lies die erste Stele.
Stéla s nápisom|Inscribed stele|Beschriftete Stele
„Stojím chrbtom k rieke. Hľadaj môjho brata, ktorý vidí slnko vychádzať.“|“I stand with my back to the river. Seek my brother who sees the sun rise.”|„Ich kehre dem Fluss den Rücken. Such meinen Bruder, der die Sonne aufgehen sieht.“
Nájdi a prečítaj druhú stélu.|Find and read the second stele.|Finde und lies die zweite Stele.
„Vidím ráno, ale nie večer. Tretí z nás stráži tam, kde šakaly spia.“|“I see morning but never evening. The third of us keeps watch where the jackals sleep.”|„Ich sehe den Morgen, doch nie den Abend. Der Dritte von uns wacht, wo die Schakale schlafen.“
Nájdi a prečítaj tretiu stélu.|Find and read the third stele.|Finde und lies die dritte Stele.
„Kúsok odo mňa mlčí truhla. Kto ju otvorí, zobudí tých, čo mlčali s ňou.“|“A short way from me a chest keeps silent. Whoever opens it wakes those who kept silent with it.”|„Unweit von mir schweigt eine Truhe. Wer sie öffnet, weckt jene, die mit ihr schwiegen.“
Otvor ukrytú truhlu.|Open the hidden chest.|Öffne die versteckte Truhe.
Ukrytá truhla|Hidden chest|Versteckte Truhe
Obväzy pre nepokojných|Bandages for the Restless|Binden für die Ruhelosen
Mŕtvi vstávajú zle zabalení. Kto je zle zabalený, hnevá sa.|The dead rise badly wrapped. And the badly wrapped are angry.|Die Toten stehen schlecht gewickelt auf. Und wer schlecht gewickelt ist, ist zornig.
Prines mi šesť posvätených obväzov z múmií. Napíšem na ne nové zaklínadlá a ďalší mŕtvi budú spať v pokoji.|Bring me six blessed wrappings from the mummies. I will write new spells on them, and more of the dead will sleep in peace.|Bring mir sechs geweihte Binden von den Mumien. Ich beschrifte sie mit neuen Zaubern, dann schlafen weitere Tote in Frieden.
Múmie sa potulujú po celom údolí. Obväzy nedávajú ochotne.|Mummies wander the whole valley. They do not part with their bandages willingly.|Mumien streifen durchs ganze Tal. Ihre Binden geben sie nicht freiwillig her.
Sú to tie pravé. Dnes v noci bude v údolí o niečo tichšie.|These are the right ones. The valley will be a little quieter tonight.|Das sind die richtigen. Heute Nacht wird es im Tal etwas stiller sein.
Získaj posvätené obväzy z múmií.|Take blessed bandages from the mummies.|Nimm den Mumien geweihte Binden ab.
obväz|bandage|Binde
Tábor pri studni|The Camp at the Well|Das Lager am Brunnen
Šakalí bojovníci sa usadili pri jedinej studni na ceste. Karavána nemá ako prejsť.|Jackal warriors have settled at the only well on the road. The caravan cannot get through.|Schakalkrieger haben sich am einzigen Brunnen der Strecke niedergelassen. Die Karawane kommt nicht durch.
Vyčisti ten tábor. Aj s ich náčelníkom.|Clear out that camp. Their chieftain too.|Räum das Lager aus. Samt ihrem Anführer.
Kým tam sedia, ťavy sa nepohnú.|While they sit there, the camels will not move.|Solange sie dort sitzen, rühren sich die Kamele nicht.
Ťavy už pijú. Vyber si z nákladu, patrí ti to.|The camels are drinking. Pick something from the cargo, you earned it.|Die Kamele trinken schon. Such dir etwas aus der Ladung aus, du hast es verdient.
Vyhlaď tábor šakalích bojovníkov.|Wipe out the jackal warriors' camp.|Lösche das Lager der Schakalkrieger aus.
Upuaut Zlomené kopije|Wepwawet Broken Spear|Upuaut Bruchspeer
Voda pre pastierov|Water for the Herdsmen|Wasser für die Hirten
Dvaja pastieri ležia ranení v púšti. Voda v mechu vydrží chladná len chvíľu.|Two herdsmen lie wounded in the desert. The water in the skin stays cool only a little while.|Zwei Hirten liegen verwundet in der Wüste. Das Wasser im Schlauch bleibt nur kurz kühl.
Bež k obom a vráť sa. Ak zaváhaš, začneme odznova.|Run to both and come back. If you dawdle, we start over.|Lauf zu beiden und komm zurück. Wenn du zögerst, fangen wir von vorn an.
Ideme na to? Keď sa ma opýtaš, mech naplním znova.|Ready? Just ask and I will fill the skin again.|Bereit? Frag mich, und ich fülle den Schlauch neu.
Obaja dýchajú. Bežíš rýchlejšie než zlé správy.|Both are breathing. You run faster than bad news.|Beide atmen. Du läufst schneller als schlechte Nachrichten.
Zanes vodu obom pastierom a vráť sa k Teti, kým neuplynie čas.|Take water to both herdsmen and return to Teti before time runs out.|Bring beiden Hirten Wasser und kehre zu Teti zurück, bevor die Zeit abläuft.
Ranený pastier|Wounded herdsman|Verwundeter Hirte
Červené pivo|Red Beer|Rotes Bier
Sachmet kedysi uspali pivom farby krvi. Ja ten recept poznám, chýba mi len farba.|Sekhmet was once lulled to sleep with beer the colour of blood. I know the recipe, I only lack the colour.|Sachmet wurde einst mit blutfarbenem Bier in den Schlaf gelegt. Ich kenne das Rezept, mir fehlt nur die Farbe.
Červená hlinka ležala v džbánoch po celom okolí. Pozbieraj štyri.|Jars of red ochre lie all around these parts. Gather four.|Krüge mit rotem Ocker liegen überall in der Gegend. Sammle vier.
Bez hlinky je to obyčajné pivo. Na bohyňu neplatí.|Without ochre it is just beer. That will not work on a goddess.|Ohne Ocker ist es gewöhnliches Bier. Bei einer Göttin hilft das nicht.
Krásne červené. Nechaj to prekvasiť a potom sa porozprávame o tej levici.|Beautifully red. Let it ferment, then we will talk about that lioness.|Wunderbar rot. Lass es gären, dann reden wir über die Löwin.
Pozbieraj štyri džbány červenej hlinky.|Gather four jars of red ochre.|Sammle vier Krüge mit rotem Ocker.
Džbán červenej hlinky|Jar of red ochre|Krug mit rotem Ocker
Smäd levice|The Lioness's Thirst|Der Durst der Löwin
Jej najvyššia kňažka pije krv tak ako jej pani. Kým žije, chrám neutíchne.|Her high priestess drinks blood like her mistress. While she lives, the temple will not fall silent.|Ihre Hohepriesterin trinkt Blut wie ihre Herrin. Solange sie lebt, verstummt der Tempel nicht.
Polož džbán s pivom na jej obetný kameň. Na tú vôňu príde.|Set the jar of beer on her offering stone. The smell will draw her.|Stell den Bierkrug auf ihren Opferstein. Der Duft wird sie anlocken.
Obetný kameň stojí mimo cesty. A z toho džbána radšej nepi.|The offering stone stands off the road. Do not drink from that jar yourself.|Der Opferstein steht abseits des Weges. Trink nicht selbst aus dem Krug.
Po prvý raz za mesiac je v chráme ticho. Prvý hlt z ďalšej várky patrí tebe.|For the first time in a month the temple is quiet. The first sip of the next brew is yours.|Zum ersten Mal seit einem Monat ist es still im Tempel. Der erste Schluck vom nächsten Sud gehört dir.
Polož džbán s pivom na obetný kameň.|Set the jar of beer on the offering stone.|Stell den Bierkrug auf den Opferstein.
Obetný kameň: polož džbán|Offering stone: set down the jar|Opferstein: Krug abstellen
Poraz opitú kňažku Mutemwiu.|Defeat the drunken priestess Mutemwia.|Besiege die betrunkene Priesterin Mutemwia.
Mutemwia, levia kňažka|Mutemwia, lion priestess|Mutemwia, Löwenpriesterin
Kňažka privoláva svoju svorku!|The priestess calls her pack!|Die Priesterin ruft ihr Rudel!
Hviezda pre Nofret|A Star for Nofret|Ein Stern für Nofret
Narodila som sa, keď už slnko stálo na oblohe. Nikdy som nevidela hviezdu.|I was born after the sun stopped in the sky. I have never seen a star.|Ich wurde geboren, als die Sonne schon stillstand. Ich habe noch nie einen Stern gesehen.
Kňaz Ipuy vraví, že z hviezdneho skla by jednu vyrobil. Prinesieš štyri črepy?|Priest Ipuy says he could make one out of star glass. Will you bring four shards?|Der Priester Ipuy sagt, aus Sternenglas könne er einen machen. Bringst du vier Scherben?
Sklo nosia v sebe sochy a kňazi. Ja počkám, mne sa deň nekončí.|The statues and priests carry the glass inside them. I will wait, my day never ends.|Die Statuen und Priester tragen das Glas in sich. Ich warte, mein Tag endet ja nie.
Toľko ich je! A tá jedna bliká na mňa. Toto je môj poklad, vezmi si ho ty.|So many of them! And that one is twinkling at me. This is my treasure, you have it.|So viele! Und der eine blinkt mir zu. Das ist mein Schatz, nimm du ihn.
Získaj črepy hviezdneho skla zo sôch ušebti a kňazov chaosu.|Take shards of star glass from ushabti statues and chaos priests.|Gewinne Sternenglasscherben von Uschebti-Statuen und Chaospriestern.
črep skla|glass shard|Glasscherbe
Zanes črepy kňazovi Ipuymu.|Take the shards to priest Ipuy.|Bring die Scherben zum Priester Ipuy.
Hviezdne sklo! Videl som ho naposledy ako novic.|Star glass! I last saw it when I was a novice.|Sternenglas! Das habe ich zuletzt als Novize gesehen.
Vybrúsim z neho zrkadielko. Keď sa doň pozrie v tieni, uvidí nočnú oblohu. Odnes jej ho.|I will grind it into a little mirror. When she looks into it in the shade, she will see the night sky. Take it to her.|Ich schleife daraus einen kleinen Spiegel. Schaut sie im Schatten hinein, sieht sie den Nachthimmel. Bring ihn ihr.
Zlodeji tieňa|Shadow Thieves|Die Schattendiebe
Kňazi chaosu zbierajú tiene do nádob, aby noc nemala z čoho vzniknúť.|The chaos priests are gathering shadows into jars, so that night has nothing to be made of.|Die Chaospriester sammeln Schatten in Gefäße, damit die Nacht aus nichts entstehen kann.
Majú tábor za mestom. Rozbi ho.|They have a camp outside the town. Break it up.|Sie haben ein Lager vor der Stadt. Zerschlag es.
Bez tieňa niet chládku a bez chládku niet noci.|No shadow, no cool. No cool, no night.|Ohne Schatten keine Kühle, und ohne Kühle keine Nacht.
Pozri, pod stenou je tieň. Malý, ale náš. Slnko ho už nevyženie.|Look, there is shade under the wall. Small, but ours. The sun will not drive it off again.|Schau, unter der Mauer liegt Schatten. Klein, aber unser. Die Sonne vertreibt ihn nicht mehr.
Znič tábor kňazov, ktorí lovia tiene.|Destroy the camp of the shadow-catching priests.|Vernichte das Lager der schattenfangenden Priester.
Seth-herchepšef, lapač tieňov|Sethherkhepeshef, Catcher of Shadows|Sethherchepeschef, der Schattenfänger
List pre veterána|A Letter for the Veteran|Ein Brief für den Veteranen
Ramose slúžil s mojím otcom. Jeho syn odišiel so zásobami do Duatu a nevrátil sa.|Ramose served with my father. His son took supplies into the Duat and never returned.|Ramose diente mit meinem Vater. Sein Sohn brachte Vorräte in die Duat und kam nicht zurück.
Zanes mu tento list. Sedí v poslednom tábore za Červenou púšťou.|Take him this letter. He sits in the last camp, out in the Red Desert.|Bring ihm diesen Brief. Er sitzt im letzten Lager in der Roten Wüste.
Ramose je za púšťou. Cesta tam sa ti otvorí, keď padne Ra.|Ramose is out in the desert. The way there opens when Ra falls.|Ramose ist draußen in der Wüste. Der Weg dorthin öffnet sich, wenn Ra fällt.
Ak pôjdeš okolo sýpky, pozdrav Horiho. Povedz mu, že to miesto si raz prídem obsadiť.|If you pass the granary, greet Hori for me. Tell him that one day I will come and take that place.|Kommst du am Kornspeicher vorbei, grüß Hori von mir. Sag ihm, eines Tages komme ich und nehme den Platz ein.
Doruč list veteránovi Ramosemu v poslednom tábore (Červená púšť Duatu).|Deliver the letter to the veteran Ramose in the last camp (Red Desert of the Duat).|Überbringe den Brief dem Veteranen Ramose im letzten Lager (Rote Wüste der Duat).
List od Horiho? Prečítaj mi ho, oči mi piesok zjedol.|A letter from Hori? Read it to me, the sand has eaten my eyes.|Ein Brief von Hori? Lies ihn mir vor, der Sand hat meine Augen zerfressen.
Píše, že mi stále drží miesto pri sýpke... Dobrý chlapec. Na, za tú dlhú cestu.|He writes he is still keeping a place for me at the granary... Good lad. Here, for the long walk.|Er schreibt, er halte mir noch immer einen Platz am Speicher frei ... Guter Junge. Hier, für den weiten Weg.
Kde leží môj syn|Where My Son Lies|Wo mein Sohn liegt
Syn sa nevráti, to viem. Ale bez hrobu bude blúdiť.|My son will not come back, I know that. But without a grave he will wander.|Mein Sohn kommt nicht zurück, das weiß ich. Aber ohne Grab wird er umherirren.
Nájdi jeho kosti a potom popros Yuyu, nech mu zapáli oheň.|Find his bones, then ask Yuya to light a fire for him.|Finde seine Gebeine und bitte dann Yuya, ihm ein Feuer zu entzünden.
Hľadaj jeho štít. Mal na ňom namaľovanú modrú rybu.|Look for his shield. He had a blue fish painted on it.|Such seinen Schild. Er hatte einen blauen Fisch darauf gemalt.
Dym som videl aj odtiaľto. Toto som mu chcel dať, keď sa vráti. Teraz je to tvoje.|I saw the smoke from here. I meant to give him this when he came home. Now it is yours.|Den Rauch habe ich bis hierher gesehen. Das wollte ich ihm geben, wenn er heimkehrt. Jetzt gehört es dir.
Nájdi v púšti kosti Ramoseho syna.|Find the bones of Ramose's son in the desert.|Finde in der Wüste die Gebeine von Ramoses Sohn.
Kosti vojaka|A soldier's bones|Gebeine eines Soldaten
Popros Yuyu o pohrebný oheň.|Ask Yuya for a funeral fire.|Bitte Yuya um ein Totenfeuer.
Jeho meno? Pachom. Vyslovím ho do plameňa, aby si ho Duat zapamätal.|His name? Pakhom. I will speak it into the flame, so that the Duat remembers it.|Sein Name? Pachom. Ich spreche ihn in die Flamme, damit die Duat ihn behält.
Hotovo. Dym ide rovno hore. Povedz to otcovi.|It is done. The smoke rises straight. Tell his father.|Es ist getan. Der Rauch steigt gerade auf. Sag es seinem Vater.
Hlas v piesku|The Voice in the Sand|Die Stimme im Sand
Náš prieskumník Neb chodí na nočné hliadky sám. Teraz ho ktosi volá z dún mojím hlasom.|Our scout Neb walks the night watch alone. Now someone is calling him from the dunes in my voice.|Unser Späher Neb geht allein auf Nachtwache. Jetzt ruft ihn jemand mit meiner Stimme aus den Dünen.
Nič som mu nekričala. Utíš to a priveď ho.|I never called him. Silence that thing and bring him back.|Ich habe ihn nie gerufen. Bring das Ding zum Schweigen und hol ihn zurück.
Neodpovedaj hlasom, ktoré nevidíš.|Do not answer voices you cannot see.|Antworte keiner Stimme, die du nicht siehst.
Neb spí pri ohni. Prvýkrát po týždni bez noža v ruke.|Neb is asleep by the fire. For the first time in a week without a knife in his hand.|Neb schläft am Feuer. Zum ersten Mal seit einer Woche ohne Messer in der Hand.
Nájdi a umlč to, čo napodobňuje hlasy.|Find and silence whatever is mimicking voices.|Finde, was die Stimmen nachahmt, und bring es zum Schweigen.
Ozvena, čo kradne hlasy|The Voice-Stealing Echo|Das Stimmen stehlende Echo
Ozvena sa rozpadá na mnoho hlasov!|The Echo breaks apart into many voices!|Das Echo zerfällt in viele Stimmen!
Nájdi prieskumníka Neba a ubráň ho.|Find the scout Neb and protect him.|Finde den Späher Neb und beschütze ihn.
Nie si len hlas? Povedz niečo, čo by piesok nevymyslel.|Are you more than a voice? Say something the sand could not make up.|Bist du mehr als eine Stimme? Sag etwas, das der Sand sich nicht ausdenken könnte.
Dobre. Počkaj, zbieram si luk a vraciam sa do tábora.|Good. Hold on, I will grab my bow and head back to camp.|Gut. Warte, ich hole meinen Bogen und gehe zurück ins Lager.
Najprv odožeň stráž|Drive off the guards first|Vertreibe zuerst die Wachen
Lampa horí. Prichádzajú!|The lamp is lit. Here they come!|Die Lampe brennt. Sie kommen!
Obrana zlyhala. Zažni lampu znova.|The defence failed. Light the lamp again.|Die Verteidigung ist gescheitert. Zünde die Lampe erneut an.
Príliš neskoro. Vypýtaj si od Teti nový mech.|Too slow. Ask Teti for a fresh waterskin.|Zu spät. Lass dir von Teti einen neuen Schlauch geben.
Inventár aj truhlica sú plné. Uvoľni si miesto a príď znova.|Your inventory and stash are both full. Make room and come back.|Inventar und Truhe sind voll. Schaff Platz und komm wieder.
Inventár je plný, predmet čaká v truhlici.|Your inventory is full, the item is waiting in your stash.|Dein Inventar ist voll, der Gegenstand liegt in der Truhe.
Vráť sa za odmenou: {0}|Return for your reward: {0}|Hol dir deine Belohnung: {0}
ostáva {0}|{0} left|noch {0}
Prejdi Veľkou bránou na pobreží Červenej púšte Duatu.|Pass through the Great Gate on the shore of the Red Desert of the Duat.|Durchschreite das Große Tor an der Küste der Roten Wüste der Duat.
Poraz: {0}|Defeat: {0}|Besiege: {0}
Úloha pokračuje: {0}|Quest updated: {0}|Aufgabe geht weiter: {0}
Splnené: {0}. Vráť sa za odmenou.|Done: {0}. Return for your reward.|Erfüllt: {0}. Hol dir die Belohnung.
Nová úloha: {0}|New quest: {0}|Neue Aufgabe: {0}
Čas beží: {0} s|The clock is running: {0} s|Die Zeit läuft: {0} s
Napojených: {0}/{1}|Given water: {0}/{1}|Versorgt: {0}/{1}
{0}: {1}/{2}|{0}: {1}/{2}|{0}: {1}/{2}
Úloha dokončená: {0}|Quest complete: {0}|Aufgabe abgeschlossen: {0}
Zbohom|Farewell|Leb wohl
Prevziať odmenu|Claim reward|Belohnung nehmen
Neskôr|Later|Später
Prijať|Accept|Annehmen
Odmietnuť|Decline|Ablehnen
Ešte premyslím|Let me think|Ich überlege noch
Vydrž|Hold on|Halt durch
Choď|Go|Geh
Bežím|Running|Ich laufe
Vyraziť|Set off|Loslaufen
Obaja sa napili. Teraz späť!|Both have had water. Now get back!|Beide haben getrunken. Jetzt zurück!
Pozor, ešte sú tu! Zbav sa ich.|Watch out, they are still here! Get rid of them.|Vorsicht, sie sind noch da! Beseitige sie.
Ešte čakajú! Bež!|They are still waiting! Run!|Sie warten noch! Lauf!
Skúsenosti: {0}|Experience: {0}|Erfahrung: {0}
Predmet pre tvoju triedu (úroveň {0}), aspoň vzácny.|An item for your class (level {0}), rare or better.|Ein Gegenstand für deine Klasse (Stufe {0}), mindestens selten.
Šanca na legendárny predmet: {0}|Chance of a legendary item: {0}|Chance auf einen legendären Gegenstand: {0}
Odmena|Reward|Belohnung
predmet|item|Gegenstand
Nasadiť|Equip|Anlegen
Nechať v inventári|Keep in inventory|Im Inventar behalten
Ukázať úlohy|Show quests|Aufgaben anzeigen
Úlohy|Quests|Aufgaben
Skryť úlohy|Hide quests|Aufgaben ausblenden
Denník|Journal|Tagebuch
Denník úloh|Quest journal|Aufgabentagebuch
Hlavná úloha|Main quest|Hauptaufgabe
Sleduje sa|Tracked|Wird verfolgt
Sledovať|Track|Verfolgen
Aktívne úlohy|Active quests|Aktive Aufgaben
Ľudia so značkou ! majú pre teba prácu.|People marked with ! have work for you.|Leute mit einem ! haben Arbeit für dich.
Zadáva: {0}|Given by: {0}|Auftraggeber: {0}
Dokončené úlohy|Completed quests|Abgeschlossene Aufgaben
Cesta do Grécka|The Road to Greece|Der Weg nach Griechenland
Ohnisko tábora|Camp fire|Lagerfeuer
Iskra v tebe horí, vidím ju. Sobek zaplavil cestu k svojmu chrámu. Tri stavidlové kolesá ju vrátia zo dna rieky.|The Spark burns in you, I can see it. Sobek has drowned the road to his temple. Three sluice wheels will raise it from the riverbed.|Der Funke brennt in dir, ich sehe ihn. Sobek hat den Weg zu seinem Tempel überflutet. Drei Schleusenräder holen ihn vom Grund des Flusses zurück.
Hrobka Anubisa je zamknutá. Kľúč má strážca hrobiek a ten sa ukryl v jednej z nich. Počúvaj, čo hovoria stopy.|The tomb of Anubis is locked. The tomb keeper has the key, and he hides in one of the tombs. Listen to what the clues say.|Das Grab des Anubis ist verschlossen. Den Schlüssel hat der Grabwächter, und der versteckt sich in einem der Gräber. Höre, was die Spuren sagen.
Bránu k Sachmet nezlomíš rukami. Dva veľké piliere nesú preklad nad ňou. Zhoď ich.|You will not break Sekhmet's gate with your hands. Two great pillars carry the lintel above it. Bring them down.|Sachmets Tor brichst du nicht mit bloßen Händen. Zwei große Pfeiler tragen den Sturz darüber. Reiß sie um.
Pečať na pyramíde spáli len slnko. Natoč bronzové zrkadlá, aby si ho odovzdávali.|Only the sun can burn the seal on the pyramid. Turn the bronze mirrors so they pass it on.|Nur die Sonne verbrennt das Siegel an der Pyramide. Dreh die Bronzespiegel so, dass sie das Licht weiterreichen.
V Duate horia tri duševné ohne, ale len v správnom poradí. Pozorne čítaj, než zapáliš prvý. Za nimi čaká Sutech.|Three soul fires burn in the Duat, but only in the right order. Read carefully before you light the first. Beyond them Set is waiting.|In der Duat brennen drei Seelenfeuer, aber nur in der richtigen Reihenfolge. Lies genau, bevor du das erste entzündest. Dahinter wartet Seth.
Egypt je voľný. Na pobreží Červenej púšte sa prebudila Veľká brána. Grécko ťa čaká.|Egypt is free. The Great Gate on the shore of the Red Desert has woken. Greece is waiting for you.|Ägypten ist frei. An der Küste der Roten Wüste ist das Große Tor erwacht. Griechenland wartet auf dich.
Cesta je zatvorená. Najprv: {0}|The way is closed. First: {0}|Der Weg ist versperrt. Zuerst: {0}
Otvorená brána|Open gate|Offenes Tor
Vedľajšia úloha|Side quest|Nebenauftrag
Klik: chôdza a útok, na bránu: jej meno · Koliesko: priblíženie · Stredné tlačidlo alebo Ctrl + ťahanie: posun · Home: na hrdinu · Tab: zavrieť|Click: walk and attack, on a gate: its name · Wheel: zoom · Middle button or Ctrl + drag: pan · Home: hero · Tab: close|Klick: gehen und angreifen, auf ein Tor: sein Name · Mausrad: Zoom · Mitteltaste oder Strg + Ziehen: verschieben · Pos1: zum Helden · Tab: schließen
{0} m|{0} m|{0} m
Cieľ cesty|Destination|Wegziel
Úloha|Quest|Auftrag
Zatvorená brána|Closed gate|Verschlossenes Tor
Koliesko: priblíženie · Ťahanie: posun · Dvojklik: na hrdinu · Tab: zavrieť|Wheel: zoom · Drag: pan · Double-click: hero · Tab: close|Mausrad: Zoom · Ziehen: verschieben · Doppelklick: zum Helden · Tab: schließen
Cestovať sa dá len pri bráne|You can only travel at a gate|Reisen kannst du nur an einem Tor
Klikni na bránu na mape. Koliesko približuje, ťahaním posúvaš.|Click a gate on the map. The wheel zooms, drag to pan.|Klicke auf ein Tor auf der Karte. Mausrad zoomt, Ziehen verschiebt.
Si tu|You are here|Du bist hier
Zobraziť ostrov|Show island|Insel anzeigen
Zahalený hmlou|Shrouded in mist|Von Nebel verhüllt
Čiara k cieľu na mapke|Line to the goal on the minimap|Linie zum Ziel auf der Minikarte
Čiara k cieľu na mapke: zapnutá|Line to the goal on the minimap: on|Linie zum Ziel auf der Minikarte: an
Čiara k cieľu na mapke: vypnutá|Line to the goal on the minimap: off|Linie zum Ziel auf der Minikarte: aus
Vypnúť čiaru k cieľu (N)|Turn off the line to the goal (N)|Linie zum Ziel ausschalten (N)
Viesť ma sem čiarou na mapke|Guide me here with the minimap line|Mit der Linie auf der Minikarte hierher führen
Vypnuté|Off|Aus
Zapnuté|On|Ein
Nech ti Níl požehná!|May the Nile bless you!|Möge der Nil dich segnen!
Tohto roku voda stúpa priveľmi.|The water is rising far too much this year.|Das Wasser steigt dieses Jahr viel zu hoch.
Čerstvé datle, priamo z palmy!|Fresh dates, straight from the palm!|Frische Datteln, direkt von der Palme!
Sobek sa hnevá. Cítiš to?|Sobek is angry. Can you feel it?|Sobek zürnt. Spürst du es?
Nefret sa za teba modlí.|Nefret is praying for you.|Nefret betet für dich.
Loď z juhu dnes neprišla.|The boat from the south did not come today.|Das Schiff aus dem Süden kam heute nicht.
Chlieb a pivo, viac netreba.|Bread and beer, what more do you need.|Brot und Bier, mehr braucht man nicht.
Deti sa boja chodiť k brehu.|The children are afraid to go to the shore.|Die Kinder trauen sich nicht mehr ans Ufer.
Chrám z prístavu je nádherný pohľad.|The temple looks splendid from the harbour.|Vom Hafen aus ist der Tempel ein herrlicher Anblick.
Opatrne na krokodíly.|Watch out for the crocodiles.|Gib acht auf die Krokodile.
Mačka mi zasa zjedla rybu.|The cat has eaten my fish again.|Die Katze hat schon wieder meinen Fisch gefressen.
Šťastnú cestu!|Safe travels!|Gute Reise!
Hrobky treba dokončiť, nech sa deje čokoľvek.|The tombs must be finished, whatever happens.|Die Gräber müssen fertig werden, komme was wolle.
V noci počuť kroky spod zeme.|At night you hear footsteps under the ground.|Nachts hört man Schritte unter der Erde.
Toto veko tesám už tri mesiace.|I have been carving this lid for three months.|An diesem Deckel meißle ich seit drei Monaten.
Strážca hrobiek zmizol aj s kľúčom.|The tomb keeper vanished, key and all.|Der Grabwächter ist samt Schlüssel verschwunden.
Nesiahaj na to, farba ešte schne.|Don't touch that, the paint is still wet.|Nicht anfassen, die Farbe ist noch nass.
Anubis váži srdcia. Aj naše.|Anubis weighs hearts. Ours too.|Anubis wiegt die Herzen. Auch unsere.
Dobré dláto je nad zlato.|A good chisel is worth more than gold.|Ein guter Meißel ist mehr wert als Gold.
Faraón chce mať hrob hotový včera.|The pharaoh wants his tomb finished yesterday.|Der Pharao will sein Grab schon gestern fertig haben.
Mŕtvi majú lepšie domy ako my.|The dead have better houses than we do.|Die Toten wohnen besser als wir.
Neotvárať, čo sme raz zapečatili.|What we have sealed stays sealed.|Was einmal versiegelt ist, bleibt zu.
Prach mám aj v chlebe.|I even have dust in my bread.|Sogar im Brot habe ich Staub.
Choď so svetlom.|Go with a light.|Geh nicht ohne Licht.
Voda je dnes drahšia ako zlato.|Water is dearer than gold today.|Wasser ist heute teurer als Gold.
Ťavy sú nepokojné.|The camels are restless.|Die Kamele sind unruhig.
K chrámu levice nechoďte po zotmení.|Don't go to the lioness temple after dark.|Geht nach Sonnenuntergang nicht zum Tempel der Löwin.
Piesok zavial celú cestu.|The sand has buried the whole road.|Der Sand hat den ganzen Weg verweht.
Máme korenie z ďalekého juhu.|We have spices from the far south.|Wir haben Gewürze aus dem fernen Süden.
Pod skalou je jediný tieň na míle.|The only shade for miles is under this rock.|Unter diesem Fels liegt der einzige Schatten weit und breit.
Sachmet má stále hlad.|Sekhmet is still hungry.|Sachmet ist noch immer hungrig.
Zajtra pokračujeme, ak prežijeme.|We move on tomorrow, if we live.|Morgen ziehen wir weiter, falls wir überleben.
Pozri, aká látka! Lacno.|Look at this cloth! Cheap.|Sieh dir diesen Stoff an! Ganz billig.
Môj brat šiel k pilierom a nevrátil sa.|My brother went to the pillars and never came back.|Mein Bruder ging zu den Säulen und kam nie zurück.
Pi pomaly, mech je takmer prázdny.|Drink slowly, the skin is nearly empty.|Trink langsam, der Schlauch ist fast leer.
Nech ťa púšť ušetrí.|May the desert spare you.|Möge die Wüste dich verschonen.
Ťahaj! Kameň sa sám nepohne.|Pull! The stone won't move by itself.|Zieht! Der Stein bewegt sich nicht von allein.
Slnko nezapadlo už celé týždne.|The sun has not set for weeks.|Seit Wochen ist die Sonne nicht untergegangen.
Pyramída rastie, aj keď nechceme.|The pyramid grows even if we don't want it to.|Die Pyramide wächst, ob wir wollen oder nicht.
Sýpky sú ešte plné. Zatiaľ.|The granaries are still full. For now.|Die Speicher sind noch voll. Vorerst.
Zrkadlá kedysi viedli svetlo do brány.|The mirrors once led the light into the gate.|Einst lenkten die Spiegel das Licht ins Tor.
Ra sa na nás pozerá a nevidí nás.|Ra looks at us and does not see us.|Ra sieht uns an und sieht uns doch nicht.
Pozor na rampu, klzká je.|Careful on the ramp, it is slippery.|Vorsicht auf der Rampe, sie ist glatt.
Chrbát ma bolí od rána do rána.|My back hurts from one morning to the next.|Mein Rücken schmerzt von früh bis früh.
Kto nepracuje, nedostane pivo.|No work, no beer.|Wer nicht arbeitet, bekommt kein Bier.
Ten obelisk sme zlomili. Nevravieť nikomu.|We broke that obelisk. Tell no one.|Den Obelisken haben wir zerbrochen. Kein Wort darüber.
Tieň by som vymenil za mesačnú mzdu.|I would give a month's pay for some shade.|Für etwas Schatten gäbe ich einen Monatslohn.
Nech ti svieti mierne.|May it shine gently on you.|Möge sie dir milde scheinen.
Prikladaj, oheň nesmie zhasnúť.|Feed the fire, it must not go out.|Leg nach, das Feuer darf nicht ausgehen.
Za kruhom ohňa nič dobré nie je.|Nothing good waits beyond the ring of fire.|Jenseits des Feuerkreises wartet nichts Gutes.
Duše sa vracajú, keď fúka od východu.|The souls return when the wind blows from the east.|Die Seelen kehren zurück, wenn der Ostwind weht.
Ty tam naozaj ideš?|You are really going out there?|Du willst wirklich da hinaus?
Spím s nožom v ruke.|I sleep with a knife in my hand.|Ich schlafe mit dem Messer in der Hand.
Kedysi nás bolo tridsať.|There used to be thirty of us.|Früher waren wir dreißig.
Červený piesok sa lepí na všetko.|The red sand sticks to everything.|Der rote Sand klebt an allem.
Sutech počuje aj šepot.|Set hears even a whisper.|Seth hört selbst ein Flüstern.
Ohne treba zapáliť v správnom poradí.|The fires must be lit in the right order.|Die Feuer müssen in der richtigen Reihenfolge brennen.
Nepozeraj sa dlho do tmy.|Don't stare into the dark for long.|Starr nicht zu lange ins Dunkel.
Sadni si, kým môžeš.|Sit down while you can.|Setz dich, solange du kannst.
Hlavne sa vráť.|Come back alive.|Komm lebend zurück.
svätého skarabea|the Sacred Scarab|des heiligen Skarabäus
svätého ibisa|the Sacred Ibis|des heiligen Ibis
strážneho šakala|the Guardian Jackal|des wachenden Schakals
posvätnej kobry|the Holy Cobra|der heiligen Kobra
Stavidlové koleso (ešte {0}×)|Sluice Wheel ({0} more)|Schleusenrad (noch {0}×)
Poraz zostávajúcich strážcov|Defeat the remaining guards|Besiege die restlichen Wächter
Zapáľ tri ohne duší v správnom poradí ({0}/3). Poradie prezradia stély ({1}/2)|Light the three soul fires in the right order ({0}/3). The steles reveal the order ({1}/2)|Entzünde die drei Seelenfeuer in der richtigen Reihenfolge ({0}/3). Die Stelen verraten die Reihenfolge ({1}/2)
Klik: ukázať celý text|Click: show the whole text|Klick: ganzen Text zeigen
Vypnúť sledovanie|Stop tracking|Verfolgung beenden
Kňažka|Priestess|Priesterin
Človek s úlohou|Person with a quest|Person mit einer Aufgabe
Čaká na teba|Waiting for you|Wartet auf dich
Ukáž čepeľ. Hrdzu cítim na tri kroky.|Show me that blade. I can smell rust from three paces.|Zeig mir die Klinge. Rost rieche ich auf drei Schritt.
Dobrá oceľ sa neponáhľa. Ani ja.|Good steel is in no hurry. Neither am I.|Guter Stahl hat keine Eile. Ich auch nicht.
Prines esenciu a spravím z toho kus, na ktorý budeš pyšný.|Bring me essence and I'll make it a piece to be proud of.|Bring mir Essenz, dann mache ich daraus ein Stück, das sich sehen lässt.
Oheň je dnes poslušný. Využi to.|The fire is behaving today. Make use of it.|Das Feuer gehorcht heute. Nutze es.
Len sa pozri! Pozeranie je zadarmo.|Have a look! Looking is free.|Schau dich um! Schauen kostet nichts.
Pre teba špeciálna cena. Pre všetkých, ale pre teba najmä.|A special price for you. For everyone, but for you most of all.|Ein Sonderpreis für dich. Für alle, aber für dich besonders.
Zlato v mešci nehreje. U mňa áno.|Gold gives no warmth in your purse. In mine it does.|Gold wärmt nicht im Beutel. In meinem schon.
Dnes ráno prišiel nový tovar. Skoro celý je naozaj nový.|New goods arrived this morning. Most of them really are new.|Heute früh kam neue Ware. Fast alles davon ist wirklich neu.
Iskra v tebe svieti jasnejšie než včera.|The Spark in you shines brighter than yesterday.|Der Funke in dir leuchtet heller als gestern.
Pýtaj sa. Bohovia mlčia, ja nie.|Ask. The gods are silent, I am not.|Frag nur. Die Götter schweigen, ich nicht.
Aj najdlhšia noc má svoj úsvit.|Even the longest night has its dawn.|Auch die längste Nacht hat ihre Dämmerung.
Vedela som, že prídeš.|I knew you would come.|Ich wusste, dass du kommst.
Pozor na schody pri brehu, sú klzké.|Mind the steps by the bank, they are slippery.|Vorsicht auf den Stufen am Ufer, sie sind rutschig.
Dieťa neustrážiš. Môžeš ho len čakať.|You cannot guard a child. You can only wait for one.|Ein Kind kann man nicht bewachen. Man kann nur warten.
Ako sa píše tvoje meno? Radšej mi ho povedz dvakrát.|How do you spell your name? Better tell me twice.|Wie schreibt man deinen Namen? Sag ihn lieber zweimal.
Čo nie je zapísané, to sa nestalo.|What is not written down never happened.|Was nicht geschrieben steht, ist nie geschehen.
Tento vzor ma naučila stará mama.|My grandmother taught me this pattern.|Dieses Muster hat mir meine Großmutter beigebracht.
Červená niť je dnes vzácna.|Red thread is hard to come by these days.|Roter Faden ist heutzutage selten.
Privoňaj. Nie, z druhej strany.|Smell this. No, from the other side.|Riech mal. Nein, von der anderen Seite.
Vôňa prezradí o človeku viac než reči.|A scent says more about a person than words do.|Ein Duft verrät mehr über einen Menschen als Worte.
Zatiaľ je pokoj. Nepáči sa mi to.|Quiet so far. I don't like it.|Bisher ist alles ruhig. Das gefällt mir nicht.
Bránu zatvárame so súmrakom.|We close the gate at dusk.|Das Tor schließen wir in der Dämmerung.
Sieť treba plátať skôr, než sa roztrhne.|A net should be mended before it tears.|Ein Netz flickt man, bevor es reißt.
Dnes som chytil topánku. Aspoň bola veľká.|I caught a sandal today. At least it was a big one.|Heute habe ich eine Sandale gefangen. Wenigstens war sie groß.
Zem je dobrá. Len chrbát už nie.|The soil is good. My back is not.|Der Boden ist gut. Nur mein Rücken nicht mehr.
Keď žaby stíchnu, choď od vody preč.|When the frogs go quiet, get away from the water.|Wenn die Frösche verstummen, geh weg vom Wasser.
Každé meno na stene niekomu chýba.|Every name on the wall is missed by someone.|Jeder Name an der Wand fehlt jemandem.
Našľapuj potichu. Niektorí spia veľmi dlho.|Tread softly. Some of them have slept a long time.|Tritt leise auf. Manche schlafen schon sehr lange.
Plátno, živica, trpezlivosť. Viac netreba.|Linen, resin, patience. That is all it takes.|Leinen, Harz, Geduld. Mehr braucht es nicht.
Nikto sa mi ešte nesťažoval.|Nobody has ever complained to me.|Bei mir hat sich noch keiner beschwert.
Večer mu zapálim lampu. Vždy.|I light a lamp for him every evening. Always.|Abends zünde ich ihm eine Lampe an. Immer.
Kameň vydrží dlhšie než sľuby.|Stone lasts longer than promises.|Stein hält länger als Versprechen.
Naplň si mech, kým môžeš.|Fill your waterskin while you can.|Füll deinen Schlauch, solange du kannst.
Púšť nemá cesty. Má len spomienky na ne.|The desert has no roads. Only memories of them.|Die Wüste hat keine Wege. Nur Erinnerungen daran.
Ochutnaj. Ak ťa nezloží, je slabé.|Have a taste. If you're still standing, it's too weak.|Koste mal. Wenn es dich nicht umhaut, ist es zu schwach.
Kto pije so mnou, ten sa vráti.|Whoever drinks with me comes back.|Wer mit mir trinkt, kommt zurück.
Dve nádoby ráno, dve večer. A tak stále.|Two jars in the morning, two at night. And so it goes.|Zwei Krüge morgens, zwei abends. Und immer so weiter.
Voda si pamätá, kto si ju váži.|Water remembers who treasures it.|Wasser merkt sich, wer es schätzt.
Videla som chrobáka väčšieho než pes!|I saw a beetle bigger than a dog!|Ich habe einen Käfer gesehen, größer als ein Hund!
Keď budem veľká, vyleziem na pyramídu.|When I grow up, I'll climb the pyramid.|Wenn ich groß bin, klettere ich auf die Pyramide.
Tieň je dar. Dnes to už viem.|Shade is a gift. I know that now.|Schatten ist ein Geschenk. Heute weiß ich das.
Aj slnko by si malo niekedy oddýchnuť.|Even the sun should rest sometimes.|Auch die Sonne sollte manchmal ruhen.
Rátam zrno. Vyšlo mi zakaždým iné číslo.|I'm counting grain. I get a different number every time.|Ich zähle Korn. Jedes Mal kommt eine andere Zahl heraus.
Myši jedia lepšie než ja.|The mice eat better than I do.|Die Mäuse essen besser als ich.
Drž sa svetla a meč maj voľne v pošve.|Stay in the light and keep your sword loose in its sheath.|Bleib im Licht und lass das Schwert locker in der Scheide.
Boj neprežije ten silnejší. Prežije ho ten pozornejší.|It is not the stronger one who survives a fight. It is the more watchful.|Im Kampf überlebt nicht der Stärkere, sondern der Wachsamere.
Prilož poleno, ak ideš okolo.|Add a log if you're passing by.|Leg ein Scheit nach, wenn du vorbeikommst.
Plameň sa nakláňa. Niečo ide.|The flame is leaning. Something is coming.|Die Flamme neigt sich. Etwas kommt.
Mama hovorí, že mám domáce väzenie. Asi navždy.|Mum says I'm grounded. Probably forever.|Mama sagt, ich habe Hausarrest. Wohl für immer.
Vieš plávať? Ja veľmi dobre!|Can you swim? I'm really good at it!|Kannst du schwimmen? Ich sehr gut!
Stopy sa stáčajú na východ. Nechoď za nimi.|The tracks turn east. Don't follow them.|Die Spuren biegen nach Osten ab. Folge ihnen nicht.
Oči mi už privykli na tmu.|My eyes have grown used to the dark.|Meine Augen haben sich an die Dunkelheit gewöhnt.
Praveký krokodíl|Primeval Crocodile|Sarcosuchus
Korinna, tkáčka|Corinna the Weaver|Korinna, Weberin
Vlna sa zamotá, keď klameš. Tak hovor pravdu.|Wool tangles when you lie. So tell the truth.|Wolle verheddert sich, wenn man lügt. Also sag die Wahrheit.
Lysandros, pisár veštieb|Lysander, Scribe of Oracles|Lysandros, Orakelschreiber
Zapisujem, čo Pýthia povie. Rozumieť tomu nemusím.|I write down what the Pythia says. Nobody said I must understand it.|Ich schreibe auf, was die Pythia sagt. Verstehen muss ich es nicht.
Melitta, včelárka|Melitta the Beekeeper|Melitta, Imkerin
Včely idú spať. V poludnie. To nie je dobré znamenie.|The bees are going to sleep. At noon. That is not a good sign.|Die Bienen gehen schlafen. Am Mittag. Das ist kein gutes Zeichen.
Nikias, strážnik svätyne|Nikias, Temple Guard|Nikias, Tempelwächter
V Delfách sa zbrane neodkladajú. Už nie.|In Delphi we no longer lay down our weapons.|In Delphi legt niemand mehr die Waffen ab.
Glaukos, rybár|Glaucus the Fisherman|Glaukos, Fischer
More dýcha. Keď sa nadýchne, utekaj.|The sea breathes. When it breathes in, run.|Das Meer atmet. Wenn es einatmet, lauf.
Thaleia, sieťarka|Thalia the Net-maker|Thaleia, Netzknüpferin
Uzol, slučka, uzol. Pri tom sa nedá báť.|Knot, loop, knot. You can't be afraid while doing it.|Knoten, Schlinge, Knoten. Dabei kann man sich nicht fürchten.
Myron, uhliar|Myron the Charcoal Burner|Myron, Köhler
Dym drží les ďalej od nás. Zatiaľ.|Smoke keeps the forest away from us. For now.|Der Rauch hält den Wald von uns fern. Noch.
Ione, bylinkárka|Ione the Herbalist|Ione, Kräuterfrau
Na strach pomáha šalvia. Na Hekaté nie.|Sage helps against fear. Not against Hecate.|Salbei hilft gegen Angst. Gegen Hekate nicht.
Xenia, hrnčiarka|Xenia the Potter|Xenia, Töpferin
Každá váza raz praskne. Preto maľujem rýchlo.|Every vase cracks one day. That is why I paint fast.|Jede Vase zerbricht einmal. Darum male ich schnell.
Feidon, sochár|Pheidon the Sculptor|Pheidon, Bildhauer
Dal som im oči. Nemal som im dávať oči.|I gave them eyes. I should not have given them eyes.|Ich gab ihnen Augen. Ich hätte ihnen keine Augen geben sollen.
Diokles, učiteľ|Diocles the Teacher|Diokles, Lehrer
Pýtaj sa. Odpovede sú teraz lacné a nesprávne.|Ask questions. Answers are cheap these days, and wrong.|Stell Fragen. Antworten sind zurzeit billig und falsch.
Nestor, starý prievozník|Nestor the Old Ferryman|Nestor, alter Fährmann
Vozil som živých. Charón mŕtvych. Teraz vesluje len strach.|I ferried the living, Charon the dead. Now only fear is rowing.|Ich fuhr die Lebenden, Charon die Toten. Jetzt rudert nur die Angst.
Filina, vdova|Philina the Widow|Philina, Witwe
Každú noc počujem jeho kroky. Vždy zastanú pred dverami.|Every night I hear his steps. They always stop at the door.|Jede Nacht höre ich seine Schritte. Immer halten sie vor der Tür.
Kassia, hostinská|Cassia the Innkeeper|Kassia, Wirtin
Na strechu mi udrel blesk. Trikrát. Dnes.|Lightning struck my roof. Three times. Today.|Der Blitz schlug in mein Dach. Dreimal. Heute.
Leandros, kňaz hromu|Leander, Priest of Thunder|Leandros, Donnerpriester
Modlím sa a on neodpovedá. Kedysi aspoň zahrmelo.|I pray and he does not answer. Once there was at least thunder.|Ich bete, und er antwortet nicht. Früher hat es wenigstens gedonnert.
Filon, zvedavý chlapec|Philo, a Curious Boy|Philon, neugieriger Junge
Videl som tritóna! Mal šupiny aj na nose!|I saw a triton! It had scales even on its nose!|Ich hab einen Triton gesehen! Sogar auf der Nase hatte er Schuppen!
Timon, pastier|Timon the Shepherd|Timon, Hirte
Kozy sa vrátili samy. Mne to trvalo dlhšie.|The goats came back by themselves. I took longer.|Die Ziegen kamen allein zurück. Bei mir hat es länger gedauert.
Cornelia, matróna|Cornelia the Matron|Cornelia, Matrone
Rím prežil kráľov. Prežije aj bohov.|Rome outlived its kings. It will outlive its gods.|Rom hat die Könige überlebt. Es überlebt auch die Götter.
Varro, archivár|Varro the Archivist|Varro, Archivar
Listina zo zajtrajška. Atrament je ešte mokrý.|A document from tomorrow. The ink is still wet.|Eine Urkunde von morgen. Die Tinte ist noch feucht.
Gaius, prievozník|Gaius the Boatman|Gaius, Bootsmann
Tiber dnes tečie správnym smerom. To sa ráta.|The Tiber flows the right way today. That counts for something.|Der Tiber fließt heute in die richtige Richtung. Das zählt schon.
Brutia, stotníkova dcéra|Bruttia, the Centurion's Daughter|Bruttia, Tochter des Zenturios
Otec ma učil držať štít. Matka jazyk. Ide mi len to prvé.|Father taught me to hold a shield, mother to hold my tongue. I only manage the first.|Vater lehrte mich, den Schild zu halten, Mutter die Zunge. Nur Ersteres gelingt mir.
Plautus, pekár z Pompejí|Plautus, Baker of Pompeii|Plautus, Bäcker aus Pompeji
Chlieb som nechal v peci. Asi je už hotový.|I left the bread in the oven. It is probably done by now.|Ich ließ das Brot im Ofen. Es ist wohl schon fertig.
Aemilia, liečiteľka|Aemilia the Healer|Aemilia, Heilerin
Popol sa z pľúc vykašle. Zo snov nie.|You can cough ash out of your lungs. Not out of your dreams.|Asche hustet man aus der Lunge. Aus den Träumen nicht.
Silvanus, lesník|Silvanus the Woodsman|Silvanus, Waldhüter
V háji sa nehovorí nahlas. Šípy majú uši.|No loud talk in the grove. Arrows have ears.|Im Hain spricht man nicht laut. Pfeile haben Ohren.
Egeria, strážkyňa jazera|Egeria, Keeper of the Lake|Egeria, Hüterin des Sees
Pozri do vody. Ak ti zamáva, nemávaj späť.|Look into the water. If it waves at you, don't wave back.|Schau ins Wasser. Wenn es dir winkt, winke nicht zurück.
Titus, zámočník|Titus the Locksmith|Titus, Schlosser
Tisíc brán a každá chce iný kľúč. Mám prácu do smrti.|A thousand gates and each wants its own key. I have work until I die.|Tausend Tore, und jedes will einen eigenen Schlüssel. Arbeit bis zum Tod.
Lucia, predavačka chleba|Lucia the Bread Seller|Lucia, Brotverkäuferin
Chlieb máme. Hry máme. Len pokoj nie je na predaj.|We have bread. We have games. Only peace is not for sale.|Brot haben wir. Spiele haben wir. Nur Ruhe ist nicht zu kaufen.
Seneka, starý rečník|Seneca the Old Orator|Seneca, alter Redner
Mám pripravenú reč na každý koniec sveta. Tento je štvrtý.|I have a speech ready for every end of the world. This is the fourth.|Ich habe für jeden Weltuntergang eine Rede. Dies ist der vierte.
Spurius, tréner gladiátorov|Spurius, Trainer of Gladiators|Spurius, Gladiatorentrainer
Dýchaj nosom. Umieraj až po predstavení.|Breathe through your nose. Die after the show.|Atme durch die Nase. Sterben kannst du nach der Vorstellung.
Flavia, gladiátorka|Flavia the Gladiator|Flavia, Gladiatorin
Dav si pýta krv. Ja mu dávam piesok do očí.|The crowd wants blood. I give it sand in the eyes.|Die Menge will Blut. Ich gebe ihr Sand in die Augen.
Marcella, švadlena|Marcella the Seamstress|Marcella, Näherin
Zašijem plášť aj ranu. Plášť bolí menej.|I sew cloaks and wounds. Cloaks hurt less.|Ich nähe Mäntel und Wunden. Mäntel tun weniger weh.
Horatius, hodinár|Horatius the Clockmaker|Horatius, Uhrmacher
Koľko je hodín? Všetky.|What time is it? All of them.|Wie spät ist es? Alle Stunden zugleich.
Aurelia, posledná vestálka|Aurelia, the Last Vestal|Aurelia, die letzte Vestalin
Oheň Vesty je tu. Preniesla som ho v dlaniach.|Vesta's fire is here. I carried it in my own hands.|Vestas Feuer ist hier. Ich trug es in den Händen.
Livius, stratený učeň|Livius, the Lost Apprentice|Livius, verirrter Lehrling
Bol som preč hodinu. Majster vraví, že rok.|I was gone for an hour. Master says it was a year.|Ich war eine Stunde weg. Der Meister sagt, ein Jahr.
Chlapec a tritón|The Boy and the Triton|Der Junge und der Triton
Môj Filon chcel vidieť tritóna. Zobral si raňajky a odišiel k moru.|My Philo wanted to see a triton. He took his breakfast and went to the sea.|Mein Philon wollte einen Triton sehen. Er nahm sein Frühstück und ging zum Meer.
Bojím sa, že tritón videl skôr jeho. Priveď mi ho.|I fear the triton saw him first. Bring him back to me.|Ich fürchte, der Triton sah ihn zuerst. Bring ihn mir zurück.
Nájdi Filona a odožeň od neho tritónov.|Find Philo and drive the tritons away from him.|Finde Philon und vertreibe die Tritonen.
Dal som mu polovicu chleba a on zavolal bratov!|I gave him half my bread and he called his brothers!|Ich gab ihm die Hälfte vom Brot, und er rief seine Brüder!
Mame povedz, že som bol statočný. Domov trafím.|Tell mum I was brave. I know the way home.|Sag Mama, dass ich tapfer war. Ich finde heim.
Hľadaj pri vode. Vždy je pri vode.|Look near the water. He is always near the water.|Such am Wasser. Er ist immer am Wasser.
Už pol hodiny rozpráva o šupinách. Ďakujem ti. Nech ťa tento dar chráni.|He has been talking about scales for half an hour. Thank you. May this gift protect you.|Seit einer halben Stunde redet er von Schuppen. Danke. Möge dich dieses Geschenk schützen.
Veštba, ktorá chýba|The Missing Prophecy|Die fehlende Weissagung
Pýthia dnes povedala vetu a ja som ju zapísal. Teraz je tabuľka prázdna.|The Pythia spoke a sentence today and I wrote it down. Now the tablet is blank.|Die Pythia sprach heute einen Satz, und ich schrieb ihn auf. Jetzt ist die Tafel leer.
Niekto ju v noci vymenil. Vypočuj ľudí, čo tu boli.|Someone swapped it at night. Question the people who were here.|Jemand hat sie nachts vertauscht. Befrage die Leute, die hier waren.
Vypočuj strážnika Nikia.|Question Nikias the guard.|Befrage den Wächter Nikias.
Nikto neprešiel. Teda, okrem Melitty s úľom.|Nobody passed. Well, except Melitta with a beehive.|Niemand kam vorbei. Na ja, außer Melitta mit einem Bienenstock.
Úľ bol ťažký. A nebzučal.|The hive was heavy. And it did not buzz.|Der Stock war schwer. Und er summte nicht.
Opýtaj sa včelárky Melitty na úľ.|Ask Melitta the beekeeper about the hive.|Frag die Imkerin Melitta nach dem Bienenstock.
Dobre, vzala som ju. Stálo na nej, že moje včely už neprebudí ani jar.|Fine, I took it. It said not even spring would wake my bees.|Gut, ich nahm sie. Darauf stand, nicht einmal der Frühling wecke meine Bienen.
Zakopala som ju za mestom. Nechcela som, aby to bola pravda.|I buried it outside the town. I did not want it to be true.|Ich vergrub sie vor der Stadt. Ich wollte nicht, dass es wahr ist.
Zakopaný úľ|Buried Beehive|Vergrabener Bienenstock
Vykop úľ s tabuľkou.|Dig up the hive with the tablet.|Grab den Bienenstock mit der Tafel aus.
Tabuľka je z olova. Slová na nej sa vraj hýbu.|The tablet is made of lead. They say the words on it move.|Die Tafel ist aus Blei. Die Worte darauf sollen sich bewegen.
„Jar príde, keď syn prizná otca.“ Tak to nie je o včelách. To je o Diovi.|"Spring will come when the son admits his father." So it is not about bees. It is about Zeus.|„Der Frühling kommt, wenn der Sohn den Vater bekennt.“ Also geht es nicht um Bienen, sondern um Zeus.
Staré klepeto|Old Pincer|Alte Schere
Na plytčine býva krab veľký ako čln. Aj sa tak tvári, kým naň nevylezieš.|There is a crab in the shallows, big as a boat. It even looks like one until you climb aboard.|Im Flachwasser lebt ein Krebs, groß wie ein Boot. So sieht er auch aus, bis man einsteigt.
Prišiel som o dva člny a jedného švagra. Švagor sa vrátil.|I lost two boats and one brother-in-law. The brother-in-law came back.|Ich verlor zwei Boote und einen Schwager. Der Schwager kam zurück.
Karkinos, starý krab|Karkinos the Old Crab|Karkinos, der alte Krebs
Ulov obrovského kraba Karkina.|Hunt down Karkinos the giant crab.|Erlege den Riesenkrebs Karkinos.
Spod panciera sa sypú malé kraby!|Little crabs pour out from under the shell!|Unter dem Panzer krabbeln kleine Krebse hervor!
Ak uvidíš čln s očami, nie je to čln.|If you see a boat with eyes, it is not a boat.|Wenn du ein Boot mit Augen siehst, ist es kein Boot.
Z panciera bude strecha. Z klepeta večera pre celú zátoku.|The shell will make a roof. The claw will be dinner for the whole cove.|Aus dem Panzer wird ein Dach. Aus der Schere ein Essen für die ganze Bucht.
Siete plné hviezd|Nets Full of Stars|Netze voller Sterne
Odliv odniesol moje štyri siete na súš. Kedysi sa toto nestávalo.|The tide carried my four nets inland. That never used to happen.|Die Ebbe trug meine vier Netze an Land. Früher geschah so etwas nicht.
Pozbieraj ich. Bez nich je zátoka hladná.|Gather them up. Without them the cove goes hungry.|Sammle sie ein. Ohne sie hungert die Bucht.
Debna so sieťou|Crate with a Net|Kiste mit einem Netz
Pozbieraj štyri debny so sieťami.|Collect the four crates with nets.|Sammle die vier Kisten mit den Netzen ein.
Štyri. Ak nájdeš piatu, tá nie je moja a nechaj ju tak.|Four. If you find a fifth, it is not mine, so leave it alone.|Vier. Findest du eine fünfte, ist sie nicht meine. Lass sie liegen.
V jednej ostala hviezdica. Vraj nosí šťastie. Vezmi si ho.|There is a starfish left in one. They say it brings luck. Take it.|In einem hängt noch ein Seestern. Er soll Glück bringen. Nimm es.
Oheň, ktorý nesmie zhasnúť|The Fire That Must Not Die|Das Feuer, das nicht ausgehen darf
Môj milier horí štrnásty deň. Keď zhasne, les príde až k dverám.|My charcoal kiln has burned for fourteen days. When it dies, the forest comes to our door.|Mein Meiler brennt den vierzehnten Tag. Geht er aus, kommt der Wald bis an die Tür.
Prilož a postav sa k nemu. Tí z lesa svetlo neznášajú a prídu ho uhasiť.|Feed it and stand by it. The forest folk hate light and will come to put it out.|Leg nach und bleib dabei. Die aus dem Wald hassen Licht und werden es löschen wollen.
Milier: prilož drevo|Kiln: add wood|Meiler: Holz nachlegen
Ubráň milier pred tromi vlnami.|Defend the kiln against three waves.|Verteidige den Meiler gegen drei Wellen.
Milier vzplanul. Prichádzajú!|The kiln flares up. They are coming!|Der Meiler lodert auf. Sie kommen!
Milier dohasína. Prilož znova.|The kiln is dying. Add wood again.|Der Meiler verglimmt. Leg wieder nach.
Milier stojí kúsok v lese. Dym uvidíš.|The kiln is a little way into the forest. You will see the smoke.|Der Meiler steht ein Stück im Wald. Du siehst den Rauch.
Horí ako za mlada. Dnes v noci budeme spať všetci naraz.|It burns like in the old days. Tonight we can all sleep at once.|Er brennt wie in alten Tagen. Heute Nacht schlafen wir alle zugleich.
Tri lampáše|Three Lanterns|Drei Laternen
Moja babka chodila za Hekaté po troch kameňoch. Na každom je kúsok cesty.|My grandmother used to visit Hecate by way of three stones. Each holds a piece of the path.|Meine Großmutter ging über drei Steine zu Hekate. Auf jedem steht ein Stück des Weges.
Na konci nechala svoju knihu bylín. Prines mi ju.|At the end she left her book of herbs. Bring it to me.|Am Ende ließ sie ihr Kräuterbuch zurück. Bring es mir.
Prečítaj prvý kameň.|Read the first stone.|Lies den ersten Stein.
„Nejdi tam, kde svieti. Druhá sestra stojí v tme.“|"Do not go where it shines. The second sister stands in the dark."|„Geh nicht dorthin, wo es leuchtet. Die zweite Schwester steht im Dunkel.“
Kameň s nápisom|Inscribed Stone|Stein mit Inschrift
Nájdi a prečítaj druhý kameň.|Find and read the second stone.|Finde und lies den zweiten Stein.
„Kto sa trikrát otočí, zabudne, odkiaľ prišiel. Choď rovno k tretej.“|"Whoever turns three times forgets where they came from. Walk straight to the third."|„Wer sich dreimal dreht, vergisst, woher er kam. Geh geradewegs zur dritten.“
Schránka pod koreňmi|Casket under the Roots|Kästchen unter den Wurzeln
Otvor schránku pri treťom kameni.|Open the casket by the third stone.|Öffne das Kästchen beim dritten Stein.
Kamene mlčia, kým neprídeš celkom blízko.|The stones stay silent until you come very close.|Die Steine schweigen, bis du ganz nah bist.
Jej písmo! A tu, liek na zabúdanie... dve kvapky tomu, kto má Iskru. To si ty.|Her handwriting! And here, a cure for forgetting... two drops for the one with the Spark. That is you.|Ihre Schrift! Und hier, ein Mittel gegen das Vergessen... zwei Tropfen für den mit dem Funken. Das bist du.
Víno satyrov|Wine of the Satyrs|Wein der Satyrn
Satyrovia nám vypili pivnicu. Všetko, aj ocot.|The satyrs drank our cellar dry. Everything, even the vinegar.|Die Satyrn haben unseren Keller leer getrunken. Alles, sogar den Essig.
Nosia moje mechy na chrbte. Vezmi im ich späť, šesť ich bolo.|They carry my wineskins on their backs. Take them back, there were six.|Sie tragen meine Schläuche auf dem Rücken. Hol sie zurück, sechs waren es.
mech na víno|wineskin|Weinschlauch
Vezmi satyrom ukradnuté mechy.|Take the stolen wineskins from the satyrs.|Nimm den Satyrn die gestohlenen Schläuche ab.
Spoznáš ich podľa spevu. Falošného.|You will know them by their singing. Off-key.|Du erkennst sie am Gesang. Am falschen.
Prázdne, ale moje. Na budúci rok ťa pozývam na pohár.|Empty, but mine. Next year you are invited for a cup.|Leer, aber meine. Nächstes Jahr lade ich dich auf einen Becher ein.
Oči z bronzu|Eyes of Bronze|Augen aus Bronze
Zlaté stráže som odlial ja. Oči som im dal, aby videli krásu mesta.|I cast the golden guards. I gave them eyes so they could see the beauty of the city.|Ich habe die goldenen Wachen gegossen. Augen gab ich ihnen, damit sie die Schönheit der Stadt sehen.
Teraz vidia len ciele. Prines mi štyri páry očí, nech to skončí.|Now they see only targets. Bring me four pairs of eyes and let it end.|Jetzt sehen sie nur noch Ziele. Bring mir vier Augenpaare, damit es endet.
bronzové oči|bronze eyes|Bronzeaugen
Získaj bronzové oči zo zlatých stráží a hoplitov.|Take bronze eyes from golden guards and hoplites.|Hol Bronzeaugen von goldenen Wachen und Hopliten.
Ukáž oči učiteľovi Dioklovi.|Show the eyes to Diocles the teacher.|Zeig die Augen dem Lehrer Diokles.
Pozri, vnútri je vyrytá veta: „Vojna je len počítanie.“|Look, a sentence is engraved inside: "War is only counting."|Sieh, innen ist ein Satz eingraviert: „Krieg ist nur Rechnen.“
To nie je Feidonovo písmo. To je Aténino. Povedz mu, že nie je na vine.|That is not Pheidon's hand. It is Athena's. Tell him he is not to blame.|Das ist nicht Pheidons Schrift, sondern Athenes. Sag ihm, dass ihn keine Schuld trifft.
Nepozeraj im do očí, kým ich nemáš v ruke.|Don't look them in the eyes until you hold them in your hand.|Schau ihnen nicht in die Augen, bevor du sie in der Hand hast.
Tak predsa. Ruky sa mi prvýkrát netrasú. Vezmi si toto, odliaty kus bez očí.|So that is it. For once my hands do not shake. Take this, a casting without eyes.|Also doch. Zum ersten Mal zittern meine Hände nicht. Nimm dies, ein Guss ohne Augen.
Rozbitá váza|The Broken Vase|Die zerbrochene Vase
Vojaci mi vzali vázu, na ktorej je namaľovaná pravda o Aténe.|Soldiers took a vase of mine with the truth about Athena painted on it.|Soldaten nahmen mir eine Vase, auf der die Wahrheit über Athene gemalt ist.
Rozbili ju, ale črepy nezahodili. Boja sa ich. Prines mi ich.|They broke it but did not throw the shards away. They fear them. Bring them to me.|Sie zerbrachen sie, warfen die Scherben aber nicht weg. Sie fürchten sie. Bring sie mir.
Črepy vázy|Vase Shards|Vasenscherben
Nájdi črepy Xeninej vázy.|Find the shards of Xenia's vase.|Finde die Scherben von Xenias Vase.
Poraď sa s Dioklom, čo s črepmi.|Consult Diocles about the shards.|Berate dich mit Diokles über die Scherben.
Je na nej Aténa, ako plače nad mestom. Takú ju tu nikto nepozná.|It shows Athena weeping over the city. Nobody here knows her like that.|Darauf weint Athene über der Stadt. So kennt sie hier niemand.
Môžeme vázu zlepiť a ukázať ľuďom, alebo črepy ukryť, kým sa skončí vojna. Rozhodni ty.|We can mend the vase and show it to the people, or hide the shards until the war is over. You decide.|Wir können die Vase kitten und den Leuten zeigen oder die Scherben verstecken, bis der Krieg vorbei ist. Entscheide du.
Ukázať vázu ľuďom|Show the vase to the people|Die Vase den Leuten zeigen
Odvážne. Postavím ju na trhovisko. Nech ju vidí každý.|Bold. I will put it in the market square for everyone to see.|Mutig. Ich stelle sie auf den Markt, damit jeder sie sieht.
Ľudia stáli a mlčali. Potom mi za ňu dali viac, než stojí celá dielňa. Polovica je tvoja.|People stood in silence. Then they paid me more than my whole workshop is worth. Half is yours.|Die Leute standen und schwiegen. Dann gaben sie mir mehr, als die ganze Werkstatt wert ist. Die Hälfte gehört dir.
Ukryť črepy|Hide the shards|Die Scherben verstecken
Múdre. Pravda vydrží. Hlina tiež.|Wise. Truth endures. So does clay.|Klug. Die Wahrheit hält sich. Ton auch.
Zakopala som ju pod pec. Raz ju niekto nájde a pochopí. Ďakujem ti.|I buried it under the kiln. One day someone will find it and understand. Thank you.|Ich vergrub sie unter dem Ofen. Eines Tages findet sie jemand und versteht. Danke.
Črepy sú červené a čierne. Neporež sa.|The shards are red and black. Don't cut yourself.|Die Scherben sind rot und schwarz. Schneide dich nicht.
Hodina taktiky|A Lesson in Tactics|Eine Lektion in Taktik
Pod Akropolou táborí celý oddiel. Každý deň o krok bližšie k mestu.|A whole company camps below the Acropolis. Every day one step closer to the town.|Unter der Akropolis lagert eine ganze Kompanie. Jeden Tag einen Schritt näher an der Stadt.
Moji žiaci to vypočítali: zajtra sú pri škole. Rozožeň ich dnes.|My pupils did the sum: tomorrow they reach the school. Scatter them today.|Meine Schüler haben es ausgerechnet: Morgen sind sie bei der Schule. Zerstreue sie heute.
Taxiarcha Evandros|Taxiarch Evander|Taxiarch Euandros
Znič tábor vojakov pod Akropolou.|Destroy the soldiers' camp below the Acropolis.|Zerstöre das Lager der Soldaten unter der Akropolis.
Veliteľ má najvyšší chochol. Tam začni. Alebo skonči.|The commander has the tallest crest. Start there. Or finish there.|Der Anführer hat den höchsten Helmbusch. Fang dort an. Oder hör dort auf.
Žiaci dostali voľno. Prvýkrát sa im do neho nechcelo.|The pupils got the day off. For once they did not want it.|Die Schüler bekamen frei. Zum ersten Mal wollten sie nicht.
Minca pod jazyk|A Coin under the Tongue|Eine Münze unter der Zunge
Na brehu ležia štyria, ktorých nikto nepochoval. Bez mince ich cez rieku nevezmú.|Four lie on the bank whom nobody buried. Without a coin they cannot cross the river.|Am Ufer liegen vier, die niemand begrub. Ohne Münze nimmt sie keiner über den Fluss.
Daj každému jeden obol. Ja ich poznal po mene.|Give each of them one obol. I knew them by name.|Gib jedem einen Obolus. Ich kannte ihre Namen.
Nepochovaný: vlož mincu|Unburied: place a coin|Unbegrabener: Münze einlegen
Vlož mincu štyrom nepochovaným.|Give a coin to four of the unburied.|Gib vier Unbegrabenen eine Münze.
Mincu pod jazyk. Nie na oči, to je nový zvyk.|The coin goes under the tongue. Not on the eyes, that is a new fashion.|Die Münze kommt unter die Zunge. Nicht auf die Augen, das ist neue Mode.
V noci prešli štyri tiene po vode a zakývali. Aj tebe.|At night four shadows walked across the water and waved. To you as well.|In der Nacht gingen vier Schatten übers Wasser und winkten. Auch dir.
Kroky pred dverami|Steps at the Door|Schritte vor der Tür
Môj muž zomrel na jeseň. Teraz chodí okolo domu a nikdy nezaklope.|My husband died in autumn. Now he walks around the house and never knocks.|Mein Mann starb im Herbst. Jetzt geht er ums Haus und klopft nie.
Ak je to on, odprevaď ho. Ak nie je, tým skôr.|If it is him, see him off. If it is not, all the more.|Wenn er es ist, geleite ihn fort. Wenn nicht, erst recht.
Tieň s cudzou tvárou|Shade with a Borrowed Face|Schatten mit fremdem Gesicht
Nájdi tieň, ktorý chodí okolo Filininho domu.|Find the shade that walks around Philina's house.|Finde den Schatten, der um Philinas Haus geht.
Tieň sa rozdelil na všetkých, ktorých oklamal!|The shade splits into everyone it has deceived!|Der Schatten zerfällt in alle, die er getäuscht hat!
Spýtaj sa Nestora, či Filinin muž prešiel cez rieku.|Ask Nestor whether Philina's husband crossed the river.|Frag Nestor, ob Philinas Mann den Fluss überquert hat.
Filinin muž? Toho som odviezol sám, ešte v októbri.|Philina's husband? I took him across myself, back in October.|Philinas Mann? Den fuhr ich selbst hinüber, schon im Oktober.
Celú cestu hovoril o jej fazuľovej polievke. Povedz jej to.|He talked about her bean soup the whole way. Tell her that.|Den ganzen Weg sprach er von ihrer Bohnensuppe. Sag ihr das.
Počuješ? Teraz stojí pri okne.|Do you hear it? Now it stands by the window.|Hörst du? Jetzt steht es am Fenster.
O polievke... To bol on. Tak je teda v poriadku. Vezmi si jeho dielo, bol to dobrý kováč.|About the soup... That was him. Then he is all right. Take his work, he was a good smith.|Von der Suppe... Das war er. Dann geht es ihm gut. Nimm seine Arbeit, er war ein guter Schmied.
Zásah z jasného neba|A Bolt from the Blue|Blitz aus heiterem Himmel
Dvaja pútnici ležia na ceste, zasiahol ich blesk. Ešte dýchajú.|Two pilgrims lie on the road, struck by lightning. They are still breathing.|Zwei Pilger liegen auf dem Weg, vom Blitz getroffen. Sie atmen noch.
Mám odvar, čo rozbehne srdce, ale rýchlo vychladne. Bež!|I have a brew that starts the heart, but it cools fast. Run!|Ich habe einen Sud, der das Herz antreibt, aber er wird schnell kalt. Lauf!
Zasiahnutý pútnik|Struck Pilgrim|Getroffener Pilger
Zanes odvar obom pútnikom a vráť sa ku Kassii, kým neuplynie čas.|Bring the brew to both pilgrims and return to Cassia before time runs out.|Bring beiden Pilgern den Sud und kehre rechtzeitig zu Kassia zurück.
Zachránených: {0}/{1}|Saved: {0}/{1}|Gerettet: {0}/{1}
Obaja dýchajú. Teraz späť!|Both are breathing. Now back!|Beide atmen. Jetzt zurück!
Odvar vychladol. Vypýtaj si od Kassie nový.|The brew went cold. Ask Cassia for a new one.|Der Sud ist kalt. Bitte Kassia um einen neuen.
Odvar je na ohni. Povedz a nalejem.|The brew is on the fire. Say the word and I will pour.|Der Sud steht auf dem Feuer. Sag Bescheid, und ich gieße ein.
Sedia pri peci a hádajú sa, ktorého trafilo viac. Budú žiť.|They sit by the stove arguing who was hit harder. They will live.|Sie sitzen am Ofen und streiten, wen es schlimmer traf. Sie werden leben.
Kozy bez pastiera|Goats without a Shepherd|Ziegen ohne Hirten
Kozy pribehli samy a Timon nikde. Pásol hore, kde teraz lietajú harpyje.|The goats ran home alone and Timon is nowhere. He grazed them up where the harpies now fly.|Die Ziegen kamen allein, und Timon fehlt. Er weidete oben, wo jetzt die Harpyien fliegen.
Nájdi ho. Kozy ma nepočúvajú a jedia obrusy.|Find him. The goats won't listen to me and they are eating my tablecloths.|Finde ihn. Die Ziegen hören nicht auf mich und fressen die Tischtücher.
Nájdi pastiera Timona a odožeň harpyje.|Find Timon the shepherd and drive off the harpies.|Finde den Hirten Timon und vertreibe die Harpyien.
Harpyje chceli kozu. Ponúkol som im seba, a to ich urazilo.|The harpies wanted a goat. I offered myself instead and they took offence.|Die Harpyien wollten eine Ziege. Ich bot mich selbst an, das hat sie beleidigt.
Sú kozy doma? Tak idem aj ja.|Are the goats home? Then so am I.|Sind die Ziegen daheim? Dann gehe ich auch.
Chodil po hrebeni. Hľadaj píšťalku, nie hlas.|He walked the ridge. Listen for a pipe, not a voice.|Er ging am Grat entlang. Horch auf die Flöte, nicht auf die Stimme.
Timon je späť a obrusy sú zachránené. Teda jeden. Vezmi si odmenu.|Timon is back and the tablecloths are saved. Well, one is. Take your reward.|Timon ist zurück, und die Tischtücher sind gerettet. Also eines. Nimm deinen Lohn.
Čo Zeus nepovedal|What Zeus Never Said|Was Zeus verschwieg
Zeus zakázal o svojom otcovi hovoriť. Vytesal to však do dvoch kameňov a tie mal rozbiť.|Zeus forbade all talk of his father. But he carved it into two stones and meant to break them.|Zeus verbot, von seinem Vater zu sprechen. Doch er meißelte es in zwei Steine und wollte sie zerschlagen.
Nerozbil ich. Nájdi ich. Kňaz má vedieť, komu slúži.|He never did. Find them. A priest should know whom he serves.|Er tat es nicht. Finde sie. Ein Priester soll wissen, wem er dient.
Nájdi prvý Diov kameň.|Find the first stone of Zeus.|Finde den ersten Stein des Zeus.
„Zjedol mojich bratov a sestry. Ja som sa najedol jeho strachu.“|"He ate my brothers and sisters. I fed on his fear."|„Er fraß meine Geschwister. Ich nährte mich von seiner Angst.“
Diov kameň|Stone of Zeus|Stein des Zeus
Nájdi druhý Diov kameň.|Find the second stone of Zeus.|Finde den zweiten Stein des Zeus.
„Zavrel som ho za bránu a kľúč som dal cudziemu. Synovia také nerobia. Králi áno.“|"I locked him behind a gate and gave the key to a stranger. Sons do not do that. Kings do."|„Ich schloss ihn hinter ein Tor und gab den Schlüssel einem Fremden. Söhne tun das nicht. Könige schon.“
Zlatý mlčanlivec|The Golden Silencer|Der goldene Schweiger
Poraz zlatú stráž, ktorá mala kamene umlčať.|Defeat the golden guard sent to silence the stones.|Besiege die goldene Wache, die die Steine zum Schweigen bringen soll.
Kamene stoja mimo cesty. Kráľ sa hanbil dôkladne.|The stones stand off the road. The king was thorough in his shame.|Die Steine stehen abseits. Der König schämte sich gründlich.
Kľúč dal cudziemu... Ianovi. V Ríme. Tam pôjdeš, však? Vezmi si toto na cestu.|He gave the key to a stranger... to Janus. In Rome. That is where you are going, isn't it? Take this for the road.|Den Schlüssel gab er einem Fremden... Janus. In Rom. Dorthin gehst du, nicht wahr? Nimm das für den Weg.
Chlieb z Pompejí|Bread of Pompeii|Brot aus Pompeji
Nechal som doma v peci osemdesiat chlebov. A kvas po prastarej mame.|I left eighty loaves in the oven at home. And my great-grandmother's sourdough.|Ich ließ daheim achtzig Brote im Ofen. Und den Sauerteig meiner Urgroßmutter.
Chleby nechaj tak. Kvas je v troch džbánoch. Bez neho nie som pekár.|Never mind the loaves. The sourdough is in three jars. Without it I am no baker.|Die Brote sind egal. Der Sauerteig ist in drei Krügen. Ohne ihn bin ich kein Bäcker.
Džbán s kvasom|Jar of Sourdough|Krug mit Sauerteig
Zachráň tri džbány s kvasom.|Rescue three jars of sourdough.|Rette drei Krüge mit Sauerteig.
Džbány bublajú. Podľa toho ich spoznáš.|The jars bubble. That is how you will know them.|Die Krüge blubbern. Daran erkennst du sie.
Žije! Počuješ, ako bublá? Prvý bochník bude tvoj. Zatiaľ si vezmi toto.|It lives! Hear it bubble? The first loaf is yours. Until then, take this.|Er lebt! Hörst du ihn blubbern? Der erste Laib ist deiner. Nimm bis dahin dies.
Listina zo zajtrajška|A Document from Tomorrow|Urkunde von morgen
V archíve pribúdajú listiny s dátumom, ktorý ešte nebol. Podpísal ich niekto z nás.|Documents dated in the future keep appearing in the archive. One of us signed them.|Im Archiv tauchen Urkunden mit einem Datum auf, das noch nicht war. Einer von uns hat sie unterschrieben.
Opýtaj sa Cornelie a Gaia. Obaja v noci chodia k rieke.|Ask Cornelia and Gaius. Both go to the river at night.|Frag Cornelia und Gaius. Beide gehen nachts zum Fluss.
Vypočuj matrónu Corneliu.|Question Cornelia the matron.|Befrage die Matrone Cornelia.
Chodím k rieke, lebo tam počujem syna. Padne až o rok. Už teraz ho oplakávam.|I go to the river because I hear my son there. He will fall a year from now. I mourn him already.|Ich gehe zum Fluss, weil ich dort meinen Sohn höre. Er fällt erst in einem Jahr. Ich betrauere ihn schon jetzt.
Listiny nenosím ja. Gaius prevážal debnu, ktorá tikala.|I do not carry documents. Gaius ferried a crate that was ticking.|Ich trage keine Urkunden. Gaius fuhr eine Kiste, die tickte.
Opýtaj sa prievozníka Gaia na tikajúcu debnu.|Ask Gaius the boatman about the ticking crate.|Frag den Bootsmann Gaius nach der tickenden Kiste.
Muž s dvoma tvárami mi zaplatil mincou, ktorú ešte nerazili.|A man with two faces paid me with a coin not yet minted.|Ein Mann mit zwei Gesichtern bezahlte mich mit einer Münze, die noch nicht geprägt ist.
Debnu som vyložil na druhom brehu. Vraj ju niekto vyzdvihne včera.|I unloaded the crate on the far bank. He said someone would pick it up yesterday.|Die Kiste lud ich am anderen Ufer ab. Jemand hole sie gestern ab, sagte er.
Tikajúca debna|Ticking Crate|Tickende Kiste
Otvor tikajúcu debnu.|Open the ticking crate.|Öffne die tickende Kiste.
Pýtaj sa opatrne. Možno sa ťa na to už pýtali.|Ask carefully. Perhaps they have already been asked.|Frag vorsichtig. Vielleicht wurden sie schon gefragt.
Janusova pečať. Tak Ianus vedel, že prídeš, a poslal odmenu vopred. Je tvoja.|The seal of Janus. So he knew you would come and sent the reward in advance. It is yours.|Das Siegel des Janus. Er wusste, dass du kommst, und schickte den Lohn voraus. Er gehört dir.
Otcov štít|Father's Shield|Vaters Schild
Otec viedol stotinu, keď prišiel popol. Vojaci vstali. On ostal ležať.|Father led his century when the ash came. The soldiers got up again. He stayed down.|Vater führte die Zenturie, als die Asche kam. Die Soldaten standen wieder auf. Er blieb liegen.
Jeho muži teraz slúžia Vulcanovi a nosia jeho štít ako korisť. Prines mi ho.|His men now serve Vulcan and carry his shield as a trophy. Bring it back to me.|Seine Männer dienen jetzt Vulcanus und tragen seinen Schild als Beute. Bring ihn mir.
Optio Cassius, popolavý|Optio Cassius the Ashen|Optio Cassius, der Aschene
Poraz popolavého dôstojníka Cassia.|Defeat Cassius the ashen officer.|Besiege den aschenen Offizier Cassius.
Z jeho brnenia sa sypú uhlíky!|Embers pour out of his armour!|Aus seiner Rüstung rieselt Glut!
Na štíte je vlčica. Jedno ucho jej chýba, to som urobila ja.|The shield bears a she-wolf. One ear is missing, that was me.|Auf dem Schild ist eine Wölfin. Ein Ohr fehlt, das war ich.
Je ťažší, než si pamätám. Alebo som bola menšia. Toto bolo jeho, nos to.|It is heavier than I remember. Or I was smaller. This was his, wear it.|Er ist schwerer, als ich dachte. Oder ich war kleiner. Das war seins, trag es.
Dych pre utečencov|Breath for the Refugees|Atem für die Flüchtlinge
Tábor nemá čistú vodu. Prameň je kúsok odtiaľto a strážia ho popolaví vojaci.|The camp has no clean water. The spring is nearby, but ashen soldiers haunt it.|Das Lager hat kein sauberes Wasser. Die Quelle ist nah, doch aschene Soldaten gehen dort um.
Rozsvieť pri ňom lampu, aby ľudia našli cestu, a drž sa, kým prídu.|Light the lamp there so people find the way, and hold on until they come.|Zünde dort die Lampe an, damit die Leute den Weg finden, und halte durch, bis sie kommen.
Prameň: zažni lampu|Spring: light the lamp|Quelle: Lampe anzünden
Ubráň prameň pred tromi vlnami.|Defend the spring against three waves.|Verteidige die Quelle gegen drei Wellen.
Lampa pri prameni je naplnená. Chýba len iskra.|The lamp by the spring is full. It only lacks a spark.|Die Lampe an der Quelle ist gefüllt. Es fehlt nur ein Funke.
Prišli všetci, čo mohli chodiť. A troch priniesli. Ďakujeme.|Everyone who could walk came. And they carried three. Thank you.|Alle, die gehen konnten, kamen. Drei wurden getragen. Danke.
Biela vlčica|The White She-Wolf|Die weiße Wölfin
V háji loví vlčica biela ako mesiac. Neje. Len loví.|A she-wolf white as the moon hunts in the grove. She does not eat. She only hunts.|Im Hain jagt eine Wölfin, weiß wie der Mond. Sie frisst nicht. Sie jagt nur.
Kedysi mi jedla z ruky. Teraz ma nepozná. Ukonči jej trápenie.|She once ate from my hand. Now she does not know me. End her suffering.|Früher fraß sie mir aus der Hand. Jetzt kennt sie mich nicht. Beende ihr Leid.
Selena, biela vlčica|Selena the White Wolf|Selena, die weiße Wölfin
Nájdi bielu vlčicu Selenu.|Find Selena the white she-wolf.|Finde die weiße Wölfin Selena.
Svorka počula jej zavytie!|The pack heard her howl!|Das Rudel hat ihr Heulen gehört!
Neutekaj pred ňou. Beh má rada.|Do not run from her. She likes it when you run.|Lauf nicht vor ihr weg. Laufen gefällt ihr.
V noci zavyla zďaleka a znelo to pokojne. Vezmi si jej obojok, už ho netreba.|At night she howled from far away and it sounded peaceful. Take her collar, it is no longer needed.|Nachts heulte sie aus der Ferne, und es klang friedlich. Nimm ihr Halsband, es wird nicht mehr gebraucht.
Druhý mesiac|The Second Moon|Der zweite Mond
V jazere sú dva mesiace. Jeden ukradla strixa a rozbila ho na perá.|There are two moons in the lake. A strix stole one and broke it into feathers.|Im See stehen zwei Monde. Einen stahl eine Strix und zerbrach ihn zu Federn.
Strigy ho nosia v krídlach. Prines mi päť strieborných pier.|The striges carry it in their wings. Bring me five silver feathers.|Die Strigen tragen ihn in den Flügeln. Bring mir fünf silberne Federn.
strieborné pero|silver feather|silberne Feder
Získaj strieborné perá zo stríg a vestálok.|Take silver feathers from striges and vestals.|Hol silberne Federn von Strigen und Vestalinnen.
Mesačný kameň: polož perá|Moonstone: lay down the feathers|Mondstein: Federn ablegen
Polož perá na mesačný kameň.|Lay the feathers on the moonstone.|Leg die Federn auf den Mondstein.
Pero, čo svieti aj v tieni. Iné neber.|A feather that shines even in shade. Take no other.|Eine Feder, die auch im Schatten leuchtet. Nimm keine andere.
Jeden mesiac hore, jeden dole. Tak to má byť. Voda ti posiela toto.|One moon above, one below. As it should be. The water sends you this.|Ein Mond oben, einer unten. So soll es sein. Das Wasser schickt dir dies.
Tábor pytliakov|Camp of the Poachers|Lager der Wilderer
Legionári sem prišli loviť laň. Dianinu laň! Tí blázni.|Legionaries came here to hunt the hind. Diana's hind! The fools.|Legionäre kamen her, um die Hirschkuh zu jagen. Dianas Hirschkuh! Diese Narren.
Vyžeň ich, kým to urobí ona. Od nej sa nikto nevráti.|Drive them out before she does. Nobody comes back from her.|Vertreib sie, bevor sie es tut. Von ihr kehrt niemand zurück.
Quintus, lovec trofejí|Quintus the Trophy Hunter|Quintus, der Trophäenjäger
Znič tábor pytliakov.|Destroy the poachers' camp.|Zerstöre das Lager der Wilderer.
Cítiť od nich olej a hlúposť.|They smell of oil and stupidity.|Sie riechen nach Öl und Dummheit.
Ticho. Počuješ to ticho? To je háj, keď dýcha.|Quiet. Hear that quiet? That is the grove breathing.|Stille. Hörst du die Stille? So atmet der Hain.
Kľúč od ničoho|A Key to Nothing|Ein Schlüssel für nichts
Môj majster vyrobil kľúč, ktorý nepasuje nikam. Pred smrťou nechal na múroch dva odkazy.|My master made a key that fits nothing. Before he died he left two messages on the walls.|Mein Meister schuf einen Schlüssel, der nirgends passt. Vor seinem Tod hinterließ er zwei Botschaften.
Prečítaj ich. Chcem vedieť, čo tým kľúčom zamkol.|Read them. I want to know what he locked with that key.|Lies sie. Ich will wissen, was er damit verschloss.
Nájdi prvý odkaz majstra.|Find the master's first message.|Finde die erste Botschaft des Meisters.
„Dvere, ktoré nemajú stenu, sa neotvárajú. Tie sa zatvárajú.“|"A door without a wall is not for opening. It is for closing."|„Eine Tür ohne Wand ist nicht zum Öffnen da. Sie ist zum Schließen da.“
Majstrov odkaz|The Master's Message|Botschaft des Meisters
Nájdi druhý odkaz majstra.|Find the master's second message.|Finde die zweite Botschaft des Meisters.
„Titus, ak toto čítaš, kľúč je v truhlici a truhlica v tebe. Žartujem. Je pri bráne vedľa.“|"Titus, if you are reading this, the key is in the chest and the chest is within you. Just joking. It is by the next gate."|„Titus, wenn du das liest: Der Schlüssel ist in der Truhe und die Truhe in dir. War ein Scherz. Sie steht beim nächsten Tor.“
Majstrova truhlica|The Master's Chest|Truhe des Meisters
Otvor majstrovu truhlicu.|Open the master's chest.|Öffne die Truhe des Meisters.
Bol to čudák. Dobrý zámočník, ale čudák.|He was an odd one. A good locksmith, but odd.|Er war ein Kauz. Ein guter Schlosser, aber ein Kauz.
Prázdna truhlica a lístok: „Dobre, že si prišiel.“ Starý blázon... Vezmi si, čo bolo pod dnom.|An empty chest and a note: "Good of you to come." The old fool... Take what was under the bottom.|Eine leere Truhe und ein Zettel: „Schön, dass du da bist.“ Der alte Narr... Nimm, was unter dem Boden lag.
Posledná reč|The Last Speech|Die letzte Rede
Mám dnes hovoriť na Fóre. Kto však príde, keď sa každý bojí vlastného zajtrajška?|I am to speak at the Forum today. But who will come when all fear their own tomorrow?|Ich soll heute auf dem Forum reden. Doch wer kommt, wenn jeder sein eigenes Morgen fürchtet?
Zavolaj Luciu a Tita. Ak prídu oni, prídu všetci.|Call Lucia and Titus. If they come, everyone will.|Ruf Lucia und Titus. Kommen sie, kommen alle.
Pozvi Luciu na Senekovu reč.|Invite Lucia to Seneca's speech.|Lade Lucia zu Senecas Rede ein.
Seneka? Naposledy hovoril štyri hodiny. Chlieb mi stvrdol.|Seneca? Last time he spoke for four hours. My bread went stale.|Seneca? Letztes Mal redete er vier Stunden. Mein Brot wurde hart.
Dobre, prídem. Ale vezmem si vankúš.|Fine, I will come. But I am bringing a cushion.|Gut, ich komme. Aber mit Kissen.
Presvedč zámočníka Tita.|Persuade Titus the locksmith.|Überzeuge den Schlosser Titus.
Prídem, ak mi povieš, o čom bude hovoriť.|I will come if you tell me what he will speak about.|Ich komme, wenn du mir sagst, worüber er spricht.
Pravdu o Ianovi, alebo upokojujúcu lož? Čo mu odkážeš?|The truth about Janus, or a soothing lie? What will you tell him?|Die Wahrheit über Janus oder eine beruhigende Lüge? Was richtest du ihm aus?
Nech povie pravdu|Let him tell the truth|Er soll die Wahrheit sagen
Tak prídem. Pravdu som na Fóre ešte nepočul.|Then I will come. I have never heard the truth at the Forum.|Dann komme ich. Die Wahrheit hörte ich auf dem Forum noch nie.
Hovoril som desať minút. Nikto netlieskal, ale nikto neodišiel. To bola moja najlepšia reč.|I spoke for ten minutes. Nobody clapped, but nobody left. It was my best speech.|Ich sprach zehn Minuten. Niemand klatschte, aber niemand ging. Es war meine beste Rede.
Nech ľudí upokojí|Let him calm the people|Er soll die Leute beruhigen
Rozumiem. Aj dvere niekedy len maľujeme na stenu.|I see. Sometimes we just paint a door on the wall.|Verstehe. Manchmal malen wir eine Tür nur an die Wand.
Tlieskali postojačky a hádzali mince. Mám z toho zlý pocit a plný mešec. Rozdeľme sa.|They gave a standing ovation and threw coins. I have a bad feeling and a full purse. Let us share.|Sie klatschten im Stehen und warfen Münzen. Ich habe ein schlechtes Gefühl und einen vollen Beutel. Teilen wir.
Reč mám hotovú. Chýba len publikum.|The speech is ready. Only the audience is missing.|Die Rede ist fertig. Nur das Publikum fehlt.
Chlieb pre Suburu|Bread for Subura|Brot für die Subura
Vozy s múkou uviazli pri štyroch bránach. Každá ich pustila inam.|The flour carts got stuck at four gates. Each gate sent them somewhere else.|Die Mehlwagen blieben an vier Toren stecken. Jedes schickte sie woandershin.
Pozbieraj vrecia, kým ich nenájdu lemury. Tie žerú aj spomienku na chlieb.|Gather the sacks before the lemures find them. They devour even the memory of bread.|Sammle die Säcke, bevor die Lemuren sie finden. Die fressen selbst die Erinnerung an Brot.
Debna s múkou|Crate of Flour|Kiste mit Mehl
Pozbieraj štyri debny s múkou.|Collect four crates of flour.|Sammle vier Kisten mit Mehl ein.
Bez múky pečiem len sľuby.|Without flour I bake only promises.|Ohne Mehl backe ich nur Versprechen.
Subura dnes voňia. Prvý bochník dostali deti, druhý ty. A k nemu toto.|Subura smells good today. The first loaf went to the children, the second is yours. And this with it.|Die Subura duftet heute. Der erste Laib ging an die Kinder, der zweite an dich. Und dies dazu.
Skúška v piesku|Trial in the Sand|Prüfung im Sand
Chceš do Kolosea? Najprv ukáž, čo vieš, na cvičnom piesku.|You want into the Colosseum? First show me what you can do on the training sand.|Du willst ins Kolosseum? Zeig erst auf dem Übungssand, was du kannst.
Zapáľ oheň a pustia na teba tri kolá. Bez prestávky.|Light the fire and they will send three rounds at you. No breaks.|Zünde das Feuer an, und man schickt dir drei Runden. Ohne Pause.
Cvičisko: zapáľ oheň|Training ground: light the fire|Übungsplatz: Feuer anzünden
Vydrž tri kolá na cvičisku.|Survive three rounds on the training ground.|Überstehe drei Runden auf dem Übungsplatz.
Oheň horí. Prvé kolo!|The fire burns. Round one!|Das Feuer brennt. Runde eins!
Skúška sa nepodarila. Zapáľ oheň znova.|The trial failed. Light the fire again.|Die Prüfung ist gescheitert. Zünde das Feuer wieder an.
Piesok čaká. On má čas.|The sand is waiting. It has time.|Der Sand wartet. Er hat Zeit.
Nohy pomalé, srdce dobré. Mars ťa bude mať rád. To nie je pochvala.|Slow feet, good heart. Mars will like you. That is not praise.|Langsame Füße, gutes Herz. Mars wird dich mögen. Das ist kein Lob.
Slobodný meč|The Sword of Freedom|Das Schwert der Freiheit
Vybojovala som si drevený meč slobody. Majiteľ mi ho ukradol a šampión ho nosí za pásom.|I won the wooden sword of freedom. My owner stole it and the champion wears it on his belt.|Ich habe mir das Holzschwert der Freiheit erkämpft. Mein Besitzer stahl es, und der Champion trägt es am Gürtel.
Vezmi mu ho. Mňa by spoznal.|Take it from him. He would recognise me.|Nimm es ihm ab. Mich würde er erkennen.
Maximus, miláčik davu|Maximus, Darling of the Crowd|Maximus, Liebling der Menge
Poraz šampióna Maxima.|Defeat Maximus the champion.|Besiege den Champion Maximus.
Dav zoskočil z tribún na jeho pomoc!|The crowd jumps down from the stands to help him!|Die Menge springt von den Rängen, um ihm zu helfen!
Ukáž drevený meč trénerovi Spuriovi.|Show the wooden sword to Spurius the trainer.|Zeig dem Trainer Spurius das Holzschwert.
Flaviin meč. Hm. Tak ho mám pred očami a nemôžem tvrdiť, že neexistuje.|Flavia's sword. Hm. So it is right in front of me and I cannot claim it does not exist.|Flavias Schwert. Hm. Da liegt es vor mir, und ich kann nicht behaupten, es gäbe es nicht.
Povedz jej, že je voľná. A že zajtra o šiestej sa cvičí. Ak bude chcieť.|Tell her she is free. And that training starts at six tomorrow. If she wants.|Sag ihr, sie ist frei. Und dass morgen um sechs trainiert wird. Wenn sie will.
Je z dreva a nič nestojí. Preto ho tak veľmi chcem.|It is made of wood and worth nothing. That is why I want it so much.|Es ist aus Holz und nichts wert. Darum will ich es so sehr.
Voľná. Zvláštne slovo. O šiestej, hovoríš? Dobre. Ale prídem, lebo chcem. Toto je pre teba.|Free. A strange word. At six, you say? Good. But I will come because I want to. This is for you.|Frei. Ein seltsames Wort. Um sechs, sagst du? Gut. Aber ich komme, weil ich will. Das ist für dich.
Plášť pre víťaza|A Cloak for the Victor|Ein Mantel für den Sieger
Šijem plášť tomu, kto porazí Marsa. Purpur mi došiel.|I am sewing a cloak for whoever defeats Mars. I have run out of purple.|Ich nähe einen Mantel für den, der Mars besiegt. Der Purpur ging mir aus.
Stotníci majú na helmách purpurové pásky. Stačí mi päť.|The centurions wear purple ribbons on their helmets. Five will do.|Die Zenturionen tragen purpurne Bänder am Helm. Fünf genügen mir.
purpurová páska|purple ribbon|purpurnes Band
Získaj purpurové pásky od stotníkov a legionárov.|Take purple ribbons from centurions and legionaries.|Hol purpurne Bänder von Zenturionen und Legionären.
Pásky, prosím. Nie celé helmy.|Ribbons, please. Not whole helmets.|Bänder, bitte. Nicht ganze Helme.
Hotovo. Vyskúšaj... sadne ti. Vedela som, komu ho šijem.|Done. Try it on... it fits. I knew who I was sewing it for.|Fertig. Probier mal... er passt. Ich wusste, für wen ich nähe.
Hodina, ktorá trvala rok|An Hour That Lasted a Year|Eine Stunde, die ein Jahr dauerte
Poslal som učňa Livia po olej do lampy. To bolo vlani.|I sent my apprentice Livius for lamp oil. That was last year.|Ich schickte meinen Lehrling Livius nach Lampenöl. Das war voriges Jahr.
Dnes som ho počul za rohom. Stále tam ide. Vytiahni ho z tej chvíle.|Today I heard him round the corner. He is still on his way. Pull him out of that moment.|Heute hörte ich ihn um die Ecke. Er ist noch unterwegs. Zieh ihn aus dem Augenblick.
Nájdi učňa Livia, ktorý uviazol v čase.|Find Livius, the apprentice stuck in time.|Finde den Lehrling Livius, der in der Zeit feststeckt.
Olej nesiem! Majster sa hnevá? Veď som odišiel pred chvíľou.|I have the oil! Is Master angry? I left only a moment ago.|Ich bring das Öl! Ist der Meister böse? Ich bin doch eben erst los.
Rok? To si zo mňa strieľaš. Radšej už pobežím.|A year? You are pulling my leg. I had better run.|Ein Jahr? Du nimmst mich auf den Arm. Ich lauf lieber los.
Hľadaj tam, kde listy visia vo vzduchu.|Look where the leaves hang in the air.|Such dort, wo die Blätter in der Luft hängen.
Lampa svieti a Livius sa smeje. Vieš, koľko je hodín? Presne tak akurát.|The lamp is lit and Livius is laughing. Do you know what time it is? Just right.|Die Lampe brennt, und Livius lacht. Weißt du, wie spät es ist? Genau richtig.
Oheň mi slabne. Zapáliť ho možno len z ohňa, ktorý horí dnes, včera aj zajtra.|My fire is weakening. It can only be rekindled from a flame that burns today, yesterday and tomorrow.|Mein Feuer wird schwach. Neu entzünden kann man es nur an einer Flamme, die heute, gestern und morgen brennt.
Sú tri. Prines mi z každého uhlík.|There are three. Bring me an ember from each.|Es gibt drei. Bring mir von jeder ein Stück Glut.
Oltár: vezmi uhlík|Altar: take an ember|Altar: Glut nehmen
Vezmi uhlík z troch oltárov.|Take an ember from three altars.|Nimm Glut von drei Altären.
Opýtaj sa Horatia, kedy oheň zapáliť.|Ask Horatius when to light the fire.|Frag Horatius, wann das Feuer entzündet werden soll.
Teraz. Vždy je správne teraz. To je jediné, čo Saturn nikdy nepochopil.|Now. The right time is always now. That is the one thing Saturn never understood.|Jetzt. Richtig ist immer jetzt. Das ist das Einzige, was Saturn nie begriff.
Povedz Aurelii, nech nečaká na znamenie. Znamenie si ty.|Tell Aurelia not to wait for a sign. You are the sign.|Sag Aurelia, sie soll nicht auf ein Zeichen warten. Das Zeichen bist du.
Uhlíky nepália. Len pripomínajú.|The embers do not burn. They only remind.|Die Glut brennt nicht. Sie erinnert nur.
Horí. A tentoraz ho nemusím niesť sama. Choď za Saturnom, svetlo ti bude svietiť na chrbát.|It burns. And this time I do not have to carry it alone. Go to Saturn, the light will be at your back.|Es brennt. Und diesmal muss ich es nicht allein tragen. Geh zu Saturn, das Licht leuchtet dir im Rücken.
More sa v noci nadýchlo až po schody.|Last night the sea breathed in right up to the steps.|Heute Nacht atmete das Meer bis an die Stufen.
Čerstvé olivy! Zeusom prisahám, že čerstvé!|Fresh olives! Fresh, I swear by Zeus!|Frische Oliven! Frisch, ich schwöre bei Zeus!
Pýthia sa dnes usmiala. Bojím sa.|The Pythia smiled today. I am afraid.|Die Pythia hat heute gelächelt. Ich habe Angst.
Majáky nehoria už týždeň.|The beacons have been dark for a week.|Die Leuchtfeuer sind seit einer Woche aus.
Môj čln je na streche suseda.|My boat is on the neighbour's roof.|Mein Boot liegt auf dem Dach des Nachbarn.
Poseidón chodí po uliciach. Kľaňaj sa hlboko.|Poseidon walks the streets. Bow low.|Poseidon geht durch die Straßen. Verneig dich tief.
Reťaz v prístave drží aj proti bohu.|The harbour chain holds even against a god.|Die Hafenkette hält selbst gegen einen Gott.
Ryba? Dnes len tie, čo utekali po súši.|Fish? Only the ones that ran ashore today.|Fisch? Heute nur die, die an Land geflohen sind.
Neodpovedaj, keď ťa les zavolá menom.|Do not answer when the forest calls your name.|Antworte nicht, wenn der Wald deinen Namen ruft.
Na križovatke nechaj chlieb. A nepozeraj sa.|Leave bread at the crossroads. And don't look.|Lass Brot an der Kreuzung. Und sieh nicht hin.
Psy v noci štekajú na nikoho.|At night the dogs bark at nobody.|Nachts bellen die Hunde niemanden an.
Uhlie je teplé, noc studená. Sadni si.|The coals are warm, the night is cold. Sit down.|Die Kohle ist warm, die Nacht kalt. Setz dich.
Vždy je tretia cesta. Tou nechoď.|There is always a third path. Don't take it.|Es gibt immer einen dritten Weg. Nimm ihn nicht.
Videl som tri mesiace. Bol som triezvy.|I saw three moons. I was sober.|Ich sah drei Monde. Ich war nüchtern.
Sochy sa v noci pohli. Zasa o krok.|The statues moved in the night. One step again.|Die Statuen haben sich nachts bewegt. Wieder ein Schritt.
Kedysi sme tu hrali divadlo, nie vojnu.|We used to stage plays here, not wars.|Früher spielten wir hier Theater, nicht Krieg.
Aténa vie všetko. Aj čo máš na večeru.|Athena knows everything. Even what's for dinner.|Athene weiß alles. Auch, was es zu essen gibt.
Mramor chladí nohy aj hlavu.|Marble cools the feet and the head.|Marmor kühlt Füße und Kopf.
Kto zaplatí za tie rozbité stĺpy?|Who will pay for all these broken columns?|Wer bezahlt die zerbrochenen Säulen?
Sova na streche ráta do štyroch.|The owl on the roof is counting to four.|Die Eule auf dem Dach zählt bis vier.
Olivový olej lieči všetko okrem hoplitov.|Olive oil cures everything except hoplites.|Olivenöl heilt alles außer Hopliten.
Tu sa nehovorí zbohom. Vezmú to doslova.|We don't say farewell here. They take it literally.|Hier sagt man nicht Lebewohl. Man nimmt es wörtlich.
Voda siaha mŕtvym po členky. A nám?|The water reaches the ankles of the dead. And ours?|Das Wasser reicht den Toten bis zum Knöchel. Und uns?
Mincu si nechaj. Raz sa zíde.|Keep that coin. You will need it one day.|Behalt die Münze. Du brauchst sie eines Tages.
Počul som babku. Je mŕtva dvadsať rokov.|I heard my grandmother. She has been dead twenty years.|Ich hörte Großmutter. Sie ist seit zwanzig Jahren tot.
Kerberos má tri hlavy a všetky majú hlad.|Cerberus has three heads and all of them are hungry.|Kerberos hat drei Köpfe, und alle haben Hunger.
Neobzeraj sa. To nie je povera.|Do not look back. That is no superstition.|Sieh nicht zurück. Das ist kein Aberglaube.
Hrmí bez oblakov. Už tretí deň.|Thunder without clouds. The third day now.|Donner ohne Wolken. Schon den dritten Tag.
Drž sa ďalej od stĺpov z bronzu.|Stay away from the bronze poles.|Bleib weg von den Bronzestäben.
Zeus kedysi hádzal blesky presnejšie.|Zeus used to aim his lightning better.|Zeus hat früher besser gezielt.
Vzduch je riedky, ceny husté.|The air is thin, the prices are thick.|Die Luft ist dünn, die Preise sind dick.
Hore je trón. A pri ňom starý smutný boh.|There is a throne up there. And a sad old god beside it.|Oben steht ein Thron. Daneben ein trauriger alter Gott.
Orly odleteli na juh. V lete.|The eagles have flown south. In summer.|Die Adler sind nach Süden geflogen. Im Sommer.
Popol v polievke, popol v posteli.|Ash in the soup, ash in the bed.|Asche in der Suppe, Asche im Bett.
Cisár mlčí. Asi hľadá, komu dať vinu.|The emperor is silent. Probably looking for someone to blame.|Der Kaiser schweigt. Er sucht wohl einen Schuldigen.
Všetky cesty vedú do Ríma. Aj tie zlé.|All roads lead to Rome. The bad ones too.|Alle Wege führen nach Rom. Auch die schlechten.
Ryby z Tiberu? Radšej nie.|Fish from the Tiber? Better not.|Fisch aus dem Tiber? Lieber nicht.
Z Pompejí prišlo dvesto ľudí. A jedna sliepka.|Two hundred people came from Pompeii. And one hen.|Aus Pompeji kamen zweihundert Leute. Und ein Huhn.
Kováč v hore búši aj v noci.|The smith in the mountain hammers even at night.|Der Schmied im Berg hämmert auch nachts.
Sibyla spálila ďalšiu knihu.|The Sibyl has burned another book.|Die Sibylle hat noch ein Buch verbrannt.
Ave! Pozor na nohy, mramor kĺže.|Ave! Mind your step, the marble is slippery.|Ave! Pass auf, der Marmor ist glatt.
Šepkaj. Háj počúva.|Whisper. The grove is listening.|Flüstere. Der Hain hört zu.
V jazere sú dva mesiace. Neverím ani jednému.|There are two moons in the lake. I trust neither.|Im See sind zwei Monde. Ich traue keinem.
Laň som videl raz. Potom som mesiac nehovoril.|I saw the hind once. Then I didn't speak for a month.|Ich sah die Hirschkuh einmal. Danach sprach ich einen Monat nicht.
Strieborný šíp v dverách. To je varovanie.|A silver arrow in the door. That is a warning.|Ein silberner Pfeil in der Tür. Das ist eine Warnung.
Lovci sem chodia. Domov nie.|Hunters come here. They don't go home.|Jäger kommen her. Heim gehen sie nicht.
Vošiel som dverami a vyšiel včera.|I walked through a door and came out yesterday.|Ich ging durch eine Tür und kam gestern heraus.
Nájom stúpol. Dom medzitým spadol.|The rent went up. The house came down.|Die Miete ist gestiegen. Das Haus ist eingestürzt.
Ianus sa usmieva. Otázka je, ktorou tvárou.|Janus is smiling. The question is with which face.|Janus lächelt. Die Frage ist, mit welchem Gesicht.
Chlieb! Čerstvý, zajtrajší!|Bread! Fresh, from tomorrow!|Brot! Frisch, von morgen!
Kto stratil kľúč? Našiel som ich tridsať.|Who lost a key? I found thirty.|Wer hat einen Schlüssel verloren? Ich fand dreißig.
Senát zasadá. Teda sedí. Teda spí.|The Senate is in session. That is, sitting. That is, asleep.|Der Senat tagt. Das heißt, er sitzt. Das heißt, er schläft.
Nechoď tou bránou, je pokazená.|Don't use that gate, it's broken.|Nimm nicht dieses Tor, es ist kaputt.
Tribúny sú plné, ale nikto nedýcha.|The stands are full, but nobody breathes.|Die Ränge sind voll, aber niemand atmet.
Stavil som na teba. Nesklam ma.|I bet on you. Don't let me down.|Ich habe auf dich gesetzt. Enttäusch mich nicht.
Palec dole od rána. Bolí ma len pohľad naň.|Thumbs down since morning. It hurts just to look.|Daumen runter seit dem Morgen. Schon das Hinsehen tut weh.
Levy sú dnes smutné. Nemajú chuť.|The lions are sad today. No appetite.|Die Löwen sind heute traurig. Kein Appetit.
Baranidlo je hotové. Chýba len odvaha.|The ram is ready. Only courage is missing.|Der Rammbock ist fertig. Nur der Mut fehlt.
Mars má rád víťazov. Porazených ešte viac.|Mars likes winners. The defeated even more.|Mars mag Sieger. Besiegte noch mehr.
Bolo to včera, alebo to ešte len bude?|Was that yesterday, or is it yet to come?|War das gestern, oder kommt es erst?
Moje deti sú staršie ako ja.|My children are older than I am.|Meine Kinder sind älter als ich.
Zvony bijú trinástu.|The bells are striking thirteen.|Die Glocken schlagen dreizehn.
Neponúkaj mu ani minútu.|Do not offer him even a minute.|Biete ihm keine einzige Minute an.
Listy padajú nahor. Zvykneš si.|The leaves fall upwards. You get used to it.|Die Blätter fallen nach oben. Man gewöhnt sich.
Ešte sme tu. To je najlepšia správa dňa.|We are still here. That is the best news of the day.|Wir sind noch da. Das ist die beste Nachricht des Tages.
Tu si už všetko dokončil. Ďalšie dejstvo ťa čaká za Veľkou bránou.|You have finished everything here. The next act awaits beyond the Great Gate.|Hier hast du alles erledigt. Der nächste Akt wartet hinter dem Großen Tor.
Veľká brána do Ríma spí. Prebudí ju až pád Dia.|The Great Gate to Rome is asleep. Only the fall of Zeus will wake it.|Das Große Tor nach Rom schläft. Erst der Fall des Zeus weckt es.
Na pobreží pod Olympom sa prebudila Veľká brána do Ríma!|The Great Gate to Rome has awakened on the shore below Olympus!|An der Küste unter dem Olymp ist das Große Tor nach Rom erwacht!
sovy|the owl|der Eule
olivy|the olive|des Ölbaums
štítu|the shield|des Schildes
hada|the serpent|der Schlange
Soška {0}|Statuette of {0}|Figur {0}
Tri majáky horia a reťaz prístavu klesla!|Three beacons burn and the harbour chain has dropped!|Drei Leuchtfeuer brennen, und die Hafenkette ist gesunken!
Kotol zovrel a Hekatina brána sa rozplynula!|The cauldron boiled and Hecate's gate dissolved!|Der Kessel kochte, und Hekates Tor löste sich auf!
Sova prikývla. Brána Aténinho chrámu je otvorená!|The owl nodded. The gate of Athena's temple is open!|Die Eule nickte. Das Tor zu Athenes Tempel ist offen!
Charón si vzal oboly a otvoril prievoz k Hádovi!|Charon took the obols and opened the crossing to Hades!|Charon nahm die Obolen und gab die Überfahrt zu Hades frei!
Bleskozvody sú nabité a hrom rozrazil bránu!|The lightning rods are charged and thunder burst the gate!|Die Blitzableiter sind geladen, und der Donner sprengte das Tor!
Tlak klesol a dvere vyhne sa otvorili!|The pressure fell and the forge doors opened!|Der Druck sank, und die Tore der Schmiede öffneten sich!
Laň vošla do hája a tŕne sa rozostúpili!|The hind entered the grove and the thorns parted!|Die Hirschkuh betrat den Hain, und die Dornen wichen!
Všetky tváre hľadia do budúcnosti. Brána sa otvorila!|All faces look to the future. The gate has opened!|Alle Gesichter blicken in die Zukunft. Das Tor ist offen!
Baranidlo rozbilo bránu Kolosea!|The ram has smashed the gate of the Colosseum!|Der Rammbock hat das Tor des Kolosseums zerschmettert!
Čas sa zastavil a brána k Saturnovi povolila!|Time stopped and the gate to Saturn gave way!|Die Zeit stand still, und das Tor zu Saturn gab nach!
Prístav zatvára reťaz. Povolí, keď budú horieť tri majáky.|A chain closes the harbour. It will drop once three beacons burn.|Eine Kette sperrt den Hafen. Sie sinkt, wenn drei Leuchtfeuer brennen.
Bránu drží kúzlo. Kotol pred ňou čaká na tri nočné byliny.|A spell holds the gate. The cauldron before it awaits three night herbs.|Ein Zauber hält das Tor. Der Kessel davor wartet auf drei Nachtkräuter.
Bránu otvorí len ten, kto si zapamätá, čo mu sova ukáže.|Only one who remembers what the owl shows can open the gate.|Nur wer sich merkt, was die Eule zeigt, öffnet das Tor.
Charón žiada tri oboly. Nesú ich velitelia mŕtvych.|Charon demands three obols. The captains of the dead carry them.|Charon verlangt drei Obolen. Die Anführer der Toten tragen sie.
Bránu poháňa hrom. Naláka ho len ten, kto stojí pri bleskozvode.|Thunder drives this gate. Stand by a lightning rod to lure it.|Der Donner treibt das Tor an. Nur wer am Blitzableiter steht, lockt ihn an.
Dvere drží para. Zatvor tri ventily, kým tlak nestúpne.|Steam holds the doors. Close three valves before the pressure rises.|Dampf hält die Tore. Schließ drei Ventile, bevor der Druck steigt.
Háj sa otvorí len Dianinej lani. Priveď ju sem.|The grove opens only for Diana's hind. Bring her here.|Der Hain öffnet sich nur für Dianas Hirschkuh. Bring sie her.
Brána čaká, kým všetky sochy ukážu tú istú tvár.|The gate waits until all the statues show the same face.|Das Tor wartet, bis alle Statuen dasselbe Gesicht zeigen.
Bránu rozbije len baranidlo. Doprevaď ho sem.|Only the battering ram can break this gate. Escort it here.|Nur der Rammbock bricht dieses Tor. Geleite ihn her.
Brána stojí mimo času. Vyhraj svoj čas pri troch presýpacích hodinách.|The gate stands outside time. Win your time at three hourglasses.|Das Tor steht außerhalb der Zeit. Gewinne deine Zeit an drei Sanduhren.
Reťaz Poseidónovho prístavu|Chain of Poseidon's Harbour|Kette von Poseidons Hafen
Brána troch ciest|Gate of the Three Roads|Tor der drei Wege
Brána Aténinho chrámu|Gate of Athena's Temple|Tor zu Athenes Tempel
Prievoz cez Styx|Crossing of the Styx|Überfahrt über den Styx
Brána hromu|Gate of Thunder|Tor des Donners
Dvere Vulkánovej vyhne|Doors of Vulcan's Forge|Tore zu Vulcanus' Schmiede
Tŕne posvätného hája|Thorns of the Sacred Grove|Dornen des heiligen Hains
Brána dvoch tvárí|Gate of Two Faces|Tor der zwei Gesichter
Brána Kolosea|Gate of the Colosseum|Tor des Kolosseums
Brána času|Gate of Time|Tor der Zeit
Tichý kormidelník|The Silent Helmsman|Der stille Steuermann
Kapitán utopených|Captain of the Drowned|Kapitän der Ertrunkenen
Hlásnik mŕtvych|Herald of the Dead|Herold der Toten
Maják sa chytá. Ostaň v kruhu, kým sa nerozhorí!|The beacon is catching fire. Stay in the circle until it blazes!|Das Leuchtfeuer fängt Feuer. Bleib im Kreis, bis es lodert!
Maják horí ({0}/3)|Beacon lit ({0}/3)|Leuchtfeuer brennt ({0}/3)
Najprv zanes bylinu, ktorú už nesieš|First deliver the herb you are carrying|Bring erst das Kraut weg, das du trägst
Bylina vonia ďaleko. Zanes ju do kotla!|The herb smells from afar. Take it to the cauldron!|Das Kraut duftet weithin. Bring es zum Kessel!
Kotol je prázdny. Prines nočnú bylinu.|The cauldron is empty. Bring a night herb.|Der Kessel ist leer. Bring ein Nachtkraut.
Bylina sa rozpustila ({0}/3)|The herb dissolved ({0}/3)|Das Kraut hat sich aufgelöst ({0}/3)
Sova mlčí, kým sú tu nepriatelia|The owl stays silent while enemies are near|Die Eule schweigt, solange Feinde da sind
Pozorne sleduj, ktoré sošky sa rozžiaria|Watch closely which statuettes light up|Achte genau darauf, welche Figuren aufleuchten
Najprv sa opýtaj zlatej sovy|Ask the golden owl first|Frag zuerst die goldene Eule
Zlá soška! Opýtaj sa sovy znova.|Wrong statuette! Ask the owl again.|Falsche Figur! Frag die Eule noch einmal.
Správne! Kolo {0}/3|Correct! Round {0}/3|Richtig! Runde {0}/3
Teraz ty. Dotkni sa sošiek v rovnakom poradí.|Your turn. Touch the statuettes in the same order.|Jetzt du. Berühre die Figuren in derselben Reihenfolge.
Tento velitel už svoj obol vydal|This captain has already given up the obol|Dieser Anführer hat seinen Obolus schon hergegeben
Tu kotví velitel mŕtvych. Poraz ho a vezmi mu obol.|A captain of the dead is moored here. Defeat him and take his obol.|Hier ankert ein Anführer der Toten. Besiege ihn und nimm seinen Obolus.
Máš obol pre Charóna ({0}/3)|You have an obol for Charon ({0}/3)|Du hast einen Obolus für Charon ({0}/3)
Bleskozvod je nabitý|The lightning rod is charged|Der Blitzableiter ist geladen
Bleskozvod je nabitý ({0}/3)|Lightning rod charged ({0}/3)|Blitzableiter geladen ({0}/3)
Stoj pri bleskozvode, kým sa blesk nezjaví, potom uskoč!|Stand by the rod until the lightning appears, then dodge!|Steh am Blitzableiter, bis der Blitz erscheint, dann weich aus!
Zásah! Ešte jeden blesk.|A hit! One more bolt.|Treffer! Noch ein Blitz.
Blesk minul bleskozvod. Stoj bližšie pri ňom.|The bolt missed the rod. Stand closer to it.|Der Blitz verfehlte den Ableiter. Steh näher dran.
Ventil je zatvorený ({0}/3). Ponáhľaj sa!|Valve closed ({0}/3). Hurry!|Ventil geschlossen ({0}/3). Beeil dich!
Para vyrazila ventily! Skús to znova, tlak už stúpa pomalšie.|Steam blew the valves open! Try again, the pressure now rises more slowly.|Der Dampf hat die Ventile aufgesprengt! Versuch es wieder, der Druck steigt jetzt langsamer.
Laň sa ťa nebojí. Kde zastane, tam na ňu číhajú.|The hind does not fear you. Wherever she stops, someone lies in wait.|Die Hirschkuh fürchtet dich nicht. Wo sie anhält, lauert man ihr auf.
Laň beží k háju. Choď za ňou!|The hind runs to the grove. Follow her!|Die Hirschkuh läuft zum Hain. Folge ihr!
Laň beží ďalej ({0}/4). Nestrať ju!|The hind runs on ({0}/4). Don't lose her!|Die Hirschkuh läuft weiter ({0}/4). Verlier sie nicht!
Lovci! Ochráň laň.|Hunters! Protect the hind.|Jäger! Beschütze die Hirschkuh.
Otočili sa dve sochy naraz a stráž sa prebudila|Two statues turned at once and the guard awoke|Zwei Statuen drehten sich zugleich, und die Wache erwachte
Do budúcnosti hľadia sochy: {0}/4|Statues facing the future: {0}/4|Statuen mit Blick in die Zukunft: {0}/4
Drž sa pri baranidle a čisti mu cestu|Stay by the ram and clear its path|Bleib beim Rammbock und räum ihm den Weg frei
Baranidlo sa pohlo. Drž sa pri ňom!|The ram is moving. Stay close to it!|Der Rammbock rollt. Bleib bei ihm!
Útok na baranidlo! ({0}/4)|The ram is under attack! ({0}/4)|Angriff auf den Rammbock! ({0}/4)
Baranidlo je pri bráne!|The ram is at the gate!|Der Rammbock ist am Tor!
Piesok sa sype! Poraz {0} nepriateľov, kým dobehne.|The sand is running! Defeat {0} enemies before it runs out.|Der Sand rinnt! Besiege {0} Feinde, bevor er durch ist.
Tento čas patrí tebe ({0}/3)|This time belongs to you ({0}/3)|Diese Zeit gehört dir ({0}/3)
Piesok dobehol. Otoč hodiny znova, dostaneš viac času.|The sand ran out. Turn the hourglass again, you will get more time.|Der Sand ist durch. Dreh die Uhr noch einmal, du bekommst mehr Zeit.
Maják|Beacon|Leuchtfeuer
Nočná bylina|Night Herb|Nachtkraut
Hekatin kotol|Hecate's Cauldron|Hekates Kessel
Zlatá sova|Golden Owl|Goldene Eule
Člnok mŕtvych|Boat of the Dead|Boot der Toten
Bleskozvod|Lightning Rod|Blitzableiter
Parný ventil|Steam Valve|Dampfventil
Dianina laň|Diana's Hind|Dianas Hirschkuh
Socha s dvoma tvárami|Two-faced Statue|Statue mit zwei Gesichtern
Baranidlo|Battering Ram|Rammbock
Drž sa v kruhu pri majáku: {0} %|Stay in the circle by the beacon: {0} %|Bleib im Kreis am Leuchtfeuer: {0} %
Zapáľ tri majáky na pobreží ({0}/3)|Light three beacons on the coast ({0}/3)|Entzünde drei Leuchtfeuer an der Küste ({0}/3)
Zanes bylinu do kotla pred bránou ({0}/3)|Take the herb to the cauldron by the gate ({0}/3)|Bring das Kraut zum Kessel vor dem Tor ({0}/3)
Nazbieraj nočné byliny pre kotol ({0}/3)|Gather night herbs for the cauldron ({0}/3)|Sammle Nachtkräuter für den Kessel ({0}/3)
Zopakuj, čo ukázala sova: {0}/{1}|Repeat what the owl showed: {0}/{1}|Wiederhole, was die Eule zeigte: {0}/{1}
Zapamätaj si, čo ukáže zlatá sova (kolo {0}/3)|Remember what the golden owl shows (round {0}/3)|Merk dir, was die goldene Eule zeigt (Runde {0}/3)
Zaplať Charónovi pri prievoze|Pay Charon at the crossing|Bezahle Charon an der Überfahrt
Poraz veliteľov mŕtvych a získaj oboly ({0}/3)|Defeat the captains of the dead and take their obols ({0}/3)|Besiege die Anführer der Toten und hol die Obolen ({0}/3)
Nalákaj blesky k trom bleskozvodom ({0}/3)|Lure lightning to three rods ({0}/3)|Locke Blitze zu drei Blitzableitern ({0}/3)
Zatvor ventily, kým stúpa tlak ({0}/3) · {1} s|Close the valves while the pressure rises ({0}/3) · {1} s|Schließ die Ventile, solange der Druck steigt ({0}/3) · {1} s
Zatvor rýchlo po sebe tri parné ventily|Close three steam valves in quick succession|Schließ schnell nacheinander drei Dampfventile
Doprevaď laň k háju|Escort the hind to the grove|Geleite die Hirschkuh zum Hain
Sleduj a chráň Dianinu laň ({0}/4)|Follow and protect Diana's hind ({0}/4)|Folge Dianas Hirschkuh und beschütze sie ({0}/4)
Otoč všetky sochy tvárou do budúcnosti ({0}/4). Dotyk otočí aj susednú.|Turn all statues to face the future ({0}/4). Touching one also turns its neighbour.|Dreh alle Statuen zur Zukunft ({0}/4). Eine Berührung dreht auch die nächste.
Doprevaď baranidlo k bráne: {0} %|Escort the ram to the gate: {0} %|Geleite den Rammbock zum Tor: {0} %
Spusti baranidlo a doprevaď ho k bráne Kolosea|Start the ram and escort it to the gate of the Colosseum|Setz den Rammbock in Gang und geleite ihn zum Tor des Kolosseums
Poraz nepriateľov: {0}/{1} · {2} s|Defeat enemies: {0}/{1} · {2} s|Besiege Feinde: {0}/{1} · {2} s
Vyhraj svoj čas pri presýpacích hodinách ({0}/3)|Win your time at the hourglasses ({0}/3)|Gewinne deine Zeit an den Sanduhren ({0}/3)
Prejdi portálom na Tróne času.|Step through the portal at the Throne of Time.|Geh durch das Portal am Thron der Zeit.
Čas znova plynie. Krajiny sú ti otvorené.|Time flows again. The lands are open to you.|Die Zeit fließt wieder. Die Länder stehen dir offen.
Cesta do Ríma|The Road to Rome|Der Weg nach Rom
Prejdi Veľkou bránou na pobreží pod Olympom.|Pass through the Great Gate on the shore below Olympus.|Geh durch das Große Tor an der Küste unter dem Olymp.
Tvoja cesta teraz vedie inam. Cez mapu sveta prejdi do krajiny: {0}|Your path now leads elsewhere. Use the world map to travel to: {0}|Dein Weg führt jetzt woandershin. Reise über die Weltkarte nach: {0}
Egypt|Egypt|Ägypten
Grécko|Greece|Griechenland
Rím|Rome|Rom
Delfy|Delphi|Delphi
Zátoka sietí|Cove of Nets|Bucht der Netze
Osada uhliarov|Charcoal Burners' Hamlet|Köhlersiedlung
Dolné Atény|Lower Athens|Unterstadt von Athen
Posledný prievozník|The Last Ferryman|Der letzte Fährmann
Dion pod Olympom|Dion below Olympus|Dion am Olymp
Tábor utečencov|Refugee Camp|Flüchtlingslager
Osada Nemi|Hamlet of Nemi|Siedlung Nemi
Subura|Subura|Subura
Gladiátorské mesto|Gladiators' Town|Stadt der Gladiatoren
Posledná hodina|The Last Hour|Die letzte Stunde
Rozvíjam mapu…|Unrolling the map…|Karte wird entrollt…
Zapáľ tri majáky a prístav ťa pustí k Poseidónovi.|Light three beacons and the harbour will let you through to Poseidon.|Entzünde drei Leuchtfeuer, und der Hafen lässt dich zu Poseidon.
Hekatin kotol chce tri nočné byliny. Nes ich po jednej, duchovia idú po ich vôni.|Hecate's cauldron wants three night herbs. Carry them one by one, spirits follow the scent.|Hekates Kessel will drei Nachtkräuter. Trag sie einzeln, Geister folgen dem Duft.
Zlatá sova ukáže poradie sošiek. Pozeraj sa pozorne a zopakuj ho.|The golden owl shows the order of the statuettes. Watch closely and repeat it.|Die goldene Eule zeigt die Reihenfolge der Figuren. Schau genau hin und wiederhole sie.
Charón vezme len oboly, ktoré nesú traja velitelia mŕtvych.|Charon accepts only the obols carried by the three captains of the dead.|Charon nimmt nur die Obolen, die drei Anführer der Toten tragen.
Postav sa k bleskozvodu, počkaj na blesk a uskoč. Hrom ti otvorí bránu.|Stand by a lightning rod, wait for the bolt and dodge. Thunder will open the gate.|Stell dich an einen Blitzableiter, warte auf den Blitz und weich aus. Der Donner öffnet dir das Tor.
Tri ventily držia paru vyhne. Zatvor ich rýchlo za sebou.|Three valves hold the steam of the forge. Close them quickly, one after another.|Drei Ventile halten den Dampf der Schmiede. Schließ sie schnell nacheinander.
Dianina laň pozná cestu do hája. Chráň ju pred lovcami.|Diana's hind knows the way to the grove. Protect her from the hunters.|Dianas Hirschkuh kennt den Weg zum Hain. Beschütze sie vor den Jägern.
Janusove sochy majú dve tváre. Otoč ich všetky k zajtrajšku.|The statues of Janus have two faces. Turn them all towards tomorrow.|Die Statuen des Janus haben zwei Gesichter. Dreh sie alle dem Morgen zu.
Baranidlo rozbije bránu Kolosea, ak sa pri ňom udržíš.|The ram will break the Colosseum gate if you stay by its side.|Der Rammbock bricht das Tor des Kolosseums, wenn du an seiner Seite bleibst.
Trojo presýpacích hodín ťa bude skúšať. Buď rýchlejší než piesok.|Three hourglasses will test you. Be faster than the sand.|Drei Sanduhren werden dich prüfen. Sei schneller als der Sand.
Filon sedí doma. Tentoraz som zamkla aj okno.|Filon is at home. This time I locked the window too.|Filon sitzt zu Hause. Diesmal habe ich auch das Fenster verriegelt.
Osud je vraj tiež len priadza. Tú by som rada videla.|They say fate is only yarn too. I would like to see that yarn.|Auch das Schicksal soll nur Garn sein. Dieses Garn würde ich gern sehen.
Pýthia hovorí v hádankách. Ja aspoň píšem čitateľne.|The Pythia speaks in riddles. At least my writing is legible.|Die Pythia spricht in Rätseln. Wenigstens schreibe ich leserlich.
Tú o tebe som si prepísal dvakrát.|The one about you I copied out twice.|Den Spruch über dich habe ich zweimal abgeschrieben.
Stoj pokojne. Cítia, keď sa bojíš.|Stand still. They can tell when you are afraid.|Steh still. Sie merken, wenn du Angst hast.
Tymianový med. Lepší nemajú ani na Olympe.|Thyme honey. They have none better on Olympus.|Thymianhonig. Besseren gibt es nicht einmal auf dem Olymp.
Do svätyne sa vchádza s čistými rukami. Alebo aspoň umytými.|You enter the shrine with clean hands. Or at least washed ones.|Das Heiligtum betritt man mit reinen Händen. Oder wenigstens mit gewaschenen.
Stráž si chrbát. Ja strážim dvere.|Watch your back. I watch the door.|Pass auf deinen Rücken auf. Ich passe auf die Tür auf.
Čajky zmĺkli. To nemám rád.|The gulls have gone quiet. I don't like it.|Die Möwen sind verstummt. Das mag ich nicht.
Dobrý čln pozná cestu domov aj sám.|A good boat finds its own way home.|Ein gutes Boot findet allein nach Hause.
More vždy niečo vráti. Len nie to, čo chceš.|The sea always gives something back. Just not what you want.|Das Meer gibt immer etwas zurück. Nur nicht das, was du willst.
Podrž mi tento koniec. Dobre, už môžeš ísť.|Hold this end for me. Good, you can go now.|Halt mir mal dieses Ende. Gut, jetzt kannst du gehen.
Ruky mám čierne, svedomie menej.|My hands are black, my conscience less so.|Meine Hände sind schwarz, mein Gewissen weniger.
V noci stromy praskajú. Aj tie, čo už dávno ležia.|At night the trees creak. Even the ones that fell long ago.|Nachts knarren die Bäume. Auch die, die längst am Boden liegen.
Toto nejedz. Ani tamto. Najlepšie nejedz nič.|Don't eat this. Or that. Best eat nothing at all.|Iss das nicht. Das auch nicht. Am besten iss gar nichts.
Najsilnejšie byliny rastú tam, kam sa nechodí.|The strongest herbs grow where nobody goes.|Die stärksten Kräuter wachsen dort, wo niemand hingeht.
Hlina si pamätá každý prst.|Clay remembers every finger.|Ton merkt sich jeden Finger.
Na tejto váze si ty. Nos ešte doladím.|This vase has you on it. I still have to fix the nose.|Auf dieser Vase bist du. An der Nase arbeite ich noch.
V každom kameni niekto stojí. Ja mu len otvorím.|Someone is standing in every stone. I just let them out.|In jedem Stein steht jemand. Ich mache ihm nur auf.
Nehýb sa! Škoda. To bola dobrá póza.|Don't move! Pity. That was a good pose.|Nicht bewegen! Schade. Das war eine gute Pose.
Moji žiaci sa ma prestali pýtať. To ma desí najviac.|My pupils have stopped asking me questions. That scares me most.|Meine Schüler fragen mich nichts mehr. Das macht mir am meisten Angst.
Viem, že nič neviem. A platia mi za to.|I know that I know nothing. And I get paid for it.|Ich weiß, dass ich nichts weiß. Und werde dafür bezahlt.
Na druhý breh sa každý ponáhľa len raz.|Everyone hurries to the far shore only once.|Ans andere Ufer hat es jeder nur einmal eilig.
Veslo je staršie než ja. A drží lepšie.|The oar is older than I am. And in better shape.|Das Ruder ist älter als ich. Und besser in Schuss.
Na stôl dávam stále dva taniere.|I still lay two plates on the table.|Ich decke immer noch für zwei.
Hmla prichádza od rieky. Vždy od rieky.|The mist comes from the river. Always from the river.|Der Nebel kommt vom Fluss. Immer vom Fluss.
Sadni si, kde chceš. Len nie pod tú dieru.|Sit where you like. Just not under that hole.|Setz dich, wohin du willst. Nur nicht unter das Loch.
Víno, olivy, syr. A strecha, keď ju opravím.|Wine, olives, cheese. And a roof, once I mend it.|Wein, Oliven, Käse. Und ein Dach, sobald ich es geflickt habe.
Kedysi som hrom počítal. Teraz počítam ticho.|I used to count thunder. Now I count silence.|Früher zählte ich den Donner. Jetzt zähle ich die Stille.
Na vrchol vedie veľa schodov. Dolu len jeden krok.|Many steps lead to the summit. Only one leads down.|Zum Gipfel führen viele Stufen. Hinunter nur ein Schritt.
Mama zamkla okno. Dvere nie!|Mum locked the window. Not the door!|Mama hat das Fenster verriegelt. Die Tür nicht!
Keď vyrastiem, budem mať vlastného tritóna.|When I grow up I will have my own triton.|Wenn ich groß bin, habe ich meinen eigenen Triton.
Kozy ma majú rady. Dúfam.|My goats love me. I hope.|Meine Ziegen mögen mich. Hoffe ich.
Harpyje spievajú falošne. Ale nahlas.|Harpies sing off key. But loudly.|Harpyien singen falsch. Aber laut.
Stoj rovno. Hľadia na nás predkovia.|Stand up straight. Our ancestors are watching.|Steh gerade. Unsere Ahnen sehen zu.
V tomto dome sa nepanikári pred obedom.|In this house nobody panics before lunch.|In diesem Haus gerät vor dem Mittagessen niemand in Panik.
Poriadok je polovica pravdy. Druhú práve hľadám.|Order is half the truth. I am looking for the other half.|Ordnung ist die halbe Wahrheit. Die andere Hälfte suche ich gerade.
Nedotýkaj sa zvitkov. Dýchaj tamtým smerom.|Don't touch the scrolls. Breathe that way.|Fass die Schriftrollen nicht an. Atme in die andere Richtung.
Cez rieku za jednu mincu. Späť za dve.|Across the river for one coin. Back again for two.|Über den Fluss für eine Münze. Zurück für zwei.
Rieka je starší pán. Neponáhľaj ju.|The river is an old gentleman. Don't rush him.|Der Fluss ist ein alter Herr. Hetz ihn nicht.
Štít vyššie! Tak. Teraz ťa hneď nezabijú.|Shield higher! There. Now they won't kill you right away.|Schild höher! So. Jetzt töten sie dich nicht gleich.
Otec by ti povedal, že máš slabý postoj.|My father would say your stance is weak.|Mein Vater würde sagen, dein Stand ist schwach.
Múka, voda, soľ. A žiadny popol, prosím.|Flour, water, salt. And no ash, please.|Mehl, Wasser, Salz. Und bitte keine Asche.
Kto je hladný, nech zdvihne ruku. Aj ty? Dobre.|Hands up if you are hungry. You too? Good.|Wer Hunger hat, hebt die Hand. Du auch? Gut.
Ukáž jazyk. Prežiješ.|Show me your tongue. You will live.|Zeig die Zunge. Du wirst es überleben.
Najlepší liek je odísť včas.|The best medicine is leaving in time.|Die beste Medizin ist, rechtzeitig zu gehen.
Našľapuj na mach, nie na konáre.|Step on the moss, not on the twigs.|Tritt aufs Moos, nicht auf die Zweige.
Les ťa videl skôr než ty jeho.|The forest saw you before you saw it.|Der Wald hat dich gesehen, bevor du ihn gesehen hast.
Hladina je dnes nepokojná. Niekto sa díva zdola.|The water is restless today. Someone is looking up from below.|Das Wasser ist heute unruhig. Jemand schaut von unten herauf.
Mince do vody nehádž. Vracia ich.|Don't throw coins into the water. It throws them back.|Wirf keine Münzen ins Wasser. Es wirft sie zurück.
Zámok sa neláme. Zámok sa presviedča.|You don't break a lock. You persuade it.|Ein Schloss bricht man nicht. Man überredet es.
Tieto dvere včera viedli do kuchyne.|Yesterday this door led to the kitchen.|Diese Tür führte gestern noch in die Küche.
Čerstvý chlieb! No, dnešný. Teda, asi dnešný.|Fresh bread! Well, today's. Probably today's.|Frisches Brot! Na ja, von heute. Wahrscheinlich von heute.
Kto sa naje, ten sa menej bojí.|A full belly is less afraid.|Wer satt ist, fürchtet sich weniger.
Hovoriť krátko je umenie. Preto mi to trvá dlho.|Speaking briefly is an art. That is why it takes me so long.|Sich kurz zu fassen ist eine Kunst. Darum brauche ich so lange.
Senát by to odložil na budúci týždeň.|The Senate would put it off until next week.|Der Senat würde es auf nächste Woche verschieben.
Nohy, nohy, nohy! Meč je len ozdoba.|Feet, feet, feet! The sword is only decoration.|Füße, Füße, Füße! Das Schwert ist nur Zierde.
Videl som horších. Aj tí sa volali hrdinovia.|I have seen worse. They were called heroes too.|Ich habe Schlechtere gesehen. Auch die nannte man Helden.
V aréne neplač. Piesok to aj tak vypije.|Don't cry in the arena. The sand drinks it anyway.|Wein nicht in der Arena. Der Sand trinkt es sowieso.
Potlesk trvá krátko. Jazvy dlhšie.|Applause is short. Scars last longer.|Applaus ist kurz. Narben halten länger.
Stoj, máš roztrhnutý rukáv. A nielen rukáv.|Wait, your sleeve is torn. And not only the sleeve.|Warte, dein Ärmel ist zerrissen. Und nicht nur der Ärmel.
Purpur je na víťazov. Na ostatných mám šedú.|Purple is for winners. For the rest I have grey.|Purpur ist für Sieger. Für die anderen habe ich Grau.
Idú presne. Len nie všetky rovnakým smerom.|They keep perfect time. Just not all in the same direction.|Sie gehen genau. Nur nicht alle in dieselbe Richtung.
Prišiel si skoro. Alebo už odchádzaš?|You are early. Or are you leaving already?|Du kommst früh. Oder gehst du schon?
Nefúkaj. Prosím ťa, nefúkaj.|Don't blow. Please, don't blow.|Nicht pusten. Bitte, nicht pusten.
Boli sme šesť. Oheň je stále jeden.|There were six of us. The fire is still one.|Wir waren sechs. Das Feuer ist immer noch eins.
Nesiem olej do lampy. Alebo som ho už priniesol?|I am bringing oil for the lamp. Or did I bring it already?|Ich bringe Öl für die Lampe. Oder habe ich es schon gebracht?
Zajtra som ťa videl! Mal si nový plášť.|I saw you tomorrow! You had a new cloak.|Ich habe dich morgen gesehen! Du hattest einen neuen Umhang.
Chaire! Ukáž čepeľ. Hrdzu cítim na tri kroky.|Khaire! Show me that blade. I can smell rust from three paces.|Chaire! Zeig mir die Klinge. Rost rieche ich auf drei Schritt.
Chaire! Len sa pozri! Pozeranie je zadarmo.|Khaire! Have a look! Looking is free.|Chaire! Schau dich um! Schauen kostet nichts.
Chaire! Iskra v tebe svieti jasnejšie než včera.|Khaire! The Spark in you shines brighter than yesterday.|Chaire! Der Funke in dir leuchtet heller als gestern.
Salve! Ukáž čepeľ. Hrdzu cítim na tri kroky.|Salve! Show me that blade. I can smell rust from three paces.|Salve! Zeig mir die Klinge. Rost rieche ich auf drei Schritt.
Salve! Len sa pozri! Pozeranie je zadarmo.|Salve! Have a look! Looking is free.|Salve! Schau dich um! Schauen kostet nichts.
Salve! Iskra v tebe svieti jasnejšie než včera.|Salve! The Spark in you shines brighter than yesterday.|Salve! Der Funke in dir leuchtet heller als gestern.
Kováčka|Smith|Schmiedin
Najprv odober ďalší uzol tejto vetvy.|Remove the next node of this branch first.|Entferne zuerst den nächsten Knoten dieses Zweigs.
Miesto na lište:|Slot on the bar:|Platz in der Leiste:
Základný úder ostáva na ľavom tlačidle.|The basic strike stays on the left button.|Der Grundangriff bleibt auf der linken Taste.
Schopnosť je na tomto mieste.|The skill is in this slot.|Die Fähigkeit liegt auf diesem Platz.
Klik: dať sem túto schopnosť namiesto: {0}|Click: put this skill here instead of: {0}|Klick: diese Fähigkeit hierher legen statt: {0}
Koniec vetvy: najsilnejšia pasívka|End of the branch: the strongest passive|Ende des Zweigs: die stärkste passive Eigenschaft
Pasívka vetvy|Branch passive|Passive Eigenschaft des Zweigs
Vetvy pasívok|Passive branches|Passive Zweige
Koniec vetvy|End of the branch|Ende des Zweigs
Schopnosti sa zmenili. Všetky body máš späť.|The skills have changed. All your points are back.|Die Fähigkeiten haben sich geändert. Du hast alle Punkte zurück.
poškodenie nepriateľom pod 35 % života|damage to enemies below 35% life|Schaden an Gegnern unter 35 % Leben
poškodenie nepriateľom, ktorí majú aspoň 90 % života|damage to enemies with at least 90% life|Schaden an Gegnern mit mindestens 90 % Leben
poškodenie omráčeným, zmrazeným a spomaleným|damage to stunned, frozen and slowed enemies|Schaden an betäubten, gefrorenen und verlangsamten Gegnern
poškodenie zblízka|damage at close range|Schaden im Nahkampf
poškodenie na diaľku|damage at long range|Schaden aus der Ferne
poškodenie, keď sú pri tebe aspoň štyria nepriatelia|damage while at least four enemies are near you|Schaden, wenn mindestens vier Gegner bei dir sind
poškodenie, keď máš menej ako 40 % života|damage while you are below 40% life|Schaden, wenn du unter 40 % Leben hast
poškodenie elitným nepriateľom|damage to elite enemies|Schaden an Elitegegnern
poškodenie horením, jedom a krvácaním|burning, poison and bleeding damage|Schaden durch Brand, Gift und Blutung
znížené poškodenie, keď máš menej ako 40 % života|reduced damage taken while below 40% life|weniger erlittener Schaden unter 40 % Leben
znížené poškodenie od bossov|reduced damage taken from bosses|weniger erlittener Schaden von Bossen
mana za zabitie|mana per kill|Mana pro Tötung
druhý dych: prežiješ smrteľný úder (raz za 60 s)|second wind: you survive a deadly blow (once every 60 s)|zweiter Atem: du überlebst einen tödlichen Schlag (einmal alle 60 s)
Rýchly úder. Dopĺňa zúrivosť a každý zásah pridá bod hnevu.|A quick strike. Restores rage, and every hit adds a point of fury.|Ein schneller Hieb. Füllt Wut auf, und jeder Treffer gibt einen Punkt Zorn.
Drvivé dupnutie|Crushing Stomp|Zermalmendes Stampfen
Dupneš a pred teba sa vyvalí tlaková vlna, ktorá odhodí celý zástup. Minie hnev: za každý bod je silnejšia a siaha ďalej.|You stomp, and a pressure wave rolls out in front of you and hurls back the whole crowd. Spends fury: every point makes it stronger and reach further.|Du stampfst auf, und eine Druckwelle rollt vor dir los und schleudert die ganze Schar zurück. Verbraucht Zorn: Jeder Punkt macht sie stärker und weiter.
Zasiahnutých omráči na 0,8 s|Stuns those hit for 0.8 s|Betäubt Getroffene für 0,8 s
Dosah +25 %|Range +25%|Reichweite +25 %
Rozpoltenie sveta: každé druhé dupnutie roztrhne zem do šiestich strán|Sundering of the World: every second stomp tears the ground in six directions|Spaltung der Welt: Jedes zweite Stampfen reißt den Boden in sechs Richtungen auf
Skok do davu|Leap into the Crowd|Sprung in die Menge
Vysoko vyskočíš, preletíš ponad nepriateľov a dopadom vyrazíš do zeme kráter. Minie hnev: za každý bod je dopad silnejší a širší.|You leap high, fly over your enemies and smash a crater into the ground as you land. Spends fury: every point makes the landing stronger and wider.|Du springst hoch, fliegst über die Gegner hinweg und schlägst beim Aufprall einen Krater in den Boden. Verbraucht Zorn: Jeder Punkt macht den Aufprall stärker und breiter.
Po dopade sa rozbehne druhá tlaková vlna|A second pressure wave follows the landing|Nach dem Aufprall folgt eine zweite Druckwelle
Kráter ostane 4 s horieť|The crater keeps burning for 4 s|Der Krater brennt 4 s weiter
Skok Minotaura: po dopade obrovské dupnutie s tlakovou vlnou|Leap of the Minotaur: a colossal stomp with a pressure wave on landing|Sprung des Minotaurus: nach dem Aufprall ein gewaltiges Stampfen mit Druckwelle
Posilní poškodenie a obranu, odhodí nepriateľov a naplní hnev až po okraj.|Strengthens damage and defence, hurls enemies away and fills your fury to the brim.|Stärkt Schaden und Verteidigung, schleudert Gegner weg und füllt deinen Zorn bis zum Rand.
Premeníš sa na Titana: obrovský, zúrivý, údery vysielajú rázové vlny a hnev nevyprchá.|You turn into a Titan: huge and furious, your strikes send out shock waves and your fury does not fade.|Du wirst zum Titanen: riesig und rasend, deine Hiebe senden Stoßwellen aus und dein Zorn verfliegt nicht.
Hod štítom|Shield Throw|Schildwurf
Hodíš štít, ktorý skáče z nepriateľa na nepriateľa a vráti sa ti do ruky. Minie hnev: za každý bod sa odrazí ešte raz.|You throw your shield. It bounces from enemy to enemy and returns to your hand. Spends fury: every point adds one more bounce.|Du wirfst deinen Schild. Er springt von Gegner zu Gegner und kehrt in deine Hand zurück. Verbraucht Zorn: Jeder Punkt gibt einen weiteren Abpraller.
Zasiahnutých omráči na 1 s|Stuns those hit for 1 s|Betäubt Getroffene für 1 s
Každý odraz je o 12 % silnejší|Every bounce is 12% stronger|Jeder Abpraller ist 12 % stärker
Aegida: prvé štyri zásahy vyvolajú tlakovú vlnu|Aegis: the first four hits release a pressure wave|Aegis: Die ersten vier Treffer lösen eine Druckwelle aus
Odveta|Retribution|Vergeltung
Zdvihneš štít a zachytíš tri štvrtiny každej rany. Po pustení sa zachytená sila vráti výbuchom. Každá zachytená rana pridá bod hnevu, výbuch hnev minie.|You raise your shield and catch three quarters of every blow. When you let go, the caught force returns as a blast. Every caught blow adds a point of fury, and the blast spends it.|Du hebst den Schild und fängst drei Viertel jedes Treffers ab. Beim Loslassen kehrt die gefangene Kraft als Druckstoß zurück. Jeder abgefangene Treffer gibt einen Punkt Zorn, der Druckstoß verbraucht ihn.
Štít zachytí 90 % rany|The shield catches 90% of a blow|Der Schild fängt 90 % eines Treffers ab
Každá zachytená rana vylieči 3 % života|Every caught blow heals 3% life|Jeder abgefangene Treffer heilt 3 % Leben
Hnev Achilla: po výbuchu 5 s +50 % poškodenie a o 20 % nižšie prijaté poškodenie|Wrath of Achilles: after the blast +50% damage and 20% less damage taken for 5 s|Zorn des Achilles: nach dem Druckstoß 5 s lang +50 % Schaden und 20 % weniger erlittener Schaden
Zvieranie falangy|Press of the Phalanx|Druck der Phalanx
Rana z milosti|Mercy Stroke|Gnadenstoß
Sám proti légii|Alone Against the Legion|Allein gegen die Legion
Kto padne posledný|Last to Fall|Wer zuletzt fällt
Nílske záplavy|Flood of the Nile|Nilflut
Rozklad|Decay|Verwesung
Dvanásť brán noci|Twelve Gates of Night|Zwölf Tore der Nacht
Druhý dych|Second Wind|Zweiter Atem
Bronzová koža|Bronze Skin|Bronzehaut
Skamenený zástup|Petrified Host|Versteinerte Schar
Pavéza proti bohom|Bulwark Against the Gods|Schutzwehr gegen die Götter
Posledná hradba|The Last Rampart|Der letzte Wall
Beh do Maratónu|Run to Marathon|Lauf nach Marathon
Posol spoza obzoru|Messenger from Beyond|Bote von jenseits des Horizonts
Prvý úder|First Strike|Erstschlag
Zlodej minút|Thief of Minutes|Minutendieb
Prameň mágie|Wellspring of Magic|Quell der Magie
Popol Alexandrie|Ashes of Alexandria|Asche Alexandrias
Zvitok búrky|Scroll of the Storm|Schriftrolle des Sturms
Siedma pečať|The Seventh Seal|Das siebte Siegel
Mince pre Cháróna|Coins for Charon|Münzen für Charon
Lovec hrdinov|Hunter of Heroes|Heldenjäger
Kocky sú hodené|The Die Is Cast|Die Würfel sind gefallen
Deviaty život|The Ninth Life|Das neunte Leben
+6 % poškodenie|+6% damage|+6 % Schaden
+8 % poškodenie|+8% damage|+8 % Schaden
+10 % poškodenie|+10% damage|+10 % Schaden
+3 % kritická šanca tejto schopnosti|+3% critical chance of this skill|+3 % kritische Chance dieser Fähigkeit
+4 % kritická šanca tejto schopnosti|+4% critical chance of this skill|+4 % kritische Chance dieser Fähigkeit
Zúrivý rytmus|Furious Rhythm|Rasender Rhythmus
Každý druhý úder pridá o bod hnevu viac.|Every second strike adds one more point of fury.|Jeder zweite Hieb gibt einen Punkt Zorn mehr.
Oblasť +5 %|Area +5%|Bereich +5 %
Oblasť +6 %|Area +6%|Bereich +6 %
Oblasť +8 %|Area +8%|Bereich +8 %
Oblasť +10 %|Area +10%|Bereich +10 %
Oblasť +20 %|Area +20%|Bereich +20 %
Dobiť ležiaceho|Finish the Fallen|Den Gefallenen erledigen
Omráčení nepriatelia dostanú od úderu o 60 % vyššie poškodenie.|Stunned enemies take 60% more damage from the strike.|Betäubte Gegner erleiden durch den Hieb 60 % mehr Schaden.
Za prvou vlnou sa vyvalia ešte dve slabšie.|Two weaker waves follow the first one.|Auf die erste Welle folgen zwei schwächere.
Ešte jedna vlna|One more wave|Eine weitere Welle
Kruh skazy|Circle of Ruin|Kreis des Verderbens
Tlaková vlna sa valí na všetky strany.|The pressure wave rolls out in all directions.|Die Druckwelle rollt in alle Richtungen.
Zasiahnutých omráči o 0,7 s dlhšie|Stuns those hit for 0.7 s longer|Betäubt Getroffene 0,7 s länger
Každé dupnutie roztrhne zem do ôsmich strán a každé druhé privolá meteority.|Every stomp tears the ground in eight directions and every second one calls down meteorites.|Jedes Stampfen reißt den Boden in acht Richtungen auf und jedes zweite ruft Meteoriten herbei.
Rozbitá dlažba|Shattered Pavement|Zerschmettertes Pflaster
Zem v dráhe vlny sa 3 s trasie a zraňuje všetkých, čo na nej stoja.|The ground in the path of the wave shakes for 3 s and hurts everyone standing on it.|Der Boden in der Bahn der Welle bebt 3 s lang und verletzt alle, die darauf stehen.
Silnejšie odhodenie|Stronger knockback|Stärkeres Zurückstoßen
+2 % poškodenie za každý minutý bod hnevu|+2% damage for every point of fury spent|+2 % Schaden für jeden verbrauchten Punkt Zorn
Váha hnevu|Weight of Fury|Gewicht des Zorns
Každý minutý bod hnevu pridá dupnutiu ešte 8 % poškodenia.|Every point of fury spent adds another 8% damage to the stomp.|Jeder verbrauchte Punkt Zorn gibt dem Stampfen weitere 8 % Schaden.
Séria skokov|Chain of Leaps|Sprungserie
Pád hviezdy|Falling Star|Fallender Stern
Z miesta dopadu sa rozbehne šesť ohnivých trhlín.|Six burning cracks run out from the landing spot.|Vom Aufprallort laufen sechs brennende Risse aus.
Po dopade sa zosypú horiace skaly|Burning rocks rain down after the landing|Nach dem Aufprall prasseln brennende Felsen herab
Jama levova|The Lions' Den|Löwengrube
Dopad vtiahne nepriateľov z okolia a rozdrví ich.|The landing drags nearby enemies in and crushes them.|Der Aufprall zieht Gegner aus der Umgebung heran und zermalmt sie.
Po skoku dostávaš 4 s o 40 % nižšie poškodenie|After the leap you take 40% less damage for 4 s|Nach dem Sprung erleidest du 4 s lang 40 % weniger Schaden
Po dopade sa zem roztrhne a okolie zasypú meteority.|After the landing the ground tears open and meteorites bury the surroundings.|Nach dem Aufprall reißt der Boden auf und Meteoriten hageln auf die Umgebung.
Omráčenie dlhšie o 0,2 s|Stun lasts 0.2 s longer|Betäubung 0,2 s länger
Omráčenie dlhšie o 0,3 s|Stun lasts 0.3 s longer|Betäubung 0,3 s länger
Srdce krátera|Heart of the Crater|Herz des Kraters
V strede dopadu dostanú nepriatelia dvojnásobné poškodenie.|Enemies at the centre of the landing take double damage.|Gegner in der Mitte des Aufpralls erleiden doppelten Schaden.
Prebíjanie −4 %|Cooldown −4%|Abklingzeit −4 %
Prebíjanie −5 %|Cooldown −5%|Abklingzeit −5 %
Nenásytný|Insatiable|Unersättlich
Po dopade ti ostanú dva body hnevu.|You keep two points of fury after landing.|Nach dem Aufprall bleiben dir zwei Punkte Zorn.
Dych sopky|Breath of the Volcano|Atem des Vulkans
Zemetrasenie pridá dva body hnevu.|The earthquake adds two points of fury.|Das Erdbeben gibt zwei Punkte Zorn.
Popraskané brnenia|Cracked Armour|Geborstene Rüstungen
Zasiahnutí dostávajú 4 s o 20 % vyššie poškodenie.|Those hit take 20% more damage for 4 s.|Getroffene erleiden 4 s lang 20 % mehr Schaden.
+6 % trvanie|+6% duration|+6 % Dauer
+8 % trvanie|+8% duration|+8 % Dauer
+10 % trvanie|+10% duration|+10 % Dauer
Oko víru|Eye of the Whirl|Auge des Wirbels
Prvé štyri sekundy víru dostávaš o 25 % nižšie poškodenie.|You take 25% less damage during the first four seconds of the whirl.|In den ersten vier Sekunden des Wirbels erleidest du 25 % weniger Schaden.
Rozkrútená oceľ|Spinning Steel|Wirbelnder Stahl
Čepele sekajú o 20 % rýchlejšie.|The blades cut 20% faster.|Die Klingen schneiden 20 % schneller.
Vôňa krvi|Scent of Blood|Geruch von Blut
Pokrik pridá aj 8 % kritickú šancu a kradnutie života.|The shout also adds 8% critical chance and life steal.|Der Schrei gibt auch 8 % kritische Chance und Lebensraub.
Ohlušujúci rev|Deafening Roar|Ohrenbetäubendes Gebrüll
Pokrik omráči okolie na 1,5 s.|The shout stuns everyone around for 1.5 s.|Der Schrei betäubt die Umgebung für 1,5 s.
Tieň kolosa|Shadow of the Colossus|Schatten des Kolosses
Titan má o 25 % väčšiu oblasť účinku všetkých schopností.|The Titan has 25% larger area of effect on all skills.|Der Titan hat bei allen Fähigkeiten 25 % größeren Wirkungsbereich.
Krok cez hory|Stride over Mountains|Schritt über die Berge
Titan je o 20 % rýchlejší a útočí o 15 % rýchlejšie.|The Titan moves 20% faster and attacks 15% faster.|Der Titan ist 20 % schneller und greift 15 % schneller an.
Dva štíty|Two Shields|Zwei Schilde
Hodíš naraz dva štíty.|You throw two shields at once.|Du wirfst zwei Schilde auf einmal.
Ešte jeden štít|One more shield|Ein weiterer Schild
Nabrúsená hrana|Honed Edge|Geschliffene Kante
Zasiahnutí hlboko krvácajú.|Those hit bleed heavily.|Getroffene bluten stark.
+3 odrazy|+3 bounces|+3 Abpraller
+1 odraz|+1 bounce|+1 Abpraller
Štít Perzea|Shield of Perseus|Schild des Perseus
Štít sa nevráti: 6 s okolo teba krúži a drví všetko, čoho sa dotkne.|The shield does not return: it circles you for 6 s and crushes everything it touches.|Der Schild kehrt nicht zurück: Er umkreist dich 6 s lang und zermalmt alles, was er berührt.
Diova Aegida|Aegis of Zeus|Aegis des Zeus
Kam štít letí, tam udrie vlna bleskov. Odrazí sa ešte štyrikrát.|A wave of lightning strikes where the shield flies. It bounces four more times.|Wohin der Schild fliegt, schlägt eine Welle von Blitzen ein. Er prallt noch viermal ab.
Nekonečný odraz|Endless Bounce|Endloser Abpraller
Každý odraz je o ďalších 10 % silnejší.|Every bounce is another 10% stronger.|Jeder Abpraller ist weitere 10 % stärker.
Verný štít|Faithful Shield|Treuer Schild
Keď sa ti štít vráti do ruky, vylieči 4 % života.|When the shield returns to your hand, it heals 4% life.|Wenn der Schild in deine Hand zurückkehrt, heilt er 4 % Leben.
Zrkadlo hnevu|Mirror of Wrath|Spiegel des Zorns
Každá zachytená rana udrie späť útočníka.|Every caught blow strikes back at the attacker.|Jeder abgefangene Treffer schlägt auf den Angreifer zurück.
Štít zachytí ranu celú|The shield catches the whole blow|Der Schild fängt den ganzen Treffer ab
Dlhá stráž|Long Watch|Lange Wache
Štít udržíš dvakrát dlhšie a každá rana ťa vylieči.|You hold the shield twice as long and every blow heals you.|Du hältst den Schild doppelt so lange und jeder Treffer heilt dich.
So štítom hore nespomalíš|You are not slowed with the shield raised|Mit erhobenem Schild wirst du nicht langsamer
Prasknutie hrádze|Bursting Dam|Dammbruch
Po výbuchu sa rozbehne druhá, väčšia tlaková vlna.|A second, larger pressure wave follows the blast.|Auf den Druckstoß folgt eine zweite, größere Druckwelle.
Zem sa roztrhne do ôsmich strán|The ground tears open in eight directions|Der Boden reißt in acht Richtungen auf
Tristo Sparťanov|Three Hundred Spartans|Dreihundert Spartaner
Výbuch zastaví čas a povolá štyroch prízračných legionárov.|The blast stops time and summons four ghostly legionaries.|Der Druckstoß hält die Zeit an und ruft vier geisterhafte Legionäre.
Zachytená rana vylieči o 1 % života viac|A caught blow heals 1% more life|Ein abgefangener Treffer heilt 1 % Leben mehr
Protiúder|Counterblow|Gegenschlag
Po použití máš 4 s o 40 % vyššie poškodenie.|After use you deal 40% more damage for 4 s.|Nach dem Einsatz verursachst du 4 s lang 40 % mehr Schaden.
Uväznená sila|Captive Force|Gefangene Kraft
Zachytená sila posilní výbuch o polovicu viac.|The caught force strengthens the blast by half as much again.|Die gefangene Kraft verstärkt den Druckstoß um die Hälfte mehr.
Cesta arény|Path of the Arena|Pfad der Arena
Pasívky, ktoré platia pre všetky schopnosti gladiátora. Údery nabíjajú hnev, dupnutie, skok a štít ho míňajú.|Passives that apply to all of the gladiator's skills. Strikes build fury; the stomp, the leap and the shield spend it.|Passive Eigenschaften für alle Fähigkeiten des Gladiators. Hiebe laden Zorn auf; Stampfen, Sprung und Schild verbrauchen ihn.
Hnev vyprchá o 3 s neskôr|Fury fades 3 s later|Zorn verfliegt 3 s später
Hnev pojme o bod viac|Fury holds one more point|Zorn fasst einen Punkt mehr
Úder má 20 % šancu pridať o bod hnevu viac|A strike has a 20% chance to add one more point of fury|Ein Hieb gibt mit 20 % Chance einen Punkt Zorn mehr
Každý minutý bod hnevu pridá ďalšie 2 % poškodenia|Every point of fury spent adds another 2% damage|Jeder verbrauchte Punkt Zorn gibt weitere 2 % Schaden
Večný hnev|Eternal Fury|Ewiger Zorn
Hnev pojme o ďalší bod viac a s 30 % šancou sa pri použití neminie.|Fury holds another point and has a 30% chance not to be spent when used.|Zorn fasst noch einen Punkt mehr und wird mit 30 % Chance beim Einsatz nicht verbraucht.
Krv arény|Blood of the Arena|Blut der Arena
Každý minutý bod hnevu ťa vylieči o 1,5 % života.|Every point of fury spent heals you for 1.5% life.|Jeder verbrauchte Punkt Zorn heilt dich um 1,5 % Leben.
Štít|Shield|Schild
Živá hradba|Living Rampart|Lebender Wall
Za každý nazbieraný bod hnevu dostávaš o 3 % nižšie poškodenie.|You take 3% less damage for every point of fury gathered.|Für jeden gesammelten Punkt Zorn erleidest du 3 % weniger Schaden.
Kolos|Colossus|Koloss
Dedičstvo Titanov|Legacy of the Titans|Erbe der Titanen
Tvoje omráčenia trvajú o 50 % dlhšie a omráčení dostávajú vyššie poškodenie.|Your stuns last 50% longer and stunned enemies take more damage.|Deine Betäubungen halten 50 % länger an und Betäubte erleiden mehr Schaden.
Údery a prijaté rany ho nabíjajú. Dupnutie, skok, hod štítom, odveta a poprava ho minú a sú o to silnejšie.|Your strikes and the blows you take build it up. Stomp, leap, shield throw, retribution and execution spend it and hit that much harder.|Deine Hiebe und erlittene Treffer laden ihn auf. Stampfen, Sprung, Schildwurf, Vergeltung und Hinrichtung verbrauchen ihn und treffen umso härter.
Najprv odober spojenie s touto schopnosťou.|Remove the bond with this skill first.|Entferne zuerst die Verbindung mit dieser Fähigkeit.
Spojenia|Bonds|Verbindungen
Spojenie|Bond|Verbindung
Štýl:|Style:|Stil:
Spojenia tejto schopnosti|Bonds of this skill|Verbindungen dieser Fähigkeit
platia, keď poznáš obe|active once you know both|gelten, wenn du beide kennst
Spí: jednu zo schopností nemáš naučenú.|Dormant: you have not learned one of the skills.|Ruht: Eine der Fähigkeiten hast du nicht gelernt.
Najprv sa nauč obe schopnosti.|Learn both skills first.|Lerne zuerst beide Fähigkeiten.
Spojenie sa prebudí, keď poznáš obe jeho schopnosti. Farba ukazuje, ku ktorému štýlu patrí.|A bond awakens when you know both of its skills. Its colour shows which style it belongs to.|Eine Verbindung erwacht, wenn du beide Fähigkeiten kennst. Die Farbe zeigt, zu welchem Stil sie gehört.
Rýchle údery, veľa hnevu, silné zakončenie.|Fast strikes, plenty of fury, a mighty finish.|Schnelle Hiebe, viel Zorn, ein mächtiger Abschluss.
Vydržíš, držíš nepriateľov na mieste a vraciaš rany.|You endure, hold enemies in place and strike back.|Du hältst aus, hältst Gegner fest und schlägst zurück.
Ťažké rany do celého davu.|Heavy blows into the whole crowd.|Schwere Schläge in die ganze Menge.
Dopad na úlovok|Landing on the Catch|Sprung auf den Fang
Skok do davu zraní spútaných nepriateľov dvojnásobne.|Leap into the Crowd deals double damage to netted enemies.|Sprung in die Menge fügt gefesselten Gegnern doppelten Schaden zu.
Vrátená stráž|Returning Guard|Rückkehrende Wacht
Štít, ktorý sa ti vráti do ruky, zachytí tri štvrtiny najbližšej rany a pridá bod hnevu. Platí 4 s.|A shield that returns to your hand absorbs three quarters of the next blow and grants a point of fury. Lasts 4 s.|Ein Schild, der in deine Hand zurückkehrt, fängt drei Viertel des nächsten Treffers ab und gibt einen Punkt Zorn. Hält 4 s.
Výkrik víťaza|Victor's Shout|Ruf des Siegers
Zabitie popravou skráti prebíjanie Vojnového pokriku o 4 s.|Killing with Execution shortens the cooldown of War Cry by 4 s.|Ein Kill mit Hinrichtung verkürzt die Abklingzeit von Kriegsschrei um 4 s.
Tanec v ohni|Dance in the Fire|Tanz im Feuer
Vír čepelí zraňuje v Kruhu arény o 40 % viac.|Blade Whirl deals 40% more damage inside the Arena Ring.|Klingenwirbel richtet im Arenaring 40 % mehr Schaden an.
Dozvuk|Aftershock|Nachbeben
Prvé dupnutie do 5 s po Zemetrasení vyvolá ešte jednu vlnu na všetky strany.|The first stomp within 5 s of Earthquake sends out one more wave in every direction.|Das erste Stampfen innerhalb von 5 s nach Erdbeben löst eine weitere Welle in alle Richtungen aus.
Ozvena arény|Echo of the Arena|Echo der Arena
Odveta použitá v Kruhu arény sa odrazí od plameňov a zasiahne všetkých vnútri ešte raz.|Retribution used inside the Arena Ring rebounds off the flames and hits everyone inside once more.|Vergeltung im Arenaring prallt von den Flammen ab und trifft alle darin noch einmal.
Sieť|Net|Netz
Hodíš ťažkú sieť, ktorá spúta celú skupinu a pritiahne ju k tebe. Za ulovených pribudne hnev. Skok, dupnutie a iné rany potom trafia všetkých naraz.|You throw a heavy net that binds a whole group and drags it towards you. Every catch builds fury. Leap, stomp and other blows then hit them all at once.|Du wirfst ein schweres Netz, das eine ganze Gruppe fesselt und zu dir zieht. Jeder Fang bringt Zorn. Sprung, Stampfen und andere Schläge treffen danach alle auf einmal.
Spútanie dlhšie o 0,6 s|Binding lasts 0.6 s longer|Fesselung hält 0,6 s länger
Sieť je o 25 % väčšia|The net is 25% larger|Das Netz ist 25 % größer
Spútaní dostávajú 4 s o 20 % vyššie poškodenie|Netted enemies take 20% more damage for 4 s|Gefesselte erleiden 4 s lang 20 % mehr Schaden
Sieť Skylly: na mieste dopadu sa otvorí vír, ktorý vťahuje celé okolie|Net of Scylla: a vortex opens where it lands and drags in everything around|Netz der Skylla: Am Aufschlagort öffnet sich ein Strudel, der die ganze Umgebung einsaugt
Poprava|Execution|Hinrichtung
Jeden ťažký úder na jedného nepriateľa. Čím menej života mu ostáva, tým viac ho zraní, až do dva a pol násobku. Minie všetok hnev.|One heavy blow against a single enemy. The less life it has left, the more it hurts, up to two and a half times. Spends all your fury.|Ein schwerer Hieb gegen einen einzelnen Gegner. Je weniger Leben er noch hat, desto härter trifft er, bis zum Zweieinhalbfachen. Verbraucht den ganzen Zorn.
Zabitie vráti dva body hnevu|A kill returns two points of fury|Ein Kill gibt zwei Punkte Zorn zurück
Posledný výkrik: popravený vybuchne a zraní okolie|Last Scream: the executed enemy explodes and wounds everyone around|Letzter Schrei: Der Hingerichtete explodiert und verletzt die Umgebung
Kruh arény|Arena Ring|Arenaring
Okolo teba vyšľahne ohnivý kruh. Kto je vnútri, neutečie, a plamene pália každého, kto sa k nim priblíži. Kým v kruhu stojíš, sám pribúda hnev.|A ring of fire flares up around you. No one inside can escape, and the flames burn anyone who comes near. While you stand in the ring, fury builds on its own.|Um dich lodert ein Feuerring auf. Wer drinnen ist, entkommt nicht, und die Flammen verbrennen jeden, der ihnen nahe kommt. Solange du im Ring stehst, wächst der Zorn von selbst.
+2 s trvanie|+2 s duration|+2 s Dauer
Prebíjanie −4 s|Cooldown −4 s|Abklingzeit −4 s
Nepriatelia vnútri dostávajú o 20 % vyššie poškodenie|Enemies inside take 20% more damage|Gegner im Inneren erleiden 20 % mehr Schaden
Výzva bohom: zem sa roztrhne do ôsmich strán|Challenge to the Gods: the ground tears open in eight directions|Herausforderung an die Götter: Der Boden reißt in acht Richtungen auf
Tri siete|Three Nets|Drei Netze
Hodíš tri siete vedľa seba, každá však zraňuje o niečo menej.|You throw three nets side by side, though each deals a little less damage.|Du wirfst drei Netze nebeneinander, jedes richtet aber etwas weniger Schaden an.
Ostnatá sieť|Barbed Net|Stachelnetz
Povrazy sú samý háčik: spútaní krvácajú a sieť ich stále zraňuje.|The ropes are full of hooks: netted enemies bleed and the net keeps wounding them.|Die Seile sind voller Haken: Gefesselte bluten und das Netz verletzt sie weiter.
Spútaní dostávajú o 30 % vyššie poškodenie|Netted enemies take 30% more damage|Gefesselte erleiden 30 % mehr Schaden
Rybárov ťah|Fisherman's Pull|Fischerzug
Sieť dotiahneš až k nohám a spútaných rozdrví náraz.|You drag the net right to your feet and the impact crushes everyone in it.|Du ziehst das Netz bis vor deine Füße und der Aufprall zermalmt die Gefesselten.
Héfaistova sieť|Net of Hephaestus|Netz des Hephaistos
Sieť z čarovného kovu drží o 1,5 s dlhšie a po celej ploche do nej bijú blesky.|A net of enchanted metal holds 1.5 s longer and lightning strikes all over it.|Ein Netz aus verzaubertem Metall hält 1,5 s länger und überall schlagen Blitze ein.
Bohatý úlovok|Rich Catch|Reicher Fang
Sieť pridá dva body hnevu navyše.|The net grants two extra points of fury.|Das Netz gibt zwei zusätzliche Punkte Zorn.
Olovené závažia|Lead Weights|Bleigewichte
Spútaní dostávajú 4 s o 25 % vyššie poškodenie.|Netted enemies take 25% more damage for 4 s.|Gefesselte erleiden 4 s lang 25 % mehr Schaden.
Rozťatie|Cleaving|Spaltung
Úder rozpoltí zem a trhliny zrania všetkých za cieľom.|The blow splits the ground and the cracks wound everyone behind the target.|Der Hieb spaltet den Boden und die Risse verletzen alle hinter dem Ziel.
Z trhliny vyletia horiace skaly|Burning rocks fly out of the crack|Aus dem Riss fliegen brennende Felsen
Séria kata|Headsman's Streak|Serie des Henkers
Keď poprava zabije, môžeš ju hneď použiť znova.|When Execution kills, you can use it again right away.|Wenn die Hinrichtung tötet, kannst du sie sofort wieder einsetzen.
Zabitie vráti ďalšie tri body hnevu|A kill returns three more points of fury|Ein Kill gibt drei weitere Punkte Zorn zurück
Postrach davu|Terror of the Crowd|Schrecken der Menge
Keď poprava zabije, celé okolie na 2 s zmeravie od hrôzy.|When Execution kills, everyone around freezes in terror for 2 s.|Wenn die Hinrichtung tötet, erstarrt die ganze Umgebung 2 s vor Schrecken.
Zabitie vylieči 10 % života|A kill heals 10% of your life|Ein Kill heilt 10 % Leben
Hádov rozsudok|Judgement of Hades|Urteil des Hades
Nepriatelia pod 35 % života dostanú trojnásobné poškodenie a z miesta popravy vyletia duše.|Enemies below 35% life take triple damage and souls fly out from the place of execution.|Gegner unter 35 % Leben erleiden dreifachen Schaden und vom Ort der Hinrichtung steigen Seelen auf.
Palec dolu|Thumbs Down|Daumen nach unten
Nepriatelia pod 20 % života dostanú trojnásobné poškodenie.|Enemies below 20% life take triple damage.|Gegner unter 20 % Leben erleiden dreifachen Schaden.
Pocta víťazovi|Honour to the Victor|Ehre dem Sieger
Zabitie popravou vylieči 8 % života.|A kill with Execution heals 8% of your life.|Ein Kill mit Hinrichtung heilt 8 % Leben.
Rozpálený piesok|Scorching Sand|Glühender Sand
V celom kruhu horí zem.|The ground burns throughout the ring.|Im ganzen Ring brennt der Boden.
Domáca aréna|Home Arena|Heimarena
Kým stojíš v kruhu, dostávaš o 25 % nižšie poškodenie a liečiš sa.|While you stand in the ring, you take 25% less damage and heal.|Solange du im Ring stehst, erleidest du 25 % weniger Schaden und heilst dich.
V kruhu útočíš o 25 % rýchlejšie|You attack 25% faster inside the ring|Im Ring greifst du 25 % schneller an
Slučka|Noose|Schlinge
Kruh sa sťahuje a tlačí nepriateľov k tebe.|The ring tightens and pushes enemies towards you.|Der Ring zieht sich zusammen und drängt die Gegner zu dir.
Nepriatelia vnútri dostávajú o 30 % vyššie poškodenie|Enemies inside take 30% more damage|Gegner im Inneren erleiden 30 % mehr Schaden
Koloseum|Colosseum|Kolosseum
Do kruhu vstúpia traja prízrační legionári a po obvode udierajú blesky.|Three ghostly legionaries enter the ring and lightning strikes along its edge.|Drei geisterhafte Legionäre betreten den Ring und am Rand schlagen Blitze ein.
Rev tribún|Roar of the Stands|Gebrüll der Ränge
V kruhu pribúda hnev o 40 % rýchlejšie.|Fury builds 40% faster inside the ring.|Im Ring wächst der Zorn 40 % schneller.
Žiadny únik|No Escape|Kein Entkommen
Plamene na okraji zraňujú dvakrát viac.|The flames at the edge deal twice the damage.|Die Flammen am Rand richten doppelten Schaden an.
+5 % kritická šanca tejto schopnosti|+5% critical chance for this skill|+5 % kritische Chance dieser Fähigkeit
+3 % poškodenie za každý minutý bod hnevu|+3% damage for every point of fury spent|+3 % Schaden für jeden verbrauchten Punkt Zorn
Strely nechávajú na nepriateľovi stopy a robia z neho korisť. Sokol a Smrtiaca strela stopy minú: za každú zrania o 15 % viac.|Arrows leave marks on an enemy and make it your prey. The Falcon and the Deadly Shot spend the marks: each one adds 15% more damage.|Pfeile hinterlassen Spuren am Gegner und machen ihn zur Beute. Falke und Todesschuss verbrauchen die Spuren: jede bringt 15 % mehr Schaden.
Pasívky, ktoré platia pre všetky schopnosti lovkyne. Strely nechávajú na koristi stopy, sokol a Smrtiaca strela ich míňajú.|Passives that apply to all huntress skills. Arrows leave marks on the prey, the Falcon and the Deadly Shot spend them.|Passive Boni für alle Fähigkeiten der Jägerin. Pfeile hinterlassen Spuren an der Beute, Falke und Todesschuss verbrauchen sie.
Stopy vydržia o 3 s dlhšie|Marks last 3 s longer|Spuren halten 3 s länger
Korisť unesie o jednu stopu viac|The prey can carry one more mark|Die Beute trägt eine Spur mehr
Strela má 20 % šancu nechať o stopu viac|An arrow has a 20% chance to leave one more mark|Ein Pfeil hinterlässt mit 20 % Chance eine Spur mehr
Každá minutá stopa pridá ďalšie 3 % poškodenia|Each spent mark adds another 3% damage|Jede verbrauchte Spur bringt weitere 3 % Schaden
Neomylná|Unerring|Unfehlbar
Korisť unesie o ďalšiu stopu viac a s 30 % šancou sa stopy neminú.|The prey can carry one more mark and there is a 30% chance that marks are not spent.|Die Beute trägt eine weitere Spur und mit 30 % Chance werden die Spuren nicht verbraucht.
Tvoje rany z diaľky sú oveľa silnejšie a presnejšie.|Your ranged hits are much stronger and more accurate.|Deine Treffer aus der Ferne sind viel stärker und genauer.
Lovecká trpezlivosť|Hunter's Patience|Geduld der Jägerin
Každá minutá stopa ťa vylieči o 1,5 % života a spojenci sú silnejší.|Each spent mark heals you for 1.5% of your life and your allies are stronger.|Jede verbrauchte Spur heilt dich um 1,5 % deines Lebens und deine Verbündeten sind stärker.
Korisť|Prey|Beute
Vyberieš si cieľ, označíš ho a jednou ranou zložíš.|Pick a target, mark it and bring it down with a single shot.|Wähle ein Ziel, markiere es und strecke es mit einem Schuss nieder.
Pripravíš miesto, nepriatelia doň vojdú a už neodídu.|Prepare the ground, enemies walk in and never leave.|Du bereitest den Ort vor, Gegner laufen hinein und kommen nicht mehr heraus.
Prvý úder sokola zasiahne aj všetkých zviazaných nepriateľov.|The falcon's first strike also hits all bound enemies.|Der erste Schlag des Falken trifft auch alle gefesselten Gegner.
Zavreté dvere|Closed Door|Verschlossene Tür
Dážď šípov zraňuje nepriateľov v čeľustiach o 40 % viac.|Rain of Arrows deals 40% more damage to enemies caught in the jaws.|Pfeilregen fügt Gegnern in den Fangeisen 40 % mehr Schaden zu.
Rana z tieňa|Shot from the Shadows|Schuss aus dem Schatten
Smrtiaca strela vystrelená z Číhania prerazí všetkých a má o 4 s kratšie prebíjanie.|A Deadly Shot fired from Ambush pierces everyone and has a 4 s shorter cooldown.|Ein Todesschuss aus dem Hinterhalt durchschlägt alle und hat 4 s weniger Abklingzeit.
Nočný lov|Night Hunt|Nächtliche Jagd
Vlci v Mesačnom revíri zraňujú o 50 % viac.|Wolves in the Moonlit Grounds deal 50% more damage.|Wölfe im Mondrevier richten 50 % mehr Schaden an.
Falošná stopa|False Trail|Falsche Fährte
Tieňový skok nechá na mieste odchodu jedny čeľuste.|Shadow Leap leaves one set of jaws where you took off.|Der Schattensprung hinterlässt am Absprungort ein Fangeisen.
Dva páry očí|Two Pairs of Eyes|Zwei Augenpaare
Každý dvanásty zásah koristi Strelou zavolá sokola na jeden úder.|Every twelfth Arrow that hits the prey calls the falcon for one strike.|Jeder zwölfte Pfeil, der die Beute trifft, ruft den Falken für einen Schlag.
Súzvuk|Harmony|Einklang
Keď nepriateľa zasiahnu po sebe dva rôzne živly, spoja sa: oheň a ľad vybuchnú parou, blesk preskočí zo zmrznutého na ďalších, blesk a oheň omráčia. Každé spojenie pridá bod súzvuku. Meteor, Slnečný lúč a Kryštálový štít ho minú a sú silnejšie.|When two different elements hit an enemy in a row, they merge: fire and ice burst into steam, lightning jumps from the frozen to others, lightning and fire stun. Each merge adds a point of harmony. Meteor, Sunbeam and Crystal Shield spend it and grow stronger.|Treffen zwei verschiedene Elemente nacheinander einen Gegner, verbinden sie sich: Feuer und Eis explodieren als Dampf, Blitze springen von Gefrorenen auf andere über, Blitz und Feuer betäuben. Jede Verbindung gibt einen Punkt Einklang. Meteor, Sonnenstrahl und Kristallschild verbrauchen ihn und werden stärker.
Cesta živlov|Path of the Elements|Pfad der Elemente
Pasívky, ktoré platia pre všetky kúzla mága. Spájanie rôznych živlov nabíja súzvuk, veľké kúzla ho míňajú.|Passives that apply to all mage spells. Combining different elements charges harmony, great spells spend it.|Passive Boni für alle Zauber des Magiers. Verschiedene Elemente zu verbinden lädt Einklang auf, große Zauber verbrauchen ihn.
Súzvuk vyprchá o 3 s neskôr|Harmony fades 3 s later|Einklang verfliegt 3 s später
Súzvuk pojme o bod viac|Harmony holds one more point|Einklang fasst einen Punkt mehr
Spojenie živlov má 20 % šancu pridať o bod viac|Merging elements has a 20% chance to add one more point|Verbundene Elemente geben mit 20 % Chance einen Punkt mehr
Každý minutý bod súzvuku pridá ďalšie 2 % poškodenia|Each spent point of harmony adds another 2% damage|Jeder verbrauchte Punkt Einklang bringt weitere 2 % Schaden
Dokonalý súzvuk|Perfect Harmony|Vollkommener Einklang
Súzvuk pojme o ďalší bod viac a s 30 % šancou sa pri použití neminie.|Harmony holds one more point and there is a 30% chance that it is not spent when used.|Einklang fasst einen weiteren Punkt und wird mit 30 % Chance beim Einsatz nicht verbraucht.
Zrážka živlov|Clash of Elements|Zusammenprall der Elemente
Spojenia živlov zraňujú o 50 % viac.|Merged elements deal 50% more damage.|Verbundene Elemente richten 50 % mehr Schaden an.
Prameň|Wellspring|Quelle
Bezodný prameň|Bottomless Wellspring|Unergründliche Quelle
Každý minutý bod súzvuku ťa vylieči o 1,5 % života a kúzla sa rýchlejšie prebíjajú.|Each spent point of harmony heals you for 1.5% of your life and your spells recharge faster.|Jeder verbrauchte Punkt Einklang heilt dich um 1,5 % deines Lebens und deine Zauber laden schneller auf.
Závoj|Veil|Schleier
Živelný plášť|Elemental Cloak|Mantel der Elemente
Za každý bod súzvuku dostávaš o 3 % nižšie poškodenie.|You take 3% less damage for each point of harmony.|Für jeden Punkt Einklang erleidest du 3 % weniger Schaden.
Spáliš všetko a zem horí ďalej.|Burn everything down and leave the ground on fire.|Du verbrennst alles und der Boden brennt weiter.
Zastavíš nepriateľov a potom ich rozbiješ.|Stop your enemies, then shatter them.|Du hältst Gegner auf und zerschmetterst sie dann.
Si rýchly a zasiahneš celé okolie.|You are fast and strike everything around you.|Du bist schnell und triffst die ganze Umgebung.
Tepelný šok|Thermal Shock|Hitzeschock
Ohnivá guľa zraňuje zmrznutých a podchladených nepriateľov o 50 % viac.|Fireball deals 50% more damage to frozen and chilled enemies.|Der Feuerball fügt gefrorenen und unterkühlten Gegnern 50 % mehr Schaden zu.
Iskra cez plameň|Spark Through the Flame|Funke durch die Flamme
Iskra, ktorá preletí Ohnivou stenou, sa vznieti a zraňuje o 60 % viac.|A Spark that flies through the Wall of Fire ignites and deals 60% more damage.|Ein Funke, der durch die Feuerwand fliegt, entzündet sich und richtet 60 % mehr Schaden an.
Odraz v kryštáli|Reflection in the Crystal|Spiegelung im Kristall
Teleport počas Kryštálového štítu nechá na mieste odchodu výbuch ľadových črepov.|Teleporting during Crystal Shield leaves a burst of ice shards where you stood.|Teleportieren während des Kristallschilds hinterlässt am alten Ort eine Explosion aus Eissplittern.
Zastavená hviezda|Halted Star|Angehaltener Stern
Meteor zraňuje nepriateľov v Presýpacích hodinách o 60 % viac.|Meteor deals 60% more damage to enemies in the Hourglass.|Der Meteor fügt Gegnern in der Sanduhr 60 % mehr Schaden zu.
Slnko v búrke|Sun in the Storm|Sonne im Sturm
Slnečný lúč zraňuje počas Búrky Amona o 40 % viac.|Sunbeam deals 40% more damage during the Storm of Amun.|Der Sonnenstrahl richtet während des Sturms des Amun 40 % mehr Schaden an.
Ľadový vodič|Ice Conductor|Eisleiter
Reťazový blesk nestráca silu na zmrznutých: za každého preskočí o jedného nepriateľa ďalej.|Chain Lightning loses no power on frozen enemies: for each of them it jumps to one more enemy.|Der Kettenblitz verliert an Gefrorenen keine Kraft: für jeden springt er auf einen Gegner mehr über.
Duše|Souls|Seelen
Duše padlých nepriateľov prídu k tebe. Obeta, Žatva a Prechod tieňom ich pridávajú tiež. Roj duší a Strážca Duatu ich minú: čím viac duší, tým sú silnejší.|The souls of fallen enemies come to you. Sacrifice, Reaping and Shadow Passage add more. Soul Swarm and the Guardian of Duat spend them: the more souls, the stronger they are.|Die Seelen gefallener Gegner kommen zu dir. Opferung, Ernte und Schattengang bringen weitere. Seelenschwarm und Wächter der Duat verbrauchen sie: je mehr Seelen, desto stärker.
Pasívky, ktoré platia pre všetky schopnosti kňaza. Mŕtvi ti nechávajú duše, Roj duší a Strážca Duatu ich míňajú.|Passives that apply to all priest skills. The dead leave you souls, Soul Swarm and the Guardian of Duat spend them.|Passive Boni für alle Fähigkeiten des Priesters. Die Toten überlassen dir Seelen, Seelenschwarm und Wächter der Duat verbrauchen sie.
Duše vydržia o 3 s dlhšie|Souls last 3 s longer|Seelen halten 3 s länger
Uneseš o dušu viac|You can carry one more soul|Du trägst eine Seele mehr
Padlý má 20 % šancu nechať o dušu viac|The fallen have a 20% chance to leave one more soul|Gefallene hinterlassen mit 20 % Chance eine Seele mehr
Každá minutá duša pridá ďalšie 2 % poškodenia|Each spent soul adds another 2% damage|Jede verbrauchte Seele bringt weitere 2 % Schaden
Prievozník|Ferryman|Fährmann
Uneseš o ďalšiu dušu viac a s 30 % šancou sa duše neminú.|You can carry one more soul and there is a 30% chance that souls are not spent.|Du trägst eine weitere Seele und mit 30 % Chance werden Seelen nicht verbraucht.
Armáda|Army|Heer
Tvoji mŕtvi sú oveľa silnejší a za každú dušu dostávaš o 2 % nižšie poškodenie.|Your dead are much stronger and you take 2% less damage for each soul.|Deine Toten sind viel stärker und du erleidest für jede Seele 2 % weniger Schaden.
Tvoje jedy a krvácania sú oveľa silnejšie a omráčenia trvajú o 50 % dlhšie.|Your poisons and bleeds are much stronger and stuns last 50% longer.|Deine Gifte und Blutungen sind viel stärker und Betäubungen dauern 50 % länger.
Večnosť|Eternity|Ewigkeit
Druhé srdce|Second Heart|Zweites Herz
Každá minutá duša ťa vylieči o 1,2 % života.|Each spent soul heals you for 1.2% of your life.|Jede verbrauchte Seele heilt dich um 1,2 % deines Lebens.
Zbieraš duše a posielaš ich na nepriateľov.|Gather souls and send them at your enemies.|Du sammelst Seelen und hetzt sie auf deine Gegner.
Bojujú za teba mŕtvi. Môžeš ich aj obetovať.|The dead fight for you. You can also sacrifice them.|Die Toten kämpfen für dich. Du kannst sie auch opfern.
Uzavrieš cestu, prekľaješ dav a roztrhneš ho.|Block the way, curse the crowd and tear it apart.|Du versperrst den Weg, verfluchst die Menge und zerreißt sie.
Nový nábor|Fresh Recruits|Neue Rekruten
Po Obete vstanú z popola dvaja kostlivci, ktorí bojujú 12 s.|After Sacrifice, two skeletons rise from the ashes and fight for 12 s.|Nach der Opferung erheben sich zwei Skelette aus der Asche und kämpfen 12 s lang.
Kosť ku kosti|Bone to Bone|Knochen zu Knochen
Kostený oštep, ktorý preletí Kostenou stenou, zraňuje o 60 % viac.|A Bone Spear that flies through the Bone Wall deals 60% more damage.|Ein Knochenspeer, der durch die Knochenwand fliegt, richtet 60 % mehr Schaden an.
Žatva prekliatych|Reaping of the Cursed|Ernte der Verfluchten
Žatva zraňuje prekliatych o 50 % viac a každý z nich dá dušu.|Reaping deals 50% more damage to the cursed and each of them yields a soul.|Die Ernte fügt Verfluchten 50 % mehr Schaden zu und jeder von ihnen gibt eine Seele.
Strážca udiera v Bráne Duatu o 50 % silnejšie.|The Guardian strikes 50% harder within the Gate of Duat.|Der Wächter schlägt im Tor der Duat 50 % härter zu.
Nepokojné telá|Restless Bodies|Ruhelose Körper
Nepriateľ zabitý Rojom duší hneď vybuchne.|An enemy killed by Soul Swarm explodes at once.|Ein vom Seelenschwarm getöteter Gegner explodiert sofort.
Po Prechode tieňom sa ďalšie tri Morové strely rozdelia na tri lebky.|After Shadow Passage, your next three Plague Bolts split into three skulls.|Nach dem Schattengang teilen sich deine nächsten drei Seuchengeschosse in je drei Schädel.
Na cieľ prší záplava šípov. Keď je nablízku korisť, dážď ide za ňou.|A hail of arrows rains on the target. If your prey is near, the rain follows it.|Ein Pfeilhagel prasselt auf das Ziel. Ist deine Beute in der Nähe, folgt ihr der Regen.
Hydrine čeľuste|Hydra's Jaws|Kiefer der Hydra
Tri železné čeľuste. Kto do nich stúpi, toho chytia, nechajú na ňom tri stopy a vypustia jedovatý mrak.|Three iron jaws. Whoever steps in is caught, gets three marks and releases a poisonous cloud.|Drei Fangeisen. Wer hineintritt, wird festgehalten, bekommt drei Spuren und setzt eine Giftwolke frei.
Privolá tri strieborné vlky. Najprv idú po koristi a zraňujú ju o štvrtinu viac.|Calls three silver wolves. They go for the prey first and deal a quarter more damage to it.|Ruft drei Silberwölfe. Sie jagen zuerst die Beute und fügen ihr ein Viertel mehr Schaden zu.
Sokol|Falcon|Falke
Na korisť sa z výšky vrhne sokol a potom udrie ešte dvoch nepriateľov nablízku. Stopy na zasiahnutých sa minú a rana je o to silnejšia.|A falcon dives at the prey from on high, then strikes two more enemies nearby. Marks on those hit are spent and make the wound deeper.|Ein Falke stürzt sich aus der Höhe auf die Beute und schlägt dann noch zwei Gegner in der Nähe. Die Spuren der Getroffenen werden verbraucht und verstärken den Treffer.
+1 úder|+1 strike|+1 Schlag
Údery omráčia na 0,8 s|Strikes stun for 0.8 s|Schläge betäuben 0,8 s lang
Oko Hora: z miesta útoku vyletí dvanásť pierok ostrých ako šípy|Eye of Horus: twelve feathers sharp as arrows fly out from the point of attack|Auge des Horus: vom Angriffsort fliegen zwölf Federn, scharf wie Pfeile
Spoločný povraz|Shared Rope|Gemeinsames Seil
Šíp s povrazom zviaže až päť nepriateľov. Pätinu rany, ktorú dostane jeden, dostanú aj všetci ostatní.|An arrow with a rope binds up to five enemies. A fifth of every wound one of them takes is felt by all the others.|Ein Pfeil mit Seil fesselt bis zu fünf Gegner. Ein Fünftel jeder Wunde, die einer erleidet, spüren auch alle anderen.
+2 zviazaní|+2 bound|+2 Gefesselte
Zviazaní cítia tretinu každej rany|The bound feel a third of every wound|Gefesselte spüren ein Drittel jeder Wunde
Uzol osudu: pri zviazaní vtiahne vír celé okolie|Knot of Fate: a vortex pulls in everything around when binding|Schicksalsknoten: beim Fesseln zieht ein Wirbel die ganze Umgebung heran
Číhanie|Ambush|Hinterhalt
Zmizneš v dyme a nepriatelia ťa na 3 s stratia z očí. Prvá rana z úkrytu zraní o 120 % viac a hneď nechá na koristi všetky stopy.|You vanish in smoke and enemies lose sight of you for 3 s. Your first hit from hiding deals 120% more damage and puts all marks on the prey at once.|Du verschwindest im Rauch und Gegner verlieren dich 3 s lang aus den Augen. Der erste Treffer aus dem Versteck richtet 120 % mehr Schaden an und setzt sofort alle Spuren auf die Beute.
Prebíjanie −3 s|Cooldown −3 s|Abklingzeit −3 s
Rana z úkrytu zraní o ďalších 60 % viac|The hit from hiding deals another 60% more damage|Der Treffer aus dem Versteck richtet weitere 60 % mehr Schaden an
Tieň Artemis: na mieste zmiznutia ostane dvojník, ktorý 5 s strieľa|Shadow of Artemis: a double stays where you vanished and shoots for 5 s|Schatten der Artemis: wo du verschwindest, bleibt eine Doppelgängerin, die 5 s lang schießt
Smrtiaca strela|Deadly Shot|Todesschuss
Dlho mierená strela, ktorá prerazí až troch nepriateľov. Na každom minie stopy a je o to silnejšia.|A long-aimed arrow that pierces up to three enemies. It spends the marks on each of them and grows stronger.|Ein lang gezielter Pfeil, der bis zu drei Gegner durchschlägt. Bei jedem verbraucht er die Spuren und wird dadurch stärker.
Mierenie je o 25 % rýchlejšie|Aiming is 25% faster|Zielen geht 25 % schneller
Koniec lovu: nepriatelia pod 30 % života dostanú trojnásobné poškodenie|End of the Hunt: enemies below 30% life take triple damage|Ende der Jagd: Gegner unter 30 % Leben erleiden dreifachen Schaden
Mesačný revír|Moonlit Grounds|Mondrevier
Mesiac osvetlí časť lesa. Kto je vo svetle, spomalí a každú sekundu na ňom pribudne stopa. Ty v ňom strieľaš o 15 % rýchlejšie.|The moon lights up part of the forest. Those in the light slow down and gain a mark every second. You shoot 15% faster in it.|Der Mond erhellt einen Teil des Waldes. Wer im Licht steht, wird langsamer und erhält jede Sekunde eine Spur. Du schießt darin 15 % schneller.
Spln: do svetla udrú tri vlny mesačných bleskov|Full Moon: three waves of moon lightning strike into the light|Vollmond: drei Wellen von Mondblitzen schlagen ins Licht ein
Zmrazí všetkých okolo teba a zem ostane pokrytá ľadom, ktorý ďalej zraňuje.|Freezes everyone around you and leaves the ground covered in ice that keeps dealing damage.|Friert alle um dich ein und bedeckt den Boden mit Eis, das weiter Schaden anrichtet.
Po krátkej chvíli dopadne na cieľ horiaca skala. Minie súzvuk: za každý bod je silnejšia a širšia.|After a short while a burning rock falls on the target. Spends harmony: each point makes it stronger and wider.|Nach kurzer Zeit stürzt ein brennender Fels auf das Ziel. Verbraucht Einklang: jeder Punkt macht ihn stärker und breiter.
Okolo teba zúri búrka. Striedavo z nej bije blesk, oheň a ľad, preto sa živly spájajú samy.|A storm rages around you. Lightning, fire and ice strike from it in turn, so the elements merge on their own.|Um dich tobt ein Sturm. Abwechselnd schlagen Blitz, Feuer und Eis daraus, daher verbinden sich die Elemente von selbst.
Dych zimy|Breath of Winter|Atem des Winters
Vydýchneš pred seba ľadový vietor, ktorý môžeš otáčať. Kto v ňom ostane do konca, zamrzne.|You breathe out an icy wind that you can turn. Whoever stays in it until the end freezes.|Du hauchst einen eisigen Wind aus, den du drehen kannst. Wer bis zum Ende darin bleibt, gefriert.
+0,5 s trvanie|+0.5 s duration|+0,5 s Dauer
Dosah +20 %|Range +20%|Reichweite +20 %
Zmrazí o 1 s dlhšie|Freezes for 1 s longer|Friert 1 s länger ein
Severák: na konci sa pred tebou otvorí ľadová priepasť|North Wind: an icy chasm opens before you at the end|Nordwind: am Ende öffnet sich vor dir eine Eisschlucht
Ohnivá stena|Wall of Fire|Feuerwand
Na mieste, kam mieriš, vyrastie stena ohňa. Páli každého, kto v nej stojí alebo cez ňu prejde.|A wall of fire rises where you aim. It burns everyone who stands in it or crosses it.|Wo du hinzielst, wächst eine Feuerwand. Sie verbrennt jeden, der darin steht oder hindurchgeht.
Stena je o tretinu dlhšia|The wall is a third longer|Die Wand ist um ein Drittel länger
Flegetón: pred stenou vybuchne sopka|Phlegethon: a volcano erupts in front of the wall|Phlegethon: vor der Wand bricht ein Vulkan aus
Kryštálový štít|Crystal Shield|Kristallschild
Obalí ťa ľadový kryštál, ktorý zachytí rany do výšky štvrtiny tvojho života. Keď praskne alebo sa roztopí, vybuchne a zmrazí okolie. Minie súzvuk.|An ice crystal encases you and absorbs damage up to a quarter of your life. When it cracks or melts, it explodes and freezes the area. Spends harmony.|Ein Eiskristall umhüllt dich und fängt Schaden bis zu einem Viertel deines Lebens ab. Wenn er zerspringt oder schmilzt, explodiert er und friert die Umgebung ein. Verbraucht Einklang.
Kryštál vydrží o 40 % viac|The crystal withstands 40% more|Der Kristall hält 40 % mehr aus
Z prasknutého kryštálu vyletí dvanásť črepov|Twelve shards fly out of the cracked crystal|Aus dem zersprungenen Kristall fliegen zwölf Splitter
Srdce ľadovca: pri prasknutí zamrzne všetko na dohľad|Heart of the Glacier: everything in sight freezes when it cracks|Herz des Gletschers: beim Zerspringen gefriert alles in Sichtweite
Slnečný lúč|Sunbeam|Sonnenstrahl
Z palice vyšľahne lúč, ktorý prepáli všetkých pred tebou. Môžeš ním otáčať a čím dlhšie svieti, tým viac páli. Minie súzvuk.|A beam shoots from your staff and burns through everyone in front of you. You can turn it, and the longer it shines, the more it burns. Spends harmony.|Aus deinem Stab schießt ein Strahl, der alle vor dir durchbrennt. Du kannst ihn drehen, und je länger er scheint, desto stärker brennt er. Verbraucht Einklang.
+0,6 s trvanie|+0.6 s duration|+0,6 s Dauer
Lúč je dvakrát širší|The beam is twice as wide|Der Strahl ist doppelt so breit
Oko Ra: na konci lúča nastane obrovský výbuch|Eye of Ra: a huge explosion at the end of the beam|Auge des Ra: am Ende des Strahls folgt eine gewaltige Explosion
Na chvíľu zastavíš čas. Nepriatelia vnútri stoja a tretina všetkých rán, ktoré dostanú, sa uloží. Na konci dopadne na všetkých naraz.|You stop time for a while. Enemies inside stand still and a third of all damage they take is stored. At the end it hits them all at once.|Du hältst kurz die Zeit an. Gegner darin stehen still und ein Drittel allen Schadens, den sie erleiden, wird gespeichert. Am Ende trifft er alle auf einmal.
+0,8 s trvanie|+0.8 s duration|+0,8 s Dauer
Uloží sa polovica rán|Half of the damage is stored|Die Hälfte des Schadens wird gespeichert
Koniec vekov: v hodinách padajú horiace skaly|End of Ages: burning rocks fall inside the hourglass|Ende der Zeitalter: in der Sanduhr stürzen brennende Felsen herab
Prejdeš svetom mŕtvych a zraníš všetkých, cez ktorých prejdeš. Za každých troch získaš dušu.|You pass through the world of the dead and wound everyone in your way. You gain a soul for every three.|Du gehst durch die Welt der Toten und verwundest alle auf deinem Weg. Für je drei erhältst du eine Seele.
Preklína oblasť: spomaľuje a nepriatelia dostávajú +35 % poškodenia. Kto zomrie prekliaty, dá o dušu viac.|Curses an area: it slows, and enemies take +35% damage. Those who die cursed yield one more soul.|Verflucht ein Gebiet: es verlangsamt und Gegner erleiden +35 % Schaden. Wer verflucht stirbt, gibt eine Seele mehr.
Obrovský šakalí strážca drví všetko naokolo. Minie duše: za každú je silnejší a ostane o sekundu dlhšie.|A huge jackal guardian crushes everything around. Spends souls: each one makes it stronger and lets it stay a second longer.|Ein riesiger Schakalwächter zermalmt alles ringsum. Verbraucht Seelen: jede macht ihn stärker und lässt ihn eine Sekunde länger bleiben.
Obeta|Sacrifice|Opferung
Až štyria tvoji kostlivci vybuchnú tam, kde stoja. Z každého získaš dušu. Keď žiadneho nemáš, zaplatíš vlastnou krvou.|Up to four of your skeletons explode where they stand. You gain a soul from each. If you have none, you pay with your own blood.|Bis zu vier deiner Skelette explodieren, wo sie stehen. Von jedem erhältst du eine Seele. Hast du keines, zahlst du mit deinem eigenen Blut.
Každý obetovaný ťa vylieči o 3 % života|Each one sacrificed heals you for 3% of your life|Jedes geopferte heilt dich um 3 % deines Lebens
Výbuchy omráčia na 1 s|Explosions stun for 1 s|Explosionen betäuben 1 s lang
Povolanie z hrobu: hneď po obete vstanú traja noví|Call from the Grave: three new ones rise right after the sacrifice|Ruf aus dem Grab: gleich nach der Opferung erheben sich drei neue
Kostená stena|Bone Wall|Knochenwand
Zo zeme vyrastie stena z rebier a lebiek. Nepriatelia cez ňu neprejdú, zastaví aj ich strely a zraňuje každého, kto sa jej dotkne. Bossov nezadrží.|A wall of ribs and skulls rises from the ground. Enemies cannot pass, it stops their shots too and wounds everyone who touches it. It does not hold bosses.|Aus dem Boden wächst eine Wand aus Rippen und Schädeln. Gegner kommen nicht hindurch, sie hält auch ihre Geschosse auf und verletzt jeden, der sie berührt. Bosse hält sie nicht auf.
Stena na konci vybuchne|The wall explodes at the end|Die Wand explodiert am Ende
Pohrebisko: z hrotov steny vyletia kosti na všetky strany|Burial Ground: bones fly from the wall's spikes in all directions|Gräberfeld: aus den Spitzen der Wand fliegen Knochen in alle Richtungen
Žatva|Reaping|Ernte
Veľký oblúk kosou. Každý zasiahnutý ti dá kúsok života a za každých troch získaš dušu.|A wide sweep of the scythe. Everyone hit gives you a bit of life and you gain a soul for every three.|Ein weiter Bogen mit der Sense. Jeder Getroffene gibt dir etwas Leben und für je drei erhältst du eine Seele.
Každý zasiahnutý vylieči o 1 % života viac|Everyone hit heals you for 1% more life|Jeder Getroffene heilt 1 % Leben mehr
Koniec úrody: nepriatelia pod 25 % života dostanú trojnásobné poškodenie|End of the Harvest: enemies below 25% life take triple damage|Ende der Ernte: Gegner unter 25 % Leben erleiden dreifachen Schaden
Roj duší|Soul Swarm|Seelenschwarm
Vypustíš štyri duše, ktoré si samy nájdu cieľ, a jednu navyše za každú, ktorú si nazbieral. Duše sa pritom minú.|You release four souls that find their own targets, plus one for each soul you have gathered. The souls are spent.|Du entlässt vier Seelen, die selbst ihr Ziel finden, und eine weitere für jede gesammelte. Die Seelen werden dabei verbraucht.
+2 duše|+2 souls|+2 Seelen
Duše preletia cez jedného nepriateľa|Souls pass through one enemy|Seelen durchdringen einen Gegner
Náreky: každá duša pri zásahu vybuchne|Laments: each soul explodes on hit|Klagelieder: jede Seele explodiert beim Treffer
V zemi sa otvorí brána podsvetia. Ruky mŕtvych chytajú nepriateľov za nohy a každé dve sekundy z nej vylezie kostlivec.|A gate to the underworld opens in the ground. Dead hands grab enemies by the legs and a skeleton climbs out every two seconds.|Im Boden öffnet sich ein Tor zur Unterwelt. Hände der Toten packen Gegner an den Beinen und alle zwei Sekunden steigt ein Skelett heraus.
Kostlivci vychádzajú dvakrát častejšie|Skeletons come out twice as often|Skelette kommen doppelt so oft heraus
Vláda Anubisa: brána vťahuje nepriateľov a na začiatku vypustí desať duší|Rule of Anubis: the gate pulls enemies in and releases ten souls at the start|Herrschaft des Anubis: das Tor zieht Gegner an und entlässt zu Beginn zehn Seelen
+5 % poškodenie|+5% damage|+5 % Schaden
Skúsené oko|Trained Eye|Geübtes Auge
Strela nechá o stopu viac.|Arrow leaves one more mark.|Der Pfeil hinterlässt eine Spur mehr.
Strely letia o 10 % rýchlejšie|Arrows fly 10% faster|Pfeile fliegen 10 % schneller
+7 % poškodenie|+7% damage|+7 % Schaden
Tenký hrot|Thin Point|Dünne Spitze
Šíp prerazí jedného nepriateľa a letí ďalej.|The arrow pierces one enemy and flies on.|Der Pfeil durchschlägt einen Gegner und fliegt weiter.
Hustý vejár|Dense Fan|Dichter Fächer
Vyletí o dva šípy viac.|Two more arrows are fired.|Es fliegen zwei Pfeile mehr.
Perie na šípoch|Fletching|Gefiederte Pfeile
Šípy sa mierne stáčajú za nepriateľmi.|Arrows curve slightly toward enemies.|Pfeile drehen sich leicht zu den Gegnern hin.
Ľadová šľapaj|Icy Footprint|Eisige Fährte
Ľahké nohy|Light Feet|Leichte Füße
Po skoku máš 4 s o 15 % vyššiu rýchlosť pohybu aj útoku.|After the leap you have 15% higher movement and attack speed for 4 s.|Nach dem Sprung hast du 4 s lang 15 % mehr Lauf- und Angriffstempo.
Ostrý mráz|Sharp Frost|Scharfer Frost
Námraza|Rime|Raureif
Zásah zmrazí o 0,8 s dlhšie.|Hits freeze for 0.8 s longer.|Treffer frieren 0,8 s länger ein.
Olovené hroty|Leaden Points|Bleispitzen
Zasiahnutí dostávajú 4 s o 15 % vyššie poškodenie.|Those hit take 15% more damage for 4 s.|Getroffene erleiden 4 s lang 15 % mehr Schaden.
Prebíjanie −6 %|Cooldown −6%|Abklingzeit −6 %
Hustý lejak|Dense Downpour|Dichter Schauer
Šípy dopadajú o 20 % častejšie.|Arrows fall 20% more often.|Pfeile fallen 20 % häufiger.
Zubaté železo|Toothed Iron|Gezahntes Eisen
Čeľuste držia o 1 s dlhšie.|The jaws hold for 1 s longer.|Die Fangeisen halten 1 s länger fest.
Skryté pružiny|Hidden Springs|Verborgene Federn
Položíš o jedny čeľuste viac.|You set one more pair of jaws.|Du legst ein Fangeisen mehr.
Privolaní útočia o 6 % rýchlejšie|Your summons attack 6% faster|Beschworene greifen 6 % schneller an
Privolaní útočia o 10 % rýchlejšie|Your summons attack 10% faster|Beschworene greifen 10 % schneller an
Vlčie tesáky|Wolf Fangs|Wolfsfänge
Po hryznutí nepriatelia hlboko krvácajú.|Bitten enemies bleed heavily.|Gebissene Gegner bluten stark.
Verná svorka|Loyal Pack|Treues Rudel
Pribehne o jedného vlka viac.|One more wolf comes running.|Ein Wolf mehr eilt herbei.
Verné iskry|Faithful Sparks|Treue Funken
Iskra zasiahne jedného nepriateľa a letí ďalej.|The Spark hits one enemy and flies on.|Der Funke trifft einen Gegner und fliegt weiter.
Statická koža|Static Skin|Statische Haut
Každý zásah iskrou ťa vylieči o 0,3 % života.|Each Spark hit heals you for 0.3% of your life.|Jeder Treffer mit dem Funken heilt dich um 0,3 % deines Lebens.
Biely žiar|White Heat|Weiße Glut
Žeravé uhlie|Glowing Embers|Glühende Kohlen
Zabití nepriatelia majú 25 % šancu vybuchnúť.|Killed enemies have a 25% chance to explode.|Getötete Gegner explodieren mit 25 % Chance.
Fázový závoj|Phase Veil|Phasenschleier
Po teleporte dostávaš 4 s o 20 % nižšie poškodenie.|After teleporting you take 20% less damage for 4 s.|Nach dem Teleport erleidest du 4 s lang 20 % weniger Schaden.
Po teleporte máš 4 s o 20 % vyššie poškodenie.|After teleporting you deal 20% more damage for 4 s.|Nach dem Teleport richtest du 4 s lang 20 % mehr Schaden an.
Večne zamrznutá zem|Ever-Frozen Ground|Ewig gefrorener Boden
Ľad na zemi zraňuje dvakrát viac.|Ice on the ground deals twice the damage.|Eis am Boden richtet doppelten Schaden an.
Krehké telá|Brittle Bodies|Spröde Körper
Omráčení a zmrznutí dostanú od novy o 50 % viac.|Stunned and frozen enemies take 50% more from the nova.|Betäubte und Gefrorene erleiden durch die Nova 50 % mehr Schaden.
Vedenie|Conduction|Leitung
Blesk preskočí o tri razy viac.|Lightning jumps three more times.|Der Blitz springt dreimal öfter über.
Prebíjanie −3 %|Cooldown −3%|Abklingzeit −3 %
Výboj v cieli|Discharge on Target|Entladung im Ziel
Pri prvom zásahu blesk vybuchne.|Lightning explodes on its first hit.|Beim ersten Treffer explodiert der Blitz.
Ťažké jadro|Heavy Core|Schwerer Kern
Každý minutý bod súzvuku pridá meteoru ešte 6 %.|Each spent point of harmony adds another 6% to the meteor.|Jeder verbrauchte Punkt Einklang bringt dem Meteor weitere 6 %.
Dlhý chvost|Long Tail|Langer Schweif
Srdce mračna|Heart of the Cloud|Herz der Wolke
Búrka udiera o 15 % častejšie.|The storm strikes 15% more often.|Der Sturm schlägt 15 % häufiger ein.
Pokojné oko|Calm Eye|Ruhiges Auge
Prvé štyri sekundy búrky dostávaš o 25 % nižšie poškodenie.|You take 25% less damage during the storm's first four seconds.|In den ersten vier Sekunden des Sturms erleidest du 25 % weniger Schaden.
Plesnivé zuby|Mouldy Teeth|Schimmlige Zähne
Otrava z lebiek je dvakrát silnejšia.|Poison from the skulls is twice as strong.|Das Gift der Schädel ist doppelt so stark.
Rozprávajúce sa lebky|Talking Skulls|Sprechende Schädel
Lebky sa oveľa lepšie stáčajú za nepriateľmi.|Skulls home in on enemies much better.|Schädel drehen sich viel besser zu den Gegnern hin.
Hrubá kosť|Thick Bone|Dicker Knochen
Rozštiepený hrot|Split Point|Gespaltene Spitze
Oštep sa pri zásahu rozletí na tri úlomky.|The spear breaks into three splinters on hit.|Der Speer zerspringt beim Treffer in drei Splitter.
Privolaní útočia o 8 % rýchlejšie|Your summons attack 8% faster|Beschworene greifen 8 % schneller an
Ostrená hrdza|Honed Rust|Geschärfter Rost
Po údere kostlivcov nepriatelia krvácajú.|Enemies bleed after being struck by skeletons.|Nach Schlägen der Skelette bluten Gegner.
Hlbší hrob|Deeper Grave|Tieferes Grab
Bojuje za teba o jedného kostlivca viac.|One more skeleton fights for you.|Ein Skelett mehr kämpft für dich.
Hmla podsvetia|Mist of the Underworld|Nebel der Unterwelt
Po prechode dostávaš 4 s o 20 % nižšie poškodenie.|After the passage you take 20% less damage for 4 s.|Nach dem Gang erleidest du 4 s lang 20 % weniger Schaden.
Chladný dotyk|Cold Touch|Kalte Berührung
Prebytočné telá|Spare Bodies|Überzählige Körper
Vybuchnú o dve mŕtvoly viac.|Two more corpses explode.|Zwei Leichen mehr explodieren.
Krvavá hmla|Bloody Mist|Blutiger Nebel
Každý zásah výbuchom ťa vylieči o 0,3 % života.|Each hit by the explosion heals you for 0.3% of your life.|Jeder Treffer der Explosion heilt dich um 0,3 % deines Lebens.
Ťažké viečka|Heavy Eyelids|Schwere Lider
Kliatba zasahuje o 25 % častejšie.|The curse strikes 25% more often.|Der Fluch trifft 25 % häufiger.
Spoločný hriech|Shared Sin|Gemeinsame Sünde
Prekliati majú pri smrti 25 % šancu vybuchnúť.|The cursed have a 25% chance to explode when they die.|Verfluchte explodieren beim Tod mit 25 % Chance.
Posvätná sekera|Sacred Axe|Heilige Axt
Každá minutá duša pridá strážcovi ešte 6 %.|Each spent soul adds another 6% to the guardian.|Jede verbrauchte Seele bringt dem Wächter weitere 6 %.
Reťaz z Duatu|Chain from Duat|Kette aus der Duat
Úder strážcu nepriateľov hlboko poraní a krvácajú.|The guardian's blow wounds enemies deeply and they bleed.|Der Schlag des Wächters verwundet Gegner tief und sie bluten.
Hniezdo na skale|Nest on the Cliff|Nest am Felsen
Sokol udrie o tri razy viac.|The falcon strikes three more times.|Der Falke schlägt dreimal öfter zu.
+2 údery|+2 strikes|+2 Schläge
Pár sokolov|Pair of Falcons|Falkenpaar
Naraz zaútočia dva sokoly, každý má 70 % sily.|Two falcons attack at once, each with 70% of the power.|Zwei Falken greifen zugleich an, jeder mit 70 % der Kraft.
Orol Diov|Eagle of Zeus|Adler des Zeus
Namiesto sokola príde orol. Udrie len raz, no päťnásobnou silou a zraní aj okolie.|An eagle comes instead of the falcon. It strikes only once, but with five times the power, and hurts everything around.|Statt des Falken kommt ein Adler. Er schlägt nur einmal zu, aber mit fünffacher Kraft, und verletzt auch die Umgebung.
Kráľ neba|King of the Sky|König des Himmels
Kam sokol udrie, tam sa otvorí nebo a zasypú to šípy.|Where the falcon strikes, the sky opens and arrows pour down.|Wo der Falke zuschlägt, öffnet sich der Himmel und Pfeile prasseln herab.
Ostré pazúry|Sharp Talons|Scharfe Krallen
Poslušné krídla|Obedient Wings|Gehorsame Schwingen
Sokol udrie ešte raz.|The falcon strikes once more.|Der Falke schlägt einmal öfter zu.
Sťahujúca slučka|Tightening Noose|Enger werdende Schlinge
Povraz zviazaných pritiahne tesne k sebe.|The rope pulls the bound close together.|Das Seil zieht die Gefesselten eng zusammen.
Medený drôt|Copper Wire|Kupferdraht
Povrazom beží prúd: zviazaní cítia o desatinu každej rany viac.|A current runs through the rope: the bound feel a tenth more of every wound.|Durch das Seil fließt Strom: Gefesselte spüren ein Zehntel jeder Wunde mehr.
Zviazaní cítia ešte o 5 % každej rany viac|The bound feel another 5% of every wound|Gefesselte spüren weitere 5 % jeder Wunde
Dlhá reťaz|Long Chain|Lange Kette
Zviaže o štyroch nepriateľov viac.|Binds four more enemies.|Fesselt vier Gegner mehr.
Povraz zviaže o štyroch nepriateľov viac, na každom nechá dve stopy a do uzla udrie vlna bleskov.|The rope binds four more enemies, leaves two marks on each, and a wave of lightning strikes the knot.|Das Seil fesselt vier Gegner mehr, hinterlässt an jedem zwei Spuren und eine Blitzwelle schlägt in den Knoten ein.
Pevný uzol|Firm Knot|Fester Knoten
Zviazaní cítia ešte o 5 % každej rany viac.|The bound feel another 5% of every wound.|Gefesselte spüren weitere 5 % jeder Wunde.
Značka na povraze|Mark on the Rope|Zeichen am Seil
Na každom zviazanom ostane stopa.|A mark is left on every bound enemy.|An jedem Gefesselten bleibt eine Spur zurück.
Vlčí krok|Wolf's Step|Wolfsschritt
Počas číhania sa pohybuješ o ďalších 40 % rýchlejšie a dostávaš o 30 % nižšie poškodenie.|During Ambush you move another 40% faster and take 30% less damage.|Im Hinterhalt bewegst du dich weitere 40 % schneller und erleidest 30 % weniger Schaden.
Dýmovnica|Smoke Bomb|Rauchbombe
Dym omráči a otrávi široké okolie.|The smoke stuns and poisons a wide area.|Der Rauch betäubt und vergiftet die weite Umgebung.
Zasiahnutí dostávajú o 30 % vyššie poškodenie|Those hit take 30% more damage|Getroffene erleiden 30 % mehr Schaden
Prvá krv|First Blood|Erstes Blut
Rana z úkrytu zraní o ďalších 80 % viac.|The hit from hiding deals another 80% more damage.|Der Treffer aus dem Versteck richtet weitere 80 % mehr Schaden an.
Rana z úkrytu zraní o ďalších 40 % viac|The hit from hiding deals another 40% more damage|Der Treffer aus dem Versteck richtet weitere 40 % mehr Schaden an
Po použití +20 % rýchlosť útoku na 4 s|+20% attack speed for 4 s after use|Nach Einsatz +20 % Angriffstempo für 4 s
Bohyňa v lese|Goddess in the Forest|Göttin im Wald
Číhanie ťa vylieči o štvrtinu života a zostanú po ňom dvaja dvojníci.|Ambush heals a quarter of your life and leaves two doubles behind.|Der Hinterhalt heilt ein Viertel deines Lebens und hinterlässt zwei Doppelgängerinnen.
Trpezlivosť|Patience|Geduld
Rana z úkrytu zraní o ďalších 40 % viac.|The hit from hiding deals another 40% more damage.|Der Treffer aus dem Versteck richtet weitere 40 % mehr Schaden an.
Lesné bylinky|Forest Herbs|Waldkräuter
Číhanie vylieči 10 % života.|Ambush heals 10% of your life.|Der Hinterhalt heilt 10 % deines Lebens.
Kosť a brnenie|Bone and Armour|Knochen und Rüstung
Strela prerazí každého a po zásahu z nej vyletia črepy.|The shot pierces everyone and splinters fly from it on hit.|Der Schuss durchschlägt alle und beim Treffer fliegen Splitter heraus.
Smrteľný výdych|Dying Breath|Letzter Atemzug
Každá minutá stopa pridá strele ešte o 15 % viac.|Each spent mark adds another 15% to the shot.|Jede verbrauchte Spur bringt dem Schuss weitere 15 %.
Hrom v tulci|Thunder in the Quiver|Donner im Köcher
Strela pri zásahu vybuchne a omráči.|The shot explodes on hit and stuns.|Der Schuss explodiert beim Treffer und betäubt.
Posledný šíp Artemis|Last Arrow of Artemis|Letzter Pfeil der Artemis
Strela má o 60 % vyššie poškodenie a zem v jej dráhe sa roztrhne.|The shot deals 60% more damage and the ground tears open along its path.|Der Schuss richtet 60 % mehr Schaden an und der Boden reißt entlang seiner Bahn auf.
Pokojná ruka|Steady Hand|Ruhige Hand
Každá minutá stopa pridá strele ešte o 8 % viac.|Each spent mark adds another 8% to the shot.|Jede verbrauchte Spur bringt dem Schuss weitere 8 %.
Napnutá tetiva|Drawn Bowstring|Gespannte Sehne
Mierenie je o 15 % rýchlejšie.|Aiming is 15% faster.|Zielen geht 15 % schneller.
Kráčajúci mesiac|Walking Moon|Wandernder Mond
Svetlo ide samo za korisťou.|The light follows the prey by itself.|Das Licht folgt der Beute von selbst.
Posvätný háj|Sacred Grove|Heiliger Hain
Zo svetla nikto neujde a nepriatelia vnútri dostávajú o 30 % vyššie poškodenie.|No one escapes the light and enemies inside take 30% more damage.|Niemand entkommt dem Licht und Gegner darin erleiden 30 % mehr Schaden.
Vnútri o ďalších 30 % vyššie poškodenie|Another 30% more damage inside|Darin weitere 30 % mehr Schaden
+30 % trvanie|+30% duration|+30 % Dauer
Nočné krídla|Night Wings|Schwingen der Nacht
Každé dve sekundy na niekoho vo svetle zaútočí sokol.|Every two seconds a falcon attacks someone in the light.|Alle zwei Sekunden greift ein Falke jemanden im Licht an.
Strieľaš v ňom o ďalších 15 % rýchlejšie|You shoot another 15% faster in it|Du schießt darin weitere 15 % schneller
Noc bez konca|Night Without End|Nacht ohne Ende
Vo svetle pribúdajú dve stopy naraz, máš o 15 % vyššiu kritickú šancu a pri vzniku pribehne svorka.|The light adds two marks at once, gives you 15% higher critical chance and a pack comes running when it appears.|Im Licht kommen zwei Spuren auf einmal hinzu, du hast 15 % mehr kritische Chance und beim Entstehen eilt ein Rudel herbei.
Svetlo na hrote|Light on the Arrowhead|Licht auf der Spitze
V revíri máš o 10 % vyššiu kritickú šancu.|You have 10% higher critical chance in the grounds.|Im Revier hast du 10 % mehr kritische Chance.
Mesačná tetiva|Moon String|Mondsehne
V revíri strieľaš o ďalších 12 % rýchlejšie.|You shoot another 12% faster in the grounds.|Im Revier schießt du weitere 12 % schneller.
Široký nádych|Wide Breath|Weiter Atemzug
Vietor fúka do polkruhu a siaha ďalej.|The wind blows in a half circle and reaches farther.|Der Wind weht im Halbkreis und reicht weiter.
Víchrica|Gale|Sturmwind
Vietor nepriateľov odtláča a na konci pred tebou vybuchne ľad.|The wind pushes enemies back and ice explodes before you at the end.|Der Wind drängt Gegner zurück und am Ende explodiert vor dir Eis.
Počas vetra kráčaš takmer normálne|You walk almost normally during the wind|Während des Windes gehst du fast normal
Hlboký mráz|Deep Frost|Tiefer Frost
Zamrznutie trvá o 1,5 s dlhšie a zasiahnutí dostávajú o 25 % vyššie poškodenie.|Freezing lasts 1.5 s longer and those hit take 25% more damage.|Das Einfrieren dauert 1,5 s länger und Getroffene erleiden 25 % mehr Schaden.
Boreas|Boreas|Boreas
Z vetra vyletia ľadové črepy na všetky strany a zem zamrzne.|Ice shards fly from the wind in all directions and the ground freezes.|Aus dem Wind fliegen Eissplitter in alle Richtungen und der Boden gefriert.
Biele pľúca|White Lungs|Weiße Lungen
Vietor zraňuje bossov a elity o 30 % viac.|The wind deals 30% more damage to bosses and elites.|Der Wind fügt Bossen und Eliten 30 % mehr Schaden zu.
Ostrie vetra|Edge of the Wind|Schneide des Windes
Dvojitá stena|Double Wall|Doppelte Wand
Za prvou stenou vyrastie druhá.|A second wall rises behind the first.|Hinter der ersten Wand wächst eine zweite.
Ešte jedna stena|One more wall|Eine weitere Wand
Kráčajúci oheň|Walking Fire|Wanderndes Feuer
Stena sa pomaly valí od teba.|The wall slowly rolls away from you.|Die Wand wälzt sich langsam von dir weg.
Ohnivá pevnosť|Fire Fortress|Feuerfestung
Stena je o 60 % dlhšia a na začiatku omráči všetkých, na ktorých vyrastie.|The wall is 60% longer and stuns everyone it rises beneath.|Die Wand ist 60 % länger und betäubt zu Beginn alle, unter denen sie aufsteigt.
Hradby Karnaku|Walls of Karnak|Mauern von Karnak
Vyrastú dve steny naviac a z neba na ne padajú skaly.|Two more walls rise and rocks fall on them from the sky.|Zwei weitere Wände wachsen und vom Himmel stürzen Felsen auf sie.
Smola a síra|Pitch and Brimstone|Pech und Schwefel
Dlhý múr|Long Wall|Lange Mauer
Stena je o štvrtinu dlhšia.|The wall is a quarter longer.|Die Wand ist um ein Viertel länger.
Hrubý kryštál|Thick Crystal|Dicker Kristall
Kryštál zachytí o 80 % viac.|The crystal absorbs 80% more.|Der Kristall fängt 80 % mehr ab.
Kryštál zachytí ešte o 40 % viac|The crystal absorbs another 40% more|Der Kristall fängt weitere 40 % mehr ab
Mrazivá žiara|Freezing Glow|Frostiger Schein
Kým kryštál drží, mrazí a zraňuje všetkých blízko teba.|While the crystal holds, it chills and wounds everyone near you.|Solange der Kristall hält, kühlt und verletzt er alle in deiner Nähe.
Prasknutý ľad|Cracked Ice|Geborstenes Eis
Po prasknutí máš 5 s o 40 % vyššie poškodenie.|After it cracks you deal 40% more damage for 5 s.|Nach dem Zerspringen richtest du 5 s lang 40 % mehr Schaden an.
Večný ľad|Eternal Ice|Ewiges Eis
Kryštál zachytí dvojnásobok a prasknutie vyšle tri vlny bleskov a črepy.|The crystal absorbs twice as much and cracking sends out three waves of lightning and shards.|Der Kristall fängt das Doppelte ab und das Zerspringen sendet drei Wellen aus Blitzen und Splittern aus.
Druhá vrstva|Second Layer|Zweite Schicht
Kryštál zachytí o tretinu viac.|The crystal absorbs a third more.|Der Kristall fängt ein Drittel mehr ab.
Ostré hrany|Sharp Edges|Scharfe Kanten
Z prasknutého kryštálu vyletí osem črepov navyše.|Eight more shards fly out of the cracked crystal.|Aus dem zersprungenen Kristall fliegen acht Splitter mehr.
Priama žiara|Direct Glare|Direkte Glut
Lúč je o 60 % dlhší a silnejší.|The beam is 60% longer and stronger.|Der Strahl ist 60 % länger und stärker.
Bossom a elitám ešte o 50 % viac|Another 50% more to bosses and elites|Gegen Bosse und Eliten weitere 50 % mehr
Hranol|Prism|Prisma
Lúč je trikrát širší.|The beam is three times as wide.|Der Strahl ist dreimal so breit.
Kráčajúce slnko|Walking Sun|Wandernde Sonne
Pri svietení môžeš chodiť a lúč trvá o 40 % dlhšie.|You can walk while shining and the beam lasts 40% longer.|Du kannst während des Strahls gehen und er dauert 40 % länger.
Ra na poludnie|Ra at Noon|Ra am Mittag
Na konci lúča sa zrúti obloha a kde svietil, tam horí zem.|At the end of the beam the sky comes crashing down, and the ground burns where it shone.|Am Ende des Strahls stürzt der Himmel ein, und wo er schien, brennt der Boden.
Zaostrenie|Focus|Bündelung
Lúč zraňuje bossov a elity o 30 % viac.|The beam deals 30% more damage to bosses and elites.|Der Strahl fügt Bossen und Eliten 30 % mehr Schaden zu.
Vypálená stopa|Scorched Trail|Verbrannte Spur
Každý minutý bod súzvuku pridá lúču ešte 5 %.|Each spent point of harmony adds another 5% to the beam.|Jeder verbrauchte Punkt Einklang bringt dem Strahl weitere 5 %.
Zlomené hodiny|Broken Clock|Zerbrochene Uhr
Uloží sa ešte štvrtina rán navyše.|Another quarter of the damage is stored.|Ein weiteres Viertel des Schadens wird gespeichert.
+20 % trvanie|+20% duration|+20 % Dauer
Zberač času|Collector of Time|Sammler der Zeit
Kým stojíš v hodinách, tvoje schopnosti sa prebíjajú trikrát rýchlejšie.|While you stand in the hourglass, your skills recharge three times as fast.|Solange du in der Sanduhr stehst, laden deine Fähigkeiten dreimal so schnell auf.
+25 % trvanie|+25% duration|+25 % Dauer
Prebíjanie −20 %|Cooldown −20%|Abklingzeit −20 %
Hrobka storočí|Tomb of Centuries|Gruft der Jahrhunderte
Nepriatelia vnútri dostávajú o 35 % vyššie poškodenie a na konci ostanú omráčení.|Enemies inside take 35% more damage and are left stunned at the end.|Gegner darin erleiden 35 % mehr Schaden und bleiben am Ende betäubt.
Pán času|Lord of Time|Herr der Zeit
Keď hodiny dotečú, čas sa zastaví všade a obloha udrie bleskami.|When the hourglass runs out, time stops everywhere and the sky strikes with lightning.|Ist die Sanduhr abgelaufen, steht überall die Zeit still und der Himmel schlägt mit Blitzen zu.
Zlatý piesok|Golden Sand|Goldener Sand
Uloží sa o desatinu rán viac.|A tenth more of the damage is stored.|Ein Zehntel des Schadens mehr wird gespeichert.
+5 % trvanie|+5% duration|+5 % Dauer
Obrátené sklo|Turned Glass|Umgedrehtes Glas
Kým stojíš v hodinách, schopnosti sa prebíjajú o 60 % rýchlejšie.|While you stand in the hourglass, skills recharge 60% faster.|Solange du in der Sanduhr stehst, laden Fähigkeiten 60 % schneller auf.
Kostený ohňostroj|Bone Fireworks|Knochenfeuerwerk
Z každého obetovaného sa rozletí osem kostí.|Eight bones fly out of each one sacrificed.|Aus jedem Geopferten fliegen acht Knochen.
Krv za krv|Blood for Blood|Blut für Blut
Každý obetovaný ťa vylieči o 4 % života a dá o dušu viac.|Each one sacrificed heals you for 4% of your life and yields one more soul.|Jedes geopferte heilt dich um 4 % deines Lebens und gibt eine Seele mehr.
Hnijúce telá|Rotting Bodies|Faulende Körper
Po obetovaných ostane jedové jazero.|The sacrificed leave a pool of poison.|Geopferte hinterlassen eine Giftlache.
Obetuješ o dvoch viac|You sacrifice two more|Du opferst zwei mehr
Veľká obeta|Great Sacrifice|Große Opferung
Obetuješ všetkých. Vybuchne aj zem pod tebou a z popola vstanú traja noví.|You sacrifice them all. The ground beneath you explodes too and three new ones rise from the ashes.|Du opferst alle. Auch der Boden unter dir explodiert und drei neue erheben sich aus der Asche.
Tichý súhlas|Silent Consent|Stilles Einverständnis
Každý obetovaný dá o dušu viac.|Each one sacrificed yields one more soul.|Jedes geopferte gibt eine Seele mehr.
Teplý popol|Warm Ashes|Warme Asche
Každý obetovaný ťa vylieči o 2 % života viac.|Each one sacrificed heals you for 2% more life.|Jedes geopferte heilt dich um 2 % Leben mehr.
Dva rady rebier|Two Rows of Ribs|Zwei Reihen Rippen
Bodliaky z kostí|Bone Thorns|Knochendornen
Stena zraňuje trikrát viac.|The wall deals three times the damage.|Die Wand richtet dreifachen Schaden an.
Zasiahnutí krvácajú|Those hit bleed|Getroffene bluten
Krehký val|Brittle Rampart|Spröder Wall
Stena na konci vybuchne a rozmetá úlomky.|The wall explodes at the end and hurls splinters around.|Die Wand explodiert am Ende und schleudert Splitter umher.
Labyrint mŕtvych|Labyrinth of the Dead|Labyrinth der Toten
Vyrastú dve steny naviac a strážia ich traja kostlivci.|Two more walls rise, guarded by three skeletons.|Zwei weitere Wände wachsen und drei Skelette bewachen sie.
Hlboké korene|Deep Roots|Tiefe Wurzeln
Živé hroty|Living Spikes|Lebende Spitzen
Dotyk steny zraňuje dvakrát viac.|Touching the wall deals twice the damage.|Die Berührung der Wand richtet doppelten Schaden an.
Celý lán|The Whole Field|Das ganze Feld
Kosa opíše plný kruh.|The scythe sweeps a full circle.|Die Sense beschreibt einen vollen Kreis.
Dvojitá kosba|Double Mowing|Doppelte Mahd
Po prvom oblúku príde druhý.|A second sweep follows the first.|Auf den ersten Bogen folgt ein zweiter.
Ešte jeden oblúk|One more sweep|Ein weiterer Bogen
Smädná čepeľ|Thirsty Blade|Durstige Klinge
Každý zasiahnutý vylieči o 1,5 % života viac a žatva dá o dušu viac.|Everyone hit heals you for 1.5% more life and Reaping yields one more soul.|Jeder Getroffene heilt 1,5 % Leben mehr und die Ernte gibt eine Seele mehr.
Kosa Anubisa|Scythe of Anubis|Sense des Anubis
Z každej žatvy vyletí šesť duší a nepriatelia pod 30 % života dostanú trojnásobné poškodenie.|Six souls fly out of every Reaping and enemies below 30% life take triple damage.|Aus jeder Ernte fliegen sechs Seelen und Gegner unter 30 % Leben erleiden dreifachen Schaden.
Bohatá úroda|Rich Harvest|Reiche Ernte
Žatva dá o dušu viac.|Reaping yields one more soul.|Die Ernte gibt eine Seele mehr.
Brúsená čepeľ|Honed Blade|Geschliffene Klinge
Zástup|Multitude|Schar
Za každú dušu vyletia dve.|Two fly out for each soul.|Für jede Seele fliegen zwei aus.
+3 duše|+3 souls|+3 Seelen
Mrznúce výkriky|Freezing Cries|Frostige Schreie
Duše pri zásahu zmrazia na 1 s.|Souls freeze for 1 s on hit.|Seelen frieren beim Treffer 1 s lang ein.
Hladné duše|Hungry Souls|Hungrige Seelen
Duše preletia cez dvoch nepriateľov a každý zásah ťa vylieči.|Souls pass through two enemies and every hit heals you.|Seelen durchdringen zwei Gegner und jeder Treffer heilt dich.
Rieka mŕtvych|River of the Dead|Fluss der Toten
Vyletí o šesť duší viac a otvorí sa vír, ktorý k nim všetkých stiahne.|Six more souls fly out and a vortex opens that draws everyone to them.|Sechs Seelen mehr fliegen aus und ein Wirbel öffnet sich, der alle zu ihnen zieht.
Nepokoj|Unrest|Unruhe
Vyletia o dve duše viac.|Two more souls fly out.|Es fliegen zwei Seelen mehr aus.
Každý zásah vylieči o 0,2 % života viac|Every hit heals 0.2% more life|Jeder Treffer heilt 0,2 % Leben mehr
Každý zásah vylieči o 0,3 % života viac|Every hit heals 0.3% more life|Jeder Treffer heilt 0,3 % Leben mehr
Dlhý dych|Long Breath|Langer Atem
Zabití nepriatelia majú 30 % šancu vybuchnúť.|Killed enemies have a 30% chance to explode.|Getötete Gegner explodieren mit 30 % Chance.
Prekliaty prah|Cursed Threshold|Verfluchte Schwelle
Kto stojí v bráne, je prekliaty a dostáva o 35 % vyššie poškodenie.|Whoever stands in the gate is cursed and takes 35% more damage.|Wer im Tor steht, ist verflucht und erleidet 35 % mehr Schaden.
Tisíc rúk|A Thousand Hands|Tausend Hände
Ruky chytajú dvakrát častejšie.|The hands grab twice as often.|Die Hände packen doppelt so oft zu.
Nábor podsvetia|Levy of the Underworld|Aushebung der Unterwelt
Kostlivci vychádzajú dvakrát častejšie a vydržia o 8 s dlhšie.|Skeletons come out twice as often and last 8 s longer.|Skelette kommen doppelt so oft heraus und bleiben 8 s länger.
Osirisov trón|Throne of Osiris|Thron des Osiris
Brána vťahuje všetko okolo, trhá zem a každú chvíľu z nej vyletia duše.|The gate pulls in everything around, tears the ground, and souls keep flying out of it.|Das Tor zieht alles ringsum an, reißt den Boden auf und immer wieder fliegen Seelen heraus.
Lepkavé ruky|Sticky Hands|Klebrige Hände
Ruky chytajú o polovicu častejšie.|The hands grab half as often again.|Die Hände packen um die Hälfte öfter zu.
Hlad brány|Hunger of the Gate|Hunger des Tores
Brána pomaly vťahuje nepriateľov.|The gate slowly pulls enemies in.|Das Tor zieht Gegner langsam an.
Stopa|Mark|Spur
Pasce|Traps|Fallen
Svorka|Pack|Rudel
Vlci a sokol lovia s tebou.|Wolves and the falcon hunt with you.|Wölfe und der Falke jagen mit dir.
Kosti a kliatby|Bones and Curses|Knochen und Flüche
Sokol na povraze|Falcon on a Rope|Falke am Seil
Doma|At Home|Daheim
Z druhej strany|From the Other Side|Von der anderen Seite
Cesta lovu|Path of the Hunt|Pfad der Jagd
Luk|Bow|Bogen
Ruka Artemis|Hand of Artemis|Hand der Artemis
Krv svorky|Blood of the Pack|Blut des Rudels
Cesta podsvetia|Path of the Underworld|Pfad der Unterwelt
Vojvodca mŕtvych|Warlord of the Dead|Heerführer der Toten
Kliatby|Curses|Flüche
Dych hrobky|Breath of the Tomb|Atem der Gruft
`.trim().split('\n')) { const p = l.split('|'); SLOVA[p[0]] = [p[1], p[2]]; }
