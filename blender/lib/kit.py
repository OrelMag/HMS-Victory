"""Recipes shared by the libraries: small things drawn into an asset at the current place.
Each stands on y = 0 (hung things hang from y = 0)."""
from .core import *
TAU = 2 * pi

# --- cooperage
def staves(a, prof, n, wood, tone=1):
    """The wall of a cask or tub: n staves following prof [(r, h)], each its own piece of oak, edges eased."""
    m = len(prof); nn = []
    for i in range(m):
        p, q = prof[max(0, i - 1)], prof[min(m - 1, i + 1)]; dr, dh = q[0] - p[0], q[1] - p[1]; l = math.hypot(dr, dh); nn.append((dh / l, -dr / l))
    cols = ((0, -.65, .004), (.09, -.06, 0), (.5, 0, 0), (.91, .06, 0), (1, .65, .004)); w = TAU / n; k = len(cols)
    for s in range(n):
        o = (a.r.random() * 4, a.r.random() * 4); vs, ns, uv = [], [], []
        for (r, h), (nr, nh) in zip(prof, nn):
            for q, tilt, cut in cols: t = (s + q) * w; tn = t + tilt; vs.append(((r - cut) * math.cos(t), h, -(r - cut) * math.sin(t))); ns.append((nr * math.cos(tn), nh, -nr * math.sin(tn))); uv.append((h + o[0], q * w * r + o[1]))
        c = tone * a.r.uniform(.84, 1.12); g = a.r.uniform(-.04, .04); b = len(vs); th = min(.018, .12 * max(p[0] for p in prof)); rows = range(m - 1)
        for (r, h), (nr, nh) in zip(prof, nn):
            for q in (0, 1): t = (s + q) * w; vs.append(((r - .004 - th) * math.cos(t), h, -(r - .004 - th) * math.sin(t))); ns.append((-nr * math.cos(t), -nh, nr * math.sin(t))); uv.append((h + o[0], q * w * r + o[1]))
        back = [[b + i * 2 + 1, b + i * 2, b + i * 2 + 2, b + i * 2 + 3] for i in rows] + [[i * k, (i + 1) * k, b + i * 2 + 2, b + i * 2] for i in rows] + [[i * k + k - 1, b + i * 2 + 1, b + i * 2 + 3, (i + 1) * k + k - 1] for i in rows]
        back += [[b, b + 1] + list(range(k))[::-1], [b + 2 * m - 1, b + 2 * m - 2] + list(range((m - 1) * k, m * k))]
        a.part(vs, [[i * k + j, i * k + j + 1, (i + 1) * k + j + 1, (i + 1) * k + j] for i in range(m - 1) for j in range(k - 1)] + back, wood, uv=uv, nrm=ns, col=(1 + g, 1, 1 - g), tone=c)
def hoop_(a, r0, h0, r1, h1, mat='iron', th=.006, seg=14):
    """A flat hoop driven on a taper: r0 at h0, r1 at h1, rounded to the wood at both edges."""
    seg = segs(seg, max(r0, r1)); vs, ns = [], []; l = math.hypot(r1 - r0, h1 - h0); nr, nh = (h1 - h0) / l, -(r1 - r0) / l
    for u, out, e in ((0, -.001, -.8), (.14, th, -.25), (.86, th, .25), (1, -.001, .8)):
        r, h = r0 + (r1 - r0) * u + out, h0 + (h1 - h0) * u
        for q in range(seg + 1): t = q * TAU / seg; vs.append((r * math.cos(t), h, -r * math.sin(t))); N = V(nr - nh * e, nh + nr * e, 0).normalized(); ns.append((N.x * math.cos(t), N.y, -N.x * math.sin(t)))
    k = seg + 1; a.part(vs, [[i * k + j, i * k + j + 1, (i + 1) % 4 * k + j + 1, (i + 1) % 4 * k + j] for i in range(4) for j in range(seg)], mat, nrm=ns)
def boards(a, r, y, n=4, mat='oak', up=1, tone=1):
    """A round head or lid made of boards laid side by side, facing up or down."""
    m = 14; ring_ = [(r * math.cos(t), y - .004 * up, -r * math.sin(t)) for t in np.linspace(0, TAU, m, endpoint=False)]; a.solid(ring_, [list(range(m)) if up > 0 else list(range(m))[::-1]], [(p[0], y - .012 * up, p[2]) for p in ring_], 'ink')
    for i in range(n):
        z0, z1 = (-1 + 2 * i / n) * r + (.0018 if i else 0), (-1 + 2 * (i + 1) / n) * r - (.0018 if i < n - 1 else 0); t = np.linspace(math.asin(max(-1, z0 / r)), math.asin(min(1, z1 / r)), 6 if i in (0, n - 1) else 4)
        vs = [(r * math.cos(q), y, r * math.sin(q)) for q in t] + [(-r * math.cos(q), y, r * math.sin(q)) for q in t[::-1]]; vs = [v for k, v in enumerate(vs) if math.dist(v, vs[k - 1]) > 1e-5]; f = list(range(len(vs)))
        a.solid(vs, [f if newell(np.array(vs))[1] * up > 0 else f[::-1]], [(p[0], y - .02 * up, p[2]) for p in vs], mat, grain=0, tone=tone * a.r.uniform(.84, 1.14))
def shell_(a, L, R, hoop, wood, seg, open_=None):
    """A cask on end, its foot at the origin."""
    at = lambda t: R * (.80 + .20 * math.sin(pi * t)); lip = at(0) - .016; g = a.r.uniform(.92, 1.06)
    staves(a, [(at(i / 6), i / 6 * L) for i in range(7)], max(12, seg + 2), wood, g)
    for t in (.045, .14, .3, .7, .86, .955): w = (.045 if L > .7 else .036 if L > .5 else .028) / L / 2; hoop_(a, at(t - w), (t - w) * L, at(t + w), (t + w) * L, hoop, seg=seg)
    for y, s in ((L, 1), (0, -1)):  # the chime, and the head let in below it
        d = y - s * (.035 if not (open_ and s > 0) else L * .16); q = [(lip, d), (lip, y), (at(0) - .003, y)]
        with a.at(0, y, 0, rx=0 if s > 0 else pi): a.lathe([(at(0) - .003, 0), (lip, 0), (lip, -abs(d - y)), (at(0) - .003, -abs(d - y)), (at(0) - .003, 0)], seg, mat=wood, tone=g * .9, smooth=20)
        if not (open_ and s > 0): boards(a, lip + .003, d + s * .004, 5 if R > .3 else 4, wood, s, g * .9)
    # What is in it, seen when the cut goes through: water in the ground tier, powder in the magazine.
    top = .86 if open_ else min(.95, 1 - .05 / L);  # (below the head, in a small cask too)
    a.lathe([(0, L * .05)] + [(at(t) - .034, t * L) for t in (.05, .2, .35, .5, .65, .8, top)] + [(0, L * top)], seg, mat=open_ or ('coal' if a.name.startswith('powder') else 'water'), smooth=60, tone=1 if open_ else 1.7)
def cask(a, L=1.0, R=.36, hoop='iron', wood='oak', seg=14, bung=True):
    """Lying along x, on y = 0."""
    with a.at(-L / 2, R, 0, rz=-pi / 2): shell_(a, L, R, hoop, wood, seg)
    if bung: a.cyl(.03, .03, 0, 2 * R, 0, 'dark', seg=8)
def barrel(a, L=.9, R=.32, hoop='iron', wood='oak', seg=14, open_=None):
    """Standing on end; open_ names a material it is filled with."""
    shell_(a, L, R, hoop, wood, seg, open_)
def tub(a, R=.3, H=.32, fill=None, wood='oak', taper=.86, hoop='iron', seg=14, handles=True):
    r = lambda t: R * (taper + (1 - taper) * t); staves(a, [(r(0), 0), (r(1), H)], max(11, round(R * 40)), wood)
    a.lathe([(0, .02), (r(.05) - .008, .02), (R - .003, H), (R - .02, H), (r(.1) - .02, .05), (0, .05)], seg, mat=wood, smooth=30, tone=.92)
    for t in (.18, .78): w = .016 / H; hoop_(a, r(t - w), H * (t - w), r(t + w), H * (t + w), hoop, .005, seg)
    if fill: a.lathe([(0, .051), (r(.1) - .024, .051), (R * .92, H * .79), (0, H * .79)], seg, mat=fill, smooth=20)
    if handles:
        for s in (1, -1): a.torus(.05, .01, s * R, H * .82, 0, 'rope', 8, 5, axis='z')
def bucket(a, R=.15, H=.3, mat='oak', hoop='iron', fill=None, bail=True, lean=.5):
    r = lambda t: R * (.78 + .22 * t)
    if mat in ('oak', 'pine', 'elm', 'scrub'):
        staves(a, [(r(0), 0), (r(1), H)], 11, mat); a.lathe([(0, .012), (R * .772, .012), (R - .003, H), (R - .014, H), (R * .76, .03), (0, .03)], 12, mat=mat, smooth=30, tone=.92)
        for s in (1, -1): a.box(.02, H * .2, .05, s * (R - .008), H * 1.03, 0, mat, c=.005)  # the two long staves that take the bail
    else: a.lathe([(0, .012), (R * .78, .012), (R * .78, 0), (R, H), (R - .012, H), (R * .76, .03), (0, .03)], 12, mat=mat, smooth=30)
    if hoop:
        for t in (.2, .8): w = .011 / H; hoop_(a, r(t - w), H * (t - w), r(t + w), H * (t + w), hoop, .004, 12)
    if fill: a.lathe([(0, .031), (R * .74, .031), (R * .9, H * .76), (0, H * .76)], 12, mat=fill, smooth=20)
    if bail: a.tube([((R + .004) * math.cos(t), H * 1.02 + R * .95 * math.sin(t) * math.cos(lean), R * .95 * math.sin(t) * math.sin(lean)) for t in np.linspace(0, pi, 13)], .008, 'rope', 6)
def lbucket(a, bail=True): # leather fire bucket
    bucket(a, .13, .29, 'bleather', None, bail=bail); a.torus(.13, .009, 0, .29, 0, 'bleather', 12, 4); a.cyl(.05, .004, .108, .16, 0, 'ochre', axis='x', seg=8)

# --- boxes, bags
def chest(a, w=.9, h=.44, d=.45, paint='oak', becket=True, initials=True, open_=False):
    a.box(w, .05, d + .03, 0, .025, 0, 'dark'); a.box(w - .02, h - .1, d, 0, .05 + (h - .1) / 2, 0, paint)
    if open_: a.box(w - .08, .01, d - .08, 0, h - .06, 0, 'ink'); a.box(w + .02, .045, d + .03, 0, h - .05 + d * .5, -d / 2 - .02, paint, rx=-1.45)
    else: a.box(w + .02, .055, d + .035, 0, h - .025, 0, paint, tone=.9); a.box(.09, .1, .012, 0, h - .08, d / 2 + .012, 'iron', c=.002)
    for s in (1, -1):
        a.box(.05, h - .08, .012, s * w * .33, h / 2 - .02, d / 2 + .004, 'iron', c=0)
        if becket: a.tube([(s * w / 2, h * .72, -.09), (s * (w / 2 + .03), h * .56, -.05), (s * (w / 2 + .035), h * .54, .05), (s * w / 2, h * .72, .09)], .014, 'rope', 5, res=3); a.box(.03, .07, .24, s * (w / 2 + .006), h * .74, 0, 'dark')
    if initials and not open_: a.box(.16, .003, .07, w * .2, h + .003, 0, 'cream', c=0)
def crate(a, w=.7, h=.45, d=.5, fill=None, wood='pine'):
    n = max(2, round(h / .14))
    for i in range(n):
        y = (i + .5) * h / n
        for s in (1, -1): a.box(w, h / n - .012, .018, 0, y, s * d / 2, wood, c=.003); a.box(.018, h / n - .012, d, s * w / 2, y, 0, wood, c=.003)
    for sx in (1, -1):
        for sz in (1, -1): a.box(.045, h, .045, sx * (w / 2 - .03), h / 2, sz * (d / 2 - .03), wood, c=.003)
    a.box(w - .02, .02, d - .02, 0, .012, 0, wood)
    if fill: a.box(w - .05, .02, d - .05, 0, h * .72, 0, fill)
    else:
        for i in range(3): a.box(w + .02, .02, d / 3 - .01, 0, h + .01, (i - 1) * d / 3, wood, c=.003)
def sack(a, h=.62, r=.24, mat='burlap', tied=True, lean=0):
    o = a.r.random() * 9; n = 22
    prof = [(.7, .0), (.95, .015), (1.05, .07), (1.07, h * .3), (1.02, h * .5), (.86, h * .66), (.58, h * .77), (.27, h * .845)] if tied else [(.7, 0), (.95, .015), (1.05, .07), (1.09, h * .35), (1.04, h * .6), (.93, h * .76), (.86, h * .84), (.88, h * .87), (.84, h * .885), (.8, h * .86), (.78, h * .78)]
    if tied: prof += [(.21, h * .865), (.25, h * .89), (.42, h * .97), (.47, h * 1.0), (.36, h * .99), (.12, h * .92)]
    def ring_(k, y):  # filled cloth: slumped lumps below, pleats drawn in towards the neck
        pl = max(0, min(1, (y / h - .5) / .35)) if tied else 0; out = []
        for i in range(n): t = TAU * i / n; q = Vector((math.cos(t) * 1.6 + o, y * 6, math.sin(t) * 1.6)); m = r * k * (1 + .13 * noise.noise(q) * (1 - pl * .5) + pl * .11 * math.sin(t * 7 + o)); out.append((m * math.cos(t) + lean * y * y, y, -m * math.sin(t) * .9))
        return out
    a.loft([ring_(k, y) for k, y in prof], mat, caps=tied, tone=1)
    if tied: a.torus(r * .25, .012, lean * (h * .855) ** 2, h * .858, 0, 'rope', 12, 6); a.tube([(r * .25, h * .858, 0), (r * .5, h * .8, .02), (r * .62, h * .72, .05)], .007, 'rope', 5, res=3)
    else: a.cyl(r * .8, .01, 0, h * .79, 0, mat, tone=.7)
def lsack(a, L=.8, r=.2, mat='burlap'): # lying flat, slumped
    a.blob(1, 0, r * .72, 0, mat, (L / 2, r * .82, r * 1.35), .13, 1.9, flat=-r * .7, sub=3); [a.tube([(s * L * .43, r * .74, q * r * .75), (s * L * .5, r * .8, q * r * .95)], [.05, .022], mat, 9, res=2) for s in (1, -1) for q in (1, -1)]
def basket(a, R=.26, H=.24, fill=None, n=14, handle=False):
    a.lathe([(0, .01), (R * .75, .01), (R, H), (R - .02, H), (R * .74, .03), (0, .03)], 14, mat='straw', smooth=30)
    for k in range(5): a.torus(R * (.77 + .23 * k / 4) + .004, .012, 0, H * (.1 + .22 * k), 0, 'straw', 14, 4)
    if handle: a.torus(R * .95, .014, 0, H, 0, 'straw', 12, 5, axis='z', arc=pi)
    if fill: heap(a, fill, R * .78, n, H * .72)
def heap(a, what, R, n, y=0, r=.045):
    """A pile of small round things (fruit, shot, potatoes)."""
    for i in range(n):
        q = math.sqrt((i + .5) / n) * R; t = i * 2.4; rr = r * (.85 + a.r.random() * .3)
        a.ball(rr, q * math.cos(t), y + rr * .5 + (R - q) * .35, q * math.sin(t), what, 7, 5, s=(1, .9, 1), rz=a.r.random())

# --- tables ware
def plate(a, r=.11, mat='pewter', food=None):
    a.lathe([(0, .004), (r * .62, .004), (r, .018), (r, .022), (r * .62, .009), (0, .009)][::1], 12, mat=mat)
    if food == 'stew': a.cyl(r * .58, .01, 0, .014, 0, 'meat', seg=8); a.ball(.024, .02, .022, .02, 'potato', 6, 4); a.ball(.02, -.03, .02, -.01, 'pease', 6, 4)
    elif food == 'meat': a.blob(.055, 0, .022, 0, 'meat', (1.1, .5, .8), sub=1); a.ball(.022, .05, .02, .03, 'potato', 6, 4); a.ball(.022, .03, .02, -.045, 'potato', 6, 4)
    elif food == 'fruit': heap(a, 'fruit', .07, 5, .01, .032)
    elif food: a.ball(.035, 0, .025, 0, food, 7, 4, s=(1.2, .7, 1))
def trencher(a, food=None): # square wooden plate
    a.box(.24, .018, .24, 0, .009, 0, 'scrub', c=.004); a.cyl(.088, .003, 0, .0185, 0, 'pine', seg=12, tone=.85)
    if food:
        a.blob(.05, 0, .02, 0, food, (1.1, .5, .8), sub=1); a.ball(.02, .05, .014, .03, 'pease', 6, 4)
def mug(a, r=.04, h=.105, mat='pewter', x=0, z=0):
    a.lathe([(0, .003), (r * 1.08, .003), (r, h), (r - .005, h), (r * .95, .012), (0, .012)], 10, x, 0, z, mat, smooth=30); a.torus(.028, .006, x + r + .012, h * .5, z, mat, 16, 7, axis='z'); a.cyl(r * .9, .004, x, h * .8, z, 'dark', seg=8)
def bottle(a, mat='gglass', h=.28, r=.043): a.lathe([(0, 0), (r, 0), (r, h * .56), (r * .8, h * .68), (r * .34, h * .78), (r * .32, h * .96), (r * .42, h * .97), (r * .42, h), (0, h)], 10, mat=mat, smooth=50); a.cyl(r * .28, .02, 0, h + .008, 0, 'tallow', seg=6)
def decanter(a, fill='wine'): a.lathe([(0, 0), (.055, 0), (.06, .06), (.052, .12), (.02, .17), (.018, .21), (.03, .225), (0, .225)], 12, mat=fill, smooth=60); a.ball(.02, 0, .245, 0, 'glass', 8, 5)
def wglass(a, fill='wine'): a.lathe([(0, 0), (.03, 0), (.03, .004), (.005, .01), (.005, .07), (.022, .09), (.028, .125), (0, .118)], 8, mat='glass', smooth=50); a.lathe([(0, .078), (.02, .092), (.025, .112), (0, .112)], 8, mat=fill)
def jug(a, r=.07, h=.2, mat='stonew'): a.lathe([(0, 0), (r * .75, 0), (r, h * .35), (r * .9, h * .6), (r * .5, h * .82), (r * .56, h), (r * .44, h), (0, h * .9)], 12, mat=mat, smooth=60); a.torus(h * .24, .009, r * .78, h * .6, 0, mat, 10, 5, axis='z')
def bowl(a, r=.12, h=.07, mat='china', fill=None, n=6): 
    a.lathe([(0, .006), (r * .4, .006), (r * .45, 0), (r * .8, h * .5), (r, h), (r * .95, h), (r * .72, h * .5), (0, h * .25)], 12, mat=mat, smooth=60)
    if fill: heap(a, fill, r * .7, n, h * .5, r * .28)
def cutlery(a, x=.15): a.box(.012, .004, .17, x, .003, 0, 'pewter', c=0); a.box(.018, .004, .06, x, .003, -.09, 'pewter', c=0); a.box(.014, .004, .1, -x, .003, -.06, 'steel', c=0); a.box(.016, .01, .08, -x, .005, .04, 'horn' if False else 'dark', c=.002)
def loaf(a, L=.22): a.blob(L / 2, 0, .045, 0, 'bread', (1, .5, .6), .06, sub=2)
def biscuits(a, n=5):
    for i in range(n): a.cyl(.05, .014, a.r.uniform(-.01, .01), .008 + i * .0145, a.r.uniform(-.01, .01), 'biscuit', seg=9)
def cheese(a, r=.13): a.cyl(r, .1, 0, .05, 0, 'cheese', seg=16, c=.012, arc=TAU) 
def candle(a, stick='brass', h=.12): a.lathe([(0, 0), (.05, 0), (.05, .008), (.012, .02), (.012, .07), (.02, .08), (0, .08)], 10, mat=stick, smooth=50); a.cyl(.011, h, 0, .08 + h / 2, 0, 'wax', seg=6); a.ball(.012, 0, .098 + h, 0, 'flame', 6, 5, s=(.7, 1.9, .7))
def candelabra(a):
    a.lathe([(0, 0), (.075, 0), (.07, .015), (.018, .04), (.014, .2), (.022, .22), (0, .24)], 12, mat='silver', smooth=50)
    for s in (0, 1, -1):
        if s: a.tube([(0, .2, 0), (s * .07, .19, 0), (s * .13, .23, 0), (s * .13, .25, 0)], .007, 'silver', 5, res=3)
        y = .26 if s else .24; a.cyl(.02, .02, s * .13, y, 0, 'silver', seg=8); a.cyl(.01, .12, s * .13, y + .07, 0, 'wax', seg=6); a.ball(.011, s * .13, y + .15, 0, 'flame', 6, 5, s=(.7, 1.9, .7))
def lantern(a, h=.34, r=.085, frame='dark', y=0, hook=True):
    """Horn lantern, hung from y (its ring)."""
    with a.at(0, y, 0):
        a.torus(.03, .006, 0, -.03, 0, 'iron', 10, 4, axis='z'); a.lathe([(r * 1.2, -h * .32), (r * .5, -h * .2), (r * .4, -.06), (0, -.055)], 8, mat='iron' if frame != 'brass' else 'brass', smooth=20)
        a.cyl(r, h * .6, 0, -h * .62, 0, 'horn', seg=8, caps=False); a.cyl(r * 1.15, .025, 0, -h * .93, 0, frame, seg=8); a.cyl(r * 1.12, .015, 0, -h * .33, 0, frame, seg=8)
        for k in range(4): t = pi / 8 + k * pi / 2; a.rod((r * 1.03 * math.cos(t), -h * .93, r * 1.03 * math.sin(t)), (r * 1.03 * math.cos(t), -h * .33, r * 1.03 * math.sin(t)), .007, mat=frame, seg=4, caps=False)
        a.ball(.014, 0, -h * .7, 0, 'flame', 6, 4, s=(.8, 2, .8))

# --- rope and rigging
def coil(a, R=.34, r=.022, turns=4, layers=3, mat='rope', seg=18):
    for l in range(layers):
        for k in range(turns if l == 0 else 1): a.torus(R - k * r * 2.05, r, .008 * math.sin(l * 2), r + l * r * 1.8, .008 * math.cos(l * 3), mat, seg, 5)
def hangcoil(a, R=.16, r=.014, n=5, mat='rope', L=1.5):
    for k in range(n): a.torus(R, r, (k - n / 2) * r * 1.4, -R * L - .01 * (k % 2), 0, mat, 14, 4, axis='x', s=(1, L * (1 - .03 * (k % 3)), .8))
    a.tube([(0, 0, .02), (.03, -R * .7, .01), (.02, -R * L * 1.1, -.02), (-.03, -R * .8, 0)], r, mat, 4, res=2)
def block(a, size=.2, sheaves=1, mat='elm'):
    """A block lying on its cheek centre, length along y."""
    s = size; w = s * (.32 + .14 * sheaves)
    a.ball(s / 2, 0, s / 2, 0, mat, 10, 6, s=(.78, 1, w / s * 1.2)); [a.box(s * .16, s * .62, w * .16, s * .3 * q, s / 2, (k - (sheaves - 1) / 2) * w * .42, 'ink', c=.002) for k in range(sheaves) for q in (1, -1)]; a.torus(s * .43, s * .05, 0, s / 2, 0, 'tar', 14, 5, axis='z', s=(.92, 1.16, 1)); a.cyl(s * .05, w * 1.25, 0, s / 2, 0, 'iron', axis='z', seg=8)
def deadeye(a, r=.12):
    a.lathe([(0, -.04), (r * .8, -.045), (r, -.02), (r, .02), (r * .8, .045), (0, .04)], 12, 0, r, 0, 'elm', 'z')
    for t in (.5, 2.6, 4.71): a.cyl(r * .14, .096, r * .42 * math.cos(t), r + r * .42 * math.sin(t), 0, 'ink', axis='z', seg=6)
    a.torus(r * 1.02, .018, 0, r, 0, 'tar', 14, 4, axis='z')
def shot(a, r=.08, x=0, y=0, z=0): a.ball(r, x, y + r, z, 'iron', 8, 6)
def shotpile(a, r=.08, n=4):
    for l in range(n):
        for i in range(n - l):
            for j in range(n - l): shot(a, r, (i - (n - l - 1) / 2) * r * 2, l * r * 1.42, (j - (n - l - 1) / 2) * r * 2)

# --- books and papers
def book(a, w=.15, h=.035, d=.22, mat='leather', open_=False):
    if open_:
        for s in (1, -1): a.box(w, .008, d, s * w / 2, .006, 0, mat, c=.002); a.box(w * .94, .02, d * .95, s * w * .49, .018, 0, 'paper', c=.004, rz=s * .06)
        for s in (1, -1):
            for k in range(5): a.box(w * .7, .001, .006, s * w * .5, .031, (k - 2) * d * .15, 'ink', c=0)
    else: a.box(w, h, d, 0, h / 2, 0, mat, c=.004); a.box(w * .97, h * .76, d * .97, .006, h / 2, 0, 'paper', c=0); a.box(.004, h * 1.01, d * .3, -w / 2, h / 2, 0, 'gold', c=0)
def books(a, L=.6, mats=('leather', 'bleather', 'red', 'greenc', 'navy')):
    x = 0
    while x < L: 
        w = a.r.uniform(.025, .05); h = a.r.uniform(.17, .24)
        if x + w > L: break
        a.box(w - .002, h, .15, x + w / 2 - L / 2, h / 2, 0, a.r.choice(mats), c=.004); a.box(w * .8, .008, .002, x + w / 2 - L / 2, h * .75, .0755, 'gold', c=0); x += w
def paper(a, w=.2, d=.28, lines=7, mat='paper', ry=0):
    with a.at(0, 0, 0, ry=ry):
        a.box(w, .002, d, 0, .002, 0, mat, c=0)
        for i in range(lines): a.box(w * a.r.uniform(.55, .8), .001, .004, -w * .05, .0035, -d * .38 + i * d * .76 / lines, 'ink', c=0, tone=2)
def scroll(a, L=.4, r=.025, mat='map'): a.cyl(r, L, 0, r, 0, mat, axis='x', seg=8); a.cyl(r * .7, L + .004, 0, r, 0, 'canvasd', axis='x', seg=6); a.torus(r * 1.05, .004, 0, r, 0, 'kerch', 8, 3, axis='x')
def chart(a, w=.9, d=.62):
    a.grid(9, 3, lambda i, j: ((i / 8 - .5) * w, .004 + .035 * max(0, abs(i / 4 - 1) - .75) ** 1 * 4 * .4, (j / 2 - .5) * d), 'map', flip=True)
    for k in range(6): t = k * pi / 6; a.box(w * .8, .001, .0025, 0, .006, 0, 'ink', c=0, ry=t, tone=4) if abs(math.sin(t)) < .7 else a.box(d * .85, .001, .0025, 0, .006, 0, 'ink', c=0, ry=t, tone=4)
    pts = [(-.3, .007, -.2), (-.22, .007, -.05), (-.28, .007, .08), (-.12, .007, .2), (.05, .007, .24)]; a.tube(pts, .005, 'soil', 3, res=4, flat=.2); a.ball(.14, w * .3, .004, -d * .22, 'cabbage', 9, 4, s=(1, .015, .6), tone=1.3)
def inkstand(a): a.box(.2, .02, .12, 0, .01, 0, 'mahog', c=.004); [a.cyl(.022, .045, x, .042, 0, 'glass' if x else 'pewter', seg=8) for x in (-.05, 0, .05)]; a.tube([(.05, .06, 0), (.08, .15, .02), (.14, .24, .02)], [.002, .012, .001], 'linen', 4, res=3, flat=.25)
def hourglass(a, h=.2):
    for y in (.008, h - .008): a.cyl(h * .3, .016, 0, y, 0, 'mahog', seg=10)
    a.lathe([(h * .2, .016), (h * .22, h * .25), (h * .03, h * .5), (h * .22, h * .75), (h * .2, h - .016)], 10, mat='glass', smooth=60); a.lathe([(0, .018), (h * .18, .018), (0, h * .28)], 8, mat='flour')
    for k in range(3): t = k * TAU / 3; a.rod((h * .26 * math.cos(t), .01, h * .26 * math.sin(t)), (h * .26 * math.cos(t), h - .01, h * .26 * math.sin(t)), .006, mat='mahog', seg=5)
def hat(a, kind='round'):
    """Hats: round (tarpaulin), bicorne."""
    if kind == 'round': a.lathe([(.088, .004), (.15, .001), (.172, .006), (.18, .013), (.177, .0165), (.15, .0135), (.108, .019), (.1, .03), (.097, .085), (.093, .103), (.08, .112), (0, .115)], 18, mat='black', smooth=60); a.lathe([(.1015, .024), (.1035, .028), (.103, .046), (.1, .05)], 18, mat='navy', smooth=60)
    else:
        U = [math.sin(q) for q in np.linspace(-pi / 2, pi / 2, 17)]
        def leaf(s, u, v): c = max(0, 1 - abs(u) ** 2.3); return V(u * .235, .014 * (1 - v) * abs(u) + (.01 + .165 * c ** .85) * v + .012 * abs(u) ** 3, s * (.004 + .085 * c ** .55 * (1 - .75 * v ** 1.2)))
        for s in (1, -1): sheet(a, 17, 6, lambda i, j: leaf(s, U[i], j / 5), 'black', .006); a.tube([leaf(s, u, 1) for u in U], .0055, 'gold', 6)
        p, q = leaf(1, .28, .92) + V(0, 0, .007), leaf(1, .22, .3) + V(0, 0, .007); a.tube([p, p.lerp(q, .5) + V(0, 0, .003), q], .012, 'gold', 6, flat=.3, up=(0, 0, 1)); a.ball(.024, *p.lerp(q, .12), 'black', 10, 6, s=(1, 1, .32))
def musket(a, bay=True):
    """Standing on its butt, barrel up +y."""
    a.extrude([(0, 0), (.12, 0), (.105, .2), (.06, .36), (.055, .5), (.03, .52), (.03, 1.25), (0, 1.25), (0, .4), (-.01, .3)], .045, mat='mahog', c=.008); a.cyl(.011, 1.05, -.004 + .015, .98, 0, 'steel', seg=6); a.box(.05, .1, .055, .03, .46, 0, 'steel', c=.004); a.torus(.028, .004, .065, .42, 0, 'brass', 8, 3, axis='z')
    if bay: a.extrude([(0, 0), (.02, 0), (.01, .42)], .008, .012, 1.5, 0, 'steel', c=.002)
def cutlass(a): # hilt at y=0 pointing up +y blade
    a.tube([(0, 0, 0), (.01, .3, 0), (.035, .68, 0)], [.022, .02, .003], 'steel', 4, res=3, flat=.25); a.cyl(.016, .12, 0, -.06, 0, 'bleather', seg=6); a.lathe([(0, -.012), (.05, -.02), (.055, -.006), (0, 0)], 10, mat='iron'); a.torus(.055, .006, .02, -.06, 0, 'iron', 8, 4, axis='z', arc=pi, rz=-pi / 2)
def pistol(a): a.tube([(-.1, -.09, 0), (-.05, -.01, 0), (.02, .01, 0), (.2, .012, 0)], [.02, .017, .018, .012], 'mahog', 6, res=3); a.cyl(.01, .24, .14, .028, 0, 'steel', axis='x', seg=6); a.box(.05, .03, .03, .01, .035, .012, 'brass', c=.004)
def pike(a, L=2.4): a.cyl(.017, L, 0, L / 2, 0, 'pine', seg=6); a.lathe([(.018, 0), (.02, .03), (.006, .09), (.018, .14), (0, .3)], 5, 0, L, 0, 'steel')

# --- cloth lying about
def bundle(a, L=1.0, r=.14, mat='canvasd', ties=5):
    pts = [(L * (i / 14 - .5), r + .012 * math.sin(i * 1.4), .02 * math.sin(i * 1.1)) for i in range(15)]; a.tube(pts, [r * v * (1 - .07 * (i % 3 == 1)) for i, v in enumerate((.35, .7, .9, 1, 1.02, 1, .98, 1.03, 1.02, 1, 1.02, 1, .9, .72, .38))], mat, 16, wob=.12)
    for k in range(ties): x = L * ((k + .5) / ties - .5); a.torus(r * 1.0, .009, x, r, 0, 'rope', 14, 5, axis='x')
# --- cloth, cushions, boards
def sheet(a, nu, nv, fn, mat, th=.005, **k):
    """A cloth or thin plate with two faces and real thickness: fn(i, j) -> point."""
    G = np.array([[tuple(fn(i, j)) for i in range(nu)] for j in range(nv)], float); du, dv = np.gradient(G, axis=1), np.gradient(G, axis=0); n = np.cross(du, dv); n /= np.maximum(np.linalg.norm(n, axis=2, keepdims=True), 1e-9); U, D = G + n * th / 2, G - n * th / 2
    k.setdefault('tone', 1); a.grid(nu, nv, lambda i, j: U[j, i], mat, **k); a.grid(nu, nv, lambda i, j: D[j, i], mat, flip=True, **k)
    rim = [(0, i) for i in range(nu)] + [(j, nu - 1) for j in range(1, nv)] + [(nv - 1, i) for i in range(nu - 2, -1, -1)] + [(j, 0) for j in range(nv - 2, 0, -1)]; m = len(rim)
    a.part([tuple(U[q]) for q in rim] + [tuple(D[q]) for q in rim], [[i, m + i, m + (i + 1) % m, (i + 1) % m] for i in range(m)], mat, smooth=60, **{q: v for q, v in k.items() if q in ('tone', 'col')})
def cushion(a, w, h, d, x=0, y=0, z=0, mat='bleather', puff=.35, piping=True, **m):
    """A stuffed seat, resting on y: full in the middle, drawn in at the seams."""
    n = 11; q = [math.sin(t) for t in np.linspace(-pi / 2, pi / 2, n)]; f = lambda u, v: (1 - abs(u) ** 5) ** .5 * (1 - abs(v) ** 5) ** .5
    with a.at(x, y + h * .42, z, **m):
        for s, k in ((1, .42 + puff), (-1, .42)): a.grid(n, n, lambda i, j: (q[i] * w / 2 * (1 - .03 * q[j] ** 4), s * h * k * f(q[i], q[j]), q[j] * d / 2 * (1 - .03 * q[i] ** 4)), mat, flip=s > 0, smooth=80, tone=1)
        if piping: a.tube([(w / 2 * .985 * math.copysign(abs(math.cos(t)) ** .22, math.cos(t)), 0, d / 2 * .985 * math.copysign(abs(math.sin(t)) ** .22, math.sin(t))) for t in np.linspace(0, TAU, 33)[:-1]], .0055, mat, 5, closed=True, tone=.8)
def roll(a, L, R, mat, x=0, y=0, z=0, turns=3, **m):
    """A bolt of cloth lying along x on y, its layers showing at the ends."""
    with a.at(x, y + R, z, rx=a.r.uniform(0, 6), **m):
        n = 24; R_ = lambda t: R * (1 + .025 * math.sin(t * 2 + 1) - .05 * t / TAU); a.grid(2, n + 1, lambda i, j: (L * (.5 - i), R_(j / n * TAU) * math.cos(j / n * TAU), R_(j / n * TAU) * math.sin(j / n * TAU)), mat, smooth=80, flip=False)
        a.box(L, .006, R * .2, 0, R * .955, -R * .06, mat, c=.002)
        for s in (1, -1): ring_ = [(s * L / 2, R_(t) * math.cos(t), R_(t) * math.sin(t)) for t in np.linspace(0, TAU, n + 1)[:-1]]; a.part(ring_, [list(range(n)) if s > 0 else list(range(n))[::-1]], mat, tone=.82); a.tube([(s * (L / 2 + .0005), R * (1 - .93 * q) * math.cos(q * turns * TAU), R * (1 - .93 * q) * math.sin(q * turns * TAU)) for q in np.linspace(.02, 1, 14 * turns)], R * .035, mat, 4, tone=.45)
def boarding(a, w, h, th, x=0, y=0, z=0, mat='pine', n=5, up=False, **m):
    """A panel of n boards edge to edge in the x-y plane, centred; up: the boards stand on end."""
    with a.at(x, y, z, **m):
        a.box(w - .006, h - .006, th * .6, 0, 0, -th * .1, 'ink', c=0)
        for i in range(n): q = (i + .5) / n - .5; a.box(w / n - .003 if up else w, h if up else h / n - .003, th, q * w if up else 0, 0 if up else q * h, a.r.uniform(-.001, .001), mat, c=.003, grain=1 if up else 0)
def lowshoe(a, L=.27, mat='bleather', buckle=True):
    """A man's shoe, toe to +x, heel at -x, standing on y = 0."""
    k = L / .27; sec = ((-.128, .05, .02, .03), (-.12, .082, .03, .0), (-.085, .096, .035, 0), (-.045, .09, .036, 0), (0, .072, .04, 0), (.05, .056, .046, 0), (.09, .046, .044, 0), (.122, .036, .034, .002), (.139, .022, .016, .006))
    a.loft([[(x * k, (y0 + (h - y0) * (.5 + .5 * math.sin(t)) + .006) * k, w * k * math.cos(t) * (1 if math.sin(t) < 0 else .55 + .45 * abs(math.cos(t)) ** .3)) for t in np.linspace(0, TAU, 14, endpoint=False)] for x, h, w, y0 in sec], mat, smooth=70, tone=1)
    a.loft([[(x * k, y, z * w * k * 1.08) for y, z in ((0, -1), (0, 1), (.009, 1), (.009, -1))] for x, h, w, y0 in sec], mat, smooth=30, tone=.6); a.box(.07 * k, .016, .068 * k, -.088 * k, .008, 0, mat, c=.004, tone=.6)
    a.ball(.03 * k, -.08 * k, .0905 * k, 0, 'ink', 12, 5, s=(1.25, .2, .82)); a.tube([(-.08 * k + .037 * k * math.cos(t), (.0975 - .003 * math.cos(t) - .0125 * math.sin(t) ** 2) * k, .026 * k * math.sin(t)) for t in np.linspace(0, TAU, 17)[:-1]], .0035, mat, 5, closed=True)
    if buckle: a.torus(.02, .003, .012 * k, .077 * k, 0, 'brass', 12, 5, s=(.7, 1, 1), rz=-.25); a.box(.034, .004, .066 * k, .012 * k, .073 * k, 0, mat, c=.0015, rz=-.25)
def moulding(a, w, h, mat='gold', d=.032):
    """A carved picture frame round w x h (outside), facing +z."""
    a.loft([[(sx * (w / 2 - o), sy * (h / 2 - o), z) for sx, sy in ((1, 1), (-1, 1), (-1, -1), (1, -1))] for o, z in ((0, -d / 2), (0, d * .2), (.01, d * .5), (.022, d * .32), (.032, d * .4), (.046, d * .05), (.05, -d * .1))], mat, caps=False, smooth=15)
    a.box(w - .02, h - .02, .006, 0, 0, -d / 2 + .002, 'dark', c=0); [a.ball(.02, sx * (w / 2 - .02), sy * (h / 2 - .02), d * .3, mat, 9, 5, s=(1, 1, .5)) for sx in (1, -1) for sy in (1, -1)]
def picture(a, w, h, fn, z=.0, n=44):
    """A painted canvas: fn(u, v) -> colour, u and v from 0 to 1 (left to right, foot to head)."""
    m = max(8, round(n * h / w)); a.grid(n, m, lambda i, j: ((i / (n - 1) - .5) * w, (j / (m - 1) - .5) * h, z), 'oils', colf=lambda p: fn(p.x / w + .5, p.y / h + .5), tone=1)
def pillow(a, w=.32, d=.52, h=.1, mat='linen', dent=.35, n=15, bed=lambda x, z: 0):
    """A soft pillow lying on y = 0, w along x: plump in the middle, slack towards its corners, creased, with the hollow a head leaves (dent, a share of h).
    bed(x, z): the shape of what it lies on."""
    q = [math.sin(t) for t in np.linspace(-pi / 2, pi / 2, n)]; o = a.r.random() * 30
    def at(i, j, up):
        u, v = q[i], q[j]; x = u * w / 2 * (1 - .09 * (1 - v * v)); z = v * d / 2 * (1 - .06 * (1 - u * u)); f = max(0, (1 - u ** 4) * (1 - v ** 4)) ** .55  # the sides draw in, the corners stand out
        if not up: return x, h * .3 * (1 - f) + bed(x, z), z
        fold = noise.noise(Vector((x * 9 + o, z * 9, 0))) * .1 + noise.noise(Vector((x * 24, z * 15 + o, 1))) * .05 * (1 + abs(u * v))
        return x, h * (.3 + f * (.7 + fold - dent * math.exp(-(u / .62) ** 2 - (v / .42) ** 2))) + bed(x, z), z
    for up in (True, False): a.grid(n, n, lambda i, j: at(i, j, up), mat, flip=up, smooth=80, tone=1)
def cover(a, x0, x1, W, top, foot, mat='wool', nx=16, nz=13, th=.014, fold=.0, foldmat=None, amp=.006):
    """Bedclothes, one closed body: from x0 to x1 and W(x) to either side, their upper face at top(x, z), filled down to foot(x, z).
    fold: so much of the head end is turned back over the rest."""
    o = a.r.random() * 30; V_ = [math.sin(t) for t in np.linspace(-pi / 2, pi / 2, nz)]
    def skin(x, z, lift): return top(x, z) + lift + amp * (noise.noise(Vector((x * 5 + o, z * 11, 0))) + .7 * noise.noise(Vector((x * 13, z * 9 + o, 3))) + .8 * math.sin(x * 17 + z * 23 + 5 * noise.noise(Vector((x * 3, z * 3, o)))) * min(1, abs(z) / W(x)))
    def body(xa, xb, n, lift, out, m, tone):
        rings = []
        for i in range(n):
            t = i / (n - 1); x = xa + (xb - xa) * t; e = min(1, min(t, 1 - t) * (xb - xa) / .02); ww = W(x) + out  # e: the hems are rounded off
            zs = [v * ww for v in V_]; up = [(x, skin(x, z, lift - (1 - e) * .5 * th - (th * .5 if abs(z) > ww * .999 else 0)), z) for z in zs]
            rings.append(up + [(x, min(y - th * .3, foot(x, z)), z) for _, y, z in reversed(up)])
        a.loft(rings, m, smooth=70, tone=tone)
    body(x0 + fold * .5, x1, nx, 0, 0, mat, 1)
    if fold: body(x0, x0 + fold, 6, th, .004, foldmat or mat, 1 if foldmat else 1.12)
def madebed(a, x0, x1, W, edge, y, mat='wool', drop=.06, foldmat='linen'):
    """The bedclothes of an empty bed whose mattress lies at y, falling over its edge to either side."""
    def top(x, z): q = max(0, (abs(z) - edge) / (W - edge)); return y + .032 + .01 * math.cos(z / W * 1.5) - drop * q ** 2
    cover(a, x0, x1, lambda x: W, top, lambda x, z: y - .02 if abs(z) < edge else y - .02 - drop, mat, fold=.17, foldmat=foldmat)
def blanket(a, w=.5, d=.4, h=.1, mat='wool'):
    """Folded in three, the folds to the front."""
    n = max(3, min(5, round(h / .035))); t = h / n
    for i in range(n):
        o = a.r.uniform(-.008, .008); sec = [(-.5, .12), (-.46, 0), (.44, 0), (.485, .15), (.5, .5), (.485, .85), (.44, 1), (-.46, 1), (-.5, .88)]
        a.loft([[(x * (w - .012 * i) + o, t * (i + y * .97 + .02), z * d) for z, y in sec] for x in (-.5, -.49, 0, .49, .5)], mat, smooth=60, tone=a.r.uniform(.93, 1.05))
def swags(k, amp, key):
    """Folds for hanging cloth: soft pleats running down, deeper towards the foot."""
    f = lambda vs, ns: np.array([amp * (math.sin(p[0] * k + 2.5 * noise.noise(Vector((p[0] * 4 + key, p[1] * 2.5, 0)))) * min(1, max(.15, -p[1] * 2.2)) + .7 * noise.noise(Vector((p[0] * 9, p[1] * 6 + key, p[2] * 9)))) for p in vs]); f.key = ('swags', k, amp, key); return f
def coat(a, mat='navy', trim='gold', L=.85):
    """Hung from a peg at y = 0, against a wall at -z."""
    ring = lambda y, w, d: [(w * math.cos(t), y, d * math.sin(t) - .012) for t in np.linspace(0, TAU, 20, endpoint=False)]; ye = -.72 * L
    def body(t):
        t.loft([ring(.0, .04, .032), ring(-.035, .075, .046), ring(-.075, .165, .058), ring(-.12, .19, .066), ring(-.35, .165, .072), ring(-L * .62, .18, .08), ring(-L, .235, .092)], mat); [t.tube([(s * .13, -.085, 0), (s * .19, -.16, .004), (s * .222, -.36, .02), (s * .212, ye, .045)], [.05, .056, .05, .047], mat, 12, res=4) for s in (1, -1)]
    tree = a.garment(body, mat, .014, .2, 3, swags(46, .009, L), tone=1); hit = lambda x, y, up=.003: (lambda q: V(x, y, (q[0].z if q[0] else .08) + up))(tree.ray_cast(V(x, y, .6), V(0, 0, -1), 1))
    def band(path, w, m, up=.004): p = spline([V(*q, 0) for q in path], 5); G = [[hit(c.x + w * u, c.y, up if abs(u) < .45 else -.004) for u in (-.5, -.38, .38, .5)] for c in p]; a.grid(4, len(p), lambda i, j: G[j][i], m, flip=True, tone=1)
    a.tube([hit(.004, -.1 - i * (L - .12) / 9, .0015) for i in range(10)], .0025, 'ink', 4)
    if trim: [band([(s * .03, -.09), (s * .062, -.2), (s * .05, -.38), (s * .034, -.5)], .042, trim) for s in (1, -1)]
    [a.lathe([(.01, -.001), (.008, .005), (0, .007)], 8, *hit(s * (.105 - .006 * k), -.17 - k * .075, .001), 'gold' if trim == 'gold' else 'brass', 'z', smooth=80) for k in range(5) for s in (1, -1)]
    a.tube([(.075 * math.cos(t), -.03 - .03 * math.sin(t) * (math.sin(t) > 0), .055 * math.sin(t) - .01) for t in np.linspace(0, TAU, 15)[:-1]], .017, mat, 7, closed=True, flat=1.5, tone=.9)
    for s in (1, -1):
        with a.at(s * .212, ye + .03, .043, rx=-.1): a.lathe([(.047, -.036), (.056, -.034), (.055, .034), (.046, .037), (.036, .03)], 14, mat=trim or mat, smooth=50, tone=1)
