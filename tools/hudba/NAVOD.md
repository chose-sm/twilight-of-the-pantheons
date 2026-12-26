<!-- created by Samuel 25.12.2026 -->
# Hudba: návod pre skladateľov

Každá skladba je jeden súbor `piesne/<id>.py`. Knižnica `kniznica.py` je spoločná pre všetky skladby. Po jej zmene treba všetky skladby vyrobiť znova.

```
VON=<svoj priečinok> python -X utf8 sprav.py b_sobek          # vykreslí, zmeria, zapíše wav + png + json
VON=<svoj priečinok> python -X utf8 sprav.py b_sobek z_pust -j 2
python -X utf8 sprav.py --zbal       # všetky piesne -> src/hudba_data.js
python -X utf8 sprav.py --ukazky     # mp3 + ukazky.html na vypočutie (do priečinka hudba)
```
Nastav aj `HUDBA_ZASOBA=<spoločný dočasný priečinok>`: hotové tóny sa delia medzi všetky výroby a druhé vykreslenie je oveľa rýchlejšie. Výrobu spúšťaj na pozadí (1–3 minúty podľa zaťaženia počítača). Návratový kód 1 = porušené limity (`CHYBA`), `!` je upozornenie.
Obrázok `<id>.png` (pri zóne aj `<id>_spolu.png`) si vždy pozri: hore spektrum 30 Hz–16 kHz s čiarami 100/1k/10k, zvislá čiara každé 4 takty, dole hlasitosť.

## Súbor skladby
```python
# created by Samuel 25.12.2026
# jedna veta o nálade a forme
from kniznica import *
META=dict(id='z_les',nazov='Les križovatiek',druh='zona',akt=1,poradie=3)   # druh: lobby | zona | boss | koniec; akt: 0 Egypt, 1 Grécko, 2 Rím, None spoločné
BPM=76; TAKTY=24; METRUM=(4,4); DOZVUK=3.0; MIESTNOST='vonku'
def zloz(s): ...
```
- **BPM je vždy v štvrťových notách.** Metrum `(3,4)` takt = 3 doby, `(6,8)` = 3, `(5,4)` = 5, `(7,8)` = 3,5. Dĺžka v s = TAKTY · doby · 60 / BPM.
- `MIESTNOST`: `sien` (koncertná sála), `chram` (kameň), `jaskyna` (hrobka, podsvetie), `vonku` (púšť, more, les), `komora` (malá, intímna). `DOZVUK` 1,8–2,6 s boss, 2,6–3,6 s pokoj.
- Čas je v **dobách** od začiatku. `s.t(8)` = doba, na ktorej začína 9. takt (počítané od nuly). Súbor hrá od 0, slučka má dĺžku TAKTY; čo znie ďalej, prekryje začiatok ďalšieho kola. Spoj je teda plynulý sám, treba len, aby koniec hudobne viedol k začiatku.
- `lay=1` = bojová vrstva, iba pri `zona`. Hrá sa vzorkovo presne NAD základom, výsledok je mono. Základ `lay=0` musí obstáť sám.

| druh | dĺžka | hlasitosť | kontrola |
|---|---|---|---|
| lobby | 78–97 s | −17 LUFS | bez vrstvy b |
| zona | 68–80 s | a −17, a+b −14,5 | b povinná |
| boss | 63–77 s | −13 | LRA aspoň 3 |
| koniec | 8–20 s | −14 | |

Špička a aj a+b pod −1 dBTP, L/R korelácia .1–.97, bas v strede. **Hlasitosť celku nastaví program sám**; ty riešiš iba pomery nástrojov a krivku.

## Zápis
- Melódia: `"D4:2 A4:1.5 r:.5 | Bb4:4"` = tón:doby, `r` pauza. S `|` sa stráži dĺžka taktu. Posuvky `#` a `b`. C4 = 60.
- Akordy: `chords('Dm*2 Bb | C A7')`. Prípony: nič dur, `m`, `7`, `m7`, `M7`, `m9`, `d` zmenšený, `d7`, `+`, `s` (sus4), `2` (sus2), `5` kvinta. Jeden akord = jeden takt (pri `pads` sa dá `bl=2`).
- Rytmus: `X` silno, `x` stredne, `o` ticho, `g` duch, `f` príraz, `r` vírenie, `.` nič; znak = 1/16 (`step=.25`), trioly `step=1/3`. Medzery a `|` sa ignorujú. Reťazec môže mať viac taktov, opakuje sa.
- Sila `v` je 0..1 a mení **aj farbu** (silno = jasno). Kde je napísané `v|(od,do)`, dá sa zadať dvojica: priebeh cez celý úsek.
- `g` = hlasitosť zvuku, `p` = strana −1..1, `send` = vzdialenosť: `.15` pred nosom, `.35` v strede pódia, `.6` ďaleko v sále.

## Funkcie (s = partitúra, b0 = doba začiatku)
**Držané**
| volanie | typicky |
|---|---|
| `pads(s,cs,b0,v=.5,kind='str',g=.12,lo=55,lay=0,bl=None,sw=0,bas=True,send=.4,at=None,n=3,siroko=False,morph=None,trem=0,dych=.75,bus='')` | sláčikový podklad; `v` aj `(od,do)`, `siroko=True` rozloží akord (menej blata), `bas=False` keď bas hrá niekto iný; `sw=.6` každý akord narastá |
| `zbor(s,cs,b0,v=.6,g=.14,lo=60,lay=0,fraza=2,muzi=True,zeny=True,morph=(0,1),send=.55,bus='zbor',n=3)` | zbor s nádychmi každé `fraza` takty; `morph` óh→áh; tajomne `v=.3, morph=(0,.3)`, naplno `v=.9, morph=(.5,1)` |
| `dron(s,m,b0,beats,g=.12,v=.45,kind='str',kvinta=True,lay=0,send=.3)` | m = číslo midi (24–38), hlboký základ |
| `tremolo(s,cs,b0,v=(.2,.7),g=.1,lo=62,lay=0,n=3,send=.35)` | napätie pred vrcholom |

**Melódie**
| volanie | typicky |
|---|---|
| `sing(s,kind,t,b0,v=.8,g=.3,p=0,send=.45,tr=0,lay=0,vib=None,gl=None,br=None,ozd=0)` | sólo: `ney` (dych, Egypt), `dud` duduk, `flu` flauta, `aul` aulos/zurna (ostrý plátok), `hus` ľudové husle, `cel` violončelo, `hlas` ženský hlas, `hrn` lesný roh, `bra` trombón, `tru` trúbka. `ozd=.2–.7` východné ozdoby. Rozsah: ney/flu/hlas/aul/hus D4–C6, dud G3–E5, cel C2–A4, hrn A2–F5, bra D2–F4, tru G3–C6 |
| `sect(s,kind,t,b0,v=.8,g=.14,tr=0,lay=0,send=.35,at=None,octs=(0,),vo=6,p=0,bus='',hr=None,trem=0,akc=.12,morph=None)` | celá sekcia: `str` (podľa výšky husle/čelo/kontrabas), `cel`, `bra`, `tru`, `hrn`, `ah`, `oh`, `mm` (brumendo). `octs=(0,-12)` zdvojenie, `v|(od,do)`, `akc=.3` dôrazy pre riffy |
| `rohy(s,t,b0,v=.9,g=.26,p=0,tr=0,lay=0,send=.5)` | vojnové rohy, dlhé tóny C3–A3 |
| `nota(s,kind,t,b0,g=.25,v=.6,p=0,send=.35,tr=0,lay=0,dur=3.)` | melódia na brnkaní alebo zvone |

**Brnkané a zvony** (`kind`): `oud`, `lyra`, `kitara`, `harfa`, `kanun`, `pizz`, `zvon`, `glo` (zvonkohra), `kry` (kryštál), `mar` (drevené tyče)
| volanie | typicky |
|---|---|
| `arp(s,cs,b0,pat,kind='harfa',g=.25,lo=52,step=.5,p=.3,v=.6,lay=0,send=.4,dur=2.6,hum=8,dyn=(1,1))` | `pat='0.2.4.3.'` = poradie tónu akordu 0–9; vzor môže mať aj viac taktov |
| `brnk(s,c,b0,kind='lyra',g=.25,lo=48,n=6,v=.7,smer=1,...)` | prehrabnutý akord |
| `gliss(s,c,b0,beats,g=.14,lo=45,n=20,lay=0,smer=1,kind='harfa')` | prebehnutie do novej časti |

**Rytmus**
| volanie | typicky |
|---|---|
| `beat(s,k,pat,b0,n,g=.5,p=0,send=.3,lay=0,var=0,bl=None,hum=6,step=.25,dyn=(1,1),ks=1,vyplet=0)` | n taktov; `ks=2–3` viac hráčov; `vyplet=4` každý 4. takt dostane výplň; `dyn=(.6,1)` nárast |
| `osti(s,cs,b0,pat,g=.17,lo=40,v=.8,lay=0,p=-.25,step=.25,octs=(0,),n=6,dyn=(1,1),kind='str',bus='spic',send=.22,dl=None)` | krátke sláčiky: `a` základ, `b` kvinta (pri septakorde septima), `c` oktáva, `d` tercia nad ňou, `e` oktáva dole; veľké = dôraz; `kind='pizz'|'bra'` |
| `stab(s,cs,b0,at,v=.9,g=.13,lay=0,d=.3,kind='bra',lo=48,send=.35)` | krátke akordy na dobách `at=(0,1.5)` |
| `vykrik(s,cs,b0,at,v=.9,g=.16,lo=57,lay=0,send=.45)` | zbor kričí „HA“ |
| `timp(s,cs,b0,pat,g=.5,lay=0,dyn=(1,1))`, `roll(s,c,b0,beats,g=.4,lay=0,v=(.15,1.),k='timp')` | tympany ladené na základ akordu, vírenie |

Bicie `k`: `taiko` `odaiko` (najhlbší) `bum` `imp` (filmový úder) `ram` (rámový) `bendir` (s drnčaním) `dum` `tek` `ka` (darbuka) `vojna` (vojenský) `tom` `snare` `timp` `cym` `tam` `zil` (prstové činely) `sis` (sistrum) `shk` `anv` (nákova) `retaz` `tick` `pal` (paličky) `drevo` `clap`.

**Prechody a čas**
| volanie | čo robí |
|---|---|
| `hit(s,b,g=.8,lay=0,c=None,cin=True)` | veľký úder, s akordom aj braam |
| `raz(s,k,b,g=.4,v=.8,p=0,send=.4,lay=0)` | jeden úder bubna |
| `rise(s,b1,beats,g=.4)` / `rev(s,b1,beats=3,g=.35)` | nárast šumu / obrátený činel, KONČÍ na dobe b1 |
| `fill(s,b0,beats,druh='tom',g=.45,lay=0,v=(.45,1.))` | prechod bubnov: tom, taiko, snare, timp, mix |
| `s.stop(b0,b1,okrem=('rise',),lay=None)` | náhle ticho, sála doznieva – najsilnejší efekt pred vrcholom |
| `s.krivka(bus,[(doba,dB),...])` | automatizácia hlasitosti; `None` = všetko, `(1,'spic')` = zbernica vo vrstve b |
| `s.tonina(2)` | všetko zapísané potom znie o 2 poltóny vyššie; `trc(cs,n)`, `tr=` to isté pre jeden hlas |
| `s.mix['oud']=1.3` | násobok zbernice (platí na celú skladbu) |
| `amb(s,k,b0,beats,g=.1,...)` | `vietor piesok vlny ohen kvapky cvrcky dav`, g .02–.1 |
| `s.put(y,doba,bus,g,p,send,lay)` | vlastný zvuk: `sek` (tón sekcie, `v=(od,vrchol,do)`), `spic`, `zbor_ha`, `solo`, `roh`, `braam(m,d,v,pad)`, `struna`, `zvon`, `drum`, `swell`, `obrat`, `prostredie` |

Hlavný motív hry: `MOT` (8 taktov, d mol) a jeho akordy `MC`; do inej tóniny `sect(...,MOT,...,tr)` + `trc(MC,tr)`.

## Príklad 1: pokojná zóna, 8 taktov
```python
A=chords('Am*2 F G Am Em F E')
dron(s,33,0,32,.09,.35)                                    # niečo znie stále, ale ticho
arp(s,A,0,'0.2.4.3.','lyra',.32,50,.5,-.3,.5,dyn=(.7,1))   # pohyb; lyra naľavo, postupne silnie
sing(s,'aul',"r:4|E5:1.5 D5:.5 C5:2|...",0,.6,.22,.2,.5,ozd=.3)   # melódia nastúpi až v 2. takte, dýcha
pads(s,A[4:],16,(.3,.5),'str',.08,52,siroko=True)          # podklad až v druhej polovici = vývoj
beat(s,'ram','X.....o.x...o...',16,4,.3,-.1,dyn=(.6,1))
beat(s,'taiko','X..x..x.X..x.xxx',0,8,.42,lay=1,ks=2,vyplet=4)    # boj: hneď od 0, lebo sa môže zapnúť kedykoľvek
osti(s,A,0,'AabAabAaAabAadcb',.17,40,.8,1,octs=(0,12))
```
## Príklad 2: vrchol bossa (gradácia 4 takty, ticho, úder)
```python
t=s.t; G=chords('Gm Bb C A')
beat(s,'taiko','X...X...X...X... X.x.X.x.X.x.X.x. XxXxXxXxXxXxXxXx XXXXXXXXXXXXXXXX',t(24),4,.5,dyn=(.7,1.05),ks=2)
tremolo(s,G,t(24),(.3,1.),.13); osti(s,G,t(24),'AaaBaaAaBaaAaaBa',.17,38,.9,octs=(0,12),dyn=(.55,1.1))
rise(s,t(28),14,.45); s.stop(t(28)-.6,t(28),okrem=('rise',))       # pol doby ticha
hit(s,t(28),1.,0,'Dm'); sect(s,'bra',MOT,t(28),(.95,1.),.17,octs=(0,-12),akc=.25); zbor(s,MC,t(28),(.85,1.),.2,fraza=4)
```

## Ako do toho dostať život
1. **Krivka.** Najprv si napíš silu častí (napr. boss 9 – 6 – 8 – 3 – 5→9 – 10 – 8), až potom noty. V tichej časti musí niečo naozaj *chýbať* (bubny, bas), nestačí ubrať `g`.
2. Každých 4–8 taktov sa zmení aspoň jedna vec: nástroj, register, hustota, harmónia. Rovnaké bubny najviac 8 taktov, potom iný vzor alebo `fill`.
3. Melódia má nádychy (`r`) a odpoveď iného nástroja. Dve melódie v tej istej oktáve naraz sa bijú.
4. Priestor: melódia a brnkanie `send` .2–.45, podklady .4, zbor .55. Vľavo/vpravo rozdeľ brnkanie a perkusie, bas a veľké bubny v strede.
5. Rozdeľ oktávy: bas pod C3 iba jeden nástroj, 200–400 Hz (G3–G4) drž riedke, `siroko=True`.
6. **Egypt:** frygická dur (E F G# A B C D), oud, kanun, ney, duduk, bendir, darbuka (dum/tek), sistrum. **Grécko:** dórska a lýdska, trioly, lýra, kitara, aulos, flauta, ženský zbor, rámový bubon; more `vlny`, podsvetie `jaskyna`+`mm`+`retaz`. **Rím:** mol s durovou dominantou, rohy, trúbky, vojna + snare, nákova, mužský zbor, pochod.
7. „Boj o život“: 145–160 BPM, posledné takty bez oddychu, `vykrik` proti `stab`, stúpajúca tónina (`s.tonina`), predsa však 2–4 takty prázdna pred koncom.
8. Bojová vrstva: rytmus od prvého taktu, nízke žeste, ostinato. Melódiu základu nedvoj v rovnakej oktáve.

## Časté chyby
- `takt nemá 4.0 dôb` – zle spočítaný takt v melódii. Akordov musí byť toľko, koľko taktov.
- Všetko hrá stále: LRA pod 3 a riadok `takty ▇▇▇▇` je rovný. Vyhoď nástroje, nepridávaj.
- „blato 250–500 Hz“: priveľa `pads` + čelo + rohy v malej oktáve; zdvihni `lo`, daj `siroko=True`, uber `cel`.
- „ostré výšky“: veľa `shk`, `sis`, `tek`, `cym`, `kanun`. `cym` ako beat najviac raz za 2 takty.
- „priveľa pod 60 Hz“: dron + odaiko + imp naraz. Dron v bubnovej časti stíš.
- `v` nad 1 nič nepridá; vrchol spravíš tichším okolím.
- `rise`, `rev` majú b1 = KONIEC. `fill` má b0 = začiatok a skončí tesne pred `b0+beats`.
- Pozri riadok `zbernice` (dB): vedúci hlas by mal byť počas svojej časti najviac 2–4 dB pod najhlasnejšou zbernicou. Čísla sú priemer celej skladby; nástroj, ktorý hrá štvrtinu času, ukáže o 6 dB menej.
