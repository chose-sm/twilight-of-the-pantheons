# created by Samuel 25.12.2026
# Cesta na Olymp: lýra a flauta v rannom svetle, hlavný motív v lesných rohoch, zbor na vrchole. Boj: cval sláčikov a tympany
from kniznica import *
META=dict(id='z_grecko',nazov='Cesta na Olymp',druh='zona',akt=1,poradie=1)
BPM=80; TAKTY=24; METRUM=(4,4); DOZVUK=3.; MIESTNOST='chram'
def zloz(s):
    A=chords('Dm C Dm G Dm F C Dm'); B=chords('F C G Dm F C Am Dm'); al=A+B+MC; T=1/3*2
    amb(s,'vietor',0,96,.045); dron(s,38,0,34,.08,.35)
    # 1–8 lýra a flauta, 9–16 svetlo (dur), 17–24 motív naplno, koniec sa vráti k lýre
    arp(s,A,0,'024354','lyra',.34,50,T,-.3,.5,dyn=(.75,1)); arp(s,B,32,'024354','lyra',.36,50,T,-.3,.62); arp(s,B,32,'..7..6','harfa',.24,57,T,.4,.5); arp(s,MC,64,'024354','lyra',.34,50,T,-.3,.65,dyn=(1.05,.7)); brnk(s,'Dm',0,'kitara',.3,46,6,.6,p=.2); brnk(s,'F',32,'kitara',.32,46,7,.7,p=.2); gliss(s,'C7',62,2,.13,55)
    sing(s,'flu',"r:4|r:2 G4:1 C5:1|D5:2 A4:1 D5:1|E5:1.5 D5:.5 B4:2|F5:1 E5:.5 D5:.5 A4:2|C5:1.5 D5:.5 F5:2|E5:1 D5:.5 C5:.5 G4:1 C5:1|D5:3 r:1",0,.6,.22,.15,.5,ozd=.2)
    sing(s,'flu',"A5:2 F5:1 C5:1|G5:1.5 F5:.5 E5:2|D5:1 E5:.5 F5:.5 D5:1 B4:1|A4:3 r:1|A5:1 Bb5:.5 A5:.5 F5:2|G5:1 E5:1 C5:1 E5:1|E5:1.5 D5:.5 C5:1 B4:1|D5:3 r:1",32,.68,.22,.15,.5,ozd=.2); sect(s,'cel',"F3:3 G3:1|E3:3 C3:1|D3:2 G3:2|F3:2 A3:2|C4:3 A3:1|G3:2 E3:2|A3:3 G3:1|F3:4",32,.6,.12,p=.25,hr=.5)
    pads(s,A[2:],8,(.28,.4),'str',.08,55,bas=False); pads(s,B,32,(.48,.62),'str',.09,55,siroko=True); zbor(s,B,32,(.35,.5),.12,62,fraza=4,morph=(0,.6),muzi=False)
    rev(s,64,3,.18); pads(s,MC,64,(.75,.55),'str',.1,55,siroko=True); sect(s,'hrn',MOT,64,(.85,.6),.17,0,octs=(0,),p=-.25,hr=.6); sect(s,'str',MOT,64,(.8,.55),.11,12,octs=(0,12)); zbor(s,MC,64,(.7,.45),.14,60,fraza=4); sing(s,'flu',"r:4|r:2 A5:1 F5:1|G5:2 r:2|r:2 E5:1 A5:1|r:4|r:4|r:4|D5:3 r:1",64,.55,.18,.3,.6)
    beat(s,'ram','X.....o.x...o...',32,8,.3,dyn=(.6,1)); beat(s,'taiko','X.......o...o...',64,6,.28,dyn=(1,.6)); timp(s,MC[:6],64,'X...........o.o.',.2,dyn=(1,.6)); raz(s,'cym',64,.18,.5); raz(s,'zil',0,.15,.4,.4,.6); beat(s,'shk','o..g..o..g..o..g',32,8,.2,.45,step=1/3)
    # boj
    beat(s,'taiko','X..x..x.X..x..x.X..x..x.X.x.x.xx',0,24,.42,lay=1,ks=2,vyplet=4); beat(s,'tom','....x..x....x.xx....x..x..x.xxxx',0,24,.36,.25,lay=1); beat(s,'snare','....o.g.....o.rx',0,24,.3,-.2,lay=1); beat(s,'shk','xgxoxgxoxgxoxgxo',0,24,.25,.5,lay=1); fill(s,30,2,'tom',.4,1); fill(s,62,2,'mix',.42,1); hit(s,32,.35,1); hit(s,64,.45,1,'Dm')
    osti(s,al,0,'AabAabAabcAbAabcAabAabAadcAbBdcb',.17,38,.82,1,octs=(0,12)); timp(s,al,0,'X.......x.....x.',.32,1); stab(s,B,32,(0,1.5,3),.85,.09,1); stab(s,MC,64,(0,),.85,.1,1)
    sect(s,'bra',"D3:3 E3:1|C3:4|D3:2 F3:2|G3:4|F3:2 D3:2|F3:3 A3:1|G3:2 E3:2|D3:4",0,.75,.12,lay=1,octs=(0,-12)); sect(s,'tru',"F4:1.5 G4:.5 A4:2|G4:3 E4:1|D4:1.5 E4:.5 G4:2|F4:3 r:1|A4:1.5 Bb4:.5 C5:2|G4:2 C5:2|A4:1.5 B4:.5 C5:1 E4:1|D4:3 r:1",32,.72,.10,lay=1); sect(s,'bra',MOT,64,.88,.11,-12,lay=1,octs=(0,12)); vykrik(s,MC,64,(0,),.8,.11,lay=1)
