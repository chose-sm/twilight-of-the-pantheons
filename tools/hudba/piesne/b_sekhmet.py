# created by Samuel 25.12.2026
# Sekhmet, krvavá levica: Fis frygická dur v 7/8 (2+2+3). Rev zurny -> tanec zúrivosti -> krvavý spev -> samotné bubny -> dych šelmy v tráve -> skok o tón vyššie
from kniznica import *
META=dict(id='b_sekhmet',nazov='Krvavá levica',druh='boss',akt=0,poradie=3)
BPM=172; TAKTY=57; METRUM=(7,8); DOZVUK=2.; MIESTNOST='vonku'
ZUR="F#4:1 G4:.5 F#4:.5 A#4:1.5|C#5:.5 B4:.5 A#4:.5 G4:.5 A#4:1.5|B4:1 C#5:.5 B4:.5 G4:1.5|A#4:.5 G4:.5 F#4:2 r:.5|D5:1 C#5:.5 B4:.5 F#4:1.5|E5:1 D5:.5 C#5:.5 B4:1.5|D5:.5 C#5:.5 B4:.5 A#4:.5 G4:1.5|F#4:3 r:.5"
KRV="B4:2 D5:1.5|D5:2 B4:1.5|G4:2 B4:1.5|A#4:3 r:.5|F#5:2 D5:1.5|E5:2 B4:1.5|G5:1 F#5:.5 D5:.5 B4:1.5|C#5:3 r:.5"
def tanec(s,a,n,g=1,tek=True):
    b=s.t(a); beat(s,'ram','X..xX.x.X..x.xX.x.X.xxX.x.xx',b,n,.5*g,-.2,.22,ks=2,vyplet=4); beat(s,'bendir','x.gxg.x.X.gxgx',b,n,.42*g,.35,.25); beat(s,'taiko','X...X...X.....X...X.x.X..x..',b,n,.46*g)
    if tek: beat(s,'tek','.gx.x.gxx.gx.r',b,n,.34*g,.5,.22); beat(s,'dum','X.....x.X..x..',b,n,.36*g,-.45)
def rev_(s,b,g=1): sing(s,'aul',"E5:.25 G5:.25 A#5:2.5 r:.5",b,1.,.3*g,.1,.35,vib=55,gl=.09); sing(s,'ney',"E5:.25 G5:.25 A#5:2.5 r:.5",b,.95,.16*g,-.25,.4,vib=45,gl=.1)
def zloz(s):
    A=chords('F# F# G F# Bm Em G F#'); B=chords('Bm G Em F# Bm Em G F#'); t=s.t
    # 1–4 rev a skok
    hit(s,0,.95,0,'F#'); rev_(s,0); tanec(s,0,4,.9); osti(s,chords('F# G F# F#'),0,'A.a.A.a.AabAab',.17,42,.9,octs=(0,-12)); rev_(s,t(2),.9); vykrik(s,chords('F# F#'),t(2),(2,),.95,.15); stab(s,['F#'],t(3),(2,2.5,3),1.,.11); fill(s,t(3)+2,1.5,'mix',.45)
    # 5–12 tanec zúrivosti
    hit(s,t(4),.75,0,'F#'); sing(s,'aul',ZUR,t(4),.92,.34,.12,.3,ozd=.45); sect(s,'str',ZUR,t(4),(.8,.9),.11,octs=(0,),akc=.3); osti(s,A,t(4),'A.a.B.a.AabAcb',.17,42,.86,octs=(0,-12)); tanec(s,4,8); stab(s,A[4:],t(8),(2,),.85,.09)
    # 13–20 odpoveď: žeste vedú, zurna reve ponad, zbor kričí
    rev(s,t(12),3,.3); hit(s,t(12),.8,0,'F#'); sect(s,'bra',ZUR,t(12),(.9,.98),.17,-12,octs=(0,),akc=.35); sect(s,'str',ZUR,t(12),.92,.12,octs=(0,12),akc=.3); osti(s,A,t(12),'AabaBabaAabAcb',.17,42,.9,octs=(0,-12)); tanec(s,12,8,1.02); vykrik(s,A,t(12),(2,),.92,.14); beat(s,'snare','....X...X..x.r',t(12),8,.38,.1); sing(s,'aul',"r:3.5|r:3.5|r:3.5|r:1 F#5:.5 G5:.5 A#5:1.5|r:3.5|r:3.5|r:3.5|r:1 A#4:.5 C#5:.5 F#5:1.5",t(12),.95,.27,.2,.35,ozd=.4); fill(s,t(19)+2,1.5,'tom',.45)
    # 21–28 krvavý spev: ženy a sláčiky v dlhých tónoch nad zbesilým behom
    hit(s,t(20),.75,0,'Bm'); sect(s,'ah',KRV,t(20),(.85,.98),.22,octs=(0,),send=.45); sect(s,'str',KRV,t(20),(.85,.95),.13,octs=(0,12)); sect(s,'hrn',"F#3:3.5|G3:2 D4:1.5|B3:3.5|A#3:2 F#3:1.5|B3:3.5|G3:2 E3:1.5|D4:2 B3:1.5|A#3:3 r:.5",t(20),.85,.15,bus='h'); osti(s,B,t(20),'AacbAacbAacAcb',.15,42,.85,octs=(0,-12)); tanec(s,20,8,.92); timp(s,B,t(20),'X.......X.....',.3); stab(s,B[4:],t(24),(0,2),.88,.08)
    # 29–33 bubny samy: otázka, odpoveď, ticho
    s.stop(t(28)-.5,t(28)); b=t(28); beat(s,'ram','X.xxX.xxX.xxXx..............X.xxXxxxX.xXxX..............XxXxXxXxXXXXXX',b,5,.6,-.3,.2,ks=3); beat(s,'taiko','..............X...X...X.xXx...............X..XX..XX.xXXXX...X...X.X.X.',b,5,.6,.25,.3,ks=2); beat(s,'tek','..............x.rxx.rxx.xrxx..............xrxxrxxrxxrxxr..............',b,5,.4,.5); vykrik(s,chords('F# F# G F#'),t(28),(2,),1.,.18); rev_(s,t(32),.95); s.stop(t(33)-.25,t(33)+1,okrem=())
    # 34–41 v tráve: dych, ney, tlmený krok
    T=chords('F# F# G F# Em Em G F#'); dron(s,30,t(33)+1,27,.15,.42); beat(s,'bendir','o.......g.....',t(33),8,.4,-.2,.4); beat(s,'odaiko','X..o..........',t(33)+3.5,7,.4,0,.4); beat(s,'sis','........g.g.g.',t(33),8,.22,.5,.45); sing(s,'ney',"r:2 C#5:1.5|A#4:2 G4:1.5|B4:1 A#4:.5 G4:.5 B4:1.5|A#4:3 r:.5|G4:1 A#4:.5 B4:.5 E5:1.5|D5:.5 C#5:.5 B4:2.5|G4:1 A#4:.5 B4:.5 D5:1.5|C#5:3 r:.5",t(33),.72,.34,.05,.55,ozd=.6); zbor(s,T,t(33),(.2,.45),.14,54,fraza=2,morph=(0,.3),muzi=False); osti(s,T,t(33),'a.......b.....',.22,42,.45,kind='pizz',p=.3)
    # 42–45 prikrčí sa a skočí
    G=chords('Em G Bm C#'); osti(s,G,t(41),'AabaBabaAabAcb',.18,40,.92,octs=(0,12),dyn=(.5,1.1)); beat(s,'ram','x...x...x.....x.x.x.x.x.x.x.xxXxxxXxXxxXxxXXXXXXXXXXXXXX',t(41),4,.52,-.2,ks=3,dyn=(.6,1.05)); beat(s,'taiko','X.............X...X...X.....X.x.X.x.X.xX.xXXXXXXXXXXXXXX',t(41),4,.5,ks=2,dyn=(.7,1.05)); sect(s,'bra',"E3:2 G3:1.5|G3:2 B3:1.5|B3:2 D4:1.5|C#4:1 F4:1 G#4:1.5",t(41),(.5,1.),.17,octs=(0,-12)); tremolo(s,G,t(41),(.35,1.),.12,61); vykrik(s,G[2:],t(43),(0,1,2),.95,.14); rise(s,t(45),11,.45); s.stop(t(45)-.6,t(45),okrem=('rise',))
    # 46–53 o tón vyššie: všetko naraz
    s.tonina(2); hit(s,t(45),1.,0,'F#'); sing(s,'aul',ZUR,t(45),1.,.36,.1,.3,ozd=.4); sect(s,'str',ZUR,t(45),.97,.13,octs=(0,12),akc=.3); sect(s,'bra',ZUR,t(45),.97,.17,-12,octs=(0,),akc=.35); zbor(s,A,t(45),(.9,1.),.22,61,fraza=4,morph=(.6,1)); osti(s,A,t(45),'AacbAacbAacAcb',.15,42,.92,octs=(0,-12)); tanec(s,45,8,1.08); beat(s,'snare','....X...X..x.r',t(45),8,.42,.1); timp(s,A,t(45),'X...X...X..x.x',.34); stab(s,A,t(45),(0,),.95,.08); vykrik(s,A[4:],t(49),(2,2.5,3),.95,.12); hit(s,t(49),.7,0,'Bm'); beat(s,'cym','X'+'.'*55,t(45),8,.2,.2,.5); s.tonina(0)
    # 54–57 pád späť do Fis, posledné seky
    R=chords('G Em G F#'); hit(s,t(53),.75,0,'G'); sect(s,'bra',"G3:1 A#3:.5 B3:.5 D4:1.5|E4:1 D4:.5 B3:.5 G3:1.5|D4:.5 C#4:.5 B3:.5 A#3:.5 G3:1.5|F#3:1 A#3:1 C#4:1 r:.5",t(53),.97,.18,octs=(0,-12),akc=.35); sect(s,'str',"G4:1 A#4:.5 B4:.5 D5:1.5|E5:1 D5:.5 B4:.5 G4:1.5|D5:.5 C#5:.5 B4:.5 A#4:.5 G4:1.5|F#4:1 A#4:1 C#5:1 r:.5",t(53),.95,.12,octs=(0,12),akc=.3); osti(s,R,t(53),'AabaBabaAabAcb',.17,40,.92,octs=(0,12)); tanec(s,53,3,1.05); vykrik(s,R[:3],t(53),(2,),.95,.14); beat(s,'ram','X...X...X.X...',t(56),1,.6,ks=3); beat(s,'taiko','X...X...X.X...',t(56),1,.55,ks=2); s.stop(t(57)-.6,t(57))
