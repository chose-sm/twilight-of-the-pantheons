# Partitúry. Spustenie: python skladby.py <názov>  -> von/<názov>.wav + <názov>_b.wav (druhá vrstva)
import sys,os,wave; from nastroje import *
Q={'':(0,4,7),'m':(0,3,7),'5':(0,7,12),'d':(0,3,6),'M7':(0,4,7,11),'m7':(0,3,7,10),'s':(0,5,7)}
# vyváženie nástrojov (násobok hlasitosti): spoločné, potom druhá vrstva
MIX=dict(shk=4,tek=3,snare=2.6,cym=2.3,tick=6,anv=2.4,spic=1.5,taiko=.68,strm=1.8,bramh=1.7,duds=1.25,harfa=1.6,stab=1.25,hsp=1.6,lyra=1.2,oud=1.3,tom=1.1)
MIXB=dict(ahp=.5,ohp=.5,dum=.85)
class S:
    def __init__(s,name,bpm,bars,tail=5.5):
        s.n=name;s.b=60/bpm;s.bars=bars;s.L=bars*4*s.b;s.N=int((s.L+tail)*SR);s.bus={}
    def put(s,y,beat,bus,g=1.,p=0.,send=.3,lay=0):
        if y.ndim==1: y=pan(y,p)
        elif p: y=y*np.array([[np.cos((p+1)*np.pi/4)],[np.sin((p+1)*np.pi/4)]])*1.414
        i=int(beat*s.b*SR)
        if i<0: y=y[:,-i:]; i=0
        k=(lay,bus)
        if k not in s.bus: s.bus[k]=[np.zeros((2,s.N)),send]
        n=min(y.shape[1],s.N-i)
        if n>0: s.bus[k][0][:,i:i+n]+=y[:,:n]*g
    def save(s,T=2.8,target=-17.,lift=0):
        lays=sorted({k[0] for k in s.bus}); G=None
        for l in lays:
            dry=np.zeros((2,s.N)); wet=np.zeros((2,s.N))
            for (a,b),(x,send) in s.bus.items():
                x=x*MIX.get(b,1)*(MIXB.get(b,1) if a else 1)
                if a==l: dry+=x*(1-send*.35); wet+=x*send
            y=dry+verb(wet,T)*1.25; y=np.stack([master(c) for c in y]); print(s.n,l,' '.join(f'{b}:{20*np.log10(np.sqrt((x**2).mean())+1e-9):.0f}' for (a,b),(x,_) in s.bus.items() if a==l))
            if G is None: G=10**(target/20)/np.sqrt((y[:,:int(s.L*SR)]**2).mean())
            g=G if l==0 else 10**((target-.5+lift)/20)/np.sqrt((y[:,:int(s.L*SR)]**2).mean())
            y=np.tanh(y*g*1.05)*.93; n=int(1.2*SR); y[:,-n:]*=np.linspace(1,0,n)**2
            os.makedirs('von',exist_ok=True); w=wave.open('von/'+s.n+('' if l==0 else '_b')+'.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y.T*32767).astype('<i2').tobytes()); w.close()
        open('von/'+s.n+'.txt','w').write(f'{s.L:.6f}')
def mel(t,tr=0):  # "D4:2 A4:1 r:1" -> [(midi|None, doby)]
    o=[]
    for q in t.split('|'): assert abs(sum(float(w.split(':')[1]) for w in q.split())-4)<1e-6 or '|' not in t,q
    for w in t.replace('|',' ').split():
        n,d=w.split(':'); o.append((None if n=='r' else midi(n)+tr,float(d)))
    return o
def bars(t): return sum(d for _,d in mel(t))/4
def ch(c):
    m=re.match(r'([A-G][#b]?)(.*)$',c); return midi(m[1]+'0')%12,Q[m[2]]
def tones(c,lo,n):  # n tónov akordu od výšky lo
    r,q=ch(c); o=[];k=lo
    while len(o)<n:
        if (k-r)%12 in [x%12 for x in q]: o.append(k)
        k+=1
    return o
def root(c,lo): r=ch(c)[0]; return lo+(r-lo)%12
def pads(s,cs,b0,v=.5,kind='str',g=.12,lo=55,lay=0,bl=4,sw=0,bas=True,send=.4,at=.45):
    i=0
    while i<len(cs):
        k=1
        while i+k<len(cs) and cs[i+k]==cs[i]: k+=1
        d=k*bl*s.b
        for j,m in enumerate(tones(cs[i],lo,3)): s.put(ens(kind,m,d,v,at,.7,6,9,13,.9,sw),b0+i*bl,kind+'p',g,send=send,lay=lay)
        if bas: R=root(cs[i],36); s.put(ens('str',R,d,v,at*.7,.6,5,8,8,.5,sw),b0+i*bl,'bas',g*1.25,send=.2,lay=lay)
        i+=k
def sing(s,kind,t,b0,v=.8,g=.3,p=0,send=.45,tr=0,lay=0,vib=22,gl=.035,br=.05):
    s.put(solo(kind,[(m,d*s.b) for m,d in mel(t,tr)],v,vib,gl,br),b0,kind+'s',g,p,send,lay)
def sect(s,kind,t,b0,v=.8,g=.14,tr=0,lay=0,send=.35,at=.07,octs=(0,),vo=6,p=0,bus=''):
    b=b0
    for m,d in mel(t,tr):
        if m:
            for o in octs: s.put(ens(kind,m+o,max(.12,d*s.b*.96),v,min(at,d*s.b*.3),.22,vo,9,14,.7),b,kind+'m'+bus,g,p,send,lay)
        b+=d
def beat(s,k,pat,b0,n,g=.5,p=0,send=.3,lay=0,var=0,bl=4,hum=.006):
    r=seed(s.n,k,pat,b0); P=pat.replace(' ',''); st=.25
    for b in range(n):
        for i in range(16):
            c=P[(b*16+i)%len(P)]
            if c=='.': continue
            v={'X':1,'x':.65,'o':.38}[c]*r.uniform(.92,1.05); s.put(drum(k,v,var),b0+b*4+i*.25+r.normal(0,hum)/s.b,k,g,p+r.normal(0,.06),send,lay)
def osti(s,cs,b0,pat,g=.17,lo=40,v=.8,lay=0,p=-.25,step=.25,octs=(0,),n=6):
    for i,c in enumerate(cs):
        R=root(c,lo); q=ch(c)[1]; dg=[R,R+q[-1] if q[-1]<12 else R+7,R+12,R+12+q[1],R-12]
        for j,x in enumerate(pat):
            if x=='.': continue
            a=x.isupper() if x.isalpha() else False; d='abcde'.index(x.lower())
            for o in octs: s.put(spic(dg[d]+o,.14 if step<.3 else .25,v if a else v*.62,n),b0+i*4+j*step,'spic',g,p,.22,lay)
def arp(s,cs,b0,pat,kind,g=.25,lo=52,step=.5,p=.3,v=.6,lay=0,send=.4):
    r=seed(s.n,b0,pat)
    for i,c in enumerate(cs):
        T=tones(c,lo,8)
        for j,x in enumerate(pat):
            if x!='.': s.put(pluck(T[int(x)],v*r.uniform(.75,1.05),2.4,kind),b0+i*4+j*step+r.normal(0,.008)/s.b,kind,g,p,send,lay)
def stab(s,cs,b0,at,v=.9,g=.13,lay=0,d=.35,kind='bra',lo=48):
    for i,c in enumerate(cs):
        for a in at:
            for m in [root(c,36)]+tones(c,lo,3): s.put(ens(kind,m,d,v,.02,.18,4,10,4,.7),b0+i*4+a,'stab',g,0,.4,lay)
def timp(s,cs,b0,pat,g=.5,lay=0):
    for i,c in enumerate(cs): beat(s,'timp',pat,b0+i*4,1,g,.15,.4,lay,hz(root(c,40)))
def roll(s,c,b0,beats,g=.4,lay=0):
    n=int(beats*s.b/.075)
    for i in range(n): s.put(drum('timp',round(.15+.85*(i/n)**2,1),hz(root(c,40))),b0+i*beats/n,'timp',g*.6,.15,.4,lay)
def hit(s,b,g=.8,lay=0,c=None):
    s.put(drum('imp'),b,'imp',g,0,.4,lay); s.put(drum('cym'),b,'cym',g*.22,.2,.4,lay)
    if c: s.put(braam(root(c,38),2*s.b+.6),b,'braam',.17*g,0,.4,lay)
def rise(s,b1,beats,g=.4,lay=0): s.put(swell(beats*s.b),b1-beats,'rise',g,0,.35,lay)
# hlavný motív hry (8 taktov, d mol)
MOT="D4:2 A4:2 | Bb4:1 A4:1 F4:2 | G4:2 F4:1 D4:1 | E4:3 C#4:1 | D4:2 A4:2 | D5:1.5 C5:.5 Bb4:1 A4:1 | G4:2 E4:1 C4:1 | D4:4"
MC='Dm Bb Gm A Dm Bb C Dm'.split()
SH={k:v for k,v in zip('C C# D Eb E F F# G G# A Bb B'.split(),range(12))}
def trc(cs,n):
    N='C C# D Eb E F F# G G# A Bb B'.split(); o=[]
    for c in cs: r,q=ch(c); o.append(N[(r+n)%12]+re.match(r'[A-G][#b]?(.*)',c)[1])
    return o
def menu():
    s=S('menu',69,24); C=MC*3
    s.put(ens('str',26,8*4*s.b,.5,2.,1.,5,7,5,.5),0,'dron',.16); s.put(ens('oh',50,8*4*s.b,.4,2.5,1.,8,9,12,.9),0,'dron',.1,send=.6)
    sing(s,'dud',MOT,0,.75,.24,0,.6); arp(s,MC,0,'0.2.4.2.','harfa',.17,50); 
    for b in (0,16,32): s.put(drum('tam',.7),b,'tam',.22,0,.6)
    pads(s,MC,32,.55,'str',.1); sect(s,'str',MOT,32,.7,.13,12,octs=(0,),at=.14); arp(s,MC,32,'02435342','harfa',.15,50); sing(s,'bra',"D3:4|D3:2 F3:2|G3:4|A3:4|D3:4|F3:2 D3:2|C3:2 G3:2|D3:4",32,.5,.14,.2)
    beat(s,'taiko','X.......o.......',32,8,.35); rise(s,64,8,.3); roll(s,'A',60,4)
    pads(s,MC,64,.85,'str',.12); pads(s,MC,64,.8,'ah',.15,60,bas=False,send=.55); sect(s,'bra',MOT,64,.85,.15,0,octs=(0,-12)); sect(s,'str',MOT,64,.9,.11,12,octs=(0,12)); hit(s,64,.7,0,'Dm'); hit(s,80,.6,0,'Dm')
    beat(s,'taiko','X.....x.X...x.x.',64,7,.42); timp(s,MC[:7],64,'X.......X...x.x.',.3); osti(s,MC[:7],64,'AbcbAbcb',.11,50,.6,step=.5); s.save(3.4,-17)
def egypt():
    s=S('egypt',84,24); A='E E F E E F Dm E'.split(); B='Am G F E Am G F E'.split(); C='E F E F Dm F E E'.split(); al=A+B+C
    s.put(ens('str',40,s.L,.45,2.,2.,6,7,5,.6),0,'dron',.13); pads(s,al,0,.42,'str',.075,bas=False)
    arp(s,al[:16],0,'0.202.13','oud',.26,40,.5,-.35,.6); arp(s,C,64,'0123210231204321','oud',.2,52,.25,-.35,.55)
    sing(s,'flu',"B4:1.5 C5:.5 B4:1 A4:1|G#4:1 A4:.5 B4:.5 G#4:2|E4:1 F4:.5 G#4:.5 A4:1 B4:1|B4:1 G#4:1 E4:2|r:1 G#4:.5 A4:.5 B4:1 E5:1|C5:1.5 B4:.5 A4:1 C5:1|D5:1.5 C5:.5 A4:1 F4:1|G#4:1 F4:.5 E4:2.5".replace("A4:1 B4:1|B4:1","A4:1 C5:1|B4:1"),0,.7,.24,.2,.5,vib=30,gl=.045,br=.11)
    sing(s,'dud',"E5:2 C5:1 A4:1|D5:2 B4:1 G4:1|C5:1.5 B4:.5 A4:1 F4:1|G#4:1 A4:.5 B4:.5 G#4:2|A4:1 C5:1 E5:1.5 D5:.5|D5:1 B4:1 G4:1 A4:.5 B4:.5|C5:1 D5:.5 C5:.5 B4:.5 A4:1.5|B4:1 G#4:.5 F4:.5 E4:2",32,.75,.22,-.1,.5,vib=32,gl=.05)
    pads(s,B+C,32,.4,'oh',.08,57,bas=False,send=.6); sing(s,'flu',"r:4|r:2 A4:1 C5:1|B4:3 r:1|A4:1 G#4:.5 A4:.5 C5:2|D5:1 E5:.5 F5:.5 D5:2|C5:1 B4:.5 A4:.5 C5:2|B4:1 G#4:1 E4:2|E4:3 r:1",64,.6,.2,.25,.55,vib=30,br=.12)
    beat(s,'dum','X.......x..o....',0,24,.3,-.1); beat(s,'tek','....o.....x...o.',0,24,.13,.25); beat(s,'shk','..o...o...o...oo',32,16,.2,.45); s.put(drum('tam',.5),0,'tam',.2,0,.6); s.put(drum('tam',.5),64,'tam',.2,0,.6)
    # boj
    beat(s,'dum','X..x..X...x.X...',0,24,.42,-.1,lay=1); beat(s,'tek','..x.x..xx.x..xxo',0,24,.24,.3,lay=1); beat(s,'taiko','X.....X.....X...X.....X...X.x.x.',0,24,.5,lay=1); beat(s,'shk','x.oox.oox.oox.oo',0,24,.24,.5,lay=1)
    osti(s,al,0,'Aa.aAa.aAa.aBaca',.2,40,.85,1,octs=(0,12)); stab(s,B,32,(0,2.5),.85,.09,1); sect(s,'bra',"E3:3 F3:1|E3:4|F3:3 E3:1|E3:4|E3:2 G#3:2|A3:2 F3:2|D3:2 F3:2|E3:4",0,.8,.13,lay=1,octs=(0,-12)); sect(s,'bra',"E3:2 F3:2|A3:2 F3:2|G#3:2 B3:2|C4:2 A3:2|D3:2 A3:2|F3:2 C4:2|B3:3 G#3:1|E3:4",64,.85,.13,lay=1,octs=(0,-12)); s.save(2.6,-18.5)
def grecko():
    s=S('grecko',80,24); A='Dm C Dm G Dm F C Dm'.split(); B='F C G Dm F C Am Dm'.split(); al=A+B+MC
    pads(s,al,0,.45,'str',.085); arp(s,al,0,'024354','lyra',.24,50,4/6*1.0,-.3,.6); arp(s,al[8:],32,'..7..6','lyra',.13,57,4/6,.4,.5)
    sing(s,'flu',"r:4|r:2 G4:1 C5:1|D5:2 A4:1 D5:1|E5:1.5 D5:.5 B4:2|F5:1 E5:.5 D5:.5 A4:2|C5:1.5 D5:.5 F5:2|E5:1 D5:.5 C5:.5 G4:1 C5:1|D5:4|A5:2 F5:1 C5:1|G5:1.5 F5:.5 E5:2|D5:1 E5:.5 F5:.5 D5:1 B4:1|A4:3 r:1|A5:1 Bb5:.5 A5:.5 F5:2|G5:1 E5:1 C5:1 E5:1|E5:1.5 D5:.5 C5:1 B4:1|D5:4",0,.65,.23,.15,.5,vib=20,br=.06)
    pads(s,B+MC,32,.45,'ah',.075,60,bas=False,send=.65); sect(s,'str',MOT,64,.6,.12,12,at=.16); sing(s,'bra',MOT,64,.5,.17,-.2,.5,vib=8)
    beat(s,'dum','X.........o.....',32,16,.22); beat(s,'shk','o...o...o...o...',32,16,.13,.4); rise(s,64,4,.12); s.put(drum('cym',.4),64,'cym',.1,0,.6)
    beat(s,'taiko','X..x..x.X..x..x.X..x..x.X.x.x.xx',0,24,.46,lay=1); beat(s,'tom','....x..x....x.xx',0,24,.3,.25,lay=1); beat(s,'snare','....o.......o.oo',0,24,.2,-.2,lay=1); beat(s,'shk','x.x.x.x.x.x.x.x.',0,24,.2,.5,lay=1)
    osti(s,al,0,'AabAabAabcAbAabc',.18,38,.85,1,octs=(0,12)); timp(s,al,0,'X.......x.....x.',.32,1); stab(s,al[8:16],32,(0,1.5,3),.85,.085,1); sect(s,'bra',"D3:3 E3:1|C3:4|D3:2 F3:2|G3:4|F3:2 D3:2|F3:3 A3:1|G3:2 E3:2|D3:4",0,.8,.12,lay=1,octs=(0,-12)); sect(s,'bra',MOT,64,.85,.11,-12,lay=1,octs=(0,12)); s.save(3.,-18.5)
def rim():
    s=S('rim',88,24); A='Cm Cm Ab Bb Cm Eb Fm G'.split(); B=trc(MC,-2); C='Ab Eb Bb Cm Ab Eb G G'.split(); al=A+B+C
    pads(s,al,0,.5,'str',.095); sing(s,'bra',"C4:1.5 C4:.5 G4:2|Eb4:1 F4:.5 Eb4:.5 C4:2|Ab4:1.5 G4:.5 Eb4:2|F4:1 G4:.5 F4:.5 D4:2|C4:1.5 Eb4:.5 G4:2|Bb4:1.5 G4:.5 Eb4:2|Ab4:1 G4:1 F4:1 Eb4:1|D4:2 G4:2",0,.55,.25,-.15,.5,vib=8)
    sect(s,'str',MOT,32,.65,.13,10,at=.15); sing(s,'bra',MOT,32,.5,.15,-.2,.5,tr=-14,vib=6); pads(s,B+C,32,.45,'oh',.08,55,bas=False,send=.6)
    sect(s,'str',"C5:2 Eb5:2|Bb4:3 G4:1|D5:2 F5:1 D5:1|Eb5:2 C5:2|C5:1.5 Bb4:.5 Ab4:2|G4:2 Bb4:2|B4:4|D5:2 B4:2",64,.7,.12,octs=(0,12),at=.15); arp(s,al,0,'0.2.4.2.','harfa',.14,48)
    timp(s,al,0,'X...........o...',.2); beat(s,'snare','............o.oo',0,24,.07,.2,.5); beat(s,'snare','x..ox.oox..oxooo',64,8,.07,.2,.5)
    beat(s,'snare','X..xx.x.X..xx.xx',0,24,.22,.15,.35,lay=1); beat(s,'taiko','X...x...X...x.x.',0,24,.5,lay=1); beat(s,'anv','....x.......x...',32,16,.09,.35,lay=1); beat(s,'tom','......xx......xxx.x...xx..x.xxxx',0,24,.26,-.3,lay=1)
    osti(s,al,0,'AaaBaaAaCaaBAaBC',.19,36,.85,1,octs=(0,12)); stab(s,A,0,(0,1.5),.85,.085,1); sect(s,'bra',MOT,32,.85,.11,-14,lay=1,octs=(0,12)); sect(s,'bra',"Ab3:2 C4:2|G3:2 Bb3:2|F3:2 Bb3:2|G3:2 C4:2|Ab3:2 Eb4:2|G3:2 Eb4:2|D4:3 B3:1|G3:4",64,.85,.12,lay=1,octs=(0,-12)); s.save(2.8,-18.)
def boss(name,bpm,riff,chA,chB,tune,tr,kick,extra,osp,stabs,cho='ah',T=2.4):
    """I 4 | A 8 | B 8 | stíšenie 4 | gradácia 4 | motív naplno 8 | návrat 4 = 40 taktov"""
    s=S(name,bpm,40); D=trc(MC,tr); I=[chA[0]]*4; G=[chA[0]]*2+[chB[-1]]*2; al=I+chA+chB+[chA[0]]*4+G+D+I; X=lambda b:b*4
    hit(s,0,.9,0,chA[0]); hit(s,8,.6,0,chA[0])
    for a in(0,4,12,20,32-4,36): osti(s,al[a:a+8 if a in(4,12,20) else a+4][:4 if a in(0,36) else 8],X(a),osp,.2,38,.9,0,octs=(0,12)) if a not in(20,28) else None
    osti(s,al[28:36],X(28),osp,.19,38,.95,0,octs=(0,12)); osti(s,al[24:28],X(24),osp,.17,38,.6)
    for a,n in((0,4),(4,8),(12,8),(28,8),(36,4)): beat(s,'taiko',kick,X(a),n,.55); extra(s,X(a),n)
    beat(s,'taiko','X.......x.......X...x...x...x...X.x.x.x.x.x.x.x.XxxxXxxxXxxxXXXX',X(24),4,.5); beat(s,'snare','oooooooooooooooooooooooooooooooooxoxoxoxoxoxoxoxxxxxxxxxXXXXXXXX'[:64],X(24),4,.14)
    for a in(4,12,28): hit(s,X(a),.85,0,al[a])
    hit(s,X(32),.6,0,al[32]); hit(s,X(36),.7,0,chA[0])
    sect(s,'bra',riff,X(4),.95,.17,octs=(0,-12)); stab(s,chA,X(4),stabs,.9,.08); pads(s,chA,X(4),.6,'str',.06)
    sect(s,'str',tune,X(12),.9,.12,0,octs=(0,12)); sect(s,'bra',tune,X(12),.8,.13,-12,bus='h'); pads(s,chB,X(12),.7,'str',.07); stab(s,chB,X(12),(0,),.95,.09); timp(s,chB,X(12),'X.....X...x.x.x.',.3)
    r=root(chA[0],50); pads(s,[chA[0]]*2+[chB[1]]*2,X(20),.6,cho,.16,57,send=.6); s.put(drum('tam'),X(20),'tam',.4,0,.6); beat(s,'taiko','X...............',X(20),4,.45); beat(s,'tick','x...x...x...x...',X(20),4,.12,.4,.5)
    sing(s,'dud',"D5:2 A4:2|Bb4:1 A4:1 F4:2|D5:2 A4:2|Bb4:1 G4:1 A4:2",X(20),.8,.2,0,.55,tr=tr,vib=28)
    pads(s,G,X(24),.8,'str',.09,60,sw=.8); roll(s,chB[-1],X(26),8,.5); rise(s,X(28),12,.42); rise(s,X(12),4,.25); rise(s,X(4),6,.25); rise(s,X(40),4,.2)
    m=MOT; sect(s,'bra',m,X(28),1,.17,tr,octs=(0,-12)); sect(s,'str',m,X(28),.95,.12,tr+12,octs=(0,12)); pads(s,D,X(28),.9,cho,.15,60,bas=False,send=.5); pads(s,D,X(28),.8,'str',.08); timp(s,D,X(28),'X...x...X...x.xx',.36); stab(s,D,X(28),(0,),1,.1)
    stab(s,I,X(36),stabs,.95,.1); stab(s,I,X(0),(0,),.9,.09)
    # posledná fáza: zbor, vysoké sláčiky, dvojité bubny
    pads(s,al,0,.9,cho,.17,62,1,bas=False,send=.5,at=.12); beat(s,'tom','xoxxoxxoxoxxoxXx',0,40,.33,-.3,lay=1); beat(s,'tom','..o...o..xo...xx',0,40,.3,.35,lay=1); beat(s,'cym','X...............................',0,40,.13,.1,.4,lay=1); beat(s,'shk','xoxoxoxoxoxoxoxo',0,40,.24,.5,lay=1); beat(s,'dum','X.xX.xX.X.xX.xXx',0,40,.45,lay=1)
    for i,c in enumerate(al):
        t=tones(c,69,4)
        for j in range(16): s.put(spic(t[[0,1,2,1,3,2,1,2][j%8]],.12,.75 if j%4 else .95,5),i*4+j*.25,'hsp',.12,.35,.35,1)
    stab(s,al,0,(0,3),.9,.06,1,.3,cho,60); s.save(T,-15.,-1.5)
def b_egypt():
    def ex(s,b,n): beat(s,'dum','X..X..X.X..X..X.',b,n,.35,-.2); beat(s,'tek','.xx.xx.x.xx.xxxx',b,n,.24,.3); beat(s,'shk','x.x.x.x.x.x.x.x.',b,n,.2,.5)
    boss('boss_egypt',134,"E3:1.5 F3:.5 E3:1 r:1|G#3:.5 F3:.5 E3:1 r:2|E3:1.5 F3:.5 G#3:1 A3:1|F3:2 E3:2|E3:1.5 F3:.5 E3:1 r:1|G#3:.5 A3:.5 B3:1 r:2|C4:1 B3:.5 A3:.5 G#3:1 F3:1|E3:3 r:1",'E E E F E E F E'.split(),'E F E F Dm F E E'.split(),"E4:1.5 F4:.5 G#4:2|A4:1 G#4:.5 A4:.5 F4:2|B4:1.5 C5:.5 B4:1 G#4:1|A4:1 C5:1 F4:2|D5:1.5 C5:.5 A4:1 F4:1|C5:1 B4:.5 A4:.5 F4:2|G#4:1 F4:1 E4:2|E4:4",2,'X..X..X...X.X...X..X..X.X.X.X.xx',ex,'AaaBaaAaaBaaAaBa',(0,1.5))
def b_grecko():
    def ex(s,b,n): beat(s,'tom','..x..x..x..x.x..',b,n,.33,.25); beat(s,'snare','....X.......X..x',b,n,.2,-.1); beat(s,'shk','x.xxx.xxx.xxx.xx',b,n,.18,.5)
    boss('boss_grecko',140,"D3:1 D3:.5 A3:1.5 G#3:.5 A3:.5|D3:1 F3:1 E3:1 C3:1|D3:1 D3:.5 A3:1.5 Bb3:.5 A3:.5|G3:1 F3:1 D3:2|D3:1 D3:.5 A3:1.5 G#3:.5 A3:.5|D4:1 C4:1 A3:1 F3:1|Bb3:1.5 A3:.5 G3:1 F3:1|E3:2 A3:2",'Dm Dm Dm Gm Dm Dm Bb A'.split(),'Dm Bb F C Gm Dm A A'.split(),"A4:1.5 D5:.5 F5:2|D5:1 C5:.5 Bb4:.5 F4:2|A4:1.5 C5:.5 F5:2|E5:1 D5:1 C5:2|Bb4:1.5 D5:.5 G5:2|F5:1 E5:.5 D5:.5 A4:2|C#5:1 E5:1 A4:2|C#5:4",0,'X.....X.X..X....X.....X.X..X.xxx',ex,'AabAabAaAabAabcb',(0,.75,1.5))
def b_rim():
    def ex(s,b,n): beat(s,'snare','X.xxX.x.X.xxX.xx',b,n,.24,.1); beat(s,'anv','....X.......X...',b,n,.1,.35); beat(s,'tom','..............xx',b,n,.3,-.3)
    boss('boss_rim',138,"C3:.75 C3:.25 C3:1 G3:1 F#3:1|G3:1 Eb3:1 C3:2|Ab3:.75 Ab3:.25 G3:1 F3:1 Eb3:1|D3:1 F3:1 Bb2:2|C3:.75 C3:.25 C3:1 G3:1 F#3:1|G3:1 C4:1 G3:2|Ab3:1 G3:.5 F3:.5 Eb3:1 F3:1|G3:3 r:1",'Cm Cm Ab Bb Cm Cm Fm G'.split(),'Cm Cm Ab Bb Fm Cm G G'.split(),"C4:.75 C4:.25 G4:1 C5:2|Eb5:1 D5:.5 C5:.5 G4:2|Ab4:1.5 C5:.5 Eb5:2|D5:1 C5:.5 Bb4:.5 F4:2|Ab4:1 C5:1 F5:2|Eb5:1 D5:1 C5:2|B4:1 D5:1 G5:2|G4:4",-2,'X...x...X...x...X...x...X.x.x.x.',ex,'AaaaBaaaAaaaCbaB',(0,1),'oh')
def b_final():
    def ex(s,b,n): beat(s,'snare','..x.X..x..x.X.xx',b,n,.22,.1); beat(s,'tick','x.o.x.o.x.o.x.o.',b,n,.16,.45,.4); beat(s,'tom','x.....x.....x.xx',b,n,.32,-.25); beat(s,'anv','X...............',b,n,.1,.3)
    boss('boss_final',146,"G3:1 G3:.5 D4:.5 C#4:1 D4:1|G3:1 Bb3:.5 A3:.5 G3:1 F#3:1|G3:1 G3:.5 D4:.5 Eb4:1 D4:1|C4:1 Bb3:1 G3:2|G3:1 G3:.5 D4:.5 C#4:1 D4:1|Eb4:1 D4:1 Bb3:1 G3:1|C4:1 Bb3:.5 A3:.5 G3:1 Eb3:1|D3:2 F#3:2",'Gm Gm Gm Cm Gm Eb Cm D'.split(),'Gm Eb Cm D Gm Bb F D'.split(),"G4:1 Bb4:.5 D5:.5 G5:2|Eb5:1 D5:.5 Bb4:.5 G4:2|C5:1 Eb5:1 G5:2|F#5:1.5 D5:.5 A4:2|G5:2 D5:1 Bb4:1|F5:1.5 D5:.5 Bb4:2|A4:1 C5:1 F5:2|D5:3 F#4:1",5,'X..X..X.X..X.X..X..X..X.XxX.XxXx',ex,'AabAabAcAabAcbcb',(0,1.5,2.5),T=3.)
def vitaz():
    s=S('vitaz',84,5,4.); C='D G A D D'.split()
    sect(s,'bra',"D4:.75 D4:.25 A4:1 B4:1 A4:1|D5:1.5 B4:.5 G4:1 B4:1|C#5:1 E5:1 D5:.5 C#5:.5 A4:1|D5:4|D5:4",0,.95,.18,octs=(0,-12)); pads(s,C,0,.8,'ah',.14,60,send=.5); pads(s,C,0,.8,'str',.1); hit(s,0,.7); hit(s,12,.8); timp(s,C[:4],0,'X...x...X...x.xx',.35); beat(s,'cym','X...............',0,4,.12); arp(s,C,0,'01234567','harfa',.15,50); s.save(3.2,-16.)
R={f.__name__:f for f in(menu,egypt,grecko,rim,b_egypt,b_grecko,b_rim,b_final,vitaz)}
if __name__=='__main__': R[sys.argv[1]]()
