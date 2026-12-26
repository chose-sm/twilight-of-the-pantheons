# created by Samuel 25.12.2026
# Ra, slnko v zenite: E frygická dur. Úder a ticho -> riff nízkych žesťov -> slnečná melódia -> zatmenie (ney a tep srdca) -> gradácia -> motív naplno -> návrat
from kniznica import *
META=dict(id='b_ra',nazov='Hnev slnka',druh='boss',akt=0,poradie=4)
BPM=134; TAKTY=42; METRUM=(4,4); DOZVUK=2.5; MIESTNOST='chram'
RIF="E3:1.5 F3:.5 E3:1 r:1|G#3:.5 F3:.5 E3:1 r:2|E3:1.5 F3:.5 G#3:1 A3:1|F3:2 E3:2|E3:1.5 F3:.5 E3:1 r:1|G#3:.5 A3:.5 B3:1 r:2|C4:1 B3:.5 A3:.5 G#3:1 F3:1|E3:3 r:1"
SLN="E4:1.5 F4:.5 G#4:2|A4:1 G#4:.5 A4:.5 F4:2|B4:1.5 C5:.5 B4:1 G#4:1|A4:1 C5:1 F4:2|D5:1.5 C5:.5 A4:1 F4:1|C5:1 B4:.5 A4:.5 F4:2|G#4:1 F4:1 E4:2|E4:3 r:1"
def bubny(s,a,n,g=1,vyp=4):
    b=s.t(a); beat(s,'taiko','X..X..X...X.X...X..X..X.X.X.X.xx',b,n,.5*g,ks=2,vyplet=vyp); beat(s,'dum','X..X..X.X..X..X.',b,n,.42*g,-.2); beat(s,'tek','.xg.xx.x.xg.xrxx',b,n,.42*g,.3); beat(s,'sis','x.o.x.o.x.o.x.oo',b,n,.28*g,.5)
def zloz(s):
    A=chords('E*3 F E*2 F E'); B=chords('E F E F Dm F E E'); M=trc(MC,2); t=s.t
    # 1–4 úvod: úder, zbor, ticho, potom sláčiky z diaľky
    hit(s,0,.95,0,'E'); vykrik(s,['E'],0,(0,),1.,.2); raz(s,'tam',0,.4,.9); hit(s,t(1)+2,.6,0,'F',False); vykrik(s,['F'],t(1),(2,),.9,.16); tremolo(s,['E','E'],t(2),(.25,.8),.12,59); osti(s,['E','E'],t(2),'AaaBaaAaaBaaAaBa',.17,40,.75,octs=(0,12),dyn=(.5,1)); roll(s,'E',t(2)+2,6,.4); fill(s,t(3),4,'mix',.5); rise(s,t(4),6,.35)
    # 5–12 A: riff
    hit(s,t(4),.8,0,'E'); sect(s,'bra',RIF,t(4),(.85,.95),.17,octs=(0,-12),akc=.3); osti(s,A,t(4),'AaaBaaAaaBaaAaBaAaaBaaAacBaaDcBa',.17,40,.85,octs=(0,12)); stab(s,A,t(4),(0,1.5),.85,.09); bubny(s,4,8); pads(s,A[4:],t(8),(.5,.75),'str',.08,55,bas=False); sect(s,'str',"r:4|r:2 B4:.5 C5:.5 D5:.5 E5:.5|F5:3 E5:1|E5:2 G#5:2",t(8),.8,.1,octs=(0,12)); fill(s,t(11)+2,2,'tom',.45)
    # 13–20 B: slnečná melódia, zbor a trúbky
    rev(s,t(12),4,.35); hit(s,t(12),.75,0,'E'); sect(s,'tru',SLN,t(12),(.85,.95),.12); sect(s,'bra',SLN,t(12),.8,.12,-12,bus='h'); sect(s,'str',SLN,t(12),.88,.11,12,octs=(0,)); sect(s,'cel',"E3:2 G#3:2|F3:2 C4:2|E3:2 B3:2|F3:2 A3:2|D3:2 F3:2|F3:2 C4:2|E3:2 G#3:2|E3:4",t(12),.8,.12,p=.3); osti(s,B,t(12),'A.aaA.aaB.aaA.ca',.13,40,.75,octs=(0,)); zbor(s,B,t(12),(.6,.85),.17,60,fraza=2,morph=(.3,1)); bubny(s,12,8); timp(s,B,t(12),'X.....X...x.x.x.',.3); stab(s,B,t(12),(0,),.95,.09); vykrik(s,['E'],t(19),(1,2,3),.95,.15)
    # 21–25 zatmenie: tep srdca, ney, držaný zbor
    raz(s,'tam',t(20),.4,.8,send=.6); raz(s,'imp',t(20),.7,.8); dron(s,28,t(20),20,.16,.5); beat(s,'odaiko','X..x............',t(20),5,.5,0,.4,dyn=(.6,1)); beat(s,'pal','x...x...x...x...',t(20),5,.2,.4,.5,dyn=(.5,1)); sing(s,'ney',"r:1 B4:2 C5:1|B4:1 A4:.5 G#4:.5 F4:2|E4:1.5 F4:.5 G#4:1 B4:1|D5:1 C5:.5 B4:.5 C5:1 A4:1|G#4:3 r:1",t(20),.8,.3,.1,.6,ozd=.7); zbor(s,chords('E*2 F*2 E'),t(20),(.25,.55),.17,55,fraza=2,morph=(0,.4)); tremolo(s,chords('E F E'),t(22),(.15,.5),.1,64)
    # 26–29 gradácia
    beat(s,'taiko','X.......x.......X...x...x...x...X.x.x.x.x.x.x.x.XxxxXxxxXxxxXXXX',t(25),4,.5,dyn=(.7,1.05),ks=2); beat(s,'snare','gggggggggggggggggogogogogogogogooxoxoxoxoxoxoxoxxxxxxxxxxXxXXXXX',t(25),4,.4,.15); osti(s,chords('E F Dm E'),t(25),'AaaBaaAaaBaaAaBa',.17,40,.9,octs=(0,12),dyn=(.55,1.1)); pads(s,chords('E F Dm E'),t(25),(.4,.95),'str',.1,60); sect(s,'bra',"E3:4|F3:4|A3:2 B3:2|C4:2 D4:1 D#4:1",t(25),(.45,1.),.16,octs=(0,-12)); rise(s,t(29),14,.45); roll(s,'E',t(27),7.5,.45); s.stop(t(29)-.5,t(29),okrem=('rise',))
    # 30–37 hlavný motív naplno (e mol nad frygickým základom)
    hit(s,t(29),1.,0,M[0]); sect(s,'bra',MOT,t(29),(.95,1.),.17,2,octs=(0,-12),akc=.25); sect(s,'str',MOT,t(29),.95,.12,14,octs=(0,12)); zbor(s,M,t(29),(.85,1.),.2,61,fraza=4,morph=(.5,1)); pads(s,M,t(29),.8,'str',.08); bubny(s,29,8,1.05); beat(s,'vojna','X.X.X.X.X.X.XxXx',t(29),8,.32,-.4); timp(s,M,t(29),'X...x...X...x.xx',.34); osti(s,M,t(29),'AcbcAcbcAcbcAcdc',.13,52,.8); hit(s,t(33),.7,0,M[4]); beat(s,'cym','X...............................',t(29),8,.22,.2,.5)
    # 38–42 návrat riffu, posledný takt sa rozbehne do úvodného úderu
    R=chords('E*2 F E E'); hit(s,t(37),.7,0,'E'); sect(s,'bra',"E3:1.5 F3:.5 E3:1 r:1|G#3:.5 F3:.5 E3:1 r:2|F3:1.5 G#3:.5 A3:1 C4:1|B3:2 G#3:2|E3:1 F3:1 G#3:1 B3:1",t(37),.95,.17,octs=(0,-12),akc=.3); osti(s,R,t(37),'AaaBaaAaaBaaAaBa',.18,40,.9,octs=(0,12)); stab(s,R,t(37),(0,1.5),.95,.1); vykrik(s,R[:4],t(37),(3,),.95,.14); bubny(s,37,4); fill(s,t(41),3,'mix',.5); rev(s,t(42),4,.3); s.stop(t(42)-.75,t(42),okrem=('rev',))
