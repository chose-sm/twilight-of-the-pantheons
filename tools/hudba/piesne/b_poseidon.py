# created by Samuel 25.12.2026
# Poseidón: f mol v 12/8. Úder trojzubca -> valiaca sa vlna nízkych žesťov -> spev víťaznej pary v As dur -> odliv (hlas, harfa, more) -> more sa dvíha -> príval so zborom -> stiahne sa a udrie znova
from kniznica import *
META=dict(id='b_poseidon',nazov='Otriasač zeme',druh='boss',akt=1,poradie=1)
BPM=144; TAKTY=28; METRUM=(12,8); DOZVUK=2.5; MIESTNOST='sien'
VLNA="F3:1 G3:.5 Ab3:1 C4:.5 Db4:1.5 C4:1.5|Ab3:1 Bb3:.5 C4:1 Ab3:.5 F3:3|Db3:1 Eb3:.5 F3:1 Ab3:.5 Bb3:1.5 Ab3:1.5|G3:1 E3:.5 G3:1 Bb3:.5 C4:3"
SPAT="F3:1 G3:.5 Ab3:1 C4:.5 F4:1.5 Eb4:1.5|Db4:1 C4:.5 Bb3:1 Ab3:.5 Bb3:3|Ab3:1 G3:.5 F3:1 Eb3:.5 Db3:1.5 F3:1.5|E3:1.5 G3:1.5 C4:3"
LOD="C5:3 Eb5:1.5 Db5:.5 C5:1|Bb4:3 G4:1.5 Bb4:1.5|Ab4:1.5 C5:1.5 F5:3|Eb5:1 Db5:.5 C5:1 Db5:.5 Ab4:3"
def priboj(s,a,n,g=1):  # veľké bubny na ťažkých dobách, ostatné dobiehajú ako pena
    b=s.t(a); beat(s,'taiko','X..x..X.xx.xX..x.xX..xxx',b,n,.5*g,step=.5,ks=2); beat(s,'tom','..x.xx..x.xx..xxx...x.xx',b,n,.36*g,.3,step=.5); beat(s,'snare','...X..x..X.g...X..x..Xrr',b,n,.38*g,-.15,step=.5); beat(s,'vojna','x.xx.xx.xx.x',b,n,.3*g,-.4,step=.5)
def naraz(s,b,g=.8,c=None):  # vlna sa zlomí: obrátený činel, úder, pena odteká
    if b>6: rev(s,b,4.5,.4*g)
    hit(s,b,g,0,c); s.put(swell(2.4)[:,::-1],b,'rev',.55*g,0,.5)
def zloz(s):
    A=chords('Fm*2 Db C7'); O=chords('Fm Bbm Db C'); B=chords('Ab Eb Fm Db'); t=s.t
    for q,h in(('spic',5),('tom',5),('vojna',4),('snare',3)): s.krivka(q,[p for k in(2,4,6,8,10,12,20,22,24) for p in((t(k),1),(t(k)+5,-h),(t(k+2)-.2,1))])  # príboj: každé dva takty sa vlna stiahne a znova nabehne
    # 1–2 úder trojzubca
    naraz(s,0,1.,'Fm'); raz(s,'tam',0,.45,.9,-.2,.6); sect(s,'bra',"F3:1.5 C4:1.5 F4:3|E4:1.5 C4:1.5 G3:1.5 E3:1.5",0,.92,.17,octs=(0,-12),akc=.3); zbor(s,chords('Fm C'),0,(.95,.7),.2,60,fraza=1,morph=(1,.4)); vykrik(s,['Fm'],0,(0,),1.,.18); beat(s,'taiko','X.....X..x.xX..X..XxxXXX',0,2,.48,step=.5,ks=2); osti(s,chords('Fm C'),0,'AaaBaaAaaBac',.15,41,.85,step=.5,octs=(0,12)); fill(s,t(1)+3,3,'taiko',.45)
    # 3–6 vlna v žesťoch
    naraz(s,t(2),.8,'Fm'); sect(s,'bra',VLNA,t(2),(.84,.93),.18,octs=(0,-12),akc=.3); osti(s,A,t(2),'AaaBaaAacBab',.16,41,.84,step=.5,octs=(0,12)); priboj(s,2,4,.95); stab(s,A,t(2),(0,3),.85,.08)
    # 7–10 zbor odpovedá nad druhou vlnou
    hit(s,t(6),.65); sect(s,'bra',SPAT,t(6),(.88,.96),.18,octs=(0,-12),akc=.3); sect(s,'ah',"r:3 C5:1.5 Ab4:1.5|F5:3 Db5:3|Db5:1.5 C5:1.5 Ab4:3|G4:3 E5:3",t(6),.88,.2,morph=(.3,1),send=.5); osti(s,O,t(6),'AabAcbAabAdc',.16,41,.88,step=.5,octs=(0,12)); priboj(s,6,4); vykrik(s,O,t(6),(1.5,),.88,.13); beat(s,'timp','X.....X..x.x',t(6),4,.3,.1,step=.5,var=hz(41)); fill(s,t(9)+3,3,'tom',.45)
    # 11–14 spev lodí na hrebeni: trúbky a husle, pod nimi rohy proti melódii
    naraz(s,t(10),.75,'Ab'); sect(s,'tru',LOD,t(10),(.88,.95),.13); sect(s,'str',LOD,t(10),.9,.12,octs=(0,12)); sect(s,'hrn',"Ab3:1.5 C4:1.5 Eb4:3|G3:1.5 Bb3:1.5 Eb4:3|F3:1.5 Ab3:1.5 C4:3|Ab3:3 F4:3",t(10),.88,.17); zbor(s,B,t(10),(.65,.85),.17,60,fraza=2,morph=(.3,1)); osti(s,B,t(10),'A.ab.aB.ab.c',.13,41,.8,step=.5); priboj(s,10,4,.9); beat(s,'cym','X.......................',t(10),4,.2,.2,.5,step=.5)
    # 15–18 odliv
    raz(s,'imp',t(14),.7,.8,send=.6); raz(s,'tam',t(14),.35,.7,.2,.6); Z=chords('Db Ab Bbm C'); amb(s,'vlny',t(14)-1,28,.24); arp(s,Z,t(14),'012345654321','harfa',.32,49,.5,.25,.55); pads(s,Z,t(14),.35,'str',.09,56,siroko=True,bas=False); dron(s,25,t(14),6,.1,.4); sing(s,'hlas',"r:1.5 F4:1.5 Ab4:1.5 Db5:1.5|C5:3 Eb5:1.5 C5:1.5|Db5:1.5 C5:.5 Bb4:1 F4:3|G4:3 E4:1.5 r:1.5",t(14),.68,.3,-.05,.6); sing(s,'cel',"Db3:6|C3:3 Ab2:3|Bb2:3 Db3:3|C3:6",t(14),.45,.2,-.3,.5); beat(s,'odaiko','X...........',t(14),4,.28,0,.5,step=.5,dyn=(.6,.85))
    # 19–20 more sa dvíha
    G=chords('Gb C7'); beat(s,'taiko','X.....X.....X..X..X..X..X.xX.xX.xX.xXxxXxxXXXXXX',t(18),2,.5,step=.25,dyn=(.65,1.05),ks=2) ; beat(s,'snare','g.gg.gg.gg.go.oo.oo.oo.ox.xx.xx.xx.xXxXxXxrrrrrr',t(18),2,.4,step=.25); osti(s,G,t(18),'AabAabAacBac',.17,38,.9,step=.5,octs=(0,12),dyn=(.6,1.1)); tremolo(s,G,t(18),(.3,1.),.13,61); sect(s,'bra',"Gb3:3 Bb3:1.5 Db4:1.5|C4:1.5 E4:1.5 G4:1.5 Bb4:1.5",t(18),(.5,1.),.17,octs=(0,-12)); sect(s,'ah',"Db4:3 Gb4:3|G4:3 C5:3",t(18),(.35,.95),.18,morph=(0,1),octs=(0,12)); rise(s,t(20),11,.45); s.stop(t(20)-.8,t(20),okrem=('rise',))
    # 21–24 príval: vlna v celom orchestri, zbor nad ňou
    naraz(s,t(20),1.,'Fm'); s.put(swell(3.)[:,::-1],t(20),'rev',.6,0,.6); sect(s,'bra',VLNA,t(20),(.96,1.),.18,octs=(0,-12),akc=.3); sect(s,'str',VLNA,t(20),.95,.13,12,octs=(0,12)); sect(s,'ah',"C5:3 F5:3|F5:3 C5:3|Db5:3 F5:3|E5:3 G5:3",t(20),(.9,1.),.23,morph=(.5,1),send=.5); zbor(s,A,t(20),(.85,.95),.17,56,fraza=2,morph=(.5,1),zeny=False); pads(s,A,t(20),.8,'str',.08); priboj(s,20,4,1.08); beat(s,'odaiko','X.....x.....',t(20),8,.4,0,.35,step=.5); beat(s,'cym','X.......................',t(20),4,.24,.2,.5,step=.5); osti(s,A,t(20),'AacBacAacBad',.14,53,.85,step=.5)
    # 25–28 dve vlny proti sebe: žeste vľavo, trúbky a zbor im vracajú; koniec sa stiahne k ďalšiemu úderu
    naraz(s,t(24),.8,'Fm'); sect(s,'bra',SPAT,t(24),(.95,1.),.18,octs=(0,-12),akc=.35); sect(s,'tru',"r:3 C5:1.5 Ab4:1.5|F5:3 Db5:3|r:3 F5:1 Eb5:.5 Db5:1.5|C5:1.5 E5:1.5 G5:3",t(24),.95,.14); sect(s,'ah',"r:3 C5:1.5 Ab4:1.5|F5:3 Db5:3|r:3 F5:1 Eb5:.5 Db5:1.5|C5:1.5 E5:1.5 G5:3",t(24),.95,.19,morph=(.5,1),send=.5); osti(s,O,t(24),'AabAcbAabAdc',.17,41,.93,step=.5,octs=(0,12)); priboj(s,24,3,1.05); vykrik(s,O[:3],t(24),(1.5,),.95,.16); stab(s,O[:3],t(24),(0,3),.95,.09); beat(s,'taiko','X..X..X.xX.xXxxXxxXXXXXX',t(27),1,.5,step=.25,ks=2); fill(s,t(27)+2,3,'mix',.48); rise(s,t(28),9,.35); s.stop(t(28)-.9,t(28),okrem=('rise',))
