"""blender -b --python blender/build.py -- <library> : models one library, bakes, exports, saves the .blend."""
import sys, os, time, importlib
here = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, here); sys.dont_write_bytecode = True
from lib import core
from lib.close import close
from lib.skin import tie
import bpy
name = sys.argv[sys.argv.index('--') + 1]; t = time.time()
core.reset(); importlib.import_module(f'libs.{name}'); A = [a for a in core.ASSETS if core.want(a.name)]
seen = set()
for a in A: assert a.name not in seen, f'two assets called {a.name}'; seen.add(a.name); q = close(a); any(q) and print('CLOSED', a.name, *q); hasattr(a, 'frame') and tie(a, a.frame); a.object()
sh = os.environ.get('SHARD')
if sh and not os.environ.get('OUT'): core.bake(A); sys.exit(0)  # a helper process: only fills the cache for its share of the models
t1 = time.time(); core.bake(A); t2 = time.time()
out = os.environ.get('OUT')  # with ONLY: a few models into a folder of their own, for a quick look
assert bool(out) == bool(core.ONLY), 'ONLY and OUT go together'
core.export(A, os.path.join(out or os.path.join(here, '..', 'assets'), name + (str(os.getpid()) if out else '') + '.vmesh'))
if out: sys.exit(0)
core.layout(A)
for ob in bpy.data.objects: ob.select_set(False)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(here, name + '.blend'), compress=True)
print(f'BUILT {name}: model {t1 - t:.1f}s, bake {t2 - t1:.1f}s, total {time.time() - t:.1f}s')
