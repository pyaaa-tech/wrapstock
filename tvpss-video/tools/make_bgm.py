"""Gubahan BGM asli "Langkah Sederap" -> MIDI -> FluidSynth (FluidR3 GM, MIT).
Guna: python tools/make_bgm.py src/config.json out.mid
SEC = [masa, tenaga]: -1 senyap (loceng) .. 3 penuh"""
import json,sys,random,mido
T=json.load(open(sys.argv[1])); random.seed(2027)
START=T["musicStart"]; FINAL=T["finalChord"]; NB=round((FINAL-START)/(240/104)); bar=(FINAL-START)/NB; beat=bar/4; TR=-2 # D->C major
SEC=[[0,2],[39.3,1],[74.6,-1],[76.9,2],[88.3,1],[101,2],[106.5,3],[115.8,2],[132.3,2],[146.2,2],[156.3,0],[168.0,2],[177.5,3]]
TPB=480; ev=[]            # (saat, prioriti, msg)
def on(t,ch,n,v,d):
    if ch!=9: n+=TR
    v=int(max(1,min(127,v))); ev.append((max(0,t),1,mido.Message("note_on",channel=ch,note=n,velocity=v))); ev.append((max(0,t)+d,0,mido.Message("note_off",channel=ch,note=n,velocity=0)))
def cc(t,ch,c,v): ev.append((t,0,mido.Message("control_change",channel=ch,control=c,value=int(v))))
P=dict(piano=0,gtr=1,str=2,glock=3,pizz=4,bass=5,flute=6,pad=7,drum=9)
prog=dict(piano=0,gtr=25,str=48,glock=9,pizz=45,bass=32,flute=73,pad=89)
vol=dict(piano=96,gtr=74,str=70,glock=52,pizz=72,bass=88,flute=54,pad=50,drum=78)
pan=dict(piano=58,gtr=92,str=52,glock=84,pizz=40,bass=64,flute=76,pad=64,drum=64)
for k,c in P.items():
    if k!="drum": ev.append((0,0,mido.Message("program_change",channel=c,program=prog[k])))
    cc(0,c,7,vol[k]); cc(0,c,10,pan[k]); cc(0,c,91,58 if k!="bass" else 20)
D=62 # D major
ch={"D":(50,[62,66,69]),"A":(45,[61,64,69]),"Bm":(47,[62,66,71]),"G":(43,[62,67,71]),"Em":(40,[64,67,71]),"F#m":(42,[61,66,69]),"Asus":(45,[62,64,69]),"A/C#":(49,[61,64,69]),"G/B":(47,[62,67,71])}
VA=["D","A/C#","Bm","G"]; VB=["D","G","Bm","A"]; CH=["G","A","F#m","Bm","G","A","D","D"]; BR=["Em","Bm","G","Asus"]
mel=[(0,78),(1,81),(1.5,83),(2,81),(3,78)],[(0,76),(1,78),(2,73),(3,76)],[(0,74),(1,78),(2,81),(3,83)],[(0,83),(1,81),(2,79),(3,78)]
def energy(t):
    e=SEC[0][1]
    for s,x in SEC:
        if t+.05>=s: e=x
    return e
# ---- badan
t=START; b=0; hum=lambda s=.008: random.gauss(0,s)
nb=NB-1
while b<nb:
    e=energy(t+bar/2)
    if e<0: t+=bar; b+=1; continue
    ph=(b//8)%4; k=b%8
    seq=(VA*2 if ph in(0,) else VB+VA if ph==1 else CH if (ph==2 or e>=3) else BR*2) if e>=1 else VA*2
    if e>=3: seq=CH
    c=seq[k]; bs,tr=ch[c]
    # piano
    if e<1:
        for i,n in enumerate([bs+12]+tr+[tr[1]+0]): on(t+i*beat*.75+hum(),P["piano"],n,50+hum(3),bar-i*.3)
    else:
        for i in range(8):
            n=[tr[0],tr[2],tr[1]+12 if e>=2 else tr[1],tr[2]][i%4]; on(t+i*beat/2+hum(),P["piano"],n,(60 if i%2==0 else 48)+e*5+random.gauss(0,3),beat*.9)
        on(t,P["piano"],bs+12,62+e*4,bar*.95)
    # string/pad
    for n in tr: on(t,P["str"],n,40+e*9,bar*1.02)
    if e<=1: on(t,P["pad"],tr[0],46,bar)
    # gitar petik/strum
    if e>=2:
        for i in (0,1,1.5,2.5,3,3.5):
            for j,n in enumerate([bs+12]+tr): on(t+i*beat+j*.011+hum(.005),P["gtr"],n,(64 if i in(0,1,3) else 50)+random.gauss(0,3),beat*.55)
    elif e>=1:
        for i in range(8): on(t+i*beat/2+hum(),P["gtr"],([bs+12]+tr)[[0,2,3,2,1,2,3,2][i]],54,beat*.8)
    # pizz
    if e>=1:
        for i in (0,.5,1.5,2,3): on(t+i*beat+hum(.004),P["pizz"],tr[int(i*2)%3]+(12 if i>1 else 0),58+e*5,.25)
    # bass
    if e>=1:
        for i,d in ((0,1.4),(1.5,.45),(2,1.4),(3.5,.45)) if e>=2 else ((0,1.8),(2,1.8)): on(t+i*beat,P["bass"],bs,82+e*4,d*beat)
    # melodi
    if e>=1 and (b//4)%2==1 or e>=3:
        for bt,n in mel[k%4]:
            m=min(range(n-3,n+4),key=lambda q:(0 if (q-D)%12 in [(x-D)%12 for x in tr] else 1 if (q-D)%12 in (0,2,4,5,7,9,11) else 3, abs(q-n)))
            on(t+bt*beat+hum(),P["glock"],m,46+e*6,beat)
            if e>=3: on(t+bt*beat+hum(),P["flute"],m,58,beat*.95)
    # perkusi
    if e>=1:
        for i in range(8 if e<3 else 16): st=beat/2 if e<3 else beat/4; on(t+i*st+hum(.004),P["drum"],82,(44 if i%2==0 else 30)+e*5,.1)
    if e>=2:
        on(t,P["drum"],36,80,.2); on(t+2*beat,P["drum"],36,74,.2); on(t+2.5*beat,P["drum"],36,56,.2)
        for i in (1,3): on(t+i*beat,P["drum"],39,56+e*6,.2); on(t+i*beat,P["drum"],37,48,.2)
    if e>=3 and k==0: on(t,P["drum"],49,60,2)
    if k==7 and e>=2:
        for i,n in enumerate((48,47,45,43)): on(t+3*beat+i*beat/4,P["drum"],n,58+i*7,.2)
    if any(abs(s-(t+bar))<bar/2 and x>e for s,x in SEC):
        for i in range(12): on(t+2.5*beat+i*beat/8,P["drum"],81 if i%3==0 else 80,20+i*4,.2)
    t+=bar; b+=1
# ---- kadens akhir
for i,(c) in enumerate(("G","A")):
    bs,tr=ch[c]
    for n in [bs,bs+12]+tr: on(t+i*2*beat,P["piano"],n,84,2*beat); 
    for n in tr: on(t+i*2*beat,P["str"],n,78,2*beat)
    on(t+i*2*beat,P["bass"],bs,92,2*beat)
    for j in range(4): on(t+(i*2+j*.5)*beat,P["glock"],tr[j%3]+12,58+j*4,.6)
t+=bar
for n in (38,50,57,62,66,69,74,78): on(t,P["piano"],n,96,5)
for n in (50,57,62,66,69,74): on(t,P["str"],n,88,4.6)
on(t,P["bass"],38,100,4); on(t,P["drum"],49,80,4); on(t,P["drum"],36,100,.5)
for i,n in enumerate((74,78,81,86,90,93)): on(t+.12*i,P["glock"],n,64-3*i,2)
print(json.dumps({"final_chord":round(t,3),"bar":bar,"bars":nb,"end":round(t+5,2)}))
mid=mido.MidiFile(ticks_per_beat=TPB); tr_=mido.MidiTrack(); mid.tracks.append(tr_); tr_.append(mido.MetaMessage("set_tempo",tempo=500000))
last=0
for s,_,m in sorted(ev,key=lambda x:(x[0],x[1])):
    tk=int(round(s*960)); tr_.append(m.copy(time=max(0,tk-last))); last=max(last,tk)
mid.save(sys.argv[2])
