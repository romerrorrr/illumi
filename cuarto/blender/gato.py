# El gato: una sola piel lisa hecha de esferas y tramos que se funden, con sus huesos. Sale gato.bin. Adelante es +x, arriba +z.
import numpy as np,json,sys
from skimage.measure import marching_cubes
from scipy.spatial import cKDTree
# Huesos: nombre, padre, sitio
H=[('raiz',-1,(0,0,.15)),('cadera',0,(-.075,0,.15)),('pecho',0,(.055,0,.155)),('cuello',2,(.095,0,.185)),('cabeza',3,(.125,0,.225)),
 ('oreI',4,(.112,.062,.298)),('oreD',4,(.112,-.062,.298)),
 ('dI1',2,(.075,.036,.135)),('dI2',7,(.07,.037,.07)),('dI3',8,(.075,.037,.018)),('dD1',2,(.075,-.036,.135)),('dD2',10,(.07,-.037,.07)),('dD3',11,(.075,-.037,.018)),
 ('tI1',1,(-.085,.038,.135)),('tI2',13,(-.07,.04,.075)),('tI3',14,(-.1,.04,.02)),('tD1',1,(-.085,-.038,.135)),('tD2',16,(-.07,-.04,.075)),('tD3',17,(-.1,-.04,.02)),]
# la cola: nueve tramos iguales sobre una curva que sale hacia atrás y sube
COLA=[np.array([-.118,0,.158])]
for i in range(9): e=.3+1.45*i/8;COLA.append(COLA[-1]+.034*np.array([-np.cos(e),0,np.sin(e)]))
H+=[(f'c{i+1}',1 if i==0 else len(H)+i-1,tuple(float(v) for v in COLA[i])) for i in range(9)]
N={h[0]:i for i,h in enumerate(H)}
P=[]  # a, b, radio a, radio b, suavidad, hueso, aplastado
def p(a,b,ra,rb,k,h,ap=(1,1,1)): P.append((np.array(a,'f4'),np.array(b,'f4'),ra,rb,k,N[h],np.array(ap,'f4')))
# cuerpo de pera: angosto en el pecho, ancho en la cadera
p((.06,0,.16),(.0,0,.15),.05,.053,.03,'pecho');p((.0,0,.15),(-.03,0,.148),.05,.055,.03,'raiz');p((-.03,0,.148),(-.075,0,.146),.056,.063,.03,'cadera')
p((.066,0,.17),(.112,0,.222),.05,.056,.036,'cuello')
# la cabeza: ancha y redonda, con cachetes, un hocico chico y la frente apenas marcada
p((.128,0,.244),(.128,0,.244),.081,.081,.03,'cabeza',(.93,1.2,.95));p((.142,0,.226),(.142,0,.226),.066,.066,.03,'cabeza',(.98,1.3,.85))
for y in(-1,1): p((.2,y*.0105,.2125),(.2,y*.0105,.2125),.0155,.0155,.014,'cabeza'); p((.15,y*.05,.214),(.15,y*.05,.214),.044,.044,.03,'cabeza')
p((.192,0,.2),(.192,0,.2),.0125,.0125,.010,'cabeza');p((.2125,0,.2225),(.206,0,.2235),.0050,.0050,.003,'cabeza',(1,1.45,.9))
for s,n in((1,'oreI'),(-1,'oreD')):
    for t in np.linspace(-1,1,9): p((.116-.018*t,s*(.057+.029*t),.299-.024*max(t,0)-.004*abs(t)),(.108-.002*t,s*(.093+.002*t),.361-.002*abs(t)),.0125,.0022,.014,n)
for s,l in((1,'I'),(-1,'D')):
    y=s*.031
    p((.072,y,.14),(.071,y,.07),.026,.0175,.024,f'd{l}1');p((.071,y,.07),(.075,y,.02),.0175,.0165,.012,f'd{l}2');p((.075,y,.0185),(.084,y,.0175),.0175,.0165,.012,f'd{l}3')
    p((-.08,s*.032,.135),(-.072,s*.036,.075),.046,.025,.026,f't{l}1');p((-.072,s*.036,.075),(-.095,s*.036,.022),.025,.017,.016,f't{l}2');p((-.095,s*.036,.0185),(-.083,s*.036,.0175),.0175,.0165,.012,f't{l}3')
for i in range(9): p(COLA[i],COLA[i+1],.0225+.0045*i/9,.0225+.0045*(i+1)/9,.02 if i==0 else .0004,f'c{i+1}')
OJO=dict(r=.0290,a=.0185,n=np.array([.915,.40,.05]))
OJO['n']/=np.linalg.norm(OJO['n'])
R=[] # a, b, radio a, radio b, suavidad
for s in(1,-1): R.append(((.137,s*.063,.303),(.119,s*.0895,.345),.0115,.002,.010))
def campo(X,solo=False,ojos=True):
    D=None;W=np.zeros(X.shape[:-1]+(len(H),),'f4') if solo else None
    for a,b,ra,rb,k,h,ap in P:
        v=b-a;t=np.clip(((X-a)@v)/max(v@v,1e-9),0,1);d=np.linalg.norm((X-a-t[...,None]*v)/ap,axis=-1)-(ra+(rb-ra)*t)
        if solo: W[...,h]=np.maximum(W[...,h],np.exp(-np.maximum(d+.004,0)/.0065))
        if D is None: D=d;continue
        g=np.clip(.5+.5*(D-d)/k,0,1);D=D*(1-g)+d*g-k*g*(1-g)
    for a,b,ra,rb,k in R+([(c,c,OJO['r']*1.004,OJO['r']*1.004,.0075) for c in OJO['c']] if ojos else []):
        a=np.array(a,'f4');v=np.array(b,'f4')-a;t=np.clip(((X-a)@v)/max(v@v,1e-9),0,1);d=-(np.linalg.norm(X-a-t[...,None]*v,axis=-1)-(ra+(rb-ra)*t));g=np.clip(.5-.5*(D-d)/k,0,1);D=D*(1-g)+d*g+k*g*(1-g)
    return D,W
# cada ojo es una bola que asoma por un hueco redondo de radio `a`: se busca la piel en su sitio y se mete lo justo
OJO['c']=[]
for s in(1,-1):
    n=OJO['n']*(1,s,1);t=np.linspace(.03,.13,400,dtype='f4');X=np.array([.128,s*.012,.2335],'f4')+t[:,None]*n.astype('f4');piel=X[np.argmin(np.abs(campo(X,ojos=False)[0]))];OJO['c'].append(tuple(piel-n*np.sqrt(OJO['r']**2-OJO['a']**2)))
print('ojos',OJO)
# malla más fina en la cara que en el resto
def eje(tramos):
    v=[tramos[0][0]]
    for a,b,h in tramos:
        while v[-1]<b-1e-6: v.append(v[-1]+h)
    return np.array(v,'f4')
ax=[eje([(-.36,.07,.0062),(.07,.14,.005),(.14,.235,.0034)]),eje([(-.135,.135,.0046)]),eje([(-.02,.17,.0062),(.17,.3,.0042),(.3,.47,.0052)])]
X=np.stack(np.meshgrid(*ax,indexing='ij'),-1).astype('f4');D,_=campo(X);V,F,_,_=marching_cubes(D,0);V=np.stack([np.interp(V[:,i],np.arange(len(ax[i])),ax[i]) for i in range(3)],1).astype('f4')
def normal(V,e=.0024): n=np.stack([campo(V+np.eye(3,dtype='f4')[i]*e)[0]-campo(V-np.eye(3,dtype='f4')[i]*e)[0] for i in range(3)],-1); return n/np.linalg.norm(n,axis=1,keepdims=True)
for _ in range(2): V=(V-normal(V)*np.clip(campo(V)[0],-.0006,.0006)[:,None]*.9).astype('f4')
n=normal(V)
# rincones: qué tan tapado está cada punto por el propio gato
tapado=sum(np.clip((h-campo(V+(n*h).astype('f4'))[0])/h,0,1)*g for h,g in((.008,.2),(.018,.3),(.036,.3),(.07,.2)))
claro=np.clip(1-1.25*tapado,0,1)
concha=np.zeros(len(V))
for a,b,ra,rb,k in R:
    a=np.array(a);v=np.array(b)-a;t=np.clip(((V-a)@v)/(v@v),0,1);concha=np.maximum(concha,np.clip(1-(np.linalg.norm(V-a-t[:,None]*v,axis=1)-(ra+(rb-ra)*t))/.004,0,1))
# el borde de los ojos va delineado de negro
borde=np.clip((1.16-np.min([np.linalg.norm(V-np.array(c),axis=1) for c in OJO['c']],0)/OJO['r'])/.10,0,1)
nariz=np.clip((1-np.linalg.norm((V-np.array([.2155,0,.2228]))/np.array([.0085,.0088,.0062]),axis=1))*4,0,1)
c=np.cross(V[F[:,1]]-V[F[:,0]],V[F[:,2]]-V[F[:,0]]);
if (c*n[F[:,0]]).sum()<0: F=F[:,::-1]
_,W=campo(V,True)
# alisar los pesos con los vecinos para que las uniones se doblen suave
T=cKDTree(V);d,i=T.query(V,24);g=np.exp(-(d/.011)**2)[...,None]
for _ in range(3): W=(W[i]*g).sum(1)/g.sum(1)
# la cola se dobla como una manguera: cada punto mezcla solo los dos tramos entre los que está
co=[N[f'c{i+1}'] for i in range(9)];Q=np.array(COLA,'f4');mejor=np.full(len(V),9.,'f4');u=np.zeros(len(V),'f4')
for i in range(9):
    v=Q[i+1]-Q[i];t=(V-Q[i])@v/(v@v);tc=np.clip(t,0,1);d=np.linalg.norm(V-Q[i]-tc[:,None]*v,axis=1);m=d<mejor;mejor[m]=d[m];u[m]=i+tc[m]
es=np.clip((W[:,co].sum(1)/W.sum(1)-.35)/.4,0,1)*(V[:,0]<-.1);f=np.clip(u-.5,0,8);i0=np.minimum(f.astype(int),7);C=np.zeros_like(W);k=np.arange(len(V));C[k,np.array(co)[i0]]=1-(f-i0);C[k,np.array(co)[i0+1]]+=f-i0
W=W/W.sum(1,keepdims=True)*(1-es[:,None])+C*es[:,None]
# las patas no jalan a la otra pata ni la cabeza al cuerpo
o=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,o,1);w=w/w.sum(1,keepdims=True)
a3=lambda a:np.stack([a[:,1],a[:,2],a[:,0]],1)   # x=lado, y=arriba, z=adelante
partes=dict(p=(np.round(a3(V)*65534).astype('<i2')),n=(np.round(a3(n)*127).astype('i1')),h=o.astype('u1'),w=np.round(w*255).astype('u1'),e=np.round(np.stack([claro,concha,nariz,borde],1)*255).astype('u1'),i=F.astype('<u2'))
assert len(V)<65536
cab={'ojo':{'r':OJO['r'],'a':OJO['a'],'c':[float(OJO['c'][0][k]) for k in(1,2,0)],'n':[float(OJO['n'][k]) for k in(1,2,0)]},'huesos':[[h[0],h[1],[h[2][1],h[2][2],h[2][0]]] for h in H]};dat=b''
for k,a in partes.items():
    while len(dat)%4: dat+=b'\0'
    cab[k]=[len(dat),int(a.size)];dat+=a.tobytes()
j=json.dumps(cab).encode();j+=b' '*((4-len(j)%4)%4);open(sys.argv[1],'wb').write(np.uint32(len(j)).tobytes()+j+dat);print('vertices',len(V),'caras',len(F),len(dat)//1024,'KB')
