# created by Samuel 25.12.2026
# Janus, dve tváre: es mol proti Es dur v zúrivom 3/4, jeden takt = presne jedna sekunda na hodinách. Druhá polovica je zrkadlom prvej:
# úder – mol – dur – hádka tvárí – čas sa láme | nový čas – hádka s vymenenými stranami – dur odzadu – mol odzadu – úder
# Mólová téma je presná inverzia durovej okolo stredu C–G (dur sa tým mení na mol), druhá polovica ich hrá od konca. Zapísané v C.
from kniznica import *
META=dict(id='b_janus',nazov='Dve tváre času',druh='boss',akt=2,poradie=3)
BPM=180; TAKTY=72; METRUM=(3,4); DOZVUK=2.4; MIESTNOST='sien'
DUR="C4:1 E4:1 G4:1|A4:1.5 G4:.5 F4:1|G4:1 B4:1 D5:1|E5:2 C5:1|C5:1 E5:1 A4:1|F4:1 A4:1 D5:1|B4:1.5 C5:.5 D5:1|C5:3"
CD='C F G C Am Dm G C'.split(); CM='Cm Gm Fm Cm Eb Bb Fm Cm'.split()
TN='C C# D Eb E F F# G Ab A Bb B'.split()
def inv(t,o=0):  # prevráti melódiu hore nohami okolo stredu C4–G4, o = posun v poltónoch
    def f(w): n,d=w.split(':'); m=127-midi(n)+o if n!='r' else 0; return (TN[m%12]+str(m//12-1) if m else 'r')+':'+d
    return '|'.join(' '.join(f(w) for w in q.split()) for q in t.split('|'))
def spat(t): return '|'.join(' '.join(q.split()[::-1]) for q in t.split('|')[::-1])  # od konca
def cast(t,a,b): return '|'.join(t.split('|')[a:b])
MOL=inv(DUR,12)
def hodiny(s,a,n,g=1,z=1):  # tik vľavo, tak vpravo; v druhej polovici naopak
    b=s.t(a); beat(s,'tick','X...........o...........',b,n,.5*g,.5*z,.3,hum=1); beat(s,'pal','............x...........',b,n,.4*g,-.5*z,.3,hum=1)
def tanec(s,a,n,g=1,k=0):  # zúrivý valčík: ťažká prvá, každý druhý takt dve proti trom
    b=s.t(a); beat(s,'taiko',('X...x...x...X.....X.....','X...x.x.X.x.X..x..X..x.x','X.x.x.x.X.xxX..X..X..Xxx')[k],b,n,.5*g,ks=2,vyplet=4); beat(s,'snare',('....x...x.......X.....x.','....X...X.g...x.X...X.xr','..x.X.x.X.xg..x.X.x.X.rr')[k],b,n,.4*g,.12); beat(s,'tom','..x...x...x...x.x...x.xx',b,n,.32*g,-.35)
def zloz(s):
    s.tonina(3); t=s.t; s.mix.update(tick=1.5,pal=1.6,snare=1.4); D=chords('C F Cm Gm G C Fm Cm'); MR=spat(MOL); DR=spat(DUR); CMR=CM[::-1]; CDR=CD[::-1]
    # 1–4 hodiny odbijú: mol, dur
    hit(s,0,.95,0,'Cm'); vykrik(s,chords('Cm C Fm G'),0,(0,),.98,.16); nota(s,'zvon',"C4:3 E4:3 F4:3 D4:3",0,.5,.9,-.2,.5,dur=4.); sect(s,'bra',"C3:2 G3:1|C3:2 E3:1|F3:1 Ab3:1 C4:1|B3:2 G3:1",0,.95,.18,octs=(0,-12),akc=.35); osti(s,chords('Cm C Fm G'),0,'AbcbAb',.16,39,.88,step=.5,octs=(0,12)); hodiny(s,0,4,1.1); tanec(s,0,3,.9,0); fill(s,t(3)+1,2,'mix',.48)
    # 5–12 tvár, čo hľadí späť: mol
    hit(s,t(4),.75,0,'Cm'); sect(s,'bra',MOL,t(4),(.88,.95),.18,-12,octs=(0,-12),akc=.3); sect(s,'hrn',MOL,t(4),.88,.13,-12,akc=.25); osti(s,CM,t(4),'AabAcb',.17,39,.88,step=.5,octs=(0,12)); hodiny(s,4,8); tanec(s,4,8,1,0); stab(s,CM,t(4),(1,2),.85,.07); sect(s,'str',"r:3|r:3|r:3|r:3|G5:3|F5:3|Ab5:1.5 G5:.5 F5:1|Eb5:3",t(4),(.7,.92),.13,octs=(0,12))
    # 13–20 tvár, čo hľadí vpred: dur
    rev(s,t(12),3,.32); hit(s,t(12),.75,0,'C'); sect(s,'tru',DUR,t(12),(.88,.96),.15,akc=.2); sect(s,'str',DUR,t(12),.9,.14,12,octs=(0,)); sect(s,'hrn',"G3:3|C4:3|B3:3|G3:2 E4:1|E4:3|D4:3|D4:3|E4:3",t(12),.85,.15); zbor(s,CD,t(12),(.6,.85),.17,60,fraza=2,morph=(.3,1)); osti(s,CD,t(12),'AbcbAb',.15,39,.84,step=.5); hodiny(s,12,8); tanec(s,12,8,.97,1); timp(s,CD,t(12),'X.......x.x.',.32)
    # 21–28 hádka: dur vľavo, mol vpravo, po dvoch taktoch
    hit(s,t(20),.75,0,'C')
    for a,z in((20,-1),(44,1)):
        g=1 if a==20 else 1.06; v=.92 if a==20 else .98
        for q in(0,2): sect(s,'tru',cast(DUR,q,q+2),t(a+2*q),v,.17,p=.5*z,akc=.3); sect(s,'str',cast(DUR,q,q+2),t(a+2*q),v,.13,12,p=.5*z); sect(s,'bra',cast(MOL,q,q+2),t(a+2*q+2),v,.18,-12,octs=(0,-12),p=-.5*z,akc=.35,bus='2'); sect(s,'oh',cast(MOL,q,q+2),t(a+2*q+2),v,.2,p=-.4*z,octs=(0,-12),morph=(.4,1)); hit(s,t(a+2*q+2),.5*g,0,None,False)
        osti(s,D,t(a),'AabAcbAcbAbd',.17,39,.9,step=.5,octs=(0,12)); tanec(s,a,8,g,1 if a==20 else 2); vykrik(s,D,t(a),(2,),v,.12)
        timp(s,D,t(a),'X.......x.x.',.32)
    hodiny(s,20,8)
    # 29–32 čas sa láme: seky rednú
    F_=chords('Cm Ab Fm G'); [(hit(s,t(28+i),.75-.12*i,0,F_[i],i<2),nota(s,'zvon',x,t(28+i),.45,.85,-.2,.55,dur=4.)) for i,x in enumerate(("C4:3","Ab3:3","F4:3","G3:3"))]; osti(s,F_,t(28),'AabAcb',.17,39,.9,step=.5,octs=(0,12),dyn=(1.,.35)); sect(s,'str',"G5:3|Eb5:3|C5:3|B4:2 r:1",t(28),(.9,.4),.13,octs=(0,12)); beat(s,'taiko','X.xxX.X.x.X.X...x...x...X.......x...X...........',t(28),4,.5,dyn=(1.,.65),ks=2); hodiny(s,28,4,1.1)
    # 33–36 hracia skrinka v mol | 37–40 tá istá odrazená v dur (stred zrkadla)
    raz(s,'tam',t(32),.35,.7,-.2,.65); hodiny(s,32,4,1.5); hodiny(s,36,4,1.5,-1); nota(s,'glo',cast(MOL,0,4),t(32),.34,.6,-.35,.5); arp(s,CM[:4],t(32),'0.2.1.','pizz',.36,48,.5,.3,.55); sing(s,'cel',"C3:3|Bb2:3|Ab2:3|G2:3",t(32),.55,.28,.1,.5); nota(s,'glo',cast(DUR,0,4),t(36),.34,.6,.35,.5,12); arp(s,CD[:4],t(36),'0.2.1.','pizz',.36,48,.5,-.3,.6); sing(s,'flu',"G4:3|C5:3|D5:3|G5:2 E5:1",t(36),.6,.28,.1,.5); pads(s,CM[:4]+CD[:4],t(32),(.25,.45),'str',.09,60,siroko=True); beat(s,'odaiko','X...........',t(32),8,.34,0,.45,dyn=(.55,.85))
    # 41–44 seky hustnú (zrkadlo taktov 29–32)
    G=chords('G Fm Ab G7'); beat(s,'taiko','X...........X.......x...X...x.x.X.x.X.X.XxXxXXXX',t(40),4,.5,dyn=(.7,1.05),ks=2); beat(s,'snare','g...g...g...o.g.o.g.o.g.x.o.x.o.x.o.XxXxXxXxrrrr',t(40),4,.42); osti(s,G,t(40),'AabAcb',.17,39,.92,step=.5,octs=(0,12),dyn=(.5,1.1)); tremolo(s,G,t(40),(.3,1.),.13,61); sect(s,'bra',"G3:3|Ab3:2 C4:1|C4:2 Eb4:1|D4:1 F4:1 B3:1",t(40),(.5,1.),.17,octs=(0,-12)); hodiny(s,40,4,1.2,-1); rise(s,t(44),10,.42); s.stop(t(44)-.7,t(44),okrem=('rise','tick'))
    # 45–52 hádka s vymenenými stranami (noty hore v slučke)
    hit(s,t(44),.95,0,'C'); hodiny(s,44,8,1,-1); beat(s,'cym','X.......................',t(44),8,.2,.2,.5)
    # 53–60 dur od konca, plný zbor
    hit(s,t(52),1.,0,'C'); sect(s,'tru',DR,t(52),(.95,1.),.16,akc=.2); sect(s,'str',DR,t(52),.96,.14,12,octs=(0,12)); sect(s,'ah',DR,t(52),(.95,1.),.22,octs=(0,12),morph=(.5,1),send=.5); sect(s,'bra',"C3:3|G3:2 F3:1|D3:3|A3:2 G3:1|C3:3|G3:2 F3:1|F3:3|C3:2 G3:1",t(52),.95,.17,octs=(0,-12),akc=.3); zbor(s,CDR,t(52),.9,.14,57,fraza=4,morph=(.5,1),zeny=False); osti(s,CDR,t(52),'AbcbAb',.15,39,.9,step=.5,octs=(0,12)); hodiny(s,52,8,1,-1); tanec(s,52,8,1.05,1); timp(s,CDR,t(52),'X.......x.x.',.34); beat(s,'cym','X.......................',t(52),8,.2,.2,.5)
    # 61–68 mol od konca, najtvrdšie
    hit(s,t(60),1.,0,'Cm'); sect(s,'bra',MR,t(60),1.,.2,-12,octs=(0,-12),akc=.38); sect(s,'hrn',MR,t(60),.97,.15,-12,akc=.3); sect(s,'ah',MR,t(60),1.,.2,octs=(0,),morph=(.7,1),send=.45); sect(s,'str',"Eb5:3|F5:2 Ab5:1|F5:3|G5:3|Eb5:2 G5:1|F5:1.5 G5:.5 Ab5:1|G5:2 D5:1|Eb5:3",t(60),.97,.14,octs=(0,12)); osti(s,CMR,t(60),'AabAcb',.17,39,.95,step=.5,octs=(0,12)); hodiny(s,60,8,1,-1); tanec(s,60,8,1.1,2); stab(s,CMR,t(60),(1,2),.95,.08); timp(s,CMR,t(60),'X...x...x.x.',.34); vykrik(s,CMR[4:],t(64),(1,2),.96,.13)
    # 69–72 úder: dur, mol a späť na začiatok
    R=chords('C Cm Ab G'); hit(s,t(68),.7,0,'C'); sect(s,'bra',"E3:1 G3:1 C4:1|Eb3:1 G3:1 C4:1|C4:1 Ab3:1 Eb3:1|D3:1 G3:1 r:1",t(68),1.,.19,octs=(0,-12),akc=.4); nota(s,'zvon',"C4:3 G4:3 Eb4:3 D4:3",t(68),.45,.9,.2,.5,dur=4.); osti(s,R,t(68),'AabAcb',.17,39,.94,step=.5,octs=(0,12)); vykrik(s,R[:3],t(68),(0,2),.97,.15); tanec(s,68,3,1.03,1); hodiny(s,68,4,1.1,-1); fill(s,t(71),2.3,'mix',.5); rise(s,t(72),5,.28); s.stop(t(72)-.55,t(72),okrem=('rise','tick','pal'))
