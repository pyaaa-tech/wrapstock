"""Bersihkan potongan subjek (alfa BiRefNet) -> public/sub/*.webp. Guna: python tools/subjek.py DIR_POTONGAN"""
import sys,os,numpy as np
from PIL import Image,ImageFilter,ImageEnhance
from scipy import ndimage as nd
O=sys.argv[1]; os.makedirs("public/sub",exist_ok=True)
def ambil(src,box=None,buang=(),kekal=1,tinggi=1100,naik=1.0,dinding=None):
    im=Image.open(f"{O}/c_{src}.png"); w,h=im.size
    a=np.array(im)
    for x0,y0,x1,y1 in buang: a[int(y0*h):int(y1*h),int(x0*w):int(x1*w),3]=0
    if dinding:  # buang tampalan dinding krim (warna, bukan kotak) dalam kawasan ini sahaja
        x0,y0,x1,y1=dinding; q=a[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]; R,G=q[...,0].astype(int),q[...,1].astype(int)
        z=nd.binary_opening((R-G<78)&(R>112),iterations=2); L,n=nd.label(z); sz=nd.sum(z,L,range(1,n+1)); z=nd.binary_closing(L==sz.argmax()+1,iterations=6); z=nd.binary_dilation(z,iterations=3); q[...,3]=np.where(z,0,q[...,3])
    if box: x0,y0,x1,y1=box; a=a[int(y0*h):int(y1*h),int(x0*w):int(x1*w)]
    m=a[...,3]>90; L,n=nd.label(m,np.ones((3,3))); sz=nd.sum(m,L,range(1,n+1)); ok=np.argsort(sz)[::-1][:kekal]+1
    kp=nd.binary_dilation(np.isin(L,ok),iterations=3); a[...,3]=np.where(kp,a[...,3],0)
    A=a[...,3].astype(float); A=np.clip((A-40)*255/175,0,255); a[...,3]=A
    ys,xs=np.where(A>20); p=6; a=a[max(0,ys.min()-p):ys.max()+p,max(0,xs.min()-p):xs.max()+p]
    # buang pinggir warna latar: isi RGB tepi dengan warna dalaman terdekat
    s=a[...,3]>235; idx=nd.distance_transform_edt(~s,return_distances=False,return_indices=True); a[...,:3]=a[...,:3][idx[0],idx[1]]
    im=Image.fromarray(a); r=min(tinggi/im.height,naik*3); return im.resize((round(im.width*r),round(im.height*r)),Image.LANCZOS)
def garis(im,t=9):
    c=Image.new("RGBA",(im.width+2*t+6,im.height+2*t+6)); c.paste(im,(t+3,t+3)); a=np.asarray(c)[...,3]>120
    a=nd.binary_closing(np.pad(a,20),iterations=10)[20:-20,20:-20]; d=nd.gaussian_filter(nd.distance_transform_edt(~a),1.2); o=np.zeros((c.height,c.width,4),"uint8"); o[...,:3]=255; o[...,3]=(np.clip(t+.5-d,0,1)*255).astype("uint8")
    return Image.alpha_composite(Image.fromarray(o),c)
J=dict(
 pengawal=dict(src="guard",naik=.75),
 cikgu=dict(src="guru",buang=[(0,0,.245,1)],naik=.7),
 kelas=dict(src="kelas"),
 loceng=dict(src="loceng",box=(.39,.1,.5655,.8),dinding=(.4985,.49,.55,.65)),
 buang_sampah=dict(src="sampah",box=(.55,0,1,1),kekal=1),
 pakcik=dict(src="pakcik",box=(0,0,.47,1),buang=[(.455,.0,.5,.8)],kekal=1),
 kawan=dict(src="pakcik",box=(.42,0,1,1),buang=[(0,.6,.46,1)],kekal=2),
 kantin=dict(src="kantin"),
 salam=dict(src="salam"),
 sapu=dict(src="gotong",box=(.55,.1,1,1),kekal=1),
)
B=[]
for k,v in J.items():
    im=garis(ambil(**v)); im=ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.12)).enhance(1.06); im.save(f"public/sub/{k}.webp",quality=92); B.append((k,im)); print(k,im.size)
S=Image.new("RGB",(2000,1500),(240,190,60))
for i,(k,im) in enumerate(B): t=im.copy(); t.thumbnail((490,490)); S.paste(t,((i%4)*500,(i//4)*500),t)
S.save(O+"/subjek.jpg",quality=88)
