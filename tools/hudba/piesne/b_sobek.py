# created by Samuel 25.12.2026
# Sobek, pán Nílu: A frygická dur, ťažký polovičný krok a náhle cvaknutia čeľustí. Úder -> riff z hlbín -> pieseň rieky -> pod hladinou -> smrtiaca otočka v triolách -> pieseň naplno
from kniznica import *
META=dict(id='b_sobek',nazov='Čeľuste Nílu',druh='boss',akt=0,poradie=1)
BPM=126; TAKTY=38; METRUM=(4,4); DOZVUK=2.4; MIESTNOST='chram'
RIF="A2:1.5 Bb2:.5 A2:2|r:1.5 E3:.5 C#3:.5 Bb2:.5 A2:1|A2:1.5 Bb2:.5 C#3:1 E3:1|F3:1 D3:.5 C#3:.5 Bb2:2"
RI2="A2:1.5 Bb2:.5 A2:2|r:1.5 G3:.5 F3:.5 D3:.5 Bb2:1|G2:1.5 A2:.5 Bb2:1 D3:1|E3:1 C#3:1 A2:2"
RIE="A3:3 Bb3:1|C#4:3 r:1|D4:1.5 C#4:.5 Bb3:2|A3:3 r:1|G4:2 F4:1 D4:1|F4:3 E4:1|D4:1.5 E4:.5 F4:1 D4:1|C#4:3 r:1"
def krok(s,a,n,g=1,duch=True):  # polovičné tempo: ťažisko na 1, protiúder až na 3
    b=s.t(a); beat(s,'taiko','X.....X.........X..X......x.x...',b,n,.56*g,ks=2); beat(s,'snare','........X..g..g.........X...g.xr',b,n,.46*g,.08); beat(s,'vojna','........X...............X.......',b,n,.44*g,-.2); beat(s,'bum','X...............X..x............',b,n,.36*g)
    if duch: beat(s,'bendir','x.gox.g.o.gxg.o.x.gog.x.o.x.g.xg',b,n,.32*g,-.45); beat(s,'tek','..g...x...g.x.g...g.x.....x.x.rx',b,n,.3*g,.45)
def celust(s,b,c='Bb',g=1,ha=True):  # cvaknutie: dva údery tesne za sebou
    stab(s,[c],b,(0,.25),1.,.15*g,d=.12,send=.22); [(raz(s,'snare',b+q,.5*g,v,.15,.25),raz(s,'clap',b+q,.4*g,v,-.2,.3),raz(s,'drevo',b+q,.45*g,v,.3,.25),raz(s,'taiko',b+q,.5*g,v)) for q,v in((0,.8),(.25,1.))]
    if ha: vykrik(s,[c],b,(.25,),1.,.17*g)
def zloz(s):
    A=chords('A*3 Bb A Gm Gm A'); B=chords('A*2 Bb A Gm Dm Bb A'); t=s.t
    s.mix.update(snare=1.5,taiko=1.12,vojna=1.3)
    # 1–4 čeľuste sa vynoria
    hit(s,0,1.,0,'A'); celust(s,0,'A'); rohy(s,"r:1 A2:3|r:4|r:1 Bb2:3|r:4",0,1.,.3); celust(s,t(1)+2.5,'Bb'); celust(s,t(3)+1,'A'); hit(s,t(2),.7,0,'Bb',False); osti(s,chords('A A Bb A'),0,'A.....a.A.a.b.c.',.18,33,.85,octs=(0,12),dyn=(.7,1)); krok(s,1,3,.75,False); s.put(swell(2.,300,3000)[:,::-1],0,'rev',.4,0,.6); fill(s,t(3)+2,2,'taiko',.5); rise(s,t(4),4,.3)
    # 5–12 riff z hlbín, píšťala naň odsekáva
    hit(s,t(4),.85,0,'A'); sect(s,'bra',RIF+'|'+RI2,t(4),(.88,.98),.2,octs=(0,-12),akc=.35); osti(s,A,t(4),'A..aA..bA.aaC.b.A..aA..bAaAaDcba',.17,33,.88,octs=(0,12)); krok(s,4,8); sing(s,'aul',"r:4|r:4|r:4|r:2 F5:.5 D5:.5 Bb4:1|r:2 C#5:.5 D5:.5 E5:1|r:4|r:2 G5:.5 F5:.5 D5:1|C#5:.5 Bb4:.5 A4:2 r:1",t(4),.85,.24,.25,.35,ozd=.4); celust(s,t(5),'A',.8); celust(s,t(9),'Gm',.9); vykrik(s,A[4:],t(8),(2,),.85,.12); fill(s,t(11)+2,2,'tom',.45)
    # 13–20 pieseň rieky: rohy a sláčiky, pod nimi vlny
    rev(s,t(12),4,.32); hit(s,t(12),.75,0,'A'); sect(s,'hrn',RIE,t(12),(.88,.98),.19,hr=.7); sect(s,'str',RIE,t(12),(.8,.95),.13,12,octs=(0,)); zbor(s,B,t(12),(.55,.85),.17,57,fraza=2,morph=(.2,1)); osti(s,B,t(12),'AabcAabcAabcDcba',.13,33,.78,octs=(0,12)); sect(s,'bra',"A2:4|A2:2 E3:2|Bb2:4|A2:2 C#3:2|G2:2 Bb2:2|D3:2 A2:2|Bb2:2 D3:2|E3:1 C#3:1 A2:2",t(12),.85,.13,octs=(0,),bus='h'); krok(s,12,8); timp(s,B,t(12),'X.....x.X.......',.32); stab(s,B[4:],t(16),(3,3.5),.85,.08); celust(s,t(19)+3,'A',.9)
    # 21–25 pod hladinou: rieka, kroky, duduk; cvaknutie príde, keď ho nečakáš
    s.stop(t(20)-.45,t(20)); raz(s,'imp',t(20),.7,.8,send=.6); dron(s,33,t(20),20,.15,.45); amb(s,'vlny',t(20),20,.2); amb(s,'kvapky',t(20),20,.12,send=.5); beat(s,'odaiko','X.....o.........',t(20),5,.45,0,.4); osti(s,chords('A A Bb Gm A'),t(20),'a.....b...a.....',.24,45,.5,p=.2,kind='pizz'); sing(s,'dud',"r:1 E4:1.5 F4:.5 E4:1|C#4:2.5 r:1.5|D4:1.5 F4:.5 D4:1 Bb3:1|G3:1 Bb3:1 D4:2|C#4:1 Bb3:.5 C#4:.5 A3:2",t(20),.75,.36,-.1,.5,ozd=.5); zbor(s,chords('A A Bb Gm A'),t(20),(.2,.4),.15,52,fraza=2,morph=(0,.15),zeny=False); celust(s,t(21)+3.5,'A',.85)
    # 26–28 smrtiaca otočka: trioly sa roztáčajú
    G=chords('Bb Gm A'); osti(s,G,t(25),'AbcAbcDcbDcb',.19,36,.92,step=1/3,octs=(0,12),dyn=(.55,1.1)); beat(s,'taiko','X..X..X..X..X..X..X..X..XxxXxxXxxXXX',t(25),3,.5,step=1/3,ks=2,dyn=(.65,1.05)); beat(s,'snare','ggogggoggogoxooxooxooxooxxxxxxXXXXXX',t(25),3,.42,.1,step=1/3); sect(s,'bra',"Bb2:2 D3:2|G3:2 Bb3:2|A3:1 C#4:1 E4:2",t(25),(.55,1.),.17,octs=(0,-12)); tremolo(s,G,t(25),(.35,1.),.12,60); vykrik(s,G[1:],t(26),(0,2),.9,.13); rise(s,t(28),10,.45); roll(s,'A',t(26),7.4,.42); s.stop(t(28)-.6,t(28),okrem=('rise',))
    # 29–36 pieseň rieky naplno, bas sa v triolách valí ďalej
    hit(s,t(28),1.,0,'A'); celust(s,t(28),'A',.9); sect(s,'bra',RIE,t(28),(.95,1.),.18,octs=(0,-12),akc=.25); sect(s,'str',RIE,t(28),.95,.13,12,octs=(0,12)); zbor(s,B,t(28),(.85,1.),.21,61,fraza=4,morph=(.5,1)); osti(s,B,t(28),'AbcAbcAbcDcb',.16,33,.88,step=1/3,octs=(0,12)); beat(s,'taiko','X..x.xX..X..X..x.xX.xXxx',t(28),8,.54,step=1/3,ks=2,vyplet=4); beat(s,'snare','......X..g.x',t(28),8,.44,.1,step=1/3); beat(s,'vojna','......X.....',t(28),8,.42,-.25,step=1/3); beat(s,'bendir','xgoxgoxgoxgx',t(28),8,.3,.45,step=1/3); timp(s,B,t(28),'X.......X.....x.',.34); sect(s,'tru',"r:4|r:2 E4:1 A4:1|Bb4:2 F4:2|r:2 C#5:1 E5:1|D5:2 r:2|r:2 A4:1 D5:1|F5:2 D5:2|E5:3 r:1",t(28),.9,.11); hit(s,t(32),.7,0,'Gm'); beat(s,'cym','X...............................',t(28),8,.2,.2,.5)
    # 37–38 posledné zahryznutie vedie na začiatok
    hit(s,t(36),.7,0,'A'); sect(s,'bra',"A2:1.5 Bb2:.5 C#3:1 E3:1|F3:1 D3:.5 Bb2:.5 r:2",t(36),1.,.19,octs=(0,-12),akc=.35); osti(s,['A'],t(36),'AaaAaaAaBbbBCccC',.18,33,.92,octs=(0,12)); krok(s,36,1,1.05); celust(s,t(37)+1.5,'Bb'); raz(s,'imp',t(37),.7,1.); s.stop(t(37)+2.1,t(38),okrem=('rev',)); rev(s,t(38),1.8,.4)
