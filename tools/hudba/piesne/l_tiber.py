# created by Samuel 25.12.2026
# Ostrov na Tibere: rieka a zvony, violončelo kráča dôstojne, lesné rohy a husle zdvihnú pochod do dur, čelo ho odnesie späť k vode
from kniznica import *
META=dict(id='l_tiber',nazov='Ostrov na Tibere',druh='lobby',akt=2,poradie=4)
BPM=66; TAKTY=24; METRUM=(4,4); DOZVUK=3.4; MIESTNOST='chram'
def zloz(s):
    t=s.t; I=chords('Cm*2 Fm G'); A=chords('Cm Gm Ab Eb Fm Cm G Cm'); B=chords('Eb Bb Cm Gm Ab Eb Fm G'); K=chords('Cm Ab Fm G')
    T="C4:1.5 D4:.5 Eb4:1 G4:1|G4:1.5 F4:.5 D4:2|Eb4:1.5 F4:.5 Ab4:1 C5:1|Bb4:3 r:1|C5:1.5 Bb4:.5 Ab4:1 F4:1|G4:1.5 F4:.5 Eb4:1 C4:1|D4:1.5 Eb4:.5 D4:1 B3:1|C4:3 r:1"
    amb(s,'vlny',0,96,.07); dron(s,36,0,18,.08,.35)
    # 1–4 zvony nad vodou, harfa ako vlnky
    nota(s,'zvon',"C4:4|G4:2 Eb4:2|F4:2 C4:2|D4:4",0,.32,.5,.1,.6,dur=4.); arp(s,I+A,0,'0243524202435242','harfa',.24,48,.25,.35,.42,dyn=(.75,1)); pads(s,I[2:],t(2),(.2,.35),'str',.07,55,bas=False,siroko=True)
    # 5–12 téma vo violončele, husle ako niněra s kvintou odpovedajú
    sing(s,'cel',T,t(4),.7,.3,-.1,.35,-12); pads(s,A,t(4),(.32,.45),'str',.08,58,siroko=True); sing(s,'hus',"r:4|r:4|r:4|r:1 G4:1 Bb4:1 Eb5:1|C5:3 r:1|r:4|r:4|r:1 G4:1 C5:1 Eb5:1",t(4),.55,.31,.3,.45,ozd=.15); nota(s,'zvon',"C4:4|r:4|r:4|Eb4:4|r:4|r:4|G3:4|C4:4",t(4),.23,.4,.15,.6,dur=4.)
    beat(s,'ram','X.......o.......',t(4),4,.24,-.1); beat(s,'vojna','X.......o...o...',t(8),4,.38,.05,.4,dyn=(.6,.9)); beat(s,'snare','............o.gg',t(8),4,.11,.3,.5)
    # 13–20 pochod: rohy nesú melódiu, husle o oktávu vyššie, čelo kráča proti nim
    BT="G4:1.5 Ab4:.5 Bb4:1 Eb5:1|D5:1.5 C5:.5 Bb4:1 F4:1|G4:1.5 Ab4:.5 G4:1 Eb4:1|D4:3 r:1|Eb4:1 Ab4:1 C5:1.5 Bb4:.5|Bb4:1 G4:1 Eb5:2|Ab4:1 C5:1 F5:1.5 Eb5:.5|D5:2 B4:1 G4:1"
    sect(s,'hrn',BT,t(12),(.6,.78),.14,at=.05,hr=.7); sect(s,'str',BT,t(12),(.5,.75),.1,octs=(0,12)); sect(s,'cel',"Eb3:2 G3:1 Eb3:1|F3:2 D3:1 Bb2:1|C3:2 Eb3:2|G3:2 D3:2|C3:2 Ab2:2|G3:2 Eb3:2|F3:2 Ab3:2|G3:2 D3:1 B2:1",t(12),(.55,.7),.11,p=.25); pads(s,B,t(12),(.45,.65),'str',.075,58,siroko=True); arp(s,B,t(12),'02435342','harfa',.24,48,.5,.35,.5); zbor(s,B[4:],t(16),(.45,.62),.12,60,fraza=2,morph=(0,.6))
    timp(s,B,t(12),'X.......x.......',.2,dyn=(.7,1)); beat(s,'vojna','X.....o.x...o...',t(12),8,.51,.05,.4,dyn=(.75,1),vyplet=4); beat(s,'snare','....o.gg....o.gg',t(12),8,.16,.3,.5,dyn=(.7,1.1)); nota(s,'zvon',"Eb4:4|r:4|C4:4|G3:4|r:4|Eb4:4|r:4|D4:4",t(12),.27,.5,.1,.6,dur=4.); raz(s,'cym',t(16),.1,.4,.2,.5); gliss(s,'Bb7',t(12)-2,2,.11,50); rev(s,t(12),3,.14)
    # 21–24 čelo samo s riekou, polovičný záver vedie na začiatok
    sing(s,'cel',"C4:1.5 D4:.5 Eb4:2|Eb4:1.5 C4:.5 Ab3:2|F4:1.5 Eb4:.5 C4:1 Ab3:1|B3:1 D4:1 G3:1.5 r:.5",t(20),.6,.3,-.1,.4); arp(s,K,t(20),'0243524202435242','harfa',.22,48,.25,.35,.42,dyn=(1,.75)); pads(s,K,t(20),(.4,.22),'str',.07,55,siroko=True); nota(s,'zvon',"C4:4|r:4|r:4|G3:4",t(20),.27,.4,.15,.6,dur=4.)
