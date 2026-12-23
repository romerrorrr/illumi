exec(open('/home/claude/taller/cuarto.py').read())
import time,sys
que=sys.argv[1].split(',');SAL='/home/claude/taller/horno/';os.makedirs(SAL,exist_ok=True)
objs=[o for o in S.objects if o.type in('MESH','CURVE')]
def ver(f):
    for o in objs: o.visible_camera=bool(f(o))
def tira(n,cam,sp,pct=100):
    o,w,h=cam;S.camera=o;S.render.resolution_x=w;S.render.resolution_y=h;S.render.resolution_percentage=pct;C_.samples=sp;S.render.filepath=SAL+n
    t=time.time();bpy.ops.render.render(write_still=True);print('LISTO',n,round(time.time()-t),flush=True)
E_=lente('entrada',ENTR,MIRO,84,2560,2000)
if 'json' in que:
    json.dump(dict(slots=SLOTS,afiches=AF),open(SAL+'sitios.json','w'))
    o=E_[0];bpy.context.view_layer.update();P=o.calc_matrix_camera(bpy.context.evaluated_depsgraph_get(),x=2560,y=2000)@o.matrix_world.inverted();json.dump([list(r) for r in P],open(SAL+'entrada.json','w'))
if 'cara' in que:
    ver(lambda o:o.get('capa')==3);c=lente('cara',(0,-.95,1.05),(0,1.62,.90),32,1400,1500);bpy.context.view_layer.update();P=c[0].calc_matrix_camera(bpy.context.evaluated_depsgraph_get(),x=1400,y=1500)@c[0].matrix_world.inverted();json.dump([list(r) for r in P],open(SAL+'cara.json','w'));tira('cara',c,48)
if 'papel' in que:
    BP=mat('papel blanco','#ffffff',1.);BP.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=0
    ps=[plano([(RX1+.02,YF-.02,.2),(XR,YF-.02,.2),(XR,YF-.02,AL),(RX1+.02,YF-.02,AL)],BP),plano([(XR-.02,YF,2.3),(XR-.02,YA,2.3),(XR-.02,YA,AL),(XR-.02,YF,AL)],BP)]
    for p in ps:
        for k in('diffuse','glossy','transmission','shadow','volume_scatter'): setattr(p,'visible_'+k,False)
        p.lightgroup='lampara'
    ver(lambda o:False)
    for p in ps: p.visible_camera=True
    tira('papel',E_,96,40)
    for p in ps: bpy.data.objects.remove(p)
if 'pano' in que:
    ver(lambda o:True)
    for o in S.objects:
        if o.type=='LIGHT' and o.data.type=='AREA' and o.location.x<XL: o.visible_camera=True
    S.render.film_transparent=False
    def pano(n,p,w,sp):
        c=bpy.data.cameras.new(n);c.type='PANO';c.panorama_type='EQUIRECTANGULAR';c.clip_start=.01;o=bpy.data.objects.new(n,c);col.objects.link(o);o.location=p;o.rotation_euler=(math.pi/2,0,0);tira(n,(o,w,w//2),sp)
    pano('ambiente',(0,-.9,1.25),1024,96)
    SO=[(-1.13,.45,.95),(-1.1,-.75,.95),(1.16,.35,.95),(1.16,-.9,.95),(-.6,1.2,.35),(.65,1.2,.35),(0,-.1,.25),(0,-1.4,.25),(1.5,2.1,1.0),(1.5,2.1,2.0),(2.55,.0,.5),(2.55,.0,1.35),(2.55,1.6,1.0),(2.55,.5,2.25),(-2.6,.3,.7),(0,.3,1.5)]
    json.dump(SO,open(SAL+'sondas.json','w'))
    for i,p in enumerate(SO): pano(f'sonda{i}',p,64,192)
    S.render.film_transparent=True
def borde(x0,x1,y0,y1): S.render.use_border=True;S.render.use_crop_to_border=False;S.render.border_min_x=x0;S.render.border_max_x=x1;S.render.border_min_y=y0;S.render.border_max_y=y1
if '4' in que: ver(lambda o:o.get('capa') in(4,5));borde(.2,.8,.1,.53);tira('capa4',E_,52);S.render.use_border=False
if 'mesas' in que:
    # Las tablas, de cerca y desde arriba. 'mesasE' es lo mismo desde la entrada: de ahí sale el brillo.
    ver(lambda o:o.get('capa')==5)
    for i,(x,y,rz) in enumerate(((-1.13,-.28,.03),(1.16,-.34,-.045))):
        c=bpy.data.cameras.new(f'mesa{i}');c.type='ORTHO';c.ortho_scale=2.1;c.sensor_fit='VERTICAL';o=bpy.data.objects.new(f'mesa{i}',c);col.objects.link(o);o.location=(x,y,HM+.6);o.rotation_euler=(0,0,rz);tira(f'mesa{i}',(o,1000,2100),64)
    borde(.2,.8,.1,.53);tira('mesasE',E_,52);S.render.use_border=False
for k,sp in((3,0),(1,44),(2,44),(0,52)):
    if str(k) in que: ver(lambda o:o.get('capa')==k);tira(f'capa{k}',E_,sp)
