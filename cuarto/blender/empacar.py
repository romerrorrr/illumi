# De la hornada a imágenes para la app: sin ruido, con los bordes extendidos y recortadas a lo que ocupan.
import OpenEXR,numpy as np,json,sys,cv2,os
from PIL import Image
import pyoidn
from scipy.ndimage import distance_transform_edt as edt,gaussian_filter as gf,map_coordinates as mc
H='/home/claude/taller/horno/';O='/home/claude/illumi/cuarto/modelo/'
def pases(f):
    p={q.name().split('.')[-1]:q for q in OpenEXR.File(f).parts};g=lambda n:next(iter(p[n].channels.values())).pixels.astype('f4')
    c=p['Denoising Normal'].channels;return {k:g('Combined_'+k)[...,:3].copy() for k in('cielo','sol','lampara')},g('Denoising Albedo')[...,:3].copy(),np.stack([x.pixels for x in c.values()],-1).astype('f4'),g('Combined')[...,3].copy()
dev=pyoidn.Device();dev.commit()
def limpia(c,al,no):
    c=np.ascontiguousarray(np.nan_to_num(c));al=np.ascontiguousarray(np.clip(np.nan_to_num(al),0,1));no=np.ascontiguousarray(np.nan_to_num(no));o=np.zeros_like(c);h,w=c.shape[:2]
    f=pyoidn.Filter(dev,'RT')
    for n,a in(('color',c),('albedo',al),('normal',no),('output',o)): f.set_image(n,a,pyoidn.OIDN_FORMAT_FLOAT3,w,h)
    f.set_bool('hdr',True);f.commit();f.execute();return o
def guarda(n,k,c,inf):
    e=max(float(np.percentile(c.max(-1),99.6)),.02);inf['capas'][n]['k'][k]=round(e,4);im=Image.fromarray((np.clip(c/e,0,1)**(1/2.2)*255+.5).astype('u1'));im.save(O+f'{n}-{k}.jpg',quality=dict(sol=84,cielo=86,lampara=86)[k],progressive=True)
    if n not in('papel','ambiente'): im.resize((im.width//4,im.height//4),3).save(O+f'{n}-{k}-s.jpg',quality=80)
def llena(c,a): ix=edt(a<.6,return_distances=False,return_indices=True);return c[ix[0],ix[1]]
def mesas(inf):
    # Las dos mesas vistas desde arriba, lado a lado, con el brillo que tienen desde la entrada.
    P=np.array(inf['entrada']);E,alE,noE,aE=pases(H+'mesasE.exr');h,w=aE.shape;v=aE>.02;ys,xs=np.where(v);y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
    E={k:limpia(c[y0:y1,x0:x1],alE[y0:y1,x0:x1],noE[y0:y1,x0:x1])/np.maximum(aE[y0:y1,x0:x1],1e-3)[...,None] for k,c in E.items()};aE=aE[y0:y1,x0:x1];out={k:[] for k in E}
    for i,(cx,cy,rz) in enumerate(((-1.13,-.28,.03),(1.16,-.34,-.045))):
        L,al,no,a=pases(H+f'mesa{i}.exr');hh,ww=a.shape;yy,xx=np.mgrid[0:hh,0:ww];lx=(xx+.5)/1000-.5;ly=1.05-(yy+.5)/1000
        q=np.stack([cx+lx*np.cos(rz)-ly*np.sin(rz),cy+lx*np.sin(rz)+ly*np.cos(rz),np.full_like(lx,.745),np.ones_like(lx)],-1)@P.T;px=(q[...,0]/q[...,3]*.5+.5)*w-.5-x0;py=(.5-q[...,1]/q[...,3]*.5)*h-.5-y0
        ok=((a>.98)&(mc(aE,[py,px],order=1)>.98)).astype('f4');G=lambda c:np.stack([gf(c[...,j]*ok,(45,30)) for j in range(3)],-1)
        for k,c in L.items():
            c=limpia(c,al,no)/np.maximum(a,1e-3)[...,None];e=np.stack([mc(E[k][...,j],[py,px],order=1) for j in range(3)],-1);m=1e-3*max(float(c.max()),1e-3)
            g=np.clip((G(e)+m)/(G(c)+m),.4,4);print('mesa',i,k,'brillo',np.percentile(g[ok>0],[1,50,99]).round(2));out[k].append(llena(c*g,a))
    inf['capas']['mesas']=dict(r=[0,0,1,1],k={})
    for k in out: guarda('mesas',k,np.concatenate(out[k],1),inf)
if __name__=='__main__':
    try: inf=json.load(open(O+'taller.json'))
    except Exception: inf={}
    for n in sys.argv[1:]:
        if n=='mesas': mesas(inf);continue
        L,al,no,a=pases(H+n+'.exr');h,w=a.shape
        if n.startswith('sonda'): continue
        m=a>.02;ys,xs=np.where(m);y0,y1,x0,x1=max(0,ys.min()-4),min(h,ys.max()+5),max(0,xs.min()-4),min(w,xs.max()+5)
        inf.setdefault('capas',{})[n]=dict(r=[x0/w,1-y1/h,(x1-x0)/w,(y1-y0)/h],k={})
        for k,c in L.items():
            c=limpia(c,al,no);c=c/np.maximum(a,1e-3)[...,None]*(a>.02)[...,None] if n!='ambiente' else c
            if n!='ambiente': c=llena(c,a)
            guarda(n,k,c[y0:y1,x0:x1],inf)
        if n in('capa1','capa2'): Image.fromarray((a[y0:y1,x0:x1]*255).astype('u1')).save(O+n+'-m.png',optimize=True)
        print(n,inf['capas'][n],flush=True)
    json.dump(inf,open(O+'taller.json','w'))
