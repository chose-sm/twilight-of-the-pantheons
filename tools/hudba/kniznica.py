# created by Samuel 25.12.2026
# Knižnica orchestra: každý tón sa počíta v numpy, žiadne cudzie nahrávky. Návod pre skladateľov: NAVOD.md
import numpy as np, re, zlib, os, shutil
from collections import OrderedDict
SR=48000; F=np.float32; TAU=2*np.pi; TS=4096
NN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def midi(n): m=re.match(r'([A-G])([#b]?)(-?\d)$',n); assert m,'zlý tón '+repr(n); return NN[m[1]]+{'#':1,'b':-1,'':0}[m[2]]+12*(int(m[3])+1)
def hz(m): return float(440.*2**((m-69)/12))
def _r(x): return tuple(_r(q) for q in x) if isinstance(x,(tuple,list)) else round(float(x),4) if isinstance(x,(float,np.floating)) else int(x) if isinstance(x,np.integer) else x
def seed(*a): return np.random.default_rng(zlib.crc32(repr(_r(a)).encode()))
class Sklad:  # vyrovnávacia pamäť so stropom v bajtoch, najdlhšie nepoužité letí von
    def __init__(s,cap): s.d=OrderedDict(); s.n=0; s.cap=cap
    def __call__(s,key,fn):
        if key in s.d: s.d.move_to_end(key); return s.d[key]
        y=s.disk(key,fn) if ZAS and key[0] in('tab','d','st','zv','sp','ha','braam') else fn(); y.flags.writeable=False; s.n+=y.nbytes; s.d[key]=y
        while s.n>s.cap and len(s.d)>1: s.n-=s.d.popitem(False)[1].nbytes
        return y
    def disk(s,key,fn):  # spoločná zásoba na disku pre viac výrob naraz; meno obsahuje odtlačok knižnice
        p=os.path.join(ZAS,f'{zlib.crc32(repr(_r(key)).encode()):08x}{zlib.adler32(repr(_r(key)).encode()):08x}_{OTL:08x}.npy')
        try: return np.load(p)
        except (OSError,ValueError,EOFError): pass
        y=fn(); t=f'{p}.{os.getpid()}'
        if shutil.disk_usage(ZAS).free<8e9: return y  # na plný disk nezapisuje
        try:
            with open(t,'wb') as f: np.save(f,y)
            os.replace(t,p)
        except OSError:
            if os.path.exists(t): os.remove(t)
        return y
ZAS=os.environ.get('HUDBA_ZASOBA'); OTL=zlib.crc32(open(__file__,'rb').read().replace(b'\r',b''))
if ZAS: os.makedirs(ZAS,exist_ok=True)
_K=Sklad(300e6)
# ---------- pomocné výpočty ----------
def nf(n):  # najbližšia dĺžka, ktorú FFT zvláda rýchlo
    N=1<<int(np.ceil(np.log2(max(n,2)))); return min(q for q in(N,N*3//4,N*5//8,N*9//16) if q>=n and q%2==0)
def konv(x,k): N=nf(x.shape[-1]+k.shape[-1]); return np.fft.irfft(np.fft.rfft(x.astype(F),N)*np.fft.rfft(k.astype(F),N),N)[...,:x.shape[-1]].astype(F)
def filt(x,H):  # H = zosilnenie podľa frekvencie
    N=nf(x.shape[-1]+2048); return np.fft.irfft(np.fft.rfft(x.astype(F),N)*H(np.maximum(np.fft.rfftfreq(N,1/SR),1e-3)).astype(F),N)[...,:x.shape[-1]].astype(F)
def band(x,lo,hi): return filt(x,lambda f:1/(1+(lo/f)**6)**.5/(1+(f/hi)**6)**.5)
def kpr(x,w):  # kĺzavý priemer
    w=max(1,int(w)); q=np.cumsum(np.concatenate([np.full(w//2+1,x[0]),x,np.full(w-w//2,x[-1])]),dtype=np.float64); return ((q[w:]-q[:-w])/w)[:len(x)].astype(F)
def smooth(x,s): k=s*SR; return kpr(kpr(x,k),k)
def kmax(x,w):  # kĺzavé maximum zdvojovaním posunov
    h=w//2; y=np.concatenate([np.full(h,x[0]),x,np.full(w,x[-1])]); k=1
    while k<w: d=min(k,w-k); y=np.maximum(y[:len(y)-d],y[d:]); k+=d
    return y[:len(x)]
def pol(x,tau):  # doznievanie jedným pólom
    k=np.exp(-np.arange(min(len(x),int(8*tau*SR)))/(tau*SR)); return konv(x,k/k.sum())
def pan(x,p): a=(p+1)*np.pi/4; return np.stack([x*np.cos(a),x*np.sin(a)]).astype(F)
def bal(y,p): a=(p+1)*np.pi/4; return y*np.array([[np.cos(a)],[np.sin(a)]],F)*1.4142 if p else y
def sum_(n,lo,hi,r):  # filtrovaný šum zo zásoby, náhodné miesto
    B=_K(('sum',lo,hi),lambda:band(seed('sum',lo,hi).normal(size=1<<18),lo,hi)); return _usek(B,n,int(r.integers(0,1<<18)))
def _usek(B,n,i): return B[i:i+n] if i+n<=len(B) else np.take(B,np.arange(i,i+n),mode='wrap')
KR=64; _RA=np.arange(KR,dtype=F)/KR  # riadiace krivky sa rátajú každú 64. vzorku a potom sa vyhladia
def hore(x,n): x=np.asarray(x,F); return (x[:-1,None]+np.diff(x)[:,None]*_RA).ravel()[:n]
def rcas(n): return np.arange(n//KR+3,dtype=F)*KR/SR
def _nek(hi): return _K(('nek',hi),lambda:(lambda x:(x/x.std()).astype(F))(np.fft.irfft(np.fft.rfft(seed('nek',hi).normal(size=1<<15))/(1+(np.fft.rfftfreq(1<<15,KR/SR)/hi)**4),1<<15)))
def nekr(k,r,hi=5): return np.take(_nek(hi),np.arange(k)+int(r.integers(0,1<<15)),mode='wrap')  # v riadiacej mierke
def neklud(n,r,hi=5): return hore(nekr(n//KR+3,r,hi),n)  # pomalé náhodné kolísanie, rozptyl 1 (chvenie ruky, dychu)
def tvar(v,t,d):  # sila: číslo alebo body (začiatok, ..., koniec) rozložené po dĺžke tónu
    return np.interp(t,np.linspace(0,max(d,.001),len(v)),v).astype(F) if isinstance(v,(tuple,list)) else np.full(len(t),v,F)
def vmax(v): return max(v) if isinstance(v,(tuple,list)) else v
def krat(v,k): return tuple(min(1.,q*k) for q in v) if isinstance(v,(tuple,list)) else min(1.,v*k)
def reson(x,pk,pr=.55):  # telo nástroja: rezonátory (Hz, zosilnenie, šírka)
    N=nf(x.shape[-1]+4000); z=np.exp(-1j*TAU*np.fft.rfftfreq(N)); H=np.full(len(z),pr+0j)
    for f,g,bw in pk: R=np.exp(-np.pi*bw/SR); H+=g*(1-R*R)*(1-z*z)/(1-2*R*np.cos(TAU*f/SR)*z+R*R*z*z)
    return np.fft.irfft(np.fft.rfft(x.astype(F),N)*H.astype(np.complex64),N)[...,:x.shape[-1]].astype(F)
# ---------- spektrá: (sklon ticho, sklon silno, formanty, základ, útlm hore ticho/silno, šírka v centoch) ----------
SPEC={'str':(-1.45,-.82,[(290,90,.5),(470,130,.5),(1150,380,.7),(2700,900,1.2)],.25,(2600,8200),25),
 'cel':(-1.45,-.8,[(120,40,.35),(220,60,.4),(420,120,.4),(900,300,.8),(2000,700,.9)],.25,(1900,6200),18),
 'kon':(-1.45,-.9,[(75,25,.4),(120,40,.4),(300,120,.3),(800,300,.7),(1600,500,.6)],.25,(1200,4600),13),
 'bra':(-2.2,-.6,[(480,250,.5),(1250,500,1.),(2300,800,.7)],.25,(700,6300),9),
 'tru':(-1.9,-.45,[(1200,450,1.1),(2400,700,.7)],.25,(1100,8000),7),
 'hrn':(-2.6,-1.15,[(340,180,.9),(760,300,.6)],.25,(500,2900),10),
 'ah':(-1.35,-.5,[(760,120,2.2),(1180,150,1.6),(2850,300,1.1),(3500,380,.8)],.13,(2300,7000),33),
 'oh':(-1.4,-.75,[(450,95,2.2),(830,130,1.5),(2750,280,.5)],.10,(1900,5000),32),
 'mm':(-1.6,-1.4,[(260,90,1.6),(1000,300,.15)],.12,(900,1500),28),
 'sub':(-2.2,-2.,[],1,(300,500),4),
 'zdr':(-1.55,-.85,[],1,(2200,8500),6),'hla':(-1.5,-.95,[],1,(2500,7000),6),'ree':(-1.25,-.8,[],1,(2600,8000),5)}
def spek(kind,h,n,b):
    if kind=='flu': return np.where(n==1,1,np.where(n==2,.34*b+.06,np.where(n==3,.14*b+.03,.06*b/n)))
    if kind=='ney': return np.where(n==1,1,np.where(n==2,.22+.3*b,np.where(n==3,.16+.25*b,(.1+.25*b)/n**1.2)))
    if kind=='dud': return n**-1.15*np.where(n%2==1,1,.45)*np.exp(-h/(1500+3500*b))
    s0,s1,pk,z,(c0,c1),_=SPEC[kind]; return n**(s0+(s1-s0)*b)*(z+sum(a*np.exp(-((h-c)/w)**2) for c,w,a in pk))*np.exp(-(h/(c0+(c1-c0)*b))**1.3)
JAS=(.1,.55,1.)
def cykl(kind,m,b):
    """jedna perióda vlny (tabuľka pre jednotlivých hráčov)"""
    m=int(round(m))
    def f():
        f0=hz(m); n=np.arange(1,max(2,min(90,int(15000/f0)))+1); a=spek(kind,n*f0,n,b); ph=np.zeros(len(n)) if kind in('bra','tru','hrn','dud','ree','hla','zdr') else seed(kind).uniform(0,TAU,90)[:len(n)]
        S=np.zeros(TS//2+1,complex); S[1:len(n)+1]=a*np.exp(1j*(ph-np.pi/2)); y=np.fft.irfft(S); y/=np.sqrt((y**2).mean()); return np.append(y,y[0]).astype(F)
    return _K(('cy',kind,m,b),f)
def look(tb,ph): x=(ph%1.)*TS; i=np.minimum(x.astype(np.int32),TS-1); return tb[i]+(tb[i+1]-tb[i])*(x-i).astype(F)
def _vahy(b): return np.clip(1-b*2,0,1),1-np.abs(b*2-1),np.clip(b*2-1,0,1)
def _vlna(kind,m,ph,b): return sum(look(cykl(kind,m,q),ph)*w for q,w in zip(JAS,_vahy(b)) if w.max()>.004)
LN=18
def tab(kind,m,b):
    """PADsynth: jeden spätný FFT = nekonečná stereo slučka celej sekcie hráčov (5,5 s)"""
    def f():
        N=1<<LN; f0=hz(m); r=seed('pad',kind,m,b); df=SR/N; A=np.zeros(N//2+1); bw=SPEC[kind][5]
        n=np.arange(1,int(min(60,15000/f0))+1); am=spek(kind,n*f0,n,b)
        for k,a in zip(n,am):
            h=k*f0; w=max(.35,h*(2**(bw/1200)-1)/2); i0,i1=int((h-4*w)/df),int((h+4*w)/df)+2; q=np.arange(i0,i1); A[q]+=a*np.exp(-.5*((q*df-h)/w)**2)/np.sqrt(w)
        X=[np.fft.irfft(A*np.exp(1j*r.uniform(0,TAU,len(A))),N) for _ in 'SLR']; w=.62 if m>=52 else .85; o=np.stack([X[0]*w+q*(1-w*w)**.5 for q in X[1:]]); o/=np.sqrt((o**2).mean(1,keepdims=True)); return np.ascontiguousarray(np.clip(o*5000,-32767,32767).astype(np.int16).T).view(np.int32)[:,0]  # L+R v jednom 32-bitovom čísle
    return _K(('tab',kind,m,b),f)
# ---------- sekcia: hlavný dlhý tón ----------
# druh: (nábeh, dozvuk tónu, vibrato v centoch, šum sláčika/dychu, podiel jednotlivých hráčov)
SEK={'str':(.14,.32,4.5,.05,.0),'cel':(.11,.32,4,.05,.0),'kon':(.1,.3,2,.05,.0),'bra':(.06,.24,2,.012,.8),'tru':(.035,.18,3,.012,.85),'hrn':(.08,.3,2,.012,.7),'ah':(.22,.45,7,.02,.12),'oh':(.26,.5,6,.016,.1),'mm':(.3,.6,5,.01,.1),'sub':(.2,.4,0,0,0)}
def druh(kind,m): return 'kon' if kind=='str' and m<40 else 'cel' if kind=='str' and m<54 else kind
def sek(kind,m,dur,v=.8,at=None,rl=None,gl=0,morph=None,trem=0,hr=None,akc=0,rr=0):
    """Sekcia na jednom tóne -> stereo. v = sila 0..1 alebo (začiatok, vrchol, koniec): mení hlasitosť aj JAS.
    gl = o koľko poltónov príde výška odinakiaľ (legato), morph=(0,1) samohláska óh->áh, trem = tremolo 0..1, hr = podiel sólistov, akc = dôraz"""
    kd=druh(kind,m); a0,r0,vb,air,h0=SEK[kd]; at=a0 if at is None else at; rl=r0 if rl is None else rl; hr=h0 if hr is None else hr
    n=int((dur+rl)*SR); t=rcas(n); K=len(t); r=seed(kind,m,dur,v,rr); vc=tvar(v,t,dur)
    e=np.clip(t/max(at,.004),0,1)**1.25*np.clip((dur+rl-t)/rl,0,1)**2; zv=1+akc*np.exp(-t/.11); b=np.clip(vc*(.45+.55*e)*zv,0,1); am=e*(.07+.93*np.clip(vc,0,1.2)**1.4)*zv
    c=3*np.sin(TAU*r.uniform(.5,.8)*t+r.uniform(0,6))+vb*np.sin(TAU*r.uniform(4.9,5.6)*t+r.uniform(0,6))*np.clip((t-.2)/.5,0,1)
    if gl: c=c+100*gl*np.exp(-t/.045)
    elif kd in('bra','tru','hrn'): c=c-45*np.exp(-t/.035)
    m0=2*int(np.floor(m/2)); N=1<<LN; ph=np.cumsum(hore(2**((m-m0)/12+c/1200),n),dtype=np.float64)+r.integers(0,N); i=ph.astype(np.int64); fr=(ph-i).astype(F)[:,None]; i&=N-1; j=(i+1)&(N-1); w=_vahy(b)
    def cit(k,w):
        o=np.zeros((n,2),F)
        for q,ww in zip(JAS,w):
            if ww.max()>.004: T=tab(k,m0,q); a=T[i].view(np.int16).reshape(-1,2).astype(F); d=T[j].view(np.int16).reshape(-1,2).astype(F); d-=a; d*=fr; a+=d; a*=(hore(ww,n)/5000)[:,None]; o+=a
        return o.T
    if morph is not None and kd in('ah','oh'): q=tvar(morph,t,dur); y=cit('oh',[x*(1-q) for x in w])+cit('ah',[x*q for x in w])
    else: y=cit(kd,w)
    if hr: y=y*F(1-.45*hr)+hraci(kd if morph is None else 'ah',m,n,w,r,gl,3 if hr>.3 else 2)*F(hr*1.05)
    if trem:
        f=r.uniform(11.5,13.5); y=y*np.stack([hore(1-trem*(.5+.5*np.cos(TAU*f*t+1.6*nekr(K,r,3)+k))**1.5*.85,n) for k in(0,1.3)])
    if air: y=y+np.stack([sum_(n,1600,6000,r) for _ in 'LR'])*hore(air*(1+3.5*np.exp(-t*16)),n)
    return (y*hore(am,n)).astype(F)
def hraci(kind,m,n,w,r,gl=0,vo=3):  # pár skutočných hráčov: vlastný nástup, ladenie, vibrato, chvenie pier; w = váhy jasu
    t=rcas(n); K=len(t); o=np.zeros((2,n),F); de,vi,on={'bra':(5,5,.018),'tru':(4,8,.012),'hrn':(5,4,.02)}.get(kind,(7,16,.03) if kind in('str','cel','kon') else (9,26,.05)); TW=[(cykl(kind,m,q),hore(x,n)) for q,x in zip(JAS,w) if x.max()>.004]
    for k in range(vo):
        c=r.normal(0,de)+2.5*nekr(K,r)+vi*np.sin(TAU*r.uniform(4.7,6.1)*t+r.uniform(0,6))*np.clip((t-r.uniform(.15,.35))/.5,0,1)+(100*gl*np.exp(-t/.05) if gl else -60*np.exp(-t/.03) if kind in('bra','tru','hrn') else 0)
        x=np.cumsum(hore(hz(m)/SR*TS*2**(c/1200),n),dtype=np.float64)+r.uniform(0,TS); i=x.astype(np.int64); fr=(x-i).astype(F); i&=TS-1; y=0
        for T,ww in TW: a=T[i]; y=y+(a+(T[i+1]-a)*fr)*ww
        s=r.uniform(0,on); y=y*hore((1+.05*nekr(K,r,8))*np.clip((t-s)/.012,0,1),n); p=((k/(vo-1)*2-1)*.65+1)*np.pi/4; o[0]+=y*F(np.cos(p)); o[1]+=y*F(np.sin(p))
    return o*F(1.2/np.sqrt(vo))
def ens(kind,m,dur,v=.8,at=.12,rl=.3,vo=6,det=9,vib=13,w=.8,sw=0): return sek(kind,m,dur,(max(0,v-sw*.5),min(1,v+sw*.5)) if sw else v,at,rl)
def spic(m,dur=.14,v=.8,rr=0,kind='str'):
    """krátky úder sláčikom, tri rôzne verzie (rr); bas dlhšie znie"""
    def f():
        r=seed('sp',m,v,rr); q=druh(kind,m); y=sek(kind,m,dur*.55,min(1,v*1.05),.007+.004*r.uniform(),.2+(.06 if m<50 else 0),hr=.3,akc=.35,rr=100+rr); n=y.shape[1]; t=np.arange(n,dtype=F)/SR
        y=y*np.exp(-t*r.uniform(6.5,9)/(.6+dur*3)); y/=np.sqrt((y[:,:int(.07*SR)]**2).mean()); return ((y+np.stack([sum_(n,900,4200,r) for _ in 'LR'])*np.exp(-t*r.uniform(70,95))*(.3+.4*v))*v).astype(F)
    v=round(v,1); dur=round(dur,2); m=int(m); rr%=3; return _K(('sp',kind,m,dur,v,rr),f)
def zbor_ha(m,v=.9,rr=0,dur=.17):
    """krátky výkrik zboru (dych h + áh)"""
    def f():
        y=sek('ah',m,dur,(v,v,v*.6),.018,.22,hr=.35,akc=.3,rr=rr); n=y.shape[1]; t=np.arange(n,dtype=F)/SR; r=seed('ha',m,rr); return (y+np.stack([sum_(n,700,3600,r) for _ in 'LR'])*np.clip(t/.012,0,1)*np.exp(-t*26)*.55*v).astype(F)
    v=round(v,1); dur=round(dur,2); m=int(m); rr%=3; return _K(('ha',m,v,rr,dur),f)
# ---------- sólisti: jeden dych cez celú frázu ----------
# druh: (vlna, vibrato, rýchlosť, kĺzanie, dych, telo, priamy podiel)
SO={'flu':('flu',16,5.1,.022,.045,[],1),'ney':('ney',30,4.9,.045,.13,[(1150,.35,500)],1),'dud':('dud',26,5.2,.05,.022,[(520,1.,130),(1180,.6,220),(2100,.25,350)],.45),
 'aul':('ree',22,5.6,.028,.02,[(980,1.,170),(1900,.8,260),(3100,.45,420)],.22),'hus':('zdr',24,5.6,.04,.03,[(285,.7,60),(470,.9,90),(1050,.5,220),(2500,.55,700)],.3),
 'cel':('zdr',22,5.3,.045,.03,[(115,.6,30),(215,.9,50),(400,.7,90),(900,.5,260),(2000,.35,600)],.28),'hlas':('hla',42,5.5,.05,.025,[(800,1.,90),(1180,.7,110),(2900,.45,190),(3900,.25,260)],.05),
 'bra':('bra',9,5.,.03,.012,[],1),'hrn':('hrn',8,4.9,.035,.012,[],1),'tru':('tru',12,5.4,.022,.01,[],1)}
def solo(kind,notes,v=.8,vib=None,gl=None,br=None,ozd=0,rr=0):
    """Sólo: notes=[(midi|None, sek)]. Klenba frázy, nádych v pauze, vibrato až po nástupe, ozd = pravdepodobnosť ozdoby (0..1)"""
    ty,vb0,vr,gl0,br0,telo,pr=SO[kind]; vib=vb0 if vib is None else vib; gl=gl0 if gl is None else gl; br=br0 if br is None else br
    N=int((sum(d for _,d in notes)+.7)*SR); p=np.zeros(N,F); a=np.zeros(N,F); vb=np.zeros(N,F); ch=np.zeros(N,F); r=seed('solo',kind,notes,rr); last=next(m for m,_ in notes if m); i=0.; T=np.arange(N,dtype=F)/SR
    fr=[]; k=0  # frázy = súvislé tóny medzi pauzami
    for j,(m,d) in enumerate(notes):
        if m and (j==0 or not notes[j-1][0]): k=j
        fr.append(k)
    top=max(m for m,_ in notes if m); low=min(m for m,_ in notes if m)
    for j,(m,d) in enumerate(notes):
        s,e=int(i*SR),int((i+d)*SR); L=e-s
        if m:
            q=[x for x in range(len(notes)) if fr[x]==fr[j] and notes[x][0]]; po=(q.index(j)+.5)/len(q); u=np.linspace(0,1,L,dtype=F); g=(.74+.26*np.sin(np.pi*po**.8))*(.92+.08*(m-low)/max(1,top-low))*r.uniform(.95,1.04)
            a[s:e]=g*((.8+.24*np.sin(np.pi*u**.75)-.12*u**2) if d>.8 else 1-.16*u*u); pred=notes[j-1][0] if j else None; w=int(.035*SR)
            if pred==m: a[s:s+w]*=.25
            elif pred: a[s:s+w]*=.72
            else: ch[s:s+int(.09*SR)]=1
            if j+1==len(notes) or not notes[j+1][0]: f=min(L,int(.16*SR)); a[e-f:e]*=np.linspace(1,.35,f)
            vb[s:e]=np.clip((np.arange(L)/SR-r.uniform(.14,.24))/.45,0,1)*(1 if d>.35 else .4); p[s:e]=m
            if ozd and d>.3 and r.uniform()<ozd: z=int(r.uniform(.05,.075)*SR); p[s:s+z]=m+(1 if r.uniform()<.55 else 2 if r.uniform()<.6 else -1)
            if j+1<len(notes) and not notes[j+1][0]: p[e:]=m
            last=m
        else: p[s:e]=last
        i+=d
    p[int(i*SR):]=last; p[p==0]=last; p=smooth(p,gl/2); a=smooth(a,.022)*np.clip(T/.03,0,1); vb=smooth(vb,.05)
    c=p+vb*vib/100*(1+.25*neklud(N,r,1.5))*np.sin(TAU*np.cumsum(vr*(1+.05*neklud(N,r,1)),dtype=np.float64)/SR)+.035*neklud(N,r,4)-.35*smooth(ch,.02)*(kind not in('bra','tru'))
    ph=np.cumsum(440*2**((c-69)/12),dtype=np.float64)/SR; b=np.clip(a*(.12+.85*v)*(1+.06*neklud(N,r,6)),0,1); y=_vlna(ty,top,ph,b)
    if telo: y=reson(y,telo,pr)
    y=y*a**1.3*(1+.05*vb*np.sin(TAU*vr*T)); y/=np.sqrt((y[a>.3]**2).mean()); du=sum_(N,900 if kind in('ney','flu') else 1500,5200,r)*(.75+.25*neklud(N,r,9))
    return pan((y+du*(a*br*3+smooth(ch,.018)*br*5))*v*1.05,0)
def roh(notes,v=.9,n=3):
    """vojnové rohy: nábeh výšky zospodu, praskavý jas v sile"""
    o=0
    for i in range(n): o=o+bal(solo('bra',[(m+(-.07,.05,.09,-.04)[i] if m else None,t) for m,t in notes],v,9,.05+.012*i,.012,rr=i),(i-(n-1)/2)*.4)
    e=kpr(np.abs(o).mean(0),2400); e/=e.max()+1e-9; return (np.tanh(o*(.7+1.5*v*e**2))*v).astype(F)
def braam(m,d,v=1.,pad=0):
    """mohutný úder žesťov s hlbokým základom; pad = o koľko poltónov na konci klesne"""
    def f():
        P=[(1,m,'bra',.8),(.85,m-12,'bra',.7),(.5,m+7,'bra',.8),(.7,m-12,'str',0)]; ys=[g*sek(k,x,d,(v,v*.85,v*.5),.035,1.1,hr=h,akc=.3) for g,x,k,h in P]; n=min(q.shape[1] for q in ys); y=sum(q[:,:n] for q in ys); t=np.arange(n,dtype=F)/SR
        if pad: ix=np.cumsum(2**(-pad/12*np.clip(t/d-.45,0,1))); y=np.stack([np.interp(ix,np.arange(n),c) for c in y])
        return (np.tanh(y*(1.1*np.exp(-t*1.3)+.45)*(1+.12*np.sin(TAU*27*t)*np.exp(-t*2)))*v).astype(F)
    m=int(m); d=round(d,2); v=round(v,1); return _K(('braam',m,d,v,pad),f)
# ---------- struny: Karplus-Strong ----------
STR={'oud':(.17,.24,(0,5),3.),'lyra':(.3,.12,(0,),4.5),'harfa':(.45,.2,(0,),4.),'kitara':(.22,.17,(0,3),4.),'kanun':(.12,.07,(-3,0,4),3.4),'pizz':(.33,.55,(-6,0,7),.9)}
TEL={'oud':[(110,.7,18),(230,1.,26),(420,.7,40),(900,.35,90)],'lyra':[(210,.6,22),(480,.8,45),(1150,.5,110),(2300,.4,200)],'harfa':[(150,.5,30),(330,.5,50),(700,.3,90)],'kitara':[(150,.6,24),(330,.9,40),(760,.5,80),(1900,.3,220)],'kanun':[(260,.6,40),(620,.6,80),(1500,.6,200),(3100,.4,400)],'pizz':[(115,.5,30),(280,.8,60),(460,.7,90)]}
def struna(m,v=.8,dur=2.4,kind='oud',rr=0):
    """brnknutá struna; tichšie = tmavšie, rr mení miesto brnknutia"""
    def f():
        pp,mute,det,dec=STR[kind]; r=seed(kind,m,v,rr); pp*=r.uniform(.85,1.18); n=int(dur*SR); o=np.zeros(n)
        for d in det:
            f=hz(m+(d+r.uniform(-1,1))/100); P=int(SR/f-mute*.5); x=band(r.normal(size=P*4),40,900+8500*v**1.5)[:P]; x=x-x.mean(); c=max(1,int(P*pp)); x=x-np.roll(x,c); x/=np.abs(x).max()
            g=10**(-3*P/SR/dec); B=[np.zeros(P),x]; h=mute*.5
            for _ in range(int(n*1.03/P)+2): p=B[-1]; B.append(g*((1-h)*p+h*np.concatenate([B[-2][-1:],p[:-1]])))
            y=np.concatenate(B[1:]); o+=np.interp(np.arange(n)*(P+h)*f/SR,np.arange(len(y)),y)/len(det)
        t=np.arange(n)/SR; o=reson(o,[(a*r.uniform(.98,1.02),g,w) for a,g,w in TEL[kind]])+band(r.normal(size=n),700,3800)*np.exp(-t*240)*.12*v; o=o*np.clip(t/.0012,0,1)*np.clip((dur-t)/.15,0,1); return (o/np.abs(o).max()*v).astype(F)
    v=min(1.,max(.1,round(v,1))); rr%=3; m=round(m,2); dur=round(dur,1); return _K(('st',kind,m,v,dur,rr),f)
def zvon(m,v=.8,dur=4.,kind='zvon',rr=0):
    """zvon / zvonkohra / kryštál / drevená tyč (marimba)"""
    def f():
        P={'zvon':[(.5,.5,.5),(1,1,.7),(1.183,.7,.9),(1.506,.5,1.1),(2,.9,1.3),(2.514,.35,2.),(2.662,.3,2.2),(3.011,.3,2.6),(4.166,.2,4),(5.43,.12,6)],'glo':[(1,1,1.3),(2.756,.4,3),(5.404,.18,7),(8.93,.06,14)],'kry':[(1,1,.9),(2.002,.3,1.4),(3.01,.12,2.2)],'mar':[(1,1,5),(3.93,.28,14),(9.2,.1,34)]}[kind]
        n=int(dur*SR); t=np.arange(n,dtype=F)/SR; r=seed(kind,m,rr); y=sum(a*v**(.35*i)*np.exp(-t*d)*(np.sin(TAU*hz(m)*q*t+r.uniform(0,6))+.5*np.sin(TAU*hz(m)*q*1.0012*t+r.uniform(0,6))) for i,(q,a,d) in enumerate(P) if hz(m)*q<15000)
        if kind!='kry': y=y+band(r.normal(size=n),600,4000)*np.exp(-t*150)*.25*v
        y=y*np.clip(t/(.03 if kind=='kry' else .0015),0,1)*np.clip((dur-t)/.3,0,1); return (y/np.abs(y).max()*v).astype(F)
    v=min(1.,max(.1,round(v,1))); rr%=3; m=round(m,2); dur=round(dur,1); return _K(('zv',kind,m,v,dur,rr),f)
def pluck(m,v=.8,dur=2.4,kind='lyra',rr=0): return zvon(m,v,max(dur,3.) if kind!='mar' else 1.,kind,rr) if kind in('zvon','glo','kry','mar') else struna(m,v,1. if kind=='pizz' else dur,kind,rr)
# ---------- bicie ----------
MOD=[(1,1),(1.594,.8),(2.136,.6),(2.296,.5),(2.653,.4),(2.918,.35),(3.156,.3),(3.5,.25),(3.6,.2),(4.06,.18)]
BL={'taiko':(62,1.5,.35,.5,[(140,.5,30),(310,.3,60)],2.4),'odaiko':(43,2.6,.3,.35,[(90,.6,18),(210,.3,50)],3.6),'ram':(88,1.1,.22,.8,[(190,.4,40),(520,.4,90)],1.4),'bendir':(105,.9,.18,.9,[(240,.4,60),(1500,.35,400)],1.2),
 'vojna':(74,.55,.4,1.,[(170,.6,50),(700,.3,150)],1.1),'tom':(108,.75,.32,.7,[(230,.5,50),(520,.3,110)],1.2),'dum':(92,.8,.3,.5,[(180,.5,36),(420,.35,90)],1.2),'bum':(52,1.1,.45,.6,[(110,.6,24)],1.8)}
def blana(k,v=1.,rr=0):
    """membrána: tóny kruhovej blany, pokles výšky podľa sily, miesto úderu, korpus"""
    f0,dec,gl,sl,shell,D=BL[k]; r=seed('bl',k,v,rr); n=int(D*SR); t=np.arange(n)/SR; po=r.uniform(.25,.5); y=np.zeros(n); gli=np.cumsum(1+gl*v*np.exp(-t*26)); f0*=r.uniform(.985,1.015)
    for i,(m,a) in enumerate(MOD): y+=a*(abs(np.cos(i*1.7*po*3)) if i else 1)*v**(.25*i)*np.sin(TAU*f0*m*r.uniform(.985,1.015)/SR*gli)*np.exp(-t*(6.9/dec)*(1+.75*i))
    z=r.normal(size=n); y+=sl*v**1.5*(band(z,300,1200+4200*v)*np.exp(-t*85)*1.2+band(z,60,500)*np.exp(-t*24)*.7); y=reson(y,shell)
    if k=='bendir': y=y+.4*np.tanh(3*band(y*np.sin(TAU*173*t),600,4200))*np.exp(-t*7)
    y=np.tanh(1.5*y/np.abs(y).max())/np.tanh(1.5); y[:36]*=np.linspace(0,1,36); y[-2400:]*=np.linspace(1,0,2400); return y
DD={'tek':.3,'ka':.16,'timp':2.8,'snare':.4,'cym':4.5,'tam':7.,'imp':4.,'anv':1.6,'shk':.13,'tick':.12,'clap':.4,'sis':.5,'zil':1.8,'retaz':.8,'drevo':.35,'pal':.12}
def drum(k,v=1.,var=0,rr=0):
    """Bicie, mono, špička = v. rr = 4 rôzne údery. var = výška v Hz pre timp"""
    if k=='kick': k='bum'
    def f():
        if k in BL: return (blana(k,v,rr)*v).astype(F)
        r=seed('dr',k,v,var,rr); n=int(DD[k]*SR); t=np.arange(n)/SR; z=r.normal(size=n); s=r.uniform(.985,1.015); si=lambda f,d,a=1.:a*np.sin(TAU*f*s*t+r.uniform(0,6))*np.exp(-t*d); q=lambda f0,f1,c,d:np.sin(TAU*s*np.cumsum(f1+(f0-f1)*np.exp(-t*c))/SR)*np.exp(-t*d)
        if k=='timp': y=sum(a*v**(.2*i)*np.sin(TAU*var*np.cumsum(m*(1+.012*v*np.exp(-t*9)))/SR+i*r.uniform(.5,1.5))*np.exp(-t*d) for i,(m,a,d) in enumerate([(1,1,1.5),(1.504,.62,2.1),(1.99,.42,2.9),(2.44,.27,3.8),(2.89,.16,5),(.5,.16,7)]))+band(z,80,500+1600*v)*np.exp(-t*48)*.65*(.4+v)
        elif k=='tek': y=.5*q(430,370,40,26)+si(905,40,.25)+band(z,1200,5200)*np.exp(-t*42)*.9
        elif k=='ka': y=.4*q(760,690,40,55)+band(z,1800,6500)*np.exp(-t*75)
        elif k=='snare': y=.6*q(230,182,40,19)+.3*q(350,298,40,26)+band(z,1100,3500+3500*v)*(np.exp(-t*(20-6*v))*.75+np.exp(-t*90))*(.3+.7*v)
        elif k=='imp': y=1.2*q(88,34,9,1.6)+.6*q(150,52,14,3)+band(z,40,420)*np.exp(-t*7)*1.3+band(z,700,4500)*np.exp(-t*20)*.45
        elif k=='shk': y=band(z,3800,9000)*np.sin(np.pi*np.clip(t/(.09+.03*r.uniform()),0,1))**2
        elif k=='sis': y=sum(np.roll(band(r.normal(size=n),2600,8200),0)*np.clip((t-o)/.002,0,1)*np.exp(-np.clip(t-o,0,9)*d) for o,d in((0,34),(.03+.02*r.uniform(),24),(.075,18)))+sum(si(f,16,.18) for f in r.uniform(2800,7000,6))
        elif k=='zil': y=sum(si(f*(1+.002*i),d,a) for i,(f,d,a) in enumerate([(2480,2.4,1),(2496,2.6,.9),(4120,4,.5),(5630,6,.35),(6910,9,.2)]))+band(z,3000,8000)*np.exp(-t*90)*.4
        elif k=='tick': y=si(1850,60,.8)+si(2960,85,.5)+band(z,1500,6000)*np.exp(-t*160)*.5
        elif k=='pal': y=si(1150,60)+si(1730,85,.5)+band(z,900,4500)*np.exp(-t*200)*.6
        elif k=='drevo': y=q(330,300,50,17)+si(790,34,.4)+band(z,500,2600)*np.exp(-t*90)*.5
        elif k=='clap': y=sum(band(r.normal(size=n),500,2600)*np.clip((t-o)/.001,0,1)*np.exp(-np.clip(t-o,0,9)*34) for o in(0,.011,.019,.03))
        elif k=='anv': y=sum(si(f,d,a) for f,d,a in((523,4,1),(1187,4.5,.9),(1843,6,.7),(2711,8,.5),(3989,12,.28),(5203,18,.14)))+band(z,1500,6500)*np.exp(-t*95)*.7*v
        elif k=='retaz':
            y=np.zeros(n)
            for o in np.sort(r.uniform(0,.45,11)): i=int(o*SR); w=n-i; y[i:]+=r.uniform(.3,1)*(np.sin(TAU*r.uniform(1400,4200)*t[:w])+.6*np.sin(TAU*r.uniform(2500,6000)*t[:w]))*np.exp(-t[:w]*r.uniform(25,60))
        else:  # činel a tamtam: pásma doznievajú rôzne rýchlo + hustý zhluk tónov
            lo=k=='tam'; y=sum(a*band(r.normal(size=n),f0,f1)*np.exp(-t*d) for f0,f1,a,d in(((180,500,1.,.55),(500,1400,.8,.8),(1400,4000,.45,1.6)) if lo else ((900,2500,.5,1.),(2500,5000,.8,1.5),(5000,9500,.7,3.2))))
            for i in range(50): y+=.07*np.sin(TAU*r.uniform(*((85,1500) if lo else (900,7500)))*t+r.uniform(0,6))*np.exp(-t*r.uniform(.5,2.2))
            y*=np.clip(t/(.09 if lo else .003),0,1)**.6
        y=y/np.abs(y).max(); y[:40]*=np.linspace(0,1,40); y[-2400:]*=np.linspace(1,0,2400); return (y*v).astype(F)
    v=min(1.,max(.1,round(v,1))); var=round(float(var),1); rr%=4; return _K(('d',k,v,var,rr),f)
# ---------- ruchy a prostredie ----------
def swell(d,lo=900,hi=8000,v=1.):
    """nárast šumu pred vrcholom, filter sa otvára"""
    n=int(d*SR); t=np.linspace(0,1,n,dtype=F); r=seed('sw',d,lo); return (np.stack([sum_(n,300,1200,r)*(1-t)*.5+sum_(n,lo,hi*.45,r)*t+sum_(n,lo*2,hi,r)*t**3 for _ in 'LR'])*t**2.6*np.clip((1-t)*d/.03,0,1)*v*.5).astype(F)
def obrat(d,v=1.):
    """obrátený činel presne po dobu d"""
    n=int(d*SR); y=np.zeros((2,n),F)
    for c in(0,1): q=drum('cym',1.,0,c)[:n][::-1]; y[c,n-len(q):]=q
    t=np.linspace(0,1,n,dtype=F); return y*t**1.6*np.clip((1-t)*d/.025,0,1)*v
def prostredie(k,d,v=1.):
    """vietor, vlny, ohen, kvapky, cvrcky, piesok, dav — ticho pod hudbu, stereo"""
    n=int(d*SR); t=np.arange(n,dtype=F)/SR; r=seed('am',k,d); o=[]
    for c in(0,1):
        if k in('vietor','piesok'): g=np.exp(.55*neklud(n,r,.25)); w=np.clip(.5+.4*neklud(n,r,.18),0,1); y=(sum_(n,120,420,r)*(1-w)*1.6+sum_(n,380,950,r)*w+(sum_(n,2500,6500,r)*.45*w if k=='piesok' else 0))*g*.5
        elif k=='vlny': y=sum((sum_(n,90,700,r)*.8+sum_(n,700,3200,r)*q**2*.6)*q for q in[np.clip(np.sin(TAU*(t/p+f)),0,1)**2 for p,f in((d/round(d/8.3),.1+.05*c),(d/round(d/11.7),.55-.04*c))])
        elif k=='ohen':
            y=sum_(n,60,320,r)*.35*(1+.4*neklud(n,r,6)); im=np.zeros(n,F); q=r.integers(0,n-400,int(d*9)); im[q]=r.exponential(1,len(q)); y=y+band(konv(im,np.exp(-np.arange(300)/45)*r.normal(size=300)),700,5200)*1.1
        elif k=='kvapky':
            y=np.zeros(n,F)
            for q in r.uniform(0,max(.1,d-.4),int(d*.7)): w=int(.25*SR); i=int(q*SR); u=t[:w]; f=r.uniform(700,1900); y[i:i+w]+=(r.uniform(.2,1)*np.sin(TAU*f*(u+1.8*u*u))*np.exp(-u*24)*np.clip(u/.002,0,1))[:n-i]
        elif k=='cvrcky': y=sum(np.sin(TAU*f*t)*np.clip(np.sin(TAU*p*t+c),0,1)**4*np.clip(.5+.8*neklud(n,r,.3),0,1)*.2 for f,p in((3300+60*c,17),(3850,21),(2900,13)))
        elif k=='dav': y=sum(sum_(n,a,b,r)*np.exp(.35*neklud(n,r,h)) for a,b,h in((250,700,2.5),(600,1500,4),(1300,2800,5)))*.4*np.exp(.3*neklud(n,r,.2))
        o.append(y)
    y=np.stack(o); y*=np.clip(t/.8,0,1)*np.clip((d-t)/.8,0,1); return (y*v).astype(F)
# ---------- priestor ----------
# názov: (predstih s, násobok doznievania pásiem 60-350/-1400/-4500/-11000, sila skorých odrazov, ich rozptyl s)
MIEST={'sien':(.020,(1.,.95,.68,.36),1.,.07),'chram':(.034,(1.05,1.,.8,.45),.9,.11),'jaskyna':(.045,(1.25,1.,.55,.25),1.6,.16),'vonku':(.055,(.6,.75,.62,.35),2.2,.22),'komora':(.010,(.8,.9,.72,.42),1.4,.04)}
def ir(T=2.8,miesto='sien'):
    pre,Q,er,ro=MIEST[miesto]; n=int(T*1.25*SR); t=np.arange(n)/SR; o=[]
    for c in range(2):
        r=seed('ir',miesto,c); y=sum(g*band(r.normal(size=n),lo,hi)*np.exp(-6.9*t/(T*q)) for (lo,hi),q,g in zip(((60,350),(350,1400),(1400,4500),(4500,11000)),Q,(.75,1.,.9,.7)))*np.clip(t/.035,0,1)**.7; k=int((pre+.003*c)*SR); y=np.concatenate([np.zeros(k),y])[:n]
        for i in range(12): y[int(r.uniform(.006,ro)*SR)]+=r.choice([-1,1])*r.uniform(2,6)*er
        y=band(y,170,12000); o.append(y/np.sqrt((y**2).sum()))
    return np.stack(o).astype(F)
def izba():  # blízke odrazy pódia
    n=int(.5*SR); t=np.arange(n)/SR; o=[]
    for c in range(2):
        r=seed('izba',c); y=band(r.normal(size=n),150,7000)*np.exp(-t*17)*.25
        for i in range(16): y[int(r.uniform(.004,.05)*SR)]+=r.choice([-1,1])*r.uniform(.5,2)
        y=band(y,140,7500); o.append(y/np.sqrt((y**2).sum()))
    return np.stack(o).astype(F)
def verb(x,T=2.8,miesto='sien'): return konv(x,ir(T,miesto))
def master(x): return filt(x,lambda f:10**((1.5/(1+(f/75)**4)-2.8*np.exp(-(np.log2(f/330)/.8)**2)+6./(1+(2500/f)**2)-1.2*np.exp(-(np.log2(f/2600)/.8)**2))/20)/(1+(27/f)**6)**.5/(1+(f/16000)**6)**.5)
def monobas(y,f0=120): m=y.mean(0); s=y[0]-m; s=filt(s,lambda f:1/(1+(f0/f)**4)**.5); return np.stack([m+s,m-s])
# ---------- hlasitosť (BS.1770) ----------
_kw={}
def _kv(x):
    N=nf(x.shape[-1]+2048)
    if N not in _kw:
        c=np.cos(TAU*np.arange(N//2+1)/N); m2=lambda q:q[0]**2+q[1]**2+q[2]**2+2*(q[0]*q[1]+q[1]*q[2])*c+2*q[0]*q[2]*(2*c*c-1)
        _kw[N]=np.sqrt(m2((1.53512485958697,-2.69169618940638,1.19839281085285))/m2((1.,-1.69065929318241,.73248077421585))*np.maximum(m2((1.,-2.,1.)),0)/m2((1.,-1.99004745483398,.99007225036621))).astype(F)
    return np.fft.irfft(np.fft.rfft(x.astype(F),N)*_kw[N],N)[...,:x.shape[-1]]
def _blok(x,w,h):
    P=np.concatenate([[0],np.cumsum((_kv(np.atleast_2d(x)).astype(np.float64)**2).sum(0))]); W,H=int(w*SR),int(h*SR); i=np.arange(0,len(P)-1-W+1,H); return (P[i+W]-P[i])/W
_L=lambda p:-.691+10*np.log10(np.maximum(p,1e-12))
def lufs(x): p=_blok(x if x.ndim==2 else np.stack([x,x]),.4,.1); p=p[_L(p)>-70]; return float(_L(p[_L(p)>_L(p.mean())-10].mean())) if len(p) else -99.
def lra(x): p=_blok(x if x.ndim==2 else np.stack([x,x]),3.,.5); p=p[_L(p)>-70]; q=_L(p[_L(p)>_L(p.mean())-20]); return float(np.percentile(q,95)-np.percentile(q,10))
def _fir():
    k=np.arange(-8,8); return [np.sinc(k+1-f)*np.cos(np.pi*(k+1-f)/18)**2 for f in(.25,.5,.75)]
def nad4(x): return [x]+[np.convolve(x,h[::-1],'same').astype(F) for h in _fir()]  # medzivzorky pre pravú špičku
def spicka(y): return float(max(np.abs(q).max() for c in np.atleast_2d(y) for q in nad4(c)))
# ---------- dynamika ----------
def _per(p,fn): k=min(len(p),SR); return fn(np.concatenate([p[-k:],p,p[:k]]))[k:-k]  # výpočet cez spoj slučky
def lepidlo(w,pomer=1.3,pod=-1.):  # jemná spoločná kompresia, w = mono RMS obálka zdroja
    e=np.sqrt(np.maximum(_per((w**2).mean(0),lambda q:kpr(q,.12*SR)),1e-12)); th=np.sqrt((w**2).mean())*10**(-pod/20); return _per(np.minimum(1,(e/th)**(1/pomer-1)),lambda q:kpr(q,.18*SR))
def strop(g,la=.004,rl=.11):  # vyhladí potrebné stlmenie s predstihom
    def f(g): w=int(la*SR); s=1-(-kmax(-g,2*w+1)); return 1-kpr(np.maximum(s,pol(s,rl)),w)
    return np.clip(_per(g,f),0,1)
def limit(y,c=.84,**k): p=np.max([np.abs(q) for ch in y for q in nad4(ch)],0); return y*strop(np.minimum(1,c/np.maximum(p,1e-9)),**k)
# ---------- partitúra ----------
Q={'':(0,4,7),'m':(0,3,7),'5':(0,7,12),'d':(0,3,6),'M7':(0,4,7,11),'m7':(0,3,7,10),'7':(0,4,7,10),'s':(0,5,7),'2':(0,2,7),'+':(0,4,8),'m9':(0,3,7,14),'d7':(0,3,6,9)}
# spoločné vyváženie zberníc (násobok) — ladené meraním, skladateľ mení len s.mix
MIX=dict(taiko=.85,odaiko=.9,vojna=.75,tom=.8,bum=.9,ram=.8,bendir=.75,dum=.8,tek=1.,ka=.9,snare=1.1,cym=1.3,tam=1.1,shk=1.,sis=.9,zil=.6,tick=.8,pal=.8,anv=.7,retaz=.7,drevo=.8,clap=.8,imp=1.,timp=.75,strp=1.,bas=1.,ahp=.95,ohp=1.,spic=.75,hsp=.55,stab=.8,rise=.6,rev=.7,zbor=.5,zborha=.8,bram=.8,strm=1.05,hrnm=.9,braam=.8,trem=1.,harfa=1.35,lyra=1.25,oud=1.2,kitara=1.25,kanun=1.1,pizz=1.5,amb=1.)
MIX.update({k+'s':.5 for k in('flu','ney','dud','aul','hus','cel','hlas','bra','hrn','tru')},rohy=.7)
DUCK={'bas':.22,'strp':.28,'ahp':.25,'ohp':.25,'dron':.25,'stab':.1}; KLUC=('taiko','odaiko','imp','bum','vojna','dum')
CIEL={'lobby':(-17,None),'zona':(-17,-14.5),'boss':(-13,None),'koniec':(-14,None)}
_M=[4.]
class S:
    """Partitúra jednej skladby. Čas = doby (štvrťová nota = 1), t(takt) prevedie takt na dobu"""
    def __init__(s,name,bpm,bars,tail=None,metrum=(4,4),dozvuk=2.8,miesto='sien',druh='zona'):
        s.n=name; s.b=60/bpm; s.bars=bars; s.m=4*metrum[0]/metrum[1]; _M[0]=s.m; s.L=bars*s.m*s.b; s.T=dozvuk; s.miesto=miesto; s.druh=druh; s.tail=min(5.5,max(3.,dozvuk*1.35+.6)) if tail is None else tail
        s.N=int((s.L+s.tail)*SR); s.bus={}; s.mix={}; s.kr={}; s.sto=[]; s.tr=0; s.hum=1.; s.rc={}; s.r=seed('cas',name)
    def t(s,takt): return takt*s.m
    def tonina(s,n): s.tr=n  # od tohto volania znie všetko o n poltónov inde
    def rr(s,k): s.rc[k]=s.rc.get(k,-1)+1; return s.rc[k]
    def cas(s,ms=6): return float(np.clip(s.r.normal(0,ms),-2.2*ms,2.2*ms))*s.hum/1000/s.b  # ľudská nepresnosť v dobách
    def put(s,y,beat,bus,g=1.,p=0.,send=.3,lay=0):
        """vloží zvuk na dobu beat do zbernice bus; send = vzdialenosť (.15 blízko, .35 stred, .6 ďaleko)"""
        y=pan(y,p) if y.ndim==1 else bal(y,p); i=int(beat*s.b*SR)
        if i<0:
            if i<-.08*SR: y=y[:,-i:]*np.clip(np.arange(y.shape[1]+i)/480,0,1).astype(F)
            i=0
        k=(lay,bus)
        if k not in s.bus: s.bus[k]=[np.zeros((2,s.N),F),send]
        n=min(y.shape[1],s.N-i)
        if n>0: s.bus[k][0][:,i:i+n]+=y[:,:n]*F(g)
    def krivka(s,bus,body): s.kr[bus]=body  # bus|None(všetko)|(vrstva,bus): [(doba, dB), ...]
    def stop(s,b0,b1,okrem=(),lay=None): s.sto.append((b0,b1,tuple(okrem),lay))  # náhle ticho, sála doznie
    def _uprav(s,k,x):
        l,b=k; g=MIX.get(b,1.)*s.mix.get(b,1.)*s.mix.get(k,1.); x=x*F(g); t=None
        for q in(None,b,k):
            if q in s.kr: t=np.arange(s.N)/SR/s.b if t is None else t; B=s.kr[q]; x=x*(10**(np.interp(t,[a for a,_ in B],[d for _,d in B])/20)).astype(F)
        for b0,b1,ok,la in s.sto:
            if b in ok or (la is not None and la!=l): continue
            i0,i1=int(b0*s.b*SR),min(s.N,int(b1*s.b*SR)-96); w=min(int(.05*SR),i1-i0); g=np.zeros(max(0,i1-i0),F); g[:w]=np.linspace(1,0,w)**2; x=x.copy(); x[:,i0:i1]*=g
        return x
    def zmies(s):
        """zmieša zbernice -> (a stereo, b mono|None); s.sprava = merania"""
        n=int(round(s.L*SR)); wrap=lambda y:np.concatenate([y[...,:n]],-1)+np.pad(y[...,n:],[(0,0)]*(y.ndim-1)+[(0,2*n-y.shape[-1])]) if y.shape[-1]<=2*n else y[...,:n]
        hall,iz=ir(s.T,s.miesto),izba(); out={}; s.sprava={}
        for l in sorted({k[0] for k in s.bus}):
            B={k:s._uprav(k,x) for k,(x,_) in s.bus.items() if k[0]==l}; key=[x for (_,b),x in B.items() if b in KLUC]; du=None
            if key: e=pol(kmax(np.abs(sum(key)).max(0),int(.01*SR)),.14); du=np.clip(e/(np.percentile(e,99.5)+1e-9)*1.2,0,1)
            dry=np.zeros((2,s.N),F); far=dry.copy(); wet=dry.copy(); near=dry.copy()
            for k,x in B.items():
                d=DUCK.get(k[1],0); x=x*(1-d*du) if d and du is not None else x; sd=s.bus[k][1]; q=np.clip((sd-.2)/.45,0,1); s.sprava[k]=float(10*np.log10((x[:,:n:3]**2).mean()+1e-9)); g=1-.42*sd
                dry+=x*F(g*(1-q)); far+=x*F(g*q); wet+=x*F(sd); near+=x*F(.22*(1-q)+.08)
            y=dry+filt(far,lambda f:1/(1+(f/6500)**2)**.5)+konv(near,iz)+konv(wet,hall)*F(1.15); y=monobas(master(y))
            if l: y=np.repeat(y.mean(0,keepdims=True),2,0)
            f=int(min(1.2,s.tail*.4)*SR); y[:,-f:]*=np.linspace(1,0,f,dtype=F)**2; g=lepidlo(wrap(y)); out[l]=y*np.concatenate([g,g])[:s.N].astype(F) if s.N<=2*n else y
        A=CIEL[s.druh]; two=1 in out; ca=10**((-4.4 if two else -3.1)/20); a=out[0]; g=10**((A[0]-lufs(wrap(a)))/20); gm=1.; per=lambda q:np.concatenate([q,q])[:s.N].astype(F)
        for _ in range(4):
            w=wrap(a)*F(g); G=strop(np.minimum(1,ca/np.maximum(np.max([np.abs(q) for c in w for q in nad4(c)],0),1e-9))); g*=10**((A[0]-lufs(w*G))/20) if _<3 else 1
        a=a*F(g)*per(G); s.sprava['gr_a']=(20*np.log10(max(1e-3,G.min())),100*(G<.89).mean()); b=None
        if two:
            x=out[1]; wa=wrap(a); ao=[nad4(c) for c in wa]; g=10**((A[0]-1.-lufs(wrap(x)))/20); c=10**(-3.1/20)
            for _ in range(5):
                bo=nad4(wrap(x)[0]*F(g)); G=np.ones(n,F)
                for q in ao:
                    for u,v in zip(q,bo): h=u+v; sg=np.sign(h); G=np.where(np.abs(h)>c,np.minimum(G,np.clip((c-sg*u)/np.maximum(sg*v,1e-9),0,1)),G)
                G=strop(G); g*=10**(.9*(A[1]-lufs(wa+wrap(x)*F(g)*G))/20) if _<4 else 1
            b=(x*F(g)*per(G))[0]; s.sprava['gr_b']=(20*np.log10(max(1e-3,G.min())),100*(G<.89).mean())
        return a,b
# ---------- zápis nôt ----------
def mel(t,tr=0):
    """"D4:2 A4:1 r:1 | ..." -> [(midi|None, doby)]; pri znaku | stráži dĺžku taktu"""
    o=[]
    for q in t.split('|'): assert '|' not in t or abs(sum(float(w.split(':')[1]) for w in q.split())-_M[0])<1e-3,f'takt nemá {_M[0]} dôb: {q}'
    for w in t.replace('|',' ').split(): n,d=w.split(':'); o.append((None if n=='r' else midi(n)+tr,float(d)))
    return o
def bars(t): return sum(d for _,d in mel(t))/_M[0]
def ch(c): m=re.match(r'([A-G][#b]?)(.*)$',c); return midi(m[1]+'0')%12,Q[m[2]]
def tones(c,lo,n):
    r,q=ch(c); z={x%12 for x in q}; o=[]; k=lo
    while len(o)<n: o+= [k] if (k-r)%12 in z else []; k+=1
    return o
def root(c,lo): return lo+(ch(c)[0]-lo)%12
def trc(cs,n):
    N='C C# D Eb E F F# G G# A Bb B'.split(); return [N[(ch(c)[0]+n)%12]+re.match(r'[A-G][#b]?(.*)',c)[1] for c in cs] if n%12 else list(cs)
def chords(t):
    """"Dm*2 Bb | C A" -> zoznam akordov, *n opakuje"""
    o=[]
    for w in t.replace('|',' ').split(): c,_,k=w.partition('*'); ch(c); o+=[c]*int(k or 1)
    return o
def hlasy(cs,lo,n,siroko=False):  # vedenie hlasov: každý akord v obrate najbližšom k predošlému
    o=[]; pr=None
    for c in cs:
        K=[tones(c,lo+k,n) for k in range(-3 if pr else 0,9 if pr else 1)]; t=min(K,key=lambda q:sum(abs(a-b) for a,b in zip(q,pr))+.35*abs(q[0]-lo)) if pr else K[0]; pr=t; o.append([t[0]]+[x+12 if siroko and i%2==1 else x for i,x in enumerate(t)][1:])
    return o
def _oblu(v,i,n,k=.16): return krat(v,1-k+k*1.5*np.sin(np.pi*(i+.5)/n))
# ---------- pomocníci partitúry (poradie parametrov ako predtým) ----------
def pads(s,cs,b0,v=.5,kind='str',g=.12,lo=55,lay=0,bl=None,sw=0,bas=True,send=.4,at=None,n=3,siroko=False,morph=None,trem=0,dych=.75,bus=''):
    """držané akordy: vedenie hlasov, každý akord sa nadýchne (dych 0..1), sw = nárast sily, bas = aj kontrabasy"""
    cs=trc(cs,s.tr); bl=bl or s.m; H=hlasy(cs,lo,n,siroko); i=0; K=len(cs)
    while i<K:
        k=1
        while i+k<K and cs[i+k]==cs[i] and k*bl*s.b<7: k+=1
        d=k*bl*s.b; w=_oblu(v,i+k/2-.5,K); vv=w if isinstance(w,tuple) else (max(.05,w-sw*.5),min(1.,w+sw*.5)) if sw else (w*(1-.3*dych),min(1.,w*(1+.12*dych)),w*(1-.38*dych)) if d>1.2 else w
        for j,m in enumerate(H[i]): s.put(sek(kind,m,d+.04,vv,at if at is None else min(at,d*.45),None if d>1 else .2,morph=morph,trem=trem,rr=i*9+j),b0+i*bl+abs(s.cas(14)),kind+'p'+bus,g,(j-(n-1)/2)*.22,send,lay)
        if bas: s.put(sek('str',root(cs[i],33),d,krat(vv,.95),.09,.3,rr=i),b0+i*bl+abs(s.cas(8)),'bas',g*1.05,0,.18,lay); s.put(sek('str',root(cs[i],33)+12,d,vv,.1,.3,rr=i),b0+i*bl+abs(s.cas(8)),'bas',g*.75,.2,.25,lay)
        i+=k
def dron(s,m,b0,beats,g=.12,v=.45,kind='str',kvinta=True,lay=0,send=.3):
    """hlboký dychový základ, sila sa pomaly vlní"""
    d=beats*s.b; k=max(2,int(d/5)); r=seed(s.n,'dron',m); m=m+s.tr
    for q,a in((0,1.),(12,.5))+(((7,.45),) if kvinta else ()): s.put(sek(kind,m+q,d,tuple(float(v*r.uniform(.6,1.15)) for _ in range(k+1)),1.8,1.8),b0,'dron',g*a,(0,.3,-.3)[(q>0)+(q==7)],send,lay)
def sing(s,kind,t,b0,v=.8,g=.3,p=0,send=.45,tr=0,lay=0,vib=None,gl=None,br=None,ozd=0):
    """sólový nástroj: flu ney dud aul hus cel hlas bra hrn tru"""
    s.put(solo(kind,[(m,d*s.b) for m,d in mel(t,tr+s.tr)],v,vib,gl,br,ozd),b0+.012/s.b,kind+'s',g,p,send,lay)
def sect(s,kind,t,b0,v=.8,g=.14,tr=0,lay=0,send=.35,at=None,octs=(0,),vo=6,p=0,bus='',hr=None,trem=0,akc=.12,morph=None):
    """melódia celej sekcie: legato, klenba frázy, oneskorenie hlbších nástrojov, octs = zdvojenie v oktávach"""
    M=mel(t,tr+s.tr); T=sum(d for _,d in M); b=0; hi=max(m for m,_ in M if m); pr=None; hr=(.45 if kind=='str' else None) if hr is None else hr
    for i,(m,d) in enumerate(M):
        if m:
            w=v if isinstance(v,(int,float)) else float(np.interp(b/T,np.linspace(0,1,len(v)),v)); f=(b%16)/16; w=min(1.,w*(.9+.14*np.sin(np.pi*f))*(1-.006*(hi-m))*(1.03 if b%s.m<.01 else 1)); D=d*s.b
            gl=0 if pr is None or pr==m or abs(pr-m)>7 else .4*(pr-m); vv=(w*.86,w,w*.8) if D>.9 else w
            for o in octs: s.put(sek(kind,m+o,max(.1,D*(1.02 if pr!=m else .93)),vv,min(SEK[druh(kind,m+o)][0]*.6 if at is None else at,D*.35),min(.28,.12+D*.2),gl,morph,trem,hr,akc if d<2 else akc*.5,i),b0+b+s.cas(7)+(.008 if o<0 else 0)/s.b,kind+'m'+bus,g,p+(.12 if o>0 else -.08 if o<0 else 0),send,lay)
        pr=m; b+=d
VEL={'X':1.,'x':.66,'o':.4,'g':.22,'f':.95,'r':.6}
def beat(s,k,pat,b0,n,g=.5,p=0,send=.3,lay=0,var=0,bl=None,hum=6,step=.25,dyn=(1,1),ks=1,vyplet=0):
    """rytmus: X silno x stredne o ticho g duch f príraz r vírenie . nič; n taktov, step = dĺžka znaku v dobách;
    dyn=(od,do) sila cez celý úsek, ks = počet hráčov naraz, vyplet = každý k-ty takt zmení výplň"""
    r=seed(s.n,k,pat,b0,lay); P=re.sub(r'[\s|]','',pat); bl=bl or s.m; K=int(round(bl/step)); bus=k; hum=hum*1000 if hum<.1 else hum
    for b in range(n):
        for i in range(K):
            c=P[(b*K+i)%len(P)]
            if vyplet and (b+1)%vyplet==0 and i>=K//2 and c=='.' and r.uniform()<.55: c='xog'[r.integers(0,3)]
            if c in '.-': continue
            if c in 'og' and r.uniform()<.07: continue
            po=(b*K+i)/(n*K); v=VEL[c]*r.uniform(.88,1.06)*(dyn[0]+(dyn[1]-dyn[0])*po)*(1. if (i*step)%1<.01 else .95); T=b0+b*bl+i*step+s.cas(hum)
            def ud(v,T,p):
                q=min(1.,max(.1,round(v,1))); s.put(drum(k,q,var,s.rr(k)),T,bus,g*v/q,p,send,lay)
            for h in range(ks): ud(min(1.05,v*(1 if h==0 else r.uniform(.6,.85))),T+(0 if h==0 else r.uniform(.005,.022)/s.b),p+r.normal(0,.05)+(0 if h==0 else (-.5,.5,-.8,.8)[h%4]))
            if c=='f': ud(v*.4,T-.028/s.b,p-.1)
            if c=='r': [ud(v*(.55+.15*j),T+j*step/4,p) for j in(1,2,3)]
def osti(s,cs,b0,pat,g=.17,lo=40,v=.8,lay=0,p=-.25,step=.25,octs=(0,),n=6,dyn=(1,1),kind='str',bus='spic',send=.22,dl=None):
    """ostinato krátkych sláčikov: a základ, b kvinta/septima, c oktáva, d tercia hore, e oktáva dole; VEĽKÉ = dôraz; jeden akord na takt"""
    r=seed(s.n,'os',b0,pat); K=int(round(s.m/step)); cs=trc(cs,s.tr)
    for i,c in enumerate(cs):
        R=root(c,lo); q=ch(c)[1]; dg=[R,R+q[-1] if q[-1]<12 else R+7,R+12,R+12+q[1],R-12]
        for j in range(K):
            x=pat[(i*K+j)%len(pat)] if len(pat)%K==0 else pat[j%len(pat)]
            if x=='.': continue
            w=(v if x.isupper() else v*.6)*r.uniform(.9,1.07)*(dyn[0]+(dyn[1]-dyn[0])*(i*K+j)/(len(cs)*K)); T=b0+i*s.m+j*step+s.cas(5)
            for o in octs: q=min(1.,max(.1,round(w,1))); m=dg['abcde'.index(x.lower())]+o; y=spic(m,dl or (.13 if step*s.b<.2 else .22),q,s.rr('sp'),kind) if kind!='pizz' else pan(struna(m,q,1.,'pizz',s.rr('sp')),0); s.put(y,T+(.004 if o<0 else 0),bus,g*w/q,p+(.3 if o>0 else 0),send,lay)
def arp(s,cs,b0,pat,kind='harfa',g=.25,lo=52,step=.5,p=.3,v=.6,lay=0,send=.4,dur=2.6,hum=8,dyn=(1,1)):
    """rozklad akordu na brnkaných: oud lyra harfa kitara kanun pizz zvon glo kry mar; číslica = poradie tónu akordu"""
    r=seed(s.n,'arp',b0,pat); cs=trc(cs,s.tr); K=int(round(s.m/step))
    for i,c in enumerate(cs):
        T=tones(c,lo,10)
        for j in range(len(pat) if len(pat)*step<=s.m+.01 else K):
            x=pat[j] if len(pat)*step<=s.m+.01 else pat[(i*K+j)%len(pat)]
            if x!='.': w=v*r.uniform(.72,1.08)*(1.12 if j%4==0 else 1)*(.92+.1*np.sin(np.pi*(i+j/K)/max(1,len(cs))))*(dyn[0]+(dyn[1]-dyn[0])*i/len(cs)); q=min(1.,max(.1,round(w,1))); s.put(pluck(T[int(x)],q,dur,kind,s.rr(kind)),b0+i*s.m+j*step+s.cas(hum),kind,g*w/q,p+(int(x)-3)*.05,send,lay)
def brnk(s,c,b0,kind='lyra',g=.25,lo=48,n=6,v=.7,smer=1,cas=.028,p=0,lay=0,send=.35):  # prehrabnutý akord
    T=tones(trc([c],s.tr)[0],lo,n)[::smer]
    for i,m in enumerate(T): s.put(pluck(m,v*(.8+.2*i/n),3.,kind,s.rr(kind)),b0+i*cas/s.b,kind,g,p,send,lay)
def gliss(s,c,b0,beats,g=.14,lo=45,n=20,lay=0,smer=1,kind='harfa'):  # prebehnutie harfy do ďalšej časti
    T=tones(trc([c],s.tr)[0],lo,n)[::smer]
    for i,m in enumerate(T): s.put(pluck(m,.35+.45*i/n,2.,kind,s.rr(kind)),b0+beats*(i/n)**.9,kind,g,-.4+.8*i/n,.45,lay)
def nota(s,kind,t,b0,g=.25,v=.6,p=0,send=.35,tr=0,lay=0,dur=3.,hum=7):  # melódia na brnkanom nástroji alebo zvone
    b=b0
    for m,d in mel(t,tr+s.tr):
        if m: s.put(pluck(m,v*s.r.uniform(.85,1.1),dur,kind,s.rr(kind)),b+s.cas(hum),kind,g,p,send,lay)
        b+=d
def stab(s,cs,b0,at,v=.9,g=.13,lay=0,d=.3,kind='bra',lo=48,send=.35):
    """krátke akordy žesťov na dobách at v každom takte"""
    for i,c in enumerate(trc(cs,s.tr)):
        for a in at:
            for j,m in enumerate([root(c,36)]+tones(c,lo,3)): s.put(sek(kind,m,d,(v,v*.8,v*.55),.02,.2,akc=.35,rr=s.rr('stab')%5),b0+i*s.m+a+abs(s.cas(6)),'stab',g,(j-1.5)*.25,send,lay)
def zbor(s,cs,b0,v=.6,g=.14,lo=60,lay=0,fraza=2,muzi=True,zeny=True,morph=(0,1),send=.55,bus='zbor',n=3):
    """dýchajúci zbor: muži a ženy, samohláska óh->áh, medzi frázami (po fraza akordov) nádych"""
    cs=trc(cs,s.tr); H=hlasy(cs,lo,n); r=seed(s.n,'zb',b0); K=len(cs)
    for i,c in enumerate(cs):
        ko=(i+1)%fraza==0 or i==K-1; d=s.m*s.b-(.32 if ko else -.05); po=(i%fraza+.5)/fraza; w=_oblu(v,i,K); w=(w*(.72+.2*po),w,w*(.6 if ko else .92)) if not isinstance(w,tuple) else w
        P=[(m,.15*(j-1)) for j,m in enumerate(H[i])] if zeny else []; P+=[(root(c,43),-.3),(tones(c,root(c,43)+3,1)[0],.3)] if muzi else []
        for j,(m,p) in enumerate(P): s.put(sek('oh',m,d,w,.3 if i%fraza==0 else .12,.4,morph=morph,rr=i*7+j),b0+i*s.m+r.uniform(0,.05)/s.b,bus,g*(1 if m>=55 else .9),p,send,lay)
        if i%fraza==0 and b0+i*s.m>.5: n_=int(.28*SR); q=np.sin(np.linspace(0,np.pi,n_))**2; s.put(np.stack([sum_(n_,1100,4200,r) for _ in 'LR'])*q.astype(F)*.10*vmax(v),b0+i*s.m-.33/s.b,bus,g,0,send,lay)
def vykrik(s,cs,b0,at,v=.9,g=.16,lo=57,lay=0,send=.45):
    """zbor kričí krátke HA na dobách at"""
    for i,c in enumerate(trc(cs,s.tr)):
        for a in at:
            for m in [root(c,45)]+tones(c,lo,3): s.put(zbor_ha(m,v,s.rr('ha')),b0+i*s.m+a+abs(s.cas(9)),'zborha',g,(m%5-2)*.18,send,lay)
def rohy(s,t,b0,v=.9,g=.26,p=0,tr=0,lay=0,send=.5): s.put(roh([(m,d*s.b) for m,d in mel(t,tr+s.tr)],v),b0,'rohy',g,p,send,lay)
def tremolo(s,cs,b0,v=(.2,.7),g=.1,lo=62,lay=0,n=3,send=.35):
    """chvejúce sa sláčiky — napätie, v=(od,do) cez celý úsek"""
    K=len(cs); v=v if isinstance(v,tuple) else (v,v)
    for i,(c,H) in enumerate(zip(cs,hlasy(trc(cs,s.tr),lo,n))):
        a,b=(v[0]+(v[-1]-v[0])*(i+q)/K for q in(0,1))
        for j,m in enumerate(H): s.put(sek('str',m,s.m*s.b+.03,(a,b),.05,.12,trem=1,rr=i*5+j),b0+i*s.m,'trem',g,(j-1)*.4,send,lay)
def timp(s,cs,b0,pat,g=.5,lay=0,dyn=(1,1)):
    for i,c in enumerate(trc(cs,s.tr)): q=dyn[0]+(dyn[1]-dyn[0])*i/len(cs); beat(s,'timp',pat[i*int(s.m*4)%len(pat):] if len(pat)>s.m*4 else pat,b0+i*s.m,1,g,.12,.38,lay,hz(root(c,40)),dyn=(q,q))
def roll(s,c,b0,beats,g=.4,lay=0,v=(.15,1.),k='timp'):
    """vírenie tympanov (alebo iného bubna) s nárastom"""
    n=int(beats*s.b/.068); r=seed(s.n,'roll',b0); f=hz(root(trc([c],s.tr)[0],40)) if k=='timp' else 0
    for i in range(n): q=min(1.,max(.1,round(float((v[0]+(v[1]-v[0])*(i/n)**1.7)*r.uniform(.85,1.1)),1))); s.put(drum(k,q,f,s.rr(k)),b0+i*beats/n+s.cas(3),k,g*.55,.12,.4,lay)
def hit(s,b,g=.8,lay=0,c=None,cin=True):
    """veľký úder; s akordom c aj žesťový braam"""
    s.put(drum('imp',1.,0,s.rr('imp')),b,'imp',g,0,.4,lay); s.put(drum('odaiko',1.,0,s.rr('odaiko')),b+.006,'odaiko',g*.6,0,.35,lay)
    if cin: s.put(drum('cym',.8,0,s.rr('cym')),b,'cym',g*.5,.2,.4,lay)
    if c: s.put(braam(root(trc([c],s.tr)[0],38),2*s.b+.6),b,'braam',.2*g,0,.4,lay)
def rise(s,b1,beats,g=.4,lay=0): s.put(swell(beats*s.b),b1-beats,'rise',g,0,.35,lay)
def rev(s,b1,beats=3,g=.35,lay=0): s.put(obrat(beats*s.b),b1-beats,'rev',g,0,.35,lay)  # obrátený činel končí na dobe b1
def fill(s,b0,beats,druh='tom',g=.45,lay=0,v=(.45,1.)):
    """prechod bubnov: tom | taiko | snare | timp | mix"""
    n=int(round(beats*4)); r=seed(s.n,'fill',b0,druh)
    for i in range(n):
        u=i/max(1,n-1); w=v[0]+(v[1]-v[0])*u
        if druh!='snare' and i%4 in(1,3) and u<.5 and r.uniform()<.55: continue
        k=druh if druh!='mix' else ('tom','snare','taiko','tom')[i%4]; q=min(1.,max(.1,round(w*(1 if i%2==0 else .8),1))); s.put(drum(k,q,hz(40) if k=='timp' else 0,s.rr(k)),b0+i*.25+s.cas(4),k,g,-.55+1.1*u if k!='taiko' else 0,.32,lay)
def amb(s,k,b0,beats,g=.1,lay=0,send=.2,p=0): s.put(prostredie(k,beats*s.b),b0,'amb',g,p,send,lay)
def raz(s,k,b,g=.4,v=.8,p=0,send=.4,lay=0): s.put(drum(k,v,0,s.rr(k)),b,k,g,p,send,lay)  # jeden úder
# hlavný motív hry (8 taktov, d mol)
MOT="D4:2 A4:2 | Bb4:1 A4:1 F4:2 | G4:2 F4:1 D4:1 | E4:3 C#4:1 | D4:2 A4:2 | D5:1.5 C5:.5 Bb4:1 A4:1 | G4:2 E4:1 C4:1 | D4:4"
MC='Dm Bb Gm A Dm Bb C Dm'.split()
