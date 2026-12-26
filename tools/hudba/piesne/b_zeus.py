# created by Samuel 25.12.2026
# Zeus: d mol, búrka nad Olympom. Hrom a fanfára -> cválajúce trioly -> hrdinská melódia -> oko búrky (hlas a harfa) -> blesky -> motív -> súboj zboru a žesťov
from kniznica import *
META=dict(id='b_zeus',nazov='Pán bleskov',druh='boss',akt=1,poradie=5)
BPM=140; TAKTY=42; METRUM=(4,4); DOZVUK=2.7; MIESTNOST='chram'
RIF="D3:1 D3:.5 A3:1.5 G#3:.5 A3:.5|D3:1 F3:1 E3:1 C3:1|D3:1 D3:.5 A3:1.5 Bb3:.5 A3:.5|G3:1 F3:1 D3:2|D3:1 D3:.5 A3:1.5 G#3:.5 A3:.5|D4:1 C4:1 A3:1 F3:1|Bb3:1.5 A3:.5 G3:1 F3:1|E3:2 A3:2"
HRD="A4:1.5 D5:.5 F5:2|D5:1 C5:.5 Bb4:.5 F4:2|A4:1.5 C5:.5 F5:2|E5:1 D5:1 C5:2|Bb4:1.5 D5:.5 G5:2|F5:1 E5:.5 D5:.5 A4:2|C#5:1 E5:1 A4:2|C#5:3 r:1"
def cval(s,a,n,g=1): b=s.t(a); beat(s,'taiko','X.xx.xX.xx.x',b,n,.48*g,step=1/3,ks=2,vyplet=4); beat(s,'tom','..x..x..x.xx',b,n,.36*g,.3,step=1/3); beat(s,'snare','...X.....X.r',b,n,.38*g,-.15,step=1/3)
def rovno(s,a,n,g=1): b=s.t(a); beat(s,'taiko','X.....X.X..X....X.....X.X..X.xxx',b,n,.5*g,ks=2,vyplet=4); beat(s,'tom','..x..x..x..x.x..',b,n,.36*g,.25); beat(s,'snare','....X..g....X..x',b,n,.4*g,-.1); beat(s,'shk','xgxoxgxoxgxoxgxo',b,n,.25*g,.5)
def hrom(s,b,g=.8): raz(s,'imp',b,g,1.,send=.55); raz(s,'tam',b,g*.5,.9,-.2,.6); s.put(swell(1.2*s.b*2)[:,::-1],b,'rev',g*.5,.2,.6)
def zloz(s):
    A=chords('Dm*3 Gm Dm Dm Bb A'); B=chords('Dm Bb F C Gm Dm A A'); t=s.t
    # 1–4 hrom, tympany, fanfára trúbok
    hrom(s,0,1.); s.put(braam(38,3.4),0,'braam',.24,send=.45); roll(s,'D',1,6.8,.42,v=(.8,.35)); tremolo(s,chords('Dm*2 Bb A'),0,(.55,.8),.1,62); sect(s,'tru',"r:2 D4:.75 D4:.25 A4:1|D5:3 r:1|r:2 F4:.75 F4:.25 Bb4:1|E5:3 r:1",0,.9,.14); sect(s,'bra',"r:4|D3:3 r:1|Bb2:4|A2:4",0,.8,.14,octs=(0,-12)); hrom(s,t(2),.6); fill(s,t(3),4,'timp',.4); fill(s,t(3)+2,2,'mix',.5)
    # 5–12 A riff v cvale
    hit(s,t(4),.85,0,'Dm'); sect(s,'bra',RIF,t(4),(.85,.95),.17,octs=(0,-12),akc=.3); osti(s,A,t(4),'AabAacAabAbc',.17,38,.85,step=1/3,octs=(0,12)); cval(s,4,8); stab(s,A,t(4),(0,1),.85,.08); vykrik(s,A[4:],t(8),(0,),.85,.12); sect(s,'str',"D5:3 E5:1|F5:3 D5:1|Bb4:2 D5:2|C#5:2 E5:2",t(8),.82,.11,octs=(0,12))
    # 13–20 B hrdinská melódia rovným rytmom
    rev(s,t(12),4,.35); hit(s,t(12),.7,0,'Dm'); sect(s,'str',HRD,t(12),(.85,.95),.13,0,octs=(0,12)); sect(s,'hrn',HRD,t(12),.88,.16,-12,hr=.7); sect(s,'cel',"D3:2 F3:2|Bb3:2 F3:2|A3:2 C4:2|G3:2 E3:2|G3:2 Bb3:2|A3:2 F3:2|E3:2 C#3:2|A2:4",t(12),.8,.12,p=.3); zbor(s,B,t(12),(.6,.85),.17,62,fraza=2); osti(s,B,t(12),'AabAabAaAabAabcb',.14,38,.8,octs=(0,)); rovno(s,12,8); timp(s,B,t(12),'X.....X...x.x.x.',.3); stab(s,B,t(12),(0,),.9,.08); fill(s,t(19)+2,2,'tom',.45)
    # 21–24 oko búrky
    hrom(s,t(20),.55); amb(s,'vietor',t(20),18,.16); arp(s,chords('Dm Bb F A'),t(20),'0123454321234543','harfa',.34,50,.25,.2,.5); sing(s,'hlas',"A4:2 D5:2|D5:1 C5:.5 Bb4:.5 F4:2|A4:1.5 C5:.5 F5:2|E5:2 C#5:2",t(20),.75,.36,0,.6); pads(s,chords('Dm Bb F A'),t(20),.35,'str',.1,53); beat(s,'odaiko','X...............',t(20),4,.4,0,.45,dyn=(.6,.8)); hrom(s,t(22)+2,.3)
    # 25–28 blesky a gradácia
    G=chords('Gm Bb C A'); beat(s,'taiko','X.....x.X.....x.X...x...X...x...X.x.X.x.X.x.X.x.XxXxXxXxXXXXXXXX',t(24),4,.5,dyn=(.7,1.05),ks=2); beat(s,'snare','g.g.g.g.g.g.g.g.gogogogogogogogooxoxoxoxoxoxoxoxxxxxxxxxXxXxXXXX',t(24),4,.42); osti(s,G,t(24),'AabAabAaAabAabcb',.17,38,.9,octs=(0,12),dyn=(.6,1.1)); tremolo(s,G,t(24),(.35,1.),.13,62); sect(s,'bra',"G3:3 A3:1|Bb3:3 C4:1|C4:2 D4:1 E4:1|A3:1 C#4:1 E4:1 G4:1",t(24),(.5,1.),.16,octs=(0,-12)); vykrik(s,G,t(24),(0,2),.85,.12); rise(s,t(28),14,.45); roll(s,'A',t(26),7.4,.45); s.stop(t(28)-.6,t(28),okrem=('rise',))
    # 29–36 motív naplno
    hrom(s,t(28),1.); hit(s,t(28),.9,0,'Dm'); sect(s,'bra',MOT,t(28),(.95,1.),.17,0,octs=(0,-12),akc=.25); sect(s,'str',MOT,t(28),.95,.12,12,octs=(0,12)); sect(s,'tru',"r:4|r:2 D5:1 F5:1|D5:2 r:2|C#5:1 E5:1 A5:2|r:4|r:2 F5:1 D5:1|G4:1 C5:1 E5:2|D5:3 r:1",t(28),.9,.11); zbor(s,MC,t(28),(.85,1.),.2,62,fraza=4,morph=(.5,1)); pads(s,MC,t(28),.8,'str',.08); rovno(s,28,4); cval(s,32,4,1.05); timp(s,MC,t(28),'X...x...X...x.xx',.34); hit(s,t(32),.7,0,'Dm'); beat(s,'cym','X...............................',t(28),8,.22,.2,.5); osti(s,MC[4:],t(32),'AcbAcbAcbAcd',.15,50,.85,step=1/3)
    # 37–42 hádka zboru so žesťami, stupňuje sa do hromu na začiatku
    R=chords('Dm C Bb Bb A A'); stab(s,R[:4],t(36),(0,.75,1.5),.95,.12); vykrik(s,R[:4],t(36),(2.5,3.25),.95,.17); osti(s,R,t(36),'AabAabAaAabAabcb',.18,38,.9,octs=(0,12)); rovno(s,36,5); sect(s,'bra',"D3:4|C3:4|Bb2:2 D3:2|F3:2 G3:2|A3:2 C#4:2|E4:3 r:1",t(36),(.8,1.),.15,octs=(0,-12)); hit(s,t(36),.65); hit(s,t(40),.6,0,'A'); fill(s,t(41),3.25,'mix',.5); rise(s,t(42),6,.3); s.stop(t(42)-.7,t(42),okrem=('rise',))
