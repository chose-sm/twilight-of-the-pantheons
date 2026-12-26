# created by Samuel 25.12.2026
# Aréna krvi a času: hodiny tikajú pod tribúnou, vojenský bubon už čaká. Vzdialená fanfára -> spev odsúdených -> fanfára naplno nad davom -> čas zastane, ostane tikot a roh. Boj: celá aréna
from kniznica import *
META=dict(id='z_arena',nazov='Aréna krvi a času',druh='zona',akt=2,poradie=4)
BPM=104; TAKTY=32; METRUM=(4,4); DOZVUK=2.8; MIESTNOST='sien'
def zloz(s):
    s.tonina(1); t=s.t; I=chords('Am Am F E'); A=chords('Am F Dm E Am G F E'); B=chords('C G Dm Am F C Dm E'); C=chords('Am F C G Dm Am F E'); Z=chords('Am Am Bb E'); al=I+A+B+C+Z
    amb(s,'dav',0,t(28),.12); amb(s,'dav',t(28),t(4),.06); dron(s,33,0,t(4),.12,.45); dron(s,33,t(28),t(2),.1,.4)
    beat(s,'tick','x...o...x...o...',0,32,.5,.35,.35,hum=0); beat(s,'pal','..g...g...g...g.',0,32,.25,-.35,.4,hum=0)
    # 1–4 pod tribúnou
    beat(s,'vojna','X.....x.X.......|X.....x.X...o.gg',0,12,.42,-.1,.4,dyn=(.85,1)); beat(s,'snare','........o.g.o...|....o.g.o.g.o.oo',0,12,.3,.2,.48,dyn=(.85,1)); sect(s,'str',"A2:3 E3:1|A2:3 C3:1|F2:3 A2:1|E2:4",0,(.5,.58),.22,octs=(0,),bus='b'); raz(s,'tam',0,.18,.4,send=.65)
    # 5–12 fanfára z diaľky
    FA="E4:.5 E4:.25 E4:.25 A4:1.5 B4:.5 C5:1|C5:1.5 A4:.5 F4:1.5 r:.5|D4:.5 F4:.5 A4:1 D5:1.5 C5:.5|B4:3 r:1|E5:1.5 D5:.5 C5:1 A4:1|B4:1.5 C5:.5 D5:1.5 r:.5|C5:1 B4:.5 A4:.5 F4:1 A4:1|G#4:3 r:1"
    sect(s,'tru',FA,t(4),(.5,.6),.17,send=.6,hr=.8,p=-.2); sect(s,'hrn',"A3:2 E3:2|F3:2 A3:2|F3:2 D3:2|G#3:4|C4:2 A3:2|D4:2 B3:2|A3:2 F3:2|E3:4",t(4),.5,.15,send=.5,p=.25); pads(s,A,t(4),(.3,.45),'str',.09,54,siroko=True); osti(s,A[4:],t(8),'a...b...a...c.b.',.12,45,.5)
    # 13–20 spev odsúdených: zbor a violončelá, bubny ustúpia
    TB="G4:1.5 A4:.5 G4:1 E4:1|D4:1 G4:1 B4:1.5 r:.5|A4:1.5 G4:.5 F4:1 D4:1|E4:3 r:1|F4:1 A4:1 C5:2|E5:1.5 D5:.5 C5:1 G4:1|F4:1 A4:1 D5:1 C5:1|B4:3 r:1"
    sect(s,'ah',TB,t(12),(.5,.72),.17,send=.52,morph=(0,.7)); sect(s,'oh',TB,t(12),(.5,.68),.16,-12,send=.5,bus='m'); pads(s,B,t(12),(.42,.6),'str',.1,55,siroko=True); sect(s,'cel',"C3:2 E3:2|B2:2 D3:2|F3:2 D3:2|C3:2 A2:2|A2:2 F3:2|G3:2 E3:2|D3:2 F3:2|G#3:2 E3:2",t(12),.55,.12,p=.25); beat(s,'vojna','X...............|X.......o.......',t(12),8,.22,-.1,.45); arp(s,B,t(12),'0.2.4.2.','harfa',.24,50,.5,.35,.5)
    # 21–28 fanfára naplno
    FC="A4:.5 A4:.25 A4:.25 E5:1.5 D5:.5 C5:1|A4:1 C5:1 F5:1.5 r:.5|E5:1.5 D5:.5 C5:1 G4:1|B4:1 D5:2 r:1|F5:1.5 E5:.5 D5:1 A4:1|C5:1.5 B4:.5 A4:1.5 r:.5|A4:1 C5:1 F5:1 E5:.5 D5:.5|E5:2 G#4:1.5 r:.5"
    rev(s,t(20),3,.2); fill(s,t(20)-2,2,'snare',.2,v=(.3,.7)); sect(s,'tru',FC,t(20),(.72,.8),.145,send=.4,hr=.8,p=-.15); sect(s,'str',FC,t(20),(.68,.78),.11,octs=(0,12)); sect(s,'hrn',"C4:2 A3:2|A3:2 C4:2|G3:2 E3:2|B3:2 D4:2|A3:2 F3:2|E3:2 A3:2|C4:2 A3:2|B3:2 G#3:2",t(20),.72,.17,p=.25); zbor(s,C,t(20),(.55,.68),.15,57,fraza=2,morph=(.2,.8)); pads(s,C,t(20),(.55,.65),'str',.09,55,siroko=True); osti(s,C,t(20),'a...b...a.a.c.b.',.13,45,.6); timp(s,C,t(20),'X.......x...x...',.26); beat(s,'vojna','X...x.x.X...x.xx',t(20),8,.33,-.1,.35); beat(s,'snare','x..xx.o.x..xx.oo',t(20),8,.2,.2,.42); raz(s,'cym',t(20),.22,.6); raz(s,'odaiko',t(20),.4,.6)
    # 29–32 čas zastane
    raz(s,'tam',t(28),.24,.5,send=.65); nota(s,'zvon',"A3:4|r:4|Bb3:4|E3:4",t(28),.32,.6,.2,.55,dur=5); sing(s,'hrn',"r:2 E4:.5 E4:.5 A4:1|A4:3 r:1|Bb4:2 F4:2|E4:3 r:1",t(28),.55,.25,-.1,.55); pads(s,Z,t(28),(.42,.35),'str',.1,52,siroko=True); beat(s,'tick','x...x...x...x...',t(28),4,.35,-.3,.4,hum=0)
    # boj: celá aréna
    beat(s,'taiko','X...x.X.X..xx.x.|X...x.X.X.x.xxxx',0,32,.47,lay=1,ks=3,vyplet=8); beat(s,'vojna','X.xxX.xxX.xxXxxx',0,32,.36,-.3,lay=1); beat(s,'snare','....X..g....X.gx|....X..g..x.X.rx',0,32,.34,.2,lay=1); beat(s,'tom','..x...x...x...xx',0,32,.32,.4,lay=1); beat(s,'odaiko','X.......X.......',0,32,.28,lay=1); beat(s,'anv','............X...',t(4),24,.42,.45,lay=1); beat(s,'clap','X...X...X...X.X.',t(20),8,.24,-.4,lay=1,ks=3)
    for b,k in((4,'tom'),(12,'mix'),(20,'taiko'),(28,'mix')): fill(s,t(b)-2,2,k,.4,1)
    osti(s,al,0,'AaaBaaAaaBaaCbab|AaaBaaAaaCaaBaDc'.replace('|',''),.17,38,.84,1,octs=(0,12))
    sect(s,'bra',"A2:1.5 A2:.5 C3:1 E3:1|A2:3 G2:1|F3:1.5 F3:.5 C3:1 A2:1|E3:4|A2:1.5 A2:.5 C3:1 E3:1|F3:3 C3:1|D3:1.5 D3:.5 F3:1 D3:1|E3:3 B2:1|A2:1.5 A2:.5 C3:1 E3:1|G3:3 D3:1|F3:1.5 F3:.5 C3:1 A2:1|E3:4",0,.84,.13,lay=1,octs=(0,-12),akc=.35); stab(s,B,t(12),(0,1.5,3),.86,.095,1); sect(s,'bra',"C3:3 E3:1|G3:3 D3:1|D3:3 F3:1|A2:3 C3:1|F3:3 A2:1|C3:3 G3:1|D3:3 A2:1|E3:3 B2:1",t(12),.82,.12,lay=1,akc=.3)
    sect(s,'bra',"A2:1.5 A2:.5 C3:1 E3:1|F3:1.5 F3:.5 C3:1 A2:1|C3:1.5 C3:.5 E3:1 G3:1|G3:1.5 G3:.5 D3:1 B2:1|D3:1.5 D3:.5 F3:1 A3:1|A2:1.5 A2:.5 C3:1 E3:1|F3:1.5 F3:.5 C3:1 A2:1|E3:3 B2:1|A2:1.5 A2:.5 C3:1 E3:1|A2:3 E3:1|Bb2:1.5 Bb2:.5 D3:1 F3:1|E3:3 B2:1",t(20),.92,.14,lay=1,octs=(0,-12),akc=.35); stab(s,C,t(20),(0,.75,1.5,2.5),.88,.09,1,d=.2); vykrik(s,C,t(20),(2,3),.82,.13,lay=1); hit(s,t(20),.42,1,'A'); hit(s,t(12),.32,1)
