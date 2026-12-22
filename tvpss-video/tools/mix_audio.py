"""Adun suara + BGM (auto-ducking) + SFX -> public/audio/mix.wav
Aras BGM: 0 dB = muzik penuh (-14 LUFS). Semasa suara: -20 dB."""
import json,subprocess,sys,numpy as np,soundfile as sf,pyloudnorm as pl
SR=48000; C=json.load(open("src/config.json")); N=int(C["duration"]*SR); vo,bgm,logo=sys.argv[1:4]
def dec(p,af=None):
    r=subprocess.run(["ffmpeg","-v","error","-i",p]+(["-af",af] if af else [])+["-ac","2","-ar",str(SR),"-f","f32le","-"],capture_output=True)
    return np.frombuffer(r.stdout,np.float32).reshape(-1,2).astype(np.float64)
db=lambda x:10**(x/20); M=pl.Meter(SR); lufs=M.integrated_loudness
def put(b,x,t,g=1.):
    i=int(round(t*SR)); a=max(0,-i); x=x[a:]; i=max(0,i); n=min(len(x),len(b)-i)
    if n>0: b[i:i+n]+=x[:n]*g
# suara
v=dec(vo,"highpass=f=75,equalizer=f=230:t=q:w=1.1:g=-1.5,equalizer=f=3600:t=q:w=1.2:g=2,highshelf=f=9000:g=1.5,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=140:makeup=2dB")
v*=db(-16-lufs(v)); V=np.zeros((N,2)); k=int(C["pauseAt"]*SR); r=int(.01*SR); a=v[:k].copy(); b=v[k:].copy()
a[-r:]*=np.linspace(1,0,r)[:,None]; b[:r]*=np.linspace(0,1,r)[:,None]
put(V,a,C["voStart"]); put(V,b,C["voStart"]+C["pauseAt"]+C["pauseLen"])
# BGM + ducking (100 Hz sampul)
m=dec(bgm); m*=db(-14-lufs(m)); B=np.zeros((N,2)); put(B,m,0)
H=SR//100; L=N//H; e=np.array([np.sqrt((V[i*H:(i+1)*H]**2).mean()) for i in range(L)]); talk=e>db(-42)
t=np.arange(L)/100; tgt=np.full(L,-13.)          # ruang antara ayat
idx=np.flatnonzero(talk); last=np.full(L,-99.); nxt=np.full(L,1e9)
x=-99.
for i in range(L): x=t[i] if talk[i] else x; last[i]=x
x=1e9
for i in range(L-1,-1,-1): x=t[i] if talk[i] else x; nxt[i]=x
tgt[(t-last<.35)|(nxt-t<.18)]=-20.
tgt[(nxt-last<.95)&(last>0)]=-20.               # jeda pendek: jangan pam
tgt[t>idx[-1]/100+.25]=-3.                      # outro naik semula
tgt[t<C["voStart"]-.05]=-15.
g=np.empty(L); c=tgt[0]
for i in range(L): k_=.12 if tgt[i]<c else (.022 if t[i]<185 else .04); c+=(tgt[i]-c)*k_; g[i]=c
G=np.interp(np.arange(N)/SR,t,g); B*=db(G)[:,None]
B[-int(1.4*SR):]*=(np.linspace(1,0,int(1.4*SR))**1.3)[:,None]
# audio asal klip logo (muzik intro)
l=dec(logo); l*=db(-17-lufs(l)); f=int(1.1*SR); q=int(7.95*SR); l=l[:q]; l[-f:]*=np.linspace(1,0,f)[:,None]**1.2
X=np.zeros((N,2)); put(X,l,0)
# SFX
F=np.zeros((N,2)); cache={}
for s in json.load(open("src/sfx.json")):
    if s["file"] not in cache:
        y=dec("public/sfx/"+s["file"]); y/=abs(y).max(); w=int(.012*SR); en=np.convolve((y**2).sum(1),np.ones(w)/w,"same"); cache[s["file"]]=(y,en.argmax()/SR)
    y,pk=cache[s["file"]]; put(F,y,s["at"] if "at" in s else s["hit"]-pk,db(s["db"]))
mix=V+B+X+F; mix=np.where(abs(mix)>.8,np.sign(mix)*(.8+.19*np.tanh((abs(mix)-.8)/.19)),mix)
sf.write("public/audio/mix.wav",mix,SR,subtype="PCM_24")
act=np.repeat(talk,H); Bv=B[:len(act)][act]; Vv=V[:len(act)][act]
print("LUFS suara %.1f | mix %.1f | puncak %.2f"%(lufs(V),lufs(mix),abs(mix).max()))
print("Duck semasa suara: gain purata %.1f dB (min %.1f, maks %.1f); nisbah suara-BGM %.1f dB"%(g[talk].mean(),g[talk].min(),g[talk].max(),20*np.log10(np.sqrt((Vv**2).mean()/(Bv**2).mean()))))
print("Outro gain BGM %.1f dB pada 189s; loceng: suara mula %.2fs"%(np.interp(189,t,g),t[np.flatnonzero(talk&(t>75))[0]]))
