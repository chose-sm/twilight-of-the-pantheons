import wave,sys,glob,os,numpy as np
for f in sorted(glob.glob('von/*.wav')):
    w=wave.open(f);y=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768.;L=float(open(f.replace('_b.wav','.txt').replace('.wav','.txt')).read());m=y.mean(1);n=int(L*44100)
    seg=[20*np.log10(np.sqrt((y[i*n//10:(i+1)*n//10]**2).mean())+1e-9) for i in range(10)]
    S=np.abs(np.fft.rfft(m[:n]))**2;fr=np.fft.rfftfreq(n,1/44100);t=S.sum();B=[S[(fr>=a)&(fr<b)].sum()/t*100 for a,b in((0,60),(60,200),(200,800),(800,3000),(3000,20000))]
    print(f'{os.path.basename(f):18s} {L:5.1f}s peak {abs(y).max():.2f} >.88 {100*(abs(y)>.88).mean():.2f}% | '+' '.join('%.0f'%x for x in seg)+' | pasma '+' '.join('%.0f'%b for b in B)+f' | L/R {np.corrcoef(y[:,0],y[:,1])[0,1]:.2f}')
