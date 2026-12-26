"""Modelling core: an Asset collects parts (chamfered boxes, turned work, lofts, cut-outs, sculpted
blobs), becomes a Blender object, gets its ambient occlusion baked by Cycles, and is exported.
Everything is authored in the page's axes (y up); Blender objects are turned to z up."""
import bpy, bmesh, math, random, struct, json, os, re, zlib, hashlib
import numpy as np
from mathutils import Matrix, Vector, noise
from .mats import MATS, srgb, linear, TINT, GLOW, WOOD
pi = math.pi
ASSETS = []
FINE = 1.6  # how much rounder turned work is made than the recipes ask
def segs(seg, R):
    """Sides for round work of radius R: at least FINE times what the recipe asks, and enough that the
    flats stay under about 2 mm. Under 8 the recipe means it, unless the thing is thick enough to show."""
    if seg < 8: return max(seg, 9) if seg > 4 and R > .03 else seg
    return max(round(seg * FINE), min(30, math.ceil(pi / math.acos(1 - .0022 / R)) if R > .0022 else 0))
ONLY = os.environ.get('ONLY')
SHARD = tuple(map(int, os.environ['SHARD'].split('/'))) if os.environ.get('SHARD') else None
def want(name):
    """ONLY: a quick look at a few models. SHARD i/n: a helper process that fills the cache for every n-th model."""
    return (not ONLY or re.search(ONLY, name) is not None) and (not SHARD or zlib.crc32(name.encode()) % SHARD[1] == SHARD[0])
GROUND, HANG, FREE = 'ground', 'hang', 'free'

def rot(rx=0, ry=0, rz=0): return Matrix.Rotation(rz, 4, 'Z') @ Matrix.Rotation(ry, 4, 'Y') @ Matrix.Rotation(rx, 4, 'X')
def T(x=0, y=0, z=0, rx=0, ry=0, rz=0, s=1):
    S = s if isinstance(s, (tuple, list)) else (s, s, s)
    return Matrix.Translation((x, y, z)) @ rot(rx, ry, rz) @ Matrix.Diagonal((*S, 1))
def V(*a): return Vector(a)

def newell(vs):
    n = np.zeros(3)
    for i in range(len(vs)): n += np.cross(vs[i], vs[(i + 1) % len(vs)])
    l = np.linalg.norm(n); return n / l if l > 1e-12 else n

def rounded(prof, smooth):
    """A turned profile with its long swellings eased into curves; corners sharper than smooth stay corners."""
    P = [Vector(p) for p in prof]; n = len(P); d = [(P[i + 1] - P[i]) for i in range(n - 1)]; L = [q.length for q in d]
    if min(L) < 1e-7: return prof
    d = [q / l for q, l in zip(d, L)]; turn = [999] + [math.degrees(math.acos(max(-1, min(1, d[i - 1].dot(d[i]))))) for i in range(1, n - 1)] + [999]; tan = [d[0]] + [(d[i - 1] * L[i] + d[i] * L[i - 1]).normalized() if turn[i] < smooth else None for i in range(1, n - 1)] + [d[-1]]; out = []
    for i in range(n - 1):
        out.append(tuple(P[i])); a, b = turn[i] < smooth, turn[i + 1] < smooth
        if L[i] < .016 or not ((a and turn[i] > 8) or (b and turn[i + 1] > 8)): continue
        t0, t1 = (tan[i] if a else d[i]) * L[i], (tan[i + 1] if b else d[i]) * L[i]
        for t in (1 / 3, 2 / 3): q = P[i] * (2 * t ** 3 - 3 * t * t + 1) + t0 * (t ** 3 - 2 * t * t + t) + P[i + 1] * (3 * t * t - 2 * t ** 3) + t1 * (t ** 3 - t * t); out.append((max(0, q.x), q.y))
    return out + [tuple(P[-1])]
class Asset:
    """kind: how it stands (ground / hang / free) for the bake. solid: blocks the sailor.
    clear: struck down when clearing for action."""
    def __init__(self, name, kind=GROUND, ao=True, seed=None, **meta):
        self.name, self.kind, self.ao, self.meta = name, kind, ao, meta
        self.P, self.F, self.FM, self.N, self.UV, self.Cv = [], [], [], [], [], []   # verts; faces; face mat; loop normals; loop uv; vert colour
        self.bind, self.zone, self.Bn, self.Zn, self.skin = '', None, [], [], None  # for a man who bends (skin.py): what each point is tied to, and what it is
        self.stack = [Matrix.Identity(4)]
        self.r = random.Random(seed if seed is not None else name)
        ASSETS.append(self)
    # --- transforms
    def at(self, *a, **k): return _At(self, T(*a, **k))
    def mat(self, m): return _At(self, m)
    # --- raw part. verts in part space; uv auto unless given; normals from smoothing angle unless given
    def part(self, verts, faces, mat='oak', m=None, uv=None, nrm=None, smooth=40, tone=None, col=None, grain=None, colf=None):
        M = self.stack[-1] @ m if m is not None else self.stack[-1]
        A = np.array(M); vs = np.asarray(verts, float)
        W = vs @ A[:3, :3].T + A[:3, 3]
        flip = np.linalg.det(A[:3, :3]) < 0
        base = len(self.P)
        fn = [newell(W[list(f)]) for f in faces]
        if flip: fn = [-n for n in fn]
        # smoothing
        if nrm is None:
            byv = {}
            for i, f in enumerate(faces):
                for v in f: byv.setdefault(v, []).append(i)
            c = math.cos(math.radians(smooth))
        else:
            NM = np.linalg.inv(A[:3, :3]); nw = np.asarray(nrm, float) @ NM
            nw /= np.maximum(np.linalg.norm(nw, axis=1, keepdims=True), 1e-9)
        # uv: box projection with the grain along the longest side
        if uv is None:
            ext = vs.max(0) - vs.min(0) if len(vs) else np.zeros(3)
            sc = np.array([np.linalg.norm(A[:3, k]) for k in range(3)])
            ext = ext * sc; g = grain if grain is not None else int(np.argmax(ext)); off = (self.r.random() * 4, self.r.random() * 4)
            inv = np.linalg.inv(A[:3, :3])
        q = self.r.random() - .5; t = tone if tone is not None else 1 + q * .16
        c4 = tuple(t * v for v in (col or (1, 1, 1)))
        if tone is None and col is None and MATS[mat][3] == WOOD: w = ((q * 7.3) % 1 - .5) * .13; c4 = (t * (1 + w), t, t * (1 - w))  # no two timbers off the same tree
        for p, v0 in zip(W, vs): self.P.append(tuple(p)); self.Cv.append(tuple(t * v for v in colf(Vector(v0))) if colf else c4)
        self.Bn += [self.bind] * len(W); self.Zn += [self.zone] * len(W)
        for i, f in enumerate(faces):
            idx = list(f); ln = []; lu = []
            if uv is None:
                nl = np.abs(fn[i] @ A[:3, :3]) ; ax = int(np.argmax(nl / np.maximum(sc, 1e-9)))
            for v in idx:
                if nrm is not None: ln.append(tuple(nw[v]))
                else:
                    s = np.zeros(3)
                    for j in byv[v]:
                        if fn[i] @ fn[j] >= c: s += fn[j]
                    l = np.linalg.norm(s); ln.append(tuple(s / l) if l > 1e-9 else tuple(fn[i]))
                if uv is not None: lu.append(tuple(uv[v]))
                else:
                    a = [k for k in range(3) if k != ax]
                    if g in a: u, w = g, [k for k in a if k != g][0]
                    else: u, w = a
                    lu.append((vs[v][u] * sc[u] + off[0], vs[v][w] * sc[w] + off[1]))
            if flip: idx.reverse(); ln.reverse(); lu.reverse()
            self.F.append([base + v for v in idx]); self.FM.append(mat); self.N.append(ln); self.UV.append(lu)
        return self
    # --- primitives
    def box(self, w, h, d, x=0, y=0, z=0, mat='oak', c=.008, rx=0, ry=0, rz=0, **k):
        """Chamfered box centred at (x, y, z)."""
        m = T(x, y, z, rx, ry, rz); hx, hy, hz = w / 2, h / 2, d / 2; c = min(c, hx * .6, hy * .6, hz * .6)
        if c <= 0:
            vs, fs, ns = [], [], []
            for ax in range(3):
                for s in (1, -1):
                    a, b = (ax + 1) % 3, (ax + 2) % 3; H = (hx, hy, hz); q = []
                    for u, v in ((-1, -1), (1, -1), (1, 1), (-1, 1)):
                        p = [0, 0, 0]; p[ax] = s * H[ax]; p[a] = u * H[a]; p[b] = v * H[b]; q.append(len(vs)); vs.append(p)
                        n = [0, 0, 0]; n[ax] = s; ns.append(n)
                    fs.append(q if s > 0 else q[::-1])
            return self.part(vs, fs, mat, m, nrm=ns, **k)
        vs, ns, ix = [], [], {}
        H = (hx, hy, hz)
        for sx in (1, -1):
            for sy in (1, -1):
                for sz in (1, -1):
                    S = (sx, sy, sz)
                    for ax in range(3):
                        p = [S[j] * (H[j] - (0 if j == ax else c)) for j in range(3)]
                        n = [0, 0, 0]; n[ax] = S[ax]; ix[(S, ax)] = len(vs); vs.append(p); ns.append(n)
        fs = []
        def quad(q):
            pts = [np.array(vs[i]) for i in q]; n = newell(pts); cc = sum(pts) / len(pts)
            fs.append(q if n @ cc > 0 else q[::-1])
        for ax in range(3):
            a, b = (ax + 1) % 3, (ax + 2) % 3
            for s in (1, -1):
                q = []
                for u, v in ((1, 1), (-1, 1), (-1, -1), (1, -1)):
                    S = [0, 0, 0]; S[ax] = s; S[a] = u; S[b] = v; q.append(ix[(tuple(S), ax)])
                quad(q)
                S2 = []
            for u in (1, -1):
                for v in (1, -1):
                    A = [0, 0, 0]; A[a] = u; A[b] = v; B = A[:]; A[ax] = 1; B[ax] = -1; A, B = tuple(A), tuple(B)
                    quad([ix[(A, a)], ix[(B, a)], ix[(B, b)], ix[(A, b)]])
        for sx in (1, -1):
            for sy in (1, -1):
                for sz in (1, -1): quad([ix[((sx, sy, sz), k2)] for k2 in range(3)])
        return self.part(vs, fs, mat, m, nrm=ns, **k)
    def beam(self, a, b, w, h, mat='oak', up=(0, 1, 0), c=.008, **k):
        """A squared timber from a to b, w across and h deep."""
        a, b = Vector(a), Vector(b); x = b - a; L = x.length; x.normalize(); z = x.cross(Vector(up))
        if z.length < 1e-5: z = Vector((0, 0, 1))
        z.normalize(); y = z.cross(x); m = Matrix((x, y, z)).transposed().to_4x4(); m.translation = (a + b) / 2
        with self.mat(m): self.box(L, h, w, mat=mat, c=c, **k)
        return self
    def lathe(self, prof, seg=12, x=0, y=0, z=0, mat='oak', axis='y', arc=2 * pi, smooth=40, rx=0, ry=0, rz=0, poly=False, **k):
        """Turned work: prof is [(radius, height)...] from the bottom up. poly: a true polygon, with flat faces."""
        if smooth >= 50 and len(prof) > 3 and not poly and not self.meta.get('inplace'): prof = rounded(prof, smooth)
        if arc > 6 and not poly: seg = segs(seg, max(p[0] for p in prof))
        m = T(x, y, z, rx, ry, rz) @ {'y': Matrix.Identity(4), 'x': rot(0, 0, -pi / 2), 'z': rot(pi / 2, 0, 0)}[axis]
        return self._split_profile(prof, seg, arc, smooth, mat, m, k, poly)
    def _split_profile(self, prof, seg, arc, smooth, mat, m, k, poly=False):
        """Lathe surface with exact radial normals, split where the profile turns sharply."""
        n = seg + 1; vs, ns, uvs, fs = [], [], [], []; c = math.cos(math.radians(smooth)); o = self.r.random() * 3; rm = max(p[0] for p in prof)
        en = []
        for i in range(len(prof) - 1):
            dr, dh = prof[i + 1][0] - prof[i][0], prof[i + 1][1] - prof[i][1]; l = math.hypot(dr, dh) or 1; en.append((dh / l, -dr / l))
        L = 0
        for i in range(len(prof) - 1):
            def nn(e, o2):
                if o2 < 0 or o2 >= len(en) or en[e][0] * en[o2][0] + en[e][1] * en[o2][1] < c: return en[e]
                a = (en[e][0] + en[o2][0], en[e][1] + en[o2][1]); l = math.hypot(*a) or 1; return (a[0] / l, a[1] / l)
            n0, n1 = nn(i, i - 1), nn(i, i + 1); s = math.dist(prof[i], prof[i + 1]); b = len(vs)
            flat = abs(prof[i + 1][1] - prof[i][1]) < .3 * abs(prof[i + 1][0] - prof[i][0])  # a sawn face: the grain runs straight across it
            if poly:
                for q in range(seg):
                    am = arc * (q + .5) / seg; b = len(vs)
                    for (r, h), (nr, nh), u in ((prof[i], en[i], L), (prof[i + 1], en[i], L + s)):
                        for a in (arc * q / seg, arc * (q + 1) / seg): x, z = r * math.cos(a), -r * math.sin(a); vs.append((x, h, z)); ns.append((nr * math.cos(am), nh, -nr * math.sin(am))); uvs.append((x + o, z + o) if flat else (u + o, a * rm + o))
                    f = [b, b + 1, b + 3, b + 2]; fs.append([f[0], f[2], f[3]] if prof[i][0] < 1e-6 else f[:3] if prof[i + 1][0] < 1e-6 else f)
                L += s; continue
            for (r, h), (nr, nh), u in ((prof[i], n0, L), (prof[i + 1], n1, L + s)):
                for q in range(n):
                    a = arc * q / seg; ca, sa = math.cos(a), math.sin(a)
                    vs.append((r * ca, h, -r * sa)); ns.append((nr * ca, nh, -nr * sa)); uvs.append((r * ca + o, -r * sa + o) if flat else (u + o, a * rm + o))
            for q in range(seg):
                f = [b + q, b + q + 1, b + n + q + 1, b + n + q]
                if prof[i][0] < 1e-6: f = [f[0], f[2], f[3]]
                elif prof[i + 1][0] < 1e-6: f = [f[0], f[1], f[2]]
                fs.append(f)
            L += s
        return self.part(vs, fs, mat, m, uv=uvs, nrm=ns, **k)
    def cyl(self, r, h, x=0, y=0, z=0, mat='oak', r1=None, seg=12, axis='y', caps=True, c=0, **k):
        """Cylinder centred at (x, y, z); r at the foot, r1 at the head."""
        r1 = r if r1 is None else r1; p = [(r, -h / 2), (r1, h / 2)]
        if c: p = [(r - c, -h / 2), (r, -h / 2 + c), (r1, h / 2 - c), (r1 - c, h / 2)]
        if caps: p = [(0, -h / 2)] + p + [(0, h / 2)]
        return self.lathe(p, seg, x, y, z, mat, axis, **k)
    def rod(self, a, b, r=.02, r1=None, mat='oak', seg=6, caps=True, **k):
        a, b = Vector(a), Vector(b); d = b - a; L = d.length
        if L < 1e-6: return self
        m = Matrix.Translation((a + b) / 2) @ Vector((0, 1, 0)).rotation_difference(d).to_matrix().to_4x4()
        with self.mat(m): self.cyl(r, L, mat=mat, r1=r1, seg=seg, caps=caps, **k)
        return self
    def ball(self, r, x=0, y=0, z=0, mat='oak', seg=10, rings=6, s=(1, 1, 1), rx=0, ry=0, rz=0, top=0, bot=0, **k):
        if seg >= 9: rings = round(rings * 1.4)
        p = []
        for i in range(rings + 1):
            t = bot + (1 - bot - top) * i / rings; a = -pi / 2 + pi * t; p.append((max(0, r * math.cos(a)) if 0 < t < 1 else 0, r * math.sin(a)))
        if bot and k.pop('cap', False): p.insert(0, (0, p[0][1]))
        with self.mat(T(x, y, z, rx, ry, rz, s)): self.lathe(p, seg, mat=mat, smooth=80, **k)
        return self
    def torus(self, R, r, x=0, y=0, z=0, mat='rope', seg=16, ring=5, axis='y', arc=2 * pi, rx=0, ry=0, rz=0, s=1, **k):
        full = abs(arc - 2 * pi) < 1e-6; seg = segs(seg, R) if full else round(seg * 1.4) if R > .08 and seg >= 10 else seg; pts = [(R * math.cos(arc * i / seg), 0, -R * math.sin(arc * i / seg)) for i in range(seg + (0 if full else 1))]
        m = T(x, y, z, rx, ry, rz, s) @ {'y': Matrix.Identity(4), 'x': rot(0, 0, pi / 2), 'z': rot(pi / 2, 0, 0)}[axis]
        with self.mat(m): self.tube(pts, r, mat=mat, seg=ring, closed=full, **k)
        return self
    def tube(self, pts, r=.02, mat='rope', seg=5, closed=False, caps=True, flat=1, res=None, up=None, wob=0, **k):
        """Round (or flattened) section swept through points. r may be a list. res resamples a smooth curve."""
        pts = [Vector(p) for p in pts]
        if res: pts = spline(pts, res, closed)
        n = len(pts); R = r if isinstance(r, (list, tuple)) else [r] * n
        if len(R) != n: R = [np.interp(i / (n - 1), np.linspace(0, 1, len(R)), R) for i in range(n)]
        tan = []
        for i in range(n):
            a, b = pts[(i - 1) % n] if closed or i else pts[0], pts[(i + 1) % n] if closed or i < n - 1 else pts[-1]
            t = b - a; tan.append(t.normalized() if t.length > 1e-9 else Vector((1, 0, 0)))
        u = Vector(up) if up else (Vector((0, 1, 0)) if abs(tan[0].y) < .9 else Vector((1, 0, 0)))
        u = (u - tan[0] * u.dot(tan[0])).normalized(); fr = []
        for i in range(n):
            if i: u = tan[i - 1].rotation_difference(tan[i]) @ u
            u = (u - tan[i] * u.dot(tan[i])).normalized(); fr.append((u.copy(), tan[i].cross(u)))
        vs, uv, ns, fs = [], [], [], []; L = 0; o = self.r.random() * 3; m = seg + 1; N = n + (1 if closed else 0)
        for i in range(N):
            j = i % n
            if i: L += (pts[j] - pts[i - 1]).length
            for q in range(m):
                a = 2 * pi * q / seg; d = fr[j][0] * math.cos(a) * flat + fr[j][1] * math.sin(a); nd = fr[j][0] * math.cos(a) / max(flat, .05) + fr[j][1] * math.sin(a)
                w = 1 + (wob * noise.noise((pts[j] + d * R[j]) * 17 + Vector((o * 9, 0, 0))) + wob * .7 * noise.noise((pts[j] + d * R[j]) * 41) if wob else 0)
                vs.append(tuple(pts[j] + d * R[j] * w)); ns.append(tuple(nd.normalized())); uv.append((L + o, a * R[j] + o))
        for i in range(N - 1):
            for q in range(seg): a = i * m + q; fs.append([a, a + 1, a + m + 1, a + m])
        if wob:  # folds: normals from the displaced surface, continuous round the seam
            G = np.array(vs).reshape(N, m, 3)[:, :seg]; dl = np.gradient(G, axis=0); dq = np.roll(G, -1, 1) - np.roll(G, 1, 1); nn = np.cross(dq, dl); nn /= np.maximum(np.linalg.norm(nn, axis=2, keepdims=True), 1e-9)
            nn *= np.sign(np.sum(nn * np.array(ns).reshape(N, m, 3)[:, :seg])); ns = [tuple(v) for v in np.concatenate([nn, nn[:, :1]], 1).reshape(-1, 3)]
        self.part(vs, fs, mat, uv=uv, nrm=ns, **k)
        if caps and not closed:
            for i, s in ((0, -1), (n - 1, 1)):
                if R[i] < .004: continue
                ring = [tuple(pts[i] + (fr[i][0] * math.cos(2 * pi * q / seg) * flat + fr[i][1] * math.sin(2 * pi * q / seg)) * R[i]) for q in range(seg)]
                self.part(ring, [list(range(seg)) if s > 0 else list(range(seg))[::-1]], mat, **k)
        return self
    def extrude(self, poly, depth, x=0, y=0, z=0, mat='oak', rx=0, ry=0, rz=0, c=.006, holes=(), smooth=35, **k):
        """Polygon in x-y (anticlockwise) extruded along z, centred; c chamfers the edges."""
        p = [Vector((a, b)) for a, b in poly]
        if sum(p[i].x * p[(i + 1) % len(p)].y - p[(i + 1) % len(p)].x * p[i].y for i in range(len(p))) < 0: p.reverse()
        n = len(p); off = []
        for i in range(n):
            a, b = (p[i] - p[i - 1]), (p[(i + 1) % n] - p[i])
            a = a.normalized() if a.length > 1e-9 else Vector((1, 0)); b = b.normalized() if b.length > 1e-9 else a
            nn = Vector((-a.y - b.y, a.x + b.x)); l = nn.length; nn = nn / l if l > 1e-6 else Vector((-a.y, a.x)); off.append(p[i] + nn * c / max(.5, nn.dot(Vector((-a.y, a.x)))))
        d = depth / 2; vs = []; fs = []
        rings = [(p, -d), (p, d)] if c <= 0 else [(off, -d), (p, -d + c), (p, d - c), (off, d)]
        for ring, zz in rings: vs += [(q.x, q.y, zz) for q in ring]
        for r2 in range(len(rings) - 1):
            for i in range(n): j = (i + 1) % n; fs.append([r2 * n + i, r2 * n + j, (r2 + 1) * n + j, (r2 + 1) * n + i])
        from mathutils.geometry import tessellate_polygon
        tri = tessellate_polygon([[Vector((q.x, q.y, 0)) for q in rings[0][0]]])
        top = (len(rings) - 1) * n
        for t in tri:
            a, b, cc = (rings[0][0][i] for i in t); s = (b - a).cross(cc - a) if hasattr((b - a), 'cross') else 0
            t = list(t) if s > 0 else list(t)[::-1]
            fs.append([top + i for i in t]); fs.append(t[::-1])
        return self.part(vs, fs, mat, T(x, y, z, rx, ry, rz), smooth=smooth, **k)
    def loft(self, rings, mat='canvas', closed=True, caps=True, smooth=80, uv=None, **k):
        """Skin through rings of equal length (each a list of points)."""
        n = len(rings[0]); vs = [tuple(p) for r in rings for p in r]; fs = []
        for j in range(len(rings) - 1):
            for i in range(n if closed else n - 1): a, b = j * n + i, j * n + (i + 1) % n; fs.append([a, b, b + n, a + n])
        if caps and closed: fs += [list(range(n))[::-1], [(len(rings) - 1) * n + i for i in range(n)]]
        if closed:  # turn the skin right side out whichever way the rings were given
            q = np.array(vs, float); q = q - q.mean(0); vol = sum(float(np.dot(q[f[0]], np.cross(q[f[i]], q[f[i + 1]]))) for f in fs for i in range(1, len(f) - 1))
            if vol < 0: fs = [f[::-1] for f in fs]
        return self.part(vs, fs, mat, smooth=smooth, uv=uv, **k)
    def fuse(self, fn, mat, voxel=.03, ratio=.35, relax=4, m=None, **k):
        """Sculpt: parts drawn by fn are welded into one skin (voxel remesh), relaxed and thinned out."""
        t = Asset('fuse'); ASSETS.pop(); t.r = self.r; fn(t)
        me = bpy.data.meshes.new('fuse'); me.from_pydata([tuple(p) for p in t.P], [], t.F); ob = bpy.data.objects.new('fuse', me); bpy.context.scene.collection.objects.link(ob)
        r = ob.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = voxel
        if relax: s = ob.modifiers.new('s', 'SMOOTH'); s.iterations = relax; s.factor = .5
        d = ob.modifiers.new('d', 'DECIMATE'); d.ratio = ratio
        return self.mesh(ob, mat, m, smooth=70, **k)
    def garment(self, fn, mat, voxel=.015, ratio=.2, relax=3, fold=None, fine=False, **k):
        """Cloth over a body: the parts drawn by fn become one skin, creased by fold(points, normals) -> depth.
        fine: shaded as smoothly as the cloth was before it was thinned out. Returns a tree for laying belts and buttons on it (in the asset's current space)."""
        t = Asset('garment'); ASSETS.pop(); t.r = self.r; fn(t)
        cp = os.path.join(CACHE, 'g' + hashlib.sha1(repr((2 if fine else 1, voxel, ratio, relax, getattr(fold, 'key', None), np.round(np.array(t.P), 6).tobytes(), t.F)).encode()).hexdigest() + '.npz')
        from mathutils.bvhtree import BVHTree
        def ob_(vs, fs): me = bpy.data.meshes.new('g'); me.from_pydata(vs, [], fs); o = bpy.data.objects.new('g', me); bpy.context.scene.collection.objects.link(o); return o
        def get(o):
            ev = o.evaluated_get(bpy.context.evaluated_depsgraph_get()); me = ev.to_mesh(); vs = np.array([v.co for v in me.vertices]); ns = np.array([v.normal for v in me.vertices]); fs = [list(p.vertices) for p in me.polygons]; ev.to_mesh_clear(); bpy.data.objects.remove(o, do_unlink=True); return vs, ns, fs
        if os.path.exists(cp): z = np.load(cp); vs, ns, fs = z['v'], z['n'], z['f'].tolist()
        else:
            o = ob_([tuple(p) for p in t.P], t.F); r = o.modifiers.new('r', 'REMESH'); r.mode = 'VOXEL'; r.voxel_size = voxel; s = o.modifiers.new('s', 'SMOOTH'); s.iterations = relax; s.factor = .5
            vs, ns, fs = get(o)
            if fold: vs = vs + ns * np.asarray(fold(vs, ns))[:, None]
            o = ob_([tuple(p) for p in vs], fs); d = o.modifiers.new('d', 'DECIMATE'); d.ratio = ratio; tr = o.modifiers.new('t', 'TRIANGULATE')
            dv, df = [Vector(p) for p in vs], fs; o2 = ob_([tuple(p) for p in vs], fs); _, dn, _ = get(o2); vs, ns, fs = get(o); tree = BVHTree.FromPolygons(dv, df)  # thinned out, it keeps the light and shade of the fine cloth
            for i, p in enumerate(vs if fine else ()):
                q, _, at, _ = tree.find_nearest(Vector(p)); w = np.array([1 / ((dv[v] - q).length + 1e-5) for v in df[at]]); m = (dn[df[at]] * w[:, None]).sum(0); l = np.linalg.norm(m); m = m / l if l > 1e-6 else ns[i]; ns[i] = m if m @ ns[i] > .35 else ns[i]
            os.makedirs(CACHE, exist_ok=True); tmp = f'{cp}.{os.getpid()}.npz'; np.savez(tmp, v=vs, n=ns, f=np.array(fs, np.int32)); os.replace(tmp, cp)
        self.part([tuple(p) for p in vs], fs, mat, nrm=[tuple(n) for n in ns], **k)
        return BVHTree.FromPolygons([Vector(p) for p in vs], fs)
    def grid(self, nu, nv, fn, mat='canvas', uv=None, flip=False, smooth=60, **k):
        vs = [tuple(fn(i, j)) for j in range(nv) for i in range(nu)]
        fs = [[j * nu + i, j * nu + i + 1, (j + 1) * nu + i + 1, (j + 1) * nu + i] for j in range(nv - 1) for i in range(nu - 1)]
        if flip: fs = [f[::-1] for f in fs]
        return self.part(vs, fs, mat, uv=[uv(i, j) for j in range(nv) for i in range(nu)] if uv else None, smooth=smooth, **k)
    def solid(self, vs, fs, back, mat='oak', edge=None, uv=None, **k):
        """A slab: the faces fs on points vs, the same faces turned over on points back, and an edge all round."""
        n = len(vs); E = {}; key = lambda p: tuple(np.round(p, 5))
        for f in fs:
            for a, b in zip(f, f[1:] + f[:1]):
                if key(vs[a]) != key(vs[b]): E.setdefault((key(vs[a]), key(vs[b])), []).append((a, b))
        rim = [e for (p, q), es in E.items() for e in es[:max(0, len(es) - len(E.get((q, p), [])))]]
        self.part(vs, fs, mat, uv=uv, **k); self.part(back, [f[::-1] for f in fs], mat, uv=uv, **k)
        w = [tuple(p) for p in vs] + [tuple(p) for p in back]; self.part(w, [[b, a, n + a, n + b] for a, b in rim], edge or mat, uv=list(uv) * 2 if uv else None, **{**k, 'smooth': 20}); return self
    def slab(self, nu, nv, f0, f1, mat='oak', uv=None, flip=False, smooth=60, **k):
        """A grid with thickness: f0 its face, f1 its back."""
        g = [(i, j) for j in range(nv) for i in range(nu)]; fs = [[j * nu + i, j * nu + i + 1, (j + 1) * nu + i + 1, (j + 1) * nu + i] for j in range(nv - 1) for i in range(nu - 1)]
        return self.solid([tuple(f0(*q)) for q in g], [f[::-1] for f in fs] if flip else fs, [tuple(f1(*q)) for q in g], mat, uv=[uv(*q) for q in g] if uv else None, smooth=smooth, **k)
    def blob(self, r, x=0, y=0, z=0, mat='canvas', s=(1, 1, 1), amp=.12, freq=2.2, flat=None, sub=None, rx=0, ry=0, rz=0, seed=None, **k):
        """A lumpy sculpted mass (sacks, bundles, loaves, meat). flat: cut level (settled on the deck)."""
        sub = sub or (3 if r * max(s) > .19 else 2)
        bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=sub, radius=1); sd = Vector((self.r.random() * 50,) * 3) if seed is None else Vector((seed,) * 3)
        vs = []
        for v in bm.verts:
            p = v.co * (1 + amp * noise.noise(v.co * freq + sd)); p = Vector((p.x * s[0], p.y * s[1], p.z * s[2])) * r
            if flat is not None and p.y < flat: p.y = flat + (p.y - flat) * .12; p.x *= 1.06; p.z *= 1.06
            vs.append(tuple(p))
        fs = [[v.index for v in f.verts] for f in bm.faces]; bm.free()
        return self.part(vs, fs, mat, T(x, y, z, rx, ry, rz), smooth=80, **k)
    def mesh(self, ob, mat, m=None, smooth=60, free=True, **k):
        """Take over a Blender object made with modifiers (evaluated)."""
        dg = bpy.context.evaluated_depsgraph_get(); ev = ob.evaluated_get(dg); me = ev.to_mesh()
        vs = [tuple(v.co) for v in me.vertices]; fs = [list(p.vertices) for p in me.polygons]; ev.to_mesh_clear()
        if free: bpy.data.objects.remove(ob, do_unlink=True)
        return self.part(vs, fs, mat, m, smooth=smooth, **k)
    def use(self, fn, x=0, y=0, z=0, ry=0, s=1, rx=0, rz=0, *a, **k):
        """Draw another recipe (a function taking the asset) at a place."""
        with self.at(x, y, z, rx, ry, rz, s): fn(self, *a, **k)
        return self
    # --- to Blender
    def object(self):
        me = bpy.data.meshes.new(self.name); me.from_pydata([(p[0], -p[2], p[1]) for p in self.P], [], self.F)
        names = list(dict.fromkeys(self.FM))
        for n in names: me.materials.append(bmat(n))
        ix = {n: i for i, n in enumerate(names)}
        me.polygons.foreach_set('material_index', [ix[m] for m in self.FM]); me.polygons.foreach_set('use_smooth', [True] * len(self.F))
        uv = me.uv_layers.new(name='UV'); uv.data.foreach_set('uv', [c for f in self.UV for l in f for c in l])
        ca = me.color_attributes.new('AO', 'FLOAT_COLOR', 'POINT'); ca.data.foreach_set('color', [1.0] * (4 * len(self.P)))
        me.validate(clean_customdata=False)
        if len(me.loops) == sum(len(f) for f in self.F): me.normals_split_custom_set([(n[0], -n[2], n[1]) for f in self.N for n in f])
        ob = bpy.data.objects.new(self.name, me); bpy.context.scene.collection.objects.link(ob); self.ob = ob
        return ob

class _At:
    def __init__(s, a, m): s.a, s.m = a, m
    def __enter__(s): s.a.stack.append(s.a.stack[-1] @ s.m); return s.a
    def __exit__(s, *e): s.a.stack.pop()

def spline(pts, res, closed=False):
    """Catmull-Rom through points, res samples per span."""
    n = len(pts); out = []; pts = [Vector(p) for p in pts]
    for i in range(n if closed else n - 1):
        g = lambda k: pts[k % n] if closed else pts[max(0, min(n - 1, k))]
        p0, p1, p2, p3 = g(i - 1), g(i), g(i + 1), g(i + 2)
        for q in range(res):
            t = q / res; out.append(.5 * ((2 * p1) + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3))
    if not closed: out.append(pts[-1].copy())
    return out

_bm = {}
def bmat(n):
    if n in _bm: return _bm[n]
    h, ro, me, *rest = MATS[n]; m = bpy.data.materials.new(n); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']; c = linear(srgb(h))
    b.inputs['Roughness'].default_value = ro; b.inputs['Metallic'].default_value = me
    at = nt.nodes.new('ShaderNodeVertexColor'); at.layer_name = 'AO'; mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'
    mx.inputs[0].default_value = 1; mx.inputs[6].default_value = (*c, 1); nt.links.new(at.outputs['Color'], mx.inputs[7]); nt.links.new(mx.outputs[2], b.inputs['Base Color'])
    if GLOW in rest: b.inputs['Emission Color'].default_value = (*c, 1); b.inputs['Emission Strength'].default_value = 3
    m.diffuse_color = (*c, 1); _bm[n] = m; return m

def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); _bm.clear(); ASSETS.clear()
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = 48; s.cycles.device = 'CPU'
    s.world = bpy.data.worlds.new('w'); s.world.light_settings.distance = .9

CACHE = os.path.join(os.path.dirname(__file__), '..', '.cache')
def show(a):
    """Put the baked shading on the Blender object's vertices."""
    pv = np.zeros((len(a.P), 2))
    for v, x in zip([v for f in a.F for v in f], a.aov): pv[v] += (x, 1)
    c4 = np.ones((len(a.P), 4), np.float32); c4[:, :3] = (pv[:, 0] / np.maximum(pv[:, 1], 1))[:, None] * np.array(a.Cv)[:, :3]; a.ob.data.color_attributes['AO'].data.foreach_set('color', c4.reshape(-1))
def bake(assets, samples=48):
    """Ambient occlusion into the AO colour attribute, one asset at a time, on a deck if it stands on one."""
    os.makedirs(CACHE, exist_ok=True); s = bpy.context.scene; s.cycles.samples = samples
    me = bpy.data.meshes.new('deck'); me.from_pydata([(-60, -60, 0), (60, -60, 0), (60, 60, 0), (-60, 60, 0)], [], [[0, 1, 2, 3]])
    g = bpy.data.objects.new('deck', me); s.collection.objects.link(g)
    for o in s.objects: o.hide_render = True  # every other model too, not only this batch
    for a in assets:
        if not a.ao: a.aov = None; continue
        # Unchanged models keep their baked result (blender/.cache, keyed by shape and settings).
        key = hashlib.sha1(repr((4, samples, a.kind, a.meta.get('aod', .9), np.round(np.array(a.P), 5).tobytes(), a.F, np.round(np.array([n for f in a.N for n in f]), 3).tobytes())).encode()).hexdigest()
        cp = os.path.join(CACHE, key + '.npy'); a.key = cp
        if os.path.exists(cp): a.aov = np.load(cp); show(a); continue
        o = a.ob; o.hide_render = False; g.hide_render = a.kind != GROUND; s.world.light_settings.distance = a.meta.get('aod', .9)
        g.location.z = min(p[1] for p in a.P) - .002
        # Corners often sit inside a neighbouring part, so each is sampled a little way in from the edge:
        # tiny triangles floating on the surface carry the bake.
        P = np.array(a.P); vs = []; fs = []; W = []; cnt = []
        for f, nn in zip(a.F, a.N):
            q = P[f]; c = q.mean(0); fn = newell(q); ar = np.linalg.norm(sum(np.cross(q[i] - q[0], q[i + 1] - q[0]) for i in range(1, len(q) - 1))) / 2
            for p, n in zip(q, nn):
                d = c - p; l = np.linalg.norm(d); W.append(ar + 1e-7)
                n = fn; u = np.cross(n, (0, 1, 0) if abs(n[1]) < .8 else (1, 0, 0)); u /= max(np.linalg.norm(u), 1e-9); v = np.cross(n, u)
                pulls = ((.12, .05), (.3, .13), (.5, .4)) if ar > .012 else ((.3, .15),)
                for pf, cap in pulls:
                    p2 = p + d * min(pf, cap / max(l, 1e-6)) + fn * .0015; k = len(vs)
                    for w in (u, -.5 * u + .87 * v, -.5 * u - .87 * v): r = p2 + w * .0004; vs.append((r[0], -r[2], r[1]))
                    fs.append((k, k + 1, k + 2))
                cnt.append(len(pulls))
        me = bpy.data.meshes.new('smp'); me.from_pydata(vs, [], fs); ca = me.color_attributes.new('AO', 'FLOAT_COLOR', 'POINT'); so = bpy.data.objects.new('smp', me); s.collection.objects.link(so)
        bpy.ops.object.select_all(action='DESELECT'); so.select_set(True); bpy.context.view_layer.objects.active = so; me.color_attributes.active_color = ca
        bpy.ops.object.bake(type='AO', target='VERTEX_COLORS'); o.hide_render = True
        r = np.ones(len(vs) * 4, np.float32); me.color_attributes['AO'].data.foreach_get('color', r); t = r.reshape(-1, 3, 4)[:, :, 0].mean(1); r = []; i = 0
        for c in cnt:  # samples buried under another part (a strap, a hinge) do not count
            q = t[i:i + c]; i += c; ok = q[q > .04]; r.append(ok.mean() if len(ok) else q.mean())
        bpy.data.objects.remove(so, do_unlink=True)
        acc = {}; keys = []; i = 0
        for f, nn in zip(a.F, a.N):
            for v, n in zip(f, nn):
                k = (tuple(np.round(P[v], 4)), tuple(np.round(n, 1) + 0.)); keys.append(k); t = acc.setdefault(k, [0, 0]); t[0] += r[i] * W[i]; t[1] += W[i]; i += 1
        a.aov = np.array([acc[k][0] / acc[k][1] for k in keys]).clip(0, 1); np.save(cp, a.aov); show(a)
    for o in s.objects: o.hide_render = False
    bpy.data.objects.remove(g, do_unlink=True)

def pack(a):
    """Vertex data for the page: position, normal, uv, colour (sRGB, AO multiplied in), surface."""
    ao = np.round((.30 + .70 * a.aov ** .85) * 40) / 40 if a.aov is not None else np.ones(sum(len(f) for f in a.F))
    P = np.array(a.P, np.float32); C = np.array(a.Cv, np.float32); rows, tris, own = [], [], []; k = 0; q = 0
    base = {m: np.array(linear(srgb(MATS[m][0]))) for m in set(a.FM)}
    for f, m, nn, uu in zip(a.F, a.FM, a.N, a.UV):
        h, ro, me, det, *fl = MATS[m]; flag = 1.0 if TINT in fl else .5 if GLOW in fl else 0; b = base[m]
        for v, nv, u in zip(f, nn, uu): rows.append((*P[v], *nv, *u, *(b * C[v] * (1 if flag == .5 else ao[q])), ro, me, det / 5, flag)); q += 1
        if len(f) == 3: tris.append((k, k + 1, k + 2))
        elif len(f) == 4: tris += [(k, k + 1, k + 2), (k, k + 2, k + 3)]
        else:
            from mathutils.geometry import tessellate_polygon
            pts = [Vector(P[v]) for v in f]; nf = Vector(newell(np.array(pts)))
            for t in tessellate_polygon([pts]):
                x = (pts[t[1]] - pts[t[0]]).cross(pts[t[2]] - pts[t[0]]); t = t if x.dot(nf) > 0 else t[::-1]; tris.append(tuple(k + i for i in t))
        k += len(f); own += f
    R = np.array(rows, np.float32); lo, hi = R[:, :3].min(0), R[:, :3].max(0); sc = np.maximum(hi - lo, 1e-6)
    ul, uh = R[:, 6:8].min(0), R[:, 6:8].max(0); us = np.maximum(uh - ul, 1e-6)
    pos = np.round((R[:, :3] - lo) / sc * 65535).astype('<u2'); uv = np.round((R[:, 6:8] - ul) / us * 65535).astype('<u2')
    nr = np.round(R[:, 3:6].clip(-1, 1) * 127).astype('i1'); c = R[:, 8:11].clip(0, 1); c = np.where(c <= .0031308, c * 12.92, 1.055 * c ** (1 / 2.4) - .055)
    col = np.round(np.clip(c, 0, 1) * 255).astype('u1'); sf = np.round(R[:, 11:15] * 255).astype('u1')
    raw = np.concatenate([pos.view('u1').reshape(len(R), -1), uv.view('u1').reshape(len(R), -1), nr.view('u1'), col, sf] + ([a.skin[own]] if a.skin is not None else []), 1)
    un, inv = np.unique(raw, axis=0, return_inverse=True); inv = inv.reshape(-1); ix = inv[np.array(tris)]
    ix = ix[(ix[:, 0] != ix[:, 1]) & (ix[:, 1] != ix[:, 2]) & (ix[:, 0] != ix[:, 2])]
    # order vertices by first use (compresses better, kinder to the vertex cache)
    order = np.full(len(un), -1, np.int64); fi = np.unique(ix.reshape(-1), return_index=True); so = fi[0][np.argsort(fi[1])]; order[so] = np.arange(len(so)); un = un[so]; ix = order[ix].reshape(-1)
    big = len(un) > 65535
    head = dict(n=a.name, v=len(un), i=len(ix), lo=[round(float(x), 5) for x in lo], sc=[round(float(x), 6) for x in sc], ul=[round(float(x), 5) for x in ul], us=[round(float(x), 6) for x in us], b=big, hang=a.kind == HANG, **{k: v for k, v in a.meta.items() if k != 'aod'})
    # Compact form: differences between neighbouring vertices, low and high bytes in separate planes,
    # and indices counted back from the newest vertex. gzip then shrinks it about threefold (see read() in src/models.js).
    q = un[:, :10].copy().view('<u2'); dq = np.diff(q.astype(np.int64), axis=0, prepend=0).astype('<u2'); d8 = np.diff(un[:, 10:20].astype(np.int64), axis=0, prepend=0).astype('u1')
    hi_ = np.maximum.accumulate(np.concatenate([[-1], ix]))[:-1] + 1; back = (hi_ - ix).astype('<u4')
    if a.skin is not None: head['k'] = 1; d8 = np.concatenate([d8, np.diff(un[:, 20:28].astype(np.int64), axis=0, prepend=0).astype('u1')], 1)  # bones, shares and zone: after everything else
    planes = [((dq[:, k] >> s) & 255).astype('u1').tobytes() for k in range(5) for s in (0, 8)] + [d8[:, k].tobytes() for k in range(10)] + [((back >> s) & 255).astype('u1').tobytes() for s in ((0, 8, 16) if big else (0, 8))] + [d8[:, k].tobytes() for k in range(10, d8.shape[1])]
    return head, b''.join(planes)

def export(assets, path):
    heads, blobs, off = [], [], 0
    for a in assets:
        h, b = pack(a); h['o'] = off; heads.append(h); blobs.append(b); off += len(b)
    j = json.dumps(heads, separators=(',', ':')).encode(); j += b' ' * (-len(j) % 4)
    with open(path, 'wb') as f: f.write(struct.pack('<4sI', b'VMSH', len(j))); f.write(j); [f.write(b) for b in blobs]
    t = sum(h['i'] // 3 for h in heads); print(f'EXPORT {os.path.basename(path)}: {len(heads)} assets, {t} triangles, {off / 1e6:.2f} MB')

def layout(assets):
    """Spread the library out in rows so the .blend is pleasant to open."""
    x = y = row = 0
    for a in assets:
        if a.meta.get('inplace'): continue
        P = np.array(a.P); w = P[:, 0].max() - P[:, 0].min(); d = P[:, 2].max() - P[:, 2].min()
        if x + w > 40: x = 0; y -= row + .6; row = 0
        a.ob.location = (x - P[:, 0].min(), y + P[:, 2].min(), -P[:, 1].min()); x += w + .5; row = max(row, d)
