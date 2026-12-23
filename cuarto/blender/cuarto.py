import bpy,math,random,sys,os
import numpy as np
from mathutils import Vector,Matrix,Euler,noise as mn
import json
CAPA=0;SLOTS=[]
R=random.Random(11);T='/home/claude/taller/tex/';MOD='/home/claude/taller/mod/'
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene;col=S.collection
# ---------- materiales ----------
def lin(h): return [ (int(h[i:i+2],16)/255)**2.2 for i in(1,3,5)]+[1]
MATS={}
def mat(n,c='#888888',rough=.6,metal=0,trans=0,emis=0,ior=1.45,coat=0,bump=0,esc=60,sheen=0,sub=0):
    if n in MATS: return MATS[n]
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;b=nt.nodes['Principled BSDF'];I=b.inputs
    I['Base Color'].default_value=lin(c);I['Roughness'].default_value=rough;I['Metallic'].default_value=metal;I['Transmission Weight'].default_value=trans;I['IOR'].default_value=ior;I['Coat Weight'].default_value=coat;I['Sheen Weight'].default_value=sheen
    if sub: I['Subsurface Weight'].default_value=sub;I['Subsurface Radius'].default_value=(.02,.012,.008)
    if emis: I['Emission Color'].default_value=lin(c);I['Emission Strength'].default_value=emis
    # Nada real es perfectamente parejo: variación de brillo y relieve.
    if not emis and not trans:
        tc=nt.nodes.new('ShaderNodeTexCoord');no=nt.nodes.new('ShaderNodeTexNoise');no.inputs['Scale'].default_value=esc*.12;no.inputs['Detail'].default_value=6;nt.links.new(tc.outputs['Object'],no.inputs['Vector'])
        mr=nt.nodes.new('ShaderNodeMapRange');mr.inputs['To Min'].default_value=max(.02,rough-.14);mr.inputs['To Max'].default_value=min(1,rough+.16);nt.links.new(no.outputs[0],mr.inputs[0]);nt.links.new(mr.outputs[0],I['Roughness'])
        if bump:
            n2=nt.nodes.new('ShaderNodeTexNoise');n2.inputs['Scale'].default_value=esc;n2.inputs['Detail'].default_value=5;nt.links.new(tc.outputs['Object'],n2.inputs['Vector']);bp=nt.nodes.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump;bp.inputs['Distance'].default_value=.003;nt.links.new(n2.outputs[0],bp.inputs['Height']);nt.links.new(bp.outputs[0],I['Normal'])
    MATS[n]=m;return m
class G: # atajo para armar nodos
    def __init__(s,n): s.m=bpy.data.materials.new(n);s.m.use_nodes=True;s.t=s.m.node_tree;s.b=s.t.nodes['Principled BSDF']
    def n(s,k,**v):
        x=s.t.nodes.new('ShaderNode'+k)
        for a,b in v.items():
            if a.startswith('_'): x.inputs[a[1:].replace('_',' ')].default_value=b
            else: setattr(x,a,b)
        return x
    def l(s,a,b): s.t.links.new(a,b)
    def ramp(s,f,ps):
        r=s.n('ValToRGB');e=r.color_ramp.elements
        while len(e)<len(ps): e.new(.5)
        for q,(p,c) in zip(e,ps): q.position=p;q.color=lin(c) if isinstance(c,str) else (c,c,c,1)
        s.l(f,r.inputs[0]);return r.outputs[0]
    def mix(s,f,a,b,t='MIX'):
        x=s.n('MixRGB',blend_type=t);(s.l(f,x.inputs[0]) if hasattr(f,'links') else setattr(x.inputs[0],'default_value',f))
        for i,v in((1,a),(2,b)): s.l(v,x.inputs[i]) if hasattr(v,'links') else setattr(x.inputs[i],'default_value',lin(v) if isinstance(v,str) else v)
        return x.outputs[0]
def madera(n,osc,med,cla,rough=.42,junta=0):
    g=G(n);uv=g.n('UVMap').outputs[0];oi=g.n('ObjectInfo')
    mp=g.n('Mapping');mp.inputs['Scale'].default_value=(1.3,15,1);g.l(uv,mp.inputs[0]);a=g.n('TexNoise',_Scale=1,_Detail=9,_Roughness=.62,_Distortion=.9);g.l(mp.outputs[0],a.inputs['Vector'])
    m2=g.n('Mapping');m2.inputs['Scale'].default_value=(7,260,1);g.l(uv,m2.inputs[0]);f=g.n('TexNoise',_Scale=1,_Detail=4);g.l(m2.outputs[0],f.inputs['Vector'])
    c=g.ramp(a.outputs[0],[(.3,osc),(.5,med),(.72,cla)]);p=g.ramp(f.outputs[0],[(.36,.45),(.55,1)]);c=g.mix(.55,c,p,'MULTIPLY')
    v=g.n('HueSaturation');vr=g.n('MapRange',_To_Min=.72,_To_Max=1.18);g.l(oi.outputs['Random'],vr.inputs[0]);g.l(vr.outputs[0],v.inputs['Value']);g.l(c,v.inputs['Color']);g.l(v.outputs[0],g.b.inputs['Base Color'])
    g.l(g.ramp(f.outputs[0],[(.3,rough+.2),(.7,rough)]),g.b.inputs['Roughness']);bp=g.n('Bump',_Strength=.35,_Distance=.0012);g.l(f.outputs[0],bp.inputs['Height']);g.l(bp.outputs[0],g.b.inputs['Normal']);return g.m
ROBLE=madera('roble','#7d5531','#b08352','#cfa574');CEDRO=madera('cedro','#74452a','#a86f45','#cb9665',.55);NOGAL=madera('nogal','#2f1c12','#53341f','#6f4a2e');PINO=madera('pino','#a77d4c','#cda671','#e0c293',.6)
def concreto():
    g=G('concreto');tc=g.n('TexCoord').outputs['Object']
    a=g.n('TexNoise',_Scale=.9,_Detail=8,_Roughness=.65);b=g.n('TexNoise',_Scale=9,_Detail=8,_Roughness=.7);c=g.n('TexNoise',_Scale=170,_Detail=3)
    m=g.n('Mapping');m.inputs['Scale'].default_value=(5,5,.35);g.l(tc,m.inputs[0]);d=g.n('TexNoise',_Scale=1.2,_Detail=6);g.l(m.outputs[0],d.inputs['Vector'])
    for x in(a,b,c): g.l(tc,x.inputs['Vector'])
    k=g.ramp(a.outputs[0],[(.32,'#6f6d68'),(.5,'#8d8a84'),(.7,'#a8a49c')]);k=g.mix(.5,k,g.ramp(b.outputs[0],[(.3,.62),(.6,1)]),'MULTIPLY');k=g.mix(.45,k,g.ramp(d.outputs[0],[(.35,.5),(.62,1)]),'MULTIPLY')
    g.l(k,g.b.inputs['Base Color']);g.b.inputs['Roughness'].default_value=.78
    vo=g.n('TexVoronoi',_Scale=46);g.l(tc,vo.inputs['Vector']);po=g.ramp(vo.outputs[0],[(.05,0.),(.13,1.)])
    h=g.mix(.35,b.outputs[0],c.outputs[0]);h=g.mix(.25,h,po,'MULTIPLY');bp=g.n('Bump',_Strength=.5,_Distance=.006);g.l(h,bp.inputs['Height']);g.l(bp.outputs[0],g.b.inputs['Normal']);return g.m
CONC=concreto()
def ladrillo():
    g=G('piso');tc=g.n('TexCoord').outputs['Object'];b=g.n('TexBrick',offset=.5,_Scale=1,_Mortar_Size=.0035,_Mortar_Smooth=.3,_Brick_Width=.3,_Row_Height=.15,_Bias=0)
    dis=g.n('TexNoise',_Scale=14,_Detail=2);g.l(tc,dis.inputs['Vector']);vv=g.mix(.006,tc,dis.outputs[1]);g.l(vv,b.inputs['Vector']);b.inputs['Color1'].default_value=lin('#a58a70');b.inputs['Color2'].default_value=lin('#c4a88b');b.inputs['Mortar'].default_value=lin('#6b5a4a')
    n=g.n('TexNoise',_Scale=6,_Detail=9,_Roughness=.7);g.l(tc,n.inputs['Vector']);n2=g.n('TexNoise',_Scale=60,_Detail=5);g.l(tc,n2.inputs['Vector']);man=g.n('TexNoise',_Scale=1.1,_Detail=5);g.l(tc,man.inputs['Vector'])
    c=g.mix(.6,b.outputs[0],g.ramp(n.outputs[0],[(.3,.55),(.62,1.)]),'MULTIPLY');c=g.mix(.4,c,g.ramp(man.outputs[0],[(.36,.5),(.6,1.)]),'MULTIPLY');g.l(c,g.b.inputs['Base Color']);g.l(g.ramp(n.outputs[0],[(.3,.42),(.7,.72)]),g.b.inputs['Roughness'])
    h=g.mix(.25,g.ramp(b.outputs[1],[(0,1.),(1,0.)]),n2.outputs[0]);bp=g.n('Bump',_Strength=.7,_Distance=.004);g.l(h,bp.inputs['Height']);g.l(bp.outputs[0],g.b.inputs['Normal']);return g.m
IMG={}
def img(f,no=False):
    k=(f,no)
    if k not in IMG:
        IMG[k]=bpy.data.images.load(T+f,check_existing=False)
        if no: IMG[k].colorspace_settings.name='Non-Color'
    return IMG[k]
def impreso(f,rough=.5,dos=True):
    n='imp_'+f
    if n in MATS: return MATS[n]
    g=G(n);t=g.n('TexImage');t.image=img(f);g.l(t.outputs[0],g.b.inputs['Base Color']);g.b.inputs['Roughness'].default_value=rough;MATS[n]=g.m;return g.m
def hojam(f,sat=1.):
    n='h_'+f
    if n in MATS: return MATS[n]
    g=G(n);t=g.n('TexImage');t.image=img(f);oi=g.n('ObjectInfo');v=g.n('HueSaturation');mr=g.n('MapRange',_To_Min=.65,_To_Max=1.45);g.l(oi.outputs['Random'],mr.inputs[0]);g.l(mr.outputs[0],v.inputs['Value']);g.l(t.outputs[0],v.inputs['Color'])
    g.l(v.outputs[0],g.b.inputs['Base Color']);g.b.inputs['Roughness'].default_value=.33;g.b.inputs['Specular IOR Level'].default_value=.55
    tr=g.n('BsdfTranslucent');c2=g.mix(.6,v.outputs[0],'#b7d24a','MULTIPLY');c3=g.n('HueSaturation');c3.inputs['Value'].default_value=2.4;g.l(c2,c3.inputs['Color']);g.l(c3.outputs[0],tr.inputs[0])
    m1=g.n('MixShader');m1.inputs[0].default_value=.28;g.l(g.b.outputs[0],m1.inputs[1]);g.l(tr.outputs[0],m1.inputs[2]);tp=g.n('BsdfTransparent');m2=g.n('MixShader');cu=g.n('Math',operation='GREATER_THAN');cu.inputs[1].default_value=.5;g.l(t.outputs[1],cu.inputs[0]);g.l(cu.outputs[0],m2.inputs[0]);g.l(tp.outputs[0],m2.inputs[1]);g.l(m1.outputs[0],m2.inputs[2]);g.l(m2.outputs[0],g.t.nodes['Material Output'].inputs[0])
    bp=g.n('Bump',_Strength=.4,_Distance=.004);g.l(t.outputs[0],bp.inputs['Height']);g.l(bp.outputs[0],g.b.inputs['Normal']);MATS[n]=g.m;return g.m
# ---------- formas ----------
PAD=[Matrix()]
class en:
    def __init__(s,loc,rz=0,e=1,rx=0,ry=0): s.m=Matrix.Translation(loc)@Euler((rx,ry,rz)).to_matrix().to_4x4()@Matrix.Scale(e,4)
    def __enter__(s): PAD.append(PAD[-1]@s.m)
    def __exit__(s,*a): PAD.pop()
def obj(n,vs,fs,m,loc=(0,0,0),rot=(0,0,0),uv=None,suave=False,esc=(1,1,1)):
    me=bpy.data.meshes.new(n);me.from_pydata([tuple(v) for v in vs],[],fs);me.update()
    if uv is not None:
        u=me.uv_layers.new()
        for l in me.loops: u.data[l.index].uv=uv[l.vertex_index]
    if suave: me.shade_smooth()
    o=bpy.data.objects.new(n,me);me.materials.append(m);col.objects.link(o);o['capa']=CAPA;o.matrix_world=PAD[-1]@Matrix.Translation(loc)@Euler(rot).to_matrix().to_4x4()@Matrix.Diagonal((*esc,1));return o
def caja(w,d,h,loc,m,rot=(0,0,0),b=.003,seg=2):
    x,y,z=w/2,d/2,h/2;V=[(a*x,c*y,e*z) for e in(-1,1) for c in(-1,1) for a in(-1,1)];F=[(0,2,3,1),(4,5,7,6),(0,1,5,4),(2,6,7,3),(0,4,6,2),(1,3,7,5)]
    o=obj('caja',V,F,m,loc,rot);me=o.data;u=me.uv_layers.new();L=max(w,d,h);ox,oy=R.uniform(0,40),R.uniform(0,40);ej=[w,d,h].index(L)
    for p in me.polygons:
        na=max(range(3),key=lambda i:abs(p.normal[i]));e=[i for i in range(3) if i!=na]
        if ej in e: e=[ej]+[i for i in e if i!=ej]
        for l in p.loop_indices: c=me.vertices[me.loops[l].vertex_index].co;u.data[l].uv=(c[e[0]]+ox,c[e[1]]+oy+na*3.1)
    if b: q=o.modifiers.new('b','BEVEL');q.width=min(b,min(w,d,h)*.45);q.segments=seg;q.limit_method='ANGLE';q.harden_normals=False;me.shade_smooth();
    return o
def torno(perfil,loc,m,n=40,rot=(0,0,0),e=(1,1,1)):
    V=[];F=[];k=len(perfil)
    for i in range(n):
        a=i/n*math.tau
        for r,z in perfil: V.append((r*math.cos(a),r*math.sin(a),z))
    for i in range(n):
        for j in range(k-1): a=i*k+j;b=((i+1)%n)*k+j;F.append((a,b,b+1,a+1))
    o=obj('torno',V,F,m,loc,rot,suave=True,esc=e);w=o.modifiers.new('w','WELD');w.merge_threshold=1e-5;s=o.modifiers.new('e','EDGE_SPLIT');s.split_angle=math.radians(38);return o
def cil(r,h,loc,m,rot=(0,0,0),n=28,r2=None): r2=r if r2 is None else r2;return torno([(0,-h/2),(r,-h/2),(r2,h/2),(0,h/2)],loc,m,n,rot)
def esfera(r,loc,m,e=(1,1,1),rot=(0,0,0),n=20): return torno([(r*math.sin(i/12*math.pi),-r*math.cos(i/12*math.pi)) for i in range(13)],loc,m,n,rot,e)
def tubo(pts,r,m,res=6,punta=None):
    c=bpy.data.curves.new('tubo','CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=1;c.resolution_u=res;s=c.splines.new('BEZIER');s.bezier_points.add(len(pts)-1)
    for i,(b,p) in enumerate(zip(s.bezier_points,pts)): b.co=p;b.handle_left_type=b.handle_right_type='AUTO';b.radius=1 if punta is None else 1+(punta-1)*i/(len(pts)-1)
    o=bpy.data.objects.new('tubo',c);c.materials.append(m);col.objects.link(o);o['capa']=CAPA;o.matrix_world=PAD[-1];return o
def lamina(w,h,loc,rot,m,onda=.004,esq=.02,n=7,sem=None):
    """Papel: nunca queda del todo plano; se levanta en las esquinas."""
    sd=R.uniform(0,99) if sem is None else sem;V=[];U=[];k=[R.uniform(0,1)**2*esq for _ in range(4)]
    for j in range(n+1):
        for i in range(n+1):
            u,v=i/n,j/n;z=mn.noise((u*1.7+sd,v*1.7,sd))*onda+onda*.6
            for q,(a,b) in enumerate(((0,0),(1,0),(0,1),(1,1))): d=max(0,1-math.hypot((u-a)*w,(v-b)*h)/.11);z+=k[q]*d**2
            V.append(((u-.5)*w,(v-.5)*h,z));U.append((u,v))
    F=[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)];return obj('papel',V,F,m,loc,rot,U,True)
# ---------- cuarto ----------
NEG=mat('acero','#1b1b1c',.42,.6,bump=.1);PLA=mat('plateado','#b9babd',.3,.85,esc=300,bump=.05);NP=mat('plastico negro','#17171a',.38,bump=.15,esc=500);BLA=mat('blanco','#e9e6df',.6,bump=.1);ROJO=mat('rojo','#b01e22',.35);CINTA=mat('cinta','#d9c79a',.55);TELA=mat('tela','#d8d0bf',.95,bump=.6,esc=700)
XL,XR,YF,YA,AL=-2.75,2.75,2.45,-5.6,3.55
def plano(vs,m): return obj('plano',vs,[(0,1,2,3)],m)
plano([(XL,YA,0),(XR,YA,0),(XR,YF,0),(XL,YF,0)],ladrillo())
plano([(XL,YA,AL),(XL,YF,AL),(XR,YF,AL),(XR,YA,AL)],CONC)
plano([(XR,YA,0),(XR,YA,AL),(XR,YF,AL),(XR,YF,0)],CONC);plano([(XL,YA,0),(XL,YA,AL),(XR,YA,AL),(XR,YA,0)],CONC)
# Muro del fondo con una rendija de luz
RX0,RX1=-1.98,-1.80
plano([(XL,YF,0),(RX0,YF,0),(RX0,YF,AL),(XL,YF,AL)],CONC);plano([(RX1,YF,0),(XR,YF,0),(XR,YF,AL),(RX1,YF,AL)],CONC)
for x in(RX0,RX1): plano([(x,YF,0),(x,YF,AL),(x,YF+.22,AL),(x,YF+.22,0)],CONC)
cielo_=mat('cielo','#cfdcec',emis=5.5);plano([(RX0-.02,YF+.22,0),(RX1+.02,YF+.22,0),(RX1+.02,YF+.22,AL),(RX0-.02,YF+.22,AL)],cielo_)
caja(.012,.02,AL,(RX0+.006,YF+.1,AL/2),NEG)
HU=mat('hueco','#3a3936',.9);
for x in(-1.35,-.45,.45,1.35,2.25):
    for z in(.45,1.35,2.25,3.1): cil(.013,.004,(x,YF-.001,z),HU,(math.pi/2,0,0),16)
JU=mat('junta','#55534e',.9)
for x in(-.9,.0,.9,1.8): caja(.005,.003,AL,(x,YF,AL/2),JU,b=0)
for z in(.9,1.8,2.7): caja(XR-RX1,.003,.005,((XR+RX1)/2,YF,z),JU,b=0)
# Ventanal izquierdo: entra el sol bajo
Y0,Y1,Z0,Z1=-2.6,1.55,.55,3.1
for a,b,c,d in((YA,Y0,0,AL),(Y1,YF,0,AL),(Y0,Y1,0,Z0),(Y0,Y1,Z1,AL)): plano([(XL,a,c),(XL,b,c),(XL,b,d),(XL,a,d)],CONC)
for i in range(6): caja(.05,.035,Z1-Z0,(XL-.03,Y0+(Y1-Y0)*i/5,(Z0+Z1)/2),NEG)
for z in(Z0,1.75,Z1): caja(.05,Y1-Y0,.035,(XL-.03,(Y0+Y1)/2,z),NEG)
caja(.26,Y1-Y0+.1,.04,(XL+.08,(Y0+Y1)/2,Z0-.02),CEDRO)
# Vigas de madera oscura
for y in(-2.6,-1.1,.4,1.9): caja(XR-XL,.12,.2,(0,y,AL-.1),NOGAL)
# ---------- muro de afiches ----------
AF=[]
def afiche(f,x,z,w,r=0,fr=False,y=None):
    AF.append(dict(f=f,x=x,z=z,w=w,r=r,marco=bool(fr),y=round((y or YF-.004)-YF,4)));return
    i=img(f);h=w*i.size[1]/i.size[0];y=YF-.004-R.uniform(0,.004) if y is None else y
    if fr:
        caja(w+.05,.024,h+.05,(x,YF-.013,z),fr,(0,r,0));lamina(w,h,(x,YF-.027,z),(math.pi/2,0,0),impreso(f,.35),0,0);return
    lamina(w,h,(x,y,z),(math.pi/2,r,0),impreso(f),.006,.035)
    c,s=math.cos(-r),math.sin(-r)
    for a,b in((-1,1),(1,1),(-1,-1),(1,-1)):
        if b<0 and R.random()<.4: continue
        px,pz=a*(w/2-.012),b*(h/2-.008);caja(.055,.0008,.02,(x+px*c-pz*s,y-.0085-.0,z+px*s+pz*c),CINTA,(0,r+R.uniform(-.9,.9),0),b=0)
A=afiche
A('p_noche-helada.jpg',-1.24,2.60,.84,.012);A('q_pasillo.jpg',-1.40,1.74,.64,-.02);A('p_platos.jpg',-.80,1.80,.50,.025,y=YF-.013);A('p_jackson.jpg',-.40,2.62,.56,-.015,NEG)
A('q_senal.jpg',.27,2.52,.66,.02);A('p_redon.jpg',.83,2.66,.54,-.012,y=YF-.013);A('p_goya.jpg',.80,2.10,.54,.02);A('q_bosque.jpg',1.36,2.78,.56,.012);A('p_atkins.jpg',-.30,1.93,.40,-.02,y=YF-.012)
A('p_alfa.jpg',-1.42,1.14,.44,.03);A('p_moulin.jpg',-.76,1.28,.56,-.01,y=YF-.012);A('q_contactos.jpg',.86,1.52,.42,-.03,y=YF-.013);A('q_ventana.jpg',.52,1.74,.38,.03,y=YF-.012);A('p_nieve.jpg',-.44,3.17,.5,.01);A('p_niebla.jpg',1.80,2.72,.3,0)
A('q_esteras.jpg',.30,3.10,.34,-.04,y=YF-.016);A('q_circulo.jpg',.02,1.98,.27,.05,y=YF-.017);A('p_flauta.jpg',.86,3.17,.5,.015);A('q_sol.jpg',-.88,3.06,.3,-.03,y=YF-.016);A('p_fuego.jpg',-1.46,3.17,.5,-.01);A('pag3.jpg',.60,1.24,.2,.06,y=YF-.017);A('pag1.jpg',-.55,.78,.21,-.05);A('pag0.jpg',-1.06,2.16,.19,.07,y=YF-.018);A('pag4.jpg',.05,1.62,.18,-.08)
# Más afiches en el muro derecho
# ---------- darumas ----------
bpy.ops.import_scene.gltf(filepath='/home/claude/romerrorrr/illumi/cuarto/modelo/daruma.glb')
DM=[o for o in bpy.context.selected_objects if o.type=='MESH'][0];base=DM.data
mw=DM.matrix_world.copy();base.transform(mw);zs=[v.co.z for v in base.vertices];ys=[v.co.y for v in base.vertices];H0=max(zs)-min(zs);cy=(max(ys)+min(ys))/2
base.transform(Matrix.Scale(1/H0,4)@Matrix.Translation((0,-cy,-min(zs))));base.shade_smooth();bpy.data.objects.remove(DM)
print('daruma',len(base.vertices),'medio',max(v.co.x for v in base.vertices))
def pintura(c,n):
    if c!='rojo':
        k=f'n_{c}_{n}'
        if k in MATS: return MATS[k]
        g=G(k);t=g.n('TexImage');t.image=img(k+'.jpg');o=g.n('TexImage');o.image=img(f'n_{c}_oro.png',True);g.l(t.outputs[0],g.b.inputs['Base Color']);me=g.n('Math',operation='MULTIPLY');me.inputs[1].default_value=.75;g.l(o.outputs[0],me.inputs[0]);g.l(me.outputs[0],g.b.inputs['Metallic'])
        tc=g.n('TexCoord').outputs['Object'];n1=g.n('TexNoise',_Scale=5,_Detail=5);g.l(tc,n1.inputs['Vector']);g.l(g.ramp(n1.outputs[0],[(.3,.3),(.7,.42)]),g.b.inputs['Roughness']);n2=g.n('TexNoise',_Scale=16,_Detail=4);g.l(tc,n2.inputs['Vector'])
        bp=g.n('Bump',_Strength=.16,_Distance=.012);g.l(n2.outputs[0],bp.inputs['Height']);g.l(bp.outputs[0],g.b.inputs['Normal']);b2=g.n('Bump',_Strength=.5,_Distance=.004);g.l(o.outputs[0],b2.inputs['Height']);g.l(bp.outputs[0],b2.inputs['Normal']);g.l(b2.outputs[0],g.b.inputs['Normal']);g.b.inputs['Coat Weight'].default_value=.45;g.b.inputs['Coat Roughness'].default_value=.12;MATS[k]=g.m;return g.m
    k=f'd_{c}_{n}'
    if k in MATS: return MATS[k]
    g=G(k);t=g.n('TexImage');t.image=img(k+'.jpg');o=g.n('TexImage');o.image=img('d_oro.png',True);g.l(t.outputs[0],g.b.inputs['Base Color']);me=g.n('Math',operation='MULTIPLY');me.inputs[1].default_value=.55;g.l(o.outputs[0],me.inputs[0]);g.l(me.outputs[0],g.b.inputs['Metallic'])
    tc=g.n('TexCoord').outputs['Object'];n1=g.n('TexNoise',_Scale=7,_Detail=7);g.l(tc,n1.inputs['Vector']);g.l(g.ramp(n1.outputs[0],[(.3,.3),(.7,.55)]),g.b.inputs['Roughness']);n2=g.n('TexNoise',_Scale=34,_Detail=6);g.l(tc,n2.inputs['Vector'])
    bw=g.n('RGBToBW');g.l(t.outputs[0],bw.inputs[0]);h=g.mix(.3,n2.outputs[0],bw.outputs[0]);bp=g.n('Bump',_Strength=.35,_Distance=.01);g.l(h,bp.inputs['Height']);g.l(bp.outputs[0],g.b.inputs['Normal']);g.b.inputs['Coat Weight'].default_value=.12;g.b.inputs['Coat Roughness'].default_value=.3;MATS[k]=g.m;return g.m
MD={}
KJ=iter('acbgdfheacgbfdhecabgfdheacbg')
def daruma(c,n,h,loc,rz=0,cae=0,lado=0):
    if h<1: c={('rojo',.47):'e',('azul',.47):'b',('crema',.5):'f'}.get((c,h)) or next(KJ)
    if h<1:
        q=PAD[-1]@Matrix.Translation(loc)@Euler((cae,lado,rz)).to_matrix().to_4x4();SLOTS.append(dict(h=h,p=[round(v,3) for v in q.to_translation()],r=round(q.to_euler().z,3)));return
    k=(c,n)
    if k not in MD: MD[k]=base.copy();MD[k].materials.clear();MD[k].materials.append(pintura(c,n))
    o=bpy.data.objects.new(f'daruma_{c}',MD[k]);col.objects.link(o);o['capa']=3;o.matrix_world=PAD[-1]@Matrix.Translation(loc)@Euler((cae,lado,rz),'XYZ').to_matrix().to_4x4()@Matrix.Scale(h,4);return o
# ---------- mesas ----------
HM=.745
def mesa(x,y,rz,cosas):
    with en((x,y,0),rz):
        for i in range(4): caja(.225,2.05,.042,(-.345+i*.23,0,HM-.021),ROBLE,b=.004)
        for s in(-1,1):
            for a in(-1,1): caja(.045,.045,.74,(a*.33,s*.82,.35),NEG,(0,-a*.13,0))
            caja(.72,.045,.045,(0,s*.82,.685),NEG);caja(.86,.045,.035,(0,s*.82,.02),NEG)
        caja(.04,1.62,.04,(0,0,.66),NEG);cosas()
def hojas(n,x,y,z,ab=.16,ms=None,w=.21,h=.297):
    for i in range(n): lamina(w,h,(x+R.uniform(-ab,ab),y+R.uniform(-ab,ab),z+.002+i*.0022),(0,0,R.uniform(-1.2,1.2)),R.choice(ms) if ms else BLA,.004,.012,8)
LIB=[mat(f'libro{i}',c,.55,bump=.25,esc=400) for i,c in enumerate(['#e6e0d3','#20242b','#8c2a24','#c7b48b','#38495a','#d6d4cf','#6c5a43','#b5552b','#101113','#7b8a7a'])];PAG=mat('paginas','#e2d8c1',.9,bump=.5,esc=900)
def libro(w,d,h,loc,rz=0,m=None):
    with en(loc,rz): caja(w,d,.003,(0,0,.0015),m:=m or R.choice(LIB),b=.0008);caja(w,d,.003,(0,0,h-.0015),m,b=.0008);caja(.004,d,h,(-w/2+.002,0,h/2),m,b=.001);caja(w-.008,d-.008,h-.006,(-.001,0,h/2),PAG,b=0)
def pila(x,y,z,n,w=.2,d=.27):
    for i in range(n): h=R.uniform(.012,.034);libro(w*R.uniform(.82,1.05),d*R.uniform(.82,1.05),h,(x+R.uniform(-.012,.012),y+R.uniform(-.012,.012),z),R.uniform(-.25,.25)+(math.pi/2 if R.random()<.3 else 0));z+=h+.0005
    return z
VI=mat('vidrio','#ffffff',.02,trans=1,ior=1.45);_g=G('vaso');_t=_g.n('BsdfTransparent');_t.inputs[0].default_value=(.96,.97,.98,1);_s=_g.n('BsdfGlossy');_s.inputs['Roughness'].default_value=.04;_f=_g.n('Fresnel');_f.inputs[0].default_value=1.4;_x=_g.n('MixShader');_g.l(_f.outputs[0],_x.inputs[0]);_g.l(_t.outputs[0],_x.inputs[1]);_g.l(_s.outputs[0],_x.inputs[2]);_g.l(_x.outputs[0],_g.t.nodes['Material Output'].inputs[0]);PET=_g.m;AGUA=mat('agua','#eef6fa',.0,trans=1,ior=1.33)
def lapices(x,y,z,m,n=9):
    with en((x,y,z)):
        torno([(0,0),(.036,0),(.039,.1),(.036,.1),(.033,.004),(0,.004)],(0,0,0),m)
        for i in range(n):
            a=i*2.4;r=.02;c=R.choice(['#c9a227','#b01e22','#1c1c1e','#e4dfd4','#27506b','#7a5a35']);l=R.uniform(.13,.2);tubo([(math.cos(a)*r*.5,math.sin(a)*r*.5,.006),(math.cos(a)*(r+.018),math.sin(a)*(r+.018),l)],R.choice([.0032,.0036,.0045]),mat('lap'+c,c,.4),1)
            if i%3==0: esfera(.007,(math.cos(a)*(r+.02),math.sin(a)*(r+.02),l+.011),mat('cerda','#4a3524',.9),(.7,.7,2.1),n=10)
CER=mat('ceramica','#d5cdbf',.35,bump=.3,esc=120,coat=.3);CERN=mat('ceramica negra','#26282b',.4,bump=.4,esc=120)
def taza(x,y,z,m,rz=0):
    with en((x,y,z),rz): torno([(0,0),(.032,0),(.038,.01),(.04,.085),(.036,.085),(.034,.012),(0,.01)],(0,0,0),m);cil(.0345,.002,(0,0,.066),mat('cafe','#22130a',.08));tubo([(.038,0,.07),(.066,0,.062),(.064,0,.03),(.037,0,.02)],.005,m)
def flexo(x,y,z,rz,enc=70):
    with en((x,y,z),rz):
        cil(.085,.022,(0,0,.011),NEG);p0=Vector((0,0,.03));p1=Vector((-.13,0,.4));p2=Vector((.24,0,.6))
        for s in(-.012,.012): tubo([p0+Vector((0,s,0)),p1+Vector((0,s,0))],.0045,NEG,1);tubo([p1+Vector((0,s,0)),p2+Vector((0,s,0))],.0045,NEG,1)
        for p in(p0,p1,p2): cil(.014,.045,p,NEG,(math.pi/2,0,0),16)
        with en(p2,0,1,0,-.55): torno([(.018,0),(.028,-.03),(.034,-.06),(.082,-.15),(.08,-.15),(.03,-.058),(0,-.05)],(0,0,0),NEG);esfera(.026,(0,0,-.1),mat('foco','#ffc27a',emis=22))
        if enc:
            l=bpy.data.lights.new('f','SPOT');l.energy=enc;l.color=(1,.66,.36);l.spot_size=2.2;l.spot_blend=.6;l.shadow_soft_size=.03;o=bpy.data.objects.new('f',l);col.objects.link(o);o.matrix_world=PAD[-1]@Matrix.Translation(p2+Vector((.07,0,-.135)))@Euler((0,-.55,0)).to_matrix().to_4x4()
# Bubble tea
def te(x,y,z,rz=0):
    with en((x,y,z),rz,1.05):
        torno([(0,.0),(.029,0),(.0315,.004),(.0455,.135),(.0475,.137),(.0475,.141),(.0445,.139),(.0305,.0055),(0,.004)],(0,0,0),PET,56)
        g=MATS.get('teleche')
        if not g:
            q=G('teleche');tc=q.n('TexCoord').outputs['Object'];sp=q.n('SeparateXYZ');q.l(tc,sp.inputs[0]);no=q.n('TexNoise',_Scale=38,_Detail=5,_Distortion=1.6);q.l(tc,no.inputs['Vector']);ad=q.n('Math',operation='MULTIPLY_ADD');ad.inputs[1].default_value=.05;q.l(no.outputs[0],ad.inputs[0]);q.l(sp.outputs[2],ad.inputs[2]);mr=q.n('MapRange',_From_Min=.02,_From_Max=.14);q.l(ad.outputs[0],mr.inputs[0]);q.l(q.ramp(mr.outputs[0],[(0,'#5f3216'),(.3,'#a0663a'),(.65,'#cf9f70'),(1,'#ead0ae')]),q.b.inputs['Base Color']);q.b.inputs['Roughness'].default_value=.12;q.b.inputs['Subsurface Weight'].default_value=.35;q.b.inputs['Subsurface Radius'].default_value=(.01,.006,.003);g=MATS['teleche']=q.m
        torno([(0,.0045),(.0288,.006),(.0418,.119),(0,.119)],(0,0,0),g,48)
        per=mat('perla','#120805',.12,coat=.6)
        for i in range(62): a=i*2.39996;k=i//15;r=(.0285+k*.0012) if i%4 else .017;esfera(.0054,(math.cos(a)*r,math.sin(a)*r,.0125+k*.0093+R.uniform(0,.003)),per,n=12)
        torno([(0,.142),(.047,.142),(.0485,.1395),(.0485,.1425),(.045,.145),(.02,.1465),(0,.1465)],(0,0,0),mat('tapa','#f4f4f2',.2),48)
        tubo([(-.006,.0,.02),(.004,0,.12),(.018,0,.225)],.0058,mat('pitillo','#1a1a1c',.3),2)
        for i in range(26): a=R.uniform(0,6.28);zz=R.uniform(.02,.12);r=.0318+zz*.104;esfera(R.uniform(.0007,.0016),(math.cos(a)*r,math.sin(a)*r,zz),AGUA,n=8)
# Handycam
def camara(x,y,z,rz):
    with en((x,y,z),rz,1.05):
        g=mat('cam gris','#8e9196',.33,.75,bump=.08,esc=900);caja(.058,.125,.066,(0,0,.041),g,b=.012,seg=5);caja(.05,.11,.02,(0,.004,.073),NP,b=.008,seg=4);caja(.06,.09,.02,(0,.005,.013),NP,b=.006,seg=3);caja(.018,.03,.01,(.004,-.03,.087),g,b=.004,seg=3);caja(.004,.07,.03,(.0295,.01,.045),NP,b=.001)
        with en((0,-.062,.045),0,1,math.pi/2): torno([(0,0),(.027,0),(.0285,.004),(.0285,.03),(.031,.032),(.031,.05),(.028,.052),(.026,.05),(.024,.036),(.012,.03),(0,.029)],(0,0,0),NP,48);torno([(.0285,.013),(.0291,.013),(.0291,.02),(.0285,.02)],(0,0,0),PLA,48);torno([(0,.043),(.012,.0415),(.0235,.036),(0,.034)],(0,0,0),mat('lente','#1b1230',.02,coat=1),48)
        caja(.032,.05,.026,(0,.077,.066),NP,b=.007,seg=4);torno([(0,0),(.014,0),(.0155,.014),(.011,.016),(0,.012)],(0,.1,.068),NP,24,(-math.pi/2,0,0));caja(.036,.026,.045,(0,.072,.035),NP,b=.004)
        with en((-.03,-.03,.045),.0): caja(.082,.007,.055,(-.044,0,0),g,b=.003);caja(.074,.001,.047,(-.044,-.0039,0),NP,b=.0004);lamina(.066,.041,(-.044,-.0046,0),(math.pi/2,0,0),mat('lcd','#7a8b96',.2,emis=.0),0,0,2)
        tubo([(.03,-.045,.062),(.05,-.02,.056),(.054,.02,.048),(.031,.055,.04)],.0065,mat('correa','#141416',.9,bump=.6,esc=700),8);cil(.004,.003,(.012,.063,.08),ROJO)
# Atrapamoscas
def venus(x,y,z,e=1):
    ver=mat('venus','#6f9a35',.38,sub=.25);roj=mat('venus roja','#a81c30',.3,sub=.35);cil_=mat('pestana','#a7bd58',.4)
    with en((x,y,z),0,e):
        torno([(0,0),(.052,0),(.066,.085),(.071,.086),(.071,.1),(.064,.1),(.061,.086),(0,.083)],(0,0,0),mat('barro','#a4603f',.8,bump=.5,esc=160),48)
        for i in range(60): a=R.uniform(0,6.28);r=.058*math.sqrt(R.random());esfera(R.uniform(.003,.007),(math.cos(a)*r,math.sin(a)*r,.086+R.uniform(0,.004)),mat(f'musgo{i%3}',['#4c5a24','#6c7a33','#39351f'][i%3],.95),n=7)
        for i in range(11):
            a=i*2.4;L=R.uniform(.055,.1);al=R.uniform(.035,.11);dx,dy=math.cos(a),math.sin(a);q=Vector((dx*L,dy*L,.09+al));tubo([(dx*.008,dy*.008,.084),(dx*L*.45,dy*L*.45,.09+al*.75),q],.0034,ver,8,.6)
            with en(q,a-math.pi/2,R.uniform(.75,1.15),R.uniform(.1,.6)):
                ab=R.uniform(.35,.62)
                for s in(-1,1):
                    V=[];F=[];n,k=10,4
                    for j in range(k+1):
                        for u in range(n+1):
                            t=-1+2*u/n;r=j/k;w=.021*r*math.sqrt(max(0,1-t*t*.86));V.append((s*(math.sin(ab)*w+.0035*math.sin(r*3.14)),.021+t*.02,math.cos(ab)*w))
                    for j in range(k):
                        for u in range(n): b=j*(n+1)+u;F.append((b,b+1,b+n+2,b+n+1))
                    o=obj('valva',V,F,ver,suave=True);o.data.materials.append(roj)
                    # Por dentro es roja: dos capas.
                    so=o.modifiers.new('s','SOLIDIFY');so.thickness=.0016*s;so.offset=-1;so.material_offset=1
                    for u in range(1,n): 
                        p=Vector(V[k*(n+1)+u]);t=-1+2*u/n;tubo([p,p+Vector((s*.003,t*.002,.006)),p+Vector((-s*.0005,t*.004,.0125))],.0005,cil_,2,.3)
def alto(f,*a):
    # Lo alto va en su propia capa: si no, queda impreso en lo que tapa visto desde la entrada.
    global CAPA
    c=CAPA;CAPA=2;f(*a);CAPA=c
def rev():
    z=HM;hojas(6,-.08,-.35,z,.14,[impreso(f'pag{i}.jpg') for i in range(5)]+[BLA]);lamina(.45,.3,(.12,-.02,z+.001),(0,0,.12),mat('tapete','#2f5d4a',.75,bump=.3),.0005,0,4);hojas(3,.12,-.02,z+.003,.05,[impreso('pag2.jpg'),BLA]);pila(-.3,.12,z,6);pila(-.31,-.72,z,3);alto(lapices,.27,.33,z,CERN);alto(lapices,-.12,.38,z,mat('lata','#b9b6ae',.3,.9),6)
    alto(te,.24,-.42,z,.4);alto(camara,-.22,-.42,z+.012,.55);alto(taza,.31,.12,z,CER,1.2);alto(flexo,-.34,.62,z,-.55)
    caja(.3,.028,.0012,(.2,-.2,z+.012),PLA,(0,0,.5),b=0)
    # tijeras
    with en((.02,-.68,z+.004),.7):
        for s in(-1,1): caja(.012,.1,.002,(s*.004,.05,0),PLA,(0,0,s*.09),b=.0005);tubo([(s*.006,0,0),(s*.022,-.025,0),(s*.016,-.055,0),(s*.002,-.045,0),(s*.004,-.01,0)],.0035,NP,6)
    torno([(.034,0),(.046,0),(.046,.018),(.034,.018),(.034,0)],(.02,-.9,z),CINTA)
    daruma('rojo',1,.47,(.0,.82,z),.28);daruma('ocre',2,.13,(.28,.55,z),.2);daruma('negro',2,.125,(-.02,.1,z+.004),-.3);daruma('crema',2,.13,(-.3,.12,pz:=z+.165),.5);daruma('rosa',2,.12,(.33,-.12,z),-.5)
def exp_():
    z=HM;W=mat('carton pluma','#ece9e2',.7,bump=.08,esc=300)
    with en((-.05,-.02,z),.1):
        caja(.5,.36,.008,(0,0,.004),W,b=.0005);caja(.5,.006,.15,(0,.177,.083),W,b=.0005);caja(.006,.36,.15,(.247,0,.083),W,b=.0005);caja(.006,.2,.15,(-.05,.08,.083),W,b=.0005);caja(.18,.006,.15,(-.16,-.09,.083),W,b=.0005)
        for f,x,w in(('p_redon.jpg',.02,.045),('p_jackson.jpg',.1,.05),('q_senal.jpg',.18,.05),('q_bosque.jpg',-.14,.06)): lamina(w,w*1.35,(x,.1735,.09),(math.pi/2,0,0),impreso(f),0,0,2)
        caja(.045,.045,.05,(.1,.02,.033),mat('cubo','#1d1d1f',.5));caja(.08,.03,.018,(-.15,.05,.017),PINO);caja(.006,.004,.035,(.05,-.06,.026),BLA);esfera(.004,(.05,-.06,.048),BLA,n=8);caja(.006,.004,.035,(-.12,-.13,.026),NP);esfera(.004,(-.12,-.13,.048),NP,n=8)
    alto(venus,-.29,-.5,z,1.25);hojas(5,.12,-.45,z,.13);pila(.29,.42,z,7);alto(lapices,-.33,.36,z,CER,8);alto(taza,.27,-.72,z,CERN,2.4);caja(.24,.17,.012,(-.0,-.72,z+.006),NP,(0,0,.3),b=.003);lamina(.21,.14,(0,-.72,z+.0125),(0,0,.3),mat('tableta','#24262a',.08),0,0,2)
    for i in range(3): alto(torno,[(0,0),(.022,0),(.022,.05),(.014,.058),(.014,.07),(0,.07)],(.33,-.1+i*.065,z),mat(f'tinta{i}',['#1d3f73','#b01e22','#e0dcd0'][i],.3,coat=.4))
    daruma('azul',1,.47,(.02,.80,z),-.3);daruma('verde',2,.13,(-.27,.56,z),-.2);daruma('rojo',2,.125,(.2,.2,z),-.5);daruma('morado',2,.13,(.16,-.26,z+.004),.3)
# Capas: 0 el cuarto, 1 lo de atrás, 2 lo alto, 3 el Daruma viejo, 4 lo bajo, 5 las tablas y lo que está acostado en ellas.
CAPA=4
mesa(-1.13,-.28,.03,rev);mesa(1.16,-.34,-.045,exp_)
CAPA=1
# ---------- el Daruma de siempre, sobre su tarima ----------
for i in range(9): caja(1.62,.118,.022,(.08,1.12+i*.128,.17),PINO,b=.004)
for x in(-.62,0,.72): caja(.1,1.1,.14,(x,1.63,.085),PINO)
daruma('rojo',0,1.42,(.0,1.62,.182),0)
daruma('naranja',2,.29,(-.61,1.3,.182),.35);daruma('verde',2,.27,(.73,1.3,.182),-.4)
daruma('crema',0,.5,(.2,-.02,0),-.12)
for c,x,y,r in(('ocre',-.42,1.18,.3),('rosa',.4,1.12,-.2),('azul',.55,.35,-.6),('rojo',-.33,.12,.5)): daruma(c,2,.125,(x,y,.182 if y>1.05 else 0),r)
daruma('negro',2,.125,(-.22,-.75,.052),.7,1.35,.2)
daruma('rosa',2,.13,(XL+.1,1.05,Z0),.9)
# ---------- estantería de acero y madera, a la derecha ----------
EX,EY=1.47,YF-.2
for x in(-.5,.5):
    for y in(-.15,.15): caja(.025,.025,2.25,(EX+x,EY+y,1.125),NEG)
VC=[mat(f'vin{i}',c,.5,bump=.1) for i,c in enumerate(['#1d1c1e','#d8d2c4','#7d2a22','#2b4156','#c39a4a','#e7e3d8','#40413f','#9d5a3a','#5a6f6a','#2a2321','#b9b3a5','#3d2b3f'])]
for z in(.12,.52,.92,1.36,1.8,2.2): caja(1.04,.34,.03,(EX,EY,z),CEDRO)
for z,a,b in((.135,-.46,.46),(.535,-.46,.2)):
    x=a
    while x<b: g=R.uniform(.0035,.0085);caja(g*.9,.312,.312,(EX+x,EY-R.uniform(-.01,.016),z+.157),R.choice(VC),(0,R.uniform(-.012,.012),0),b=.0005,seg=1);x+=g
for i,f in enumerate(('q_sol.jpg','p_moulin.jpg','q_senal.jpg')): # discos apoyados en el piso y la estantería
    pass
def estante(z,a,b):
    x=a
    while x<b:
        w=R.uniform(.012,.042);h=R.uniform(.19,.3);d=R.uniform(.15,.22);caja(w*.96,d,h,(EX+x+w/2,EY+.02-R.uniform(0,.03),z+.015+h/2),R.choice(LIB),(0,R.uniform(-.02,.02) if R.random()<.8 else .12,0),b=.002);x+=w+(.004 if R.random()<.85 else .03)
estante(.92,-.47,.05);estante(1.36,.02,.46);pila(EX+.36,EY,.935,5);pila(EX-.36,EY,1.375,4,.18,.24)
for c,x,z,r in(('rojo',.3,.535,-.2),('naranja',.14,.935,.1),('azul',-.12,1.375,.2),('verde',-.4,1.815,.3),('rosa',-.23,1.815,0),('negro',-.05,1.815,-.3),('ocre',.13,1.815,.2)): daruma(c,2,.128,(EX+x,EY-.06,z),r-.25)
daruma('morado',2,.27,(EX+.34,EY,1.815),-.4);daruma('crema',2,.28,(EX-.3,EY,2.215),.1)
# tocadiscos
with en((EX+.18,EY-.0,2.215)): caja(.42,.32,.07,(0,0,.045),NOGAL,b=.006);cil(.148,.014,(-.03,0,.09),PLA,n=60);cil(.145,.004,(-.03,0,.099),mat('vinilo','#0c0c0d',.22),n=60);cil(.048,.001,(-.03,0,.1015),ROJO,n=40);tubo([(.17,.1,.11),(.165,-.02,.112),(.1,-.09,.106)],.004,PLA)
# ---------- televisores viejos ----------
def tele(x,y,z,rz,e,k):
    with en((x,y,z),rz,e):
        caja(.46,.4,.4,(0,.03,.2),NP if k else mat('tv gris','#6f6a62',.5,bump=.2,esc=400),b=.022,seg=5);caja(.4,.02,.325,(0,-.173,.215),mat('marco','#0c0c0d',.35),b=.02,seg=4)
        V=[];U=[];n=16
        for j in range(n+1):
            for i in range(n+1): u,v=i/n*2-1,j/n*2-1;V.append((u*.17*(1-.03*v*v),-.188-.018*(1-(u*u+v*v)/2),.225+v*.127*(1-.03*u*u)));U.append((i/n,j/n))
        g=G(f'tv{k}');t=g.n('TexImage');t.image=img(f'tv{k}.png');g.l(t.outputs[0],g.b.inputs['Emission Color']);g.b.inputs['Emission Strength'].default_value=1.5;g.b.inputs['Base Color'].default_value=(.01,.01,.012,1);g.b.inputs['Roughness'].default_value=.08
        obj('pantalla',V,[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)],g.m,uv=U,suave=True)
        for i in range(3): cil(.011,.012,(.12+i*.03,-.186,.03),PLA,(math.pi/2,0,0),20)
        for s in(-1,1): tubo([(s*.02,.05,.4),(s*.2,.09,.78)],.0022,PLA,1)
tele(-.99,2.02,.0,.16,1.0,1);tele(-1.02,2.05,.405,.3,.8,0)
# ---------- plantas ----------
TA=mat('tallo','#4b6b2f',.5,bump=.2);TIE=mat('tierra','#2a1d14',.98,bump=1,esc=80)
def hoja3(f,p,rz,cae,tam,rol=0):
    n=6;V=[];U=[]
    for j in range(n+1):
        for i in range(n+1):
            u,v=i/n,j/n;x=(u-.5);t=v;V.append((x*tam,(1-t)*tam*.98-tam*.22,-abs(x)**1.5*tam*.28*(1 if rol>=0 else .4)-((1-t)**2)*tam*.38+mn.noise((x*3+rz,t*3,cae))*tam*.05));U.append((u,1-t*1.0))
    U=[(u,v) for u,v in U];F=[(j*(n+1)+i,j*(n+1)+i+1,(j+1)*(n+1)+i+1,(j+1)*(n+1)+i) for j in range(n) for i in range(n)]
    return obj('hoja',V,F,hojam(f),p,(cae,rol,rz),U,True)
def monstera(x,y,z,n,alt,e,sesgo=0,ang=(0,6.28)):
    with en((x,y,z)):
        torno([(0,0),(.15,0),(.19,.3),(.2,.3),(.2,.33),(.18,.33),(.175,.29),(0,.29)],(0,0,0),mat('matera','#38302b',.75,bump=.4,esc=90),56,e=(e,e,e));cil(.172*e,.01,(0,0,.292*e),TIE)
        for i in range(n):
            a=ang[0]+(ang[1]-ang[0])*((i*.381966)%1);t=i/n;h=.3+alt*(.35+.65*t)*R.uniform(.85,1.1);r=(.62-.32*t)*R.uniform(.75,1.15)*e;p=Vector((math.cos(a)*r+sesgo,math.sin(a)*r,h));tubo([(math.cos(a)*.03,math.sin(a)*.03,.28*e),(math.cos(a)*r*.35,math.sin(a)*r*.35,h*.72),p],.0085*e,TA,8,.55);hoja3('monstera.png',p,a-math.pi/2,-R.uniform(.25,.95),R.uniform(.3,.5)*e,R.uniform(-.25,.25))
monstera(-2.12,.95,0,17,1.75,1.15,.05)
def potos(x,y,z,n,largo,frente=-1):
    with en((x,y,z)):
        torno([(0,0),(.07,0),(.095,.13),(.099,.13),(.099,.145),(.088,.145),(.085,.125),(0,.125)],(0,0,0),CER,48);cil(.084,.01,(0,0,.126),TIE)
        for i in range(n):
            a=i*2.4;L=largo*R.uniform(.35,1.1);dx,dy=math.cos(a)*.13,math.sin(a)*.13;P=[Vector((dx*.4,dy*.4,.13)),Vector((dx*.9,dy*.9,.17)),Vector((dx*1.15,dy*1.15,.04))];k=max(3,int(L/.13))
            for j in range(1,k): P.append(Vector((dx*1.15+R.uniform(-.035,.035),dy*1.15+R.uniform(-.025,.025),.04-L*j/k)))
            tubo(P,.0021,TA,6)
            for j,p in enumerate(P):
                for _ in range(2 if j<4 else 2): hoja3('potos.png',p+Vector((R.uniform(-.02,.02),R.uniform(-.02,.02),R.uniform(-.05,.04))),R.uniform(0,6.28) if j<3 else R.uniform(-1.5,1.5)+math.pi,-R.uniform(.4,1.5),R.uniform(.06,.115),R.uniform(-.5,.5))
potos(EX-.42,EY-.04,1.38,0,0) if False else None
potos(EX+.02,EY-.02,2.215,11,1.1)
# colgante
with en((-.98,.7,2.42)):
    for a in(0,2.1,4.2): tubo([(math.cos(a)*.092,math.sin(a)*.092,.13),(0,0,.62)],.0015,mat('cuerda','#b8a27c',.95),1)
    tubo([(0,0,.62),(0,0,1.0)],.002,mat('cuerda','#b8a27c',.95),1)
potos(-.98,.7,2.42,14,1.0)
# ---------- lámparas y cosas del piso ----------
def cono(x,y,z,enc=60):
    torno([(0,.16),(.018,.16),(.022,.12),(.17,0),(.166,0),(.02,.112),(0,.118)],(x,y,z),NEG,56);tubo([(x,y,z+.16),(x+.003,y,AL)],.003,NEG,1);esfera(.035,(x,y,z+.045),mat('foco2','#ffcf96',emis=26))
    l=bpy.data.lights.new('c','SPOT');l.energy=enc;l.color=(1,.72,.44);l.spot_size=2.0;l.spot_blend=.7;l.shadow_soft_size=.04;o=bpy.data.objects.new('c',l);col.objects.link(o);o.location=(x,y,z+.0)
cono(-1.05,-.35,2.2);cono(1.12,-.45,2.28)
# lienzos y tubos de papel apoyados, cajas, tarros de pintura
caja(.8,.03,1.05,(-2.02,2.22,.56),TELA,(-.16,0,0),b=.004);caja(.62,.03,.8,(-1.9,2.08,.42),TELA,(-.2,0,.06),b=.004)
CAR=mat('carton','#a57d52',.85,bump=.4,esc=120)
for f,x,y,r in(('q_esteras.jpg',.98,1.78,-.35),('p_jackson.jpg',.9,1.7,-.22)):
    with en((x,y,.16),r,1,-.22): caja(.315,.004,.315,(0,0,0),BLA,b=.0004);lamina(.312,.312,(0,-.003,0),(math.pi/2,0,0),impreso(f,.35),0,0,2)
CAPA=2
def tarro(x,y,c,r=.085,h=.17):
    torno([(0,0),(r,0),(r,h),(r*1.03,h),(r*1.03,h+.008),(r*.9,h+.008),(r*.88,h-.02),(0,h-.02)],(x,y,0),mat('hojalata','#c9c8c4',.28,.9,bump=.1),48);cil(r*.87,.004,(x,y,h-.018),mat('pint'+c,c,.15,coat=.5));
    for i in range(4): a=R.uniform(3.6,5.8);tubo([(x+math.cos(a)*r*1.02,y+math.sin(a)*r*1.02,h+.004),(x+math.cos(a)*r*1.025,y+math.sin(a)*r*1.025,h-R.uniform(.03,.11))],.004,mat('pint'+c,c,.15,coat=.5),2)
tarro(-.55,.62,'#e4e0d6');tarro(-.36,.55,'#a81c20',.07,.13)
CAPA=4
hojas(4,.3,-1.2,0,.35);hojas(3,-.55,-.55,0,.25,[impreso('pag0.jpg'),impreso('pag4.jpg'),BLA]);lamina(.4,.56,(-.28,-1.05,.002),(0,0,.4),impreso('q_circulo.jpg'),.012,.06);pila(-.22,-.75,0,2)
tubo([(-1.2,1.5,.01),(-.9,.9,.006),(-.5,.95,.006),(-.62,.3,.006),(-.85,-.4,.006),(-.8,-1.2,.006)],.0035,mat('cable','#e4e2dc',.5),12)
# banco de madera con cojín
CAPA=2
with en((.62,-1.05,0),.5):
    torno([(0,.43),(.165,.43),(.17,.44),(.17,.462),(.16,.468),(0,.468)],(0,0,0),ROBLE,48)
    for i in range(4): a=i*math.pi/2+.78;tubo([(math.cos(a)*.11,math.sin(a)*.11,.435),(math.cos(a)*.17,math.sin(a)*.17,0)],.012,ROBLE,1)
    tubo([(math.cos(i*math.pi/2+.78)*.152,math.sin(i*math.pi/2+.78)*.152,.14) for i in range(5)],.007,ROBLE,1);libro(.2,.27,.02,(0,.0,.468),.4,LIB[2]);
    lamina(.17,.24,(.0,.0,.4895),(0,0,.4),impreso('q_bosque.jpg'),0,0,3)
CAPA=1
for i in range(6): tubo([(2.25+R.uniform(-.06,.06),2.25+R.uniform(-.06,.06),.01),(2.3+R.uniform(-.12,.12),2.38+R.uniform(-.03,.03),R.uniform(.7,1.1))],R.uniform(.02,.032),R.choice([CAR,BLA,TELA]),1)
CAPA=0
RY0,RY1=-.95,2.02
for z in(.28,.58,.88,1.18,1.48,1.78,2.08): caja(.3,RY1-RY0,.026,(XR-.155,(RY0+RY1)/2,z),CEDRO)
for y in(RY0+.03,(RY0+RY1)/2,RY1-.03):
    for x in(XR-.02,XR-.29): caja(.022,.022,2.12,(x,y,1.06),NEG)
CAPA=1
for z,y0,y1 in((.293,1.45,1.95),(.893,-.92,-.62),(1.193,1.5,1.98),(1.793,1.38,1.95)):
    y=y0
    while y<y1:
        w=R.uniform(.012,.04);h=R.uniform(.17,.245);caja(R.uniform(.15,.21),w*.96,h,(XR-.14+R.uniform(-.02,.02),y+w/2,z+h/2),R.choice(LIB),(R.uniform(-.02,.02) if R.random()<.85 else .13,0,0),b=.002);y+=w+(.003 if R.random()<.85 else .03)
potos(XR-.16,-.72,2.095,9,.9)
caja(.24,.3,.19,(XR-.15,1.72,.69),CAR,b=.003);caja(.22,.27,.12,(XR-.15,1.75,1.553),mat('caja negra','#1c1c1e',.6),b=.004)
# Lo que está acostado en las mesas se hornea desde arriba.
bpy.context.view_layer.update();_d=bpy.context.evaluated_depsgraph_get()
for o in S.objects:
    if o.get('capa')!=4: continue
    z=[(o.matrix_world@Vector(c)).z for c in o.evaluated_get(_d).bound_box]
    if min(z)>HM-.05 and max(z)<HM+.022: o['capa']=5
# ---------- luz ----------
def area(loc,rot,sx,sy,e,c):
    l=bpy.data.lights.new('a','AREA');l.shape='RECTANGLE';l.size=sx;l.size_y=sy;l.energy=e;l.color=c;o=bpy.data.objects.new('a',l);col.objects.link(o);o.location=loc;o.rotation_euler=rot;return o
area((XL-.12,(Y0+Y1)/2,(Z0+Z1)/2),(0,-math.pi/2,0),Z1-Z0,Y1-Y0,112,(.70,.82,1))
l=bpy.data.lights.new('sol','SUN');l.energy=7.5;l.angle=.011;l.color=(1,.69,.42);o=bpy.data.objects.new('sol',l);col.objects.link(o);d=Vector((.80,.50,-.36));o.rotation_euler=d.to_track_quat('-Z','Y').to_euler()
area((.1,.9,3.25),(math.radians(52),0,0),2.6,.12,16,(1,.80,.60))
S.world=bpy.data.worlds.new('w');S.world.use_nodes=True;S.world.node_tree.nodes['Background'].inputs[0].default_value=(.32,.42,.6,1);S.world.node_tree.nodes['Background'].inputs[1].default_value=.35
# ---------- cámaras ----------
def cam(n,p,m,fov,vert=True,foco=None,f=5.6):
    c=bpy.data.cameras.new(n);c.sensor_fit='VERTICAL' if vert else 'HORIZONTAL';c.angle=math.radians(fov);o=bpy.data.objects.new(n,c);col.objects.link(o);o.location=p;o.rotation_euler=(Vector(m)-Vector(p)).to_track_quat('-Z','Y').to_euler()
    if foco: c.dof.use_dof=True;c.dof.focus_distance=(Vector(foco)-Vector(p)).length;c.dof.aperture_fstop=f
    return o
CAM={'cel':(cam('cel',(0,-4.35,1.62),(0,1.5,1.38),62,True,(0,1.0,1),11),(1080,2160)),'ancho':(cam('ancho',(.15,-4.6,1.6),(.02,1.5,1.32),62,False,(0,.8,1),11),(1920,1080)),
 'mesa':(cam('mesa',(-.55,-1.78,1.22),(-1.18,-.1,.86),50,True,(-1.15,-.65,.8),5),(1080,1350)),'perfil':(cam('perfil',(.28,-1.72,1.2),(1.08,-.2,.84),46,True,(.9,-.8,.88),5),(1080,1350))}

# ---------- grupos de luz ----------
VL=S.view_layers[0]
for g in('cielo','sol','lampara'): VL.lightgroups.add(name=g)
for o in S.objects:
    if o.type=='LIGHT': o.lightgroup='sol' if o.data.type=='SUN' else 'cielo' if (o.data.type=='AREA' and o.location.x<XL) else 'lampara'
    elif o.type in('MESH','CURVE'): o.lightgroup='cielo' if any(m and m.name=='cielo' for m in o.data.materials) else 'lampara'
S.world.lightgroup='cielo'
S.render.engine='CYCLES';C_=S.cycles;C_.device='CPU';C_.use_adaptive_sampling=True;C_.adaptive_threshold=.02;C_.max_bounces=8;C_.diffuse_bounces=4;C_.glossy_bounces=3;C_.transmission_bounces=6;C_.transparent_max_bounces=24;C_.caustics_reflective=C_.caustics_refractive=False;C_.sample_clamp_indirect=4;C_.use_denoising=False;C_.blur_glossy=.5
S.render.film_transparent=True;S.render.use_persistent_data=True;S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.5
VL.use_pass_normal=True;C_.use_denoising=False;VL.cycles.denoising_store_passes=True
S.render.image_settings.media_type='MULTI_LAYER_IMAGE' if hasattr(S.render.image_settings,'media_type') else 'IMAGE'
S.render.image_settings.file_format='OPEN_EXR_MULTILAYER';S.render.image_settings.color_depth='16'
ENTR=(0,-4.35,1.62);MIRO=(0,1.5,1.30)
def lente(n,p,m,h,w_,h_):
    c=bpy.data.cameras.new(n);c.sensor_fit='HORIZONTAL';c.angle=math.radians(h);c.clip_start=.02;o=bpy.data.objects.new(n,c);col.objects.link(o);o.location=p;o.rotation_euler=(Vector(m)-Vector(p)).to_track_quat('-Z','Y').to_euler();return o,w_,h_
