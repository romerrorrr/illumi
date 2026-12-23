import OpenEXR,numpy as np,sys
from PIL import Image
from scipy.ndimage import minimum_filter
D=sys.argv[1]
def lee(q):
    ch={k:v.pixels for p in OpenEXR.File(f'{D}/{q}.exr').parts for k,v in p.channels.items()}
    return ch['ViewLayer.Combined'],ch['ViewLayer.Depth.Z']
BR=dict(cielo=np.array([.50,.60,.76]),sol=np.array([.42,.26,.13]),luces=np.array([.045,.026,.018]))
def capa(k,l):
    c,z=lee(l+str(k));z=minimum_filter(z,3);a=c[...,3:];T=np.exp(-np.clip(z,0,1e4)/5200.)[...,None];return c[...,:3]*T+BR[l]*(1-T)*a,a
if __name__=='__main__':
    def tono(x): x=x*1.;return np.clip((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0,1)**(1/2.2)
    res=[]
    for kc,ks,kl,cs in(((1.3,1.3,1.3),(.95,1.05,1.25),0,((.30,.50,.82),(.72,.84,.98))),((1,1,1),(1,1,1),.15,((.36,.50,.68),(1.0,.80,.58))),((.05,.07,.14),(0,0,0),1,((.006,.010,.03),(.05,.04,.055)))):
        H=None
        for k in(2,1,0):
            x=0
            for l,q in(('cielo',kc),('sol',ks),('luces',(kl,)*3)): r,a=capa(k,l);x=x+r*np.array(q)
            if H is None:
                h,w=a.shape[:2];e=np.linspace(0,1,h)[:,None,None];t=np.clip(e/.62,0,1)**1.4;H=np.broadcast_to(np.array(cs[0])*(1-t)+np.array(cs[1])*t,(h,w,3))
            H=H*(1-a)+x
        res.append((tono(H*.8)*255).astype('u1'))
    Image.fromarray(np.concatenate(res,1)).save('/tmp/w/ver.jpg',quality=90)
