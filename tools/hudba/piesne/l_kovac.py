# created by Samuel 25.12.2026
# Kováč a oheň: šesťosminový krok kladiva, chlapi si brumkajú, husle sa pridajú, v strede len mech a vyhňa, potom spieva celá dielňa
from kniznica import *
META=dict(id='l_kovac',nazov='Pieseň vyhne',druh='lobby',akt=None,poradie=5)
BPM=150; TAKTY=72; METRUM=(6,8); DOZVUK=2.6; MIESTNOST='komora'
def zloz(s):
    t=s.t; I=chords('Am*2 G Am Am*2 G Em'); A=chords('Am Am G Am C G D Am Am Am G Am C G Em Am'); B=chords('C C G G D D Am Am C C G G Em Em Am Am'); P=chords('Am G Am Em C G Em Am')
    T1="A3:1 B3:.5 C4:1 D4:.5|E4:1 D4:.5 C4:1 A3:.5|B3:1 C4:.5 D4:1 B3:.5|A3:2.5 r:.5|E4:1 E4:.5 G4:1 E4:.5|D4:1 E4:.5 D4:1 B3:.5|"; T=T1+"F#4:1 E4:.5 D4:1 A3:.5|A3:2.5 r:.5|"+T1+"B3:1 D4:.5 E4:1 B3:.5|A3:2.5 r:.5"
    BT="E4:1.5 G4:1.5|C5:2 G4:1|B4:1.5 D5:1.5|B4:1 A4:.5 G4:1.5|A4:1.5 F#4:1.5|D4:1 E4:.5 F#4:1.5|E4:1.5 A4:1.5|A4:2.5 r:.5|C5:1.5 E5:1.5|E5:1 D5:.5 C5:1.5|D5:1.5 B4:1.5|G4:1 A4:.5 B4:1.5|B4:1.5 G4:1.5|E4:1 F#4:.5 G4:1.5|A4:1.5 C5:1 B4:.5|A4:2.5 r:.5"
    amb(s,'ohen',0,216,.05); s.mix.update(pizz=1.7)
    # 1–8 kladivo a basy; 9–24 chlapi brumkajú pieseň
    osti(s,I,0,'A...a.b...c.',.4,33,.7,0,0,kind='pizz',send=.25); osti(s,A,t(8),'A...a.b...c.',.2,33,.7,0,0,kind='pizz',send=.25)
    arp(s,I[4:],t(4),'0.23.2','kitara',.3,45,.5,.35,.5,dyn=(.8,1)); pads(s,I[4:],t(4),(.2,.35),'cel',.08,45,bas=False); sect(s,'mm',T,t(8),(.7,.85),.17,at=.07,octs=(0,),akc=.2)
    arp(s,A[8:],t(16),'0.23.2','kitara',.3,45,.5,.35,.5); sing(s,'hus',"r:3|r:3|r:3|r:1.5 E4:.5 G4:.5 A4:.5|G4:2.5 r:.5|r:3|r:3|r:1.5 E4:.5 A4:.5 B4:.5",t(16),.55,.18,.3,.4,ozd=.15); pads(s,A[8:],t(16),.35,'str',.06,57,bas=False,siroko=True)
    # 25–40 hrdý diel: roh a husle
    sing(s,'hrn',BT,t(24),.68,.25,-.2,.4); sect(s,'str',BT,t(24),(.45,.65),.1,octs=(0,),at=.05); pads(s,B,t(24),(.4,.55),'str',.075,57,siroko=True); arp(s,B,t(24),'0.23.2','kitara',.34,45,.5,.35,.6); osti(s,B,t(24),'A.....a...b.',.17,33,.7,0,-.1,send=.25); zbor(s,B[8:],t(32),(.4,.55),.1,57,fraza=4,zeny=False,morph=(0,.4))
    # 41–48 mech dýcha: čelo samo, kladivo ďaleko
    sing(s,'cel',"A3:1.5 E3:1.5|D3:1 E3:.5 G3:1.5|A3:1.5 C4:1.5|B3:2.5 r:.5|C4:1.5 G3:1.5|D3:1 G3:.5 B3:1.5|G3:1 F#3:.5 E3:1.5|A3:2.5 r:.5",t(40),.62,.3,.1,.35); pads(s,P,t(40),(.25,.4),'mm',.12,52,bas=False); dron(s,33,t(40),24,.08,.35)
    # 49–64 celá dielňa
    sect(s,'mm',T,t(48),.85,.17,at=.06,akc=.25); sect(s,'oh',T,t(48),(.65,.8),.12,at=.06,octs=(0,-12),akc=.25); sing(s,'hus',T,t(48),.74,.2,.25,.38,12,ozd=.2); osti(s,A,t(48),'A...a.B...c.',.2,33,.85,0,-.1,send=.25); arp(s,A,t(48),'0.23.2','kitara',.36,45,.5,.35,.65); pads(s,A,t(48),.55,'str',.075,57,siroko=True); sect(s,'hrn',"E3:3|E3:3|D3:3|E3:2.5 r:.5|G3:3|G3:3|F#3:3|E3:2.5 r:.5|A3:3|A3:3|G3:3|E3:2.5 r:.5|G3:3|G3:3|G3:3|E3:2.5 r:.5",t(48),.6,.1,p=-.3,bus='h')
    # 65–72 dielňa utícha
    osti(s,I,t(64),'A...a.b...c.',.2,33,.7,0,0,kind='pizz',send=.25,dyn=(1,.8)); arp(s,I,t(64),'0.23.2','kitara',.28,45,.5,.35,.5,dyn=(1,.6)); sect(s,'mm',"A3:2.5 r:.5|E4:1 D4:.5 C4:1.5|B3:1.5 D4:1.5|A3:2.5 r:.5|A3:1 B3:.5 C4:1.5|E4:1 D4:.5 C4:1 A3:.5|B3:3|B3:2.5 r:.5",t(64),(.7,.5),.18,at=.07)
    # kladivo: ťažký úder a dva odskoky, menší kováč odpovedá vpravo
    beat(s,'anv','x.....o.o...|x...........',0,24,.34,-.35,.4,dyn=(.7,1)); beat(s,'anv','x.....o.o...|x.....o...g.',t(24),16,.36,-.35,.4); beat(s,'anv','o...........|............',t(40),8,.29,-.35,.55); beat(s,'anv','X.....x.x...|X.....x...o.',t(48),16,.41,-.35,.4); beat(s,'anv','x.....o.o...|x...........',t(64),8,.31,-.35,.4,dyn=(1,.7)); beat(s,'pal','......o.....|......o...o.',t(8),32,.1,.45)
    beat(s,'bum','X...........',0,8,.36,dyn=(.7,1)); beat(s,'ram','X.....x...o.',t(8),32,.3,.1,vyplet=8,dyn=(.7,1)); beat(s,'bum','X...........|x.....x.....',t(24),16,.26); beat(s,'taiko','X.....x...o.|X.....x.x.x.',t(48),16,.32,vyplet=8); beat(s,'ram','X...o.x...o.',t(48),16,.3,.25); beat(s,'clap','......x.....',t(56),8,.14,.4,.45,ks=2); beat(s,'ram','X.....x.....',t(64),8,.26,.1,dyn=(.9,.6)); fill(s,t(48)-3,3,'taiko',.26,v=(.25,.8))
