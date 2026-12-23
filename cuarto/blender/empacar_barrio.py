# De los .exr de barrio.py a lo que baja la app: nueve luces y un recorte (rojo: poste, verde: techos, azul: ciudad).
import sys,json,numpy as np
from PIL import Image
sys.argv[1:]=[sys.argv[1],sys.argv[2]];from junta import capa
SAL=sys.argv[2];K={};A=[]
for k in range(3):
    for l in('cielo','sol','luces'):
        x,a=capa(k,l);x=np.maximum(x,0);m=a[...,0]>.5;e=float(np.percentile(x[m].max(1),99.7 if l!='luces' else 99.4));K[f'{l}{k}']=round(e,4)
        Image.fromarray((np.clip(x/e,0,1)**(1/2.2)*255+.5).astype('u1')).save(f'{SAL}/afuera-{l}{k}.webp',quality=80,method=6)
    A.append(a[...,0])
Image.fromarray((np.clip(np.stack(A,-1),0,1)*255+.5).astype('u1')).save(f'{SAL}/afuera-m.webp',quality=88,method=6);print(json.dumps(K))
