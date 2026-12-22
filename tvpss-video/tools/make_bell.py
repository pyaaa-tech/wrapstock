"""Sintesis loceng elektrik sekolah: pemukul ~19 Hz pada gong keluli + gema koridor."""
import numpy as np, wave, sys
SR=48000; rng=np.random.default_rng(7)
def bell(ring=2.6, tail=1.6, rate=19.0):
    n=int((ring+tail)*SR); x=np.zeros(n)
    modes=[(742,.35,.55),(1187,.9,.62),(1196,.6,.60),(2015,1.0,.42),(2031,.7,.40),(2980,.85,.30),(3011,.5,.28),
           (4120,.55,.20),(5360,.38,.14),(6890,.24,.09),(8450,.15,.06)]
    L=int(1.5*SR); tt=np.arange(L)/SR
    t=0.0;k=0
    while t<ring:
        s=np.zeros(L); hard=.85+.3*rng.random()
        for f,a,d in modes:
            s+=a*hard*(.8+.4*rng.random())*np.exp(-tt/d)*np.sin(2*np.pi*f*tt+rng.random()*6.283)
        c=int(.004*SR); s[:c]+=1.4*rng.standard_normal(c)*np.linspace(1,0,c)
        i=int(t*SR); m=min(L,n-i); x[i:i+m]+=s[:m]*min(1,.55+.15*k)
        t+=1/rate*(1+.05*rng.standard_normal()); k+=1
    return x
def reverb(x,rt=.9,wet=.28):
    out=[]
    for ch in range(2):
        L=int(1.2*SR); t=np.arange(L)/SR; ir=rng.standard_normal(L)*np.exp(-6.9*t/rt)
        F=np.fft.rfft(ir); fr=np.fft.rfftfreq(L,1/SR); F*=1/(1+(fr/3800)**2); ir=np.fft.irfft(F,L); ir/=np.sqrt((ir**2).sum())
        for d,a in ((.011+.003*ch,.5),(.023-.004*ch,.35),(.037,.25)): ir[int(d*SR)]+=a*.6
        N=len(x)+L; w=np.fft.irfft(np.fft.rfft(x,N)*np.fft.rfft(ir,N),N)[:len(x)]
        out.append(x+wet*w)
    return np.stack(out,1)
y=reverb(np.tanh(bell()/3.2)); y/=abs(y).max(); y*=.89
f=int(.5*SR); y[-f:]*=np.linspace(1,0,f)[:,None]
w=wave.open(sys.argv[1],"wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype("<i2").tobytes()); w.close()
