# created by Samuel 25.12.2026
# Les križovatiek: valčík čarodejníc v cis mol. Cvrčky a pizzicato v tme -> flauta tancuje -> polnoc, zbor šepká a zvonkohra bliká -> celý kruh tancuje -> kroky sa stratia. Boj: divá naháňačka lesom
from kniznica import *
META=dict(id='z_les',nazov='Les križovatiek',druh='zona',akt=1,poradie=3)
BPM=126; TAKTY=52; METRUM=(3,4); DOZVUK=3.; MIESTNOST='vonku'
def sepot(s,b0,slabiky,g=.1,p=0):
    """šepot: slabiky ako krátke dychy rôznej farby, bez tónu"""
    r=seed('sepot',b0)
    for i,d in enumerate(slabiky):
        n=int(d*s.b*.8*SR); f=(900,1500,2300,1200)[i%4]; e=np.sin(np.linspace(0,np.pi,n))**1.5; s.put(np.stack([sum_(n,f,f*2.2,r) for _ in 'LR'])*e.astype(F),b0+sum(slabiky[:i]),'sepot',g*(1-.12*(i%3)),p+.25*(i%2),.6)
def zloz(s):
    s.tonina(1); t=s.t; I=chords('Cm*4 Db Cm Db G7'); A=chords('Cm Cm Ab Ab Fm Db G7 Cm Cm Cm Ab Eb Db Db G7 G7'); B=chords('Fm Fm Cm Cm Db Db G G Ab Fm Dd G7'); C=chords('Cm Cm Ab Ab Fm Db G7 Cm Fm Cm G7 Cm'); Z=chords('Db Db G7 G7'); al=I+A+B+C+Z
    amb(s,'cvrcky',0,t(52),.03); amb(s,'vietor',0,t(52),.045)
    um=lambda cs,b,g=.3,v=.5:(osti(s,cs,b,'A...........',g*1.1,36,v,0,-.1,kind='pizz',bus='pizz',send=.32),arp(s,cs,b,'.33','pizz',g*.6,43,1,-.3,v*.8,send=.36),arp(s,cs,b,'.55','pizz',g*.55,43,1,.3,v*.75,send=.36))
    # 1–8 niekto kráča tmou
    um(I,0,.5,.6); nota(s,'pizz',"r:3|r:3|G4:1 C5:1 Eb5:1|D5:.5 C5:.5 G4:2|r:3|Eb5:1 C5:1 G4:1|F4:1 Ab4:1 Db5:1|B4:1 r:2",0,.55,.65,.1,.4); dron(s,36,0,t(8),.09,.38); sepot(s,t(4),(.5,.5,1,.5,.5,1.5),.09,-.5); raz(s,'tam',0,.13,.3,send=.65)
    # 9–24 valčík: flauta tancuje, violončelo jej ide v ústrety
    TA="G4:1 C5:1 Eb5:1|D5:.5 C5:.5 B4:1 C5:1|Ab4:1 C5:1 Eb5:1|F5:.5 Eb5:.5 C5:2|F5:1 Ab5:1 F5:1|Db5:1 F5:1 Ab4:1|G4:.5 B4:.5 D5:1 F5:1|"
    sing(s,'flu',TA+"Eb5:1 C5:1 r:1|G5:1.5 F5:.5 Eb5:1|D5:.5 C5:.5 B4:1 C5:1|Eb5:1.5 C5:.5 Ab4:1|Bb4:1 G4:1 Bb4:1|Db5:1 Ab4:1 F4:1|F5:1.5 Db5:.5 Ab4:1|G4:1 B4:1 D5:1|F5:2 r:1",t(8),.62,.25,.15,.45,ozd=.2); um(A,t(8),.38,.58)
    sect(s,'cel',"Eb3:3|G3:3|Ab3:3|Eb3:3|Ab3:2 F3:1|F3:3|D3:2 B2:1|G2:3",t(16),(.4,.55),.13,p=.25); pads(s,A[8:],t(16),(.25,.45),'str',.07,57,bas=False); nota(s,'glo',"r:3|r:3|r:3|Eb6:.5 C6:.5 Ab5:2|r:3|r:3|r:3|r:1 G5:1 C6:1",t(8),.1,.4,.5,.55)
    # 25–36 polnoc na križovatke: šepkajúci zbor, zvonkohra, tanec stojí
    TB="C5:2 Ab4:1|F4:1 Ab4:1 C5:1|Eb5:2 C5:1|G4:3|Ab4:1 Db5:1 F5:1|Eb5:.5 Db5:.5 Ab4:2|B4:2 D5:1|G4:3|C5:2 Eb5:1|C5:1 Ab4:1 F4:1|Ab4:1 F4:1 D4:1|F4:1.5 D4:.5 B3:1"
    sect(s,'ah',TB,t(24),(.42,.55),.17,send=.55,morph=(0,.35)); pads(s,B,t(24),(.3,.4),'mm',.1,50,bas=False,send=.5); arp(s,B,t(24),'5.4.6.','glo',.09,55,.5,.45,.4,send=.55); arp(s,B,t(24),'0..','harfa',.26,40,1,-.35,.5); dron(s,29,t(24),t(8)-t(2),.07,.35)
    for b,p in((24,-.6),(27,.4),(30,-.5),(33,.5)): sepot(s,t(b),(.5,.5,.5,1,.5,1,.5,1.5),.13,p)
    tremolo(s,B[8:],t(32),(.12,.6),.08,62); rise(s,t(36),4,.16)
    # 37–48 kruh sa roztočí: husle a flauta s vysokým protihlasom
    TC=TA+"Eb5:1 C5:1 r:1|Ab5:1 F5:1 C5:1|G5:1 Eb5:1 C5:1|F5:1 D5:.5 B4:.5 G4:1|C5:2 r:1"
    sect(s,'str',TC,t(36),(.72,.6),.12,octs=(0,12),at=.05); sing(s,'flu',"r:2 G5:1|G5:2 Eb5:1|r:2 Ab5:1|Ab5:2 r:1|C5:1 F5:1 C6:1|Ab5:2 r:1|r:1 B5:1 D6:1|G5:2 r:1|r:1 Ab5:1 C6:1|Bb5:.5 Ab5:.5 G5:2|D5:1 G5:1 B5:1|G5:2 r:1",t(36),.6,.17,.3,.5); um(C,t(36),.36,.7); sect(s,'cel',"C3:2 G3:1|G3:3|Ab3:2 C4:1|Eb3:3|F3:2 Ab3:1|Ab3:2 F3:1|G3:2 D3:1|C3:3|F3:2 C3:1|G3:2 Eb3:1|D3:2 G3:1|C3:3",t(36),.62,.13,p=.25); zbor(s,C,t(36),(.45,.55),.12,58,fraza=4,morph=(.1,.5)); arp(s,C,t(36),'0.6.7.','glo',.07,55,.5,.45,.5,send=.5); pads(s,C,t(36),(.4,.5),'str',.075,55,bas=False)
    # 49–52 kroky sa stratia
    nota(s,'pizz',"Db5:1 Ab4:1 F4:1|r:3|B4:1 G4:1 F4:1|r:3",t(48),.48,.6,.1,.42); um(Z,t(48),.36,.55); sepot(s,t(49),(.5,.5,1,.5,.5,1.5),.11,.4); pads(s,Z,t(48),(.4,.3),'mm',.13,50,bas=False,send=.55)
    beat(s,'ram','X.......o...',t(8),16,.2,-.1,dyn=(.6,1)); beat(s,'ram','X...o...o.g.',t(36),12,.3,-.1); beat(s,'pal','....o...o...',t(16),8,.12,.4); beat(s,'pal','....x...o.g.',t(36),12,.14,.4); beat(s,'dum','X...........',t(36),12,.32); raz(s,'tam',t(24),.2,.4,send=.65); raz(s,'zil',t(36),.16,.5,.4,.6); raz(s,'odaiko',t(24),.3,.4); rev(s,t(24),3,.14)
    # boj: naháňačka, štyri proti trom
    beat(s,'taiko','X..x..X..x..|X...X.x.X.xx',0,52,.44,lay=1,ks=2,vyplet=8); beat(s,'tom','..x..x.x..xx|.xx..xx..xxx',0,52,.34,.3,lay=1); beat(s,'snare','....x...x.g.|....x...x.rx',t(8),44,.26,-.2,lay=1); beat(s,'odaiko','X...........|............',0,52,.34,lay=1); beat(s,'pal','xgxoxgxoxgxo',t(24),24,.2,.5,lay=1); beat(s,'tek','x.xxx.xxx.xx',t(36),12,.26,.45,lay=1)
    for b,k in((8,'tom'),(16,'taiko'),(24,'mix'),(36,'mix'),(48,'tom')): fill(s,t(b)-2,2,k,.3,1)
    osti(s,al,0,'AaaabaaaCaba|AaaabaaaDcba'.replace('|',''),.17,40,.8,1,octs=(0,12)); sect(s,'bra',"C3:3|C3:2 G2:1|C3:3|Eb3:3|Db3:3|C3:3|Db3:2 F3:1|G3:3",0,.75,.12,lay=1,octs=(0,-12),akc=.25)
    sect(s,'hrn',"C4:1.5 G3:1.5|C4:3|C4:1.5 Ab3:1.5|C4:3|Ab3:1.5 C4:1.5|Db4:3|D4:1.5 B3:1.5|C4:3|C4:1.5 G3:1.5|Eb4:3|C4:1.5 Ab3:1.5|G3:3|F3:1.5 Ab3:1.5|Db4:3|B3:1.5 D4:1.5|G3:3",t(8),.85,.16,lay=1,akc=.25); stab(s,B,t(24),(0,1.5),.75,.085,1,d=.22); sect(s,'bra',"F2:3|Ab2:3|C3:3|Eb3:3|Db3:3|F3:3|G3:3|D3:3|C3:3|Ab2:3|D3:3|G2:3",t(24),.8,.12,lay=1)
    sect(s,'tru',"r:3|G4:1 G4:.5 G4:.5 C5:1|r:3|Ab4:1 Ab4:.5 Ab4:.5 C5:1|r:3|F4:1 F4:.5 F4:.5 Ab4:1|r:3|C5:3|r:3|G4:1 G4:.5 G4:.5 C5:1|r:3|G4:3",t(36),.8,.11,lay=1); stab(s,C,t(36),(0,1.5),.85,.09,1,d=.22); sect(s,'bra',"Db3:3|F3:2 Db3:1|G2:3|G2:2 B2:1",t(48),.8,.12,lay=1); vykrik(s,C,t(36),(2,),.75,.12,lay=1); hit(s,t(36),.22,1,'C',False); hit(s,t(24),.2,1,None,False)
