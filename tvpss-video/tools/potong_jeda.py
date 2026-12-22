"""Potong jeda panjang + bunyi sesat dalam rakaman suara, dan kira semula masa setiap perkataan.
Guna: python tools/potong_jeda.py suara.mp3 src/captions.json(v2) keluar.wav src/kolaj/words.json"""
import json,subprocess,sys,numpy as np,soundfile as sf
SR=48000; vo,cap,out,wj=sys.argv[1:5]
VO_MULA=5.0; LOCENG=1.55          # saat suara masuk; ruang untuk loceng
x=np.frombuffer(subprocess.run(["ffmpeg","-v","error","-i",vo,"-ac","1","-ar",str(SR),"-f","f32le","-"],capture_output=True).stdout,np.float32).astype(float)
old=json.load(open("src/config.json")); C=json.load(open(cap))
inv=lambda t: t-old["voStart"] if t<old["voStart"]+old["pauseAt"]+.01 else t-old["voStart"]-old["pauseLen"]
W=[[w["t"],inv(w["s"]),inv(w["e"])] for l in C for w in l["words"]]
H=SR//200; n=len(x)//H; e=20*np.log10(np.sqrt((x[:n*H].reshape(n,H)**2).mean(1))+1e-7); q=e<-45
S=[];i=0
while i<n:
    if q[i]:
        j=i
        while j<n and q[j]: j+=1
        if (j-i)*H/SR>=.11: S.append([i*H/SR,j*H/SR])
        i=j
    else: i+=1
# bunyi "mm" 0.3s yang terapung antara dua senyap: gabung senyap-mm-senyap jadi satu potongan
M=[];mm=[]
for s in S:
    dkt=lambda t,a: t.lower().startswith(("pertama","kedua","ketiga")) and abs(s[1]-a)<1.1
    if M and .15<s[0]-M[-1][1]<.42 and s[1]-s[0]>.3 and M[-1][1]-M[-1][0]>.3 and any(dkt(t,a) for t,a,_ in W):
        mm.append((M[-1][1],s[0])); M[-1][1]=s[1]
    else: M.append(s)
def sasar(a,b):
    p=[w for w in W if w[1]<(a+b)/2-.05]; nx=[w for w in W if w[1]>=(a+b)/2-.05]
    if not p or not nx: return .1
    p,nx=p[-1][0],nx[0][0].lower().strip(",.!")
    if nx in("pertama","kedua","ketiga","seterusnya","peganglah","pendidikan","jadi"): return .46
    if nx in("satu","dua","tiga","empat") and p[-1] in ".!": return .36
    if p[-1] in ".!?": return .28
    if p[-1]==",": return .17
    return .09
for w in W:
    for a,b in M:
        if a-.02<w[1]<b: w[1]=b      # perkataan bermula selepas senyap
keep=[];pos=0.
for a,b in M:
    d=min(b-a,sasar(a,b)); keep.append([pos,a+d*.45]); pos=b-d*.55
keep.append([pos,len(x)/SR])
r=int(.006*SR); seg=[];t=0.;P=[]
bell=None
for a,b in keep:
    y=x[int(a*SR):int(b*SR)].copy(); m=min(r,len(y)//2); y[:m]*=np.linspace(0,1,m); y[-m:]*=np.linspace(1,0,m)
    if bell is None and a>old["pauseAt"]-.6: bell=t; seg.append(np.zeros(int(LOCENG*SR))); t+=LOCENG
    P.append([a,b,t]); seg.append(y); t+=len(y)/SR
Y=np.concatenate(seg); sf.write(out,Y,SR,subtype="PCM_24")
def f(v):
    for a,b,d in P:
        if v<=b: return d+max(0,v-a)
    return t
R=[]
for w,a,b in W:
    s=f(a+.02); en=max(s+.08,f(b-.02)); R.append([w,round(VO_MULA+s,3),round(VO_MULA+en,3)])
json.dump({"voMula":VO_MULA,"loceng":round(VO_MULA+bell+.18,3),"voTamat":round(VO_MULA+t,3),"kata":R},open(wj,"w"),ensure_ascii=False)
Z=20*np.log10(np.sqrt((Y[:len(Y)//H*H].reshape(-1,H)**2).mean(1))+1e-7)<-45
print("mm dibuang:",[(round(a,2),round(b,2)) for a,b in mm]); print("asal %.1fs -> %.1fs (termasuk loceng %.2fs)"%(len(x)/SR,t,LOCENG),"loceng @",VO_MULA+bell)
run=0;L=[]
for i,z in enumerate(list(Z)+[False]):
    if z: run+=1
    else:
        if run*H/SR>.3: L.append((round(VO_MULA+(i-run)*H/SR,2),round(run*H/SR,2)))
        run=0
print("jeda >0.3s selepas potong:",L)
