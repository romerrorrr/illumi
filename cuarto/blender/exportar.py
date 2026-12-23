# Saca la forma de cada capa y los darumas (tres tamaños) en binario compacto.
exec(open('/home/claude/taller/cuarto.py').read())
import struct
OUT='/home/claude/illumi/cuarto/modelo/'
dg=bpy.context.evaluated_depsgraph_get()
def junta(objs):
    P=[];I=[];n=0
    for o in objs:
        e=o.evaluated_get(dg);me=e.to_mesh();me.calc_loop_triangles();k=len(me.vertices)
        if not k: continue
        v=np.empty(k*3,'f4');me.vertices.foreach_get('co',v);v=v.reshape(-1,3);M=np.array(o.matrix_world,'f4');v=v@M[:3,:3].T+M[:3,3]
        t=np.empty(len(me.loop_triangles)*3,'i4');me.loop_triangles.foreach_get('vertices',t);P.append(v);I.append(t+n);n+=k;e.to_mesh_clear()
    return np.concatenate(P),np.concatenate(I)
def suelda(P,I,q=None):
    u,ix=np.unique(np.round(P,4),axis=0,return_inverse=True);I=ix.reshape(-1)[I].reshape(-1,3);I=I[(I[:,0]!=I[:,1])&(I[:,1]!=I[:,2])&(I[:,0]!=I[:,2])];return u,I.reshape(-1)
hdr={};buf=b''
def mete(_n,**arrs):
    global buf
    d={}
    for k,a in arrs.items():
        while len(buf)%4: buf+=b'\0'
        d[k]=[len(buf),int(a.size),{'uint16':'u2','uint32':'u4','int8':'i1','float32':'f4'}[a.dtype.name]];buf+=a.tobytes()
    hdr[_n]=d
def cuant(P):
    a=P.min(0);b=P.max(0);return np.round((P-a)/(b-a)*65535).astype('u2'),[float(x) for x in a],[float(x) for x in b-a]
tr=lambda P:np.stack([P[:,0],P[:,2],-P[:,1]],1)
for k in range(6):
    P,I=suelda(*junta([o for o in S.objects if o.type in('MESH','CURVE') and o.get('capa',0)==k]));q,a,s=cuant(tr(P));I=I.astype('u4' if len(P)>65535 else 'u2');mete(f'capa{k}',p=q,i=I);hdr[f'capa{k}'].update(a=a,s=s);print('capa',k,len(P),len(I)//3)
# Daruma suelto, con su dibujo
for n,r in(('g',1),('m',.32),('p',.085)):
    me=base.copy();o=bpy.data.objects.new('x'+n,me);col.objects.link(o)
    if r<1: d=o.modifiers.new('d','DECIMATE');d.ratio=r;d.delimit={'UV'}
    bpy.context.view_layer.update();dg=bpy.context.evaluated_depsgraph_get();e=o.evaluated_get(dg);m=e.to_mesh();m.calc_loop_triangles();uv=m.uv_layers[0].data;V={};P=[];N=[];U=[];I=[]
    for t in m.loop_triangles:
        for l in t.loops:
            vi=m.loops[l].vertex_index;w=tuple(round(c,4) for c in uv[l].uv);key=(vi,w)
            if key not in V: V[key]=len(P);P.append(tuple(m.vertices[vi].co));N.append(tuple(m.vertices[vi].normal));U.append(w)
            I.append(V[key])
    P=tr(np.array(P,'f4'));N=tr(np.array(N,'f4'));U=np.array(U,'f4');mete('d'+n,p=P.astype('f4').reshape(-1),n=N.astype('f4').reshape(-1),u=U.reshape(-1),i=np.array(I,'u2'));print('daruma',n,len(P),len(I)//3,P.min(0),P.max(0))
j=json.dumps(hdr).encode();j+=b' '*((4-len(j)%4)%4);open(OUT+'formas.bin','wb').write(struct.pack('<I',len(j))+j+buf);print('bytes',len(buf))
