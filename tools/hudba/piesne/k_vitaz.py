# created by Samuel 25.12.2026
# Víťazstvo: D dur, fanfára, zbor a zvony, posledný akord doznie v sále
from kniznica import *
META=dict(id='k_vitaz',nazov='Víťazstvo',druh='koniec',akt=None,poradie=1)
BPM=84; TAKTY=5; METRUM=(4,4); DOZVUK=3.6; MIESTNOST='chram'
def zloz(s):
    C=chords('D G A D D')
    roll(s,'D',0,.9,.25); sect(s,'tru',"D4:.75 D4:.25 A4:1 B4:1 A4:1|D5:1.5 B4:.5 G4:1 B4:1|C#5:1 E5:1 D5:.5 C#5:.5 A4:1|D5:4|D5:3 r:1",0,(.8,1.),.14,octs=(0,)); sect(s,'bra',"D4:.75 D4:.25 A4:1 B4:1 A4:1|D5:1.5 B4:.5 G4:1 B4:1|C#5:1 E5:1 D5:.5 C#5:.5 A4:1|D5:4|D5:3 r:1",0,(.8,.95),.15,-12,octs=(0,-12)); sect(s,'str',"D5:2 F#5:2|G5:2 D5:2|E5:2 A5:2|F#5:2 A5:2|A5:4",0,(.7,.9),.1,octs=(0,12))
    zbor(s,C,0,(.7,.85,.7),.2,62,fraza=5,morph=(.4,1)); pads(s,C,0,(.7,.8,.6),'str',.1,siroko=True); hit(s,0,.5); hit(s,12,.75,0,'D'); timp(s,C[:3],0,'X...x...X...x.xx',.34,dyn=(.8,1)); roll(s,'A',10.5,1.5,.4); rev(s,12,3,.3); beat(s,'snare','x..xx.xxx.xxxrxr',0,3,.2,.15,dyn=(.6,1)); beat(s,'taiko','X...x...X...x.x.',0,3,.4,ks=2)
    gliss(s,'D',11,1,.2,50); arp(s,['D','D'],12,'0123456789753210','harfa',.3,50,.25,v=.6); nota(s,'zvon',"D5:2 A4:2|D5:2 F#5:2",12,.2,.6,.3,.6); s.krivka(None,[(15.5,0),(20,-9)])
