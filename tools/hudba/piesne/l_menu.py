# created by Samuel 25.12.2026
# Hlavná téma: Súmrak Panteónov. Duduk a harfa v šere -> spev sláčikov -> plný orchester -> doznenie k začiatku
from kniznica import *
META=dict(id='l_menu',nazov='Súmrak Panteónov',druh='lobby',akt=None,poradie=1)
BPM=69; TAKTY=24; METRUM=(4,4); DOZVUK=3.4; MIESTNOST='chram'
def zloz(s):
    C=MC*3; s.mix.update(harfa=1.3)
    dron(s,26,0,34,.13,.45); amb(s,'vietor',0,96,.05); dron(s,26,80,16,.09,.35)
    # 1–8 samota: duduk nad harfou, zbor si iba vzdychne
    raz(s,'tam',0,.22,.5,send=.6); raz(s,'odaiko',0,.3,.5); raz(s,'odaiko',14,.2,.4)
    sing(s,'dud',MOT,0,.7,.25,-.05,.5,ozd=.15); arp(s,MC,0,'0.2.4.3.','harfa',.3,50,v=.5); nota(s,'harfa',"D5:4|r:4|D5:2 G5:2|E5:4|r:4|F5:4|G5:2 E5:2|D5:4",0,.2,.4,.4,.5)
    zbor(s,MC[4:],16,.28,.1,60,fraza=2,morph=(0,.4),muzi=False); pads(s,MC[:4],0,.22,'cel',.08,50,bas=False,dych=1)
    # 9–16 sláčiky preberajú motív, rohy odpovedajú
    rev(s,32,3,.22); pads(s,MC,32,.42,'str',.085,53,siroko=True); sect(s,'str',MOT,32,(.5,.72),.13,12,octs=(0,),at=.1); sect(s,'str',"D3:4|D3:2 F3:2|Bb3:2 A3:2|A3:2 G3:2|F3:4|F3:2 G3:2|G3:2 E3:2|F3:3 E3:1",32,.6,.11,bus='c',p=.25)
    sing(s,'hrn',"r:4|r:2 F3:1 G3:1|Bb3:3 A3:1|A3:4|r:4|r:2 D4:1 F4:1|E4:2 G4:2|F4:4",32,.55,.2,.25,.5); arp(s,MC,32,'02435342','harfa',.24,50,v=.5)
    beat(s,'taiko','X.......o.......',32,6,.32,dyn=(.55,.8)); beat(s,'ram','....o..o....o.x.',40,6,.16,-.3,dyn=(.5,1)); timp(s,MC[4:7],48,'X...........x.x.',.2)
    # 17–22 plný orchester
    rise(s,64,8,.3); rev(s,64,4,.3); roll(s,'A',60,4,.4); gliss(s,'A7',62,2,.16,57); fill(s,62,2,'taiko',.4)
    pads(s,MC,64,(.7,.85),'str',.09,55,siroko=True); zbor(s,MC,64,.78,.15,62,fraza=4); sect(s,'bra',MOT,64,.82,.13,0,octs=(0,-12)); sect(s,'str',MOT,64,.85,.10,12,octs=(0,12)); sect(s,'hrn',"A3:4|F3:2 D4:2|D4:2 Bb3:2|C#4:4|F4:2 E4:2|F4:2 D4:2|E4:2 G4:2|A4:4",64,.7,.10,p=-.35,bus='h')
    hit(s,64,.6,0,'Dm'); hit(s,80,.5,0,'Dm',False); beat(s,'taiko','X.....x.X...x.x.X..x..x.X...xxxx',64,7,.42,ks=2,vyplet=4); timp(s,MC[:7],64,'X.......X...x.x.X.....x.X.x.xxxx',.28); osti(s,MC[:7],64,'AbcbAbcb',.10,50,.55,step=.5,dyn=(.8,1.1)); beat(s,'cym','X...............................',72,4,.12,.2,.5)
    # 23–24 opona klesá, ostáva dych na spoj
    s.krivka(None,[(89,0),(96,-9)]); s.krivka('strm',[(92,0),(96,-6)]); s.krivka('bram',[(91,0),(96,-10)]); arp(s,['Dm'],92,'0.2.4.7.','harfa',.3,50,v=.5)
