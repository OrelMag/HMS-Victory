"""Makes every model a closed body, so that a cut through it shows timber, cloth or iron and never a hollow skin.
Works on the finished Asset: finds the pieces with open edges and shuts each in the way that suits it."""
import re
import numpy as np
from collections import defaultdict
THIN = .003  # m: what a sheet of paper or cloth is given
# The skins of the hull close only together (tools/solid.mjs welds them); panes of glass stay panes.
LEAVE = re.compile(r'^(hull_(outer_tex|inner_tex|bulwark|ports|stern_tex|stern_in_tex)|(stern|gallery|gallery_blind|skylight)_glass|shot_hole)$')

def close(a):
    """Returns how many (caps, rims, sheets) were added. (Ends that nearly meet may leave a sliver: those are capped the second time.)"""
    n = [once(a), once(a, rims_too=False), once(a, 2e-4, False)]; return tuple(map(sum, zip(*n)))

def once(a, tol=2e-5, rims_too=True):
    if LEAVE.match(a.name) or not a.F: return (0, 0, 0)
    P = np.array(a.P, float); _, w = np.unique(np.round(P / tol).astype(np.int64), axis=0, return_inverse=True); w = w.reshape(-1); first = {}
    for i, q in enumerate(w): first.setdefault(int(q), i)
    up = list(range(w.max() + 1))
    def root(i):
        while up[i] != i: up[i] = up[up[i]]; i = up[i]
        return i
    E = defaultdict(list)  # directed edges, by welded corner
    for k, f in enumerate(a.F):
        q = [int(w[v]) for v in f]; q = [v for i, v in enumerate(q) if v != q[i - 1]]
        for u, v in zip(q, q[1:] + q[:1]):
            if u != v: E[u, v].append(k); up[root(u)] = root(v)
    rim = defaultdict(lambda: defaultdict(list)); owner = {}
    for (u, v), l in E.items():
        for k in l[:max(0, len(l) - len(E.get((v, u), ())))]: rim[root(u)][u].append(v); owner[u, v] = k
    if not rim: return (0, 0, 0)
    pos = lambda v: P[first[v]]; faces = defaultdict(list)
    for k, f in enumerate(a.F): faces[root(int(w[f[0]]))].append(k)
    def volume(ks, c):
        t = 0.
        for k in ks:
            q = P[a.F[k]] - c
            for i in range(1, len(q) - 1): t += np.dot(q[0], np.cross(q[i], q[i + 1])) / 6
        return t
    def face(vs, like, n=None):
        """One more face on points of its own, dressed like a face beside it."""
        q = np.array(vs, float); m = np.zeros(3)
        for i in range(len(q)): m += np.cross(q[i], q[(i + 1) % len(q)])
        l = np.linalg.norm(m)
        if l < 1e-14: return
        m /= l; b = len(a.P); ax = int(np.argmax(np.abs(m))); u, v = [i for i in range(3) if i != ax]; c = a.Cv[a.F[like][0]]
        for p in q: a.P.append(tuple(p)); a.Cv.append(c)
        a.F.append(list(range(b, b + len(q)))); a.FM.append(a.FM[like]); a.N.append([tuple(m)] * len(q)); a.UV.append([(p[u], p[v]) for p in q])
    loops = []  # (component, corners in the order that shuts it, a face beside)
    for c, out in rim.items():
        while out:
            u = next(iter(out)); path = [u]
            while True:
                n = out.get(path[-1])
                if not n: break
                v = n.pop()
                if not n: del out[path[-1]]
                if v in path: i = path.index(v); loops.append((c, path[i:], owner[path[i], path[i + 1] if i + 1 < len(path) else v])); path = path[:i + 1]
                else: path.append(v)
                if len(path) == 1 and path[0] not in out: break
    loops = [q for q in loops if len(q[1]) > 2]; by = defaultdict(list)
    for q in loops: by[q[0]].append(q)
    caps = rims = sheets = 0; info = []
    for c, l in by.items():
        for _, path, k in l:
            q = np.array([pos(v) for v in path]); m = q.mean(0); n = np.zeros(3)
            for i in range(len(q)): n += np.cross(q[i] - m, q[(i + 1) % len(q)] - m)
            A = np.linalg.norm(n) / 2; R = np.linalg.norm(q - m, axis=1).mean(); n = n / max(2 * A, 1e-15); info.append(dict(c=c, path=path, k=k, q=q, m=m, n=n, R=R, flat=np.abs((q - m) @ n).max() < .08 * R + 1e-4 and A > .3 * R * R, count=len(l)))
    done = set()
    def zipped(p, q):
        """A strip between two rings, whichever number of corners each has."""
        A, B = p['q'], q['q'][::-1]; s = int(np.argmin(np.linalg.norm(B - A[0], axis=1))); B = np.roll(B, -s, 0); i = j = 0
        while i < len(A) or j < len(B):
            a0, b0 = A[i % len(A)], B[j % len(B)]; a1, b1 = A[(i + 1) % len(A)], B[(j + 1) % len(B)]
            if j >= len(B) or (i < len(A) and np.linalg.norm(a1 - b0) <= np.linalg.norm(b1 - a0)): face([a1, a0, b0], p['k']); i += 1
            else: face([a0, b0, b1], p['k']); j += 1
    # An outer and an inner skin that end side by side: the rim between them.
    for i, p in enumerate(info):
        if i in done or not p['flat'] or not rims_too: continue
        best = None
        for j, q in enumerate(info):
            if j <= i or j in done or q['c'] == p['c'] or not q['flat'] or p['n'] @ q['n'] > -.9: continue
            gap = np.linalg.norm(p['m'] - q['m']) + abs(p['R'] - q['R'])
            if gap < .28 * max(p['R'], q['R']) and (best is None or gap < best[0]): best = (gap, j)
        if best: zipped(p, info[best[1]]); done |= {i, best[1]}; rims += 1
    left = defaultdict(list)
    for i, p in enumerate(info):
        if i not in done: left[p['c']].append(p)
    for c, l in left.items():
        ks = faces[c]; m0 = np.mean([p['m'] for p in l], 0); vol = volume(ks, m0); size = max(np.ptp(P[[v for k in ks for v in a.F[k]]], axis=0))
        area = sum(np.linalg.norm(np.cross(P[a.F[k][1]] - P[a.F[k][0]], P[a.F[k][-1]] - P[a.F[k][0]])) for k in ks)
        hoop = len(l) == 2 and np.linalg.norm(l[0]['m'] - l[1]['m']) < .4 * min(l[0]['R'], l[1]['R'])  # a band, or a sheet with a hole in it
        if not hoop and all(p['flat'] for p in l) and vol > 2e-4 * area * size:  # its outside is its outside: shut the ends
            for p in l:
                q = p['q'][::-1]
                if len(q) <= 4: face(q, p['k'])
                else: [face([p['m'], q[i], q[(i + 1) % len(q)]], p['k']) for i in range(len(q))]
                caps += 1
            continue
        # A sheet: a second side behind it, and an edge all round.
        N = defaultdict(lambda: np.zeros(3))
        for k in ks:
            f = a.F[k]; q = P[f]; n = sum(np.cross(q[i] - q[0], q[i + 1] - q[0]) for i in range(1, len(q) - 1))
            for v in f: N[int(w[v])] += n
        back = {v: pos(v) - n / max(np.linalg.norm(n), 1e-15) * THIN for v, n in N.items()}
        for k in list(ks):
            f = a.F[k][::-1]; b = len(a.P)
            for v in f: a.P.append(tuple(back[int(w[v])])); a.Cv.append(a.Cv[v])
            a.F.append(list(range(b, b + len(f)))); a.FM.append(a.FM[k]); a.N.append([tuple(-x for x in n) for n in a.N[k][::-1]]); a.UV.append(a.UV[k][::-1])
        for p in l:
            for u, v in zip(p['path'], p['path'][1:] + p['path'][:1]): face([pos(v), pos(u), back[u], back[v]], p['k'])
        sheets += 1
    return (caps, rims, sheets)
