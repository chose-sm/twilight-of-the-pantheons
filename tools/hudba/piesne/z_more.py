# created by Samuel 25.12.2026
# Potopený prístav: lýra sa kolíše ako loďka, violončelá dýchajú s vlnami, aulos spieva námornícku pieseň, žena z hlbín odpovie v dur. Boj: veslárske bubny a príboj žesťov
from kniznica import *
META=dict(id='z_more',nazov='Potopený prístav',druh='zona',akt=1,poradie=2)
BPM=78; TAKTY=32; METRUM=(6,8); DOZVUK=3.2; MIESTNOST='vonku'
def zloz(s):
    t=s.t; I=chords('Em D Em Bm C D Em Em'); A=chords('Em G A Em C G Bm Em'); B=chords('G D Am Em C G Am B'); C=chords('Em A C G Am Bm'); Z=chords('Em Em'); al=I+A+B+C+Z
    amb(s,'vlny',0,t(32),.1); amb(s,'vietor',0,t(32),.025); dron(s,28,0,t(16),.075,.35); dron(s,28,t(28),t(4),.075,.35)
    # 1–8 loďka pri móle: lýra, harfa skúša prvé tóny piesne
    arp(s,I,0,'024324','lyra',.36,52,.5,-.3,.5,dyn=(.75,1)); nota(s,'harfa',"r:3|r:3|G4:1 B4:.5 E5:1.5|D5:1 B4:.5 F#4:1.5|E4:1 G4:.5 C5:1.5|A4:1 D5:.5 F#5:1.5|E5:3|r:3",0,.3,.55,.3,.45)
    sect(s,'cel',"E3:3|F#3:3|G3:3|F#3:3|E3:3|D3:3|E3:1.5 G3:1.5|E3:3",0,(.3,.5),.12,p=.15); raz(s,'tam',0,.16,.4,send=.65)
    # 9–16 aulos spieva
    sing(s,'aul',"B4:1 E5:.5 D5:1 B4:.5|D5:1 B4:.5 G4:1.5|A4:1 C#5:.5 E5:1 C#5:.5|B4:2.5 r:.5|C5:1 E5:.5 G5:1 E5:.5|D5:1 B4:.5 D5:1.5|F#5:1 D5:.5 B4:1 D5:.5|E5:2.5 r:.5",t(8),.66,.23,.15,.45,ozd=.2)
    arp(s,A,t(8),'024354','lyra',.38,50,.5,-.3,.58); pads(s,A,t(8),(.35,.5),'cel',.1,48,sw=.45,bas=False,siroko=True); nota(s,'harfa',"r:3|r:3|r:3|r:.5 G5:.5 F#5:.5 E5:1.5|r:3|r:3|r:3|r:.5 B5:.5 G5:.5 E5:1.5",t(8),.26,.5,.4,.5)
    # 17–24 hlas z hlbín, veľká vlna
    TB="D5:1.5 G5:1.5|F#5:1 E5:.5 D5:1.5|C5:1.5 E5:1.5|B4:2.5 r:.5|G4:1 C5:.5 E5:1.5|D5:1 B4:.5 G4:1 B4:.5|C5:1 B4:.5 A4:1.5|B4:1.5 D#5:1.5"
    sing(s,'hlas',TB,t(16),.7,.24,.05,.55); sect(s,'str',TB,t(16),(.5,.72),.11,octs=(0,)); pads(s,B,t(16),(.5,.68),'str',.1,52,siroko=True,sw=.4); arp(s,B,t(16),'0246420135'[:6],'harfa',.28,50,.5,.35,.6); arp(s,B,t(16),'0.2.1.','lyra',.34,50,.5,-.3,.6); sing(s,'flu',"r:3|r:3|r:3|r:.5 E5:.5 G5:.5 F#5:.5 E5:1|r:3|r:3|r:1.5 E5:.5 A5:1|F#5:2.5 r:.5",t(16),.55,.17,.35,.55)
    sect(s,'cel',"G3:3|F#3:3|E3:1.5 C3:1.5|E3:1.5 G3:1.5|C3:3|D3:3|E3:1.5 A3:1.5|F#3:1.5 B2:1.5",t(16),.6,.11,p=.2)
    # 25–30 pieseň v plnom vetre s rohmi, 31–32 odliv
    TC="E5:1 G5:.5 F#5:1 E5:.5|C#5:1 E5:.5 A5:1.5|G5:1 E5:.5 C5:1 E5:.5|D5:2.5 r:.5|C5:1 B4:.5 A4:1 C5:.5|B4:1 D5:.5 F#5:1.5|E5:2.5 r:.5"
    sing(s,'aul',TC,t(24),.74,.2,.12,.45,ozd=.2); sect(s,'str',TC,t(24),(.75,.4),.11,octs=(0,12)); sect(s,'hrn',"G3:1.5 B3:1.5|A3:1.5 C#4:1.5|C4:3|B3:1.5 G3:1.5|E3:1.5 A3:1.5|F#3:1.5 D3:1.5|E3:3",t(24),(.7,.4),.15,p=-.25); zbor(s,C,t(24),(.65,.4),.14,59,fraza=2,morph=(0,.7)); pads(s,C,t(24),(.65,.42),'str',.09,52,siroko=True); arp(s,C+Z,t(24),'024354','lyra',.38,50,.5,-.3,.6,dyn=(1.05,.75))
    beat(s,'ram','X.....o.....|X.....o...o.',t(8),8,.28,-.12,dyn=(.6,1)); beat(s,'ram','X...o.x...o.',t(16),14,.3,-.12,dyn=(1,.6)); beat(s,'taiko','X...........|X.....o.....',t(16),12,.28,dyn=(.8,1)); beat(s,'shk','..o.g...o.g.',t(16),8,.13,.45); rev(s,t(16),3,.2); rev(s,t(24),3,.24); raz(s,'cym',t(16),.16,.4); raz(s,'cym',t(24),.22,.5); raz(s,'odaiko',t(24),.4,.6); raz(s,'zil',t(30),.14,.4,-.4,.6)
    # boj: záber vesiel (ťažká prvá, ozvena na druhej), príboj žesťov po dvoch taktoch
    beat(s,'taiko','X.....X.x...|X.....X.x.xx',0,32,.5,lay=1,ks=3,vyplet=8); beat(s,'odaiko','X...........',0,32,.32,lay=1); beat(s,'drevo','....x.....x.|..x.x...x.x.',0,32,.3,.4,lay=1); beat(s,'tom','..x.x...x.xx|..x.x.x.x.xx',0,32,.36,-.3,lay=1); beat(s,'snare','......o...gg|......x.o.rx',t(8),24,.28,.2,lay=1); beat(s,'shk','x.goxgx.goxg',t(16),14,.22,.5,lay=1); fill(s,t(8)-1.5,1.5,'tom',.4,1); fill(s,t(16)-2,2,'taiko',.42,1); fill(s,t(24)-2,2,'mix',.42,1); fill(s,t(32)-1.5,1.5,'tom',.36,1)
    osti(s,al,0,'A.aaa.B.aaa.|A.aaa.C.bab.'.replace('|',''),.17,40,.82,1,octs=(0,12))
    for i in range(0,32,2): pads(s,al[i:i+2],t(i),(.35,.95) if i<16 else (.5,1.),'bra',.08,46,1,bas=False,dych=0,bus='v')
    for i in(8,16,24): rev(s,t(i),3,.3,1); raz(s,'cym',t(i),.26,.6,lay=1)
    sect(s,'bra',"E3:1.5 G3:1.5|F#3:1.5 D3:1.5|E3:3|D3:1.5 B2:1.5|C3:1.5 E3:1.5|D3:1.5 F#3:1.5|E3:3|E3:3",0,.8,.12,lay=1,octs=(0,-12),akc=.3); stab(s,B,t(16),(0,1.5),.8,.085,1,d=.25); sect(s,'hrn',"B3:1.5 G3:1.5|A3:3|A3:1.5 C4:1.5|G3:3|G3:1.5 C4:1.5|B3:3|C4:1.5 A3:1.5|F#3:3",t(16),.85,.15,lay=1); vykrik(s,C,t(24),(0,1.5),.78,.12,lay=1); hit(s,t(24),.4,1,'E')
