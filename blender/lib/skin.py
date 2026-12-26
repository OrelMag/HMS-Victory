"""How the one body of a man follows his bones. Every kit is drawn once, by figure() (figure.py), standing with his arms held out (REST);
here each point of him is tied to the bones near it, and the page bends him from there (src/skin.js, which has the same list of bones).
Besides the bones of a skeleton there are helpers, which keep the cloth full: at a shoulder and a hip one that swings with the limb but does
not turn about it, and one half way; at an elbow and a knee one that bends half as far as the joint."""
import math
import numpy as np
from mathutils import Vector
SIDE = ('swing', 'half', 'uarm', 'elbow', 'farm', 'f1', 'f2', 'f3', 'thumb', 'hip', 'thigh', 'knee', 'shin', 'foot', 'toe')
BONES = ['pelvis', 'chest', 'head'] + [f'{b}{i}' for i in (0, 1) for b in SIDE]
B = {n: i for i, n in enumerate(BONES)}
A_ = math.radians(40)  # how far out he holds his arms
REST = dict(pelvis=(0, .92, 0), lean=0, hands=[(.03, 1.365 - .55 * math.cos(A_), s * (.182 + .55 * math.sin(A_))) for s in (1, -1)], feet=[(.0, .07, .185), (.0, .07, -.185)], head=(0, 0), side=0, twist=0, elbow=((-1, -.3, 0), (-1, -.3, 0)), knee=((1, .15, 0), (1, .15, 0)), toes=((1, 0, .12), (1, 0, -.12)))
CURL = (.38, .42, .26)  # a hand at rest: how far each joint of the fingers is bent (radians)
FIST = (.2, 1.42, 1.12)
KNUCKLE = (.066, .022); PHALANX = (.036, .026, .021)  # (along the hand, out of its back), and the lengths of a finger
# What the page may colour or leave out by itself, man by man.
ZONE = dict(none=0, skin=1, hair=2, top=3, legs=4, kerch=5, hat=6, queue=7, tails=8, sat=9, lid=10, whisker=11)
OF = {'skin': 1, 'hair': 2, 'hairf': 2, 'shirt': 3, 'coat': 3, 'kerch': 5}
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def ramp(x, knots):
    """Shares of len(knots) things along x, each whole at its own knot."""
    x = np.asarray(x, float); W = np.zeros((len(x), len(knots))); k = np.array(knots); x = np.clip(x, k[0], k[-1]); i = np.clip(np.searchsorted(k, x) - 1, 0, len(k) - 2)
    t = (x - k[i]) / (k[i + 1] - k[i]); t = t * t * (3 - 2 * t); r = np.arange(len(x)); W[r, i] = 1 - t; W[r, i + 1] += t; return W

class Skeleton:
    def __init__(s, hips, legs, sho, arms, neck, pinned=False):
        s.pinned = pinned  # his right sleeve is empty, and pinned to his breast
        V = lambda q: np.array(q, float); s.hip = [V(q) for q in hips]; s.leg = [(V(k), V(f)) for k, f in legs]; s.sho = [V(q) for q in sho]; s.arm = [(V(e), V(h)) for e, h in arms]; s.neck = V(neck)
    def limb(s, P, i, arm):
        """How far along a limb each point lies (from its root), and how far from its axis."""
        a = s.sho[i] if arm else s.hip[i]; j, e = s.arm[i] if arm else s.leg[i]; L1 = np.linalg.norm(j - a); d1 = (j - a) / L1; L2 = np.linalg.norm(e - j); d2 = (e - j) / L2
        t1 = (P - a) @ d1; t2 = (P - j) @ d2; m = (d1 + d2) / np.linalg.norm(d1 + d2); low = (P - j) @ m > 0; return np.where(low, L1 + t2, t1), np.where(low, np.linalg.norm(P - j - t2[:, None] * d2, axis=1), np.linalg.norm(P - a - t1[:, None] * d1, axis=1)), L1
    def arms(s, P, W, i, share, wide=.05):
        t, _, L = s.limb(P, i, True); R = ramp(t, (.03, L * .5, L * .8, L - wide, L, L + wide)); n = lambda b: B[f'{b}{i}']
        for b, k in (('swing', 0), ('half', 1), ('uarm', 2), ('uarm', 3), ('elbow', 4), ('farm', 5)): W[:, n(b)] += share * R[:, k]
    def legs(s, P, W, i, share, wide=.065):
        t, _, L = s.limb(P, i, False); R = ramp(t, (.06, L * .5, L - wide, L, L + wide)); n = lambda b: B[f'{b}{i}']
        for b, k in (('hip', 0), ('thigh', 1), ('thigh', 2), ('knee', 3), ('shin', 4)): W[:, n(b)] += share * R[:, k]
    def trunk(s, P, W, share):
        up = ss(.95, 1.19, P[:, 1]); W[:, 0] += share * (1 - up); W[:, 1] += share * up
    def lower(s, P, between=.022):
        W = np.zeros((len(P), len(BONES))); y0 = s.hip[0][1]; leg = ss(-.085, .075, y0 - P[:, 1] + .12 * (np.abs(P[:, 2]) - .092)); right = ss(-between, between, P[:, 2])
        for i, q in ((0, right), (1, 1 - right)): s.legs(P, W, i, leg * q)
        s.trunk(P, W, 1 - leg); return W
    def upper(s, P):
        W = np.zeros((len(P), len(BONES))); left = np.ones(len(P))
        for i, z in ((1, -1),) if s.pinned else ((0, 1), (1, -1)):
            d = P - s.sho[i]; out = d @ np.array((0, -.35, .94 * z)); _, r, _ = s.limb(P, i, True); q = ss(-.045, .075, out) * (1 - ss(.074, .118, r)); s.arms(P, W, i, q); left = left - q
        left = np.clip(left, 0, 1); low = P[:, 1] < s.hip[0][1] + .1; L = s.lower(P); W2 = np.zeros_like(W); s.trunk(P, W2, 1.); return W + left[:, None] * np.where(low[:, None], L, W2)  # (his jacket goes with the trousers under it)
    def tails(s, P, sat=False):
        W = np.zeros((len(P), len(BONES))); y0 = s.hip[0][1]; leg = 0 if sat else .5 * ss(-.05, .4, y0 - P[:, 1]); right = ss(-.08, .08, P[:, 2]); W[:, B['hip0']] = leg * right; W[:, B['hip1']] = leg * (1 - right); s.trunk(P, W, 1 - leg); return W
    def apron(s, P):
        """It lies on his thighs and goes with them, and between them is stretched from one to the other."""
        return s.lower(P, .085)

def smooth(W, F, n, P, k=6):
    """Shares evened out over the cloth (corners that lie on one spot count as one)."""
    _, w = np.unique(np.round(P / 2e-5).astype(np.int64), axis=0, return_inverse=True); w = w.reshape(-1); m = w.max() + 1; E = set()
    for f in F:
        for a, b in zip(f, f[1:] + f[:1]): a, b = int(w[a]), int(w[b]); a != b and E.add((min(a, b), max(a, b)))
    E = np.array(list(E)); X = np.zeros((m, W.shape[1])); X[w] = W; c = np.zeros(m); np.add.at(c, E[:, 0], 1); np.add.at(c, E[:, 1], 1)
    for _ in range(k): S = np.zeros_like(X); np.add.at(S, E[:, 0], X[E[:, 1]]); np.add.at(S, E[:, 1], X[E[:, 0]]); X = .5 * X + .5 * S / np.maximum(c, 1)[:, None]
    return X[w]

def near(Q, P, W, k=4):
    """Shares taken over from the nearest points of what lies underneath."""
    out = np.zeros((len(Q), W.shape[1]))
    for i in range(0, len(Q), 256):
        d = np.linalg.norm(Q[i:i + 256, None] - P[None], axis=2); j = np.argpartition(d, k, axis=1)[:, :k]; q = 1 / (np.take_along_axis(d, j, 1) + 1e-4) ** 2; out[i:i + 256] = np.einsum('ij,ijk->ik', q / q.sum(1, keepdims=True), W[j])
    return out

def tie(a, K):
    """Four bones and their shares for every point of the asset a, by the tag it was drawn with (Asset.bind), and its zone."""
    P = np.array(a.P); n = len(P); tags = np.array(a.Bn + ['+'] * (n - len(a.Bn)), dtype=object); W = np.zeros((n, len(BONES)))
    faces = {t: [] for t in set(tags)}
    for f in a.F: faces[tags[f[0]]].append(f)
    def fill(t, w):
        ix = np.nonzero(tags == t)[0]
        if len(ix): W[ix] = w(P[ix], ix)
    def cloth(fn, t):
        def g(p, ix): back = {int(v): k for k, v in enumerate(ix)}; return smooth(fn(p), [[back[v] for v in f] for f in faces[t]], len(ix), p)
        return g
    def fingers(i):
        def g(p, ix):
            w = np.zeros((len(p), len(BONES))); m = np.linalg.inv(np.array(a.hands[str(i)])); q = (np.c_[p, np.ones(len(p))] @ m.T)[:, :3]; x, y = q[:, 0], q[:, 1]
            c, s_ = math.cos(CURL[0]), math.sin(CURL[0]); u = (x - KNUCKLE[0]) * c - (q[:, 2] - KNUCKLE[1]) * s_; R = ramp(u, (-.009, .007, PHALANX[0] - .007, PHALANX[0] + .007, PHALANX[0] + PHALANX[1] - .008, PHALANX[0] + PHALANX[1] + .004))
            th = ss(.034, .046, y + .25 * np.clip(x - .02, 0, .03)) * ss(.008, .03, x) * a.isthumb(q)
            for b, k in (('farm', 0), ('f1', 1), ('f1', 2), ('f2', 3), ('f2', 4), ('f3', 5)): w[:, B[f'{b}{i}']] += R[:, k] * (1 - th)
            w[:, B[f'thumb{i}']] += th; return w
        return g
    fill('lower', cloth(K.lower, 'lower')); fill('upper', cloth(K.upper, 'upper'))
    for t, on in (('on_upper', 'upper'), ('on_lower', 'lower')):
        k = np.nonzero(tags == on)[0]; len(k) and fill(t, lambda p, ix: near(p, P[k], W[k]))
    fill('tails', lambda p, ix: K.tails(p)); fill('sat', lambda p, ix: K.tails(p, True)); fill('apron', lambda p, ix: K.apron(p))
    for i in (0, 1):
        def farm(p, ix): w = np.zeros((len(p), len(BONES))); K.arms(p, w, i, 1.); return w
        def shin(p, ix): w = np.zeros((len(p), len(BONES))); K.legs(p, w, i, 1.); return w
        def foot(p, ix): w = np.zeros((len(p), len(BONES))); t = ss(.07, .105, p[:, 0]); up = ss(.075, .115, p[:, 1]); w[:, B[f'toe{i}']] = t; w[:, B[f'foot{i}']] = (1 - t) * (1 - up); w[:, B[f'shin{i}']] = (1 - t) * up; return w
        fill(f'farm{i}', farm); fill(f'shin{i}', shin); fill(f'foot{i}', foot); fill(f'hand{i}', fingers(i))
    def neck(p, ix): w = np.zeros((len(p), len(BONES))); t = ss(K.neck[1] - .045, K.neck[1] + .05, p[:, 1]); w[:, 2] = t; w[:, 1] = 1 - t; return w
    fill('neck', neck)
    for t in faces:
        if t.startswith('='): fill(t, lambda p, ix: np.eye(len(BONES))[[B[t[1:]]] * len(p)])
    ix = np.nonzero(tags == '+')[0]; k = np.nonzero(tags != '+')[0]
    if len(ix): W[ix] = near(P[ix], P[k], W[k], 1)
    lost = [t for t in faces if W[tags == t].sum() < 1e-6]; assert not lost, (a.name, 'tied to nothing', lost)
    j = np.argsort(-W, 1)[:, :4]; w = np.take_along_axis(W, j, 1); w = np.round(w / w.sum(1, keepdims=True) * 255); w[:, 0] += 255 - w.sum(1)
    j = np.where(w > 0, j, j[:, :1]); z = np.zeros(n, int); given = a.Zn + [None] * (n - len(a.Zn)); known = P[:len(a.Zn)]
    for i in range(len(a.Zn), n): given[i] = a.Zn[int(np.argmin(((known - P[i]) ** 2).sum(1)))]
    for f, m in zip(a.F, a.FM):
        for v in f: z[v] = given[v] if given[v] is not None else OF.get(m, 0)
    a.skin = np.c_[j, w[:, :3], z].astype('u1')
