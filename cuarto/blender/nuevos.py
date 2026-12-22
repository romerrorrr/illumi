# Darumas nuevos: mismo molde y mismos trazos, sin grietas, polvo ni pintura caída. Solo cambia el kanji.
import numpy as np,glob,io,cv2,re
exec(open('daruma_tex.py').read().split('sv=lambda')[0])
from PIL import ImageDraw,ImageFont
from fontTools.ttLib import TTFont
N=2048;K=4.096;yy,xx=np.mgrid[0:N,0:N]/K
sv=lambda x,n:Image.fromarray((np.clip(x,0,1)**(1/2.2)*255).astype('u1')).save(f'tex/{n}.jpg',quality=93)
cx=lambda h:np.array([int(h[i:i+2],16)/255 for i in(1,3,5)],'f4')**2.2
lum=alb.max(2);suav=lambda m,s=1.1:np.clip((gf(m.astype('f4'),s)-.5)*2.2+.5,0,1)[...,None]
sup=lambda a,b,p=3.2:(np.abs((xx-141)/a)**p+np.abs((yy-283)/b)**p)
# La cara es lo claro que rodea a los trazos: se cierra y se rellena.
an=101+15*(yy-205)/157;cara=((np.abs((xx-141)/an)**4.6+np.abs((yy-283.5)/79)**4.6)<1).astype('u1')
CA=suav(cara,5)
negro=cv2.medianBlur(((lum<.15)&(sup(118,90)<1)).astype('u1')*255,7)>127
rojoC=cv2.medianBlur(((rojo>.5)&(np.abs(xx-141)<62)&(yy>286)&(yy<360)).astype('u1')*255,9)>127
crema=(cara>0)&~negro&~rojoC&(lum>.35);w=crema.astype('f4')
piel=np.stack([gf(alb[...,i]*w,16)/(gf(w,16)+1e-3) for i in range(3)],-1);piel=piel*.55+cx('#efe3cf')*.45
C=piel;C=C*(1-suav(rojoC,2))+cx('#b3171c')*suav(rojoC,2);C=C*(1-suav(negro,1.6))+cx('#141011')*suav(negro,1.6)
OJO=[(85,275),(195.5,273.5)];disco=lambda c,r:np.clip((r-np.hypot(xx-c[0],yy-c[1]))*1.6+.5,0,1)[...,None]
for c in OJO: C=C*(1-disco(c,25.5))+cx('#b98f42')*disco(c,25.5);C=C*(1-disco(c,20))+cx('#f4efe3')*disco(c,20)
gi=Image.new('L',(N,N),0);gd=ImageDraw.Draw(gi)
def pin(P,w0,punta=.1):
    P=np.array(P,'f4');t=np.linspace(0,1,40)[:,None];A=(1-t)**3*P[0]+3*(1-t)**2*t*P[1]+3*(1-t)*t*t*P[2]+t**3*P[3];d=np.gradient(A,axis=0);d/=np.linalg.norm(d,axis=1)[:,None]+1e-6;n=np.stack([-d[:,1],d[:,0]],1);e=w0/2*(punta+(1-punta)*np.sin(np.pi*np.clip(t*.86+.12,0,1))**.7);gd.polygon([tuple(q*K) for q in np.concatenate([A+n*e,(A-n*e)[::-1]])],fill=255)
for s_ in(-1,1):
    m=lambda x,y:(141+s_*x,y)
    # Pinceladas del manto a los lados del kanji, y hojas doradas junto a la cara.
    pin([m(58,376),m(68,405),m(66,440),m(56,470)],8);pin([m(74,374),m(86,402),m(83,432),m(74,458)],9);pin([m(92,371),m(105,394),m(101,418),m(92,440)],8);pin([m(109,366),m(119,382),m(116,400),m(109,414)],6)
    for i in range(6): y=226+i*24;o=118+6*np.sin(i/5*np.pi)+i*1.2;pin([m(o,y+12),m(o+4,y+6),m(o+9,y-1),m(o+11,y-8)],7);pin([m(o+1,y+13),m(o+8,y+11),m(o+14,y+7),m(o+17,y+1)],5)
    pin([m(6,196),m(40,190),m(78,192),m(108,208)],4.5,.3)
g0=np.asarray(gi).copy()
rng=np.random.default_rng(2);nz=gf(rng.normal(size=(N,N)),30);nz/=abs(nz).max()
fu={}
for f in glob.glob('/home/claude/nm2/node_modules/@fontsource/yuji-*/files/*-400-normal.woff2'):
    t=TTFont(f);cm=t.getBestCmap()
    for k in '福夢寿喜創心光道吉愛':
        if ord(k) in cm and k not in fu: t.flavor=None;b=io.BytesIO();t.save(b);fu[k]=b.getvalue()
print('kanji',''.join(fu))
def kanji(k):
    im=Image.new('L',(N,N),0);d=ImageDraw.Draw(im);f=ImageFont.truetype(io.BytesIO(fu[k]),int(100*K));d.text((144*K,429*K),k,font=f,fill=255,anchor='mm',stroke_width=5);return np.asarray(im)>127
for k,nom in zip('福夢寿喜創心光道','abcdefgh'):
    if k not in fu: print('falta',k);continue
    G=suav((g0>127)|kanji(k),1.6);X=cx('#b01119')*(1+.06*nz[...,None]);X=X*(1-G)+cx('#d2a03c')*(1+.1*nz[...,None])*G;X=X*(1-CA)+C*CA
    for n in(0,1,2):
        Y=X
        for c in OJO[:n]: Y=Y*(1-disco(c,16.5))+cx('#0f0c0c')*disco(c,16.5)
        sv(Y,f'n_{nom}_{n}')
    Image.fromarray((G[...,0]*(1-CA[...,0])*255).astype('u1')).save(f'tex/n_{nom}_oro.png')
