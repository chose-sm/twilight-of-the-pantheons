# created by Samuel 25.12.2026
# Slnečná agora: tanec 3+2+2, lýra a kitara, aulos preberá pieseň, uprostred poludňajší tieň s flautou, potom celé námestie
from kniznica import *
META=dict(id='l_agora',nazov='Tanec na agore',druh='lobby',akt=1,poradie=3)
BPM=112; TAKTY=48; METRUM=(7,8); DOZVUK=2.6; MIESTNOST='vonku'
def zloz(s):
    t=s.t; I=chords('G*2 C D'); A=chords('G C G D Em C D G'); B=chords('Em D C G Am C D D'); C=chords('C G C D Am Em C D'); K=chords('C G C D')
    T="G4:.5 A4:.5 B4:.5 D5:1 B4:1|C5:1.5 E5:1 C5:1|B4:.5 C5:.5 B4:.5 G4:1 B4:1|A4:2.5 r:1|B4:.5 C5:.5 D5:.5 E5:1 G5:1|E5:1.5 C5:1 E5:1|D5:.5 C5:.5 A4:.5 F#4:1 A4:1|G4:2.5 r:1"
    s.mix.update(lyra=1.35); amb(s,'dav',0,168,.012)
    # 1–4 lýra roztočí krok; 5–12 pieseň na lýre; 13–20 aulos
    arp(s,I+A,0,'0.23.4.','lyra',.36,43,.5,-.3,.55,dyn=(.75,1)); nota(s,'lyra',T,t(4),.42,.7,.15,.3); arp(s,A[4:],t(8),'4.35.3.','kitara',.2,50,.5,.4,.45)
    sing(s,'aul',T,t(12),.62,.2,.1,.42,ozd=.25); arp(s,A,t(12),'0.23.4.','kitara',.34,43,.5,-.3,.6); arp(s,A,t(12),'4.67.6.','lyra',.24,43,.5,.35,.5); pads(s,A,t(12),(.35,.5),'str',.07,55,siroko=True)
    sing(s,'flu',"r:3.5|r:3.5|r:3.5|r:1.5 D5:.5 F#5:.5 A5:1|G5:2.5 r:1|r:3.5|r:3.5|r:1.5 D5:.5 B4:.5 D5:1",t(12),.55,.17,.35,.5)
    # 21–28 molový vtip: husle s flautou v terciách
    BT="E5:1.5 G5:1 F#5:.5 E5:.5|F#5:1.5 D5:1 A4:1|E5:1.5 D5:.5 C5:.5 E5:1|D5:2.5 r:1|C5:1.5 E5:1 A5:1|G5:1.5 E5:1 C5:1|D5:.5 E5:.5 F#5:.5 A5:1 F#5:1|D5:2.5 r:1"
    sing(s,'hus',BT,t(20),.66,.21,-.15,.4,ozd=.15); sing(s,'flu',"r:3.5|r:3.5|r:3.5|r:1.5 B5:1 G5:1|E5:3 r:.5|r:3.5|r:3.5|F#5:.5 A5:.5 F#5:.5 A5:1.5 r:.5",t(20),.55,.16,.35,.5); arp(s,B,t(20),'0.23.2.','lyra',.34,43,.5,.3,.6); osti(s,B,t(20),'A.....b...c...',.11,43,.5,0,-.2,kind='pizz'); pads(s,B,t(20),(.45,.55),'str',.07,55,siroko=True)
    # 29–36 tieň: bubny stíchnu, flauta nad harfovou lýrou, ženy brumkajú
    sing(s,'flu',"G5:2.5 E5:1|D5:3 r:.5|E5:1.5 C5:2|A4:2.5 r:1|C5:1.5 E5:2|G5:1.5 E5:2|E5:1.5 D5:1 C5:1|D5:2.5 r:1",t(28),.55,.23,.15,.5); arp(s,C,t(28),'0.42.3.','lyra',.3,48,.5,-.3,.42); pads(s,C,t(28),(.3,.45),'cel',.08,50,siroko=True); zbor(s,C,t(28),(.25,.5),.09,60,fraza=4,muzi=False,morph=(0,.6))
    # 37–44 celé námestie, 45–48 dotancovanie späť k lýre
    sing(s,'aul',T,t(36),.7,.17,.12,.42,ozd=.25); sect(s,'str',T,t(36),(.6,.72),.1,at=.05,octs=(0,12)); nota(s,'lyra',T,t(36),.3,.75,-.2,.3); arp(s,A,t(36),'0.23.4.','kitara',.36,43,.5,-.35,.65); pads(s,A,t(36),.55,'str',.07,55,siroko=True); sect(s,'cel',"G3:1.5 D3:2|E3:1.5 G3:2|G3:1.5 B3:2|A3:1.5 F#3:2|G3:1.5 B3:2|G3:1.5 E3:2|F#3:1.5 D3:2|G3:2.5 r:1",t(36),.6,.1,p=.25)
    arp(s,K,t(44),'0.23.4.','lyra',.36,43,.5,-.3,.6,dyn=(1,.75)); nota(s,'lyra',"E5:1.5 D5:1 C5:1|B4:1.5 G4:2|C5:.5 D5:.5 E5:.5 G5:1 E5:1|D5:2.5 r:1",t(44),.36,.62,.15,.35); pads(s,K,t(44),(.45,.25),'str',.06,55,siroko=True)
    # krok 3+2+2: rámový bubon, tlieskanie, prstové činely
    beat(s,'ram','X...o.x...o...',t(4),8,.26,-.1,dyn=(.6,.9)); beat(s,'ram','X...o.X...x.o.',t(12),16,.34,-.1,vyplet=8); beat(s,'tek','....g.x...x.g.',t(12),16,.27,.35); beat(s,'dum','X.....o...o...',t(12),16,.24); beat(s,'ram','o.............',t(28),8,.24); beat(s,'zil','......o.......|..............',t(20),8,.14,.5,.5)
    beat(s,'ram','X...o.X...x.o.',t(36),8,.42,-.1,vyplet=4); beat(s,'dum','X.....x...x...',t(36),8,.32); beat(s,'tek','..g.g.x.g.x.g.',t(36),8,.32,.35); beat(s,'clap','......x...x...',t(36),8,.32,-.4,.5,ks=2); beat(s,'zil','......o.......|..............',t(36),8,.15,.5,.5); beat(s,'ram','X...o.x...o...',t(44),4,.3,-.1,dyn=(1,.6)); fill(s,t(36)-2,2,'tom',.16,v=(.2,.6)); brnk(s,'G',t(36),'lyra',.24,43)
