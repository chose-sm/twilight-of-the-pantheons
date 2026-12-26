# created by Samuel 25.12.2026
# Večer v oáze Heliopolis: oud spieva pri vode, ney odpovedá z tieňa paliem, uprostred sa otvorí teplý durový kút, potom spoločný tanec pri ohni
from kniznica import *
META=dict(id='l_oaza',nazov='Večer v oáze',druh='lobby',akt=0,poradie=2)
BPM=92; TAKTY=34; METRUM=(4,4); DOZVUK=2.8; MIESTNOST='vonku'
def zloz(s):
    t=s.t; I=chords('D*2'); A=chords('D Gm Eb D Gm Cm Eb D'); A2=chords('D Gm Eb D Gm Cm D Gm'); B=chords('Bb F Eb Bb Eb F Cm D')
    T="D4:.5 Eb4:.5 F#4:1 G4:.5 F#4:.5 A4:1|Bb4:1 A4:.5 G4:.5 G4:1 r:1|G4:.5 A4:.5 Bb4:1 A4:.5 G4:.5 Eb4:1|F#4:1 G4:.5 Eb4:.5 D4:1 r:1|G4:.5 A4:.5 Bb4:1 C5:.5 Bb4:.5 D5:1|Eb5:1 D5:.5 C5:.5 C5:1 Bb4:1|Bb4:.5 A4:.5 G4:1 Bb4:.5 G4:.5 Eb4:1|F#4:.5 Eb4:.5 D4:2 r:1"
    s.mix.update(oud=1.35); amb(s,'vlny',0,136,.045); amb(s,'cvrcky',0,136,.014); dron(s,38,0,72,.07,.35); dron(s,38,104,32,.07,.4)
    # 1–2 rozladenie prstov, 3–10 téma na oude
    nota(s,'oud',"D3:1.5 A3:.5 D4:2|r:.5 A3:.5 C4:.5 A3:.5 F#3:.5 Eb3:.5 D3:1",0,.36,.55,-.2,.3); nota(s,'oud',T,t(2),.44,.68,-.15,.28); arp(s,A,t(2),'0.....2.0.......','oud',.24,38,.25,-.35,.45); pads(s,A[4:],t(6),.3,'str',.06,55,bas=False,siroko=True)
    # 11–18 ney preberá, oud sprevádza
    sing(s,'ney',"A4:2 Bb4:.5 A4:.5 F#4:1|G4:1.5 A4:.5 Bb4:1 D5:1|Eb5:1.5 D5:.5 Bb4:1 G4:1|A4:3 r:1|D5:1.5 Eb5:.5 D5:1 Bb4:1|C5:1.5 D5:.5 Eb5:1 C5:1|A4:1 Bb4:.5 C5:.5 A4:1 F#4:1|G4:3 r:1",t(10),.68,.25,.2,.45,ozd=.45)
    arp(s,A2,t(10),'0.32.1.2','oud',.36,43,.5,-.3,.55,dyn=(.85,1.1)); pads(s,A2,t(10),(.32,.45),'str',.08,55,siroko=True)
    nota(s,'kanun',"r:4|r:4|r:4|r:2 F#5:.5 Eb5:.5 D5:1|r:4|r:4|r:4|r:1 D5:.5 C5:.5 Bb4:.5 A4:.5 G4:1",t(10),.25,.45,.35,.4)
    # 19–26 durový kút: sláčiky a kanun, darbuka ustúpi, duduk dá spodný hlas
    BT="F5:2 D5:1 Bb4:1|C5:1.5 D5:.5 C5:1 A4:1|Bb4:1.5 C5:.5 Bb4:1 G4:1|F4:3 r:1|G4:1 Bb4:1 Eb5:1.5 D5:.5|C5:1 A4:1 F5:1.5 Eb5:.5|D5:.5 Eb5:.5 C5:1 G4:1 Eb5:1|D5:2 A4:1 F#4:1"
    sect(s,'str',BT,t(18),(.5,.68),.12,at=.09); nota(s,'kanun',BT,t(18),.25,.5,.3,.4); arp(s,B,t(18),'02435342','harfa',.22,46,.5,.35,.48); pads(s,B,t(18),(.4,.55),'cel',.07,50,siroko=True)
    sing(s,'dud',"r:4|r:2 A3:1 C4:1|Eb4:3 r:1|r:1 Bb3:1 D4:1 F4:1|Eb4:3 r:1|r:1 C4:1 A3:2|C4:2 Eb4:2|D4:3 r:1",t(18),.55,.18,-.3,.5,ozd=.2); zbor(s,B[4:],t(22),.35,.09,58,fraza=2,morph=(0,.3))
    # 27–34 všetci pri ohni
    nota(s,'oud',T,t(26),.46,.76,-.15,.28); nota(s,'kanun',T,t(26),.25,.55,.3,.35,12); arp(s,A,t(26),'0..2.1.2','oud',.26,38,.5,-.4,.5,dyn=(1.05,.8)); pads(s,A,t(26),(.55,.35),'str',.085,55,siroko=True)
    sing(s,'ney',"r:4|r:3 D5:1|Eb5:3 r:1|r:3 A4:1|D5:3 r:1|G5:3 r:1|G5:2 Eb5:2|r:1 D5:2 r:1",t(26),.66,.2,.25,.5,ozd=.4)
    # rytmus: mäkký maqsum, rámový bubon ako chôdza
    beat(s,'ram','X.......o.......',t(2),8,.28,0,dyn=(.6,.9)); beat(s,'dum','X.......x.......X.......x.....o.',t(10),8,.32,-.05); beat(s,'tek','..x...x.....x...',t(10),8,.30,.3); beat(s,'ram','X.....o.....o...',t(18),8,.26,-.15); beat(s,'sis','........x.......',t(18),8,.24,.5)
    beat(s,'dum','X.......x.....o.',t(26),7,.4,-.05,vyplet=4); beat(s,'tek','..x..gx.g...x.g.',t(26),7,.38,.3); beat(s,'sis','....x.......x...',t(26),7,.27,.5); beat(s,'clap','............o...',t(26),6,.26,-.5,.5); beat(s,'ram','X.......o.......',t(33),1,.28)
    raz(s,'zil',t(10),.20,.5,.4,.6); raz(s,'zil',t(18),.20,.5,-.4,.6); raz(s,'zil',t(26),.22,.5,.3,.6); gliss(s,'D',t(26)-1.5,1.5,.1,50); rev(s,t(26),3,.12)
