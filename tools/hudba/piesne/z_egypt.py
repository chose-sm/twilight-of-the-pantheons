# created by Samuel 25.12.2026
# Brehy Nílu: oud a rámový bubon kráčajú pri vode, ney volá, duduk odpovedá. Boj: darbuka, taiko, nízke žeste
from kniznica import *
META=dict(id='z_egypt',nazov='Brehy Nílu',druh='zona',akt=0,poradie=1)
BPM=84; TAKTY=26; METRUM=(4,4); DOZVUK=2.6; MIESTNOST='vonku'
def zloz(s):
    A=chords('E*2 F E*2 F Dm E'); B=chords('Am G F E Am G F E'); C=chords('E F E F Dm F E E'); D=chords('E*2'); al=A+B+C+D
    dron(s,28,0,104,.09,.38); amb(s,'vlny',0,104,.06); amb(s,'cvrcky',0,104,.012)
    # 1–8 ney nad vodou, oud len naznačí; 9–16 duduk a chôdza; 17–24 hustejšie s kanunom; 25–26 prázdno pred návratom
    arp(s,A[:4],0,'0...2.1.0.......','oud',.36,40,.5,-.3,.55); arp(s,A[4:]+B,16,'0.202.130.2.0213','oud',.42,40,.5,-.3,.62,dyn=(.85,1.1)); arp(s,C,64,'0123210231204321','kanun',.24,52,.25,.35,.45,dyn=(.6,1.1)); arp(s,C,64,'0..02.1.','oud',.42,40,.5,-.3,.65)
    sing(s,'ney',"B4:1.5 C5:.5 B4:1 A4:1|G#4:1 A4:.5 B4:.5 G#4:2|E4:1 F4:.5 G#4:.5 A4:1 C5:1|B4:3 r:1|r:1 G#4:.5 A4:.5 B4:1 E5:1|C5:1.5 B4:.5 A4:1 C5:1|D5:1.5 C5:.5 A4:1 F4:1|G#4:1 F4:.5 E4:2 r:.5",0,.62,.24,.15,.5,ozd=.5)
    sing(s,'dud',"E5:2 C5:1 A4:1|D5:2 B4:1 G4:1|C5:1.5 B4:.5 A4:1 F4:1|G#4:1 A4:.5 B4:.5 G#4:1.5 r:.5|A4:1 C5:1 E5:1.5 D5:.5|D5:1 B4:1 G4:1 A4:.5 B4:.5|C5:1 D5:.5 C5:.5 B4:.5 A4:1.5|B4:1 G#4:.5 F4:.5 E4:2",32,.75,.26,-.1,.45,ozd=.3)
    pads(s,A[4:],16,.28,'str',.07,52,bas=False); pads(s,B,32,(.45,.6),'str',.09,52,siroko=True); zbor(s,B[4:]+C[:6],48,(.45,.55),.12,57,fraza=2,morph=(0,.3)); pads(s,C,64,(.6,.7),'str',.1,52,siroko=True); tremolo(s,C[4:],80,(.2,.55),.07,64); sect(s,'str',"r:4|r:4|r:4|r:4|D4:1 E4:.5 F4:.5 A4:2|C5:1.5 B4:.5 A4:2|G#4:1.5 A4:.5 B4:2|G#4:4",64,.62,.11,octs=(0,12))
    sing(s,'ney',"r:4|r:2 A4:1 C5:1|B4:3 r:1|A4:1 G#4:.5 A4:.5 C5:2|D5:1 E5:.5 F5:.5 D5:2|C5:1 B4:.5 A4:.5 C5:2|B4:1 G#4:1 E4:2|E4:3 r:1",64,.65,.22,.3,.55,ozd=.5); nota(s,'kanun',"E5:.5 F5:.5 G#5:.5 F5:.5 E5:2|r:2 B4:.5 A4:.5 G#4:.5 F4:.5",96,.32,.5,.35)
    beat(s,'bendir','X.....x...o.x...X..o..x...x.o.o.',4,5,.3,-.1,.3,dyn=(.6,1)); beat(s,'dum','X.......x..o....X..o....x.x.....',32,16,.36,-.1,vyplet=8,dyn=(.8,1.1)); beat(s,'tek','....o..g..x...o.....o.g.x..g..og',32,16,.3,.3); beat(s,'bendir','X..x..x.x..o..x.',64,8,.3,-.2,.3,dyn=(.7,1.1)); beat(s,'sis','....x.......x...',32,16,.24,.5); raz(s,'tam',0,.16,.4,send=.6); raz(s,'odaiko',0,.3,.4); raz(s,'zil',30.5,.2,.5,.5,.6); raz(s,'zil',62.5,.2,.5,-.4,.6); raz(s,'odaiko',96,.35,.5); rev(s,64,3,.15)
    # boj
    beat(s,'dum','X..X..X...x.X...X..X..X.x.x.X.xx',0,26,.5,-.12,lay=1,vyplet=4); beat(s,'tek','..x.x..xg.x.x.xog.x.x.gxx.xgxrxo',0,26,.5,.3,lay=1); beat(s,'taiko','X.....X.....X...X.....X...X.x.x.',0,26,.42,lay=1,ks=2); beat(s,'sis','x.o.x.o.x.o.x.oo',0,26,.3,.5,lay=1); beat(s,'vojna','............x.xxX..X..X.....x.xx',48,14,.36,-.4,lay=1); fill(s,30,2,'taiko',.35,1); fill(s,62,2,'tom',.4,1); fill(s,94,2,'mix',.4,1)
    osti(s,al,0,'Aa.aAa.aAa.aBacaAa.aAb.aAa.cBdca',.17,40,.8,1,octs=(0,12)); stab(s,B,32,(0,2.5),.8,.09,1); stab(s,D,96,(0,1.5,3),.85,.09,1)
    sect(s,'bra',"E3:3 F3:1|E3:4|F3:3 E3:1|E3:4|E3:2 G#3:2|A3:2 F3:2|D3:2 F3:2|E3:4",0,.72,.11,lay=1,octs=(0,-12)); sect(s,'str',"E4:1 r:1 E4:.5 D4:.5 C4:1|D4:1 r:1 D4:.5 C4:.5 B3:1|C4:1 r:1 C4:.5 B3:.5 A3:1|G#3:2 B3:2|A4:1 r:1 A4:.5 G4:.5 E4:1|G4:1 r:1 G4:.5 F4:.5 D4:1|F4:2 A4:2|G#4:4",32,.75,.1,lay=1,octs=(0,12),bus='b'); sect(s,'bra',"E3:2 F3:2|A3:2 F3:2|G#3:2 B3:2|C4:2 A3:2|D3:2 A3:2|F3:2 C4:2|B3:3 G#3:1|E3:4",64,.8,.12,lay=1,octs=(0,-12)); vykrik(s,C,64,(3.5,),.75,.12,lay=1); hit(s,64,.4,1,'E')
