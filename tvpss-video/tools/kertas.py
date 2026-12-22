"""Tekstur kertas renyuk (poligon rendah) + butiran. -> public/kertas/*.webp"""
import numpy as np,os
from PIL import Image,ImageDraw,ImageFilter
from scipy.spatial import Delaunay
os.makedirs("public/kertas",exist_ok=True)
def renyuk(w,h,seed,n=70):
    r=np.random.default_rng(seed); S=2
    p=np.concatenate([r.uniform([-150,-150],[w+150,h+150],(n,2)),[[-300,-300],[w+300,-300],[-300,h+300],[w+300,h+300]]]); z=r.uniform(0,95,len(p)); T=Delaunay(p).simplices
    im=Image.new("L",(w*S,h*S),232); d=ImageDraw.Draw(im); L=np.array([-.5,-.62,.6]); L/=np.linalg.norm(L)
    for t in T:
        a,b,c=[np.array([*p[i],z[i]]) for i in t]; N=np.cross(b-a,c-a); N/=np.linalg.norm(N)+1e-9; N*=np.sign(N[2]); v=232+np.clip((N@L-.6)*105,-34,20); d.polygon([tuple(p[i]*S) for i in t],fill=int(v))
    b=im.filter(ImageFilter.GaussianBlur(5)); g=ImageDraw.Draw(b)
    for t in T:
        for i,j in((0,1),(1,2),(2,0)):
            u,v=p[t[i]]*S,p[t[j]]*S; g.line([tuple(u),tuple(v)],fill=250,width=3); g.line([tuple(u+3),tuple(v+3)],fill=206,width=2)
    b=b.filter(ImageFilter.GaussianBlur(1.6)).resize((w,h),Image.LANCZOS); a=np.asarray(b,float)+r.normal(0,2.2,(h,w)); return Image.fromarray(np.clip(a,0,255).astype("uint8")).convert("RGB")
for i in range(3): renyuk(1300,1140,11+i).save(f"public/kertas/r{i}.webp",quality=88)
