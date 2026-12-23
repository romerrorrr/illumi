# El barrio que se ve por el ventanal: tres capas (poste y cables, techos de enfrente, ciudad), cada una con cielo, sol y luces.
import bpy,math,random,sys,os,numpy as np
from mathutils import Vector
R=random.Random(11);bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
OJO=Vector((0,-4.35,1.62));AZ=33.5;SUELO=-7.5
def lin(h): return tuple((int(h[i:i+2],16)/255)**2.2 for i in(1,3,5))+(1,)
MATS={}
def mat(n,c,r=.8,metal=0,emis=0,sucio=.25):
    if n in MATS: return MATS[n]
    m=bpy.data.materials.new(n);m.use_nodes=True;T=m.node_tree;b=T.nodes['Principled BSDF'];b.inputs['Base Color'].default_value=lin(c);b.inputs['Roughness'].default_value=r;b.inputs['Metallic'].default_value=metal
    if sucio and not emis:
        g=T.nodes.new('ShaderNodeNewGeometry');mp=T.nodes.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1.6,1.6,.35);nz=T.nodes.new('ShaderNodeTexNoise');nz.inputs['Detail'].default_value=8;nz.inputs['Scale'].default_value=.9
        rp=T.nodes.new('ShaderNodeValToRGB');k=[x*(1-sucio) for x in lin(c)[:3]]+[1];rp.color_ramp.elements[0].position=.38;rp.color_ramp.elements[0].color=k;rp.color_ramp.elements[1].position=.62;rp.color_ramp.elements[1].color=lin(c)
        T.links.new(g.outputs['Position'],mp.inputs[0]);T.links.new(mp.outputs[0],nz.inputs['Vector']);T.links.new(nz.outputs[0],rp.inputs[0]);T.links.new(rp.outputs[0],b.inputs['Base Color'])
        if n[0]=='m' and n[1:].isdigit():
            # azulejo: juntas finas sobre las dos direcciones de la pared
            sx=T.nodes.new('ShaderNodeSeparateXYZ');T.links.new(g.outputs['Position'],sx.inputs[0]);su=T.nodes.new('ShaderNodeMath');T.links.new(sx.outputs[0],su.inputs[0]);T.links.new(sx.outputs[1],su.inputs[1]);cb=T.nodes.new('ShaderNodeCombineXYZ');T.links.new(su.outputs[0],cb.inputs[0]);T.links.new(sx.outputs[2],cb.inputs[1])
            br=T.nodes.new('ShaderNodeTexBrick');T.links.new(cb.outputs[0],br.inputs['Vector']);br.inputs['Scale'].default_value=1;br.inputs['Brick Width'].default_value=.24;br.inputs['Row Height'].default_value=  .075 if int(n[1:])%3 else 1.5;br.inputs['Mortar Size'].default_value=.006;br.inputs['Color1'].default_value=(1,1,1,1);br.inputs['Color2'].default_value=(.87,.87,.87,1);br.inputs['Mortar'].default_value=(.66,.66,.66,1)
            mx=T.nodes.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=1;T.links.new(rp.outputs[0],mx.inputs[6]);T.links.new(br.outputs[0],mx.inputs[7]);T.links.new(mx.outputs[2],b.inputs['Base Color'])
    if emis: b.inputs['Emission Color'].default_value=lin(c);b.inputs['Emission Strength'].default_value=emis;m['emis']=emis
    MATS[n]=m;return m
G={}  # (capa, material) -> vertices y caras
def mete(capa,m,V,F):
    v,f=G.setdefault((capa,m),([],[]));k=len(v);v+=V;f+=[tuple(k+i for i in q) for q in F]
CF=[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
def caja(capa,m,x0,x1,y0,y1,z0,z1,o=None):
    V=[(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
    if o: cx,cy,a=o;c,s=math.cos(a),math.sin(a);V=[(cx+x*c-y*s,cy+x*s+y*c,z) for x,y,z in V]
    mete(capa,m,V,CF)
def tubo(capa,m,P,r,n=8):
    P=[Vector(p) for p in P];V=[];F=[]
    for i,p in enumerate(P):
        d=(P[min(i+1,len(P)-1)]-P[max(i-1,0)]).normalized();u=d.cross(Vector((0,0,1)));u=(u if u.length>.01 else Vector((1,0,0))).normalized();w=d.cross(u);rr=r[i] if isinstance(r,(list,tuple)) else r
        V+=[tuple(p+(u*math.cos(a)+w*math.sin(a))*rr) for a in(k*2*math.pi/n for k in range(n))]
    for i in range(len(P)-1):
        for k in range(n): F.append((i*n+k,i*n+(k+1)%n,(i+1)*n+(k+1)%n,(i+1)*n+k))
    F+=[tuple(range(n))[::-1],tuple((len(P)-1)*n+k for k in range(n))];mete(capa,m,V,F)
MUROS=[mat(f'm{i}',c) for i,c in enumerate(['#cfc4b0','#b39d80','#a08469','#7d8488','#a6a9a6','#d8d0c0','#94593f','#74493a','#bd9a6c','#5d676e','#c4a988'])]
TECHO=[mat('t0','#84878a'),mat('t1','#6d7a70'),mat('t2','#97928a'),mat('t3','#5c6166')]
VID=mat('vidrio','#2a3640',.12,sucio=0);MARCO=mat('marco','#4a4c4e',.5,.4,sucio=0);BLA=mat('blanco','#dcdcd6',.6);MET=mat('metal','#a4a7a8',.35,.8);OSC=mat('oscuro','#26282b',.6);CEM=mat('cemento','#93908a',.9)
def ventana(n,c,e,cort):
    m=mat(n,cort,.55,sucio=0);T=m.node_tree;b=T.nodes['Principled BSDF'];g=T.nodes.new('ShaderNodeNewGeometry');nz=T.nodes.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=.75;nz.inputs['Detail'].default_value=5
    rp=T.nodes.new('ShaderNodeValToRGB');rp.color_ramp.elements[0].position=.36;rp.color_ramp.elements[0].color=[x*.10 for x in lin(c)[:3]]+[1];rp.color_ramp.elements[1].position=.66;rp.color_ramp.elements[1].color=lin(c)
    T.links.new(g.outputs['Position'],nz.inputs['Vector']);T.links.new(nz.outputs[0],rp.inputs[0]);T.links.new(rp.outputs[0],b.inputs['Emission Color']);m['emis']=e;return m
VL=[ventana('v0','#ffb060',1.7,'#5a5650'),ventana('v1','#ffcf90',1.5,'#8f887c'),ventana('v2','#ffe6bd',1.35,'#3d464d'),ventana('v3','#cfe2ff',1.,'#465058'),ventana('v4','#ff9148',1.,'#6b5f52')]
_=[mat('v0','#ffbe74',1,emis=3.2),mat('v1','#ffd9a4',1,emis=2.6),mat('v2','#fff0d8',1,emis=2.3),mat('v3','#d8e8ff',1,emis=1.7),mat('v4','#ff9f58',1,emis=1.5)]
ROJO=mat('rojo','#c8322a',.6);VERDE=mat('verde','#3f6b3a',.8);TELA=[mat('l0','#e9e6df',.9),mat('l1','#6f8fb0',.9),mat('l2','#c9584a',.9),mat('l3','#e3c15a',.9)]
def edificio(capa,cx,cy,w,d,h,a,det=0,prob=.42):
    if capa==2 and cx+max(w,d)*.72>-19.5: return
    dd=math.hypot(cx-OJO.x,cy-OJO.y);aa=math.degrees(math.atan2(-cx,cy-OJO.y))
    if capa==2 and dd<1240 and abs(aa-30.3)<2.4+math.degrees(w*.6/dd): h=min(h,sube(R.uniform(.6,1.9),dd))
    """w a lo largo de la calle local x, d el fondo; la cara -y local mira hacia nosotros."""
    m=R.choice(MUROS);o=(cx,cy,a);caja(capa,m,-w/2,w/2,-d/2,d/2,SUELO,h,o)
    piso=3.0;n=int((h-SUELO)/piso);torre=h-SUELO>45;cinta=torre and R.random()<.5;vivo=R.uniform(.55,1.35)*prob;tono=R.choice([VL[:2],VL[1:3],VL[2:4],VL])
    for lado in range(4):
        L=w if lado%2==0 else d;F=(d if lado%2==0 else w)/2;ang=a+lado*math.pi/2
        paso_=R.choice([1.9,2.3,2.6]) if not cinta else 1.5;k=max(1,int((L-.8)/paso_));balcon=det and lado in(0,3) and R.random()<(.8 if lado==0 else .3)
        if det:
            loc=lambda x,y,z:(cx+math.cos(ang)*x-math.sin(ang)*y,cy+math.sin(ang)*x+math.cos(ang)*y,z)
            for x in(-L/2+.12,L/2-.3,-L/2+L*R.uniform(.3,.7)): tubo(capa,BLA if R.random()<.6 else MET,[loc(x,-F-.07,h+.2),loc(x,-F-.07,SUELO)],.045,7)
            for i in range(n):
                z=h-piso*(i+1)+.1;caja(capa,CEM,-L/2-.03,L/2+.03,-F-.05,-F,z-.32,z-.2,(cx,cy,ang))
                for _ in range(2):
                    x=R.uniform(-L*.42,L*.36)
                    if R.random()<.55 and not balcon: caja(capa,BLA,x,x+.78,-F-.42,-F-.08,z-.1,z+.46,(cx,cy,ang));caja(capa,OSC,x+.1,x+.52,-F-.43,-F-.42,z-.03,z+.4,(cx,cy,ang));tubo(capa,BLA,[loc(x+.72,-F-.1,z+.4),loc(x+.72,-F-.09,z+1.7)],.03,6)
                    elif R.random()<.5: caja(capa,MET,x,x+.26,-F-.13,-F,z+1.9,z+2.12,(cx,cy,ang))
        for i in range(n):
            z=h-piso*(i+1)+.1
            if z<-26: break
            if balcon:
                caja(capa,BLA if R.random()<.5 else m,-L/2+.2,L/2-.2,-F-1.05,-F,z-.28,z-.13,(cx,cy,ang));caja(capa,m if i%2 else BLA,-L/2+.2,L/2-.2,-F-1.05,-F-.97,z-.13,z+.75,(cx,cy,ang))
                for q in range(max(1,int(L/4))):
                    x=-L/2+.7+q*4
                    if R.random()<.7: caja(capa,BLA,x,x+.8,-F-.5,-F-.15,z+.2-.33,z+.45,(cx,cy,ang))
                    if R.random()<.45:
                        tubo(capa,MET,[Vector((cx+math.cos(ang)*u-math.sin(ang)*(-F-.75),cy+math.sin(ang)*u+math.cos(ang)*(-F-.75),z+1.75)) for u in(x,x+2.6)],.018,6)
                        for t in range(R.randint(2,5)): u=x+.2+t*.45;caja(capa,R.choice(TELA),u,u+R.uniform(.25,.42),-F-.77,-F-.74,z+1.75-R.uniform(.5,.85),z+1.74,(cx,cy,ang))
            for j in range(k):
                x=(j-(k-1)/2)*paso_;ww=paso_*(.96 if cinta else .62);z1=z+(1.95 if balcon else 1.75 if not cinta else 1.6);z0=z+(0 if balcon else .65)
                luz=R.random()<vivo*(.6 if i>n*.8 else 1);v=R.choice(tono) if luz else VID
                if det: caja(capa,MARCO,x-ww/2-.05,x+ww/2+.05,-F-.05,-F,z0-.05,z1+.05,(cx,cy,ang));caja(capa,v,x-ww/2,x-.02,-F-.06,-F-.05,z0,z1,(cx,cy,ang));caja(capa,v if R.random()<.8 else VID,x+.02,x+ww/2,-F-.06,-F-.05,z0,z1,(cx,cy,ang))
                else: c,s=math.cos(ang),math.sin(ang);y=-F-.05;mete(capa,v,[(cx+X*c-y*s,cy+X*s+y*c,Z) for X,Z in((x-ww/2,z0),(x+ww/2,z0),(x+ww/2,z1),(x-ww/2,z1))],[(0,1,2,3)])
    # azotea
    t=R.choice(TECHO);caja(capa,t,-w/2+.15,w/2-.15,-d/2+.15,d/2-.15,h,h+.05,o)
    for q in((-w/2,w/2,-d/2,-d/2+.18),(-w/2,w/2,d/2-.18,d/2),(-w/2,-w/2+.18,-d/2,d/2),(w/2-.18,w/2,-d/2,d/2)): caja(capa,m,*q,h,h+(.55 if h-SUELO<60 else 1.6),o)
    if det or h-SUELO>14:
        x,y=R.uniform(-w*.2,w*.2),R.uniform(-d*.1,d*.3);caja(capa,m,x-1.3,x+1.3,y-1.2,y+1.2,h,h+2.3,o)
        for _ in range(R.randint(2,5)): x,y=R.uniform(-w*.4,w*.4),R.uniform(-d*.4,d*.4);caja(capa,BLA,x-.45,x+.45,y-.2,y+.2,h+.1,h+.9,o)
    if h-SUELO>90: caja(capa,m,-w*.3,w*.3,-d*.3,d*.3,h,h+6,o)
def enAz(az,dist): a=math.radians(az);return OJO.x-math.sin(a)*dist,OJO.y+math.cos(a)*dist
def sube(el,dist): return OJO.z+math.tan(math.radians(el))*dist
# ---------- capa 0: el poste y sus cables ----------
px,py=enAz(35.7,13);tubo(0,CEM,[(px,py,SUELO),(px,py,5.4)],[.15,.11],24)
for z,l in((5.,.8),(4.2,.8)):
    caja(0,MET,-l,l,-.045,.045,z,z+.09,(px,py,.12))
    for s in(-1,-.45,.45,1): tubo(0,BLA,[(px+s*l*.92,py+.1*s,z+.09),(px+s*l*.92,py+.1*s,z+.16),(px+s*l*.92,py+.1*s,z+.27)],[.035,.045,.02],12)
for s in(-1,1): tubo(0,mat('transf','#8f9494',.45,.2),[(px+s*.42,py-.05,z) for z in(1.55,1.58,2.4,2.45)],[.2,.25,.25,.17],20);caja(0,MET,-.05+s*.42,.05+s*.42,-.32,.05,1.9,1.98,(px,py,0))
caja(0,MET,-.24,.24,-.3,-.13,.35,1.05,(px,py,.1));tubo(0,OSC,[(px+.19,py-.06,-3),(px+.16,py-.06,4)],.025,8)
for z in(-.4,.0,.4,.8,1.3): tubo(0,MET,[(px-.33,py,z),(px+.33,py,z+.0)],.012,6)
def cable(a,b,cae,r=.013): tubo(0,OSC,[Vector(a).lerp(Vector(b),t/24)-Vector((0,0,cae*4*(t/24)*(1-t/24))) for t in range(25)],r,6)
for z,l in((5.2,.8),(4.4,.8)):
    for s in(-1,.45,1): X=px+s*l*.92;cable((X,py,z),(X-.6,py+30,z-.3),.7);cable((X,py,z),(X-.1,py-28,z+.2),.7)
for z,r in((1.25,.03),(.95,.02)): cable((px+.1,py,z),(px-.5,py+30,z-.2),.9,r);cable((px+.1,py,z),(px,py-28,z),.9,r)
cable((px,py,2.9),(-10.5,py+5,1.),.35,.012);cable((px,py,1.2),(-10.2,py+4,.2),.3,.012)
# farola del poste
tubo(0,MET,[(px,py,-.55),(px-.5,py-.1,-.35),(px-.9,py-.15,-.38)],.025,8);caja(0,VL[2],-1.15,-.8,-.22,-.08,-.46,-.42,(px,py,0))
for k in range(7):
    l=bpy.data.lights.new('f','POINT');l.energy=0;l.color=(1,.72,.42);l.shadow_soft_size=.2;o=bpy.data.objects.new('farol',l);S.collection.objects.link(o);o.location=(-6.4,2+k*6,-2.6)
# ---------- capa 1: los techos de enfrente ----------
y=1.
for w,h in((5.4,-.7),(6.4,-1.9),(5.2,.35),(7.,-1.3),(6.5,-.2),(8,-2),(7,.4)):
    # la cara larga (local -y) mira a la calle: giro de +90 grados
    d=R.uniform(6.5,8.5);cx=-9.4-d/2;edificio(1,cx,y+w/2,w-.35,d,h,math.pi/2,1,1.25)
    tx,ty=cx+R.uniform(-1,1.4),y+w*R.uniform(.3,.7)
    if R.random()<.8:
        for sx in(-.55,.55):
            for sy in(-.55,.55): tubo(1,MET,[(tx+sx,ty+sy,h),(tx+sx,ty+sy,h+.8)],.04,6)
        tubo(1,mat('tanque','#cfd3cf',.5),[(tx,ty,z) for z in(h+.8,h+.81,h+2.1,h+2.3)],[.7,.75,.75,.3],24)
    for _ in range(4): q=(-9.4-R.uniform(.4,2),y+R.uniform(.6,w-1));tubo(1,mat('maceta','#8a4b32'),[(*q,h+.05),(*q,h+.32)],[.11,.15],12);[tubo(1,VERDE,[(*q,h+.3),(q[0]+R.uniform(-.25,.25),q[1]+R.uniform(-.25,.25),h+R.uniform(.55,1.))],[.05,.006],5) for _ in range(16)]
    tubo(1,MET,[(cx-1,y+1,h),(cx-1,y+1,h+3)],.02,6);[tubo(1,MET,[(cx-1,y+1-.5+k*.03,h+2.95-k*.18),(cx-1,y+1+.5-k*.03,h+2.95-k*.18)],.009,5) for k in range(5)]
    y+=w
# letreros de la calle
LETRA=bpy.data.fonts.load('/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf')
def letrero(txt,x,y,z,alto,color,claro,capa=1,az=None):
    n=len(txt);t=alto/n;caja(capa,color,-t*.62,t*.62,-.1,.1,z-alto,z,(x,y,math.radians(AZ)))
    for i,c in enumerate(txt):
        cu=bpy.data.curves.new('l','FONT');cu.body=c;cu.font=LETRA;cu.size=t*.95;cu.align_x='CENTER';cu.align_y='CENTER';cu.offset=.012*t;o=bpy.data.objects.new('l',cu);S.collection.objects.link(o);a=math.radians(AZ)
        o.location=(x+math.sin(a)*.115,y-math.cos(a)*.115,z-t*(i+.5));o.rotation_euler=(math.pi/2,0,a);cu.materials.append(claro);o['capa']=capa
SR=mat('signo_r','#d8261c',.5,emis=1.6);SB=mat('signo_b','#fff4e2',.5,emis=3.);SA=mat('signo_a','#1d4f8f',.5,emis=1.1);SV=mat('signo_v','#f3f0e6',.5,emis=1.5);TR=mat('tinta_r','#c0261c',.6)
x,y=enAz(38.9,18.5);letrero('喫茶',x,y,2.7,1.9,SR,SB);x,y=enAz(27.4,21);letrero('銭湯',x,y,2.6,2.2,SA,SB)
# ---------- capa 2: la ciudad ----------
def fila(d0,d1,n,e0,e1,w0,w1,prob=.45,a0=12,a1=56):
    for i in range(n):
        az=a0+(a1-a0)*(i+R.random())/n;d=R.uniform(d0,d1);x,y=enAz(az,d);h=max(SUELO+6,sube(R.uniform(e0,e1),d));w=R.uniform(w0,w1);edificio(2,x,y,w,R.uniform(w0,w1),h,math.radians(R.choice([AZ,AZ+18,AZ-24,AZ+38]))+R.uniform(-.1,.1),d<60,prob)
fila(32,46,13,-2.,2.6,7,11,.6);fila(50,85,26,-.5,5.5,9,14,.6)
for az,d,e,w in((40.6,44,12.5,10),(26.2,64,8.5,12),(37.2,150,9.5,19),(34.9,240,8.,24)): x,y=enAz(az,d);edificio(2,x,y,w,w*.8,sube(e,d),math.radians(AZ+14),d<60,.55)
fila(100,220,54,.2,5.2,12,22,.6);fila(260,600,80,.8,5.,20,36,.55);fila(700,1500,80,.8,4.2,30,52,.5)
for az,d,e in((39.3,1500,6.8),(41.5,1300,7.6),(33.2,2000,4.6),(35.7,1900,5.3),(27.4,1700,5.6),(26.2,1900,4.4),(24,1500,6)): x,y=enAz(az,d);edificio(2,x,y,52,46,sube(e,d),math.radians(R.uniform(10,60)),0,.4)
# Torre de Tokio
TX,TY=enAz(30.3,1250);TB=-7;NR=mat('torre_r','#d8452a',.6,sucio=0);TB_=mat('torre_b','#e8e2d8',.6,sucio=0)
TN=mat('torre_n','#ff8a35',1,emis=.0);perfil=lambda t:(47*(1-t)**2.6+3.2*(1-t)+1.1)
def viga(p,q,r,z): tubo(2,NR if int(z/33)%2==0 or z<150 else TB_,[p,q],r,5)
N=26
for i in range(N):
    z0,z1=315*i/N*.86,315*(i+1)/N*.86;r0,r1=perfil(z0/333),perfil(z1/333);e=lambda r,z:[(TX+r*math.cos(k*math.pi/2+.9),TY+r*math.sin(k*math.pi/2+.9),TB+z) for k in range(4)]
    A,B=e(r0,z0),e(r1,z1);g=1.5-.7*i/N
    for k in range(4):
        viga(A[k],B[k],g*1.2,z0);viga(B[k],B[(k+1)%4],g*.6,z0);viga(A[k],B[(k+1)%4],g*.5,z0);viga(A[(k+1)%4],B[k],g*.5,z0)
o=(TX,TY,.9-math.pi/4);caja(2,TB_,-14,14,-14,14,TB+145,TB+157,o);caja(2,VL[1],-14.3,14.3,-14.3,14.3,TB+149,TB+152,o);caja(2,TB_,-6,6,-6,6,TB+246,TB+254,o);caja(2,VL[1],-6.2,6.2,-6.2,6.2,TB+249,TB+251,o)
tubo(2,NR,[(TX,TY,TB+268),(TX,TY,TB+333)],[1.7,.5],8)
caja(2,mat('piso','#6b6a66'),-4000,4000,-300,5000,SUELO-1,SUELO)
for (capa,m),(V,F) in G.items():
    me=bpy.data.meshes.new('x');me.from_pydata(V,[],F);me.materials.append(m);o=bpy.data.objects.new('x',me);S.collection.objects.link(o);o['capa']=capa
OB=[o for o in S.objects if o.type!='LIGHT']
print('caras',sum(len(f) for _,f in G.values()))
# ---------- cámara y luz ----------
c=bpy.data.cameras.new('c');c.sensor_fit='HORIZONTAL';c.angle=math.radians(40);c.clip_end=9000;cam=bpy.data.objects.new('c',c);S.collection.objects.link(cam);cam.location=OJO;cam.rotation_euler=(math.radians(90+5),0,math.radians(AZ));S.camera=cam
E=sys.argv[1:];pct=int(E[0]);sp=int(E[1]);sal=E[2];que=E[3:]
S.render.engine='CYCLES';C=S.cycles;C.device='CPU';C.samples=sp;C.use_denoising=True;C.denoiser='OPENIMAGEDENOISE';C.max_bounces=5;C.use_adaptive_sampling=True;C.adaptive_threshold=.03;C.sample_clamp_indirect=4
S.render.resolution_x=1536;S.render.resolution_y=1792;S.render.resolution_percentage=pct;S.render.film_transparent=True;S.render.use_persistent_data=True
S.render.image_settings.media_type='MULTI_LAYER_IMAGE';S.render.image_settings.file_format='OPEN_EXR_MULTILAYER';S.view_settings.view_transform='Raw'
bpy.context.view_layer.use_pass_z=True
W=bpy.data.worlds.new('w');S.world=W;W.use_nodes=True;bg=W.node_tree.nodes.get('Background') or W.node_tree.nodes.new('ShaderNodeBackground')
out=W.node_tree.nodes.get('World Output') or W.node_tree.nodes.new('ShaderNodeOutputWorld');W.node_tree.links.new(bg.outputs[0],out.inputs[0])
sol=bpy.data.lights.new('s','SUN');sol.angle=.012;so=bpy.data.objects.new('s',sol);S.collection.objects.link(so);so.rotation_euler=Vector((.80,.50,-.36)).to_track_quat('-Z','Y').to_euler()
def luz(q):
    bg.inputs[0].default_value=(.78,.89,1.08,1);bg.inputs[1].default_value=1. if q=='cielo' else 0;sol.energy=5.6 if q=='sol' else 0;sol.color=(1,.72,.45)
    for o in S.objects:
        if o.name.startswith('farol'): o.data.energy=260 if q=='luces' else 0
    for m in bpy.data.materials:
        if 'emis' in m: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=m['emis'] if q=='luces' else 0
    # de noche la torre se alumbra desde abajo
    for m in(NR,TB_): b=m.node_tree.nodes['Principled BSDF'];b.inputs['Emission Color'].default_value=(1,.27,.035,1);b.inputs['Emission Strength'].default_value=1.15 if q=='luces' else 0
import time
for q in que:
    luz(q[:-1]);k=int(q[-1])
    for o in OB: o.visible_camera=o['capa']==k
    S.render.filepath=f'{sal}/{q}.exr';t=time.time();bpy.ops.render.render(write_still=True);print('LISTO',q,round(time.time()-t),flush=True)
