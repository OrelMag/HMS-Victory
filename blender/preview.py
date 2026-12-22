"""blender -b blender/<library>.blend --python blender/preview.py -- out.png [filter-regex] : contact sheet of a library."""
import bpy, sys, math, re
from mathutils import Vector, Matrix
a = sys.argv[sys.argv.index('--') + 1:]; out = a[0]; pat = re.compile(a[1] if len(a) > 1 else '.')
obs = [o for o in bpy.data.objects if o.type == 'MESH']; keep = [o for o in obs if pat.search(o.name)]
for o in obs:
    if o not in keep: bpy.data.objects.remove(o, do_unlink=True)
n = len(keep); cols = max(1, math.ceil(math.sqrt(n * 1.6))); rows = math.ceil(n / cols); s = bpy.context.scene
view = Matrix.Rotation(math.radians(35), 4, 'Z') @ Matrix.Rotation(math.radians(58), 4, 'X'); X, Y = view.to_3x3() @ Vector((1, 0, 0)), view.to_3x3() @ Vector((0, 1, 0))
for i, o in enumerate(keep):
    o.location = (0, 0, 0); P = [Vector(c) for c in o.bound_box]; c = sum(P, Vector()) / 8
    px, py = [p.dot(X) for p in P], [p.dot(Y) for p in P]; k = .9 / max(max(px) - min(px), max(py) - min(py), .01)
    t = X * (i % cols) - Y * (i // cols); o.scale = (k,) * 3; o.location = t - c * k
    cu = bpy.data.curves.new('t', 'FONT'); cu.body = o.name; cu.size = .085; to = bpy.data.objects.new('t', cu); s.collection.objects.link(to); to.matrix_world = Matrix.Translation(t - X * .46 - Y * .49 + view.to_3x3() @ Vector((0, 0, 3))) @ view
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); s.collection.objects.link(cam); cam.data.type = 'ORTHO'; cam.data.ortho_scale = max(cols, rows * 1.0) + .05
cam.matrix_world = Matrix.Translation(X * (cols - 1) / 2 - Y * (rows - 1) / 2 + view.to_3x3() @ Vector((0, 0, 50))) @ view; s.camera = cam
L = bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')); L.data.energy = 3; L.rotation_euler = (.6, .3, 1.2); s.collection.objects.link(L)
s.world = bpy.data.worlds.new('p'); s.world.color = (.35, .37, .4); s.world.use_nodes = True; s.world.node_tree.nodes['Background'].inputs[0].default_value = (.35, .37, .4, 1); s.world.node_tree.nodes['Background'].inputs[1].default_value = 1
s.render.engine = 'BLENDER_EEVEE'; s.render.resolution_x = 1800; s.render.resolution_y = int(1800 * rows / cols) if cols >= rows else 1800; s.view_settings.view_transform = 'Standard'
try: s.eevee.taa_render_samples = 16
except Exception: pass
s.render.filepath = out; bpy.ops.render.render(write_still=True)
