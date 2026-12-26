# created by Samuel 26.12.2026
# Set, kráľ chaosu: b mol proti E dur (tritón). Takt má 8 dôb, ale vnútri sa stále láme: 5+3, 3½+4½, 1½+2½+4. Blesky a diery ticha -> skreslený riff -> pieseň búrky -> oko búrky -> búrka naplno
from kniznica import *
META=dict(id='b_set',nazov='Kráľ chaosu',druh='boss',akt=0,poradie=5)
BPM=146; TAKTY=22; METRUM=(8,4); DOZVUK=2.5; MIESTNOST='jaskyna'
RIF="Bb2:1.5 E3:.5 Eb3:.5 Db3:1.5 B2:1 F3:1.5 E3:.5 B2:1|Bb2:1 Bb2:1 E3:1.5 Bb2:1 Bb2:1 Gb3:1 E3:.5 Db3:1|Bb2:1.5 Db3:1.5 E3:1 Eb3:1 Db3:1 B2:1 Bb2:1|Gb3:1.5 F3:.5 E3:1 Eb3:1 Db3:1 Bb2:1 F2:1 r:1"
BUR="F4:2.5 Gb4:.5 F4:1 Bb4:1 Db5:3|Db5:2 Bb4:1 Gb4:2 Bb4:1 Db5:1 Eb5:1|Gb5:2.5 F5:.5 Eb5:1 Bb4:1 Gb4:3|A4:2 C5:1 Eb5:2 C5:3|F4:2.5 Gb4:.5 F4:1 Db5:1 F5:3|E5:2 D#5:1 B4:2 G#4:1 B4:1 E5:1|Eb5:2 F5:.5 Gb5:1.5 F5:1 Eb5:1 Bb4:2|A4:1 Bb4:1 C5:3 r:3"
OS=['AaaBaaAaCaaaAaBaAaCbAaaBaaAaaCaa','AabaAabaAabcbaAabaAabaAabaAabcbc','AaaCaaAabAabAacbAaBaAaCaAaDcBaCb']
TA=['X..X..X.X...X.X.X.x.X..X..X..xxx','X...X...X.x.x.X...X...X...X.xxxx','X..X..X..X..X.xxX.X.X.X.X.xxXXXX']
SN=['......x.....X.....xr......X...xr','....x...X...xr....x...X...X.xrxx','...x.....x...xrr..x...x...x.xxxx']
def skres(s,t,b0,g=.13,octs=(0,-12)):  # pretlačené žeste
    b=b0
    for i,(m,d) in enumerate(mel(t,s.tr)):
        if m: [s.put(np.tanh(sek('bra',m+o,d*s.b*.9,(1.,1.,.7),.018,.14,hr=.8,akc=.5,rr=i)*3.2),b,'skr',g,.0,.28) for o in octs]
        b+=d
def burka(s,a,vz,g=1,os=None,go=.17):  # každý takt má iný vnútorný krok
    for i,k in enumerate(vz):
        b=s.t(a+i); beat(s,'taiko',TA[k],b,1,.52*g,ks=2); beat(s,'snare',SN[k],b,1,.43*g,.12); beat(s,'tom',TA[(k+1)%3].replace('X','x'),b,1,.2*g,-.35)
        if os: osti(s,[os[i]],b,OS[k],go,34,.9,octs=(0,12))
def blesk(s,b,g=1.,c='E'): raz(s,'imp',b,.9*g,1.,send=.5); raz(s,'tam',b,.35*g,.9,-.2,.6); raz(s,'snare',b,.5*g,1.); s.put(swell(1.6,1200,9000)[:,::-1],b,'rev',.5*g,.25,.6); vykrik(s,[c],b,(0,),1.,.17*g); stab(s,[c],b,(0,),1.,.15*g,d=.5)
def zloz(s):
    B=chords('Bbm Gb Ebm F7 Bbm E Ebm F7'); B4='|'.join(BUR.split('|')[:4]); t=s.t
    # 1–2 blesky, medzi nimi nič
    hit(s,0,1.,0,'Bbm'); blesk(s,0,1.,'Bbm'); skres(s,"Bb2:1.5 E3:2 r:4.5",0,.17); s.stop(3.5,5.); blesk(s,5,.95,'E'); skres(s,"E3:1 Eb3:1 B2:1",5,.16); s.stop(7.6,8.); burka(s,1,[1],.9,['Bbm']); skres(s,RIF.split('|')[1],t(1),.13); blesk(s,t(1),.8,'Bbm'); s.stop(t(2)-.5,t(2)); amb(s,'vietor',0,16,.12)
    # 3–6 riff, ktorý si nenájde pokoj
    A=chords('Bbm*4'); hit(s,t(2),.85,0,'Bbm'); skres(s,RIF,t(2),.12); sect(s,'cel',RIF,t(2),.9,.13,12,octs=(0,),akc=.35); burka(s,2,[0,1,2,1],1,A); vykrik(s,['Bbm'],t(4),(1.5,4),.9,.15); blesk(s,t(3)+3.5,.6,'Bbm'); sect(s,'tru',"r:8|r:5.5 E5:.5 F5:.5 E5:1.5|r:2 Db5:.5 E5:1.5 r:4|r:4 Bb4:.5 Db5:.5 E5:1 r:2",t(2),.9,.12); s.stop(t(6)-1,t(6)-.05)
    # 7–10 pieseň búrky, prvá polovica
    hit(s,t(6),.8,0,'Bbm'); sect(s,'tru',B4,t(6),(.85,.95),.14); sect(s,'str',B4,t(6),(.85,.95),.13,octs=(0,12)); zbor(s,B[:4],t(6),(.6,.88),.18,58,fraza=1,morph=(.2,1)); sect(s,'bra',"Bb2:5 F3:3|Gb3:5 Db3:3|Eb3:5 Bb2:3|F3:5 A2:3",t(6),.88,.15,octs=(0,-12),bus='h'); burka(s,6,[0,0,1,2],.95,B[:4],.14); timp(s,B[:4],t(6),'X...........X.......X.....X.....',.32); blesk(s,t(8)+7,.5,'Ebm')
    # 11–13 oko búrky: duduk, piesok, tritón; blesk udrie mimo doby
    s.stop(t(10)-.4,t(10)); raz(s,'imp',t(10),.8,.8,send=.65); amb(s,'piesok',t(10),24,.16); dron(s,34,t(10),24,.15,.42,kvinta=False); pads(s,chords('Bbm E F7'),t(10),(.25,.45),'str',.1,59,siroko=True,bas=False); sing(s,'dud',"r:1 F4:2 Gb4:.5 F4:.5 Db4:2 Bb3:2|r:1 E4:2 B3:1 G#3:2 B3:2|C4:1 A3:1 C4:1 Eb4:2 C4:3",t(10),.75,.38,.1,.5,ozd=.6); beat(s,'odaiko','X.........x.........X...........',t(10),3,.42,0,.45); beat(s,'pal','..g...g.g.....g...g.g..g......g.',t(10),3,.28,.5,.45); blesk(s,t(11)+5.5,.75,'E'); s.stop(t(11)+6.6,t(11)+7.2)
    # 14 náraz vetra
    osti(s,['F7'],t(13),OS[2],.19,34,.95,octs=(0,12),dyn=(.5,1.1)); beat(s,'taiko','X...X...X.X.X.X.XxXxXxXxXXXXXXXX',t(13),1,.55,ks=3,dyn=(.6,1.05)); beat(s,'snare','g.g.g.g.oooooooxxxxxxxxxXXXXrrrr',t(13),1,.45); tremolo(s,['F7'],t(13),(.35,1.),.14,60); sect(s,'bra',"F3:2 A3:2 C4:2 Eb4:2",t(13),(.6,1.),.17,octs=(0,-12)); rise(s,t(14),7.5,.5); s.stop(t(14)-.8,t(14),okrem=('rise',))
    # 15–22 búrka naplno
    hit(s,t(14),1.,0,'Bbm'); blesk(s,t(14),.8,'Bbm'); sect(s,'str',BUR,t(14),.97,.14,octs=(0,12)); sect(s,'tru',BUR,t(14),.95,.13); sect(s,'hrn',BUR,t(14),.95,.15,-12,hr=.7); zbor(s,B,t(14),(.88,1.),.21,61,fraza=2,morph=(.5,1)); skres(s,"Bb2:2.5 F3:2.5 E3:.5 F3:2.5|Gb2:2.5 Db3:2.5 Gb3:3|Eb3:1 Eb3:1 Bb2:1.5 Eb3:2 Gb3:2.5|F3:1.5 C3:2.5 A2:2 C3:2|Bb2:1 Bb2:1 F3:1.5 Bb2:2 Db3:2.5|E3:2.5 B2:2.5 E3:3|Eb3:1.5 Bb2:2.5 Gb3:2 Eb3:2|F3:1 E3:1 Eb3:1 C3:1 A2:1 r:3",t(14),.1); burka(s,14,[0,0,1,2,1,0,2],1.04,B[:7],.15); timp(s,B[:7],t(14),'X...........X.......X.....X.....',.34); [blesk(s,b,g,c) for b,g,c in((t(16)+3.5,.55,'Ebm'),(t(18),.7,'Bbm'),(t(19)+5,.65,'E'))]; beat(s,'cym','X'+'.'*63,t(14),7,.2,.2,.5)
    # posledný takt: žeste sa zrútia, ticho, šľahne späť do prvého blesku
    hit(s,t(21),.7,0,'F7'); osti(s,['F7'],t(21),'AaaaBaaaCaaaDcbaCcccDcbaCcccDcba',.17,34,.95,octs=(0,12)); beat(s,'taiko','X...X...X...X...XXXXX.X.X.xXXXXX',t(21),1,.56,ks=2); vykrik(s,['F7'],t(21),(5.5,6.5),1.,.16); rev(s,t(22),3,.4); s.stop(t(22)-.9,t(22),okrem=('rev',))
