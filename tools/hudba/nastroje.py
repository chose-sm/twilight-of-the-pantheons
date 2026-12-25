# Nástroje orchestra: všetko sa počíta, žiadne cudzie nahrávky
import numpy as np, re, zlib
SR=44100; TS=4096
NN={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def midi(n):
    m=re.match(r'([A-G])([#b]?)(-?\d)$',n); return NN[m[1]]+{'#':1,'b':-1,'':0}[m[2]]+12*(int(m[3])+1)
def hz(m): return 440.*2**((m-69)/12)
def seed(*a): return np.random.default_rng(zlib.crc32(repr(a).encode()))
def smooth(x,s):  # vyhladenie: 2x plávajúci priemer
    k=max(1,int(s*SR))
    for _ in range(2):
        c=np.cumsum(np.concatenate([np.full(k,x[0]),x,np.full(k,x[-1])])); y=(c[k:]-c[:-k])/k; x=y[k//2:k//2+len(x)]
    return x
_t={}
def table(kind,f,b):
    key=(kind,round(f,1),b)
    if key in _t: return _t[key]
    n=np.arange(1,max(2,min(90,int(15000/f)))+1); h=n*f
    g=lambda c,w,a:a*np.exp(-((h-c)/w)**2)
    if kind=='str': a=n**(-1.05-(1-b)*.7)*(1+g(300,120,.8)+g(1100,400,.7)+g(2600,900,.6))*np.exp(-h/(3500+5000*b))
    elif kind=='bra': a=n**(-.35-(1-b)*1.1)*(1+g(600,350,.8)+g(1300,500,.5*b))*np.exp(-h/(500+3000*b*b))
    elif kind=='ah': a=n**-.9*(g(720,130,1.)+g(1150,170,.65)+g(2850,300,.22)+g(3500,400,.12)+g(300,220,.35)+.012)
    elif kind=='oh': a=n**-.9*(g(430,110,1.)+g(800,140,.5)+g(2700,300,.09)+.012)
    elif kind=='flu': a=np.where(n==1,1,np.where(n==2,.32*b+.06,np.where(n==3,.12*b+.03,.05*b/n)))
    elif kind=='dud': a=n**-1.15*np.where(n%2==1,1,.45)*(.3+g(550,260,1.)+g(1350,350,.55)+g(2400,500,.15))
    elif kind=='sub': a=np.where(n<4,1/n**2.2,0)
    ph=seed(kind).uniform(0,6.283,90)[:len(n)]; S=np.zeros(TS//2+1,complex); S[1:len(n)+1]=a*np.exp(1j*ph)
    y=np.fft.irfft(S); y/=np.sqrt((y**2).mean()); y=np.append(y,y[0]).astype(np.float32); _t[key]=y; return y
def look(tb,ph):
    x=(ph%1.)*TS; i=x.astype(np.int32); i[i>=TS]=TS-1; return tb[i]+(tb[i+1]-tb[i])*(x-i)
def pan(x,p): a=(p+1)*np.pi/4; return np.stack([x*np.cos(a),x*np.sin(a)])
def env(n,at,rl,dur):
    t=np.arange(n)/SR; return np.clip(t/at,0,1)**1.4*np.clip((dur+rl-t)/rl,0,1)**1.6
_c={}
def ens(kind,m,dur,v=.8,at=.12,rl=.3,vo=6,det=9,vib=13,w=.8,sw=0):
    """súbor hráčov na jednom tóne; v = sila, sw = nárast jasu v priebehu tónu"""
    key=(kind,m,round(dur,3),round(v,2),at,rl,vo,det,w,sw)
    if key in _c: return _c[key]
    r=seed(key); f=hz(m); n=int((dur+rl)*SR); t=np.arange(n)/SR; o=np.zeros((2,n)); e=env(n,at,rl,dur)
    b=np.clip(e*(.35+.65*v)+(sw*t/dur-sw*.5 if sw else 0),0,1); T0,T1=table(kind,f,.15),table(kind,f,.95)
    for k in range(vo):
        d=r.normal(0,det*.6); vr=r.uniform(4.7,6.2); on=r.uniform(0,.025)
        c=d+vib*r.uniform(.6,1.2)*np.sin(6.283*vr*t+r.uniform(0,6.28))*np.clip((t-.15)/.5,0,1)+3*np.sin(6.283*.7*t+r.uniform(0,6))
        ph=np.cumsum(f*2**(c/1200))/SR+r.uniform(); y=look(T0,ph)*(1-b)+look(T1,ph)*b
        s=int(on*SR); y=np.concatenate([np.zeros(s),y[:n-s]]); o+=pan(y,((k+.5)/vo*2-1)*w if vo>1 else 0)
    o*=e*v/np.sqrt(vo)
    if len(_c)<400: _c[key]=o
    return o
def spic(m,dur,v,vo=5):  # krátky úder sláčikom
    key=('sp',m,round(dur,3),round(v,1),vo)
    if key in _c: return _c[key]
    y=ens('str',m,dur*.45,v,.012,.13,vo,8,0,.6); n=y.shape[1]; t=np.arange(n)/SR; r=seed(key)
    y=y*np.exp(-t*5)+band(r.normal(size=n),1500,6000)*np.exp(-t*60)*.35*v; _c[key]=y; return y
def solo(kind,notes,v=.8,vib=22,gl=.035,br=.05):
    """spev jedného nástroja: plynulá výška cez celú frázu; notes=[(midi|None,sek)]"""
    N=int(sum(d for _,d in notes)*SR)+int(.5*SR); p=np.zeros(N); a=np.zeros(N); vb=np.zeros(N); i=0.; last=next(m for m,_ in notes if m)
    for m,d in notes:
        s,e=int(i*SR),int((i+d)*SR)
        if m: last=m; a[s:e]=1; a[s:s+int(.03*SR)]=.55; L=e-s; vb[s:e]=np.clip((np.arange(L)/SR-.22)/.4,0,1); a[s:e]*=1-.25*np.linspace(0,1,L)**2
        p[s:e]=last; i+=d
    p[int(i*SR):]=last; r=seed(kind,notes); t=np.arange(N)/SR; p=smooth(p,gl); a=smooth(a,.045); vb=smooth(vb,.1)
    f=hz(p+vb*vib/100*np.sin(6.283*5.2*t+.8*np.sin(t*1.3))+.04*np.sin(6.283*.9*t)); fm=hz(max(m for m,_ in notes if m))
    ph=np.cumsum(f)/SR; b=np.clip(a*(.45+.55*v),0,1); y=look(table(kind,fm,.1),ph)*(1-b)+look(table(kind,fm,.95),ph)*b
    y=y*a+band(r.normal(size=N),700,5000)*a*br*3; return pan(y*v,0)
def pluck(m,v=.8,dur=2.2,kind='lyra'):
    key=(kind,m,round(v,1),dur)
    if key in _c: return _c[key]
    f=hz(m); r=seed(key); n=int(dur*SR); t=np.arange(n)/SR; y=np.zeros(n); P={'oud':(.13,3.2,.0001,1.2),'lyra':(.28,1.5,.00005,.9),'harfa':(.4,1.2,.00002,1.6)}[kind]
    for k in range(1,min(36,int(14000/f))+1):
        a=abs(np.sin(np.pi*k*P[0]))/k**P[3]*(.4+.6*v)**(k*.12)
        if a>.002: y+=a*np.sin(6.283*f*k*np.sqrt(1+P[2]*k*k)*t+r.uniform(0,.4))*np.exp(-t*(P[1]+.32*k*(f/220)**.4))
    y+=band(r.normal(size=n),900,5000)*np.exp(-t*170)*.5; y*=np.clip(t/.002,0,1)*np.clip((dur-t)/.1,0,1)*v; y=pan(y,0); _c[key]=y; return y
def band(x,lo,hi):
    S=np.fft.rfft(x); f=np.fft.rfftfreq(len(x),1/SR); return np.fft.irfft(S/(1+(lo/np.maximum(f,1))**6)**.5/(1+(f/hi)**6)**.5,len(x))
_d={}
def drum(k,v=1.,var=0):
    key=(k,round(v,1),var)
    if key in _d: return _d[key]
    r=seed(key); D={'taiko':1.8,'tom':1.1,'imp':4.,'dum':.7,'tek':.25,'ka':.15,'timp':2.4,'snare':.35,'cym':4.5,'tam':6.,'anv':1.6,'shk':.12,'tick':.09,'clap':.4}[k]; n=int(D*SR); t=np.arange(n)/SR; z=r.normal(size=n); s=1+r.uniform(-.015,.015)
    q=lambda f0,f1,c,d:np.sin(6.283*s*np.cumsum(f1+(f0-f1)*np.exp(-t*c))/SR)*np.exp(-t*d)
    if k=='taiko': y=q(120,58,28,3.6)+.45*q(190,97,30,7)+.25*q(260,151,30,11)+band(z,80,900)*np.exp(-t*28)*1.2+band(z,1500,6000)*np.exp(-t*130)*.5*v
    elif k=='tom': y=q(190,98,30,6)+.4*q(300,163,30,10)+band(z,150,2200)*np.exp(-t*45)*1.
    elif k=='imp': y=1.3*q(95,33,9,1.5)+.6*q(150,52,14,3)+band(z,40,500)*np.exp(-t*7)*1.4+band(z,900,7000)*np.exp(-t*22)*.6
    elif k=='timp': y=sum(a*np.sin(6.283*var*m*t+i)*np.exp(-t*d) for i,(m,a,d) in enumerate([(1,1,1.7),(1.504,.6,2.6),(1.99,.4,3.5),(2.44,.25,5),(.5,.2,6)]))+band(z,80,1500)*np.exp(-t*45)*.7
    elif k=='dum': y=q(150,82,35,8)+.3*q(240,170,30,16)+band(z,200,1500)*np.exp(-t*60)*.5
    elif k=='tek': y=.5*q(420,360,40,28)+band(z,1800,7500)*np.exp(-t*40)*1.1
    elif k=='ka': y=.3*q(800,700,40,60)+band(z,2500,9000)*np.exp(-t*70)
    elif k=='snare': y=.45*q(240,185,40,20)+band(z,1200,9000)*np.exp(-t*17)*.9
    elif k=='shk': y=band(z,5000,12000)*np.sin(np.pi*np.clip(t/.1,0,1))**2*.5
    elif k=='tick': y=(np.sin(6.283*2300*t)+.6*np.sin(6.283*3710*t))*np.exp(-t*95)*.7+band(z,3000,9000)*np.exp(-t*200)*.5
    elif k=='clap': y=band(z,300,2500)*np.exp(-t*20)
    elif k=='anv': y=sum(np.sin(6.283*f*s*t+i)*np.exp(-t*d) for i,(f,d) in enumerate([(523,4),(1187,5),(1843,6),(2711,8),(3989,11),(5203,15)]))*.33+band(z,2000,10000)*np.exp(-t*80)*.6
    elif k in('cym','tam'):
        lo=k=='tam'; y=band(z,250 if lo else 2500,3500 if lo else 13000)*np.exp(-t*(1.1 if lo else 1.5))
        for i in range(40): y+=.09*np.sin(6.283*r.uniform(*((90,1400) if lo else (2200,9000)))*t+i)*np.exp(-t*r.uniform(.6,2.5))
        if lo: y*=np.clip(t/.05,0,1)**.5
    y=y*v; y[:40]*=np.linspace(0,1,40); y[-2000:]*=np.linspace(1,0,2000); _d[key]=y; return y
def swell(d,lo=1500,hi=12000,v=1.):
    n=int(d*SR); t=np.linspace(0,1,n); r=seed(d,lo); return np.stack([band(r.normal(size=n),lo,hi) for _ in 'LR'])*t**3.2*v
def braam(m,d,v=1.):
    P=[(1,ens('bra',m,d,v,.05,.9,7,14,5,.9)),(.9,ens('bra',m-12,d,v,.05,.9,5,12,4,.6)),(.5,ens('bra',m+7,d,v*.8,.05,.9,4,10,4,.9))]
    n=min(p.shape[1] for _,p in P); y=sum(g*p[:,:n] for g,p in P); t=np.arange(n)/SR
    return np.tanh(y*(1.6*np.exp(-t*1.1)+.5))
_ir={}
def ir(T=2.8):
    if T in _ir: return _ir[T]
    n=int(T*1.3*SR); t=np.arange(n)/SR; o=[]
    for c in range(2):
        r=seed('ir',c); y=np.zeros(n)
        for lo,hi,q in((60,350,1.),(350,1400,.95),(1400,4500,.68),(4500,11000,.38)): y+=band(r.normal(size=n),lo,hi)*np.exp(-6.9*t/(T*q))
        y*=np.clip(t/.03,0,1); y=np.concatenate([np.zeros(int((.018+.004*c)*SR)),y])[:n]
        for i in range(9): y[int(r.uniform(.008,.07)*SR)]+=r.uniform(-1,1)*4
        o.append(y/np.sqrt((y**2).sum()))
    _ir[T]=np.stack(o); return _ir[T]
def verb(x,T=2.8):
    h=ir(T); n=x.shape[1]+h.shape[1]; N=1<<int(np.ceil(np.log2(n))); return np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(h,N),N)[:,:x.shape[1]]
def master(x):  # výsledný ekvalizér: menej bahna okolo 350 Hz, viac vzduchu a hĺbky
    S=np.fft.rfft(x); f=np.maximum(np.fft.rfftfreq(len(x),1/SR),1); d=2.5/(1+(f/85)**4)-3.5*np.exp(-(np.log2(f/360)/.9)**2)+6/(1+(2200/f)**2)
    return np.fft.irfft(S*10**(d/20)/(1+(28/f)**6)**.5/(1+(f/17000)**6)**.5,len(x))
