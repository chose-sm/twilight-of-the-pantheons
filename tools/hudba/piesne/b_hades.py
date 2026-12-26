# created by Samuel 25.12.2026
# Hádes: b mol, 88 úderov, obrovské pomalé kroky a pod nimi bubny v dvojnásobnom tempe. Zvony -> kroky -> zbor tieňov -> Orfeova spomienka (hlas a lýra) -> zem sa otvára -> kráľ na tróne
from kniznica import *
META=dict(id='b_hades',nazov='Kráľ podsvetia',druh='boss',akt=1,poradie=4)
BPM=88; TAKTY=26; METRUM=(4,4); DOZVUK=2.8; MIESTNOST='jaskyna'
KROK="Bb2:2 F3:1.5 Gb3:.5|F3:2 Db3:2|Eb3:1.5 F3:.5 Gb3:1 Eb3:1|F3:3 A2:1"; TRON="Bb2:2 F3:1.5 Gb3:.5|Gb3:2 Bb3:2|B3:1.5 Bb3:.5 Gb3:1 Eb3:1|F3:2 A3:1 C4:1"
TIEN="Bb4:2 Db5:2|Ab4:3 F4:1|Gb4:1.5 Ab4:.5 Bb4:2|A4:2 C5:2"
def kone(s,a,n,g=1,k=0):  # záprah čiernych koní: dvojnásobné tempo
    b=s.t(a); beat(s,'taiko',('X.xxx.xxX.xxx.xx','X.xxX.xxX.xxXxxx','XxxxX.xxXxxxXxXx')[k],b,n,.44*g,ks=1+(k>0),hum=5); beat(s,'snare',('..x...x...x...xg','..X...X...X...Xr','..X..xX...X..xXr')[k],b,n,.38*g,.15); beat(s,'tom','.x.x.x.x.x.x.xx.',b,n,.26*g,-.35)
    beat(s,'odaiko','X.......X.......',b,n,.42*g); beat(s,'retaz','X.......o.......',b,n,.32*g,.45)
def zvony(s,b,x,g=.42): nota(s,'zvon',x,b,g,.85,-.2,.55,dur=5.)
def zloz(s):
    A=chords('Bbm*2 Ebm F'); T=chords('Bbm Gb B F'); C=chords('Gb Db Ebm F'); t=s.t; s.mix.update(retaz=1.4,snare=1.5)
    # 1–2 brána: zvony, reťaze, najhlbší zbor
    hit(s,0,1.,0,'Bbm'); raz(s,'tam',0,.45,.95,.2,.6); vykrik(s,['Bbm'],0,(0,),1.,.18); zvony(s,0,"Bb3:2 F3:2|B3:2 Gb3:2",.5); sect(s,'bra',"Bb2:3 A2:1|B2:3 A2:1",0,(.92,.8),.17,octs=(0,-12)); zbor(s,chords('Bbm B'),0,(.8,.6),.2,53,fraza=1,morph=(.6,.1)); kone(s,0,2,.75,0); fill(s,t(1)+2,2,'taiko',.42)
    # 3–6 kroky
    hit(s,t(2),.8,0,'Bbm'); sect(s,'bra',KROK,t(2),(.86,.94),.2,octs=(0,-12),akc=.3); osti(s,A,t(2),'AabaAabaAabaAacb',.15,34,.84,octs=(0,12)); kone(s,2,4,.95,0); stab(s,A,t(2),(0,2),.85,.08); vykrik(s,A,t(2),(1.5,3.5),.8,.1)
    # 7–10 trón, zbor spieva proti krokom
    hit(s,t(6),.75,0,'Bbm'); sect(s,'bra',TRON,t(6),(.9,.97),.19,octs=(0,-12),akc=.3); sect(s,'oh',"r:1 Db4:1 F4:2|Db4:1 Gb4:1 Bb4:2|r:1 Gb4:1 B4:2|A4:2 C5:2",t(6),(.75,.95),.22,octs=(0,-12),morph=(.2,.9),send=.5); osti(s,T,t(6),'AabaAabaAabcAacb',.16,34,.88,octs=(0,12)); kone(s,6,4,1.,1); zvony(s,t(6),"Bb3:4|Gb3:4|B3:4|A3:4",.4); fill(s,t(9)+2,2,'mix',.45)
    # 11–14 zbor tieňov nad pomalým pochodom
    rev(s,t(10),3,.35); hit(s,t(10),.75,0,'Gb'); sect(s,'str',TIEN,t(10),(.84,.94),.15,octs=(0,12)); sect(s,'ah',TIEN,t(10),(.8,.92),.2,morph=(.2,.9),octs=(0,-12),send=.5); sect(s,'hrn',"Gb3:2 Bb3:2|Ab3:2 F3:2|Eb3:2 Gb3:2|F3:2 A3:2",t(10),.85,.16); osti(s,C,t(10),'A.a.b.a.A.a.b.cb',.14,34,.8); kone(s,10,4,.88,0); timp(s,C,t(10),'X.......X...x.x.',.32)
    # 15–17 Orfeova spomienka
    raz(s,'imp',t(14),.7,.85,send=.6); raz(s,'tam',t(14),.4,.7,-.2,.65); Q=chords('Bbm Ebm F'); sing(s,'hlas',"F4:1 Bb4:1 Db5:2|C5:.5 Bb4:.5 Gb4:1 Bb4:2|A4:3 r:1",t(14),.68,.29,.05,.6); arp(s,Q,t(14),'0.2.4.3.5.4.3.2.','lyra',.34,46,.25,-.3,.5); pads(s,Q,t(14),.3,'mm',.1,53,bas=False); amb(s,'kvapky',t(14),11,.1,send=.6); beat(s,'odaiko','X.......x.......',t(14),3,.34,0,.5,dyn=(.55,.8)); dron(s,34,t(14),4,.07,.35)
    # 18–19 zem sa otvára
    G=chords('Gb F'); beat(s,'taiko','X.......X...X...X.X.X.X.XxXxXxXx'+'X.X.X.X.XxXxXxXxXXXXXXXXXXXXXXXX',t(17),2,.46,step=.125,dyn=(.7,1.05),ks=2,hum=3); beat(s,'snare','g.g.g.g.oooooooo'+'xxxxxxxxXXXXrrrr',t(17),2,.38); osti(s,G,t(17),'AaaaBaaaAaaaBacb',.17,34,.9,octs=(0,12),dyn=(.6,1.1)); tremolo(s,G,t(17),(.3,1.),.13,61); sect(s,'bra',"Gb3:2 Db3:1 Gb3:1|A3:1 C4:1 F4:2",t(17),(.55,1.),.18,octs=(0,-12)); sect(s,'oh',"Bb3:2 Db4:2|C4:2 F4:2",t(17),(.4,.95),.2,octs=(0,12),morph=(0,1)); rise(s,t(19),7,.45); s.stop(t(19)-.4,t(19),okrem=('rise',))
    # 20–25 kráľ na tróne: kroky v celom orchestri, plač huslí nad nimi
    M=chords('Bbm*2 Ebm F Bbm B'); hit(s,t(19),1.,0,'Bbm'); raz(s,'tam',t(19),.4,.95,-.2,.6); sect(s,'bra',KROK+"|Bb2:2 Db3:1 F3:1|B2:2 Eb3:1 Gb3:1",t(19),(.96,1.),.2,octs=(0,-12),akc=.35); L="Db5:2 C5:1 Bb4:1|F5:2 Db5:2|Eb5:1.5 Db5:.5 Bb4:2|C5:2 A4:2|Db5:1 Bb4:1 F5:2|Eb5:2 B4:1 F#5:1"; sect(s,'str',L,t(19),.95,.14,octs=(0,12)); sect(s,'tru',L,t(19),.9,.11); zbor(s,M,t(19),(.88,1.),.23,56,fraza=2,morph=(.4,1)); osti(s,M,t(19),'AabaAabaAabcAacb',.15,34,.92,octs=(0,12)); kone(s,19,3,1.05,1); kone(s,22,3,1.1,2); timp(s,M,t(19),'X...x...X...x.xx',.32); zvony(s,t(19),"Bb3:4|F3:4|Eb4:4|A3:4|Bb3:4|B3:4",.45); vykrik(s,M[4:],t(23),(1.5,3.5),.97,.15); hit(s,t(23),.7,0,'Bbm'); beat(s,'cym','X...............',t(19),6,.2,.2,.5)
    # 26 brána sa zatvára
    sect(s,'bra',"F3:2 C3:1 A2:1",t(25),.96,.19,octs=(0,-12),akc=.35); osti(s,['F'],t(25),'AabaAabaAabcdcba',.17,34,.92,octs=(0,12)); stab(s,['F'],t(25),(0,2),.95,.1); vykrik(s,['F'],t(25),(0,2),.97,.16); beat(s,'taiko','X.xxX.xxXxXxXXXX',t(25),1,.46,ks=2); fill(s,t(25)+2,1.5,'mix',.45); hit(s,t(25),.6); rise(s,t(26),4,.32); s.stop(t(26)-.35,t(26),okrem=('rise',))
