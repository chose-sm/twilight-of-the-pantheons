# created by Samuel 25.12.2026
# Hekaté: fis mol v 5/4 (3+2). Tri čarodejnice spievajú kánon: šepkajú po jednej -> riff krivého tanca -> kričia všetky tri -> križovatka o polnoci (ľudové husle, kryštály) -> kánon o poltón vyššie naplno
from kniznica import *
META=dict(id='b_hecate',nazov='Tri tváre noci',druh='boss',akt=1,poradie=2)
BPM=150; TAKTY=36; METRUM=(5,4); DOZVUK=2.6; MIESTNOST='jaskyna'
# tri diely kánonu, každý na tú istú dvojicu akordov (fis mol, Cis dur) – znejú spolu v ľubovoľnom poradí
K1="F#4:1.5 G#4:.5 A4:1 C#5:1 A4:1|G#4:1.5 F#4:.5 F4:1 G#4:1 C#4:1"; K2="C#5:1.5 D5:.5 C#5:1 A4:1 F#4:1|F4:1.5 F#4:.5 G#4:1 B4:1 G#4:1"; K3="F#5:2 E5:1 C#5:2|B4:1 G#4:1 C#5:3"
TAN="F#3:1.5 F#3:.5 A3:1 C#4:1 A3:1|G3:1.5 G3:.5 B3:1 D4:2|C#4:1.5 A3:.5 F#3:1 A3:1 C#4:1|D4:1.5 C#4:.5 A3:1 F#3:2|B3:1.5 C#4:.5 D4:1 B3:1 F#3:1|F3:1 G#3:1 B3:1 C#4:2"
def sepot(s,b0,pat,n,g=.3):  # šepkajúce hlasy: krátke slabiky zo šumu krúžia okolo hráča
    r=seed('sepot',b0)
    for i in range(n*20):
        c=pat[i%len(pat)]
        if c=='.': continue
        d=int(r.uniform(.07,.13)*SR); f=r.uniform(900,2300); y=reson(sum_(d,700,6500,r),[(f,1.2,260),(f*2.1,.9,420),(4200,.4,900)],.25)*np.sin(np.pi*np.linspace(0,1,d))**1.5
        s.put((y/np.abs(y).max()*VEL[c]).astype(F),b0+i*.25+s.cas(8),'sepot',g,.85*np.sin(i*2.1),.45)
def krivy(s,a,n,g=1):  # 3+2
    b=s.t(a); beat(s,'taiko','X..x..x.X.x.X...X.xxX.....x.X..xX.x.X.x.',b,n,.5*g,ks=2,vyplet=3); beat(s,'ram','x.xgx.xgx.x.X.xgx.xr',b,n,.34*g,.35); beat(s,'snare','....X...x...X..g..x.',b,n,.36*g,-.2); beat(s,'retaz','X...................',b,n,.25*g,.5)
def zloz(s):
    P=chords('F#m C#7'); T=chords('F#m G F#m D Bm C#7'); t=s.t; s.mix['sepot']=2.4
    # 1–2 výkrik v tme a krivý krok
    hit(s,0,.95,0,'F#m'); vykrik(s,['F#m'],0,(0,),1.,.2); sect(s,'ah',"F#5:3 G5:2|F5:3 r:2",0,(1.,.75),.2,octs=(0,-12),morph=(1,.2),send=.6); s.put(swell(1.6)[:,::-1],0,'rev',.5,0,.6); beat(s,'taiko','X..x..x.X.x.X...X.xx',0,2,.48,ks=2); osti(s,chords('F#m C#7'),0,'AaaBaaAaaBaaAaaBAacb',.17,42,.86,octs=(0,12)); stab(s,chords('F#m C#7'),0,(0,3),.9,.1); fill(s,t(1)+3,2,'tom',.4)
    # 3–8 kánon šeptom, hlasy prichádzajú po jednom
    raz(s,'tam',t(2),.35,.7,-.2,.6); dron(s,30,t(2),20,.11,.45); sepot(s,t(2),'x..oX..o.x.oX..xo.x.',6,.34)
    for i,(k,p,z) in enumerate((('oh',-.45,1),('mm',.45,3),('oh',.05,5))):
        for j,q in enumerate((K1,K2,K3)[:3-i]): sect(s,k,q,t(2+2*i+2*j),.5+.12*j,(.2,.26,.2)[i],-12 if i==1 else 0,p=p,send=.5,morph=(0,.4) if k=='oh' else None,bus='k')
    arp(s,P*3,t(2),'0.2.1.3.2.0.2.1.3.2.','pizz',.3,42,.25,-.3,.6,dyn=(.6,1.1)); beat(s,'ram','X.....x.x...X.x.x...',t(2),6,.34,.2,dyn=(.5,1)); beat(s,'pal','..o...x...o...x.o.x.',t(2),6,.5,-.5,.4); beat(s,'taiko','X...........x.......',t(4),4,.4,dyn=(.5,.9)); osti(s,P*2,t(4),'A.aB.aA.aB.aA.aBA.cb',.13,42,.7,dyn=(.5,1.1)); fill(s,t(7)+3,2,'mix',.45); rise(s,t(8),8,.38)
    # 9–14 krivý tanec
    hit(s,t(8),.85,0,'F#m'); sect(s,'bra',TAN,t(8),(.87,.95),.18,octs=(0,-12),akc=.33); osti(s,T,t(8),'AaaBaaAaaBacAabAabcb',.17,42,.87,octs=(0,12)); krivy(s,8,6); vykrik(s,T,t(8),(3,4),.88,.13); sect(s,'str',"C#5:3 E5:2|D5:3 B4:2|A4:1.5 B4:.5 C#5:1 F#5:2|F#5:3 D5:2|D5:3 F#5:2|F5:3 G#5:2",t(10-2),(.7,.9),.11,octs=(0,12))
    # 15–20 kánon v kriku: hlasy si tri razy vymenia miesta
    hit(s,t(14),.8,0,'F#m'); D=(K1,K2,K3)
    for j in range(3):
        for i in range(3): sect(s,'ah',D[(i+j)%3],t(14+2*j),.9+.03*j,.2,(0,0,-12)[i],p=(-.5,.5,0)[i],send=.45,morph=(.6,1),bus='k')
        sect(s,'str',D[j],t(14+2*j),.9,.12,12 if j<2 else 0,octs=(0,))
    sect(s,'bra',"F#3:3 C#3:2|C#3:3 G#3:2|F#3:3 A3:2|G#3:3 F3:2|A3:3 F#3:2|C#4:3 B3:2",t(14),.88,.14,octs=(0,-12)); osti(s,P*3,t(14),'AabAabAacAabAabAabcb',.15,42,.85); krivy(s,14,6,1.02); timp(s,P*3,t(14),'X...........X...x.x.',.32)
    # 21–25 križovatka o polnoci
    Q=chords('F#m G F#m Em C#7'); raz(s,'imp',t(20),.75,.8,send=.6); raz(s,'tam',t(20),.4,.8,.2,.65); sing(s,'hus',"C#5:3 D5:2|B4:3 G4:2|A4:1.5 B4:.5 C#5:3|E5:2 D5:1 B4:2|G#4:3 F4:2",t(20),.75,.32,.15,.5,ozd=.35); arp(s,Q,t(20),'0...3...2...4...3...','kry',.26,61,.25,-.4,.5,send=.6); pads(s,Q,t(20),.32,'mm',.12,52,bas=False); dron(s,30,t(20),10,.1,.4); sepot(s,t(20),'x...o.X...o.x..oX...',5,.3); beat(s,'odaiko','X...........x.......',t(20),5,.36,0,.5,dyn=(.6,.9)); amb(s,'cvrcky',t(20),22,.05)
    # 26–28 trikrát zaklopú, zakaždým silnejšie
    G=chords('Em C D7')
    for i in range(3): hit(s,t(25+i),.45+.15*i,0,None,i>0); vykrik(s,[G[i]],t(25+i),(0,3),.75+.1*i,.13+.02*i)
    beat(s,'taiko','X.....x.X...X...X.x.X.x.X.x.X.x.XxXxXxXxXxXxXxXxXxXxXXXXXXXX',t(25),3,.48,dyn=(.7,1.05),ks=2); beat(s,'snare','g.g.g.g.g.g.g.g.g.g.oooooooooooooooooooxxxxxxxxxxxxXXXXrrrrr',t(25),3,.4); osti(s,G,t(25),'AabAabAacAabAabAabcb',.17,40,.9,octs=(0,12),dyn=(.6,1.1)); tremolo(s,G,t(25),(.35,1.),.13,62); sect(s,'bra',"E3:3 G3:2|C4:3 G3:2|D4:2 F#4:1 A4:1 C5:1",t(25),(.55,1.),.17,octs=(0,-12)); rise(s,t(28),12,.45); s.stop(t(28)-.6,t(28),okrem=('rise',))
    # 29–34 všetky tri tváre naraz, g mol
    s.tonina(1); hit(s,t(28),1.,0,'F#m')
    for j in range(3):
        for i in range(3): sect(s,'ah',D[(i+2*j)%3],t(28+2*j),(.95,1.),.21,(0,0,-12)[i],p=(-.5,.5,0)[i],send=.45,morph=(.7,1),bus='k')
        sect(s,'str',D[(2*j+2)%3],t(28+2*j),.95,.13,12 if j!=0 else 0,octs=(0,)); sect(s,'tru',D[(2*j)%3],t(28+2*j),.95,.12)
    sect(s,'bra',"F#3:1.5 F#3:.5 A3:1 C#4:2|G#3:1.5 G#3:.5 B3:1 C#4:2|F#3:1.5 F#3:.5 A3:1 F#3:2|F3:1.5 F3:.5 G#3:1 C#4:2|A3:1.5 A3:.5 C#4:1 F#4:2|B3:1.5 B3:.5 G#3:1 F3:2",t(28),(.95,1.),.17,octs=(0,-12),akc=.35); osti(s,P*3,t(28),'AabAabAacAabAabAadcb',.17,42,.93,octs=(0,12)); pads(s,P*3,t(28),.75,'str',.07); krivy(s,28,6,1.1); timp(s,P*3,t(28),'X...........X...x.x.',.34); vykrik(s,P*3,t(28),(3,4),.95,.13); beat(s,'cym','X.......................................',t(28),6,.22,.2,.5); hit(s,t(32),.65)
    s.tonina(0)
    # 35–36 pád späť do fis mol
    E=chords('D C#7'); hit(s,t(34),.75,0,'D'); sect(s,'bra',"D3:1.5 F#3:.5 A3:3|C#4:1 B3:1 G#3:1 F3:2",t(34),.95,.18,octs=(0,-12),akc=.35); sect(s,'ah',"F#5:3 D5:2|C#5:3 r:2",t(34),(.95,.7),.18,octs=(0,-12),morph=(1,.3)); osti(s,E,t(34),'AaaBaaAaaBaaAaaBAacb',.17,42,.9,octs=(0,12)); krivy(s,34,1,1.); stab(s,E,t(34),(0,3),.93,.1); beat(s,'taiko','X..x..x.X.xxXxXxXXXX',t(35),1,.48,ks=2); rise(s,t(36),7,.3); s.stop(t(36)-.6,t(36),okrem=('rise',))
