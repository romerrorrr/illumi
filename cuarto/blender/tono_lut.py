import bpy,numpy as np
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
S.view_settings.view_transform='AgX';S.view_settings.look='AgX - Medium High Contrast';S.view_settings.exposure=.5
a=np.zeros((32,1024,4),'f4');a[...,3]=1;f=lambda i:2**(i/31*16-10)-1/1024
for b in range(32):
    for r in range(32): a[:,b*32+r,0]=f(r);a[:,b*32+r,2]=f(b)
for g in range(32): a[g,:,1]=f(g)   # Blender guarda la fila 0 abajo
im=bpy.data.images.new('l',1024,32,float_buffer=True);im.colorspace_settings.name='Linear Rec.709';im.pixels.foreach_set(a.ravel());im.update()
S.render.image_settings.file_format='PNG';S.render.image_settings.color_mode='RGB';S.render.image_settings.color_depth='8';S.render.dither_intensity=0
im.save_render('/home/claude/illumi/cuarto/modelo/tono.png',scene=S)
