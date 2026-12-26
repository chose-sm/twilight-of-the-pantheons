# created by Samuel 25.12.2026
# Saturn, pán času: g mol, tikot hodín drží celú skladbu. Zvony -> riff -> valiaca sa melódia -> čas zastane -> rozbeh hodín -> motív -> koleso 3+3+2
from kniznica import *
META=dict(id='b_saturn',nazov='Požierač času',druh='boss',akt=2,poradie=5)
BPM=146; TAKTY=44; METRUM=(4,4); DOZVUK=3.; MIESTNOST='jaskyna'
RIF="G3:1 G3:.5 D4:.5 C#4:1 D4:1|G3:1 Bb3:.5 A3:.5 G3:1 F#3:1|G3:1 G3:.5 D4:.5 Eb4:1 D4:1|C4:1 Bb3:1 G3:2|G3:1 G3:.5 D4:.5 C#4:1 D4:1|Eb4:1 D4:1 Bb3:1 G3:1|C4:1 Bb3:.5 A3:.5 G3:1 Eb3:1|D3:2 F#3:2"
VAL="G4:1 Bb4:.5 D5:.5 G5:2|Eb5:1 D5:.5 Bb4:.5 G4:2|C5:1 Eb5:1 G5:2|F#5:1.5 D5:.5 A4:2|G5:2 D5:1 Bb4:1|F5:1.5 D5:.5 Bb4:2|A4:1 C5:1 F5:2|D5:3 F#4:1"
def tikot(s,a,n,g=1): b=s.t(a); beat(s,'tick','x...o...x...o...',b,n,.4*g,.45,.35,hum=1); beat(s,'pal','..g...g...g...g.',b,n,.24*g,-.45,.35,hum=1)
def stroj(s,a,n,g=1): b=s.t(a); beat(s,'taiko','X..X..X.X..X.X..X..X..X.XxX.XxXx',b,n,.5*g,ks=2,vyplet=4); beat(s,'snare','..x.X..x..xgX.rx',b,n,.4*g,.1); beat(s,'tom','x.....x.....x.xx',b,n,.36*g,-.25); beat(s,'anv','X...............',b,n,.32*g,.3); tikot(s,a,n,g)
def zvony(s,b,t,g=.5): nota(s,'zvon',t,b,g,.85,-.2,.6,dur=5.)
def zloz(s):
    A=chords('Gm*3 Cm Gm Eb Cm D'); B=chords('Gm Eb Cm D Gm Bb F D'); M=trc(MC,5); t=s.t
    # 1–4 hodiny odbijú
    hit(s,0,.8,0,'Gm'); raz(s,'tam',0,.4,.9,send=.6); zvony(s,0,"G3:4|D4:4|Eb4:4|D4:4"); tikot(s,0,4,1.2); dron(s,31,0,16,.15,.5); zbor(s,chords('Gm Gm Cm D'),0,(.3,.6),.18,55,fraza=2,morph=(0,.5)); tremolo(s,chords('Cm D'),t(2),(.2,.8),.12,62); fill(s,t(3),4,'mix',.45); rise(s,t(4),6,.35)
    # 5–12 A
    hit(s,t(4),.8,0,'Gm'); sect(s,'bra',RIF,t(4),(.86,.95),.17,octs=(0,-12),akc=.3); osti(s,A,t(4),'AabAabAcAabAcbcb',.17,38,.86,octs=(0,12)); stroj(s,4,8); stab(s,A,t(4),(0,1.5,2.5),.85,.08); vykrik(s,A[4:],t(8),(0,1.5),.85,.12)
    # 13–20 B
    rev(s,t(12),4,.35); hit(s,t(12),.75,0,'Gm'); sect(s,'str',VAL,t(12),(.86,.95),.13,0,octs=(0,12)); sect(s,'bra',VAL,t(12),.85,.13,-12,bus='h'); sect(s,'cel',"G3:2 D3:2|Eb3:2 Bb3:2|C3:2 G3:2|D3:2 F#3:2|G3:2 Bb3:2|Bb2:2 F3:2|A3:2 F3:2|D3:4",t(12),.8,.12,p=.3); zbor(s,B,t(12),(.6,.88),.18,62,fraza=2); osti(s,B,t(12),'AabAabAcAabAcbcb',.13,38,.78); stroj(s,12,8); timp(s,B,t(12),'X.....X...x.x.x.',.3); zvony(s,t(16),"G3:4|F4:4|F3:4|D4:4",.4); fill(s,t(19)+2,2,'tom',.45)
    # 21–26 čas zastane: tikot v polovičnom tempe, hlas, praskanie
    raz(s,'imp',t(20),.9,.9,send=.6); raz(s,'tam',t(20),.45,.8,send=.65); beat(s,'tick','X.......o.......',t(20),5,.5,.3,.5,hum=1); beat(s,'odaiko','X...............................',t(20),6,.4,0,.5); zbor(s,chords('Gm Eb Cm D Eb D'),t(20),(.25,.6),.2,58,fraza=2,morph=(0,.6)); sing(s,'hlas',"r:4|G4:2 Bb4:2|D5:3 C5:1|A4:3 r:1|G4:1 Bb4:1 Eb5:2|D5:3 r:1",t(20),.75,.34,.1,.65); arp(s,chords('Gm Eb Cm D Eb D'),t(20),'0...2...4...3...','kry',.24,62,.25,-.3,.5,send=.6); pads(s,chords('Gm Eb Cm D Eb D'),t(20),(.25,.5),'str',.1,50); amb(s,'kvapky',t(20),24,.1,send=.6)
    # 27–30 hodiny sa rozbiehajú
    G=chords('Gm Ab Cm D'); beat(s,'tick','x...x...x...x...x.x.x.x.x.x.x.x.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',t(26),4,.42,.4,.3,hum=1); beat(s,'taiko','X.......X.......X...X...X...X...X.X.X.X.X.X.X.X.XxXxXxXxXXXXXXXX',t(26),4,.5,dyn=(.7,1.05),ks=2); beat(s,'snare','................gogogogogogogogooxoxoxoxoxoxoxoxxxxxxxxxXxXxXXXX',t(26),4,.42); osti(s,G,t(26),'AabAabAcAabAcbcb',.17,38,.9,octs=(0,12),dyn=(.55,1.1)); sect(s,'bra',"G3:4|Ab3:4|C4:2 D4:1 Eb4:1|D4:1 F#4:1 A4:1 C5:1",t(26),(.5,1.),.16,octs=(0,-12)); pads(s,G,t(26),(.45,.95),'str',.1,60); rise(s,t(30),14,.45); roll(s,'D',t(28),7.4,.45); s.stop(t(30)-.6,t(30),okrem=('rise',))
    # 31–38 motív
    hit(s,t(30),1.,0,'Gm'); sect(s,'bra',MOT,t(30),(.95,1.),.17,5,octs=(0,-12),akc=.25); sect(s,'str',MOT,t(30),.95,.12,17,octs=(0,)); sect(s,'str',MOT,t(30),.9,.1,5,octs=(0,),bus='2'); zbor(s,M,t(30),(.88,1.),.21,62,fraza=4,morph=(.5,1)); pads(s,M,t(30),.8,'str',.08); stroj(s,30,8,1.05); timp(s,M,t(30),'X...x...X...x.xx',.34); zvony(s,t(30),"G3:4|Eb4:4|C4:4|D4:4|G3:4|Eb4:4|F4:4|G3:4",.5); hit(s,t(34),.7,0,'Gm'); beat(s,'cym','X...............................',t(30),8,.2,.2,.5); osti(s,M[4:],t(34),'AcbcAcbcAcbcAcdc',.13,50,.85)
    # 39–44 koleso 3+3+2
    R=chords('Gm Gm Eb Eb Cm D'); osti(s,R,t(38),'AabAabAcAabAabAc',.18,38,.92,octs=(0,12)); stab(s,R[:5],t(38),(0,.75,1.5,2,2.75,3.5),.92,.09); beat(s,'taiko','X..X..X.X..X..X.',t(38),5,.52,ks=2); beat(s,'anv','X.......X.......',t(38),5,.32,.3); beat(s,'snare','..x..x.x..x..xrx',t(38),5,.4); tikot(s,38,6); sect(s,'bra',"G3:3 Bb3:1|D4:3 C#4:1|Eb4:3 D4:1|Bb3:3 G3:1|C4:2 Eb4:2|F#4:3 r:1",t(38),(.85,1.),.15,octs=(0,-12)); vykrik(s,R[2:5],t(40),(0,2),.92,.15); hit(s,t(38),.6); fill(s,t(43),3.25,'mix',.5); rise(s,t(44),6,.3); s.stop(t(44)-.7,t(44),okrem=('rise','tick','pal'))
