"""Adun suara v3 + BGM (ducking) + SFX -> public/audio/mix-v3.wav. Guna: mix_v3.py SUARA.wav BGM.wav LOGO.mp4"""
import json,re,subprocess,sys,numpy as np,soundfile as sf,pyloudnorm as pl
SR=48000; J=json.load(open("src/kolaj/words.json")); K=[w[1] for w in J["kata"]]; TAMAT=round((J["voTamat"]+3.9)*30)/30; N=int(TAMAT*SR)
def dec(p,af=None):
    r=subprocess.run(["ffmpeg","-v","error","-i",p]+(["-af",af] if af else [])+["-ac","2","-ar",str(SR),"-f","f32le","-"],capture_output=True); return np.frombuffer(r.stdout,np.float32).reshape(-1,2).astype(float)
db=lambda x:10**(x/20); lufs=pl.Meter(SR).integrated_loudness
def put(b,x,t,g=1.):
    i=int(round(t*SR)); a=max(0,-i); x=x[a:]; i=max(0,i); n=min(len(x),len(b)-i)
    if n>0: b[i:i+n]+=x[:n]*g
v=dec(sys.argv[1],"highpass=f=75,equalizer=f=230:t=q:w=1.1:g=-1.5,equalizer=f=3600:t=q:w=1.2:g=2,highshelf=f=9000:g=1.5,acompressor=threshold=-22dB:ratio=2.5:attack=8:release=140:makeup=2dB"); v*=db(-16-lufs(v)); V=np.zeros((N,2)); put(V,v,J["voMula"])
m=dec(sys.argv[2]); m*=db(-14-lufs(m)); B=np.zeros((N,2)); put(B,m,0)
H=SR//100; L=N//H; e=np.sqrt((V[:L*H].reshape(L,H,2)**2).mean((1,2))); talk=e>db(-42); t=np.arange(L)/100
last=np.full(L,-99.);nxt=np.full(L,1e9);x=-99.
for i in range(L): x=t[i] if talk[i] else x; last[i]=x
x=1e9
for i in range(L-1,-1,-1): x=t[i] if talk[i] else x; nxt[i]=x
tgt=np.where((nxt-last<1.0)&(last>0)|talk,-19.,-12.); tgt[(t-last<.3)|(nxt-t<.15)]=-19.
tgt[t>t[talk][-1]+.12]=-2.5; tgt[t<J["voMula"]-.02]=-12
g=np.empty(L);c=tgt[0]
for i in range(L): c+=(tgt[i]-c)*(.14 if tgt[i]<c else .05); g[i]=c
B*=db(np.interp(np.arange(N)/SR,t,g))[:,None]; f=int(1.3*SR); B[-f:]*=(np.linspace(1,0,f)**1.3)[:,None]
l=dec(sys.argv[3],"atempo=1.68"); l*=db(-16-lufs(l)); q=int(4.95*SR); l=l[:q]; f=int(.7*SR); l[-f:]*=np.linspace(1,0,f)[:,None]; X=np.zeros((N,2)); put(X,l,0)
# ---- SFX: peralihan dibaca daripada Kolaj.tsx, pop/hentak ikut perkataan
C=[]; ad=lambda f,hit,d:C.append((f,hit,d))
AT={"0":0.,"4.78":4.78,"LOCENG - 0.52":J["loceng"]-.52,"MULA_TUTUP":K[299]-.3}; BAB=[]
for a,tr in re.findall(r'id: "[^"]+", at: ([^t]+?), tr: "(\w+)"',open("src/kolaj/Kolaj.tsx").read()):
    r=re.match(r"m\((\d+)(?:, ([\d.]+))?\)",a.strip()); BAB.append((K[int(r[1])]-float(r[2] or .2) if r else AT[a.strip()],tr))
for a,tr in BAB[1:]:
    if tr=="halaman": ad("whoosh-short.mp3",a+.1,-19)
    if tr in("tolak","tolakAtas"): ad("whoosh.mp3",a+.16,-19)
    if tr=="jalur": ad("whoosh-cinematic.mp3",a+.26,-17)
    if tr=="bulat": ad("whoosh.mp3",a+.22,-18)
    if tr not in("zum","potong"): ad("pop.mp3",a+.3,-20)
ad("whoosh-cinematic.mp3",1.1,-20); ad("impact-bass-1.mp3",2.08,-13); ad("metal-lock.wav",2.08,-15); ad("sparkle.mp3",2.6,-21)
for i in(3,4,6,11,45+0,70,76,101,117,125,125+0,131,134,136,138,199,205,215,218,223,234,235,245): ad("pop.mp3",K[i]+.08,-19)
for i in(13,15,177,290,292): ad("impact-bass-2.mp3",K[i]+.1,-16)
for i in(14,): ad("whoosh-short.mp3",K[i]+.3,-19)
for i in(16,56,269,293,298): ad("chime.mp3",K[i]+.25,-20); ad("sparkle.mp3",K[i]+.15,-21)
for i in(39,47,170,204,254,277): ad("sparkle.mp3",K[i]+.3,-21)
for i in range(8): ad("pop.mp3",K[24]+i*.36,-22)                 # ikon keluar dari buku
for i in range(6): ad("pop.mp3",K[52]+(i+1)*.34,-19)              # lompat tangga
for i in range(3): ad("pop.mp3",K[80]+i*.52+.12,-19); ad("click.mp3",K[80]+i*.52+.5,-17)   # kad + paku tekan
for i in range(4): ad("click.mp3",K[103]+i*.5+.06,-18)            # tanda semak
for i in range(8): ad("click-soft.mp3",K[113]+i*.4+.1,-18)        # gulungan kerjaya
ad("riser.mp3",J["loceng"]-.02,-20); ad("school-bell.wav",None,-9)
for i in(147,150,156,158,160): ad("whoosh-short.mp3",K[i]-.02,-17); ad("pop.mp3",K[i]+.18,-20)
for i in range(0,22,2): ad("pop.mp3",K[165]+i*.135+.8,-25)        # hati jatuh dalam balang
a=K[178]-.1
for i in range(1,5): ad("pop.mp3",a+i*.8,-23)                     # bola
ad("pop.mp3",K[32]+.42,-17); ad("pop.mp3",K[34]+.1,-19)                    # biji benih dan matahari
for i in range(3): ad("click-soft.mp3",K[185]+.1+i*.16,-19)
ad("whoosh-short.mp3",K[186]+.05,-20)
for i in(191,192,194): ad("pop.mp3",K[i]+.05,-17)
for i in range(5): ad("impact-bass-2.mp3",K[203]+i*.2+.22,-22); ad("click.mp3",K[223]+i*.32+.08,-18)
for i in(213,220,229,236,242): ad("impact-bass-2.mp3",K[i]+.18,-18)
for i in(278,282,285): ad("whoosh-short.mp3",K[i]-.05,-17); ad("pop.mp3",K[i]+.12,-19)
F=np.zeros((N,2)); cc={}
for fn,hit,d in C:
    if fn not in cc:
        y=dec("public/sfx/"+fn); y/=abs(y).max(); w=int(.012*SR); en=np.convolve((y**2).sum(1),np.ones(w)/w,"same"); cc[fn]=(y,en.argmax()/SR)
    y,pk=cc[fn]; d-=4 if hit and hit>4.7 and fn!='riser.mp3' else 0   # SFX lebih lembut semasa suara
    if fn=="school-bell.wav":
        n=int(1.75*SR); y=y[:n].copy(); k=int(.45*SR); y[-k:]*=np.linspace(1,0,k)[:,None]**1.5; put(F,y,J["loceng"],db(d))
    elif fn=="riser.mp3": y=y[max(0,int((pk-1.1)*SR)):int(pk*SR)+1000].copy(); y[:9600]*=np.linspace(0,1,9600)[:,None]; put(F,y,hit-len(y)/SR,db(d))
    else: put(F,y,hit-pk,db(d))
mix=V+B+X+F; mix=np.where(abs(mix)>.8,np.sign(mix)*(.8+.19*np.tanh((abs(mix)-.8)/.19)),mix); sf.write("public/audio/mix-v3.wav",mix,SR,subtype="PCM_24")
json.dump([[f,h,d] for f,h,d in C],open("src/kolaj/sfx.json","w")); act=np.repeat(talk,H); r=lambda y:20*np.log10(np.sqrt((y[:len(act)][act]**2).mean())+1e-9)
print("SFX %d | LUFS suara %.1f mix %.1f puncak %.2f | gain BGM semasa suara %.1f dB | suara-BGM %.1f dB | suara-SFX %.1f dB | outro BGM %.1f dB"%(len(C),lufs(V),lufs(mix),abs(mix).max(),g[talk].mean(),r(V)-r(B),r(V)-r(F),g[int((TAMAT-2)*100)]))
