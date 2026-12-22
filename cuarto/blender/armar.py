import json,os,numpy as np,glob
from empacar import pases,H,O
d=json.load(open(O+'taller.json'));d['entrada']=json.load(open(H+'entrada.json'));d['cara']=json.load(open(H+'cara.json'));s=json.load(open(H+'sitios.json'));d['sitios']=dict(afiches=s['afiches'])
if os.path.exists(H+'sondas.json'):
    P=json.load(open(H+'sondas.json'));out=[]
    for i,p in enumerate(P):
        f=H+f'sonda{i}.exr'
        if not os.path.exists(f): continue
        L,_,_,_=pases(f);h,w=L['cielo'].shape[:2];lat=(.5-(np.arange(h)+.5)/h)*np.pi;lon=((np.arange(w)+.5)/w-.5)*2*np.pi;lo,la=np.meshgrid(lon,lat)
        # dirección en ejes de la app: x, arriba, hacia la cámara
        D=np.stack([np.sin(lo)*np.cos(la),np.sin(la),-np.cos(lo)*np.cos(la)],-1);dw=np.cos(la)*(np.pi/h)*(2*np.pi/w);c={}
        for k,r in L.items():
            r=np.clip(r,0,60);c[k]=[]
            for q in range(3):
                L0=(r[...,q]*dw).sum()*.282095;L1=[(r[...,q]*D[...,j]*dw).sum()*.488603 for j in range(3)]
                c[k].append([round(float(np.pi*.282095*L0),4)]+[round(float(2*np.pi/3*.488603*x),4) for x in L1])
        out.append(dict(p=p,c=c))
    d['sondas']=out;print('sondas',len(out),out[0]['c'])
json.dump(d,open(O+'taller.json','w'),separators=(',',':'));print(list(d['capas']))
