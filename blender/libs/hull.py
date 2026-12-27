"""The hull in place: planking with real gunports, the inner skin, wales, rails, nettings, head,
stern, quarter galleries. Meshes named *_tex take the page's painted textures (uv 0..1)."""
from lib.kit import *
from lib.ship import *
from lib.figure import headskin, complexion, facex
ip = dict(inplace=True); A = Asset
HD = C['HEAD_DOOR']; ports = portList(); XL, XR = -28.45, 25.7; GA = C['GALLERY']; GD = GA['door']
# --- a grid whose lines run along every port edge
rowset = {round(DECK[t['deck']] + t['cy'] + s * t['h'] / 2, 4) for t in TIERS for s in (1, -1)} | {DECK['upper'], DECK['qd'], .6, .3, BEAK_Y, round(BEAK_Y + HD['h'], 4)} | {round(DECK[n] + GD[k], 4) for n in GA['decks'] for k in ('lo', 'hi')} | {1.55, 1.7, 1.85, 2.0, 2.15}  # (the last: round the turn of the counter)
def fill(v, step):
    v = sorted(v); out = []
    for a_, b_ in zip(v, v[1:]): n = max(1, math.ceil((b_ - a_) / step - 1e-6)); out += [a_ + (b_ - a_) * i / n for i in range(n)]
    return out + [v[-1]]
hsr = fill(rowset, .5); HS_TOP = hsr[-1]
cols = {round(p['x'] + s * p['tier']['w'] / 2, 4) for p in ports for s in (1, -1)} | {XL, XR, QD_FWD, FC_AFT} | {round(v, 4) for k in ('hance', 'fore', 'poopHance') for v in C['RAILS'][k]} | {GD['x'] + s * GD['w'] / 2 for s in (1, -1)}
xc = fill([x for x in cols if XL <= x <= XR], .9)
NE = 20; NB, NT = 26, 7  # columns at each end; rows below and above the ports
def height(x, j):
    if j < NB: return lerp(KEEL + .001, .3 + sheer(x), (j / NB) ** 1.15)
    j -= NB; low = DECK['qd']; top = railTop(x) - sheer(x); k = 1 if top > HS_TOP + .1 else (top - .1 - low) / (HS_TOP - low)  # in the waist, where the side is lower, the rows over the quarterdeck lie closer
    f = lambda q: q if q < low else low + (q - low) * k
    return sheer(x) + (f(hsr[j]) if j < len(hsr) else lerp(f(HS_TOP), top, (j - len(hsr) + 1) / NT))
def column(X, h):
    """Where a column that stands at X among the ports runs at height h: under them, those at either end gather to the sternpost and the stem."""
    if X < -25.2: return -25.2 + (X + 25.2) * min(1, (-25.8 - xStern(h)) / 3.25)
    if X > 22: return 22 + (X - 22) * min(1, (xBow(h) - 22.9) / 6.05)
    return X
NJ = NB + len(hsr) + NT; NI = len(xc) + 2 * NE; NB1 = 2; IB = NE + len(xc) + NB1 - 1; JB = NB + min(range(len(hsr)), key=lambda q: abs(hsr[q] - BEAK_Y))  # (IB, JB: the column and the row where the beakhead is cut out)
def point(i, j):
    if NE <= i < NE + len(xc):
        x = xc[i - NE]
        for _ in range(8): h = height(x, j); x = column(xc[i - NE], h)
        return x, h, halfBreadth(x, h)
    if i >= NE:  # the bow: columns up to the beakhead bulkhead stand upright, those before it gather to the stem
        k = i - NE - len(xc) + 1; x0 = lambda h: column(XR, h); bx = lambda h: min(BEAK['x'], lerp(x0(h), xBow(h), .62)); x = BEAK['x']
        for _ in range(9): h = height(x, j); x = lerp(x0(h), bx(h), k / NB1) if k <= NB1 else lerp(bx(h), xBow(h), math.sin((k - NB1) / (NE - NB1) * pi / 2))
        return x, h, halfBreadthRaw(min(x, xBow(h)), h)
    s = math.sin((NE - i) / NE * pi / 2); x = XL
    for _ in range(12): h = height(x, j); x = lerp(column(XL, h), xStern(h), s)
    return x, h, halfBreadthRaw(max(x, xStern(h) + 1e-6), h)
G = [[point(i, j) for i in range(NI)] for j in range(NJ)]
for r in G: r[NI - 5:-1] = [(x, y, max(z, .012)) for x, y, z in r[NI - 5:-1]]; r[-1] = (*r[-1][:2], 0.); r[0] = (*r[0][:2], r[0][2] if r[0][2] > .012 else 0.)  # both sides meet on the stem and the sternpost,
G[0] = [(x, y, 0.) for x, y, z in G[0]]  # and along the keel
def isport(i, j):
    """A gunport here, or the door of a quarter gallery?"""
    a_, b_ = G[j][i], G[j + 1][i + 1]; cx = (a_[0] + b_[0]) / 2; hs = (a_[1] + b_[1]) / 2 - sheer(cx)
    if abs(cx - GD['x']) < GD['w'] / 2 and any(GD['lo'] < hs - DECK[n] < GD['hi'] for n in GA['decks']): return True
    return any(abs(cx - p['x']) < p['tier']['w'] / 2 and abs(hs - DECK[p['tier']['deck']] - p['tier']['cy']) < p['tier']['h'] / 2 for p in ports) and XL < cx < XR
PORT = [[isport(i, j) for i in range(NI - 1)] for j in range(NJ - 1)]
def weather(x, h): return h > (deckY('upper', x) if QD_FWD < x < FC_AFT else deckY('poop', x) if x < POOP_FWD else deckY('qd', x)) - .02
def shell(name, pts, keep, mat, flip, uv=True, smooth=50):
    a = A(name, FREE, ao=False, **ip); k = NI
    for s in (1, -1):
        vs = [(p[0], p[1], p[2] * s) for r in pts for p in r]; fs = [[j * k + i, j * k + i + 1, (j + 1) * k + i + 1, (j + 1) * k + i] for j in range(NJ - 1) for i in range(NI - 1) if keep(i, j) and not (i >= IB and j >= JB)]
        fs = [f for f in fs if len({vs[v] for v in f}) > 2]
        if (s < 0) != flip: fs = [f[::-1] for f in fs]
        a.part(vs, fs, mat, uv=[(texU(v[0]), texV(v[0], v[1])) for v in vs] if uv else None, smooth=smooth, tone=1)
    return a
shell('hull_outer_tex', G, lambda i, j: not PORT[j][i], 'plain', False)
IN = [[(lambda x, z: (x, p[1], z))(*inward(p[0], p[1])) for p in r] for r in G]
for r in IN: r[-1] = (*r[-1][:2], 0.)
FLOOR = C['FLOOR_TOP']  # the floor timbers: solid from the keel up to here
for i in range(NI):
    k = next(j for j in range(NJ) if G[j][i][1] >= FLOOR); x, y, z = IN[k][i]
    for j in range(k): IN[j][i] = (x, y, z * j / k)
# the beakhead: its deck, and the bulkhead abaft it, 15 cm thick
for i in range(IB, NI): IN[JB][i] = (IN[JB][i][0], IN[JB][i][1] - .12, IN[JB][i][2])
for j in range(JB, NJ): IN[j][IB] = (BEAK['x'] - .15, IN[j][IB][1], IN[j][IB][2])
mid = lambda i, j: ((G[j][i][0] + G[j][i + 1][0]) / 2, (G[j][i][1] + G[j + 1][i][1]) / 2)
shell('hull_inner_tex', IN, lambda i, j: not PORT[j][i] and not weather(*mid(i, j)), 'plain', True)
shell('hull_bulwark', IN, lambda i, j: not PORT[j][i] and weather(*mid(i, j)), 'ochre', True, uv=False)
# the edges that make one solid of the two skins: round every port, and along the top of the side
a = A('hull_ports', FREE, ao=False, **ip)
def edge(i0, j0, i1, j1, into, mat, tone):
    for s in (1, -1):
        q = [V(p[0], p[1], p[2] * s) for p in (G[j0][i0], G[j1][i1], IN[j1][i1], IN[j0][i0])]; f = [0, 1, 2, 3]; c = V(*into[:2], into[2] * s)
        if Vector(newell(np.array(q))).dot(c - sum(q, V(0, 0, 0)) / 4) < 0: f = f[::-1]
        a.part(q, [f], mat, tone=tone)
for j in range(NJ - 1):
    for i in range(NI - 1):
        if not PORT[j][i]: continue
        c = sum((V(*p) for p in (G[j][i], G[j + 1][i + 1], IN[j][i], IN[j + 1][i + 1])), V(0, 0, 0)) / 4
        for di, dj, e in ((-1, 0, (i, j, i, j + 1)), (1, 0, (i + 1, j, i + 1, j + 1)), (0, -1, (i, j, i + 1, j)), (0, 1, (i, j + 1, i + 1, j + 1))):
            if not PORT[j + dj][i + di]: edge(*e, c, 'cream', .92)
for i in range(IB): p = IN[NJ - 1][i]; edge(i, NJ - 1, i + 1, NJ - 1, (p[0], p[1] + 5, p[2]), 'slate', 1)
def across(p, q, look, mat, n):
    """A face right across the ship between the points p and q of her side, and their fellows on the other."""
    (xa, ya, za), (xb, yb, zb) = p, q; Q = [[V(x, y, lerp(-z, z, k / n)) for k in range(n + 1)] for x, y, z in (p, q)]; fs = []
    for k in range(n):
        f = [Q[0][k], Q[0][k + 1], Q[1][k + 1], Q[1][k]]
        if zb < 1e-6: f = [Q[0][k], Q[0][k + 1], Q[1][0]]
        a.part(f, [list(range(len(f))) if Vector(newell(np.array(f))).dot(V(*look)) > 0 else list(range(len(f)))[::-1]], mat, tone=1)
# The beakhead bulkhead, with the doorways to the head through it. Its rows, its cap and the edges of the decks it stands on all break at
# the jambs of the doors, so that every edge meets one of the same length.
JT = NB + min(range(len(hsr)), key=lambda q: abs(hsr[q] - BEAK_Y - HD['h'])); JAMB = [HD['z'] - HD['w'] / 2, HD['z'] + HD['w'] / 2]
def face(q, look, mat): a.part(q, [list(range(len(q))) if Vector(newell(np.array(q))).dot(V(*look)) > 0 else list(range(len(q)))[::-1]], mat, tone=1)
def broken(p): return [V(p[0], p[1], z) for z in (-p[2], -JAMB[1], -JAMB[0], JAMB[0], JAMB[1], p[2])]
for R_, look, mat in ((G, 1, 'scrub'), (IN, -1, 'cream')):
    face(broken(R_[JB][IB]) + [V(*R_[JB][IB + 1]), V(*R_[JB][IB + 1][:2], -R_[JB][IB + 1][2])], (0, look, 0), mat)
    for i in range(IB + 1, NI - 1): across(R_[JB][i], R_[JB][i + 1], (0, look, 0), mat, 1)
    for j in range(JB, NJ - 1):
        P_, Q_ = broken(R_[j][IB]), broken(R_[j + 1][IB])
        for k in range(5):
            if j < JT and k in (1, 3): continue
            face([P_[k], P_[k + 1], Q_[k + 1], Q_[k]], (look, 0, 0), 'ochre' if look > 0 or G[j][IB][1] >= deckY('qd', BEAK['x']) else 'cream')
P_, Q_ = broken(G[NJ - 1][IB]), broken(IN[NJ - 1][IB]); [face([P_[k], P_[k + 1], Q_[k + 1], Q_[k]], (0, 1, 0), 'slate') for k in range(5)]
for k in (1, 3):  # sill, head and jambs
    for j, up_ in ((JB, 1), (JT, -1)): P_, Q_ = broken(G[j][IB]), broken(IN[j][IB]); face([P_[k], P_[k + 1], Q_[k + 1], Q_[k]], (0, up_, 0), 'scrub' if up_ > 0 else 'ochre')
    for j in range(JB, JT):
        for e, w in ((k, 1), (k + 1, -1)): face([broken(G[j][IB])[e], broken(G[j + 1][IB])[e], broken(IN[j + 1][IB])[e], broken(IN[j][IB])[e]], (0, 0, w), 'ochre')
# moulding round the inside of the ports
for p in ports:
    t = p['tier']; w, h = t['w'] / 2, t['h'] / 2
    for s in (1, -1):
        R = []
        for dx, dy in ((-w, -h), (w, -h), (w, h), (-w, h)): x = p['x'] + dx; y = DECK[t['deck']] + t['cy'] + dy + sheer(x); ix, iz = inward(x, y); R.append(V(ix, y, s * iz))
        for i0, i1 in zip(R, R[1:] + R[:1]): d = (i1 - i0).normalized(); a.beam(i0 - d * .05, i1 + d * .05, .1, .05, 'ochre', up=(0, 0, 1), c=.008)
# wales, mouldings, rail cap
def strip(a, hsA, hsB, th, ch=.02, x0=None, x1=None):
    prof = [(hsA, 0), (hsA + ch, th), (hsB - ch, th), (hsB, 0)]; m = (hsA + hsB) / 2; xa, xb = max(xStern(q + sheer(-27.5)) for q in (hsA, hsB)) + .12, xBow(m) - .2; xa, xb = x0 or xa, x1 or xb; n = 110 if xb - xa > 20 else 8; prof = [(hsA, -.03)] + prof + [(hsB, -.03)]; prof.append(prof[0]); k = len(prof)
    for s in (1, -1):
        def f(i, j): x = lerp(xa, xb, .5 - .5 * math.cos(pi * i / (n - 1)) if False else i / (n - 1)); hs, o = prof[j]; h = hs + sheer(x); b = halfBreadth(x, h); return x, h, s * (b + o * min(1, b / 1.5) if b > .05 else 0)
        for i in (0, n - 1): q = [f(i, j) for j in range(k - 1)]; a.part(q, [list(range(k - 1)) if (s > 0) != (i > 0) else list(range(k - 1))[::-1]], 'plain', uv=[(texU(p[0]), texV(p[0], p[1])) for p in q], tone=1)
        a.grid(n, k, f, 'plain', uv=lambda i, j: (lambda p: (texU(p[0]), texV(p[0], p[1])))(f(i, j)), flip=s < 0, smooth=25, tone=1)
a = A('hull_wales_tex', FREE, ao=False, **ip); [strip(a, *q, x0=GA['x1'] - .2) for q in ((2.53, 3.22, .08), (4.54, 5.31, .07), )]; strip(a, DECK['qd'] + 1.03, DECK['qd'] + 1.1, .04, .01, x0=GA['x1'] - .2, x1=BEAK['x'] - .02); strip(a, .6, 1.1, .09)
def between(hs):
    """The stretches of a moulding hs over the sheer, broken where a gunport lies in its way."""
    cuts = sorted((p['x'] - p['tier']['w'] / 2 - .1, p['x'] + p['tier']['w'] / 2 + .1) for p in portList() if abs(p['y'] - sheer(p['x']) - hs) < p['tier']['h'] / 2 + .05); q = [GA['x1'] - .3] + [v for c in cuts for v in c] + [BEAK['x'] - .02]
    return [(u, v) for u, v in zip(q[::2], q[1::2]) if v - u > .05]
a = A('hull_trim', FREE, ao=False, **ip); top = [G[NJ - 1][i] for i in range(IB + 1) if G[NJ - 1][i][2] > .5]
for s in (1, -1): a.loft([[(x, y - .02, s * (z + .06)), (x, y + .07, s * (z + .05)), (x, y + .07, s * (z - SKIN - .04)), (x, y - .02, s * (z - SKIN - .05))] for x, y, z in top], 'slate', smooth=30); [a.tube([(x, sheer(x) + hs, s * (halfBreadth(x, sheer(x) + hs) + .012)) for x in np.linspace(xa, xb, max(2, round((xb - xa) / .6)))], .035, 'ochre', 4) for hs in (8.12,) for xa, xb in between(hs)]
ex = -1.6  # (between the ports of all three decks) the way up her side: moulded steps from the water to the gangway, between fenders, with man-ropes from the rail
for s in (1, -1):
    tp = railTop(ex) - .25; h = .75
    while h < tp: a.box(.62, .09, .16, ex, h, s * (halfBreadth(ex, h) + .11), 'slate' if not any(p_ < h - sheer(ex) < q_ for p_, q_ in C['BANDS']) else 'ochre', c=.02); h += .3
    [a.tube([(ex + dx, h, s * (halfBreadth(ex + dx, h) + .1)) for h in np.linspace(.55, tp + .1, 34)], .075, 'slate', 6) for dx in (-.46, .46)]
    for dx in (-.34, .34): a.tube([(ex + dx, tp + .2, s * (halfBreadth(ex, tp) + .06)), (ex + dx, tp - .6, s * (halfBreadth(ex, tp - .6) + .26)), (ex + dx * 1.05, 4.6, s * (halfBreadth(ex, 4.6) + .26)), (ex + dx * 1.05, 2.4, s * (halfBreadth(ex, 2.4) + .26)), (ex + dx, .9, s * (halfBreadth(ex, .9) + .24))], .018, 'rope', 6, res=5); a.ball(.04, ex + dx, .88, s * (halfBreadth(ex, .9) + .24), 'rope', 9, 7); a.torus(.045, .012, ex + dx, tp + .22, s * (halfBreadth(ex, tp) + .05), 'iron', 12, 6, axis='x')
# hammock nettings: iron cranes, and (by day) rolled hammocks shoulder to shoulder in them
a = A('hull_nettings', FREE, ao=False, **ip); ham = A('hull_hammocks', FREE, ao=False, **ip)
for s in (1, -1):
    x = -25
    while x < 25:
        y = railTop(x) + .08; z = halfBreadth(x, y) - SKIN / 2
        if abs(x - ex) > .55: ham.lathe([(0, 0), (.115, .01), (.13, .12), (.125, .36), (.09, .47), (0, .5)], 7, x, y + ham.r.uniform(-.02, .03), s * z + ham.r.uniform(-.015, .015), ham.r.choice(('canvas', 'canvas', 'canvasd', 'linen')), smooth=80, rx=ham.r.uniform(-.08, .08), rz=ham.r.uniform(-.08, .08))
        x += .245
    for x0 in np.arange(-25.1, 25.3, 1.4):
        y = railTop(x0) + .06; z = halfBreadth(x0, y) - SKIN / 2; a.tube([(x0, y + .5, s * (z + .19)), (x0, y + .05, s * (z + .17)), (x0, y, s * z), (x0, y + .05, s * (z - .17)), (x0, y + .5, s * (z - .19))], .016, 'iron', 4)
        for hh in (.18, .34, .5):
            x1 = x0 + 1.4
            if x1 > 25.2: continue
            y1 = railTop(x1) + .06; z1 = halfBreadth(x1, y1) - SKIN / 2; [a.rod((x0, y + hh, s * (z + o)), (x1, y1 + hh, s * (z1 + o)), .009, mat='rope', seg=3, caps=False) for o in (.185, -.185)]
# keel, stem, rudder with its irons
a = A('hull_keel_tex', FREE, ao=False, **ip); P_ = 'plain'
a.tube([(xBow(h) + .06, h, 0) for h in np.linspace(KEEL - .1, BEAK_Y + sheer(29.3) + .1, 34)], .26, P_, 12, tone=1)
XK = np.linspace(xStern(KEEL) - .1, 24.9, 40)  # the keel, tapering to either end, with its false keel below
kw = lambda x: .24 - .05 * max(0, abs(x) - 14) / 11
a.loft([[(x, KEEL + .2, -kw(x)), (x, KEEL + .2, kw(x)), (x, KEEL - .32, kw(x)), (x, KEEL - .34, kw(x) - .02), (x, KEEL - .34, -kw(x) + .02), (x, KEEL - .32, -kw(x))][::-1] for x in XK], P_, smooth=20, tone=1); a.box(XK[-1] - XK[0] - .5, .11, .4, (XK[0] + XK[-1]) / 2, KEEL - .395, 0, P_, c=.015, tone=1)
a.extrude([(xStern(KEEL) + .34, KEEL), (xStern(WING - .2) + .34, WING - .1), (xStern(WING - .2) - .05, WING - .2), (xStern(KEEL) - .05, KEEL)], .38, mat=P_, c=.02, tone=1)  # the sternpost
# Her rudder, a model of its own, for it turns (src/steering.js). Stepped where it narrows; bearded, that is cut away to an edge at the pintles,
# so that it can go hard over. Its stock goes up through the helm port to the tiller in the gunroom, its head stands in the wardroom.
a = A('rudder_tex', FREE, ao=False, **ip); PX = lambda y: C['POST_FOOT'] - C['POST_RAKE'] * (y - KEEL) - .097
a.loft([[(PX(y) + .02, y, -.03), (PX(y) + .02, y, .03), (PX(y) - .16, y, .17), (PX(y) - w + .03, y, .15), (PX(y) - w, y, .12), (PX(y) - w, y, -.12), (PX(y) - w + .03, y, -.15), (PX(y) - .16, y, -.17)] for y, w in
    ((KEEL - .1, 1.6), (KEEL + .15, 1.65), (-2.6, 1.4), (-2.4, 1.22), (.2, 1.02), (.45, .7), (1.5, .62), (2.2, .56), (3.0, .5), (4.72, .46))], P_, smooth=20, tone=1)
a = A('hull_keel', FREE, **ip)
rd = A('rudder', FREE, **ip)
for y in (3.12, 3.56, 4.5): rd.box(.55, .1, .37, PX(y) - .29, y, 0, 'iron', c=.012)  # hoops round its head, above and below the tiller
for s in (1, -1): rd.torus(.07, .02, PX(.62) - .42, .62, s * .19, 'iron', 14, 7, axis='z')  # the rings of the rudder chains
for y in (KEEL + .8, -4.7, -3.4, -1.9, -.5, .9):  # its irons: gudgeons strapped forward along her run, pintles on the rudder
    x = xStern(y); w = {True: 1.3, False: .72}[y < .2]
    rd.box(w - .13, .15, .4, x - .165 - w / 2, y, 0, 'brass', c=.012, tone=.3); rd.box(.2, .15, .13, x - .15, y, 0, 'brass', c=.012, tone=.3); a.box(.4, .15, .44, x + .1, y - .16, 0, 'brass', c=.012, tone=.3); rd.cyl(.07, .34, PX(y - .08), y - .08, 0, 'brass', seg=12, tone=.35)
    for s in (1, -1):
        if y > 0: break  # (there the wales are in the way)
        L = np.linspace(x + .08, x + 1.75, 9); up_ = lambda q: y - .16 + .16 * (q - x) / 1.75
        a.loft([[(q, up_(q) - .075, s * (max(.19, halfBreadth(q, up_(q) - .075)) - .02)), (q, up_(q) - .075, s * (max(.2, halfBreadth(q, up_(q) - .075)) + .022)), (q, up_(q) + .075, s * (max(.2, halfBreadth(q, up_(q) + .075)) + .022)), (q, up_(q) + .075, s * (max(.19, halfBreadth(q, up_(q) + .075)) - .02))][::s] for q in L], 'brass', smooth=30, tone=.3)
        for q in L[1::2]: a.ball(.022, q, up_(q), s * (max(.2, halfBreadth(q, up_(q))) + .024), 'brass', 8, 5, tone=.4)
        for q in (.25, .6, 1.05): 
            if q < w: rd.ball(.022, x - .1 - q, y, s * .2, 'brass', 8, 5, tone=.4)
a = A('rudder_coat', FREE, aod=.4, **ip)  # tarred canvas, nailed round the helm port and to the rudder: it keeps the sea out and gives as she turns (src/steering.js)
CT = [(-.54, 2.45), (-.57, 2.72), (-.56, 3.0), (0, 3.03), (.56, 3.0), (.57, 2.72), (.54, 2.45), (.3, 2.42), (-.3, 2.42)]; lo = [(-.24, -.5), (-.24, -.68), (-.16, -.8), (0, -.84), (.16, -.8), (.24, -.68), (.24, -.5), (.22, -.1), (-.22, -.1)]; n = 9
def coat(f, d):
    r = []
    for (z, h), (lz, lx) in zip(CT, lo):
        p = V((sternX(z, h) if h > 2.46 else sternX(z, h) - .02) - .012 - d, h, z); q = V(PX(1.9) + lx, 1.9 + .06 * abs(lz), lz); m = p.lerp(q, f); b = math.sin(f * pi) * .035; m += V(-b, b * .3, b * (z > .1) - b * (z < -.1)); r.append(m + V(-d, 0, d * (z > .1) - d * (z < -.1)))
    return r
R0 = [coat(f, .0) for f in np.linspace(0, 1, n)]; R1 = [coat(f, .018) for f in np.linspace(0, 1, n)]
a.loft(R0 + R1[::-1] + [R0[0]], 'slate', caps=False, smooth=70)
# --- the head: knee, cheeks, rails and gratings before the beakhead bulkhead
fx, fy = 34.85, deckY('upper', 30) + 2.3; yU = BEAK_Y + sheer(29); BX = BEAK['x']
def bez(p, q, r, n=8): return [((1 - t) ** 2 * p[0] + 2 * t * (1 - t) * q[0] + t * t * r[0], (1 - t) ** 2 * p[1] + 2 * t * (1 - t) * q[1] + t * t * r[1]) for t in np.linspace(0, 1, n + 1)[1:]]
def volute(a, c, u, v, R=.3, turns=1.6, r=.045, tail=0, mat='gold'):
    c, u, v = V(*c), V(*u), V(*v); n = 26; a.tube([c + u * (math.cos(q * turns * TAU) * R * (1 - .82 * q) - tail * (1 - q) ** 3) + v * (math.sin(q * turns * TAU) * R * (1 - .82 * q)) for q in np.linspace(0, 1, n)], [r * (1 - .55 * q) for q in np.linspace(0, 1, n)], mat, 6)
def leaf(a, L=.4, w=.13, mat='gold', curl=.3): a.loft([[(-w * k * .5, y * L, curl * L * y * y), (-w * k * .2, y * L, curl * L * y * y + .03 * k), (0, y * L, curl * L * y * y + .012), (w * k * .2, y * L, curl * L * y * y + .03 * k), (w * k * .5, y * L, curl * L * y * y), (0, y * L, curl * L * y * y - .015)] for y, k in ((0, .5), (.25, 1), (.5, .95), (.75, .6), (1, .08))], mat)
# the knee of the head: one deep timber from the keel to the figure's feet, thinner toward its fore edge; hollowed out above, between the stem and
# the figure, so that it curves up to it like a horn (figure 5 of the museum's conservation plan; that timber is of 1922-65, made to look as in 1805)
FRONT = [(KEEL - .34, 24.95), (-6.0, 26.1), (-4.6, 27.35), (-2.8, 28.55), (-1, 29.45), (.06, 30.11), (1.2, 30.97), (2.17, 32.05), (3.09, 33.22), (4.06, 34.15), (4.97, 34.68), (6.12, 34.97), (7.2, 35.05), (7.8, 34.95), (fy + .06, 34.8)]
kf = lambda h: float(np.interp(h, SPY, SPX)); _s = spline([V(x, h, 0) for h, x in FRONT], 6); SPY, SPX = [p.y for p in _s], [p.x for p in _s]
TOP0 = yU + .02; kb = lambda h: xBow(max(h, KEEL)) - .12  # its after edge, on the stem
HOLLOW = [(4.33, 29.95), (4.37, 30.3), (4.63, 31.2), (5.14, 32.11), (5.77, 32.91), (6.8, 33.31), (7.66, 33.48), (8.23, 33.71), (fy + .06, 33.95)]; kh_ = lambda h: float(np.interp(h, *zip(*HOLLOW)))  # and above the hollow
ktop = lambda x: float(np.interp(x, [p[1] for p in HOLLOW], [p[0] for p in HOLLOW]))
kt = lambda x, h: lerp(.25, .14, clamp01((x - 29.2) / 5))  # half its thickness
a = next(q for q in ASSETS if q.name == 'hull_keel_tex')
for hs_, kb0, kf0 in (({FRONT[0][0], KEEL, 4.4}, kb, kf), ({4.33, 4.45, fy + .06}, kh_, kf), ({4.3, 6.1}, kb, lambda h: float(np.interp(h, (4.3, 4.6, 5.8, 6.1), (30.1, 29.8, 29.68, 29.4))))):  # up to the hollow; before it, to the figure; and abaft it, up the stem
  rows = []
  for h in fill(hs_, .45 if kb0 is kb else .2):
    b, f = kb0(h), kf0(h); m = lerp(b, f, .55); rows.append([(b, h, -kt(b, h)), (m, h, -kt(m, h) - .006), (f - .05, h, -kt(f, h)), (f, h, -kt(f, h) * .6), (f, h, kt(f, h) * .6), (f - .05, h, kt(f, h)), (m, h, kt(m, h) + .006), (b, h, kt(b, h))])
  a.loft(rows, 'plain', smooth=30, tone=1)
a = A('hull_head', FREE, aod=1.0, **ip)
def cheek(pts, off): return [V(p.x, p.y, max(kt(p.x, p.y) + off, halfBreadth(min(p.x, xBow(p.y) - .002), p.y) + off if p.x < xBow(p.y) else 0)) for p in spline([V(*p, 0) for p in pts], 7)]
LOW = [(27.0, 2.12), (28.2, 2.12), (29.1, 2.14), (30.2, 2.18), (31.2, 2.27), (32.3, 2.8), (33.3, 3.8), (33.95, 5.2), (34.25, 6.6), (34.35, 7.7)]
UPP = [(27.0, 3.42), (28.2, 3.36), (29.15, 3.28), (30.2, 3.22), (31.2, 3.22), (32.2, 3.8), (33.1, 4.9), (33.55, 6.3), (33.78, 7.6), (33.98, 8.15)]
def strake(q, w, h, mat, bead=True):
    """A moulded rail along q (its far side is the mirror image), w deep and h high, with a gilt bead."""
    for s in (1, -1):
        P = [V(p.x, p.y, p.z * s) for p in q]; a.loft([[(p.x, p.y - h / 2, p.z - s * w * .5), (p.x, p.y - h / 2, p.z + s * w * .35), (p.x, p.y - h * .18, p.z + s * w * .5), (p.x, p.y + h * .3, p.z + s * w * .5), (p.x, p.y + h / 2, p.z + s * w * .3), (p.x, p.y + h / 2, p.z - s * w * .5)][::s] for p in P], mat, smooth=40)
        if bead: a.tube([p + V(0, h * .06, s * w * .5) for p in P], .022, 'gold', 6)
for q in (LOW, UPP): strake(cheek(q, .06), .16, .2, 'ochre')
lo_, up_ = cheek(LOW, .02), cheek(UPP, .02); n = len(lo_)
for s in (1, -1):  # the trailboard between them, with its running vine
    a.loft([[(lo_[i].x, lo_[i].y, s * (lo_[i].z - .03)), (lo_[i].x, lo_[i].y, s * (lo_[i].z + .015)), (up_[i].x, up_[i].y, s * (up_[i].z + .015)), (up_[i].x, up_[i].y, s * (up_[i].z - .03))][::s] for i in range(n) if min(lo_[i].x, up_[i].x) > 29.12], 'slate', smooth=40)
    mid_ = [(lo_[i] + up_[i]) / 2 for i in range(n)]; I = [i for i in range(n) if mid_[i].x > 29.6]; vine = []
    for j, i in enumerate(I): t = (mid_[min(i + 1, n - 1)] - mid_[i - 1]).normalized(); nn = V(-t.y, t.x, 0); g = (up_[i] - lo_[i]).length; vine.append(V(*(mid_[i] + nn * .17 * g * math.sin(j * .75)).to_tuple()[:2], s * (mid_[i].z + .04)))
    a.tube(vine, .026, 'gold', 7, res=2)
    for j, i in enumerate(I[1:-1:3]): t = (mid_[i + 1] - mid_[i - 1]).normalized(); g = (up_[i] - lo_[i]).length; volute(a, (mid_[i].x, mid_[i].y, s * (mid_[i].z + .045)), tuple(t * (1 if j % 2 else -1)), (-t.y, t.x, 0), .24 * g, 1.5, .03, .1); [a.use(leaf, mid_[i].x + .3 * g * math.cos(w), mid_[i].y + .3 * g * math.sin(w), s * (mid_[i].z + .04), rz=w - pi / 2, L=.24 * g, w=.12 * g, ry=0 if s > 0 else pi) for w in (.8, 2.6, 4.6)]
hawse = [(28.0, 1.9)]
# head rails, from the corners of the bulkhead down and out to the figure
off_ = lambda p, o: V(p.x, p.y, max(p.z, halfBreadthRaw(min(p.x, xBow(p.y) - .002), p.y) + o if p.x < xBow(p.y) and p.y < BEAK_Y + sheer(p.x) + .15 else 0))
ZB_ = halfBreadthRaw(BX, 8.8); R3 = [[(BX + .03, 9.02, ZB_ + .02), (27.9, 8.15, 3.5), (29.2, 7.5, 2.7), (30.6, 7.28, 1.85), (31.9, 7.65, 1.0), (32.7, 8.3, .46), (33.05, 8.95, .3)],
    [(BX + .03, 7.75, ZB_ + .12), (27.9, 7.25, 3.45), (29.2, 6.85, 2.6), (30.6, 6.75, 1.68), (31.8, 7.15, .9), (32.55, 7.8, .42), (32.9, 8.4, .26)],
    [(BX + .03, 6.75, ZB_ + .22), (27.9, 6.4, 3.4), (29.2, 6.14, 2.45), (30.6, 6.2, 1.5), (31.7, 6.65, .78), (32.4, 7.3, .38), (32.75, 7.9, .24)]]
OUT = lambda x: x + 1.5 * clamp01((x - 29.3) / 3.75)  # (drawn out to the figure)
RL = [[off_(p, .1) for p in spline([V(OUT(p[0]), *p[1:]) for p in q], 6)] for q in R3]
strake(RL[0], .2, .24, 'ochre'); strake(RL[1], .14, .16, 'ochre'); strake(RL[2], .14, .16, 'ochre')
for s in (1, -1):
    volute(a, (34.5, 8.98, s * .33), (-1, 0, 0), (0, .95, .25 * s), .17, 1.4, .05)
    for i in range(8, len(RL[0]) - 5, 5):  # head timbers, from the knee up through the rails
        t, m, b = (RL[k][i] for k in range(3)); x = b.x + .1; y = min(b.y - .25, ktop(x) - .16) if x > 29.3 else b.y - .3; z = kt(x, y) + .02 if x > 29.3 else halfBreadth(min(x, xBow(y) - .01), y) + .02
        a.tube([(t.x, t.y + .02, s * (t.z - .03)), (m.x, m.y, s * (m.z - .03)), (b.x, b.y, s * (b.z - .03)), (x, y, s * z)], [.075, .078, .08, .07], 'slate', 8, res=4, flat=.8, up=(1, 0, 0))
    # gratings between the rails and the knee, on beams; and the men's seats of ease, three a side along the rail, each open to the sea below
    P = [p for p in RL[2] if 29.15 < p.x < 32.0]; yg = lambda x: yU + .05 + .55 * clamp01((x - 29.2) / 3); railZ = lambda x: float(np.interp(x, [p.x for p in RL[2]], [p.z for p in RL[2]])); SEATS = []
    for xr in (29.28, 30.05, 31.12):
        m = (railZ(xr + .15) - railZ(xr - .15)) / .3; l = math.hypot(1, m); SEATS.append((xr + m / l * .37, railZ(xr) - .37 / l, math.atan(-m)))  # square to the rail, a hand's breadth inside it
    def drop(x, z):
        """Is this in the way of what falls from a seat?"""
        return any(abs((x - q) * math.cos(w) - (z - r) * math.sin(w)) < .2 and abs((x - q) * math.sin(w) + (z - r) * math.cos(w)) < .2 for q, r, w in SEATS)
    def runs(p, q, n=60):
        """The parts of a bar from p to q that keep clear of the drops."""
        out, on = [], None; at_ = lambda i: (lerp(p[0], q[0], i / n), lerp(p[1], q[1], i / n))
        for i in range(n + 1):
            if not drop(*at_(i)): on = i if on is None else on
            elif on is not None: out.append((at_(on), at_(i - 1))); on = None
        return [(u, v) for u, v in out + ([(at_(on), q)] if on is not None else []) if math.dist(u, v) > .06]
    for x in np.arange(29.3, 31.9, .11): w = railZ(x) - .06; z0 = 0; w > z0 + .1 and [a.box(.05, .05, v[1] - u[1], x, yg(x), s * (u[1] + v[1]) / 2, 'oak', c=.005) for u, v in runs((x, z0), (x, w))]
    for z in np.arange(.32, 2.3, .11): X = [x for x in np.arange(29.3, 31.9, .11) if railZ(x) - .1 > z]; len(X) > 2 and [a.beam((u[0], yg(u[0]) - .012, s * z), (v[0], yg(v[0]) - .012, s * z), .045, .045, 'oak', c=.004) for u, v in runs((X[0], z), (X[-1], z))]
    for x in (29.45, 30.25, 31.3): w = railZ(x); a.beam((x, yg(x) - .1, 0), (x, yg(x) - .1, s * (w + .02)), .14, .12, 'oak', c=.012)
    for q, r, w in SEATS:
        y0 = max(yg(q), BEAK_Y + sheer(q)) + .025; h = .42; sq = lambda e, y: [(e, y, e), (-e, y, e), (-e, y, -e), (e, y, -e)]
        with a.at(q, y0, s * r, ry=w * s):
            a.loft([sq(e, y) for e, y in ((.225, 0), (.225, h - .04), (.198, h - .04), (.198, 0), (.225, 0))], 'oak', caps=False, smooth=20)  # the box, of inch board
            [a.box(.05, h - .05, .05, u * .172, (h - .05) / 2, v * .172, 'oak', c=.006) for u in (1, -1) for v in (1, -1)]
            n = 32; cir = lambda R, y: [(R * math.cos(t), y, R * math.sin(t) * 1.12) for t in np.linspace(0, TAU, n, endpoint=False)]
            brd = lambda e, y: [(e * max(-1, min(1, 1.42 * math.cos(t))), y, e * max(-1, min(1, 1.42 * math.sin(t)))) for t in np.linspace(0, TAU, n, endpoint=False)]
            a.loft([brd(.262, h - .04), brd(.268, h - .012), brd(.258, h), cir(.135, h), cir(.122, h - .014), cir(.122, h - .04), brd(.262, h - .04)], 'scrub', caps=False, smooth=30)  # the seat, its hole rounded off
            a.loft([sq(e, y) for e, y in ((.165, -.62), (.165, h - .06), (.142, h - .06), (.142, -.62), (.165, -.62))], 'old', caps=False, smooth=20)  # the trunk under it, carried down clear of the gratings
            [a.box(.35, .03, .02, 0, y, v * .172, 'iron', c=.004) for y in (-.5, -.14) for v in (1, -1)]; [a.box(.02, .03, .35, v * .172, y, 0, 'iron', c=.004) for y in (-.5, -.14) for v in (1, -1)]
    # the roundhouses, a closet at each end of the bulkhead
    zr = ZB_ - .98; yb = BEAK_Y + sheer(BX) - .02
    with a.at(BX - .02, 0, s * zr): hr = lambda r: [(r * math.cos(w), r * math.sin(w)) for w in np.linspace(-pi / 2, pi / 2, 19)]; a.loft([[(x, yb + h, z) for x, z in hr(r)] for r, h in ((.56, 0), (.56, 1.86), (.62, 1.9), (.62, 1.97), (.5, 2.12), (.26, 2.24), (.05, 2.27))], 'ochre', smooth=40); [a.loft([[(x, yb + h + d, z) for x, z in hr(r)] for r, d in ((.54, 0), (.59, .015), (.59, .065), (.54, .08))], 'gold', smooth=30) for h in (.02, 1.02)]; [a.box(.03, .5, .2, .56 * math.cos(w), yb + 1.42, .56 * math.sin(w), 'slate', ry=-w, c=.006) for w in (-.6, .6)]
    # the frames of the doors from the upper deck out to the head (the leaves: libs/structure.py)
    [a.box(.09, 1.76, .09, BX + .03, yb + .87, s * (1.52 + d), 'ochre', c=.012) for d in (-.43, .43)]; a.box(.1, .1, .98, BX + .03, yb + 1.75, s * 1.52, 'ochre', c=.012)
yb = BEAK_Y + sheer(BX); yd = deckY('qd', BX); yr = railTop(BX); W = ZB_ - .1
for y, r, m in ((yd - .06, .07, 'gold'), (yr - .16, .05, 'gold')): [a.tube([(BX + .02, y, s * .62), (BX + .02, y, s * W)], r, m, 8) for s in (1, -1)]
for s in (1, -1):  # an arcade across the forecastle bulwark
    N = 5; z0, z1 = .72, W - .06; dw = (z1 - z0) / N
    for k in range(N):
        zc = z0 + dw * (k + .5); hw = dw * .34; ya, yt = yd + .1, yr - .32 - hw; ring = [(-hw, ya), (hw, ya)] + [(hw * math.cos(t), yt + hw * math.sin(t)) for t in np.linspace(0, pi, 11)]; a.extrude(ring, .035, BX + .015, 0, s * zc, 'blue', ry=pi / 2, c=.004)
        a.tube([(BX + .035, y, s * zc + x) for x, y in ring[1:]] + [(BX + .035, ya, s * zc - hw)], .026, 'gold', 6)
    for k in range(N + 1): z = z0 + dw * k; a.box(.07, yr - yd - .2, .1, BX + .025, (yr + yd) / 2, s * z, 'ochre', c=.012)
    a.box(.4, .13, W - .6, BX - .06, yr + .03, s * (W + .62) / 2, 'slate', c=.025)  # the rail
    s > 0 and a.box(.4, .13, 1.24, BX - .06, yr + .03, 0, 'slate', c=.025)
    kh = 1.35; a.extrude([(-.2, yb - .1), (.2, yb - .1), (.2, yr + .1), (.12, yr + .32), (-.12, yr + .32), (-.2, yr + .1)], .3, BX + .19, 0, s * .66, 'slate', ry=pi / 2, c=.03)  # a knighthead on each side of the bowsprit
# gammoning: the bowsprit lashed down to the knee
bs = RIG['bowsprit']; th = math.radians(bs['steeve'])
for d in (10.1, 11.5):
    for k in range(7):
        q = d + k * .075; c = V(bs['x'] + q * math.cos(th), bs['y'] + q * math.sin(th), 0); r = .47 - .0062 * q + .03; x1 = 29.67 + (d - 10.1) * .857 + k * .07; yk = np.interp(x1, [29.88, 31.08], [3.6, 3.92]);  # (the slots where that plan has them)
        up = V(-math.sin(th), math.cos(th), 0)
        a.tube([c + up * (r * math.cos(w)) + V(0, 0, r * math.sin(w)) for w in np.linspace(-2.0, 2.0, 13)], .03, 'tar', 6)
        for s in (1, -1): a.rod(c + up * (r * math.cos(2.0)) + V(0, 0, s * r * math.sin(2.0)), (x1, yk, s * (kt(x1, yk) + .015)), .03, mat='tar', seg=6)
    for s in (1, -1): a.box(.62, .1, .03, x1 - .2, yk - .02, s * (kt(x1, yk) + .005), 'ink', c=.01)
# eyebolts and plates where her head rigging is set up
for y in (2.4, 3.6):
    x = kf(y); print('EYEBOLT', y, round(x + .05, 3)); a.torus(.085, .028, x + .05, y, 0, 'iron', 16, 8, axis='z')
    for s in (1, -1): a.box(.62, .16, .03, x - .28, y, s * (kt(x, y) + .012), 'iron', c=.01); [a.ball(.026, x - q, y, s * (kt(x, y) + .028), 'iron', 8, 5) for q in (.12, .3, .48)]
for s in (1, -1):
    for x, y in ((26.3, 5.3), (25.5, 5.3), (26.6, deckY('qd', 26.6) - .6)):
        n = V(halfBreadth(x - .05, y) - halfBreadth(x + .05, y), 0, s * .1).normalized(); p = V(x, y, s * halfBreadth(x, y))
        with a.mat(Matrix.Translation(p) @ V(0, 1, 0).rotation_difference(n).to_matrix().to_4x4()): a.cyl(.12, .04, 0, .015, 0, 'iron', seg=16, c=.01); a.torus(.075, .022, 0, .09, 0, 'iron', 14, 7, axis='x')
    # the catheads with their sheaves and carved faces
    x, y = 25.6, deckY('qd', 25.6) + .55; z = halfBreadth(x, y) - .4; p, q = V(x - .6, y, s * (z - .6)), V(x + 1.4, y + .25, s * (z + 1.9)); a.beam(p, q, .42, .42, 'slate', c=.03); d = (q - p).normalized(); a.beam(q - d * .5, q - d * .06, .48, .48, 'iron', c=.02)
    with a.mat(Matrix.Translation(q + d * .02) @ V(0, 0, 1).rotation_difference(d).to_matrix().to_4x4()): a.ball(.17, 0, 0, 0, 'gold', 10, 6, s=(1, 1, .45)); [a.ball(.055, .19 * math.cos(t), .19 * math.sin(t), -.01, 'gold', 6, 4) for t in np.arange(0, 6.2, .7)]; [a.ball(.02, sx * .06, .05, .07, 'ink', 5, 4) for sx in (1, -1)]
    for z in (2.3, 1.45):  # hawse holes, on the lower deck: the cables inside are in touches.py
        x = side_x(z, HAWSE_Y); y = HAWSE_Y; n = V(halfBreadth(x - .05, y) - halfBreadth(x + .05, y), 0, s * .1).normalized()
        with a.mat(Matrix.Translation((x, y, s * z)) @ V(0, 1, 0).rotation_difference(n).to_matrix().to_4x4()): a.lathe([(.17, .08), (.26, .06), (.3, 0), (.3, -.05)], 14, mat='lead', smooth=60); a.cyl(.17, .02, 0, .045, 0, 'ink', seg=14)
# --- figurehead: the royal arms, crowned, between two cherubs
F = T(fx + .08, fy - .75, 0, rz=-.28) @ Matrix.Scale(.8, 4); S = 1.45  # (its crown comes close under the bowsprit)
def shield(a, w, top, waist, bot, d): return [(-w, top), (-w, waist)] + bez((-w, waist), (-w, bot * .74), (0, bot)) + bez((0, bot), (w, bot * .74), (w, waist)) + [(w, top)]
def shieldtex(name, m, w, top, waist, bot, d, uvf):
    a = A(name, FREE, ao=False, **ip)
    with a.mat(m): p = shield(a, w, top, waist, bot, d); n = len(p); c = (0, (top + bot) / 2); vs = [(d, y, -x) for x, y in p] + [(d + .06, c[1], 0)]; a.part(vs, [[(i + 1) % n, i, n][::-1] for i in range(n)], 'plain', uv=[uvf(-v[2], v[1]) for v in vs], smooth=60, tone=1)
    return p
shieldtex('fig_shield_tex', F @ T(.25, .9, 0, s=S), .58, .73, -.1, -.92, .16, lambda x, y: ((-x + .66) / 1.32 if False else (x + .66) / 1.32, (y + 1.0) / 1.8))
a = A('figurehead', FREE, aod=.6, **ip)
def cherub(t, s):
    B = lambda r, x, y, z, k=(1, 1, 1): t.ball(r, x, y, z, 'skin', 14, 10, s=k)
    B(.17, .0, .09, 0, (.86, 1.25, .98)); B(.15, .035, .02, 0, (1, .9, 1)); B(.165, .0, -.12, 0, (.98, .85, 1.12)); [B(.105, -.055, -.15, q * .075, (1, 1, .9)) for q in (1, -1)]; [B(.06, .085, .2, q * .06, (.7, .8, 1)) for q in (1, -1)]; t.tube([(.0, .24, 0), (.02, .33, 0), (.03, .4, 0)], [.1, .07, .066], 'skin', 12, res=3)
    t.tube([(.0, .27, -.08 * s), (.03, .27, -.17 * s), (.13, .31, -.28 * s), (.19, .46, -.41 * s)], [.07, .068, .054, .036], 'skin', 11, res=4); B(.044, .2, .5, -.44 * s, (.8, 1.2, .9)); t.tube([(.0, .26, .08 * s), (.03, .22, .17 * s), (.13, .07, .24 * s), (.25, .0, .19 * s)], [.07, .068, .054, .036], 'skin', 11, res=4); B(.044, .28, -.01, .175 * s, (1.2, .9, .9))
    for q, P in ((-1, [(.02, -.17, -.085 * s), (.15, -.32, -.11 * s), (.13, -.45, -.125 * s), (.06, -.58, -.135 * s), (.05, -.67, -.14 * s)]), (1, [(.02, -.17, .085 * s), (.22, -.25, .12 * s), (.26, -.37, .14 * s), (.18, -.5, .155 * s), (.17, -.58, .16 * s)])): t.tube(P, [.105, .092, .066, .064, .04], 'skin', 12, res=4); f = V(*P[-1]); B(.045, f.x + .045, f.y - .035, f.z, (1.6, .7, .95))
CH = dict(nose=.62, jaw=.96, cheek=1.7, brow=.4)
def cherubhead(a, s):
    """A child's round head with gilded curls."""
    P, f = headskin('cherub', CH); sq = lambda p: V((p[0] + .008) * 1.52, (p[1] - .12) * 1.22 + .12 * 1.1, p[2] * 1.56); a.part([tuple(sq(p)) for p in P], f, 'skin', smooth=85, tone=1.12, colf=lambda p: tuple(c * (1.03, .98, .95)[k] for k, c in enumerate(complexion(V(p.x / 1.52 - .008, (p.y - .132) / 1.22 + .12, p.z / 1.56)))))
    for q in (1, -1): e = sq((facex(.1135, q * .031, CH) - .0062, .1135, q * .031)); a.ball(.0205, *e, 'eye', 9, 7); a.ball(.0105, e.x + .0145, e.y, e.z + q * .0012, 'iris', 8, 5, s=(.6, 1, 1)); a.ball(.0225, e.x - .001, e.y + .0005, e.z, 'skin', 9, 5, s=(1, 1, 1.12), bot=.5, tone=1.0, rz=.4)
    for k in range(64):  # curls
        u = 1 - 1.25 * (k + .5) / 64; t = k * 2.39996; c = math.sqrt(1 - u * u); d = V(c * math.cos(t) * .150 - .012, u * .142 + .168, c * math.sin(t) * .142)
        if d.x > .075 and d.y < .225: continue
        n = (d - V(0, .15, 0)).normalized(); u_ = n.orthogonal().normalized(); w_ = n.cross(u_); o = k * 1.7; a.tube([d + (u_ * math.cos(q + o) + w_ * math.sin(q + o)) * (.024 * (1 - q / 11)) + n * (.004 + q * .0021) for q in np.linspace(0, 8.4, 13)], [.007, .0105, .011, .011, .0105, .01, .009, .008, .004], 'gold', 6, up=n)
with a.mat(F):
    with a.at(.25, .9, 0, s=S): a.extrude(shield(a, .6, .75, -.1, -.95, .16), .16, .08, 0, 0, 'gold', ry=pi / 2, c=.03); 
    with a.at(.15, .95, 0, s=S):
        a.torus(.82, .075, 0, 0, 0, 'bluec', 34, 8, axis='x', s=(1, 1.18, 1)); a.torus(.9, .03, .01, 0, 0, 'gold', 34, 5, axis='x', s=(1, 1.17, 1)); a.box(.06, .16, .2, .06, -.96, .18, 'gold', c=.02)
        for k in range(18):
            t = k / 18 * TAU
            if abs(math.cos(t)) > .8: continue  # the cherubs stand here
            a.use(leaf, -.02, math.sin(t) * 1.02, math.cos(t) * .9, rx=pi / 2 - t if False else -(t - pi / 2), ry=0, L=.34, w=.17) if False else a.mat(T(-.02, math.sin(t) * 1.02, math.cos(t) * .88) @ Matrix.Rotation(pi / 2 - t, 4, 'X') @ rot(0, pi / 2, 0)).__enter__() and (leaf(a, .36, .18), a.stack.pop())
    with a.at(.2, 2.15, 0, s=S):
        a.lathe([(.35, -.15), (.4, -.12), (.38, -.04), (.42, .02), (.4, .06), (.43, .12)], 18, mat='gold', smooth=50); [a.torus(.36, .04, 0, .12, 0, 'gold', 14, 6, axis='z', arc=pi, ry=q) for q in (0, pi / 2)]; a.ball(.33, 0, .1, 0, 'red', 12, 6, bot=.5); a.ball(.1, 0, .54, 0, 'gold', 9, 7); a.box(.05, .22, .05, 0, .73, 0, 'gold', c=.01); a.box(.05, .05, .16, 0, .75, 0, 'gold', c=.01)
        [a.ball(.04, .42 * math.cos(t), .0, .42 * math.sin(t), 'linen' if i % 2 else 'scarlet', 6, 5) for i, t in enumerate(np.arange(0, 6.2, .52))]; [a.use(leaf, .4 * math.cos(t), .1, .4 * math.sin(t), ry=-t + pi / 2, L=.18, w=.12, curl=.1) for t in np.arange(0, 6.2, .785)]
    for s in (1, -1):
        with a.at(0, 1.05, s * 1.55, s=S * 1.1):
            a.fuse(lambda t: cherub(t, s), 'skin', .0165, .3, 3, tone=1.08)
            with a.at(.03, .37, 0, ry=s * -.35, rz=-.06): cherubhead(a, s)
            bone = spline([(-.05, .22, s * .05), (-.13, .33, s * .11), (-.2, .5, s * .2), (-.21, .6, s * .33), (-.19, .6, s * .46)], 5); a.tube(bone, [.045, .055, .05, .042, .025], 'gold', 9)  # the wing springs from the shoulder blade
            for L in range(3):  # three rows of feathers, longest outside
                for k in range(13 - 2 * L):
                    b = bone[min(len(bone) - 1, 3 + round(k * 1.35))]; q = .95 - .115 * k - .1 * L; ln = (.5 + .16 * math.sin(k * .28)) * (1 - .3 * L); d = V(-.16 + .02 * L, -math.sin(q) * .9 - .1, s * math.cos(q) * .75 + s * .1).normalized(); o = V(-.012 + .02 * L, 0, 0)
                    a.tube([b + o, b + o + d * ln * .35, b + o + d * ln * .75, b + o + d * ln + V(-.015, -.012, 0)], [.022, .042, .04, .01], 'gold', 7, res=2, flat=.26, up=(1, 0, 0), tone=.9 + .08 * L)
            a.tube([(.12 + .1 * math.sin(q * 6), -.05 - q * .6, s * (.2 + .22 * q + .06 * math.cos(q * 7))) for q in np.linspace(0, 1, 11)] , [.03, .07, .08, .075, .09, .07, .08, .09, .08, .07, .03], 'bluec' if s > 0 else 'red', 7, flat=.35)
    volute(a, (.05, -.25, 0), (1, 0, 0), (0, 1, 0), .5, 1.7, .11, .3); [a.use(leaf, .1, -.35, s * .16, rz=-.5, ry=s * .8, L=.9, w=.3) for s in (1, -1)]
# --- the stern
H0, H1 = -2.4, 13.6; sW, sX = sternW, sternX; sI = lambda z, h: max(sX(z, h) + STERN, sX(z, h - .22))  # (sI: its inner face, as thick over the flat of the counter)
NK = 40
J0 = next(j for j in range(NJ) if G[j + 1][0][2] > 0); J1 = next(j for j in range(NJ) if IN[j + 1][0][2] > 0)
def sternface(k, j, within):
    """The outer face of the stern, or the inner one, whose edges are those of the ship's side."""
    x, h, w = (IN if within else G)[j][0]; q = k / (NK - 1) * 2 - 1; z = w * q
    return (x if not within or w == 0 else sI(z, h) + (x - sI(w, h)) * abs(q) ** 8, h, z) if within else (sX(z, h) if 0 < k < NK - 1 else x, h, z)
from mathutils.geometry import delaunay_2d_cdt
WINDOWS = [(z0, z1, t['lo'], t['hi']) for t in C['STERN_WINDOWS'] for z0, z1 in t['panes']]
HELM_PORT = (-.5, .5, 2.5, 2.96)  # through which the head of the rudder comes in
def outline(z0, z1, lo, hi): m, h = (z0 + z1) / 2, (lo + hi) / 2; return [(z0, lo), (m, lo), (z1, lo), (z1, h), (z1, hi), (m, hi), (z0, hi), (z0, h)]
def sternat(z, h, within):
    """The stern at z and h, between its edges."""
    R = IN if within else G; j = next(j for j in range(NJ - 1) if R[j + 1][0][1] >= h - 1e-9); (xa, ha, wa), (xb, hb, wb) = R[j][0], R[j + 1][0]; t = (h - ha) / (hb - ha); x, w = lerp(xa, xb, t), lerp(wa, wb, t)
    return V(sI(z, h) + (x - sI(w, h)) * abs(z / w) ** 8 if within else sX(z, h), h, z)
def sternskin(within, j0):
    """One face of the stern with its windows cut out: the points of the plain grid, but for those in or by a window."""
    pts, ix, P2 = [], {}, []
    def add(p):
        k = (round(p[2], 6), round(p[1], 6))
        if k not in ix: ix[k] = len(pts); pts.append(tuple(p)); P2.append(Vector((p[2], p[1])))
        return ix[k]
    col = [[add(sternface(k, j, within)) for j in range(j0, NJ)] for k in (0, NK - 1)]; top = [add(sternface(k, NJ - 1, within)) for k in range(NK)]
    for j in range(j0 + 1, NJ - 1):
        for k in range(1, NK - 1):
            p = sternface(k, j, within)
            if not any(z0 - .07 < p[2] < z1 + .07 and lo - .07 < p[1] < hi + .07 for z0, z1, lo, hi in WINDOWS + [HELM_PORT]): add(p)
    rings = [[add(sternat(z, h, within)) for z, h in outline(*w)] for w in WINDOWS + [HELM_PORT]]
    E = [e for r in rings + col for e in zip(r, r[1:])] + [(r[-1], r[0]) for r in rings] + list(zip(top, top[1:]))
    _, _, F, orig, _, _ = delaunay_2d_cdt(P2, E, [], 0, 1e-6); assert all(len(o) == 1 for o in orig), 'the windows cross the edge of the stern'
    H = [(pts[c][1], abs(pts[c][2])) for c in col[0]]; fs = []
    for f in F:
        f = [orig[v][0] for v in f]; z, h = (sum(pts[v][a] for v in f) / 3 for a in (2, 1)); a_, b_, c_ = (P2[v] for v in f); ar = (b_ - a_).cross(c_ - a_)
        if abs(ar) < 1e-7 or any(z0 < z < z1 and lo < h < hi for z0, z1, lo, hi in WINDOWS + [HELM_PORT]) or abs(z) > np.interp(h, [q[0] for q in H], [q[1] for q in H]): continue
        fs.append(f if (ar < 0) == within else f[::-1])  # outward is aft
    return pts, fs
for nm, fl, j0 in (('hull_stern_tex', False, J0), ('hull_stern_in_tex', True, J1)):
    a = A(nm, FREE, ao=False, **ip); vs, fs = sternskin(fl, j0); a.part(vs, fs, 'plain', uv=[(.5 + .5 * z / max(1e-6, sW(h), abs(z)), (h - H0) / (H1 - H0)) for x, h, z in vs], smooth=60, tone=1)
a = next(q for q in ASSETS if q.name == 'hull_ports'); q = [[sternface(k, NJ - 1, w) for k in range(NK)] for w in (False, True)]; a.grid(NK, 2, lambda k, j: q[j][k], 'slate', tone=1)
for w in WINDOWS + [HELM_PORT]:  # the jambs, sill and head of each window, and of the helm port
    r = outline(*w); c = V(0, (w[2] + w[3]) / 2, (w[0] + w[1]) / 2)
    for (z0, h0), (z1, h1) in zip(r, r[1:] + r[:1]):
        q = [sternat(z0, h0, False), sternat(z1, h1, False), sternat(z1, h1, True), sternat(z0, h0, True)]; n = Vector(newell(np.array(q))); m = sum(q, V(0, 0, 0)) / 4; f = [0, 1, 2, 3]
        a.part(q, [f if n.dot(V(m.x, c.y, c.z) - m) > 0 else f[::-1]], 'cream' if w in WINDOWS else 'slate', tone=1)
def onstern(z, h, out=.02):
    e = .05; dz = (sX(z + e, h) - sX(z - e, h)) / (2 * e); dh = (sX(z, h + e) - sX(z, h - e)) / (2 * e); n = V(-1, dh, dz).normalized(); r = V(0, 1, 0).cross(n).normalized(); u = n.cross(r); m = Matrix((r, u, n)).transposed().to_4x4(); m.translation = V(sX(z, h), h, z) + n * out; return m
s0 = sheer(C['STERN_AT']); dk = lambda n: DECK[n] + s0; PIER = C['STERN_PIER']; SASH = .07  # how deep the sashes stand in the wall
a = A('stern_glass', FREE, ao=False, **ip)
for z0, z1, lo, hi in WINDOWS: zs, hs = (z0, (z0 + z1) / 2, z1), (lo, hi); a.part([(sX(z, h) + SASH, h, z) for h in hs for z in zs], [[0, 1, 4, 3], [1, 2, 5, 4]], 'winglass', uv=[(z - z0, h - lo) for h in hs for z in zs], smooth=60, tone=1)
a = A('stern_carving', FREE, aod=.5, **ip)
for t in C['STERN_WINDOWS']:
    lo, hi, panes = t['lo'], t['hi'], t['panes']; hh = hi + .15 - lo
    for z in [panes[0][0] - PIER / 2] + [z1 + PIER / 2 for _, z1 in panes]:
        with a.mat(onstern(z, lo + hh / 2)): a.box(.17, hh, .09, 0, 0, .045, 'ochre', c=.012); a.box(.07, hh * .72, .02, 0, -.02, .095, 'gold', c=.006); a.ball(.045, 0, hh * .3, .1, 'gold', 7, 5, s=(1, 1.4, .6))
        with a.mat(onstern(z, hi + .12)): a.box(.26, .09, .13, 0, .02, .06, 'gold', c=.015); [volute(a, (q * .08, -.05, .1), (q, 0, 0), (0, 1, 0), .055, 1.4, .017) for q in (1, -1)]
        with a.mat(onstern(z, lo + .04)): a.box(.24, .09, .12, 0, 0, .055, 'gold', c=.012)
    for z0, z1 in panes:  # sashes in their openings, three lights by four, and a plain architrave in the cabin
        P = lambda z, h: V(sX(z, h) + SASH, h, z); bar = lambda p, q, w, d: a.beam(p, q, w, d, 'white', up=(1, 0, 0), c=.004); e = .025
        for z in (z0 + e, z1 - e): bar(P(z, lo), P(z, hi), .05, .07)
        for h in (lo + e, hi - e): bar(P(z0 + .05, h), P(z1 - .05, h), .05, .066)
        for k in (1, 2): z = lerp(z0 + .05, z1 - .05, k / 3); bar(P(z, lo + .05), P(z, hi - .05), .02, .04)
        for k in (1, 2, 3): h = lerp(lo + .05, hi - .05, k / 4); bar(P(z0 + .05, h), P(z1 - .05, h), .02, .036)
        I = lambda z, h: sternat(z, h, True) + V(.012, 0, 0)
        for z in (z0 - .035, z1 + .035): bar(I(z, lo - .07), I(z, hi + .07), .07, .03)
        for h in (lo - .035, hi + .035): bar(I(z0, h), I(z1, h), .07, .03 if h > lo else .09)
    for hr in (lo - .06, lo - .42): a.tube([(sX(z, hr) - .07, hr, z) for z in np.linspace(-sW(hr) + .15, sW(hr) - .15, 25)], .042, 'gold', 6)
    z = -sW(lo - .4) + .3; CHASE = [panes[k] for k in ((2, 6) if t['deck'] == 'middle' else (2, 4, 6))]
    for z0, z1 in CHASE:  # the lids of her stern chase ports, that let down under these windows (Goodwin; not in the middle of the middle deck, for the rudder's head)
        with a.mat(onstern((z0 + z1) / 2, lo - .24, .0)):
            w = z1 - z0 + .04; a.box(w, .27, .06, 0, 0, .03, 'ochre', c=.012); a.box(w - .14, .15, .02, 0, 0, .068, 'slate', c=.006)
            for q in (-.3, .3): a.box(.05, .25, .016, q * w, -.01, .082, 'iron', c=.004)
            a.torus(.035, .008, 0, .03, .095, 'iron', 12, 5)
    while z < sW(lo - .4) - .3:
        if any(z0 - .08 < z < z1 + .08 for z0, z1 in CHASE): z += .22; continue
        a.lathe([(.05, 0), (.05, .04), (.034, .06), (.058, .14), (.045, .22), (.028, .27), (.045, .3), (.045, .34)], 7, sX(z, lo - .4) - .07, lo - .4, z, 'gold', smooth=50); z += .22
    a.tube([(sX(z, hi + .3) - .05, hi + .3, z) for z in np.linspace(-sW(hi + .3) + .05, sW(hi + .3) - .05, 25)], .06, 'ochre', 6)
for s in (1, -1):  # and the two in the counter, by the guns of the gunroom, triced shut
    with a.mat(onstern(s * 2.1, 3.62, .0)):
        a.box(.98, .8, .055, 0, 0, .0275, 'slate', c=.012); [a.box(.07, .74, .02, q, -.0, .065, 'iron', c=.004) for q in (-.3, .3)]; [a.torus(.04, .009, q, -.3, .08, 'iron', 12, 5) for q in (-.3, .3)]
# taffrail: arms between lion and unicorn, Fame-like figures at the corners, garlands
hc = dk('poop') + .12; xs = sX(0, hc + .9); K = T(xs - .12, hc, 0, rz=.1); AR = .76  # (AR: the size of the arms)
shieldtex('stern_shield_tex', K @ T(0, .08, 0, s=AR) @ T(-.02, .85, 0, ry=pi), .43, .53, -.05, -.65, .1, lambda x, y: ((x + .49) / .98, (y + .72) / 1.31))
def beast(t, s, uni):
    t.tube([(0, .34, s * 1.12), (0, .66, s * .98), (-.02, .95, s * .8)], [.13, .16, .15], 'gold', 9, res=2); t.tube([(-.01, .4, s * 1.1), (-.1, .22, s * .96), (-.03, .06, s * 1.02), (-.08, .03, s * .92)], [.11, .07, .05, .04], 'gold', 7, res=2); t.tube([(.03, .38, s * 1.12), (.02, .2, s * 1.18), (.02, .04, s * 1.16), (0, .02, s * 1.06)], [.1, .065, .05, .04], 'gold', 7, res=2)
    t.tube([(-.04, 1.0, s * .76), (-.08, 1.02, s * .6), (-.06, 1.16, s * .47)], [.07, .05, .045], 'gold', 7, res=2); t.tube([(-.04, .86, s * .78), (-.1, .8, s * .62), (-.06, .72, s * .47)], [.07, .05, .045], 'gold', 7, res=2)
    if uni: t.tube([(-.02, .98, s * .82), (-.02, 1.2, s * .84), (-.02, 1.36, s * .78)], [.13, .09, .075], 'gold', 8, res=2); t.tube([(-.02, 1.4, s * .82), (-.03, 1.36, s * .66), (-.03, 1.28, s * .54)], [.08, .06, .042], 'gold', 8, res=2)
    else: t.ball(.15, -.02, 1.22, s * .8, 'gold', 10, 7); t.ball(.12, -.02, 1.32, s * .74, 'gold', 10, 7); t.ball(.065, -.03, 1.27, s * .62, 'gold', 8, 6, s=(1, .8, 1.2)); [t.ball(.055, -.02 + .08 * math.cos(q), 1.26 + .15 * math.sin(q * 1.7), s * (.84 + .06 * math.cos(q * 2)), 'gold', 6, 5) for q in np.arange(0, 6.2, .7)]
with a.mat(K @ T(0, .08, 0, s=AR)):
    with a.at(0, .85, 0): a.extrude([(x, y) for x, y in shield(a, .45, .55, -.05, -.68, .1)], .12, 0, 0, 0, 'gold', ry=-pi / 2, c=.035)
    a.lathe([(.26, 1.48), (.31, 1.52), (.28, 1.58), (.32, 1.68)], 16, mat='gold', smooth=50); [a.torus(.27, .035, 0, 1.66, 0, 'gold', 12, 5, axis='z', arc=pi, ry=q) for q in (0, pi / 2)]; a.ball(.24, 0, 1.64, 0, 'red', 10, 5, bot=.5); a.ball(.07, 0, 1.98, 0, 'gold', 8, 6)
    for s, uni in ((1, True), (-1, False)):
        a.fuse(lambda t: beast(t, s, uni), 'gold', .028, .5, 2); volute(a, (.0, .52, s * 1.32), (0, 0, s), (0, 1, 0), .16, 1.3, .028)
        if uni: a.rod((-.03, 1.42, .66), (-.05, 1.72, .5), .022, .003, 'gold', 6)
        else: a.lathe([(.08, 1.41), (.1, 1.5), (0, 1.47)], 8, -.02, 0, s * .75, 'gold')
with a.mat(K):
    for s in (1, -1):
        at = lambda z, y, o=.03: V(sX(z, hc + y) - sX(0, hc + .5) - o, y, z)
        def laid(p, v, L, w, tip=.3): v = Vector(v).normalized(); n = V(-1, 0, 0); m = Matrix((v.cross(n), v, n)).transposed().to_4x4(); m.translation = p; a.mat(m).__enter__(); leaf(a, L, w, curl=tip); a.stack.pop()
        for k in range(3):  # swags of oak leaf caught up on roses, with a scroll above each
            z0, z1 = s * (1.42 + k * 1.1), s * (2.52 + k * 1.1); zm = (z0 + z1) / 2; q = [at(lerp(z0, z1, t), .68 - .42 * (1 - (2 * t - 1) ** 2)) for t in np.linspace(0, 1, 15)]; a.tube(q, [.02, .035, .045, .055, .06, .065, .07, .07, .07, .065, .06, .055, .045, .035, .02], 'gold', 8)
            for i in range(1, 14): t = (q[i + 1] - q[i - 1]).normalized() * (1 if i < 7 else -1); [laid(q[i] - V(.03, 0, 0), t + V(0, e * .9, 0) * (1 if i != 7 else .3), .2, .1) for e in (1, -1)]
            [a.ball(.032, *(q[i] - V(.06, 0, 0)), 'gold', 8, 6) for i in (3, 5, 7, 9, 11)]; volute(a, at(zm - s * .16, .78), (0, 0, s), (0, 1, 0), .17, 1.5, .034, .2); volute(a, at(zm + s * .16, .78), (0, 0, -s), (0, 1, 0), .17, 1.5, .034, .2); laid(at(zm, .7), (0, 1, 0), .34, .17)
            for z in ((z0, z1) if k == 2 else (z0,)): p = at(z, .7, .05); [laid(p, (0, math.sin(t), math.cos(t)), .12, .1, .5) for t in np.arange(0, 6.2, TAU / 6)]; a.ball(.04, *(p - V(.03, 0, 0)), 'gold', 10, 7); [laid(at(z + e * .05, .62), (0, -1, e * .25), .36, .09, .15) for e in (1, -1)]
# --- quarter galleries: one with the stern, whose mouldings and windows run on round the corner
s0 = sheer(C['STERN_AT']); TIER = [(q['lo'], q['hi']) for q in C['STERN_WINDOWS']]; dp, WL = GA['out'], GA['wall']
hB, hT = DECK['middle'] + s0 - .12, TIER[2][1] + .2; hM, hD = hT + .5, hB - 1.7
aft = lambda h: xStern(h) - .014  # the after face lies in the plane of the stern, a shade proud of it
def fore(h): e = clamp01((h - hD) / (hB - hD)); return lerp(aft(h) + 1.5, GA['x1'] - GA['rake'] * (h - deckY('upper', GA['x1'])), math.sin(e * pi / 2) ** .8)
def env(h): return math.sin((h - hD) / (hB - hD) * pi / 2) ** 1.25 if h < hB else (max(0, 1 - ((h - hT) / (hM - hT)) ** 2)) ** .7 if h > hT else 1
def depth(x, h): f = fore(h); return dp * env(h) * math.sqrt(max(0, 1 - clamp01((x - f + GA['round']) / GA['round']) ** 2))
def surf(u, h, o=0):
    """u 0..1 along the gallery, from the stern forward; o: how far off its face."""
    x = lerp(aft(h) - o, fore(h) + o, u); return x, halfBreadth(max(x, xStern(h) + 1e-6), h) + depth(x, h) + o
LIT = [(.075, .29), (.345, .56), (.615, .83)]; BLIND = [(.302, .333), (.572, .603)]
Ts = fill({0., 1.} | {u for q in LIT for u in q} | {.9, .95, .975, .99}, .06); Hs = fill({hD, hB, hT, hM} | {h for q in TIER for h in q}, .16); within = lambda v, spans: any(p < v < q for p, q in spans)
a = A('gallery_tex', FREE, ao=False, **ip)
for s in (1, -1):
    P0, P1, UV_ = [], [], []; k = len(Ts) + 1
    for h in Hs:
        xa = aft(h); hb = halfBreadth(xStern(h) + 1e-6, h); row = [(xa, hb - .09)] + [surf(u, h) for u in Ts]
        for i, (x, z) in enumerate(row): P0.append((x, h, s * z)); P1.append((max(x, xa + WL), h, s * max(halfBreadth(max(x, xa + WL), h) - .03, z - (WL if i else 0)))); UV_.append((0 if i == 0 else Ts[i - 1], (h - hD) / (hM - hD)))
    fs = [[j * k + i, j * k + i + 1, (j + 1) * k + i + 1, (j + 1) * k + i] for j in range(len(Hs) - 1) for i in range(k - 1) if not (i and within((Ts[i - 1] + Ts[i]) / 2, LIT) and within((Hs[j] + Hs[j + 1]) / 2, TIER))]
    a.solid(P0, [f[::-1] for f in fs] if s < 0 else fs, P1, 'plain', uv=UV_, smooth=40, tone=1)
for s in (1, -1):
    for lo, hi in TIER:
        a = A('gallery_glass', FREE, ao=False, **ip) if (s, lo) == (1, TIER[0][0]) else A('gallery_blind_glass', FREE, ao=False, **ip) if (s, lo) == (1, TIER[2][0]) else next(q for q in ASSETS if q.name == ('gallery_blind_glass' if lo == TIER[2][0] else 'gallery_glass'))
        for u0, u1 in LIT: a.grid(5, 2, lambda i, j: (lambda p, h: (p[0], h, s * p[1]))(surf(lerp(u0, u1, i / 4), (lo, hi)[j], -.035), (lo, hi)[j]), 'winglass', uv=lambda i, j: ((u1 - u0) * 5.2 * i / 4, (hi - lo) * j), flip=s < 0, tone=1)
# the rooms within: floors and ceiling, the ship's side lined, the doors, a seat of ease aft and a washstand forward
x0, x1 = GA['x0'], GA['x1']; lining = A('gallery_lining', FREE, ao=False, **ip); a = A('gallery_room', FREE, aod=.6, **ip); out = lambda x, h: halfBreadth(x, h) + depth(x, h) - WL / 2
for s in (1, -1):
    slabs = [(lambda x, n=n: deckY(n, x) - .09, lambda x, n=n: deckY(n, x), 'scrub') for n in GA['decks']] + [(lambda x: DECK['qd'] + s0 - .02, lambda x: DECK['qd'] + s0 + .05, 'cream')]
    for y0, y1, m in slabs: X = np.linspace(aft(y0(-28)) + WL / 2, fore(y1(x1)) - .03, 27); a.loft([[(x, y0(x), s * (halfBreadth(x, y0(x)) - .02)), (x, y0(x), s * out(x, y1(x))), (x, y1(x), s * out(x, y1(x))), (x, y1(x), s * (halfBreadth(x, y1(x)) - .02))] for x in X], m, smooth=30)
    for n in GA['decks']:
        d0 = DECK[n]; XX = fill({-30.05, x1 - .1, GD['x'] - GD['w'] / 2, GD['x'] + GD['w'] / 2}, .4); HH = [d0, d0 + GD['lo'], d0 + .9, d0 + GD['hi'], d0 + 1.98]; k = len(XX)
        fs = [[j * k + i, j * k + i + 1, (j + 1) * k + i + 1, (j + 1) * k + i] for j in range(4) for i in range(k - 1) if not (abs((XX[i] + XX[i + 1]) / 2 - GD['x']) < GD['w'] / 2 and 0 < j < 3)]
        lx = lambda x, h: max(x, xStern(h + sheer(x)) + .05); lining.part([(lx(x, h), h + sheer(x), s * (halfBreadth(lx(x, h), h + sheer(x)) + .02)) for h in HH for x in XX], [f[::-1] for f in fs] if s < 0 else fs, 'cream', smooth=60)  # (a face only: seen from the ship there is nothing before the room)
        q = lambda x, h, o: (x, d0 + h + sheer(x), s * (halfBreadth(x, d0 + h + sheer(x)) + o)); dl, dr = GD['x'] - GD['w'] / 2, GD['x'] + GD['w'] / 2
        for o in (.03, -skin(GD['x'], d0 + .9 + sheer(GD['x'])) - .01):
            for x in (dl - .04, dr + .04): a.beam(q(x, GD['lo'] - .08, o), q(x, GD['hi'] + .08, o), .035, .08, 'white', up=(1, 0, 0), c=.006)
            for h in (GD['lo'] - .04, GD['hi'] + .04): a.beam(q(dl, h, o), q(dr, h, o), .035, .08, 'white', c=.006)
        def fitted(xa, xb, y0, y1, m, o=.0):
            """A block that fills the gallery from side to window between xa and xb."""
            v = np.linspace(xa, xb, 6); f = deckY(n, (xa + xb) / 2); ring = [(x, s * (halfBreadth(x, f + .3) + .02)) for x in v] + [(x, s * (out(x, f + .3) - .045 + o)) for x in v[::-1]]; a.loft([[(x, f + y, z) for x, z in ring] for y in (y0, y1)], m, smooth=25)
        xa = aft(deckY(n, -30)) + WL + .02; fitted(xa, -28.47, -.02, .4, 'cream'); fitted(xa, -28.44, .4, .435, 'mahog'); xq = -28.77; f = deckY(n, xq); z = halfBreadth(xq, f + .3) + .42
        a.cyl(.15, .022, xq, f + .446, s * z, 'mahogd', seg=22, c=.006); a.ball(.018, xq, f + .468, s * z, 'brass', 9, 6)
        xw = x1 - .5; fitted(xw, xw + .32, -.02, .74, 'cream'); fitted(xw - .03, xw + .32, .74, .77, 'mahog'); xq = xw + .15; f = deckY(n, xq) + .77; z = halfBreadth(xq, f) + .22; a.lathe([(.0, .004), (.06, .004), (.075, .012), (.12, .06), (.15, .085), (.155, .09), (.145, .088), (.11, .055), (.06, .018), (0, .014)], 22, xq, f, s * z, 'china', smooth=60)
        a.lathe([(0, 0), (.045, 0), (.062, .05), (.05, .12), (.03, .16), (.036, .19), (.028, .19), (.02, .16), (0, .1)], 14, xq - .06, f, s * (z + .22), 'china', smooth=60)
    lo, hi = TIER[2]; XX = np.linspace(xStern(lo - .4) + .06, fore(hi) - .1, 14); a.loft([[(max(x, xStern(h) + .06), h, s * (halfBreadth(max(x, xStern(h) + .06), h) + o)) for h, o in ((lo - .4, -.01), (hi + .1, -.01), (hi + .1, .04), (lo - .4, .04))] for x in XX], 'cream', smooth=40)  # the blind storey, boarded and painted behind its panes
# carving
a = A('gallery_carving', FREE, aod=.5, **ip)
for s in (1, -1):
    G3 = lambda u, h, o=0: (lambda p: V(p[0], h, s * p[1]))(surf(u, h, o))
    def course(h, r, m, o=.03):
        """A moulding from the stern, round the corner and forward to the ship's side."""
        a.tube([(aft(h) - o, h, s * (halfBreadth(xStern(h) + 1e-6, h) - .1))] + [tuple(G3(u, h, o)) for u in (0, .15, .3, .45, .6, .75, .84, .9, .94, .97, .99, 1)], r, m, 8)
    for lo, hi in TIER:
        course(lo - .06, .042, 'gold'); course(lo - .42, .042, 'gold'); course(hi + .3 if hi < hT - .5 else hT + .02, .06, 'ochre', .05); course(hi + .1, .03, 'gold')
        for u in np.linspace(.03, .97, 24): p = G3(u, lo - .4, .03); a.lathe([(.05, 0), (.05, .04), (.034, .06), (.058, .14), (.045, .22), (.028, .27), (.045, .3), (.045, .34)], 7, p.x, p.y, p.z, 'gold', smooth=50)
        for q in (.25, .6, .92): h = lo - .4; a.lathe([(.05, 0), (.05, .04), (.034, .06), (.058, .14), (.045, .22), (.028, .27), (.045, .3), (.045, .34)], 7, aft(h) - .06, h, s * (halfBreadth(xStern(h) + 1e-6, h) + q * dp), 'gold', smooth=50)
        for u0, u1 in LIT:
            bar = lambda p, q, w: a.beam(p, q, w, .05, 'white', up=(0, 0, 1) if abs((q - p).y) > abs((q - p).x) else (0, 1, 0), c=.004)
            for u in (u0 + .006, u1 - .006): bar(G3(u, lo, -.01), G3(u, hi, -.01), .055)
            for h in (lo + .025, hi - .025): bar(G3(u0, h, -.01), G3(u1, h, -.01), .055)
            for k in (1, 2, 3): u = lerp(u0, u1, k / 4); bar(G3(u, lo, -.02), G3(u, hi, -.02), .02)
            for k in (1, 2, 3): h = lerp(lo, hi, k / 4); bar(G3(u0, h, -.02), G3(u1, h, -.02), .02)
        for u0, u1 in BLIND: P = [G3(u, h, .012) for u, h in ((u0, lo), (u1, lo), (u1, hi), (u0, hi))]; o = (P[1] - P[0]).cross(P[3] - P[0]).normalized() * .03; o = o if o.z * s > 0 else -o; a.loft([[tuple(p) for p in P], [tuple(p + o) for p in P]], 'slate', smooth=20)  # painted blinds on the piers
        for u in (.03, .875):  # pilasters at either end
            p, q = G3(u, lo - .02, .02), G3(u, hi + .08, .02); a.beam(p, q, .15, .07, 'ochre', up=(0, 0, 1), c=.012); a.beam(p.lerp(q, .12), p.lerp(q, .88), .06, .1, 'gold', up=(0, 0, 1), c=.008)
        h0 = (lo + hi) / 2; z = halfBreadth(xStern(h0) + 1e-6, h0); p, q = (V(aft(h) - .015, h, s * (halfBreadth(xStern(h) + 1e-6, h) + dp * .52)) for h in (lo, hi)); a.beam(p, q, dp * .62, .03, 'slate', up=(1, 0, 0), c=.006)  # a panel on the after face, and on it a carved drop
        for k in range(4): r = p.lerp(q, .2 + .2 * k); volute(a, (r.x - .035, r.y, r.z), (0, 0, 1 if k % 2 else -1), (0, 1, 0), .13, 1.5, .026)
    a.tube([(aft(h) - .02, h, s * (halfBreadth(xStern(h) + 1e-6, h) + dp * env(h) + .02)) for h in np.linspace(hB, hT, 14)], .06, 'gold', 9)  # the corner, roped
    # below: the finishing, drawn in to the side, with a band of interlaced work and a drop
    for h, r, m in ((hB - .02, .07, 'gold'), (hB - .34, .035, 'gold'), (hB - .86, .035, 'gold')): course(h, r, m)
    for k in range(9):
        u = .1 + .092 * k; p, q = G3(u - .046, hB - .6, .03), G3(u + .046, hB - .6, .03); t_ = (q - p).normalized(); c_ = (p + q) / 2; [a.tube([c_ + t_ * (.2 * math.cos(w)) + V(0, .19 * math.sin(w), 0) for w in np.linspace(0, TAU, 17)], .022, 'gold', 6)]
    for k in range(5): u = .12 + .17 * k; a.tube([tuple(G3(.35 + (u - .35) * ((h - hD) / (hB - hD)) ** .6, h, .02)) for h in np.linspace(hD + .15, hB - .9, 6)], [.02, .032, .04, .04, .034, .025], 'gold', 7)
    p = G3(.35, hD + .2, .03); a.lathe([(0, -.55), (.05, -.48), (.035, -.36), (.1, -.26), (.07, -.14), (.13, -.04), (.14, .1), (0, .14)], 14, p.x, p.y, p.z, 'gold', smooth=60)
    for q in np.linspace(.04, .93, 13): a.tube([tuple(G3(q, h, .008)) for h in np.linspace(hT + .06, hM - .04, 7)], .014, 'lead', 6)  # the rolls of the lead roof
