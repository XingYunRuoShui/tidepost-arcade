"""Rotate a camera around one already solved frame. Never save over the original.
blender -b --factory-startup --disable-autoexec Indigo.blend --python-exit-code 1 -P orbit.py -- orbit
"""
from pathlib import Path
from math import sin,cos,pi
import sys,bpy,json
from mathutils import Vector
args=sys.argv[sys.argv.index('--')+1:]if '--'in sys.argv else []
target=Path(args[0]if args else 'orbit')
target.mkdir(parents=True,exist_ok=True)
s=bpy.context.scene
if 'gpu' in args:
    p=bpy.context.preferences.addons['cycles'].preferences
    p.compute_device_type='OPTIX';p.refresh_devices()
    if any(x.type=='OPTIX'for x in p.devices):
        for x in p.devices:x.use=x.type=='OPTIX'
        s.cycles.device='GPU'
for t in range(1,149):s.frame_set(t)
dg=bpy.context.evaluated_depsgraph_get()
support=next(c for c in s.collection.children if c.name.startswith('02'))
tree={'frame':s.frame_current,'version':bpy.app.version_string,'original_cameras':sorted(o.name for o in s.objects if o.type=='CAMERA'),'parts':[]}
def point(v):return [round(float(t),5)for t in v]
for o in sorted(support.objects,key=lambda v:v.name):
    ev=o.evaluated_get(dg)
    item={'name':o.name,'type':o.type,'location_m':point(ev.matrix_world.translation),'modifiers':[v.type for v in o.modifiers]}
    if o.type in ['MESH','CURVE']:item['dimensions_m']=point(ev.dimensions)
    if o.rigid_body:item['body']=o.rigid_body.type
    if o.rigid_body_constraint:
        joint=o.rigid_body_constraint;item.update(joint=joint.type,connects=[joint.object1.name,joint.object2.name])
    tree['parts'].append(item)
tree['scene_objects']=len(s.objects)
tree['surfaces']=len(bpy.data.materials)
tree['included_collections']=[c.name for c in s.collection.children if c.name[:2] in ('01','02','03','06')]
tree['views']=[]
# Keep the cloth, its complete support collection, force and existing lights.
for ob in s.objects:
    if not any(c.name[:2] in ('01','02','03','06')for c in ob.users_collection):ob.hide_render=True
bpy.ops.mesh.primitive_plane_add(size=95,location=(0,0,-.002))
ground=bpy.context.object
chalk=bpy.data.materials.new('Display ground');chalk.diffuse_color=(.43,.53,.56,1)
chalk.use_nodes=True;chalk.node_tree.nodes.get('Principled BSDF').inputs['Base Color'].default_value=chalk.diffuse_color
ground.data.materials.append(chalk)
cam=bpy.data.objects.new('Study camera',bpy.data.cameras.new('Orbit'))
s.collection.objects.link(cam);s.camera=cam
cam.data.type='ORTHO';cam.data.ortho_scale=8.94
s.render.engine='CYCLES';s.cycles.samples=13;s.cycles.max_bounces=5;s.cycles.use_denoising=True
s.cycles.denoiser='OPTIX'if s.cycles.device=='GPU'else'OPENIMAGEDENOISE'
s.render.use_persistent_data=True;s.render.resolution_percentage=100
s.render.resolution_x=1136;s.render.resolution_y=780
s.render.image_settings.file_format='JPEG';s.render.image_settings.quality=96
pivot=Vector((.07,.266,1.835))
for j in range(144):
    phi=j*2*pi/144
    cam.location=pivot+Vector((10.8*sin(phi),-10.8*cos(phi),4.275))
    cam.rotation_euler=(pivot-cam.location).to_track_quat('-Z','Y').to_euler()
    tree['views'].append({'film_index':j,'scene_frame':s.frame_current,'angle_deg':round(j*2.5,1),'eye':point(cam.location),'target':point(pivot),'ortho_scale':round(cam.data.ortho_scale,4)})
    s.render.filepath=str((target/('view-%03d.jpg'%j)).resolve())
    bpy.ops.render.render(write_still=True)
(target/'angles.json').write_text(json.dumps(tree,ensure_ascii=False,indent=2),encoding='utf8')
print('Scene',tree['frame'],'support objects',len(tree['parts']),'views',len(tree['views']))
