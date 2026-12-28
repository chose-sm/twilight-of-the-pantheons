# created by Samuel 25.12.2026
"""Výroba hudby: python -X utf8 sprav.py <id ...|vsetky> [--zbal] [--ukazky] [-j 6]
  <id>      vykreslí skladby z piesne/<id>.py, zmeria ich a zapíše wav + png + json do VON (premenná prostredia, predvolene tools/hudba/von/)
  --zbal    všetky skladby z piesne/ zakóduje do Ogg Opus a zapíše src/hudba_data.js (chýbajúce alebo zastarané najprv vykreslí);
            premenná KBPS=56k,40k zväčší kvalitu aj dáta (predvolene 40k,28k), HUDBA_ZASOBA=<priečinok> zrýchli opakovanú výrobu
  --ukazky  mp3 na počúvanie + hudba/ukazky.html (iný priečinok: premenná UKAZKY)"""
import os,sys; os.environ.setdefault('OPENBLAS_NUM_THREADS','1'); os.environ.setdefault('OMP_NUM_THREADS','1')
import json,time,wave,zlib,struct,base64,hashlib,subprocess,importlib.util,html,argparse,traceback
from concurrent.futures import ProcessPoolExecutor,as_completed
TU=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,TU); sys.dont_write_bytecode=True
import numpy as np; import kniznica as K; from kniznica import SR,F,lufs,lra,spicka,filt,S
KOREN=os.path.dirname(os.path.dirname(TU)); VON=os.path.abspath(os.environ.get('VON') or os.path.join(TU,'von')); PIESNE=os.path.join(TU,'piesne')
KBPS=(os.environ.get('KBPS') or '40k,28k').split(',')  # dátový tok základu a bojovej vrstvy
DLZKA={'lobby':(78,97),'zona':(68,80),'boss':(63,77),'koniec':(8,20)}
PASMA=((20,60),(60,120),(120,250),(250,500),(500,1000),(1000,2000),(2000,4000),(4000,8000),(8000,16000)); NAZVY='<60 60 120 250 500 1k 2k 4k 8k+'.split()
db=lambda p:10*np.log10(np.maximum(p,1e-12))
def zdroj(i): return os.path.join(PIESNE,i+'.py')
def odtlacok(i): h=hashlib.sha1(); [h.update(open(p,'rb').read().replace(b'\r',b'')) for p in(zdroj(i),os.path.join(TU,'kniznica.py'))]; return h.hexdigest()[:16]
def nacitaj(i):
    sp=importlib.util.spec_from_file_location('piesen_'+i,zdroj(i)); m=importlib.util.module_from_spec(sp); sp.loader.exec_module(m); assert m.META['id']==i,f"META id {m.META['id']} nesedí so súborom {i}.py"; assert m.META['druh'] in K.CIEL,'neznámy druh '+m.META['druh']; return m
# ---------- obrázok spektra ----------
def png(cesta,rgb):
    h,w,_=rgb.shape; raw=b''.join(b'\0'+rgb[y].tobytes() for y in range(h)); k=lambda t,d:struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)); open(cesta,'wb').write(b'\x89PNG\r\n\x1a\n'+k(b'IHDR',struct.pack('>IIBBBBB',w,h,8,2,0,0,0))+k(b'IDAT',zlib.compress(raw,6))+k(b'IEND',b''))
def spektro(cesta,x,ciary=(),W=1500,H=420,fmin=30,fmax=16000,dyn=78):
    """logaritmické spektrum + hlasitosť; ciary = časy zvislých čiar v s; vodorovné 100, 1k, 10k"""
    m=(x if x.ndim==1 else x.mean(0)).astype(F); N=8192 if len(m)>20*SR else 4096; ho=max(64,(len(m))//W); m=np.concatenate([np.zeros(N//2,F),m,np.zeros(N,F)]); X=np.stack([np.abs(np.fft.rfft(m[i*ho:i*ho+N]*np.hanning(N).astype(F))) for i in range(min(W,(len(m)-N)//ho+1))],1); fr=np.geomspace(fmax,fmin,H); b=fr*N/SR; lo=(b*.996).astype(int); hi=np.maximum(lo+1,(b*1.004).astype(int)+1)
    c=np.concatenate([np.zeros((1,X.shape[1])),np.cumsum(X**2,0)]); Y=db((c[hi]-c[lo])/(hi-lo)[:,None]*np.maximum(fr/200,.2)[:,None]); v=np.clip((Y-(Y.max()-dyn))/dyn,0,1); A=np.array([(0,0,4),(40,11,84),(120,28,109),(190,55,84),(237,105,37),(251,180,26),(252,255,164)],float); q=v*6; i=np.minimum(q.astype(int),5); I=(A[i]+(A[i+1]-A[i])*(q-i)[...,None]).astype(np.uint8)
    for f in(100,1000,10000): I[np.abs(fr-f).argmin()]=(90,130,150)
    for t in ciary: k=int(t*SR/ho); I[:,min(k,I.shape[1]-1)]=np.maximum(I[:,min(k,I.shape[1]-1)],70)
    h2=90; G=np.zeros((h2,I.shape[1],3),np.uint8); e=[db((x[...,j*ho:(j+1)*ho]**2).mean()) for j in range(I.shape[1])]
    for j,d in enumerate(e): z=int(np.clip((d+50)/50,0,1)*h2); G[h2-z:,j]=(90,190,140)
    png(cesta,np.concatenate([I,G]))
# ---------- meranie ----------
def pasma(y):
    P=sum(np.abs(np.fft.rfft(c))**2 for c in np.atleast_2d(y)); f=np.fft.rfftfreq(np.atleast_2d(y).shape[1],1/SR); t=P[(f>20)&(f<16000)].sum(); return [float(db(P[(f>=a)&(f<b)].sum()/t)) for a,b in PASMA]
def slucka(y,n): w=y[...,:n].copy(); k=y.shape[-1]-n; w[...,:min(k,n)]+=y[...,n:n+min(k,n)]; return w
def zmeraj(y,n,druh,cel,two=False):
    w=slucka(y,n); R={}; V=[]; Z=[]; R['lufs']=lufs(w); R['lra']=lra(w); R['tp']=float(20*np.log10(max(spicka(y),spicka(w))+1e-9)); R['pasma']=pasma(w); m=w.mean(0); s=(w[0]-w[1])/2; R['lr']=float(np.corrcoef(w)[0,1])
    lo=lambda f:1/(1+(f/100)**8)**.5; R['bas_strany']=float(db((filt(s,lo)**2).mean()/((filt(m,lo)**2).mean()+1e-12))); d=np.abs(np.diff(np.concatenate([w[:,-2400:],w[:,:2400]],1),2)).max(0); R['spoj']=float(d[2390:2410].max()/(np.percentile(np.abs(np.diff(m[::1],2)),99.9)+1e-9))
    e=lambda q:db((q**2).mean()); R['spoj_db']=[float(e(w[:,-SR//2:])-e(w)),float(e(w[:,:SR//2])-e(w))]
    if not np.isfinite(y).all(): Z.append('nečíselné vzorky')
    if abs(R['lufs']-cel)>.6: Z.append(f"hlasitosť {R['lufs']:.1f} LUFS, má byť {cel}")
    if R['tp']>-1: Z.append(f"špička {R['tp']:.1f} dBTP nad -1")
    if not .1<R['lr']<.97: Z.append(f"L/R {R['lr']:.2f} mimo .1–.97")
    if R['bas_strany']>-10: Z.append(f"bas nie je v strede ({R['bas_strany']:.0f} dB)")
    if druh!='koniec' and R['spoj']>4: Z.append(f"lupnutie v spoji ({R['spoj']:.1f}×)")
    P=R['pasma']
    if P[3]>-4: V.append('blato 250–500 Hz')
    if P[0]>-5: V.append('priveľa pod 60 Hz')
    if db(10**(P[7]/10)+10**(P[8]/10))>-11: V.append('ostré výšky nad 4 kHz')
    if db(10**(P[6]/10)+10**(P[7]/10))<-24: V.append('tmavé, chýba 2–8 kHz')
    if druh in('boss','zona') and two is None and R['lra']<(3. if druh=='boss' else 1.5): V.append(f"plochá dynamika LRA {R['lra']:.1f}")
    return R,Z,V
def takty(w,n,L,bar):  # hlasitosť po taktoch a podiel taktov rovnakých ako predošlý
    k=int(round(L/bar)); q=n//k; E=[float(db((w[:,i*q:(i+1)*q]**2).mean())) for i in range(k)]; m=w.mean(0); X=[]
    for i in range(k): z=m[i*q:(i+1)*q]; h=len(z)//24; A=np.abs(np.fft.rfft(z[:h*24].reshape(24,h)*np.hanning(h),axis=1)); f=np.fft.rfftfreq(h,1/SR); X.append(np.sqrt(np.stack([A[:,(f>=a)&(f<b)].sum(1) for a,b in PASMA[1:]]).ravel()))
    X=np.stack(X); X=X-X.mean(0); X/=np.linalg.norm(X,axis=1,keepdims=True)+1e-9; return E,100*float(np.mean([(X[i]@X[i-1])>.93 for i in range(1,k)]))
def wav(p,y): w=wave.open(p,'wb'); y=np.atleast_2d(y); w.setnchannels(len(y)); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y.T,-1,1)*32767).round().astype('<i2').tobytes()); w.close()
def citaj(p): w=wave.open(p); y=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,w.getnchannels()).T/F(32768); w.close(); return y.astype(F)
def vyrob(i):
    t0=time.time(); m=nacitaj(i); M=m.META; s=S(i,m.BPM,m.TAKTY,metrum=getattr(m,'METRUM',(4,4)),dozvuk=getattr(m,'DOZVUK',2.8),miesto=getattr(m,'MIESTNOST','sien'),druh=M['druh'],tail=getattr(m,'CHVOST',None)); m.zloz(s); t1=time.time(); a,b=s.zmies(); n=int(round(s.L*SR)); bar=s.m*s.b; os.makedirs(VON,exist_ok=True); C=K.CIEL[M['druh']]
    R,Z,V=zmeraj(a,n,M['druh'],C[0],None if b is None else True); E,op=takty(slucka(a,n),n,s.L,bar); D=dict(id=i,nazov=M['nazov'],druh=M['druh'],akt=M.get('akt'),L=round(s.L,6),bar=round(bar,6),chvost=round(s.tail,2),a=R,E=E,op=op,gr=s.sprava.get('gr_a'),grb=s.sprava.get('gr_b'))
    D['zbernice']={('b:' if q[0] else '')+q[1]:round(v,1) for q,v in s.sprava.items() if isinstance(q,tuple)}
    if M['druh']=='zona' and b is None: Z.append('zóna nemá bojovú vrstvu (lay=1)')
    if M['druh']!='zona' and b is not None: Z.append('vrstvu b majú mať iba zóny')
    lo,hi=DLZKA[M['druh']]
    if not lo<=s.L<=hi: Z.append(f'dĺžka {s.L:.1f} s mimo {lo}–{hi}')
    if D['gr'][0]<-9 or D['gr'][1]>30: V.append(f"veľa obmedzovania {D['gr'][0]:.1f} dB, {D['gr'][1]:.0f} % času")
    wav(os.path.join(VON,i+'.wav'),a); ci=[k*bar for k in range(0,m.TAKTY+1,4)]; spektro(os.path.join(VON,i+'.png'),a,ci)
    if b is not None:
        R2,Z2,V2=zmeraj(a+b,n,'zona',C[1],None); D['ab']=R2; Z+=['a+b: '+q for q in Z2]; V+=['a+b: '+q for q in V2]; D['Eb'],D['opb']=takty(slucka(a+b,n),n,s.L,bar); wav(os.path.join(VON,i+'_b.wav'),b); spektro(os.path.join(VON,i+'_spolu.png'),a+b,ci)
        if D['grb'][0]<-9: V.append(f"b: veľa obmedzovania {D['grb'][0]:.1f} dB")
    elif os.path.exists(os.path.join(VON,i+'_b.wav')): os.remove(os.path.join(VON,i+'_b.wav'))
    D.update(chyby=Z,varovania=V,odtlacok=odtlacok(i),cas=[round(t1-t0,1),round(time.time()-t0,1)]); json.dump(D,open(os.path.join(VON,i+'.json'),'w',encoding='utf8'),ensure_ascii=False,default=float); return D
def ciara(E): return ''.join('▁▂▃▄▅▆▇█'[int(np.clip((e-max(E)+21)/3,0,7))] for e in E)
def ukaz(D):
    f=lambda n,R:f"  {n:4s} {R['lufs']:6.1f} LUFS  LRA {R['lra']:4.1f}  TP {R['tp']:5.1f}  L/R {R['lr']:.2f}  bas S/M {R['bas_strany']:.0f}  spoj {R['spoj']:.1f}× ({R['spoj_db'][0]:.0f}/{R['spoj_db'][1]:.0f} dB)\n       pásma "+' '.join(f'{a}:{b:.0f}' for a,b in zip(NAZVY,R['pasma']))
    print(f"\n{D['id']} „{D['nazov']}“ {D['L']:.1f} s, takt {D['bar']:.3f} s, výroba {D['cas'][1]:.0f} s (noty {D['cas'][0]:.0f} s)\n"+f('a',D['a'])+('\n'+f('a+b',D['ab']) if 'ab' in D else '')); print(f"       takty {ciara(D['E'])}  rovnaké {D['op']:.0f} %"+(f"\n       a+b   {ciara(D['Eb'])}  rovnaké {D['opb']:.0f} %" if 'Eb' in D else '')+f"\n       obmedzovač {D['gr'][0]:.1f} dB / {D['gr'][1]:.0f} % času"+(f", b {D['grb'][0]:.1f} dB / {D['grb'][1]:.0f} %" if D.get('grb') else ''))
    print('       zbernice '+' '.join(f'{k}:{v:.0f}' for k,v in sorted(D['zbernice'].items(),key=lambda q:-q[1]))); [print('  ! '+v) for v in D['varovania']]; [print('  CHYBA '+z) for z in D['chyby']]; print('  '+('ZLE' if D['chyby'] else 'v poriadku'),flush=True)
def davka(ids,j):
    zle=[]
    with ProcessPoolExecutor(min(j,len(ids))) as P:
        Fs={P.submit(vyrob,i):i for i in ids}
        for q in as_completed(Fs):
            try: D=q.result(); ukaz(D); zle+=[D['id']] if D['chyby'] else []
            except Exception as e: zle.append(Fs[q]); print(f'\n{Fs[q]}: CHYBA {type(e).__name__}: {e}\n'+''.join(traceback.format_exception(type(e),e,e.__traceback__)[-1:]),flush=True)
    return zle
def zoznam(): return sorted(f[:-3] for f in os.listdir(PIESNE) if f.endswith('.py') and not f.startswith('_'))
def zastarane(i):
    p=os.path.join(VON,i+'.json'); return not(os.path.exists(p) and os.path.exists(os.path.join(VON,i+'.wav')) and json.load(open(p,encoding='utf8')).get('odtlacok')==odtlacok(i))
def ff(*a,**k): r=subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y',*a],capture_output=True,**k); assert r.returncode==0,r.stderr.decode('utf8','replace'); return r.stdout
def zakoduj(i):
    p=os.path.join(VON,i); D=json.load(open(p+'.json',encoding='utf8')); o={'L':D['L'],'bar':D['bar'],'n':D['nazov']}; Y=[]
    for k,n,br,c in(('b','',KBPS[0],'2'),('b2','_b',KBPS[1],'1')):
        if os.path.exists(p+n+'.wav') and (k=='b' or D.get('ab')): ff('-i',p+n+'.wav','-map_metadata','-1','-fflags','+bitexact','-c:a','libopus','-b:a',br,'-ac',c,'-vbr','on','-application','audio','-frame_duration','60',p+n+'.ogg'); o[k]=base64.b64encode(open(p+n+'.ogg','rb').read()).decode(); Y.append(np.frombuffer(ff('-i',p+n+'.ogg','-f','f32le','-ac',c,'-ar','48000','-'),'<f4').reshape(-1,int(c)).T)
    n=min(y.shape[1] for y in Y); return i,o,[float(20*np.log10(spicka(q)+1e-9)) for q in([Y[0]]+([Y[0][:,:n]+Y[1][:,:n]] if len(Y)>1 else []))]
def zbal(ids,j):
    old=[i for i in ids if zastarane(i)]
    if old: print('najprv vykreslím:',*old); z=davka(old,j); assert not z,'chybné skladby: '+' '.join(z)
    with ProcessPoolExecutor(min(j,len(ids))) as P: X=list(P.map(zakoduj,ids))
    out=os.environ.get('DATA') or os.path.join(KOREN,'src','hudba_data.js'); t=json.dumps({i:o for i,o,_ in X},ensure_ascii=False,separators=(',',':')).replace('},"','},\n"')
    open(out+'.tmp','w',encoding='utf8',newline='\n').write('// created by Samuel 24.12.2026\n// edited by Samuel 25.12.2026\n// vyrobené: tools/hudba/sprav.py --zbal (Ogg Opus: b = stereo základ, b2 = mono bojová vrstva)\nexport const HD='+t+';\n'); os.replace(out+'.tmp',out); zle=0
    for i,o,tp in X: q=max(tp)>-1; zle+=q; print(f"{i:16s} {o['L']:6.2f} s  základ {len(o['b'])/1e3:5.0f} kB  boj {len(o.get('b2',''))/1e3:4.0f} kB  špička po zakódovaní "+' / '.join(f'{x:.1f}' for x in tp)+' dBTP'+('  ! nad -1' if q else ''))
    print(f'{len(X)} skladieb, {os.path.getsize(out)/1e6:.1f} MB -> {out}'); return zle
AKTY={0:'Egypt',1:'Grécko',2:'Rím',None:'Spoločné'}; DRUHY={'lobby':'Menu a mestá','zona':'Lokality (pokoj, potom boj)','boss':'Súboje s bohmi','koniec':'Víťazstvo'}
def ukazka(a):
    i,von=a; p=os.path.join(VON,i); D=json.load(open(p+'.json',encoding='utf8')); x=citaj(p+'.wav'); n=int(round(D['L']*SR))
    if D.get('ab'): b=citaj(p+'_b.wav'); y=np.zeros((2,n+x.shape[1]),F); y[:,:x.shape[1]]+=x; y[:,n:]+=x; y[:,n:]+=b; x=y
    wav(p+'_u.wav',x); ff('-i',p+'_u.wav','-map_metadata','-1','-metadata','title='+D['nazov'],'-metadata','artist=Samuel','-c:a','libmp3lame','-b:a','160k',os.path.join(von,i+'.mp3')); os.remove(p+'_u.wav'); return D
def ukazky(ids,j):
    old=[i for i in ids if zastarane(i)]
    if old: z=davka(old,j); assert not z,'chybné skladby: '+' '.join(z)
    von=os.path.abspath(os.environ.get('UKAZKY') or os.path.join(KOREN,'hudba')); os.makedirs(von,exist_ok=True)
    with ProcessPoolExecutor(min(j,len(ids))) as P: X=list(P.map(ukazka,[(i,von) for i in ids]))
    e=html.escape; h='<!DOCTYPE html>\n<!-- created by Samuel 25.12.2026 -->\n<html lang="sk"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Súmrak Panteónov – hudba</title>\n<style>body{background:#14100c;color:#e8d9b8;font:17px Georgia,serif;max-width:880px;margin:30px auto;padding:0 16px}h1{color:#f0c060;font-weight:400}h2{color:#d08a40;font-weight:400;border-bottom:1px solid #4a3520;margin-top:34px}p{display:flex;align-items:center;gap:16px;margin:8px 0}b{flex:1;font-weight:400}i{color:#9a8560;width:90px}audio{width:420px;height:34px}</style>\n<h1>Súmrak Panteónov – hudba k hre</h1><div>Skladby zložil Samuel</div>\n'
    for d,nz in DRUHY.items():
        q=[D for D in X if D['druh']==d]
        if q: h+=f'<h2>{nz}</h2>\n'+''.join(f'<p><b>{e(D["nazov"])}</b><i>{AKTY.get(D["akt"],e(str(D["akt"])))}</i><audio controls preload="none" src="{D["id"]}.mp3"></audio></p>\n' for D in q)
    open(os.path.join(von,'ukazky.html'),'w',encoding='utf8',newline='\n').write(h+"<script>document.addEventListener('play',e=>document.querySelectorAll('audio').forEach(a=>a!==e.target&&a.pause()),true)</script></html>\n"); print(len(X),'ukážok ->',von)
if __name__=='__main__':
    A=argparse.ArgumentParser(description=__doc__,formatter_class=argparse.RawDescriptionHelpFormatter); A.add_argument('id',nargs='*'); A.add_argument('--zbal',action='store_true'); A.add_argument('--ukazky',action='store_true'); A.add_argument('-j',type=int,default=6); o=A.parse_args(); vs=zoznam(); ids=vs if not o.id or 'vsetky' in o.id else [os.path.basename(i).replace('.py','') for i in o.id]
    for i in ids: assert i in vs,f'piesne/{i}.py neexistuje'
    if not o.id and not o.zbal and not o.ukazky: A.print_help(); sys.exit(2)
    zle=davka(ids,o.j) if o.id else []
    if o.zbal: zle+=['zbal']*bool(zbal(vs,o.j))
    if o.ukazky: ukazky(ids if o.id else vs,o.j)
    if zle: print('\nCHYBNÉ:',*zle)
    sys.exit(1 if zle else 0)
