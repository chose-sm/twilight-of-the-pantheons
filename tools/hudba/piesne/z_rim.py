# created by Samuel 25.12.2026
# Fórum: rohy légií v diaľke, hlavný motív v sláčikoch, pochod sa blíži. Boj: vojenské bubny, nákova, trúbky
from kniznica import *
META=dict(id='z_rim',nazov='Pochod cez Fórum',druh='zona',akt=2,poradie=1)
BPM=88; TAKTY=26; METRUM=(4,4); DOZVUK=2.8; MIESTNOST='vonku'
def zloz(s):
    A=chords('Cm*2 Ab Bb Cm Eb Fm G'); B=trc(MC,-2); C=chords('Ab Eb Bb Cm Ab Eb G G'); D=chords('Cm*2'); al=A+B+C+D
    amb(s,'dav',0,104,.045); dron(s,36,0,34,.08,.38); dron(s,36,92,12,.07,.3)
    # 1–8 osamelý roh a harfa; 9–16 motív v C mol; 17–24 slávnostne; 25–26 dych
    sing(s,'hrn',"C4:1.5 C4:.5 G4:2|Eb4:1 F4:.5 Eb4:.5 C4:2|Ab4:1.5 G4:.5 Eb4:2|F4:1 G4:.5 F4:.5 D4:2|C4:1.5 Eb4:.5 G4:2|Bb4:1.5 G4:.5 Eb4:2|Ab4:1 G4:1 F4:1 Eb4:1|D4:2 G4:1.5 r:.5",0,.65,.34,-.15,.55); pads(s,A,0,(.3,.45),'str',.085,53,bas=False); arp(s,A,0,'0.2.4.2.','kitara',.28,48,.5,.3,.5,dyn=(.7,1))
    timp(s,A,0,'X...........o...',.2,dyn=(.5,.9)); beat(s,'vojna','x.......o.o.....',16,4,.2,.2,.5,dyn=(.5,.9)); beat(s,'snare','............g.og',16,4,.16,.2,.55)
    rev(s,32,3,.15); pads(s,B,32,(.5,.6),'str',.09,53,siroko=True); sect(s,'str',MOT,32,(.6,.75),.14,10,octs=(0,),at=.1); sect(s,'cel',"C3:4|Eb3:2 F3:2|Ab3:2 G3:2|G3:2 F3:2|Eb3:4|F3:2 Eb3:2|D3:2 F3:2|G3:4",32,.6,.12,p=.25,hr=.5); sing(s,'hrn',"r:4|r:2 Eb4:1 F4:1|Ab4:3 G4:1|G4:3 r:1|r:4|r:2 C4:1 Eb4:1|D4:2 F4:2|Eb4:3 r:1",32,.55,.25,-.3,.55); arp(s,B,32,'02435342','harfa',.24,48,.5,.3,.5)
    beat(s,'vojna','x...o...x.o.o...',32,8,.24,.15,.45,dyn=(.6,1)); beat(s,'snare','g..og.o.g.ogo.og',32,8,.18,.2,.5,dyn=(.6,1)); timp(s,B,32,'X.......o...o...',.22)
    pads(s,C,64,(.7,.6),'str',.1,55,siroko=True); zbor(s,C,64,(.7,.55),.14,58,fraza=2,morph=(.2,1)); sect(s,'str',"C5:2 Eb5:2|Bb4:3 G4:1|D5:2 F5:1 D5:1|Eb5:2 C5:2|C5:1.5 Bb4:.5 Ab4:2|G4:2 Bb4:2|B4:4|D5:2 B4:2",64,(.82,.6),.12,octs=(0,12)); sect(s,'hrn',"Ab3:2 C4:2|Eb4:3 Bb3:1|F4:2 D4:2|G4:3 Eb4:1|Eb4:2 C4:2|Bb3:2 G3:2|G3:2 D4:2|G4:3 r:1",64,(.8,.6),.14,p=-.25,hr=.6)
    beat(s,'vojna','X..ox...x..oxoxo',64,7,.28,.15,.4,vyplet=4); beat(s,'snare','x..ox.oox..oxroo',64,7,.2,.2,.45,dyn=(.9,.7)); timp(s,C[:7],64,'X.......X...x.x.',.26); raz(s,'cym',64,.18,.5); arp(s,D,96,'0.2.4.2.','kitara',.28,48,.5,.3,.45)
    # boj
    beat(s,'snare','X..xx.x.X..xx.rx',0,26,.42,.15,.35,lay=1,vyplet=4); beat(s,'taiko','X...x...X...x.x.X...x...X..xx.xx',0,26,.42,lay=1,ks=2); beat(s,'vojna','x.x.X.x.x.x.X.xxx.x.X.xxx.xxXxXx',0,26,.34,-.35,lay=1); beat(s,'anv','....x.......x...',32,18,.3,.35,lay=1); fill(s,30,2,'snare',.35,1); fill(s,62,2,'mix',.42,1); fill(s,102,2,'tom',.4,1); hit(s,32,.35,1); hit(s,64,.45,1,'Ab')
    osti(s,al,0,'AaaBaaAaCaaBAaBCAaaBaaAaCaBdCBAa',.18,36,.82,1,octs=(0,12)); stab(s,A,0,(0,1.5),.82,.09,1); sect(s,'tru',MOT,32,.8,.09,-2,lay=1); sect(s,'bra',MOT,32,.8,.12,-14,lay=1,octs=(0,)); sect(s,'bra',"Ab3:2 C4:2|G3:2 Bb3:2|F3:2 Bb3:2|G3:2 C4:2|Ab3:2 Eb4:2|G3:2 Eb4:2|D4:3 B3:1|G3:4",64,.85,.12,lay=1,octs=(0,-12)); vykrik(s,C,64,(0,2.5),.78,.1,lay=1); stab(s,D,96,(0,.75,1.5,3),.85,.09,1)
