# created by Samuel 25.12.2026
# Pompeje v popole: pomalá sarabanda nad klesajúcim nárekovým basom C-B-As-G. Uhlíky a dunenie -> osamelé violončelo -> duduk spomína na živé mesto v Es dur -> obaja spolu nad chvejúcimi sa sláčikmi -> neapolský vzdych. Boj: nákovy a hlboké žeste
from kniznica import *
META=dict(id='z_popol',nazov='Mesto v popole',druh='zona',akt=2,poradie=2)
BPM=78; TAKTY=32; METRUM=(3,4); DOZVUK=3.4; MIESTNOST='chram'
def zloz(s):
    t=s.t; I=chords('Cm Gm Ab G'); A=chords('Cm Gm Ab G Cm Fm Ab G'); B=chords('Eb Bb Cm Gm Ab Eb Fm G'); C=chords('Cm Gm Ab Eb Fm Cm Ab G'); Z=chords('Cm Fm Db G'); al=I+A+B+C+Z
    amb(s,'ohen',0,t(32),.1); amb(s,'vietor',0,t(32),.035)
    for b,d in((0,6),(9,6),(19,3),(28,5)): roll(s,'C',t(b),d,.13,v=(.35,.15),k='odaiko')  # hora dunie v diaľke
    # 1–4 nárekový bas a uhlíky (sklo)
    sect(s,'str',"C3:3|Bb2:3|Ab2:3|G2:3",0,(.3,.42),.17,octs=(0,-12)); arp(s,I,0,'....7...5...','kry',.1,55,.25,.4,.4,send=.6); arp(s,I,0,'..2.1.','harfa',.24,48,.5,-.35,.4); raz(s,'tam',0,.2,.4,send=.65)
    # 5–12 osamelé violončelo, dôraz na druhej dobe
    sing(s,'cel',"G3:1 C4:1.5 D4:.5|D4:1 Bb3:2|C4:1 Eb4:1.5 C4:.5|B3:2.5 r:.5|G3:1 Eb4:1.5 D4:.5|C4:1 F4:1.5 Eb4:.5|Eb4:1 C4:1 Ab3:1|G3:1 B3:1.5 r:.5",t(4),.7,.3,.05,.38)
    sect(s,'str',"C3:3|Bb2:3|Ab2:3|G2:3|C3:3|F2:3|Ab2:3|G2:3",t(4),(.38,.5),.16,octs=(0,-12)); arp(s,A,t(4),'0.324.','harfa',.3,48,.5,-.35,.48); pads(s,A[4:],t(8),(.25,.4),'str',.08,55,bas=False,siroko=True); nota(s,'kry',"r:2 G5:1|r:3|r:2 C6:1|r:1 D6:1 G5:1|r:2 G5:1|r:3|r:2 Eb6:1|r:1 D6:1 B5:1",t(4),.09,.4,.45,.6)
    # 13–20 duduk: spomienka na živé mesto
    sing(s,'dud',"Bb4:1 G4:1.5 Ab4:.5|Bb4:1 D5:2|Eb5:1 D5:.5 C5:1.5|Bb4:2.5 r:.5|C5:1 Eb5:1.5 C5:.5|Bb4:1 G4:2|Ab4:1 C5:1 F4:1|G4:2.5 r:.5",t(12),.68,.28,-.12,.45,ozd=.25)
    pads(s,B,t(12),(.42,.55),'str',.1,55,siroko=True); arp(s,B,t(12),'024354','harfa',.32,50,.5,.35,.55); sect(s,'cel',"G3:1 Eb3:2|F3:1 Bb3:2|G3:1 C3:2|D3:1 G3:2|Ab3:1 Eb3:2|G3:1 Eb3:2|F3:1 C3:2|G3:1 D3:2",t(12),.5,.11,p=.25); zbor(s,B[4:],t(16),(.3,.42),.12,60,fraza=2,muzi=False,morph=(0,.4))
    # 21–28 dvojspev, zem sa chveje
    sing(s,'cel',"G3:1 C4:1.5 D4:.5|D4:1 Bb3:2|C4:1 Eb4:1.5 C4:.5|Bb3:1 G3:2|Ab3:1 C4:1.5 F4:.5|Eb4:1 C4:2|C4:1 Eb4:1 C4:1|B3:1 D4:1.5 r:.5",t(20),.8,.3,.15,.38)
    DU="r:2 G4:1|Bb4:2 G4:1|Ab4:1 C5:1.5 Eb5:.5|Eb5:1 Bb4:1.5 r:.5|C5:2 Ab4:1|G4:1 Eb5:1.5 D5:.5|C5:1.5 Ab4:.5 Eb4:1|D4:1 G4:1.5 r:.5"
    sing(s,'dud',DU,t(20),.76,.24,-.2,.45,ozd=.2); sect(s,'str',DU,t(20),(.5,.72),.1,12); tremolo(s,C,t(20),(.2,.62),.075,60); sect(s,'str',"C3:3|Bb2:3|Ab2:3|G2:3|F2:3|C3:3|Ab2:3|G2:3",t(20),(.6,.75),.17,octs=(0,-12),bus='b'); zbor(s,C,t(20),(.42,.65),.15,55,fraza=2,morph=(0,.6)); arp(s,C,t(20),'024354','harfa',.32,50,.5,.35,.62)
    # 29–32 neapolský vzdych, popol padá
    sing(s,'cel',"G3:2.5 r:.5|Ab3:1.5 F3:1.5|F3:1 Ab3:1 Db4:1|B3:1.5 G3:1 r:.5",t(28),.58,.28,.05,.42); sect(s,'str',"C3:3|F2:3|Db3:3|G2:3",t(28),(.45,.3),.16,octs=(0,-12)); pads(s,Z,t(28),(.35,.22),'str',.08,55,bas=False,siroko=True); arp(s,Z,t(28),'....7...5...','kry',.1,55,.25,.4,.4,send=.6)
    beat(s,'ram','....X.....o.',t(8),12,.22,-.1,.45,dyn=(.6,1)); beat(s,'ram','X...X.....o.',t(20),8,.3,-.1,.4,dyn=(.8,1.1)); beat(s,'taiko','X...x.......',t(20),8,.32,dyn=(.7,1)); raz(s,'odaiko',t(20),.35,.5); raz(s,'tam',t(12),.15,.4,send=.65); raz(s,'tam',t(20),.22,.5,send=.65); raz(s,'tam',t(28),.18,.4,send=.65); rev(s,t(20),3,.16)
    # boj: nákovy na druhej dobe, hlboké žeste idú po nárekovom base
    beat(s,'anv','....X.....x.|....X...x.xx',0,32,.55,.3,.35,1); beat(s,'anv','X...........|X.....x.....',t(12),20,.36,-.35,.4,1); beat(s,'taiko','X..xX.x.x.xx|X..xX.x.X.xx',0,32,.48,lay=1,ks=2,vyplet=8); beat(s,'odaiko','X...X.......',0,32,.32,lay=1); beat(s,'vojna','x.xxX.xxx.xx',t(4),24,.32,-.3,lay=1,dyn=(.8,1.1)); beat(s,'snare','....x...g.g.|....x..gx.rx',t(12),20,.26,.2,lay=1); beat(s,'tom','x.x.x.xxx.xx',0,32,.27,.35,lay=1)
    for b,k in((4,'taiko'),(12,'tom'),(20,'mix'),(28,'taiko')): fill(s,t(b)-1.5,1.5,k,.4,1)
    osti(s,al,0,'AaaaBaaaAaba|AaaaBaaaCbab'.replace('|',''),.17,36,.82,1,octs=(0,12))
    BA="C3:1.5 Eb3:.5 C3:1|Bb2:1.5 D3:.5 G3:1|Ab2:1.5 C3:.5 Eb3:1|G2:2 B2:1|"
    sect(s,'bra',BA[:-1],0,.82,.14,lay=1,octs=(0,-12),akc=.35); sect(s,'bra',BA+"C3:1.5 Eb3:.5 G3:1|F3:1.5 C3:.5 Ab2:1|Ab2:1.5 C3:.5 Eb3:1|G2:2 B2:1",t(4),.84,.14,lay=1,octs=(0,-12),akc=.35); stab(s,B,t(12),(0,1,2.5),.84,.1,1,d=.28); rohy(s,"r:3|r:1 Bb3:2|r:3|r:1 G3:2|r:3|r:1 G3:2|r:3|r:1 D3:2",t(12),.8,.17,-.2,lay=1)
    sect(s,'bra',"C3:1.5 Eb3:.5 C3:1|Bb2:1.5 D3:.5 G3:1|Ab2:1.5 C3:.5 Eb3:1|G2:1.5 Bb2:.5 Eb3:1|F3:1.5 C3:.5 Ab2:1|C3:1.5 Eb3:.5 G3:1|Ab2:1.5 C3:.5 Eb3:1|G2:2 B2:1|C3:1.5 Eb3:.5 C3:1|F3:1.5 C3:.5 Ab2:1|Db3:1.5 F3:.5 Ab3:1|G2:2 B2:1",t(20),.92,.15,lay=1,octs=(0,-12),akc=.35); stab(s,C,t(20),(1,),.85,.09,1); vykrik(s,C,t(20),(1,),.8,.13,lay=1); hit(s,t(20),.42,1,'C')
