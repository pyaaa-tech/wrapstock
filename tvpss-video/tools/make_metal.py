"""Bunyi 'kunci' logam lembut untuk logo. Guna: python tools/make_metal.py public/sfx/metal-lock.wav"""
import sys, wave, numpy as np
SR=48000;n=int(1.8*SR);t=np.arange(n)/SR;r=np.random.default_rng(3);x=np.zeros((n,2))
for f,a,d in((392,.5,.5),(587,.45,.6),(988,.5,.7),(1568,.35,.45),(2349,.3,.3),(3730,.2,.16),(5210,.14,.09)):
    for c in(0,1): x[:,c]+=a*np.exp(-t/d)*np.sin(2*np.pi*f*(1+.0015*c)*t+r.random()*6)
c=int(.02*SR); x[:c]+=(r.standard_normal((c,2))*np.exp(-np.arange(c)/(.004*SR))[:,None])*1.1
x+=(np.exp(-t/.12)*np.sin(2*np.pi*(95*t-20*t*t)))[:,None]; x/=abs(x).max()*1.1; x[-4800:]*=np.linspace(1,0,4800)[:,None]
w=wave.open(sys.argv[1],"wb");w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((x*32767).astype("<i2").tobytes())
