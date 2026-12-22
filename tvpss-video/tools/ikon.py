"""Ikon Fluent 3D -> pelekat (garis putih) public/ik/*.webp. Guna: python tools/ikon.py DIR_ASSETS"""
import sys,os,numpy as np
from PIL import Image,ImageFilter
A=sys.argv[1]; os.makedirs("public/ik",exist_ok=True)
W=dict(jam="23f0",beg="1f392",buku="1f4da",pensel="270f",sekolah="1f3eb",matahari="1f31e",bintang="1f31f",kilau="2728",piala="1f3c6",roket="1f680",hati="1f49b",hatimerah="2764",hatihijau="1f49a",hatibiru="1f499",salam="1f91d",tanganhati="1faf6",loceng="1f514",penyapu="1f9f9",bola="26bd",badminton="1f3f8",dunia="1f30f",kalendar="1f4c5",semak="2705",perisai="1f6e1",sofa="1f6cb",merpati="1f54a",pelangi="1f308",rumah="1f3e0",anak="1f331",bunga="1f33b",bunga2="1f33a",pingat="1f947",parti="1f389",belon="1f388",bas="1f68c",nota="1f4d3",bukuterbuka="1f4d6",megafon="1f4e3",tekan="1f4cc",pin="1f4cd",mentol="1f4a1",gunung="26f0",bendera="1f6a9",kasut="1f45f",papan="1f4cb",seni="1f3a8",pembaris="1f4d0",senyum="1f604",senyum2="1f60a",api="1f525",lambai="1f44b",bagus="1f44d",tepuk="1f44f",surat="1f48c",skrol="1f4dc",muzik="1f3b5",mahkota="1f451",puzzle="1f9e9",folder="1f4c1",komputer="1f4bb",jus="1f9c3",epal="1f34e",kapal="2708",rama="1f98b",awan="2601",permata="1f48e",mikro="1f52c",abc="1f524",nombor="1f522",baju="1f454",kedai="1f35b",dapur="1f373",tidur="1f4a4",
 angkasa="1f9d1-1f3fd-200d-1f680",doktor="1f9d1-1f3fe-200d-2695",juruterbang="1f9d1-1f3fe-200d-2708",bomba="1f9d1-1f3fe-200d-1f692",cikgu="1f9d1-1f3fe-200d-1f3eb",saintis="1f9d1-1f3fe-200d-1f52c",pelukis="1f9d1-1f3fe-200d-1f3a8",cef="1f9d1-1f3fe-200d-1f373",kerani="1f9d5-1f3fd",jurutera="1f9d1-1f3fe-200d-1f527")
from scipy import ndimage as nd
B=[]
for k,c in W.items():
    f=[x for x in(c+".webp",c+"-fe0f.webp") if os.path.exists(f"{A}/{x}")]
    if not f: print("TIADA",k); continue
    im=Image.open(f"{A}/{f[0]}").convert("RGBA"); im=im.resize((440,440),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,60,2))
    c0=Image.new("RGBA",(484,484)); c0.paste(im,(22,22)); a=np.asarray(c0)[...,3]>110
    d=nd.distance_transform_edt(~a); o=np.clip(13.5-d,0,1); out=np.zeros((484,484,4),"uint8"); out[...,:3]=255; out[...,3]=(o*255).astype("uint8")
    r=Image.alpha_composite(Image.fromarray(out),c0); r.save(f"public/ik/{k}.webp",quality=90); B.append((k,r))
n=len(B); S=Image.new("RGB",(12*160,-(-n//12)*160),(90,160,130))
for i,(k,r) in enumerate(B): t=r.resize((156,156)); S.paste(t,((i%12)*160,(i//12)*160),t)
S.save("/tmp/claude-0/s/152572812611/scratchpad/seg/ikon.jpg",quality=88); print(n,[k for k,_ in B])
