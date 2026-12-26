# created by Samuel 26.12.2026
# Boj o život, Rím: bubny légií neprestanú. Hlavný motív sa dvakrát zlomí (h mol, cis mol), padne, a potom vstane celý v d mol a ešte raz v e mol
from kniznica import *
META=dict(id='b_zivot_rim',nazov='Posledná légia',druh='boss',akt=2,poradie=6)
BPM=158; TAKTY=46; METRUM=(4,4); DOZVUK=2.4; MIESTNOST='sien'
LEG="F#4:.5 F#4:.5 F#4:1 B4:2|D5:1 B4:1 G4:2|A4:.5 A4:.5 A4:1 D5:2|C#5:3 A#4:1|E5:1 D5:.5 C#5:.5 B4:2|B4:1 D5:1 G5:2|F#5:1 E5:.5 D5:.5 C#5:2|A#4:3 r:1"
def legia(s,a,n,g=1): b=s.t(a); beat(s,'snare','X.xxX.xxX.xxXrxxX.xxX.xxXrxxXrXr',b,n,.42*g,.1); beat(s,'taiko','X...X..xX...X.xxX...X..xX.X.X.XX',b,n,.54*g,ks=2); beat(s,'vojna','X.x.X.x.X.x.X.x.',b,n,.4*g,-.3)
def utok(s,a,n,g=1): b=s.t(a); beat(s,'taiko','X..X..X.X..X..X.X..X..X.X.X.XXXX',b,n,.54*g,ks=2); beat(s,'snare','..xX.xX.x.xX.xXr',b,n,.42*g,.1); beat(s,'tom','x..x..x.x..x..xx',b,n,.34*g,.3); beat(s,'vojna','X.......X.......',b,n,.4*g,-.3)
def zloz(s):
    A=chords('Bm G D F# Em G F# F#'); t=s.t
    s.mix.update(snare=1.3,vojna=1.25)
    # 1–4 rohy légií, štíty, HA
    I=chords('Bm G Em F#'); hit(s,0,1.,0,'Bm'); rohy(s,"r:.5 D3:1 F#3:2.5|G3:3 r:1|r:.5 E3:1 G3:2.5|F#3:3 r:1",0,1.,.32); legia(s,0,4,.95); vykrik(s,I,0,(0,2),1.,.18); stab(s,I,0,(0,),1.,.12); osti(s,I,0,'AaaaAaaaAaaaBaaa',.16,35,.9,octs=(0,12)); fill(s,t(3)+2,2,'tom',.5); rise(s,t(4),4,.3)
    # 5–12 pieseň légie
    hit(s,t(4),.75,0,'Bm'); sect(s,'tru',LEG,t(4),(.88,.98),.15,akc=.25); sect(s,'str',LEG,t(4),(.8,.95),.11,octs=(0,12)); sect(s,'bra',"B2:1 B2:1 F#3:2|G3:1 G3:1 D3:2|D3:1 D3:1 F#3:2|F#3:1 F#3:1 C#3:2|E3:1 E3:1 G3:2|G3:1 G3:1 B3:2|F#3:1 F#3:1 A#3:2|C#4:1 A#3:1 F#3:1 r:1",t(4),.9,.16,octs=(0,-12),akc=.3); osti(s,A,t(4),'AaaaAabaAaaaBcba',.15,35,.88,octs=(0,12)); legia(s,4,8); zbor(s,A[4:],t(8),(.7,.9),.18,59,fraza=2); vykrik(s,A[:4],t(4),(3,),.92,.13); timp(s,A,t(4),'X...x...X...x.x.',.3); s.stop(t(12)-.6,t(12))
    # 13–16 motív sa pokúsi vstať (h mol): dva takty, vždy ho prerazia
    C=trc(chords('Dm Dm Bb Bb'),-3); hit(s,t(12),.7,0,'Bm'); sect(s,'bra',"D4:2 A4:2|r:4|Bb4:1 A4:1 F4:2|r:4",t(12),.95,.19,-3,octs=(0,-12)); sect(s,'hrn',"D4:2 A4:2|r:4|Bb4:1 A4:1 F4:2|r:4",t(12),.95,.17,-3,octs=(0,)); osti(s,C,t(12),'A.a.A.a.A.a.A.a.AabAabAcAabAabCb',.17,35,.9,octs=(0,12)); [(stab(s,[c],t(q),(0,.75,1.5,2.5),1.,.12),vykrik(s,[c],t(q),(0,1.5),.98,.16),utok(s,q,1,1.05)) for q,c in((13,C[1]),(15,C[3]))]; beat(s,'vojna','X...X...X...X...',t(12),1,.4,-.2); beat(s,'vojna','X...X...X...X...',t(14),1,.4,-.2)
    # 17–20 druhý pokus (cis mol) dôjde ďalej a zrúti sa
    D=trc(MC[:4],-1); hit(s,t(16),.75,0,D[0]); q="D4:2 A4:2|Bb4:1 A4:1 F4:2|G4:2 F4:1 D4:1|E4:2 C#4:1 r:1"; sect(s,'bra',q,t(16),(.95,1.),.18,-1,octs=(0,-12)); sect(s,'str',q,t(16),.95,.13,11,octs=(0,12)); zbor(s,D,t(16),(.75,.95),.19,59,fraza=4); osti(s,D,t(16),'AabAabAcAabAabCb',.16,35,.92,octs=(0,12)); utok(s,16,4); hit(s,t(19)+2,.9,0,D[3]); vykrik(s,[D[3]],t(19),(2,),1.,.2); s.stop(t(19)+3,t(20)+.9)
    # 21–26 padlí: čelo dvíha motív zo zeme, bubon počíta z diaľky
    V=chords('C#m C#m A F#m C#m G#'); raz(s,'tam',t(20)+1,.35,.8,send=.65); dron(s,25,t(20)+1,23,.16,.42); beat(s,'snare','g...g...g..gg.gg',t(20),6,.3,.25,.6,dyn=(.7,1.)); beat(s,'odaiko','X...............',t(21),5,.42,0,.45); sing(s,'cel',"r:4|C#3:2 G#3:2|A3:1 G#3:1 E3:2|F#3:2 A3:1 C#4:1|E4:2 D#4:1 C#4:1|C4:3 r:1",t(20),.82,.46,-.1,.4); zbor(s,V,t(20),(.2,.5),.15,56,fraza=2,morph=(0,.3)); pads(s,V[2:],t(22),(.25,.45),'str',.08,61,bas=False,siroko=True)
    # 27–30 vstávajú: rad za radom
    G=chords('C#m Bb Gm A'); beat(s,'snare','o.ggo.ggo.ggo.ggo.goo.goo.goo.goxoxoxoxoxoxoxoxoXxXxXxXxXXXXrrrr',t(26),4,.44,.1); beat(s,'taiko','X.......X.......X...X...X...X...X.X.X.X.X.X.X.X.XxXxXxXxXXXXXXXX',t(26),4,.54,ks=2,dyn=(.7,1.05)); osti(s,G,t(26),'AaaaAaaaAabaAcba',.18,35,.94,octs=(0,12),dyn=(.5,1.1)); sect(s,'bra',"C#3:4|D3:3 F3:1|G3:2 Bb3:2|A3:1 C#4:1 E4:2",t(26),(.5,1.),.18,octs=(0,-12)); zbor(s,G,t(26),(.5,1.),.18,58,fraza=4,morph=(.1,1)); tremolo(s,G,t(26),(.3,1.),.12,63); vykrik(s,G[2:],t(28),(0,1,2),.95,.13); rise(s,t(30),13,.45); s.stop(t(30)-.6,t(30),okrem=('rise',))
    # 31–38 motív celý, d mol
    hit(s,t(30),1.,0,'Dm'); sect(s,'bra',MOT,t(30),(.97,1.),.18,0,octs=(0,-12),akc=.3); sect(s,'str',MOT,t(30),.97,.13,12,octs=(0,12)); zbor(s,MC,t(30),(.88,1.),.21,61,fraza=4,morph=(.5,1)); sect(s,'tru',"r:2 D5:.5 D5:.5 F5:1|D5:1 r:3|r:2 D5:.5 D5:.5 G5:1|E5:1 C#5:1 A4:2|r:2 F5:.5 F5:.5 A5:1|F5:2 D5:2|E5:1 G5:1 E5:2|F5:.5 F5:.5 F5:1 D5:2",t(30),.95,.12,akc=.25); osti(s,MC,t(30),'AcbcAcbcAcbcAcdc',.14,38,.92,octs=(0,12)); legia(s,30,8,1.05); timp(s,MC,t(30),'X...x...X...x.xx',.34); hit(s,t(34),.65,0,'Dm'); beat(s,'cym','X'+'.'*31,t(30),12,.2,.2,.5)
    # 39–42 ešte vyššie, e mol
    E=trc(MC[4:],2); q=MOT.split('|',4)[4]; hit(s,t(38),.85,0,'Em'); sect(s,'bra',q,t(38),1.,.18,2,octs=(0,-12),akc=.3); sect(s,'str',q,t(38),1.,.14,14,octs=(0,12)); sect(s,'ah',q,t(38),1.,.19,14,octs=(0,),send=.5); zbor(s,E,t(38),1.,.19,62,fraza=4,morph=(.7,1)); osti(s,E,t(38),'AabAabAcAabAabCb',.16,38,.95,octs=(0,12)); utok(s,38,4,1.08); vykrik(s,E,t(38),(0,1.5),.96,.13); rohy(s,"E3:4|G3:4|F#3:4|E3:3 r:1",t(38),1.,.2); timp(s,E,t(38),'X...x...X...x.xx',.34)
    # 43–46 posledný rad drží, vracia sa k h mol
    R=chords('G Em F# F#'); hit(s,t(42),.7,0,'G'); sect(s,'bra',"G3:.5 G3:.5 G3:1 D4:2|E3:.5 E3:.5 E3:1 B3:2|F#3:.5 F#3:.5 F#3:1 C#4:1 A#3:1|F#3:3 r:1",t(42),1.,.19,octs=(0,-12),akc=.35); sect(s,'str',"B4:1 D5:1 G5:2|G5:1 E5:1 B4:2|A#4:1 C#5:1 F#5:1 E5:1|C#5:3 r:1",t(42),.97,.13,octs=(0,12)); osti(s,R[:3],t(42),'AaaaAabaAaaaBcba',.17,35,.95,octs=(0,12)); legia(s,42,3,1.05); vykrik(s,R[:3],t(42),(2,3),.98,.15); stab(s,R[:3],t(42),(0,),1.,.1); hit(s,t(45),.6,0,'F#'); fill(s,t(45),3.25,'mix',.52); s.stop(t(46)-.7,t(46))
