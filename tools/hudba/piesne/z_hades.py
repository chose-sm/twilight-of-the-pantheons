# created by Samuel 25.12.2026
# Brány Háda: es mol, pohrebný sprievod. Umieráčik a kroky -> hlboký mužský zbor nesie máry, violončelo narieka nad ním -> hlas tieňa volá hore k svetlu -> brána sa zavrie (frygický krok). Boj: vojnové bubny zospodu v dvojnásobnom tempe
from kniznica import *
META=dict(id='z_hades',nazov='Brány Háda',druh='zona',akt=1,poradie=4)
BPM=58; TAKTY=18; METRUM=(4,4); DOZVUK=3.6; MIESTNOST='jaskyna'
def zloz(s):
    s.tonina(-1); t=s.t; I=chords('Em Em C Em'); A=chords('Em C Am Em G D Am B'); B=chords('C G Am B'); Z=chords('Em F'); al=I+A+B+Z
    amb(s,'kvapky',0,t(18),.05); amb(s,'vietor',0,t(18),.05); dron(s,28,0,t(8),.08,.38); dron(s,28,t(16),t(2),.08,.38)
    # 1–4 umieráčik, kroky, brumendo
    nota(s,'zvon',"E4:4|r:4|E4:4|B3:4",0,.3,.65,.25,.6,dur=5.5); zbor(s,I,0,(.42,.5),.22,48,fraza=2,zeny=False,morph=(0,.1)); sect(s,'mm',"r:4|E3:2 G3:2|G3:2 E3:2|E3:3 r:1",0,.42,.17,send=.55)
    # 5–12 mužský zbor nesie máry
    TA="E3:2 G3:1 F#3:1|E3:2 C3:1 D3:1|E3:1.5 D3:.5 C3:1 A2:1|B2:3 r:1|D3:1 G3:1 B3:2|A3:1.5 G3:.5 F#3:1 D3:1|E3:1 A3:1 C4:1.5 B3:.5|B3:1.5 A3:.5 F#3:1 D#3:1"
    sect(s,'oh',TA,t(4),(.5,.72),.24,octs=(0,),send=.5,morph=(0,.35)); sect(s,'mm',TA,t(4),(.45,.6),.14,octs=(12,),send=.55,bus='z'); pads(s,A[1:],t(5),(.3,.5),'str',.09,52,siroko=True)
    sing(s,'cel',"G4:2 D4:2|F#4:3 D4:1|E4:2 C4:2|D#4:3 F#4:1",t(8),.68,.26,.2,.42); nota(s,'zvon',"E4:4|r:4|A3:4|r:4|G3:4|r:4|A3:4|B3:4",t(4),.16,.5,.25,.6,dur=5.5); arp(s,A[4:],t(8),'5...7...6...4...','kry',.07,52,.25,.5,.4,send=.6)
    # 13–16 tieň volá k svetlu, plný zbor
    TB="G4:1.5 E4:.5 C5:2|B4:1.5 A4:.5 G4:1 D4:1|C5:1 B4:.5 A4:.5 E5:2|D#5:1.5 E5:.5 F#5:1 B4:1"
    sing(s,'hlas',TB,t(12),.75,.24,.1,.6); sect(s,'str',TB,t(12),(.55,.8),.12,octs=(0,-12)); zbor(s,B,t(12),(.6,.82),.19,55,fraza=2,morph=(.1,.8)); pads(s,B,t(12),(.55,.72),'str',.1,52,siroko=True); sect(s,'cel',"C3:2 E3:2|D3:2 G3:2|A3:2 C4:2|B3:2 F#3:2",t(12),.65,.12,p=.25); nota(s,'zvon',"C4:4|G3:4|A3:4|B3:4",t(12),.2,.65,.25,.6,dur=5.5)
    # 17–18 brána sa zavrie
    sing(s,'cel',"B3:1.5 A3:.5 G3:1 E3:1|F3:3 r:1",t(16),.55,.25,.2,.5); zbor(s,Z,t(16),(.48,.42),.21,48,fraza=2,zeny=False,morph=(0,.1)); nota(s,'zvon',"E4:4|r:4",t(16),.2,.55,.25,.6,dur=5.5); raz(s,'retaz',t(17)+2,.14,.5,-.5,.6); raz(s,'retaz',t(3)+2,.1,.4,.5,.6)
    beat(s,'odaiko','X.......o...x...',0,12,.3,0,.45,dyn=(.6,1)); beat(s,'odaiko','X.......X...x.o.',t(12),4,.38,0,.45); beat(s,'odaiko','X.......o.......',t(16),2,.28,0,.45); beat(s,'vojna','........o...o.gg',t(4),8,.2,-.3,.5,dyn=(.7,1)); timp(s,B,t(12),'X.......x...x.xx',.24,dyn=(.7,1)); raz(s,'tam',0,.3,.5,send=.65); raz(s,'tam',t(12),.26,.5,send=.65); raz(s,'tam',t(16),.24,.4,send=.65); rev(s,t(12),4,.18)
    # boj: vojnové bubny zospodu, znak = 1/32
    beat(s,'taiko','X..x..x.X..x..x.X..x..x.X.x.xxxx',0,18,.5,lay=1,ks=3,step=.125,vyplet=4); beat(s,'odaiko','X.......X.......X.......X...X...',0,18,.32,lay=1,step=.125); beat(s,'tom','....x..x....x.xx....x..x..x.xxxx',0,18,.38,-.3,lay=1,step=.125); beat(s,'vojna','x.xxx.xxx.xxx.xxx.xxx.xxx.xxxxxx',t(4),14,.34,.35,lay=1,step=.125,dyn=(.8,1.1)); beat(s,'snare','........x...g.g.........x..gx.rx',t(4),14,.27,.2,lay=1,step=.125); beat(s,'retaz','........x...............x.......',0,18,.22,.5,lay=1,step=.125)
    for b,k in((4,'taiko'),(8,'tom'),(12,'mix'),(16,'taiko')): fill(s,t(b)-1.5,1.5,k,.4,1)
    osti(s,al,0,'AaaaBaaaAaaaCabaAaaaBaaaAabaCbab',.17,38,.82,1,step=.125,octs=(0,12))
    sect(s,'bra',"E3:1.5 E3:.5 G3:1 E3:1|E3:3 B2:1|C3:1.5 C3:.5 E3:1 G3:1|E3:3 r:1|E3:1.5 E3:.5 B2:1 E3:1|C3:3 G2:1|A2:1.5 A2:.5 C3:1 E3:1|E3:2 B2:2|G2:1.5 G2:.5 B2:1 D3:1|D3:3 A2:1|A2:1.5 A2:.5 C3:1 E3:1|B2:2 D#3:2|C3:1.5 C3:.5 E3:1 G3:1|G2:3 D3:1|A2:1.5 A2:.5 C3:1 E3:1|B2:2 F#3:2|E3:1.5 E3:.5 G3:1 E3:1|F3:3 C3:1",0,(.8,.92),.14,lay=1,octs=(0,-12),akc=.35)
    rohy(s,"r:2 E3:2|r:4|r:2 G3:2|r:4",0,.85,.16,-.2,lay=1); stab(s,A,t(4),(0,1.5,3),.8,.085,1,d=.28); stab(s,B,t(12),(0,.75,1.5,2,2.75,3.5),.88,.09,1,d=.2); vykrik(s,A[4:]+B,t(8),(0,2),.8,.13,lay=1); hit(s,t(12),.32,1,'C'); hit(s,0,.25,1)
