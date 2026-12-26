# created by Samuel 25.12.2026
# Hviezdna obloha: trojdobá uspávanka pre harfu a sklo, žena spieva uprostred, na konci sa ako spomienka mihne hlavný motív
from kniznica import *
META=dict(id='l_hviezdy',nazov='Pod hviezdami',druh='lobby',akt=None,poradie=6)
BPM=72; TAKTY=36; METRUM=(3,4); DOZVUK=3.6; MIESTNOST='sien'
def zloz(s):
    t=s.t; I=chords('F#m D F#m D'); A=chords('F#m D A E Bm F#m D C#'); B=chords('D E C#m F#m D A Bm C#'); M=chords('F#m D Bm C# F#m D Bm C#')
    T="A4:2 C#5:1|F#5:2 D5:1|E5:1.5 D5:.5 C#5:1|B4:2 r:1|D5:2 F#5:1|C#5:1.5 B4:.5 A4:1|F#4:1 A4:1 D5:1|C#5:2 r:1"
    s.mix.update(harfa=1.45); amb(s,'vietor',0,108,.025); amb(s,'cvrcky',0,108,.008)
    # 1–4 prvé hviezdy; 5–12 uspávanka na harfe
    arp(s,I,0,'024653','harfa',.3,42,.5,-.15,.45,dyn=(.75,1)); nota(s,'kry',"C#6:3|r:1 A5:2|F#6:3|r:1 D6:2",0,.14,.4,.4,.6,dur=4.)
    arp(s,A,t(4),'024.3.','harfa',.28,42,.5,-.2,.45); nota(s,'harfa',T,t(4),.42,.66,.12,.35); pads(s,A[4:],t(8),(.2,.34),'str',.07,57,bas=False,siroko=True)
    # 13–20 zvonkohra šepká tému, violončelo pod ňou, zbor len dych
    nota(s,'glo',T,t(12),.25,.42,.25,.5,12); nota(s,'harfa',T,t(12),.28,.55,.12,.4); arp(s,A,t(12),'024653','harfa',.27,42,.5,-.2,.48); sing(s,'cel',"F#3:2 A3:1|A3:2 F#3:1|A3:2 C#4:1|G#3:2 r:1|F#3:2 D3:1|A3:2 C#4:1|A3:2 F#3:1|G#3:2 r:1",t(12),.52,.24,-.25,.45); pads(s,A,t(12),(.28,.42),'str',.08,57,siroko=True); zbor(s,A[4:],t(16),(.25,.4),.09,60,fraza=2,muzi=False,morph=(0,.3))
    # 21–28 nebo sa otvorí
    BT="F#5:2 A5:1|G#5:1.5 F#5:.5 E5:1|E5:2 C#5:1|A4:2 r:1|A4:1 D5:1 F#5:1|E5:2 C#5:1|D5:1.5 C#5:.5 B4:1|G#4:2 r:1"
    sing(s,'hlas',BT,t(20),.55,.28,0,.55); pads(s,B,t(20),(.45,.55),'str',.07,55,siroko=True,sw=.1); zbor(s,B,t(20),(.4,.52),.12,59,fraza=4,morph=(.1,.6)); arp(s,B,t(20),'024676543212','harfa',.27,42,.25,-.15,.5); sect(s,'cel',"D3:2 F#3:1|E3:2 G#3:1|C#3:2 E3:1|F#3:2 A3:1|F#3:2 D3:1|A3:2 E3:1|B2:2 D3:1|C#3:2 r:1",t(20),(.5,.6),.1,p=.25); nota(s,'kry',"A5:3|r:3|G#5:3|r:3|F#5:3|r:3|B5:3|r:3",t(20),.14,.45,.45,.6,dur=4.); raz(s,'cym',t(20),.06,.3,.2,.6); rev(s,t(20),3,.1); gliss(s,'A',t(20)-1.5,1.5,.1,50)
    # 29–36 spomienka na hlavný motív, stíši sa do prvej hviezdy
    nota(s,'harfa',"F#4:1 C#5:2|D5:1 C#5:1 A4:1|B4:1.5 A4:.5 F#4:1|C#5:2 r:1|A4:2 C#5:1|F#5:2 D5:1|B4:1.5 C#5:.5 D5:1|C#5:2 r:1",t(28),.42,.62,.12,.4); nota(s,'kry',"r:3|r:3|r:3|r:1 G#5:2|r:3|r:3|r:3|r:1 C#6:2",t(28),.15,.4,.4,.6,dur=4.); arp(s,M,t(28),'024.3.','harfa',.28,42,.5,-.2,.45,dyn=(1,.8)); pads(s,M,t(28),(.38,.2),'str',.075,57,siroko=True); pads(s,M[:4],t(28),.35,'mm',.09,54,bas=False)
