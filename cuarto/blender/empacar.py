# De la hornada a imágenes para la app: sin ruido, con los bordes extendidos y recortadas a lo que ocupan.
import OpenEXR,numpy as np,json,sys,cv2,os
from PIL import Image
import pyoidn
from scipy.ndimage import distance_transform_edt as edt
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
if __name__=='__main__':
    try: inf=json.load(open(O+'taller.json'))
    except Exception: inf={}
    for n in sys.argv[1:]:
        L,al,no,a=pases(H+n+'.exr');h,w=a.shape
        if n.startswith('sonda'): continue
        m=a>.02;ys,xs=np.where(m);y0,y1,x0,x1=max(0,ys.min()-4),min(h,ys.max()+5),max(0,xs.min()-4),min(w,xs.max()+5)
        inf.setdefault('capas',{})[n]=dict(r=[x0/w,1-y1/h,(x1-x0)/w,(y1-y0)/h],k={})
        for k,c in L.items():
            c=limpia(c,al,no);c=c/np.maximum(a,1e-3)[...,None]*(a>.02)[...,None] if n!='ambiente' else c
            if n!='ambiente': ix=edt(a<.6,return_distances=False,return_indices=True);c=c[ix[0],ix[1]]
            c=c[y0:y1,x0:x1];e=float(np.percentile(c.max(-1),99.6));e=max(e,.02);inf['capas'][n]['k'][k]=round(e,4);im=Image.fromarray((np.clip(c/e,0,1)**(1/2.2)*255+.5).astype('u1'));q=dict(sol=84,cielo=86,lampara=86)[k]
            im.save(O+f'{n}-{k}.jpg',quality=q,progressive=True)
            if n not in('papel','ambiente'): im.resize((im.width//4,im.height//4),3).save(O+f'{n}-{k}-s.jpg',quality=80)
        if n in('capa1','capa2'): Image.fromarray((a[y0:y1,x0:x1]*255).astype('u1')).save(O+n+'-m.png',optimize=True)
        print(n,inf['capas'][n],flush=True)
    json.dump(inf,open(O+'taller.json','w'))
