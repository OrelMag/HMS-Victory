"""blender -b --python blender/build.py -- <library> : models one library, bakes, exports, saves the .blend."""
import sys, os, time, importlib
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here); sys.dont_write_bytecode = True
from lib import core
import bpy
name = sys.argv[sys.argv.index('--') + 1]; t = time.time()
core.reset(); importlib.import_module(f'libs.{name}'); A = core.ASSETS[:]
seen = set()
for a in A: assert a.name not in seen, f'two assets called {a.name}'; seen.add(a.name); a.object()
sh = os.environ.get('SHARD')
if sh:  # a helper process: only fills the bake cache for every n-th model
    i, n = map(int, sh.split('/')); core.bake(A[i::n]); sys.exit(0)
t1 = time.time(); core.bake(A); t2 = time.time()
core.export(A, os.path.join(here, '..', 'assets', name + '.vmesh')); core.layout(A)
for ob in bpy.data.objects: ob.select_set(False)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(here, name + '.blend'), compress=True)
print(f'BUILT {name}: model {t1 - t:.1f}s, bake {t2 - t1:.1f}s, total {time.time() - t:.1f}s')
