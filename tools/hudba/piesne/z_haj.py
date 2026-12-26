# created by Samuel 25.12.2026
# Dianin háj: mesiac nad As dur s lýdskou kvartou, dvanásť osmín. Harfa tečie, flauta spieva sama, ženy odpovedajú z tieňa stromov v mol. Boj: poľovnícke rohy a cval
from kniznica import *
META=dict(id='z_haj',nazov='Dianin háj',druh='zona',akt=2,poradie=3)
BPM=96; TAKTY=20; METRUM=(12,8); DOZVUK=3.6; MIESTNOST='vonku'
def zloz(s):
    s.tonina(1); t=s.t; I=chords('G G A G'); A=chords('G A Bm Em G A C D'); B=chords('Em Bm C G Am D'); Z=chords('G A'); al=I+A+B+Z
    amb(s,'cvrcky',0,t(20),.02); amb(s,'vietor',0,t(20),.04); dron(s,31,0,t(5),.075,.35); dron(s,31,t(18),t(2),.07,.32)
    # 1–4 harfa a mesačné svetlo
    arp(s,I,0,'013542.13245','harfa',.36,43,.5,-.25,.5,dyn=(.8,1),dur=3.4); nota(s,'kry',"r:3 D6:3|r:3 B5:1.5 F#5:1.5|r:3 C#6:3|r:3 D6:1.5 B5:1.5",0,.1,.45,.45,.6); pads(s,I[1:],t(1),(.18,.3),'str',.08,57,bas=False,siroko=True); raz(s,'zil',0,.1,.4,.5,.65)
    # 5–12 flauta sama
    TA="D5:1.5 G5:1.5 F#5:1 E5:.5 D5:1.5|C#5:3 E5:1.5 A4:1 r:.5|D5:1.5 F#5:1.5 E5:1 D5:.5 B4:1.5|G4:3 B4:1.5 r:1.5|D5:1.5 G5:1.5 B5:2 A5:1|A5:1.5 E5:1.5 C#5:2.5 r:.5|E5:1.5 G5:1.5 F#5:1 E5:.5 C5:1.5|D5:4.5 r:1.5"
    sing(s,'flu',TA,t(4),.66,.27,.12,.48,ozd=.15); arp(s,A,t(4),'013542.13245','harfa',.36,43,.5,-.25,.55,dur=3.4); pads(s,A[2:],t(6),(.28,.46),'str',.09,55,siroko=True); sect(s,'mm',"r:6|r:6|r:6|r:6|B4:3 G4:3|C#5:3 A4:3|G4:3 E4:3|F#4:3 A4:3",t(4),.42,.14,send=.6); sect(s,'cel',"G3:3 D3:3|A3:3 E3:3|E3:3 G3:3|F#3:3 D3:3",t(8),(.4,.52),.12,p=.25)
    # 13–18 ženy spievajú v mol, flauta len dopovie
    TB="B4:3 G4:1.5 B4:1.5|D5:3 F#4:2.5 r:.5|E4:1.5 G4:1.5 C5:3|B4:3 D5:2.5 r:.5|C5:1.5 E5:1.5 C5:1.5 A4:1.5|A4:3 F#4:2 r:1"
    sect(s,'ah',TB,t(12),(.5,.72),.2,send=.55,morph=(.1,.8)); sect(s,'oh',"G4:3 E4:3|F#4:3 D4:2.5 r:.5|C4:3 G4:3|G4:3 B4:2.5 r:.5|A4:3 E4:3|F#4:3 D4:2 r:1",t(12),(.45,.62),.13,send=.55,bus='z'); sing(s,'flu',"r:6|r:3 B5:1 A5:.5 F#5:1.5|r:6|r:3 G5:1 F#5:.5 D5:1.5|r:6|r:3 F#5:1.5 A5:1.5",t(12),.6,.2,.3,.52)
    arp(s,B,t(12),'024675.46357','harfa',.32,43,.5,-.25,.62,dur=3.4); pads(s,B,t(12),(.45,.62),'str',.1,52,siroko=True); sect(s,'cel',"E3:3 B2:3|D3:3 B2:3|C3:3 E3:3|G3:3 D3:3|C3:3 A2:3|D3:3 F#3:3",t(12),(.55,.68),.13,p=.25); tremolo(s,B[4:],t(16),(.15,.5),.06,66)
    # 19–20 mesiac za oblakom
    sing(s,'flu',"r:1.5 G5:1 F#5:.5 D5:3|E5:3 r:3",t(18),.54,.23,.12,.52); arp(s,Z,t(18),'013542.13245','harfa',.34,43,.5,-.25,.5,dur=3.4); pads(s,Z,t(18),(.36,.2),'str',.08,57,bas=False,siroko=True); nota(s,'kry',"r:3 D6:3|r:3 C#6:3",t(18),.1,.4,.45,.6)
    beat(s,'ram','X...........o.....o.....',t(8),4,.18,-.1,.45); beat(s,'ram','X.....o.....X.....o...o.',t(12),6,.24,-.1,.42,dyn=(.8,1.1)); raz(s,'cym',t(12),.12,.3); rev(s,t(12),3,.13); gliss(s,'D',t(12)-1.5,1.5,.1,50); raz(s,'odaiko',t(12),.26,.4)
    # boj: cval (dlhá, krátka) a poľovnícke rohy v dvojhlase
    beat(s,'taiko','X...x.X...x.X...x.X.x.x.',0,20,.46,lay=1,ks=2,vyplet=4); beat(s,'tom','x..xx.x..xx.x..xx.x..xxx',0,20,.34,.3,lay=1); beat(s,'ram','X.x.x.X.x.x.X.x.x.X.x.x.',0,20,.34,-.3,lay=1); beat(s,'drevo','x..gx.x..gx.x..gx.x..gx.',0,20,.24,.5,lay=1); beat(s,'odaiko','X...........X...........',0,20,.28,lay=1); beat(s,'snare','......x.....g.g...x...rx',t(4),16,.26,.15,lay=1)
    for b,k in((4,'tom'),(8,'taiko'),(12,'mix'),(18,'tom')): fill(s,t(b)-1.5,1.5,k,.38,1)
    osti(s,al,0,'A..aa.A..aa.B..ba.C..ba.',.18,40,.84,1,octs=(0,12))
    sect(s,'bra',"G2:3 D3:3|G2:3 B2:3|A2:3 E3:3|G2:3 D3:3|G2:3 B2:3|A2:3 C#3:3|B2:3 D3:3|E3:3 B2:3|G2:3 D3:3|A2:3 E3:3|C3:3 G3:3|D3:3 A2:3|E3:3 B2:3|B2:3 D3:3|C3:3 G2:3|G2:3 D3:3|A2:3 E3:3|D3:3 A2:3|G2:3 D3:3|A2:3 E3:3",0,(.75,.9),.13,lay=1,akc=.3)
    H1="r:6|D4:1 D4:.5 G4:1.5 B4:1 G4:.5 D4:1.5|r:6|G4:1 G4:.5 B4:1.5 D4:3"; H2="r:6|B3:1 B3:.5 D4:1.5 G4:1 D4:.5 B3:1.5|r:6|D4:1 D4:.5 G4:1.5 B3:3"
    sect(s,'hrn',H1,0,.88,.17,lay=1,hr=.8,akc=.3); sect(s,'hrn',H2,0,.85,.145,lay=1,hr=.8,akc=.3,bus='2')
    sect(s,'hrn',"r:6|A3:1 A3:.5 C#4:1.5 E4:3|r:6|r:3 E4:1 E4:.5 G4:1.5|r:6|A3:1 A3:.5 C#4:1.5 E4:3|r:6|D4:1 D4:.5 F#4:1.5 A4:3",t(4),.9,.16,lay=1,hr=.8,akc=.3); stab(s,A,t(4),(0,3),.78,.085,1,d=.25)
    sect(s,'hrn',"G4:1 G4:.5 E4:1.5 B3:3|F#4:1 F#4:.5 D4:1.5 B3:3|G4:1 G4:.5 E4:1.5 C4:3|D4:1 D4:.5 G4:1.5 B4:3|A4:1 A4:.5 E4:1.5 C4:3|A4:1 A4:.5 F#4:1.5 D4:3|r:6|A3:1 A3:.5 C#4:1.5 E4:3",t(12),.95,.165,lay=1,hr=.8,akc=.3); stab(s,B,t(12),(0,1,1.5,3,4,4.5),.86,.09,1,d=.2); vykrik(s,B,t(12),(3,),.72,.11,lay=1); hit(s,t(12),.4,1,'E')
