# created by Samuel 26.12.2026
# Vulkán, kováč skazy: f mol, stroj na nákove. Kladivá -> riff bucharov -> pracovná pieseň -> v peci (láva, mechy) -> stroj sa roztáča -> pieseň v plnom žiari -> stroj sa zadrhne
from kniznica import *
META=dict(id='b_vulcan',nazov='Kováč skazy',druh='boss',akt=2,poradie=1)
BPM=132; TAKTY=38; METRUM=(4,4); DOZVUK=2.2; MIESTNOST='sien'
RIF="F2:.5 F2:.5 Ab2:.5 F2:.5 C3:1 B2:1|F2:.5 F2:.5 Ab2:.5 Bb2:.5 C3:2|Gb2:.5 Gb2:.5 Bb2:.5 Gb2:.5 Db3:1 C3:1|F2:.5 F2:.5 Eb3:.5 C3:.5 Ab2:1 F2:1|Bb2:.5 Bb2:.5 Db3:.5 Bb2:.5 F3:1 E3:1|Gb2:.5 Gb2:.5 Bb2:.5 Db3:.5 Gb3:2|E3:1 G3:1 Bb3:1 G3:1|C3:3 r:1"
PIE="C4:1 F4:1 Ab4:2|Ab4:1 F4:1 Db4:2|Eb4:1 G4:1 Bb4:2|G4:3 E4:1|F4:1 Bb4:1 Db5:2|Db5:1 Bb4:1 Gb4:2|E4:1 G4:1 C5:1 Bb4:1|Ab4:1 G4:1 F4:2"
def stroj(s,a,n,g=1,iskry=True):  # piesty: nákova, buchar, reťaz; každý má svoj presný krok
    b=s.t(a); beat(s,'anv','X..xX.x.X..xX.xx',b,n,.42*g,.3,hum=2); beat(s,'taiko','X...X...X...X.X.',b,n,.55*g,ks=2,hum=3); beat(s,'bum','X.......X.......',b,n,.4*g,hum=2); beat(s,'snare','..x...x...x...xr',b,n,.38*g,-.1,hum=3)
    if iskry: beat(s,'retaz','......x.......X.',b,n,.3*g,-.5); beat(s,'tick','xgogxgogxgogxgog',b,n,.3*g,.55,hum=1)
def zloz(s):
    A=chords('Fm Fm Gb Fm Bbm Gb C7 C'); B=chords('Fm Db Eb C Bbm Gb C7 Fm'); t=s.t
    s.mix.update(anv=1.8,snare=1.3,retaz=1.4)
    # 1–4 kladivá: prázdna kvinta, nákova, stroj naskočí
    hit(s,0,1.,0,'Fm'); [raz(s,'anv',q,.6,1.,.25*(-1)**i,.4) for i,q in enumerate((0,1,2,2.5,3))]; stab(s,chords('Fm Fm Gb C'),0,(0,1),1.,.13); osti(s,chords('Fm Fm Gb C'),0,'AAaaAAaaAAaaAAaa',.19,34,.92,octs=(0,12)); stroj(s,1,3,.95); amb(s,'ohen',0,16,.14); dron(s,29,0,16,.1,.5); roll(s,'C',t(2),7.6,.35); fill(s,t(3)+2,2,'taiko',.5); s.stop(t(4)-.45,t(4))
    # 5–12 riff bucharov
    hit(s,t(4),.8,0,'Fm'); sect(s,'bra',RIF,t(4),(.9,.98),.2,octs=(0,12),akc=.4); sect(s,'cel',RIF,t(4),.92,.13,12,octs=(0,),akc=.35); osti(s,A,t(4),'AAaaAAaaAAaaAAba',.17,34,.9,octs=(0,12)); stroj(s,4,8); stab(s,A[4:],t(8),(1.5,3.5),.9,.09); vykrik(s,A[4:],t(8),(3.5,),.9,.14); sect(s,'tru',"r:4|r:2.5 F5:.5 Eb5:.5 C5:.5|r:4|r:2.5 Ab4:.5 C5:.5 F5:.5|r:4|r:2.5 Db5:.5 Bb4:.5 Gb4:.5|r:4|C5:1 E5:1 G5:1 r:1",t(4),.9,.12,akc=.3); fill(s,t(11)+2,2,'tom',.45)
    # 13–20 pracovná pieseň: mužský zbor a rohy
    hit(s,t(12),.75,0,'Fm'); sect(s,'oh',PIE,t(12),(.9,.98),.23,octs=(0,-12),send=.45,morph=(.2,.7)); sect(s,'hrn',PIE,t(12),.92,.19,hr=.7); sect(s,'str',PIE,t(12),.85,.11,12,octs=(0,)); sect(s,'bra',"F3:2 C3:2|Db3:2 F3:2|Eb3:2 G3:2|C3:2 G3:2|Bb2:2 F3:2|Gb3:2 Db3:2|C3:2 E3:2|F3:2 C3:2",t(12),.88,.14,octs=(0,-12),bus='h'); osti(s,B,t(12),'AAaaBBaaAAaaBBaa',.14,34,.85,octs=(0,12)); stroj(s,12,8,.95); timp(s,B,t(12),'X...x...X...x...',.32); pads(s,B[4:],t(16),.6,'str',.08,60,bas=False,siroko=True)
    # 21–26 v peci: láva duní, mechy dýchajú, jedno kladivo ďaleko
    V=chords('Fm Fm Db Db Bbm C'); s.stop(t(20)-.4,t(20)); raz(s,'imp',t(20),.9,.9,send=.6); raz(s,'anv',t(20),.5,.9,.2,.65); amb(s,'ohen',t(20),24,.3); dron(s,29,t(20),24,.18,.5); roll(s,'F',t(20),23,.2,v=(.25,.5),k='odaiko'); [rise(s,t(20+i)+3.5,2.5,.22) for i in range(6)]; beat(s,'anv','....x...........',t(20),6,.3,.4,.65); beat(s,'retaz','............o...',t(20),6,.28,-.4,.5); sing(s,'cel',"C3:1 F3:1 Ab3:2|G3:1 Ab3:.5 G3:.5 F3:2|F3:1 Ab3:1 Db4:2|C4:1 Bb3:1 Ab3:2|Bb3:1 Ab3:.5 Bb3:.5 Db4:2|C4:1 Bb3:1 G3:2",t(20),.8,.44,-.1,.4); zbor(s,V,t(20),(.2,.45),.15,53,fraza=2,morph=(0,.1),zeny=False)
    # 27–30 stroj sa roztáča: každý takt dvakrát rýchlejšie
    G=chords('Db Eb C C7'); beat(s,'anv','X.......X.......X...X...X...X...X.X.X.X.X.X.X.X.XXXXXXXXXXXXXXXX',t(26),4,.45,.25,hum=2,dyn=(.75,1.)); beat(s,'taiko','X.......X.......X...X...X...X...X.X.X.X.X.X.X.X.XXXXXXXXXXXXXXXX',t(26),4,.53,ks=2,hum=3,dyn=(.7,1.05)); beat(s,'snare','................o...o...o...o...x.x.x.x.x.x.x.x.xxxxxxxxXXXXrrrr',t(26),4,.43); osti(s,G,t(26),'A...a...A...a...A.a.A.a.A.a.A.a.AaaaAaaaAaaaAaaaAAAABBBBCCCCDDDD',.19,34,.95,octs=(0,12),dyn=(.7,1.1)); sect(s,'bra',"Db3:4|Eb3:4|E3:2 G3:2|Bb3:2 C4:1 E4:1",t(26),(.5,1.),.18,octs=(0,-12)); tremolo(s,G,t(26),(.3,1.),.12,61); rise(s,t(30),14,.45); s.stop(t(30)-.6,t(30),okrem=('rise',))
    # 31–37 pieseň v plnom žiari, trúbky sršia iskry
    hit(s,t(30),1.,0,'Fm'); P7=PIE.rsplit('|',1)[0]; sect(s,'bra',P7,t(30),1.,.18,octs=(0,-12),akc=.35); sect(s,'str',P7,t(30),.97,.14,12,octs=(0,12)); sect(s,'ah',P7,t(30),1.,.2,octs=(0,12),send=.45); zbor(s,B[:7],t(30),(.88,1.),.17,60,fraza=4,morph=(.5,1)); sect(s,'tru',"r:2 C5:.5 C5:.5 F5:1|Db5:1 r:1 F5:.5 F5:.5 Ab5:1|G5:1 r:1 Eb5:.5 Eb5:.5 G5:1|E5:1.5 r:.5 C5:.5 C5:.5 E5:1|F5:1 r:1 Bb4:.5 Db5:.5 F5:1|Gb5:1 r:1 Db5:.5 Db5:.5 Bb4:1|C5:1 E5:1 G5:2",t(30),.95,.12,akc=.3); osti(s,B[:7],t(30),'AAaaBBaaAAaaCCbb',.16,34,.94,octs=(0,12)); stroj(s,30,7,1.06); timp(s,B[:7],t(30),'X...x...X...x.xx',.35); vykrik(s,B[4:7],t(34),(1.5,3.5),.95,.13); hit(s,t(34),.7,0,'Bbm'); beat(s,'cym','X'+'.'*31,t(30),6,.2,.2,.5)
    # 38 stroj sa zadrhne: tri údery, para, ticho
    stab(s,['C'],t(37),(0,.75,1.5),1.,.16); vykrik(s,['C'],t(37),(0,.75,1.5),1.,.17); [(raz(s,'anv',t(37)+q,.6,1.,.2),raz(s,'taiko',t(37)+q,.6,1.),raz(s,'snare',t(37)+q,.5,1.)) for q in(0,.75,1.5)]; hit(s,t(37),.6,0,'C'); s.put(swell(1.3,1800,9000)[:,::-1],t(37)+1.6,'rise',.4,.2,.5); rev(s,t(38),2,.3); s.stop(t(37)+2.1,t(38),okrem=('rev','rise'))
