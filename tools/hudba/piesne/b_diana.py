# created by Samuel 25.12.2026
# Diana, lovkyňa pod mesiacom: a mol v rýchlom 6/8. Poľovnícke rohy -> štvanica -> bežiaca flauta a šípy harfy -> mesačná čistina -> kruh sa zatvára -> štvanica o tón vyššie s flautou nad rohmi -> salva šípov proti rytmu
from kniznica import *
META=dict(id='b_diana',nazov='Mesačná štvanica',druh='boss',akt=2,poradie=2)
BPM=192; TAKTY=76; METRUM=(6,8); DOZVUK=2.3; MIESTNOST='vonku'
LOV="A3:1 A3:.5 E4:1.5|A4:1 G4:.5 E4:1.5|F4:1 F4:.5 A4:1 C5:.5|B4:1.5 G4:1.5|A4:1 B4:.5 C5:1 A4:.5|G4:1 E4:.5 C4:1.5|D4:1 F4:.5 A4:1 F4:.5|E4:1.5 G#4:1.5"   # rohy
BEH="E5:.5 A5:.5 B5:.5 C6:1 A5:.5|B5:.5 A5:.5 G5:.5 D5:1 r:.5|C5:.5 F5:.5 G5:.5 A5:1 F5:.5|G5:.5 F5:.5 E5:.5 C5:1 r:.5|D5:.5 F5:.5 A5:.5 D5:.5 F5:.5 A5:.5|C6:1 B5:.5 A5:1 E5:.5|F5:.5 E5:.5 F5:.5 A5:.5 G5:.5 F5:.5|E5:1 G#5:.5 B5:1 r:.5"   # flauta
BEL="E5:.5 A5:.5 B5:.5 C6:1 A5:.5|E5:.5 C5:.5 A4:.5 E5:1 r:.5|C5:.5 F5:.5 G5:.5 A5:1 F5:.5|B5:.5 A5:.5 G5:.5 D5:1 r:.5|C5:.5 E5:.5 A5:.5 C6:1 A5:.5|G5:.5 F5:.5 E5:.5 C5:1 r:.5|D5:.5 F5:.5 A5:.5 D5:.5 F5:.5 A5:.5|B5:1 G#5:.5 E5:1 r:.5"   # tá istá flauta na akordoch lovu
def cval(s,a,n,g=1,k=1):  # cval: osminy s ťažkou prvou a štvrtou
    b=s.t(a); beat(s,'taiko',('X..x..X..x.x','X.xX.xX.xXxx')[k],b,n,.48*g,step=.5,ks=2,vyplet=4); beat(s,'ram','X.xx.xX.xx.x',b,n,.38*g,.35,step=.5); beat(s,'snare',('...x.....x.g','...X.g...X.r')[k],b,n,.38*g,-.15,step=.5)
    if k: beat(s,'tom','..x..x..x.xx',b,n,.32*g,-.4,step=.5)
def sip(s,b,c,p=1):  # šíp: harfa preletí naprieč a zabodne sa
    T=tones(trc([c],s.tr)[0],57,9)
    for i,m in enumerate(T): s.put(pluck(m,.45+.05*i,1.6,'harfa',s.rr('harfa')),b-.9+.1*i,'harfa',.3,p*(-.7+.17*i),.35)
    raz(s,'drevo',b,.32,.8,p*.6,.35)
def zloz(s):
    A=chords('Am*2 F G Am C Dm E'); B=chords('Am G F C Dm Am F E'); t=s.t; s.mix.update(snare=1.6,ram=1.1,drevo=1.6,hrnm=.8)
    # 1–4 rohy cez údolie
    hit(s,0,.9,0,'Am'); sect(s,'hrn',"A3:1 A3:.5 E4:1.5|A4:1 E4:.5 A4:1.5|r:1.5 E4:1 A4:.5|B4:1.5 G#4:1.5",0,.95,.2,octs=(0,),akc=.3); sect(s,'hrn',"r:1.5 A3:1 A3:.5|E4:1.5 C4:1.5|A4:1 E4:.5 C4:1.5|E4:3",0,.8,.13,p=.6,send=.6,bus='2',akc=.3); osti(s,chords('Am*3 E'),0,'AbcAbc',.16,45,.85,step=.5,octs=(0,12)); cval(s,0,3,.9,0); gliss(s,'Am',0,1.4,.2,45,16); fill(s,t(3),3,'tom',.45); rev(s,t(4),2.5,.3)
    # 5–12 štvanica: rohy
    hit(s,t(4),.7); sect(s,'hrn',LOV,t(4),(.88,.95),.22,akc=.3); sect(s,'cel',"A2:3|C3:3|F3:1.5 C3:1.5|G2:3|A2:1.5 E3:1.5|C3:3|D3:1.5 F3:1.5|E3:3",t(4),.82,.13,p=.3); osti(s,A,t(4),'AbcAbd',.16,45,.85,step=.5,octs=(0,12)); cval(s,4,8,.95,0); [sip(s,t(q),c,p) for q,c,p in((7,'G',1),(11,'E',-1))]
    # 13–20 svorka sa pridá: trombóny a zbor lovkýň
    hit(s,t(12),.75,0,'Am'); sect(s,'hrn',LOV,t(12),.94,.19,akc=.3); sect(s,'bra',LOV,t(12),(.88,.96),.17,-12,octs=(0,),akc=.35); sect(s,'ah',"E5:3|C5:1.5 E5:1.5|F5:3|D5:3|E5:1.5 A5:1.5|G5:3|F5:3|E5:1.5 D5:1.5",t(12),(.75,.92),.18,morph=(.3,1),send=.5); osti(s,A,t(12),'AabAcb',.17,45,.88,step=.5,octs=(0,12)); cval(s,12,8,1,1); timp(s,A,t(12),'X.....x...x.',.32); vykrik(s,A,t(12),(1.5,),.85,.1); fill(s,t(19)+1,2,'tom',.42)
    # 21–28 flauta beží sama lesom, šípy okolo nej
    raz(s,'imp',t(20),.55,.75,send=.5); sing(s,'flu',BEH,t(20),.85,.4,-.05,.35); arp(s,B,t(20),'024135','harfa',.28,52,.5,.35,.55); osti(s,B,t(20),'A.bA.b',.24,45,.75,step=.5,kind='pizz',octs=(0,)); beat(s,'ram','X.xx.xX.xx.x',t(20),8,.36,.2,step=.5); beat(s,'pal','.x..x..x.xx.',t(20),8,.24,-.45,step=.5); [sip(s,t(q),c,p) for q,c,p in((21,'G',1),(23,'C',-1),(25,'Am',1),(27,'E',-1))]
    # 29–36 beží rýchlejšie, prenasledovatelia odpovedajú
    hit(s,t(28),.5,0,None,False); sing(s,'flu',BEH,t(28),.95,.38,-.05,.35); sect(s,'str',BEH,t(28),(.8,.92),.13,akc=.2); sect(s,'hrn',"r:3|D4:.5 D4:.5 G4:.5 B4:1.5|r:3|C4:.5 C4:.5 E4:.5 G4:1.5|A4:3|E4:1.5 A4:1.5|C5:3|B4:1.5 G#4:1.5",t(28),.92,.19,akc=.3); osti(s,B,t(28),'AbcAbc',.15,45,.85,step=.5,octs=(0,)); pads(s,B,t(28),(.45,.7),'str',.08,57); cval(s,28,8,.95,0); fill(s,t(35),2.5,'taiko',.42); s.stop(t(36)-.5,t(36))
    # 37–46 mesačná čistina
    raz(s,'imp',t(36),.6,.8,send=.6); raz(s,'tam',t(36),.35,.7,.2,.65); Q=chords('F*2 C*2 Dm*2 Am*2 E*2'); arp(s,Q,t(36),'0.2.4.5.4.2.','harfa',.34,48,.25,.3,.5); sing(s,'hlas',"A4:3|C5:1.5 F5:1.5|E5:3|G4:3|A4:1.5 D5:1.5|F5:3|E5:3|C5:1.5 A4:1.5|G#4:3|B4:2 r:1",t(36),.65,.27,-.05,.6); pads(s,chords('F C Dm Am E'),t(36),(.3,.45),'str',.09,60,bl=6,siroko=True,bas=False); dron(s,33,t(36),24,.07,.35); amb(s,'cvrcky',t(36),29,.06); nota(s,'kry',"C6:6 G5:6 A5:6 E5:6",t(36),.16,.5,.4,.6); beat(s,'odaiko','X.....',t(36),10,.32,0,.5,step=.5,dyn=(.5,.8)); sect(s,'hrn',"r:3|r:3|r:3|C4:1 C4:.5 G4:1.5|r:3|r:3|r:3|A3:1 A3:.5 E4:1.5|r:3|r:3",t(36),.45,.14,p=-.5,send=.65,bus='2')
    # 47–52 kruh sa zatvára
    G=chords('Dm Dm F F F# F#'); beat(s,'taiko','X..X..X..X..X.xX.xX.xX.xXxxXxxXXXXXX',t(46),6,.5,step=.5,dyn=(.7,1.05),ks=2); beat(s,'snare','g..g..g.gg.go.oo.oo.oo.oxxxxxxXXXrrr',t(46),6,.4,step=.5); osti(s,G,t(46),'AabAcb',.17,42,.9,step=.5,octs=(0,12),dyn=(.6,1.1)); tremolo(s,G,t(46),(.35,1.),.13,62); sect(s,'hrn',"D4:1 D4:.5 A4:1.5|D4:1 D4:.5 A4:1.5|F4:1 F4:.5 C5:1.5|F4:1 F4:.5 C5:1.5|F#4:1 F#4:.5 A#4:1.5|C#5:3",t(46),(.65,1.),.2,akc=.3); sect(s,'bra',"D3:3|F3:3|F3:3|A3:3|F#3:3|A#3:3",t(46),(.5,1.),.16,octs=(0,-12)); vykrik(s,G[2:],t(48),(0,1.5),.9,.12); rise(s,t(52),10,.42); s.stop(t(52)-.6,t(52),okrem=('rise',))
    # 53–60 štvanica o tón vyššie, flauta a husle nad rohmi
    s.tonina(2); hit(s,t(52),1.,0,'Am'); sect(s,'hrn',LOV,t(52),.97,.2,akc=.3); sect(s,'bra',LOV,t(52),(.95,1.),.18,-12,octs=(0,),akc=.35); sect(s,'str',BEL,t(52),.95,.15,octs=(0,),akc=.2); sing(s,'flu',BEL,t(52),1.,.32,-.05,.35); osti(s,A,t(52),'AabAcb',.15,45,.9,step=.5); cval(s,52,8,1.06,1); timp(s,A,t(52),'X.....x...x.',.33); beat(s,'cym','X.......................',t(52),8,.2,.2,.5,step=.5)
    # 61–68 zbor lovkýň preberie široký spev, lov beží pod ním
    hit(s,t(60),.85,0,'Am'); sect(s,'ah',"E5:3|C5:1.5 E5:1.5|F5:3|D5:3|E5:1.5 A5:1.5|G5:3|F5:3|E5:1.5 G#5:1.5",t(60),(.95,1.),.23,octs=(0,-12),morph=(.5,1),send=.5); sect(s,'tru',"E5:3|C5:1.5 E5:1.5|F5:3|D5:3|E5:1.5 A5:1.5|G5:3|F5:3|E5:1.5 G#5:1.5",t(60),.93,.13); sect(s,'bra',LOV,t(60),1.,.18,-12,octs=(0,-12),akc=.35); sect(s,'hrn',LOV,t(60),.97,.16,akc=.3); osti(s,A,t(60),'AabAcb',.16,45,.93,step=.5,octs=(0,12)); cval(s,60,8,1.1,1); vykrik(s,A,t(60),(1.5,),.93,.13); timp(s,A,t(60),'X.....X..x.x',.34); beat(s,'cym','X.......................',t(60),8,.2,.2,.5,step=.5)
    # 69–76 salva: tri proti dvom, vracia sa k volaniu rohov
    s.tonina(0); R=chords('Bm*2 G*2 F*2 E*2'); hit(s,t(68),.7,0,'Bm'); stab(s,R[:7],t(68),(0,1,2),.95,.1); osti(s,R,t(68),'AbcAbd',.17,42,.93,step=.5,octs=(0,12)); beat(s,'taiko','X.X.X.X.xX.x',t(68),7,.5,step=.5,ks=2); beat(s,'snare','..X..X..X.xr',t(68),7,.38,.1,step=.5); sect(s,'hrn',"B3:1 D4:1 F#4:1|B4:3|G4:1 B4:1 D5:1|B4:3|C4:1 F4:1 A4:1|C5:3|B4:1 G#4:1 E4:1|B3:2 r:1",t(68),.97,.2,akc=.3); vykrik(s,R[:6],t(68),(0,),.93,.13); [sip(s,t(q),c,p) for q,c,p in((69,'Bm',1),(71,'G',-1),(73,'F',1),(75,'E',-1))]; fill(s,t(75),2.4,'mix',.48); rise(s,t(76),5,.3); s.stop(t(76)-.5,t(76),okrem=('rise','harfa'))
