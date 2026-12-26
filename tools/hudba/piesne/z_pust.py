# created by Samuel 25.12.2026
# Červená púšť Duat: piesočná búrka a rohy za dunami, ľudové husle so smädnou piesňou v krivom kroku 3+3+2+2, uprostred fatamorgána v dur, potom hradba piesku a zase prázdno. Boj: krivé bubny a nízke žeste
from kniznica import *
META=dict(id='z_pust',nazov='Červená púšť',druh='zona',akt=0,poradie=4)
BPM=90; TAKTY=22; METRUM=(5,4); DOZVUK=2.8; MIESTNOST='vonku'
def zloz(s):
    t=s.t; I=chords('G G Ab G'); P=chords('G Cm Ab G Fm G'); U=chords('Eb Fm Cm Ab Fm G'); V=chords('Cm Ab Fm G'); Z=chords('Ab G'); al=I+P+U+V+Z
    amb(s,'piesok',0,t(22),.085); amb(s,'vietor',0,t(22),.05); dron(s,31,0,t(10),.085,.4); dron(s,31,t(19),t(3),.085,.4)
    # 1–4 búrka, rohy volajú spoza dún
    rohy(s,"r:5|G3:1.5 Ab3:1.5 G3:2|r:5|D3:3 G3:2",0,.68,.3,.35,send=.65); arp(s,I,0,'0.....2...','oud',.5,43,.5,-.3,.6,dyn=(.85,1)); pads(s,I,0,(.25,.35),'str',.075,55,bas=False,siroko=True); raz(s,'tam',0,.2,.4,send=.65)
    # 5–10 smädná pieseň huslí, oud drží krivý krok
    TP="G4:1.5 B4:1 C5:.5 D5:2|Eb5:1.5 D5:.5 C5:1 D5:.5 C5:1.5|C5:1.5 B4:.5 Ab4:1 B4:.5 C5:1.5|B4:3 r:2|Ab4:1.5 C5:1 F5:.5 Eb5:1 C5:1|D5:1.5 C5:.5 B4:.5 Ab4:.5 G4:1.5 r:.5"
    sing(s,'hus',TP,t(4),.7,.27,.12,.4,ozd=.35); arp(s,P,t(4),'0..2..1.3.','oud',.42,43,.5,-.3,.6); pads(s,P[1:],t(5),(.25,.42),'str',.075,55,bas=False,siroko=True); rohy(s,"r:3 D3:2",t(7),.5,.15,.4,send=.7)
    # 11–16 fatamorgána: teplá Es dur, duduk a harfa, bubny zmiznú
    sing(s,'dud',"G4:2 Bb4:1 Eb5:2|D5:.5 C5:1.5 Ab4:1 C5:1.5 r:.5|G4:1.5 Ab4:.5 G4:1 Eb4:2|C5:1.5 Bb4:.5 Ab4:1 Eb5:1.5 r:.5|C5:1.5 Ab4:.5 F4:1 Ab4:2|G4:1 Ab4:.5 B4:3 r:.5",t(10),.68,.27,-.1,.48,ozd=.25)
    arp(s,U,t(10),'024635.43.','harfa',.26,51,.5,.35,.5); pads(s,U,t(10),(.4,.52),'str',.1,55,siroko=True); sect(s,'cel',"Eb3:3 Bb2:2|F3:3 C3:2|C3:3 G3:2|Ab3:3 Eb3:2|F3:3 C3:2|G3:3 D3:2",t(10),.5,.1,p=.25); zbor(s,U[2:],t(12),(.3,.5),.11,60,fraza=2,muzi=False,morph=(0,.4)); gliss(s,'Eb',t(10)-1.5,1.5,.1,51)
    # 17–20 hradba piesku: zurna a sláčiky, zbor
    TV="G4:1.5 C5:1 D5:.5 Eb5:2|Eb5:1.5 C5:.5 Ab4:1 C5:.5 Eb5:1.5|F5:1.5 Eb5:.5 C5:1 Ab4:2|B4:1.5 C5:.5 D5:2.5 r:.5"
    rise(s,t(16),5,.22); sing(s,'aul',TV,t(16),.76,.19,.12,.42,ozd=.3); sect(s,'str',TV,t(16),(.72,.85),.13,octs=(0,12)); pads(s,V,t(16),(.62,.7),'str',.1,55,siroko=True); zbor(s,V,t(16),(.65,.75),.16,58,fraza=2,morph=(.2,.9)); arp(s,V,t(16),'0..2..1.3.','oud',.45,43,.5,-.3,.72); rohy(s,"C3:3 G3:2|Ab3:3 Eb3:2|C3:3 F3:2|G3:3 D3:2",t(16),.7,.17,.3,send=.55)
    # 21–22 vietor zahladí stopy
    sing(s,'hus',"r:1.5 C5:1 B4:.5 Ab4:2|G4:3 r:2",t(20),.55,.24,.12,.5,ozd=.4); arp(s,Z,t(20),'0.....2...','oud',.36,43,.5,-.3,.5); raz(s,'tam',t(20),.18,.4,send=.65)
    beat(s,'bendir','X.....x.....o...x...|X.....x..o..o...x.o.',t(2),8,.32,-.12,dyn=(.6,1.05)); beat(s,'taiko','X...........o.......',t(4),6,.26); beat(s,'sis','............x.......',t(4),6,.16,.5); beat(s,'bendir','X..o..x..o..X...x.xo',t(16),4,.38,-.15,ks=2); beat(s,'dum','X.....X.....x...x.o.',t(16),4,.42); beat(s,'tek','...x.o...x.o..x...xg',t(16),4,.26,.35); beat(s,'bendir','X.....x.....o.......',t(20),2,.24,-.12,dyn=(.9,.5)); raz(s,'odaiko',t(16),.25,.5); raz(s,'zil',t(10),.16,.4,.4,.6)
    # boj: všetko beží krížom 3+3+2+2
    beat(s,'taiko','X..x..X..x..X.x.X.xx|X..x..X..x..X...X.x.',0,22,.46,lay=1,ks=2,vyplet=4); beat(s,'dum','X.xx.xX.xx.xX.x.X.x.',0,22,.44,-.15,lay=1); beat(s,'tek','..xg.x..xg.x.xgx.xrx',0,22,.42,.3,lay=1); beat(s,'odaiko','X...................',0,22,.3,lay=1); beat(s,'vojna','x..x..x..x..x.x.xxxx',t(10),10,.32,-.35,lay=1,dyn=(.7,1.1)); beat(s,'clap','............X...X...',t(16),4,.26,.4,lay=1,ks=2); fill(s,t(4)-2,2,'taiko',.36,1); fill(s,t(10)-2,2,'tom',.4,1); fill(s,t(16)-3,3,'mix',.34,1); fill(s,t(22)-2,2,'tom',.36,1)
    osti(s,al,0,'A.aaabA.aaacA.baC.ba',.17,38,.82,1,octs=(0,12))
    sect(s,'bra',"G2:1.5 Ab2:1.5 G2:1 B2:1|G2:4 r:1|Ab2:1.5 C3:1.5 Ab2:2|G2:4 r:1|G2:3 B2:2|C3:3 G2:2|Ab2:3 C3:2|B2:3 D3:2|F3:3 C3:2|B2:3 G2:2",0,.8,.13,lay=1,octs=(0,12),akc=.3); stab(s,U,t(10),(0,1.5,3,4),.8,.09,1,d=.22); sect(s,'hrn',"Bb3:3 G3:2|C4:3 Ab3:2|Eb4:3 C4:2|C4:3 Eb4:2|Ab3:3 C4:2|D4:3 B3:2",t(10),.8,.13,lay=1)
    sect(s,'bra',"C3:3 Eb3:2|Ab2:3 C3:2|F3:3 Ab2:2|G2:3 B2:2|Ab2:1.5 C3:1.5 Ab2:2|G2:3 B2:2",t(16),.9,.14,lay=1,octs=(0,12),akc=.3); vykrik(s,V,t(16),(3,4),.8,.13,lay=1); hit(s,t(16),.22,1,'C')
