# created by Samuel 25.12.2026
# Chrám krvavej levice: obrad v deviatich osminách 2+2+2+3, sistrum a ney, chválospev zboru, žiar stúpa až k slnečnej pyramíde. Boj: extatické bubny
from kniznica import *
META=dict(id='z_chram',nazov='Chrám krvavej levice',druh='zona',akt=0,poradie=3)
BPM=120; TAKTY=32; METRUM=(9,8); DOZVUK=2.8; MIESTNOST='chram'
def zloz(s):
    t=s.t; I=chords('A*4'); N=chords('A Bb Gm A Dm Bb Gm A'); H=chords('Dm Gm Bb A Dm C Bb A'); Z=chords('Dm C Bb A Gm Bb A A'); K=chords('A Bb A A'); al=I+N+H+Z+K
    amb(s,'ohen',0,144,.035); dron(s,33,0,54,.08,.38); dron(s,33,t(28),18,.08,.4)
    # 1–4 sistrum a krok kňažiek; 5–12 ney spieva hymnus
    arp(s,I+N,0,'0.2.3.2..','oud',.36,40,.5,-.3,.52,dyn=(.75,1)); nota(s,'kanun',"r:4.5|r:3 E5:.5 F5:.5 E5:.5|r:4.5|r:3 C#5:.5 Bb4:.5 A4:.5",0,.2,.42,.35,.45)
    HT="E5:2 C#5:1 E5:1.5|F5:2 D5:1 Bb4:1.5|D5:1 Bb4:1 G4:1 Bb4:1.5|A4:3 r:1.5|A4:1 D5:1 E5:1 F5:1.5|D5:1 F5:1 D5:1 Bb4:1.5|Bb4:1 C5:1 Bb4:1 G4:1.5|A4:3 r:1.5"
    sing(s,'ney',HT,t(4),.66,.26,.15,.5,ozd=.4); pads(s,N,t(4),(.25,.42),'str',.075,55,bas=False,siroko=True)
    # 13–20 chválospev: ženy a muži, harfa a kanun ako iskry
    ZT="D4:1 E4:1 F4:1 A4:1.5|Bb4:2 A4:1 G4:1.5|F4:2 D4:1 F4:1.5|E4:3 r:1.5|F4:1 G4:1 A4:1 D5:1.5|C5:2 G4:1 E4:1.5|F4:1 G4:1 F4:1 D4:1.5|C#4:1 D4:1 E4:1.5 r:1"
    sect(s,'ah',ZT,t(12),(.55,.72),.15,octs=(0,),at=.09,send=.5); sect(s,'oh',ZT,t(12),(.5,.65),.12,-12,send=.5,bus='m'); pads(s,H,t(12),(.4,.55),'str',.085,55,siroko=True); arp(s,H,t(12),'024364202','kanun',.2,50,.5,.35,.45); arp(s,H,t(12),'0.2.1.2..','oud',.36,38,.5,-.3,.58); sing(s,'ney',"r:4.5|r:4.5|r:4.5|r:1 E5:1 A5:2.5|r:4.5|r:4.5|r:4.5|r:2 A4:1 C#5:1.5",t(12),.58,.18,.3,.55,ozd=.3)
    # 21–28 žiar: zurna so sláčikmi, plný zbor
    RT="D5:1 F5:1 D5:1 A4:1.5|C5:1 E5:1 C5:1 G4:1.5|Bb4:1 D5:1 F5:1 D5:1.5|C#5:1 E5:1 C#5:1 A4:1.5|G5:2 F5:1 D5:1.5|F5:1 E5:.5 D5:.5 Bb4:1 D5:1.5|E5:1 F5:.5 E5:.5 C#5:1 E5:1.5|A4:3 r:1.5"
    sing(s,'aul',RT,t(20),.74,.19,.12,.42,ozd=.35); sect(s,'str',RT,t(20),(.62,.76),.092,at=.05,octs=(0,12)); zbor(s,Z,t(20),(.6,.75),.15,57,fraza=2,morph=(.3,.9)); pads(s,Z,t(20),(.5,.6),'str',.07,55,siroko=True); arp(s,Z,t(20),'024364202','kanun',.24,50,.5,.35,.6); arp(s,Z,t(20),'0.2.1.2..','oud',.33,38,.5,-.3,.7); sect(s,'cel',"D3:3 A3:1.5|C3:3 G3:1.5|Bb2:3 F3:1.5|A2:3 E3:1.5|G3:3 D3:1.5|Bb2:3 D3:1.5|A2:3 E3:1.5|A2:3 r:1.5",t(20),.6,.085,p=.25)
    # 29–32 popol zo svietnika, sistrum ostáva
    sing(s,'ney',"r:1 E5:1 C#5:1 A4:1.5|Bb4:2 D5:1 Bb4:1.5|A4:3 r:1.5|r:4.5",t(28),.56,.23,.15,.55,ozd=.4); arp(s,K,t(28),'0.2.3.2..','oud',.36,40,.5,-.3,.55,dyn=(1,.8)); pads(s,K,t(28),(.4,.22),'str',.075,55,bas=False,siroko=True)
    beat(s,'sis','x...x...x...x.....',0,32,.29,.45,.35); beat(s,'ram','X...........o.....',0,12,.39,-.1,dyn=(.7,1)); beat(s,'dum','X...x...o...X...o.',t(12),8,.3,-.1); beat(s,'tek','..g...o...x...o.x.',t(12),16,.2,.3); beat(s,'dum','X...x...x.o.X..ox.',t(20),8,.4,-.1,vyplet=4); beat(s,'bendir','X...x...X...X...x.',t(20),8,.28,-.25); beat(s,'ram','X...........o.....',t(28),4,.39,-.1); beat(s,'zil','x.................|..................',t(12),16,.09,.5,.5); raz(s,'tam',0,.16,.4,send=.6); raz(s,'tam',t(20),.22,.5,send=.6); raz(s,'odaiko',t(20),.4,.6); raz(s,'tam',t(28),.16,.4,send=.6); rev(s,t(20),4,.18); fill(s,t(20)-1.5,1.5,'tom',.2,v=(.3,.7))
    # boj: extáza 2+2+2+3
    beat(s,'dum','X.x.X.x.X.xxX.xxX.',0,32,.5,-.12,.22,1,vyplet=4); beat(s,'tek','.xgx.xgx.xgx.xgxrx',0,32,.44,.3,.22,1); beat(s,'taiko','X...X...X...X.....|X...X...X...X.x.X.',0,32,.46,0,.3,1,ks=2); beat(s,'bendir','x.x.x.x.x.x.X.x.x.',t(12),20,.3,-.3,.3,1); beat(s,'clap','............x...x.',t(20),8,.24,.4,.4,1,ks=2); beat(s,'odaiko','X.................',0,32,.3,0,.3,1); fill(s,t(12)-2,2,'tom',.38,1); fill(s,t(20)-2.5,2.5,'taiko',.4,1); fill(s,t(32)-1.5,1.5,'mix',.35,1)
    osti(s,al,0,'A.aaB.aaA.aaC.bab.',.15,38,.82,1,octs=(0,12)); sect(s,'bra',"A2:3 Bb2:1.5|A2:4.5|A2:3 C#3:1.5|A2:4.5|A2:3 C#3:1.5|Bb2:3 D3:1.5|G3:3 D3:1.5|A2:4.5|D3:3 A2:1.5|Bb2:3 D3:1.5|G3:3 Bb2:1.5|A2:4.5",0,.78,.12,lay=1,akc=.3); stab(s,H,t(12),(0,1,2,3),.78,.085,1,d=.2); sect(s,'bra',"D3:3 F3:1.5|C3:3 E3:1.5|Bb2:3 D3:1.5|A2:3 C#3:1.5|G3:3 D3:1.5|F3:3 D3:1.5|E3:3 C#3:1.5|A2:4.5|A2:4.5|Bb2:3 D3:1.5|A2:4.5|A2:3 C#3:1.5",t(20),.88,.13,lay=1,octs=(0,-12),akc=.3); vykrik(s,Z,t(20),(0,3),.8,.12,lay=1); hit(s,t(20),.4,1,'D')
