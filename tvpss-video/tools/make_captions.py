"""Whisper JSON + pengesanan senyap -> src/captions.json (masa mutlak video)."""
import json,re,subprocess,sys
vo,wj,out=sys.argv[1:4]; C=json.load(open("src/config.json"))
W=[dict(t=w["word"].strip(),s=w["start"],e=w["end"]) for g in json.load(open(wj))["segments"] for w in g["words"]]
# cantum "murid -murid" -> "murid-murid"
m=[]
for w in W:
    if w["t"].startswith("-") and m: m[-1]["t"]+=w["t"]; m[-1]["e"]=w["e"]
    else: m.append(w)
W=m
# betulkan ejaan mengikut nama rasmi & Kamus Dewan
fix={"Seri":"Sri","maupun":"mahupun"}
i=0
while i<len(W):
    w=W[i]; w["t"]=fix.get(w["t"],w["t"])
    if w["t"]=="TV" and W[i+1]["t"].startswith("PSSSK"):
        a,b=w,W[i+1]; mid=a["s"]+(b["e"]-a["s"])*.62
        W[i:i+2]=[dict(t="TVPSS",s=a["s"],e=mid),dict(t="SK",s=mid,e=b["e"])]
    if w["t"]=="hormat" and W[i+1]["t"].startswith("menghormati"): w["t"]="hormat-"+W[i+1]["t"]; w["e"]=W[i+1]["e"]; del W[i+1]
    i+=1
# lekatkan permulaan frasa pada hujung senyap sebenar
log=subprocess.run(["ffmpeg","-hide_banner","-i",vo,"-af","silencedetect=noise=-38dB:d=0.25","-f","null","-"],capture_output=True,text=True).stderr
S=list(zip([float(x) for x in re.findall(r"silence_start: ([\d.]+)",log)],[float(x) for x in re.findall(r"silence_end: ([\d.]+)",log)]))
for a,b in S:
    c=[i for i in range(1,len(W)) if a-.3<=W[i]["s"]<=b+.42]
    if not c: continue
    i=min(c,key=lambda i:abs(W[i]["s"]-b)-(.25 if W[i-1]["t"][-1] in ",.!" else 0))
    W[i]["s"]=b; W[i]["e"]=max(W[i]["e"],b+.12)
    if W[i-1]["e"]>a: W[i-1]["e"]=max(a,W[i-1]["s"]+.1)
# pecahkan kepada baris sari kata
MAX=52; chunks=[]; cur=[]
def flush():
    global cur
    if cur: chunks.append(cur); cur=[]
def ln(x): return len(" ".join(w["t"] for w in x))
sent=[];buf=[]
for w in W:
    buf.append(w)
    if w["t"][-1] in ".!?": sent.append(buf); buf=[]
if buf: sent.append(buf)
NB={"di","ke","yang","dan","dengan","untuk","satu","agar","dalam","SK","Sri","setiap","daripada","Sekolah","Kebangsaan","sebagai","serta","tanpa","sentiasa","kepada","Gunung","tiga","lima","dari","paling","boleh","pada"}
def split(x):
    if ln(x)<=MAX: return [x]
    best=None
    for i in range(1,len(x)):
        a,b=ln(x[:i]),ln(x[i:]); gap=x[i]["s"]-x[i-1]["e"]
        cost=abs(a-b)*.6+(0 if x[i-1]["t"][-1] in "," else 16)-min(gap,.6)*30+(30 if x[i-1]["t"] in NB else 0)+(40 if min(a,b)<12 else 0)
        if best is None or cost<best[0]: best=(cost,i)
    i=best[1]; return split(x[:i])+split(x[i:])
# pemenggalan frasa yang ditentukan tangan (ikut makna, bukan panjang)
BRK=["segar ini menandakan","lembaran indah","persahabatan terjalin","membentuk kita","yang hebat","sematkan","Saling menghormati","lima azam","Gunung Pulai bagi|-2","ayuh kita mulakan","pertama ini bersama-sama","hati yang terbuka","jaga kebersihan","kejayaan besar","mendidik,","pelaksana,","impian disemai,","kita gunakan","datang kembali","keselamatan,","kantin,"]
def cuts(x):
    o=[];
    T=[w["t"] for w in x]
    for b in BRK:
        q=b.split("|")[0].split(); off=1 if "|" in b else 0
        for i in range(len(T)-len(q)+1):
            if T[i:i+len(q)]==q: o.append(i+len(q)-off)
    return sorted(set(i for i in o if 0<i<len(x)))
for s in sent:
    c=[0]+cuts(s)+[len(s)]
    for a,b in zip(c,c[1:]): chunks+=split(s[a:b])
def ab(t): return round(t+C["voStart"]+(C["pauseLen"] if t>=C["pauseAt"] else 0),3)
O=[]
for k,c in enumerate(chunks):
    s=c[0]["s"]-.08; nx=chunks[k+1][0]["s"]-.08 if k+1<len(chunks) else c[-1]["e"]+.9
    e=min(c[-1]["e"]+.45,nx)
    O.append(dict(start=ab(s),end=ab(e) if e<C["pauseAt"] or s>=C["pauseAt"] else ab(C["pauseAt"]-.01),words=[dict(t=w["t"],s=ab(w["s"]),e=ab(w["e"])) for w in c]))
json.dump(O,open(out,"w"),ensure_ascii=False,indent=0)
def tc(x): return "%02d:%02d:%02d,%03d"%(x//3600,x%3600//60,x%60,round(x%1*1000)%1000)
open("src/sari-kata.srt","w").write("\n".join(f"{i+1}\n{tc(o['start'])} --> {tc(o['end'])}\n{' '.join(w['t'] for w in o['words'])}\n" for i,o in enumerate(O)))
for o in O: print(f"{o['start']:7.2f} {o['end']:7.2f} {' '.join(w['t'] for w in o['words'])}")
