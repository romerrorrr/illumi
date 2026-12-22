# Quita la luz del Daruma original para recuperar su pintura, y cambia solo el color del cuerpo.
import numpy as np, colorsys
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
M='/home/claude/romerrorrr/illumi/cuarto/modelo/'
im=lambda l:(np.asarray(Image.open(M+f'daruma-{l}.jpg').convert('RGB')).astype('f4')/255)**2.2
a=im('cielo')
L=a@np.array([.2126,.7152,.0722],'f4');mx=a.max(2);mn=a.min(2);sat=(mx-mn)/(mx+1e-4)
r,g,b=a[...,0],a[...,1],a[...,2]
gr=g/(r+1e-4)                       # rojo: g/r bajo; dorado: medio; crema: alto
rojo=np.clip((.30-gr)/.16,0,1)*np.clip((sat-.45)/.2,0,1)
oro=np.clip((gr-.22)/.15,0,1)*np.clip((sat-.6)/.15,0,1)*(1-rojo)
clase=rojo*.50+oro*.45               # brillo (canal rojo) esperado de cada pintura
fuera=(mx<.004)
bl=lambda x,s:gf(x,s)
w=(rojo>.6)|(oro>.6); crema=(sat<.42)&(L>.12)
ref=np.where(rojo>.6,.50,np.where(oro>.6,.45,.72)); ok=(w|crema)&~fuera
sh=np.where(ok,mx/ref,0).astype('f4')
S=bl(sh,26)/(bl(ok.astype('f4'),26)+1e-4); S2=bl(sh,90)/(bl(ok.astype('f4'),90)+1e-4); k=np.clip(bl(ok.astype('f4'),26)*4,0,1); S=S*k+S2*(1-k)
alb=np.clip(a/np.clip(S,.03,4)[...,None],0,.86)
sv=lambda x,n,q=92:Image.fromarray((np.clip(x,0,1)**(1/2.2)*255).astype('u1')).save(f'/home/claude/taller/tex/{n}.jpg',quality=q)
cx=lambda h:np.array([int(h[i:i+2],16)/255 for i in(1,3,5)],'f4')**2.2

yy,xx=np.mgrid[0:2048,0:2048]/4.096
cara=gf(((np.abs((xx-141)/112)**3.2+np.abs((yy-283)/86)**3.2)<1).astype('f4'),3)
boca=gf(((np.abs((xx-141)/84)**4+np.abs((yy-322)/37)**4)<1).astype('f4'),3);cara=cara*(1-np.clip(gf(rojo,1.2)*1.4,0,1)*(1-boca))
negro_=np.clip((.16-alb.max(2))/.1,0,1)
det=np.clip(alb[...,0]/.5,.45,1.25)
pol=np.clip((alb[...,1]-.035)/.5,0,1)*(1-oro)
orom=np.clip(oro*1.2,0,1)[...,None]
from PIL import ImageDraw
def ojos(x,n):
    if not n: return x
    im=Image.fromarray((np.clip(x,0,1)**(1/2.2)*255).astype('u1'));m=Image.new('L',im.size,0);d=ImageDraw.Draw(m)
    for cx_,cy_ in [(85,275),(195.5,273.5)][:n]:
        pts=[(4.096*(cx_+16.2*(1+.03*np.sin(3*t+cx_)+.02*np.sin(7*t))*np.cos(t)),4.096*(cy_+16.2*(1+.03*np.sin(3*t+cx_)+.02*np.sin(7*t))*np.sin(t))) for t in np.linspace(0,6.283,80)];d.polygon(pts,fill=255)
    m=gf(np.asarray(m).astype('f4')/255,1.5)[...,None];return x*(1-m)+np.array([.012,.010,.009])*m
def todo(n,x):
    for k in (0,1,2): sv(ojos(x,k),f'd_{n}_{k}')
todo('rojo',alb)
for n,h in dict(azul='#1d3f73',crema='#ddd0b8',negro='#262223',verde='#2f5a45',ocre='#c98a1e',rosa='#cf8291',morado='#54386f',naranja='#c9521c').items():
    c=cx(h);p=np.clip(pol,0,1)[...,None]
    nv=(c*det[...,None]**.8)*(1-p)+np.array([.55,.5,.45],'f4')*p
    nv=nv*(1-orom)+alb*orom
    f=cara[...,None]; todo(n,alb*f+nv*(1-f))
Image.fromarray((oro*255).astype('u1')).save('/home/claude/taller/tex/d_oro.png')
