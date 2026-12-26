# created by Samuel 25.12.2026
# Mars: c mol, vojnový stroj. Rohy légií -> pochodový riff s nákovou -> hymna -> ticho pred útokom (len bubny a šepot zboru) -> útok -> motív -> drvivý záver
from kniznica import *
META=dict(id='b_mars',nazov='Boh vojny',druh='boss',akt=2,poradie=4)
BPM=138; TAKTY=42; METRUM=(4,4); DOZVUK=2.3; MIESTNOST='sien'
RIF="C3:.75 C3:.25 C3:1 G3:1 F#3:1|G3:1 Eb3:1 C3:2|Ab3:.75 Ab3:.25 G3:1 F3:1 Eb3:1|D3:1 F3:1 Bb2:2|C3:.75 C3:.25 C3:1 G3:1 F#3:1|G3:1 C4:1 G3:2|Ab3:1 G3:.5 F3:.5 Eb3:1 F3:1|G3:3 r:1"
HYM="C4:.75 C4:.25 G4:1 C5:2|Eb5:1 D5:.5 C5:.5 G4:2|Ab4:1.5 C5:.5 Eb5:2|D5:1 C5:.5 Bb4:.5 F4:2|Ab4:1 C5:1 F5:2|Eb5:1 D5:1 C5:2|B4:1 D5:1 G5:2|G4:3 r:1"
def pochod(s,a,n,g=1): b=s.t(a); beat(s,'taiko','X...x...X...x...X...x...X.x.x.x.',b,n,.5*g,ks=2,vyplet=4); beat(s,'snare','X.xrX.x.X.xrX.xx',b,n,.42*g,.12); beat(s,'vojna','x.x.X.x.x.x.X.xx',b,n,.36*g,-.3); beat(s,'anv','....X.......X...',b,n,.38*g,.35)
def zloz(s):
    A=chords('Cm*2 Ab Bb Cm*2 Fm G'); B=chords('Cm*2 Ab Bb Fm Cm G G'); M=trc(MC,-2); t=s.t
    # 1–4 vojnové rohy a pochod z diaľky
    hit(s,0,.9,0,'Cm'); rohy(s,"r:1 C3:1 G3:2|G3:3 r:1|r:1 C3:1 Ab3:2|G3:3 r:1",0,1.,.34); beat(s,'vojna','X...X...X...X.x.',t(1),3,.4,-.2,.4,dyn=(.5,1)); beat(s,'snare','....x..r....x.rx',t(1),3,.32,.2,.45,dyn=(.5,1)); beat(s,'retaz','X.......x.......',0,4,.4,.4); dron(s,24,0,16,.13,.55); fill(s,t(3)+2,2,'snare',.42); rise(s,t(4),4,.3)
    # 5–12 A
    hit(s,t(4),.8,0,'Cm'); sect(s,'bra',RIF,t(4),(.88,.96),.18,octs=(0,-12),akc=.35); osti(s,A,t(4),'AaaaBaaaAaaaCbaB',.17,36,.88,octs=(0,12)); pochod(s,4,8); stab(s,A[4:],t(8),(0,1),.88,.09); vykrik(s,A[4:],t(8),(2,3),.85,.13)
    # 13–20 B hymna
    rev(s,t(12),4,.32); hit(s,t(12),.75,0,'Cm'); sect(s,'tru',HYM,t(12),(.88,.96),.13); sect(s,'str',HYM,t(12),.88,.11,12,octs=(0,)); sect(s,'bra',"C3:2 G3:2|Eb3:2 C3:2|Ab2:2 Eb3:2|Bb2:2 D3:2|F3:2 Ab3:2|C3:2 Eb3:2|G2:2 B2:2|G2:4",t(12),.85,.13,octs=(0,),bus='h'); zbor(s,B,t(12),(.6,.85),.18,58,fraza=2,morph=(.3,1)); osti(s,B,t(12),'A.aaB.aaA.aaC.ba',.14,36,.8); pochod(s,12,8); timp(s,B,t(12),'X...x...X...x.x.',.32); fill(s,t(19),4,'tom',.45)
    # 21–24 ticho pred útokom
    raz(s,'imp',t(20),.8,.9); raz(s,'retaz',t(20),.4,.8); beat(s,'vojna','X...x...X...x...',t(20),4,.3,-.2,.5,dyn=(.35,.7)); beat(s,'pal','g.g.o.g.g.g.o.gg',t(20),4,.3,.3,.4); dron(s,24,t(20),18,.17,.5); zbor(s,chords('Cm Cm Ab G'),t(20),(.3,.55),.2,53,fraza=1,morph=(0,.2),zeny=False); sing(s,'cel',"C3:3 Eb3:1|D3:2 G2:2|Ab2:1.5 C3:.5 Eb3:2|D3:2 B2:2",t(20),.75,.4,.15,.45); rohy(s,"r:4|r:4|r:2 G3:2|D4:3 r:1",t(20),.6,.22,.3,send=.65)
    # 25–28 útok sa rozbieha
    G=chords('Cm Db Eb G'); beat(s,'taiko','X...X...X...X...X.x.X.x.X.x.X.x.XxXxXxXxXxXxXxXxXXXXXXXXXXXXXXXX',t(24),4,.48,dyn=(.7,1.05),ks=2); beat(s,'snare','o.g.o.g.o.g.o.g.ogogogogogogogogxoxoxoxoxoxoxoxoXxXxXxXxrrrrXXXX',t(24),4,.42); osti(s,G,t(24),'AaaaBaaaAaaaCbaB',.18,36,.9,octs=(0,12),dyn=(.6,1.1)); sect(s,'bra',"C3:3 C3:1|Db3:3 Db3:1|Eb3:2 F3:2|G3:1 Ab3:1 B3:1 D4:1",t(24),(.55,1.),.17,octs=(0,-12)); tremolo(s,G,t(24),(.35,.95),.12,60); vykrik(s,G[2:],t(26),(0,1,2,3),.9,.13); rise(s,t(28),12,.42); s.stop(t(28)-.5,t(28),okrem=('rise',))
    # 29–36 motív
    hit(s,t(28),1.,0,'Cm'); sect(s,'bra',MOT,t(28),(.96,1.),.18,-2,octs=(0,-12),akc=.3); sect(s,'str',MOT,t(28),.95,.12,10,octs=(0,12)); zbor(s,M,t(28),(.85,1.),.2,58,fraza=4,morph=(.4,1)); pads(s,M,t(28),.8,'str',.08); pochod(s,28,8,1.05); timp(s,M,t(28),'X...x...X...x.xx',.34); sect(s,'tru',"G4:1 G4:.5 G4:.5 C5:2|r:4|F4:1 F4:.5 F4:.5 Bb4:2|r:4|G4:1 G4:.5 G4:.5 C5:2|r:4|D5:1 D5:.5 D5:.5 F5:2|Eb5:3 r:1",t(28),.92,.11); hit(s,t(32),.7,0,'Cm'); beat(s,'cym','X...............................',t(28),8,.2,.2,.5)
    # 37–42 valec: riff v unisone, pauzy ako seky mečom
    R=chords('Cm Cm Ab Bb Cm G'); sect(s,'bra',"C3:.75 C3:.25 C3:1 r:1 F#3:1|G3:1 Eb3:1 C3:1 r:1|Ab3:.75 Ab3:.25 G3:1 r:1 Eb3:1|D3:1 F3:1 Bb2:1 r:1|C3:1 Eb3:1 G3:1 Bb3:1|B3:2 G3:1 r:1",t(36),.98,.19,octs=(0,-12),akc=.4); osti(s,R[:5],t(36),'AaaaB...AaaaC.ba',.19,36,.95,octs=(0,12)); stab(s,R[:5],t(36),(0,.75),.95,.11); vykrik(s,R[:5],t(36),(2,),.98,.18); beat(s,'taiko','X.xxX...X.xxX...',t(36),5,.55,ks=2); beat(s,'anv','X...X...X...X...',t(36),5,.36,.3); beat(s,'snare','X..xX..rX..xX.rr',t(36),5,.42); fill(s,t(41),3.25,'mix',.5); s.stop(t(42)-.7,t(42)); hit(s,t(36),.65); hit(s,t(40),.6,0,'Cm')
