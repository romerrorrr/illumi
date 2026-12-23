# El gato: una sola piel lisa hecha de esferas y tramos que se funden, con sus huesos. Sale gato.bin. Adelante es +x, arriba +z.
import numpy as np,json,sys
from skimage.measure import marching_cubes
from scipy.spatial import cKDTree
# Huesos: nombre, padre, sitio
H=[('raiz',-1,(0,0,.15)),('cadera',0,(-.075,0,.15)),('pecho',0,(.055,0,.155)),('cuello',2,(.095,0,.185)),('cabeza',3,(.125,0,.225)),
 ('oreI',4,(.112,.05,.285)),('oreD',4,(.112,-.05,.285)),
 ('dI1',2,(.075,.036,.135)),('dI2',7,(.07,.037,.07)),('dI3',8,(.075,.037,.018)),('dD1',2,(.075,-.036,.135)),('dD2',10,(.07,-.037,.07)),('dD3',11,(.075,-.037,.018)),
 ('tI1',1,(-.085,.038,.135)),('tI2',13,(-.07,.04,.075)),('tI3',14,(-.1,.04,.02)),('tD1',1,(-.085,-.038,.135)),('tD2',16,(-.07,-.04,.075)),('tD3',17,(-.1,-.04,.02)),
 ('c1',1,(-.125,0,.165)),('c2',19,(-.17,0,.185)),('c3',20,(-.205,0,.225)),('c4',21,(-.22,0,.275)),('c5',22,(-.215,0,.325))]
N={h[0]:i for i,h in enumerate(H)}
P=[]  # a, b, radio a, radio b, suavidad, hueso, aplastado
def p(a,b,ra,rb,k,h,ap=(1,1,1)): P.append((np.array(a,'f4'),np.array(b,'f4'),ra,rb,k,N[h],np.array(ap,'f4')))
p((.055,0,.155),(.0,0,.152),.056,.056,.02,'pecho');p((.0,0,.152),(-.03,0,.152),.056,.057,.03,'raiz');p((-.03,0,.152),(-.08,0,.148),.057,.057,.03,'cadera')
p((.075,0,.175),(.11,0,.205),.044,.04,.03,'cuello')
# cabeza ancha, cachetes y hocico corto
p((.128,0,.238),(.128,0,.238),.073,.073,.022,'cabeza',(.90,1.13,.92))
for s in(1,-1): p((.142,s*.036,.218),(.142,s*.036,.218),.04,.04,.025,'cabeza',(.95,1.1,.82));p((.188,s*.011,.212),(.188,s*.011,.212),.0165,.0165,.012,'cabeza',(1,1.05,.82))
p((.186,0,.2),(.18,0,.2),.013,.013,.012,'cabeza')
for s,n in((1,'oreI'),(-1,'oreD')):
    for t in np.linspace(-1,1,7): p((.118,s*(.047+.024*t),.283-.012*(t if t*1>0 else 0)),(.110,s*(.061+.004*t),.352-.004*abs(t)),.0105,.0035,.009,n)
for s,l in((1,'I'),(-1,'D')):
    y=s*.037
    p((.072,y,.14),(.07,y,.072),.03,.0205,.022,f'd{l}1');p((.07,y,.07),(.075,y,.022),.0205,.0185,.01,f'd{l}2');p((.075,y,.0205),(.094,y,.0185),.0205,.0185,.01,f'd{l}3')
    p((-.082,s*.034,.135),(-.07,s*.042,.078),.047,.03,.022,f't{l}1');p((-.07,s*.042,.076),(-.099,s*.041,.026),.027,.018,.014,f't{l}2');p((-.099,s*.041,.0205),(-.073,s*.041,.0185),.0205,.0185,.01,f't{l}3')
q=[(-.12,0,.163),(-.17,0,.185),(-.205,0,.225),(-.22,0,.275),(-.215,0,.325),(-.2,0,.362)];rr=[.0165,.0155,.0155,.0165,.018,.0145]
for i in range(5): p(q[i],q[i+1],rr[i],rr[i+1],.012,f'c{i+1}')
def campo(X,solo=False):
    D=None;W=np.zeros(X.shape[:-1]+(len(H),),'f4') if solo else None
    for a,b,ra,rb,k,h,ap in P:
        v=b-a;t=np.clip(((X-a)@v)/max(v@v,1e-9),0,1);d=np.linalg.norm((X-a-t[...,None]*v)/ap,axis=-1)-(ra+(rb-ra)*t)
        if solo: W[...,h]=np.maximum(W[...,h],np.exp(-np.maximum(d+.004,0)/.0065))
        if D is None: D=d;continue
        g=np.clip(.5+.5*(D-d)/k,0,1);D=D*(1-g)+d*g-k*g*(1-g)
    return D,W
paso=float(sys.argv[2]) if len(sys.argv)>2 else .0055
lo=np.array([-.26,-.125,-.02]);hi=np.array([.24,.125,.38]);ax=[np.arange(lo[i],hi[i],paso,dtype='f4') for i in range(3)];X=np.stack(np.meshgrid(*ax,indexing='ij'),-1)
D,_=campo(X);V,F,_,_=marching_cubes(D,0,spacing=(paso,)*3);V=(V+lo).astype('f4')
e=.0015;n=np.stack([campo(V+np.eye(3,dtype='f4')[i]*e)[0]-campo(V-np.eye(3,dtype='f4')[i]*e)[0] for i in range(3)],-1);n/=np.linalg.norm(n,axis=1,keepdims=True)
c=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);
if (c*n[F[:,0]]).sum()<0: F=F[:,::-1]
_,W=campo(V,True)
# alisar los pesos con los vecinos para que las uniones se doblen suave
T=cKDTree(V);d,i=T.query(V,24);g=np.exp(-(d/.011)**2)[...,None]
for _ in range(3): W=(W[i]*g).sum(1)/g.sum(1)
# las patas no jalan a la otra pata ni la cabeza al cuerpo
o=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,o,1);w=w/w.sum(1,keepdims=True)
a3=lambda a:np.stack([a[:,1],a[:,2],a[:,0]],1)   # x=lado, y=arriba, z=adelante
partes=dict(p=(a3(V).astype('<f4')),n=(np.round(a3(n)*127).astype('i1')),h=o.astype('u1'),w=np.round(w*255).astype('u1'),i=F.astype('<u2'))
assert len(V)<65536
cab={'huesos':[[h[0],h[1],[h[2][1],h[2][2],h[2][0]]] for h in H]};dat=b''
for k,a in partes.items():
    while len(dat)%4: dat+=b'\0'
    cab[k]=[len(dat),int(a.size)];dat+=a.tobytes()
j=json.dumps(cab).encode();j+=b' '*((4-len(j)%4)%4);open(sys.argv[1],'wb').write(np.uint32(len(j)).tobytes()+j+dat);print('vertices',len(V),'caras',len(F),len(dat)//1024,'KB')
