# created by Samuel 25.12.2026
# Anubis, strážca váh: h mol v 6/8. Zvony a zbor -> pochod mŕtvych -> chorál sa mení na bitku -> váženie srdca (mrazivé ticho) -> bitka a chorál spolu
from kniznica import *
META=dict(id='b_anubis',nazov='Váhy mŕtvych',druh='boss',akt=0,poradie=2)
BPM=174; TAKTY=66; METRUM=(6,8); DOZVUK=2.6; MIESTNOST='jaskyna'
CHO="B3:1.5 C4:1.5|B3:3|D4:1.5 C4:1 B3:.5|A#3:3|B3:1.5 D4:1.5|G4:1.5 F#4:1 E4:.5|C#4:1.5 B3:1 A#3:.5|B3:2.5 r:.5"
BIT="F#4:1 G4:.5 F#4:1 D4:.5|B4:2 A4:.5 G4:.5|A4:1 B4:.5 A4:1 F#4:.5|E4:3|G4:1 A4:.5 B4:1 G4:.5|D5:1.5 C#5:1 B4:.5|A#4:1 B4:.5 C#5:1 E5:.5|F#5:2.5 r:.5"
def sprievod(s,a,n,g=1): b=s.t(a); beat(s,'taiko','X.....X...x.',b,n,.52*g,ks=2); beat(s,'vojna','X...x.x...x.X...x.x.xxxx',b,n,.36*g,-.25); beat(s,'retaz','......X.....',b,n,.3*g,.4)
def bitka(s,a,n,g=1): b=s.t(a); beat(s,'taiko','X..x..X.x.x.X...X...X.xx',b,n,.52*g,ks=2,vyplet=4); beat(s,'snare','..g...X.g.g...g...X..gxr',b,n,.42*g,.1); beat(s,'tom','....x...x.xx',b,n,.36*g,.3); beat(s,'bendir','x.gxg.x.gxgx',b,n,.3*g,-.4)
def zloz(s):
    A=chords('Bm*2 G F# Bm Em F# Bm'); B=chords('Bm G D A Em Bm F# F#'); t=s.t
    # 1–4 rozsudok: zvon a výkrik
    hit(s,0,.95,0,'Bm'); vykrik(s,['Bm'],0,(0,),1.,.2); nota(s,'zvon',"B3:3|F#3:3|G3:3|F#3:3",0,.55,.95,-.15,.5,dur=5.); zbor(s,chords('Bm Bm G F#'),0,(.85,.95),.2,59,fraza=2,morph=(.2,.8)); sprievod(s,0,4,.9); dron(s,35,0,12,.12,.5); hit(s,t(2),.6,0,'G',False); fill(s,t(3)+1,2,'taiko',.5)
    # 5–12 pochod mŕtvych: mužský chorál
    hit(s,t(4),.7,0,'Bm'); sect(s,'oh',CHO,t(4),(.85,.95),.24,octs=(0,-12),send=.5,morph=(.1,.5)); sect(s,'cel',CHO,t(4),.75,.12,octs=(0,)); osti(s,A,t(4),'A.....a.b.a.',.18,35,.82,octs=(0,12)); sprievod(s,4,8); timp(s,A,t(4),'X.....x.....',.34); nota(s,'zvon',"r:3|F#4:3|r:3|C#4:3|r:3|E4:3|r:3|B3:3",t(4),.32,.7,.35,.55,dur=4.); pads(s,A,t(4),.45,'str',.06,59,bas=False)
    # 13–20 chorál vo zbroji: žeste, zbor kričí medzi slová
    rev(s,t(12),3,.3); hit(s,t(12),.8,0,'Bm'); sect(s,'bra',CHO,t(12),(.88,.98),.18,octs=(0,-12),akc=.3); sect(s,'oh',CHO,t(12),.95,.2,12,octs=(0,-12),send=.5,morph=(.3,1)); osti(s,A,t(12),'AabAabAabCba',.17,35,.88,octs=(0,12)); bitka(s,12,8); vykrik(s,A,t(12),(2.,),.88,.12); stab(s,A,t(12),(0,),.88,.08); sect(s,'str',"r:3|F#5:1.5 D5:1.5|G5:2 B5:1|C#5:3|F#5:3|G5:1.5 B5:1.5|F#5:2 E5:1|D5:3",t(12),.82,.1,octs=(0,)); fill(s,t(19)+1.5,1.5,'tom',.45)
    # 21–28 bitka: skákavá melódia sláčikov a trúbok
    hit(s,t(20),.8,0,'Bm'); sect(s,'str',BIT,t(20),(.88,.98),.14,octs=(0,12)); sect(s,'tru',BIT,t(20),(.82,.92),.11); sect(s,'hrn',"B3:1.5 D4:1.5|D4:3|F#3:1.5 A3:1.5|C#4:3|B3:3|F#3:1.5 B3:1.5|A#3:3|C#4:2.5 r:.5",t(20),.85,.14,bus='h'); osti(s,B,t(20),'AabAacAabCcb',.15,35,.85,octs=(0,12)); bitka(s,20,8); timp(s,B,t(20),'X.....X...x.',.32); zbor(s,B,t(20),(.55,.85),.15,59,fraza=4)
    # 29–32 rozťatie: dvojky proti trojkám
    R=chords('Bm C Bm F#'); hit(s,t(28),.75,0,'Bm'); stab(s,R,t(28),(0,1,2),.95,.12); vykrik(s,R,t(28),(0,1,2),.92,.14); beat(s,'taiko','X...X...X...',t(28),4,.56,ks=2); beat(s,'snare','..x...x...xr',t(28),4,.42); osti(s,R,t(28),'AacbAacbAacb',.18,35,.92,octs=(0,12)); sect(s,'bra',"B2:2 D3:1|C3:2 E3:1|D3:2 F#3:1|F#3:2.5 r:.5",t(28),.95,.16,octs=(0,-12)); s.stop(t(32)-.7,t(32))
    # 33–43 váženie srdca: pierko a tep
    V=chords('Bm Bm G G Em Em C C F# F# F#'); raz(s,'tam',t(32),.4,.8,send=.65); nota(s,'zvon',"B3:6 G3:6 E3:6 C4:6 F#3:6",t(32),.42,.7,-.2,.6,dur=5.5); beat(s,'odaiko','X..o........',t(32),11,.42,0,.4); beat(s,'tick','x.....o.....',t(32),11,.32,.45,.45,hum=1); arp(s,V,t(32),'4.2.0.','kry',.22,71,.5,.35,.5,send=.6); sing(s,'hlas',"r:3|F#4:1.5 G4:1.5|D5:3|B4:2.5 r:.5|G4:1.5 B4:1.5|E5:2 D5:1|C5:3|G4:2.5 r:.5|A#4:1.5 C#5:1.5|F#5:3|E5:1.5 C#5:1 r:.5",t(32),.72,.36,.05,.65); pads(s,V,t(32),(.22,.45),'str',.09,59,siroko=True); amb(s,'vietor',t(32),33,.08)
    # 44–48 miska klesá
    G=chords('Em Em G F# F#'); osti(s,G,t(43),'AabAabAabCba',.18,35,.9,octs=(0,12),dyn=(.5,1.1)); beat(s,'taiko','X.....X.....X.....X.....X..X..X..X..X.X.X.X.X.X.XXXXXXXXXXXX',t(43),5,.52,ks=2,dyn=(.65,1.05)); beat(s,'snare','g..g..g..g..g.gg.gg.gg.go.oo.oo.oo.oxoxoxoxoxoxoxxxxxxXXXXXX',t(43),5,.42,.1); sect(s,'oh',"E4:3|G4:3|B4:3|A#4:1.5 C#5:1.5|E5:1.5 F#5:1.5",t(43),(.5,1.),.2,octs=(0,-12),morph=(.2,1)); tremolo(s,G,t(43),(.3,1.),.11,64); vykrik(s,G[3:],t(46),(0,1,2),.95,.14); rise(s,t(48),12,.42); roll(s,'F#',t(45),8.3,.4); s.stop(t(48)-.6,t(48),okrem=('rise',))
    # 49–56 bitka naplno, zbor a žeste držia súd
    hit(s,t(48),1.,0,'Bm'); sect(s,'str',BIT,t(48),.97,.14,12,octs=(0,)); sect(s,'str',BIT,t(48),.95,.12,octs=(0,),bus='2'); sect(s,'tru',BIT,t(48),.95,.13); sect(s,'bra',"B2:1.5 F#3:1.5|G3:3|F#3:1.5 D3:1.5|C#3:3|E3:1.5 G3:1.5|F#3:3|C#3:1.5 E3:1.5|F#3:2.5 r:.5",t(48),.96,.17,octs=(0,-12),akc=.3); zbor(s,B,t(48),(.88,1.),.22,62,fraza=4,morph=(.5,1)); bitka(s,48,8,1.05); timp(s,B,t(48),'X.....X..x.x',.35); osti(s,B,t(48),'AcbAcbAcbDcb',.14,47,.85); nota(s,'zvon',"B3:6 A3:6 B3:6 F#4:6",t(48),.45,.9,.2,.5,dur=4.); beat(s,'cym','X...........'+'.'*36,t(48),8,.2,.2,.5)
    # 57–64 chorál všetkých hlasov ako rozsudok
    hit(s,t(56),.9,0,'Bm'); sect(s,'bra',CHO,t(56),1.,.18,octs=(0,-12),akc=.3); sect(s,'ah',CHO,t(56),1.,.22,12,octs=(0,-12),send=.5); sect(s,'str',"F#5:1.5 G5:1.5|D5:1.5 F#5:1.5|G5:3|F#5:3|F#5:1.5 D5:1.5|B5:3|A#5:1.5 F#5:1.5|D5:2.5 r:.5",t(56),.92,.11,octs=(0,)); osti(s,A,t(56),'AabAabAabCba',.17,35,.92,octs=(0,12)); bitka(s,56,8,1.05); vykrik(s,A,t(56),(2.,),.95,.14); stab(s,A,t(56),(0,),.95,.09); timp(s,A,t(56),'X.....X..x.x',.33)
    # 65–66 otočenie k prvému zvonu
    hit(s,t(64),.6,0,'F#'); stab(s,['F#','F#'],t(64),(0,1,2),.95,.11); fill(s,t(64),5.2,'mix',.48); osti(s,['F#'],t(64),'AaaBaaCccDcb',.17,35,.92,octs=(0,12)); rev(s,t(66),3,.35); s.stop(t(66)-.7,t(66),okrem=('rev',))
