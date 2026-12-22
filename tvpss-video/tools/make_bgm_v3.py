"""BGM asli v3 "Jom Sekolah": ceria, 116 BPM, C major (ukulele, marimba, pizzicato, siul, tepukan). -> MIDI
Guna: python tools/make_bgm_v3.py src/kolaj/words.json keluar.mid"""
import json,sys,random,mido
J=json.load(open(sys.argv[1])); K=[w[1] for w in J["kata"]]; random.seed(27)
MULA=4.78; AKHIR=J["voTamat"]+.35                       # akord akhir selepas "Gunung Pulai"
NB=round((AKHIR-MULA)/(240/116)); bar=(AKHIR-MULA)/NB; bt=bar/4
# tenaga: -1 senyap, 0 lapang, 1 ringan, 2 biasa, 3 penuh
SEC=[(MULA,2),(K[13]-.3,3),(K[17]-.2,1),(K[31]-.2,2),(K[48]-.2,2),(K[65]-.2,2),(K[78]-.2,3),(K[86]-.3,1),(K[91]-.2,2),(K[108]-.2,2),(J["loceng"]-.7,-1),(K[121]-.25,1),(K[126]-.2,2),(K[142]-.2,3),(K[164]-.2,2),(K[174]-.25,1),(K[178]-.2,3),(K[185]-.2,1),(K[201]-.3,3),(K[213]-.3,2),(K[236]-.3,3),(K[242]-.3,2),(K[253]-.3,1),(K[258]-.3,0),(K[270]-.3,3)]
ev=[]
def on(t,ch,n,v,d):
    v=int(max(1,min(127,v))); ev.append((max(0,t),1,mido.Message("note_on",channel=ch,note=n,velocity=v))); ev.append((max(0,t)+d,0,mido.Message("note_off",channel=ch,note=n,velocity=0)))
P=dict(uke=0,mar=1,pizz=2,bass=3,siul=4,glock=5,str=6,piano=7,brass=8,drum=9)
prog=dict(uke=24,mar=12,pizz=45,bass=32,siul=78,glock=9,str=48,piano=0,brass=61); vol=dict(uke=92,mar=88,pizz=74,bass=90,siul=50,glock=50,str=52,piano=66,brass=46,drum=84); pan=dict(uke=38,mar=84,pizz=50,bass=64,siul=72,glock=92,str=60,piano=58,brass=70,drum=64)
for k,c in P.items():
    if k!="drum": ev.append((0,0,mido.Message("program_change",channel=c,program=prog[k])))
    for cc,v in((7,vol[k]),(10,pan[k]),(91,16 if k in("bass","drum") else 46)): ev.append((0,0,mido.Message("control_change",channel=c,control=cc,value=v)))
C={"C":(36,[60,64,67]),"G":(43,[59,62,67]),"Am":(45,[60,64,69]),"F":(41,[60,65,69]),"Dm":(38,[62,65,69]),"Em":(40,[59,64,67]),"G/B":(47,[59,62,67])}
A=["C","G/B","Am","F"]; B=["F","G","Em","Am"]; D=["Dm","G","C","C"]; hum=lambda s=.006: random.gauss(0,s)
MEL=[[(0,72),(.5,76),(1,79),(2,76),(2.5,79)],[(0,79),(.5,77),(1,74),(2.5,74),(3,76)],[(0,76),(.5,72),(1,76),(2,81),(3,79)],[(0,77),(.5,76),(1,77),(1.5,79),(2,81),(3,84)]]
def ten(t):
    e=2
    for s,x in SEC:
        if t+.03>=s: e=x
    return e
for b in range(NB):
    t=MULA+b*bar; ph=(b//4)%4; c=(A,A,B,D)[ph][b%4] if (b//16)%2==0 else (A,B,A,D)[ph][b%4]; bs,tr=C[c]
    for q in range(4):
        tq=t+q*bt; e=ten(tq)
        if e<0: continue
        # ukulele: petik "bawah, bawah-atas, atas-bawah-atas"
        if e>=1:
            for off,v in(((0,72),) if q in(0,) else ((0,64),(.5,54)) if q in(1,3) else ((.5,60),)):
                N=[67]+[n+(12 if n<64 else 0) for n in tr]; N=sorted(set(N)); N=N if off==0 else N[::-1]
                for j,n in enumerate(N): on(tq+off*bt+j*.009+hum(),P["uke"],n,v+e*4+random.gauss(0,3),bt*.42)
        else:
            for j,n in enumerate(tr): on(tq+j*bt/3+hum(),P["piano"],n+(12 if q%2 else 0),50,bt*1.4)
        # marimba lompat
        if e>=1:
            for off in(0,.5) if e>=2 else (0,): on(tq+off*bt+hum(),P["mar"],tr[(q*2+int(off*2)+b)%3]+(12 if (q+int(off*2))%2 else 0),62+e*6+random.gauss(0,3),.22)
        if e>=2: on(tq+.5*bt+hum(),P["pizz"],tr[(q+1)%3]+12,62,.18)
        # bes
        if e>=1:
            if q in(0,2): on(tq,P["bass"],bs if q==0 else bs+7 if bs+7<48 else bs-5,92,bt*.8)
            if q==3 and e>=2: on(tq+.5*bt,P["bass"],bs+(4 if c in "CFG" else 3),78,bt*.4)
        # dram kecil
        if e>=2:
            if q in(0,2): on(tq,P["drum"],36,92,.1)
            if q in(1,3): on(tq,P["drum"],39,78,.1); on(tq,P["drum"],37,60,.1)
            for off in(0,.5): on(tq+off*bt+hum(.003),P["drum"],70 if e==2 else 42,46 if off==0 else 60,.05)
            if e==3 and q==2: on(tq+.5*bt,P["drum"],36,70,.1)
        elif e==1:
            on(tq+.5*bt,P["drum"],70,48,.05)
            if q in(1,3): on(tq,P["drum"],37,50,.05)
    e=ten(t+bar/2)
    if e<0: continue
    if e in(0,2,3):
        for n in tr: on(t,P["str"],n,44+e*5+(14 if e==0 else 0),bar*1.02)
    if e==3 or (e==2 and (b//4)%2==1):
        for q,n in MEL[b%4]:
            m=min(range(n-3,n+4),key=lambda z:(0 if z%12 in [x%12 for x in tr] else 1 if z%12 in(0,2,4,5,7,9,11) else 4,abs(z-n)))
            on(t+q*bt+hum(),P["siul"] if e==3 else P["glock"],m,64,bt*.7)
            if e==3: on(t+q*bt+hum(),P["glock"],m,54,bt*.6)
    if b%8==7 and e>=2:
        for i,n in enumerate((50,48,47,43)): on(t+3*bt+i*bt/4,P["drum"],n,64+i*8,.1)
    if e==3 and b%8==0: on(t,P["drum"],49,62,1.5)
# naikkan tenaga pada pertukaran bahagian
for s,x in SEC:
    if x==3: on(s,P["drum"],55,58,1)
t=AKHIR
for n in(48,60,64,67,72,76,79): on(t,P["uke"],n,92,2.6); on(t,P["piano"],n,82,3)
for n in(60,64,67,72): on(t,P["str"],n,74,3); on(t,P["brass"],n,60,1.4)
on(t,P["bass"],36,100,2.6); on(t,P["drum"],36,104,.2); on(t,P["drum"],49,84,3)
for i,n in enumerate((72,76,79,84,88,91)): on(t+.09*i,P["glock"],n,70-3*i,1.6); on(t+.09*i,P["mar"],n,74,.4)
mid=mido.MidiFile(ticks_per_beat=480); T=mido.MidiTrack(); mid.tracks.append(T); T.append(mido.MetaMessage("set_tempo",tempo=500000)); last=0
for s,_,m in sorted(ev,key=lambda x:(x[0],x[1])): k=int(round(s*960)); T.append(m.copy(time=max(0,k-last))); last=max(last,k)
mid.save(sys.argv[2]); print("bar",NB,"BPM %.1f"%(240/bar),"akord akhir %.2f"%AKHIR)
