# created by Samuel 25.12.2026
# Aténa: h mol, 4/4. Fanfára -> fúga sláčikov, hlas po hlase zaujíma miesto v šíku -> vznešený chorál žesťov -> šachovnica (pizzicato, lesný roh) -> stupňovanie hlavy témy -> téma v celom orchestri -> pochod
from kniznica import *
META=dict(id='b_athena',nazov='Dokonalá stratégia',druh='boss',akt=1,poradie=3)
BPM=132; TAKTY=38; METRUM=(4,4); DOZVUK=2.2; MIESTNOST='sien'
TEMA="B4:1.5 C#5:.5 D5:1 F#5:1|E5:.5 D5:.5 C#5:.5 B4:.5 A#4:1 F#4:1"            # h mol | Fis7
PROT="r:.5 F#4:.5 B4:.5 A4:.5 B4:1 D5:1|C#5:.5 F#5:.5 E5:1 C#5:1 A#4:1"            # protiveta k téme
TDUR="D5:1.5 E5:.5 F#5:1 A5:1|G5:.5 F#5:.5 E5:.5 D5:.5 C#5:1 A4:1"                 # téma v D dur
CHOR="B4:2 D5:2|C#5:1.5 E5:.5 A4:2|D5:1 E5:1 F#5:2|D5:1 C#5:1 B4:2|G4:1 B4:1 E5:2|C#5:1.5 B4:.5 A4:2|F#5:2 E5:1 D5:1|C#5:2 A#4:1 r:1"
def sik(s,a,n,g=1,plny=1):  # falanga: presný krok, štíty na druhú a štvrtú
    b=s.t(a); beat(s,'vojna','X.x.x.xxX.x.xxxx',b,n,.36*g,-.25,hum=3); beat(s,'snare','..x.X..x..x.X.rx',b,n,.38*g,.15,hum=3)
    if plny: beat(s,'taiko','X...x...X.x.x...X...x...X.x.x.xx',b,n,.5*g,ks=2,vyplet=4); beat(s,'anv','....x.......x...',b,n,.22*g,.45)
def zloz(s):
    X=chords('Bm F#7 F#m C#7 Bm F#7 Em B7'); C=chords('G A D Bm Em A D F#'); t=s.t; s.mix.update(anv=1.2,snare=1.5); st=lambda k,x,a,v,g,tr=0,**q: sect(s,k,x,t(a),v,g,tr,akc=.22,**q)
    # 1–2 fanfára
    hit(s,0,.85,0,'Bm'); sect(s,'tru',"F#4:.75 F#4:.25 B4:1 D5:1 F#5:1|E5:1 C#5:1 F#5:2",0,.93,.16,akc=.25); sect(s,'hrn',"D4:.75 D4:.25 F#4:1 B4:1 D5:1|C#5:1 A#4:1 C#5:2",0,.9,.16); sect(s,'bra',"B2:2 F#3:2|F#3:1 A#3:1 F#3:2",0,.88,.15,octs=(0,-12)); beat(s,'snare','X..xX.x.X.x.X.xxX..xX.x.XxXxrrrr',0,2,.36,.1); timp(s,chords('Bm F#'),0,'X...X...X...X.x.',.4)
    # 3–10 fúga: husle, druhé husle, violončelá, basy s trombónmi
    hit(s,t(2),.5,0,None,False)
    st('str',TEMA,2,.85,.18,p=-.4); st('str',PROT,4,.8,.13,7,p=-.4); st('str',PROT,6,.82,.13,0,p=-.4,octs=(0,12)); st('str',PROT,8,.86,.13,5,p=-.4,octs=(0,))
    st('str',TEMA,4,.88,.18,-5,p=.35,bus='2'); st('str',"D4:2 F#4:2|C#4:2 F#4:2",6,.7,.12,0,p=.35,bus='2'); st('str',"B3:2 E4:2|F#4:1 A4:1 B4:2",8,.75,.12,0,p=.35,bus='2')
    st('cel',TEMA,6,.92,.2,-12,p=.15); st('cel',"G3:2 E3:2|D#3:2 B2:2",8,.8,.13,0,p=.15)
    st('bra',TEMA,8,.92,.18,-19,octs=(0,)); st('str',TEMA,8,.92,.15,-19,octs=(0,-12),bus='b')
    osti(s,X[:4],t(2),'A...b...A...b.c.',.2,40,.7,kind='pizz',octs=(0,)); osti(s,X[4:],t(6),'A.a.b.a.A.a.b.cb',.13,40,.72,octs=(0,),dyn=(.8,1.1)); sik(s,2,2,.85,0); sik(s,4,2,.85); sik(s,6,4,.95); timp(s,X[4:],t(6),'X.......x...x...',.3); fill(s,t(9)+2,2,'snare',.36); rev(s,t(10),4,.3)
    # 11–18 chorál
    hit(s,t(10),.75,0,'G'); sect(s,'tru',CHOR,t(10),(.86,.95),.14); sect(s,'hrn',CHOR,t(10),.88,.15,-12); sect(s,'bra',"G3:2 B3:2|A3:2 E3:2|F#3:2 A3:2|B3:2 F#3:2|E3:2 G3:2|E3:2 A3:2|A3:2 F#3:2|F#3:2 C#4:1 r:1",t(10),.85,.13); sect(s,'cel',"G2:2 B2:1 D3:1|E3:1 C#3:1 A2:2|D3:2 F#3:1 A3:1|F#3:2 B2:2|E3:1 B2:1 E3:1 G3:1|E3:1 C#3:1 A2:2|D3:2 F#3:1 A3:1|F#3:2 A#3:1 F#3:1",t(10),.8,.13,p=.3)
    osti(s,C,t(10),'AbcbAbcbAbcdcbab',.13,55,.78); zbor(s,C[4:],t(14),(.6,.85),.16,62,fraza=2,morph=(.4,1)); sik(s,10,8,.95); timp(s,C,t(10),'X...x...X...x.x.',.32); stab(s,C[4:],t(14),(0,),.88,.07); fill(s,t(17)+2,2,'tom',.42)
    # 19–22 šachovnica: figúry sa posúvajú po jednej
    Z=chords('Em Bm G F#'); raz(s,'imp',t(18),.5,.7,send=.55); arp(s,Z,t(18),'0.3.2.4.1.3.2.5.','pizz',.36,45,.25,-.25,.65,hum=3); arp(s,Z,t(18),'..5...6...5...7.','lyra',.26,57,.25,.4,.5,hum=3); beat(s,'pal','x...g...x...g.g.',t(18),4,.3,.35,.35,hum=2); sing(s,'hrn',"E4:2 G4:2|F#4:3 D4:1|B3:2 D4:2|C#4:3 r:1",t(18),.62,.34,.05,.5); sing(s,'flu',"r:4|r:2 B4:.5 C#5:.5 D5:1|r:4|r:2 A#4:.5 C#5:.5 F#5:1",t(18),.6,.22,.3,.5); beat(s,'vojna','x...............',t(18),4,.3,-.2,.45)
    # 23–26 hlava témy stúpa, šík sa zatvára
    G=chords('Em G A F#7'); H="E4:1.5 F#4:.5 G4:1 B4:1|G4:1.5 A4:.5 B4:1 D5:1|A4:1.5 B4:.5 C#5:1 E5:1|A#4:1.5 C#5:.5 E5:1 F#5:1"; sect(s,'str',H,t(22),(.6,1.),.15,octs=(0,12),akc=.25); sect(s,'hrn',H,t(22),(.55,.95),.15,-12); sect(s,'bra',"B3:2 G3:2|D4:2 B3:2|E4:2 C#4:2|F#3:2 C#4:1 E4:1",t(22),(.5,1.),.16,octs=(0,-12)); osti(s,G,t(22),'AaaaBaaaAaaaBacb',.16,40,.9,octs=(0,),dyn=(.55,1.1)); beat(s,'snare','x...x...x...x...x.x.x.x.x.x.x.x.xgxgxgxgxgxgxgxgXxXxXxXxrrrrXXXX',t(22),4,.42,hum=3,dyn=(.65,1)); beat(s,'taiko','X.......X.......X...X...X...X...X.X.X.X.X.X.X.X.XxXxXxXxXXXXXXXX',t(22),4,.48,dyn=(.7,1.05),ks=2); rise(s,t(26),12,.38); roll(s,'F#',t(25),3.4,.42); s.stop(t(26)-.5,t(26),okrem=('rise',))
    # 27–34 téma v celom orchestri: h mol, D dur, e mol, záver
    Y=chords('Bm F#7 D A7 Em B7 G F#7'); hit(s,t(26),1.,0,'Bm'); W="E5:1.5 F#5:.5 G5:1 B5:1|A5:.5 G5:.5 F#5:.5 E5:.5 D#5:1 B4:1|B4:1 D5:1 G5:2|F#5:2 E5:1 C#5:1"; V=TEMA+'|'+TDUR+'|'
    sect(s,'str',V+W,t(26),.95,.15,octs=(0,12),akc=.22); sect(s,'tru',V+"E4:1.5 F#4:.5 G4:1 B4:1|A4:.5 G4:.5 F#4:.5 E4:.5 D#4:1 B4:1|B4:1 D5:1 G5:2|F#5:2 E5:1 C#5:1",t(26),(.95,1.),.15,akc=.22); sect(s,'hrn',PROT+"|r:.5 A4:.5 D5:.5 C#5:.5 D5:1 F#4:1|E4:.5 A4:.5 G4:1 E4:1 C#4:1|r:.5 B3:.5 E4:.5 D4:.5 E4:1 G4:1|F#4:.5 B4:.5 A4:1 F#4:1 D#4:1|G4:2 B4:2|A#4:2 F#4:2",t(26),.92,.16)
    sect(s,'bra',"B2:3 D3:1|F#3:2 A#3:1 F#3:1|D3:3 F#3:1|A3:2 E3:1 A2:1|E3:3 G3:1|B3:2 F#3:1 B2:1|G3:2 D3:2|F#3:2 A#3:1 C#4:1",t(26),.95,.17,octs=(0,-12)); zbor(s,Y,t(26),(.85,1.),.19,61,fraza=2,morph=(.5,1)); osti(s,Y,t(26),'AabaAabaAabaAacb',.14,40,.88); sik(s,26,8,1.08); timp(s,Y,t(26),'X...x...X...x.xx',.34); hit(s,t(30),.65,0,'Em'); beat(s,'cym','X...............................',t(26),8,.2,.2,.5)
    # 35–38 víťazný krok, ktorý sa vracia k fanfáre
    R=chords('Bm G Em F#'); hit(s,t(34),.6); sect(s,'bra',"B3:.75 B3:.25 F#3:1 D3:1 r:1|G3:.75 G3:.25 D3:1 B2:1 r:1|E3:.75 E3:.25 G3:1 B3:1 r:1|A#3:1 C#4:1 F#3:1 r:1",t(34),.95,.18,octs=(0,-12),akc=.35); sect(s,'tru',"r:3 F#5:1|r:3 D5:1|r:3 G5:1|r:2 C#5:.5 E5:.5 r:1",t(34),.93,.13); osti(s,R,t(34),'AaaaBaaaAabcdcba',.16,40,.92,octs=(0,12)); vykrik(s,R[:3],t(34),(3,),.92,.14); stab(s,R[:3],t(34),(0,.75),.92,.09); sik(s,34,3,1.05); fill(s,t(37),3.25,'snare',.42); beat(s,'taiko','X...X...X.X.x...',t(37),1,.48,ks=2); s.stop(t(38)-.6,t(38))
