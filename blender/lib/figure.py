"""People. A figure faces +x, stands on y = 0, and is about 1.68 m tall. A pose gives the pelvis,
the lean of the back, and where hands and feet are; elbows and knees follow by two-bone IK."""
from .kit import *
from . import skin
from .skin import KNUCKLE, PHALANX, CURL, FIST, ZONE
UA, LA, TH, SH = .29, .27, .42, .41

def ik(a, b, l1, l2, hint):
    a, b = Vector(a), Vector(b); d = b - a; L = d.length
    if L > (l1 + l2) * .995: b = a + d * ((l1 + l2) * .995 / L); d = b - a; L = d.length
    n = d.normalized(); h = Vector(hint); h = h - n * h.dot(n); h = h.normalized() if h.length > 1e-4 else Vector((1, 0, 0))
    x = (l1 * l1 - l2 * l2 + L * L) / (2 * L); y = math.sqrt(max(0, l1 * l1 - x * x)); return a + n * x + h * y, b

KIT = {
    'sailor': dict(top='coat', legs='duck', shoe='bleather', hat='round', hair='hair', kerch='kerch', sleeve='coat', slops=True, waist='shirt'),
    'bare': dict(top='shirt', legs='duck', shoe=None, hat=None, hair='hair', kerch='kerch', sleeve='shirt', slops=True, waist=None),
    'cap': dict(top='shirt', legs='bluec', shoe='bleather', hat='cap', hair='hair', kerch='kerch', sleeve='shirt', slops=True, waist='bleather'),
    'gun': dict(top='skin', legs='duck', shoe=None, hat='band', hair='hair', kerch=None, sleeve='skin', slops=True, waist='kerch'),
    'marine': dict(top='scarlet', legs='linen', shoe='bleather', hat='shako', hair='hair', kerch='bleather', sleeve='scarlet', belts=True, tails='scarlet', cuff='navy', waist=None),
    'officer': dict(top='navy', legs='linen', shoe='bleather', hat='bicorne', hair='hair', kerch='linen', sleeve='navy', tails='navy', cuff='linen', vest='linen', stock=True, waist=None),  # a lieutenant: no epaulettes before 1812
    'captain': dict(top='navy', legs='linen', shoe='bleather', hat='bicorne', hair='hair', kerch='linen', sleeve='navy', tails='navy', cuff='navy', lapel='navy', vest='linen', stock=True, waist=None, epaul=2),
    'admiral': dict(top='navy', legs='linen', shoe='bleather', hat='bicorne', hair='hairf', kerch='linen', sleeve='navy', tails='navy', cuff='navy', lapel='navy', vest='linen', stock=True, waist=None, epaul=2, stars=True, onearm=True),
    'mid': dict(short=True, top='navy', legs='linen', shoe='bleather', hat='round', hair='hair', kerch='linen', sleeve='navy', vest='linen', stock=True, waist=None),
    'surgeon': dict(top='linen', legs='wool', shoe='bleather', hat=None, hair='hairf', kerch='linen', sleeve='linen', stock=True, waist='bleather', apron='linen'),
    'cook': dict(top='shirt', legs='wool', shoe='bleather', hat='cap', hair='hairf', kerch='kerch', sleeve='shirt', slops=True, waist='bleather', apron='duck', peg=True),
    'artisan': dict(top='shirt', legs='wool', shoe='bleather', hat='cap', hair='hairf', kerch='kerch', sleeve='shirt', slops=True, waist='bleather', apron='leather'),
}
def lerp_(a, b, t): return a + (b - a) * t
def ring(c, ux, uz, rx, rz, n=12, p=2.0):
    out = []
    for i in range(n):
        t = TAU * i / n; ca, sa = math.cos(t), math.sin(t); k = (abs(ca) ** p + abs(sa) ** p) ** (-1 / p); out.append(c + ux * (rx * ca * k) + uz * (-rz * sa * k))
    return out
# --- hands: sculpted once, then reused
_sc = {}
def sculpt(key, fn, voxel, ratio, relax):
    if key not in _sc: t = Asset(key); ASSETS.pop(); t.fuse(fn, 'skin', voxel, ratio, relax); _sc[key] = (np.array(t.P), t.F)
    return _sc[key]
def handshape(curl, thumb):
    """x along the hand from the wrist, y towards the thumb, z out of its back. The knuckles stand a little back, so that a closed hand goes round what it holds."""
    def draw(t):
        t.loft([ring(V(x, y, z), V(0, 1, 0), V(0, 0, 1), ry, rz, 12, 2.4) for x, y, z, ry, rz in ((-.03, 0, 0, .0245, .018), (-.005, 0, .001, .0265, .0175), (.02, .001, .007, .034, .0165), (.045, .001, .0155, .0395, .0145), (.063, .0, .0205, .0395, .0115), (.071, 0, .021, .036, .008))], 'skin')
        t.ball(.0175, .02, .024, -.001, 'skin', 10, 7, s=(1.5, .95, .85), rz=.5); t.ball(.014, .026, -.022, .001, 'skin', 10, 7, s=(1.7, .8, .8))
        for i in range(4):
            y = .0305 - i * .0203; k = (.95, 1.05, 1.0, .8)[i]; R = (.0092, .0095, .0091, .0079)[i]; q = V(KNUCKLE[0] - .002 * abs(i - 1.2), y, KNUCKLE[1] - .0016 * abs(i - 1.2)); f = 0; pts = [q - V(.014, 0, .004), q]; rr = [R * .9, R * 1.16]
            for c, L in zip(curl, PHALANX): f += c; e = q + V(math.cos(f), (.05 - i * .035) * (1 - f / 3), -math.sin(f)) * L * k; pts += [q.lerp(e, .5), e]; rr += [R * .96, R * 1.03]; q = e
            rr[-1] = R * .72; t.tube(pts, rr, 'skin', 9); t.ball(R * .8, *pts[-1], 'skin', 8, 6)
        t.tube(thumb, [.0145, .0125, .0118, .0088], 'skin', 9); t.ball(.0092, *thumb[-1], 'skin', 8, 6)
    return draw
THUMB = (V(.008, .021, -.001), V(.032, .041, -.004), V(.052, .05, -.009), V(.071, .055, -.017)); THUMB_ROUND = (V(.008, .021, -.001), V(.04, .036, -.010), V(.062, .036, -.022), V(.080, .029, -.034))
def isthumb(q):
    """Whether a point of the hand at rest belongs to the thumb."""
    d = np.full(len(q), 9.)
    for a, b in zip(THUMB[:-1], THUMB[1:]): a, b = np.array(a), np.array(b); t = np.clip((q - a) @ (b - a) / ((b - a) @ (b - a)), 0, 1); d = np.minimum(d, np.linalg.norm(q - a - t[:, None] * (b - a), axis=1))
    return skin.ss(.02, .0135, d)
def hand(a, h, d, up, side, grip):
    """At the wrist h, pointing along d, thumb towards up."""
    P, F = sculpt('fist' if grip else 'openhand', handshape(FIST, THUMB_ROUND) if grip else handshape(CURL, THUMB), .0044, .085, 1)
    d = Vector(d).normalized(); u = Vector(up); u = u - d * u.dot(d); u = u.normalized() if u.length > .1 else Vector((0, 0, 1)); m = Matrix((d, u, d.cross(u) * side)).transposed().to_4x4(); m.translation = Vector(h); a.hands = {**getattr(a, 'hands', {}), a.bind[-1:]: a.stack[-1] @ m}; a.isthumb = isthumb
    knuckle = lambda q: (lambda k: (1 + .06 * k, 1 - .10 * k, 1 - .12 * k))(bump(q.x - .066, .011) * max(0, min(1, (q.z - .012) / .01)))
    with a.mat(m): a.part(P, F, 'skin', smooth=80, tone=1, colf=knuckle)
# --- the head: one skin from chin to crown, its features raised on a face of sensible proportions
def cubic(xs, ys):
    """Natural cubic spline through points, as a function."""
    xs, ys = np.array(xs, float), np.array(ys, float); n = len(xs); h = np.diff(xs); A = np.eye(n); r = np.zeros(n)
    for i in range(1, n - 1): A[i, i - 1:i + 2] = h[i - 1], 2 * (h[i - 1] + h[i]), h[i]; r[i] = 3 * ((ys[i + 1] - ys[i]) / h[i] - (ys[i] - ys[i - 1]) / h[i - 1])
    c = np.linalg.solve(A, r)
    def f(x):
        i = int(np.clip(np.searchsorted(xs, x) - 1, 0, n - 2)); t = x - xs[i]; b = (ys[i + 1] - ys[i]) / h[i] - h[i] * (2 * c[i] + c[i + 1]) / 3; d = (c[i + 1] - c[i]) / (3 * h[i]); return float(ys[i] + b * t + c[i] * t * t + d * t ** 3)
    return f
_y = (-.012, .0, .02, .04, .06, .08, .1, .12, .14, .165, .19, .212, .229, .24, .246)
XF = cubic(_y, (.028, .052, .073, .075, .0775, .078, .078, .078, .083, .083, .074, .056, .036, .016, .0))
XB = cubic(_y, (.03, .036, .046, .058, .076, .09, .1, .106, .108, .104, .092, .073, .05, .025, .0))
WD = cubic(_y, (.03, .038, .05, .059, .065, .0695, .0725, .0755, .078, .0785, .073, .06, .042, .022, .0))
CX = -.008; TOPY = .246
NOSE = cubic((.0775, .0805, .085, .09, .1, .112, .122, .132), (0, .014, .0245, .0262, .0195, .0115, .0055, .001))
FACES = [dict(nose=1, jaw=1, cheek=1, brow=1), dict(nose=1.22, jaw=.94, cheek=.6, brow=1.4), dict(nose=.82, jaw=1.08, cheek=1.3, brow=.8), dict(nose=1.1, jaw=1.05, cheek=.4, brow=1.6), dict(nose=.95, jaw=.92, cheek=1.0, brow=1.1), dict(nose=1.3, jaw=1.02, cheek=.8, brow=1.2)]
bump = lambda v, s: math.exp(-(v / s) ** 2 / 2)
def facex(y, z, F):
    """How far forward the face stands at height y, z from the middle."""
    w = max(1e-4, WD(y) * (1 + (F['jaw'] - 1) * bump(y - .02, .03))); u = min(1, abs(z) / w); x = CX + (XF(y) - CX) * (1 - u ** 2.35) ** (1 / 2.35); az = abs(z)
    if .0775 < y < .132: x += max(0, NOSE(y)) * F['nose'] * bump(z, .0108 if y < .088 else .0078 + .1 * max(0, .098 - y) if y < .098 else .0074 + .03 * max(0, y - .108))
    x += .0085 * F['nose'] * bump(y - .0845, .0045) * bump(az - .0128, .0055)                      # wings of the nose
    x -= .0125 * bump(y - .1145, .0095) * bump(az - .0305, .0135); x += .0045 * F['brow'] * bump(y - .133, .006) * bump(az - .028, .018)  # sockets, brow
    x += .0055 * F['cheek'] * bump(y - .09, .012) * bump(az - .045, .014); x -= .004 / F['cheek'] ** .5 * bump(y - .055, .014) * bump(az - .043, .012)
    x += .0052 * bump(y - .0605, .0036) * bump(z, .0165); x -= .0042 * bump(y - .0558, .0014) * bump(z, .019); x += .0056 * bump(y - .0505, .0042) * bump(z, .0135)  # lips
    x -= .0055 * bump(y - .0415, .0045) * bump(z, .017); x += .0075 * F['jaw'] * bump(y - .022, .0105) * bump(z, .017); x -= .0012 * bump(y - .07, .005) * bump(z, .0035)
    return x
FY = (-.012, -.004, .004, .012, .02, .028, .035, .0405, .0445, .048, .0515, .0545, .0572, .0602, .0635, .068, .073, .077, .0805, .084, .088, .0925, .098, .104, .1095, .1145, .1195, .125, .1305, .136, .143, .153, .167, .184, .202, .219, .233, .242)
FU = (0, .075, .15, .23, .31, .39, .47, .56, .66, .77, .88, .96)
_heads = {}
def headskin(n, F=None):
    if n in _heads: return _heads[n]
    F = F or FACES[n]; col = [(u, 1) for u in FU[:0:-1]]; col = [(-u, 1) for u in FU[:0:-1]] + [(u, 1) for u in FU] + [(u, -1) for u in (1.0, .9, .65, .35, 0, -.35, -.65, -.9, -1.0)]
    P = []; m = len(col)
    for y in FY:
        for u, s in col: w = WD(y) * (1 + (F['jaw'] - 1) * bump(y - .02, .03)); z = w * u; P.append((facex(y, z, F) if s > 0 else CX - (XB(y) + CX) * max(0, 1 - abs(u) ** 2.3) ** (1 / 2.3), y, z))
    f = [[j * m + i, (j + 1) * m + i, (j + 1) * m + (i + 1) % m, j * m + (i + 1) % m] for j in range(len(FY) - 1) for i in range(m)]; P += [(CX, TOPY, 0), (0, -.014, 0)]; t = (len(FY) - 1) * m; q = len(P)
    f += [[t + i, q - 2, t + (i + 1) % m] for i in range(m)] + [[i, (i + 1) % m, q - 1] for i in range(m)]; _heads[n] = (P, f); return _heads[n]
def complexion(p):
    y, z = p.y, abs(p.z); lip = max(bump(y - .0608, .0028) * bump(z, .0135), bump(y - .0505, .0036) * bump(z, .012)) if p.x > .05 else 0; line = bump(y - .0558, .0012) * bump(z, .017) if p.x > .05 else 0
    red = (.7 * bump(y - .088, .013) * bump(z - .04, .017) + .8 * bump(y - .088, .009) * bump(z, .013)) if p.x > .03 else 0; beard = max(0, 1 - abs(y - .025) / .05) * (1 if z > .02 or y < .04 or y > .064 else .3) * (1 if p.x > -.01 else 0); eye = bump(y - .113, .011) * bump(z - .031, .014) if p.x > .04 else 0
    c = np.array((1., 1., 1.)); c = c * (1 - red * np.array((-.04, .15, .17))) * (1 - .15 * beard * np.array((1.25, 1, .75))) * (1 - eye * np.array((.12, .18, .16))) * (1 - lip * np.array((.12, .4, .36))) * (1 - .5 * line); return tuple(c)
def scalp(phi, y):
    """The skull's surface at height y in direction phi (0 ahead, pi behind)."""
    c, s = math.cos(phi), math.sin(phi); R = (XF(y) - CX) if c > 0 else (XB(y) + CX); R, w = max(R, 1e-4), max(WD(y), 1e-4); r = ((abs(c) / R) ** 2.3 + (abs(s) / w) ** 2.3) ** (-1 / 2.3); return V(CX + r * c, y, r * s)
def hairline(phi, o):
    d = math.degrees(abs((phi + pi) % TAU - pi)); return float(np.interp(d, (0, 14, 30, 46, 58, 68, 74, 81, 86, 92, 108, 116, 126, 145, 180), (.21, .207, .21, .196, .168, .152, .098, .082, .1, .132, .126, .07, .036, .026, .022))) + .006 * noise.noise((d * .05, o, phi * .1))
def hair(a, mat, r, master=False):
    """Combed back in locks from the brow to the nape, cut in side whiskers before the ears."""
    o = r.random() * 40; n = 44; T_ = (0, .015, .07, .17, .3, .44, .58, .72, .85, .95); vs, uv = [], []; g = 1 if master else r.uniform(.75, 1.45)
    for j, t in enumerate(T_):
        for i in range(n + 1):
            ph = i / n * TAU; y0 = hairline(ph, o); y = y0 + (TOPY - .0005 - y0) * math.sin(t * pi / 2) ** (1.0 if y0 > .1 else 1.15); p = scalp(ph, y); c = V(CX, .125, 0); lock = noise.noise((math.cos(ph) * 5 + o, math.sin(ph) * 5, t * 1.2)) + .6 * noise.noise((math.cos(ph) * 12 + o, math.sin(ph) * 12, t * 1.6))
            vs.append(tuple(p + (p - c).normalized() * (-.003 if j == 0 else (.0045 if j == 1 else .0085 + .004 * math.sin(t * pi)) * (1 + .75 * lock)))); uv.append((t * .3 + o, ph * .42))
    k = n + 1; fs = [[j * k + i, (j + 1) * k + i, (j + 1) * k + i + 1, j * k + i + 1] for j in range(len(T_) - 1) for i in range(n)]; vs.append((CX, TOPY + .0085, 0)); uv.append((.3 + o, 0)); b = (len(T_) - 1) * k; fs += [[b + i, len(vs) - 1, b + i + 1] for i in range(n)]
    a.part(vs, fs, mat, uv=uv, smooth=75, tone=g)
    a.zone = ZONE['queue']; q = [(-.112, .062, 0), (-.128, .045, 0), (-.133, .015, .002), (-.131, -.03, .001), (-.129, -.075, 0), (-.127, -.098, 0)]; a.tube(q, [.02, .0125, .0125, .0115, .009, .002], mat, 9, res=3, tone=g); a.tube([(-.131, .036 - i * .0045, 0) if False else (-.1305 + .0145 * math.cos(t), .038 - t * .0011, .0145 * math.sin(t)) for i, t in enumerate(np.linspace(0, 19, 38))], .0032, 'black', 4)
    [a.tube([(-.143, .034, 0), (-.152, .03, s * .018), (-.149, .012, s * .024)], [.003, .007, .002], 'black', 5, flat=.4, res=2) for s in (1, -1)]; a.zone = None
def bicorne(a, lace):
    """Cocked hat, worn athwart: two leaves turned up against the crown and meeting at the points."""
    def leaf(s, u, v, e=0): c = max(0, 1 - abs(u) ** 2.3); return V(s * (.004 + (.108 * c ** .55 + e) * (1 - .62 * v ** 1.2)), -.004 - .02 * c * (s > 0) * .4 + (.014 + .168 * c ** .85) * v + .012 * abs(u) ** 3, u * .235)
    U = [math.sin(q) for q in np.linspace(-pi / 2, pi / 2, 19)]
    for s in (1, -1):
        for e, inn in ((.0035, False), (-.0035, True)): a.grid(19, 6, lambda i, j: leaf(s, U[i], j / 5, e), 'black', flip=(s > 0) == inn, smooth=70, tone=1.0)
        a.tube([leaf(s, u, 1) for u in U], .0055 if lace else .0042, 'gold' if lace else 'black', 6)
    a.ball(.1, 0, -.012, 0, 'black', 14, 7, s=(1.0, 1.12, .84), bot=.5)
    p, q = leaf(1, -.3, .95, .007), leaf(1, -.24, .3, .007); a.tube([p, p.lerp(q, .5) + V(.003, 0, 0), q], .012, 'gold', 6, flat=.3, up=(1, 0, 0)); c = p.lerp(q, .12); a.ball(.024, *c, 'black', 10, 6, s=(.32, 1, 1)); a.ball(.0075, *(q + V(.004, 0, 0)), 'gold', 8, 5)
def headshape(a, m, kit, r, master=False):
    """m: matrix of the head (origin at the top of the neck, x forward). master: the plain face from which the page makes everybody's (src/skin.js)."""
    was = a.bind, a.zone; r = random.Random(a.name + 'head'); n = r.randrange(len(FACES)); F = dict(nose=1, jaw=1, cheek=1, brow=1) if master else FACES[n]; P, Fc = headskin('master' if master else n, F)
    with a.mat(m):
        a.bind = '=head'; a.part(P, Fc, 'skin', smooth=85, tone=1 if master else r.uniform(.84, 1.06), colf=complexion); a.bind = 'neck'; a.tube([(-.022, -.085, 0), (-.018, -.05, 0), (-.013, -.02, 0), (-.008, .035, 0)], [.068, .055, .0525, .05], 'skin', 16, res=2, caps=False, tone=1); a.bind = '=head'
        for s in (1, -1):
            ex = facex(.1135, s * .031, F) - .0068; a.ball(.0118, ex, .1135, s * .031, 'eye', 9, 6); a.ball(.0060, ex + .0088, .1130, s * .0318, 'iris', 9, 4, s=(.62, 1, 1)); a.ball(.0027, ex + .0121, .1130, s * .0320, 'ink', 6, 4, s=(.45, 1, 1))
            a.zone = ZONE['lid']; a.ball(.0133, ex - .0004, .1138, s * .031, 'skin', 11, 5, s=(1, 1, 1.12), bot=.5, tone=.9, rz=.16, rx=s * .1); a.zone = None; a.ball(.0128, ex - .0004, .113, s * .031, 'skin', 8, 4, s=(1, 1, 1.12), top=.5, tone=.92, rz=-.36)
            a.tube([(facex(y, s * z, F) + .0012, y, s * z) for y, z in ((.129, .0125), (.1328, .024), (.1325, .036), (.127, .047))], [.0022, .0042, .0036, .0015], kit['hair'], 6, res=2, flat=.6, up=(1, 0, 0))
            with a.at(-.006, .1, s * .0735, ry=s * -.42, s=(1, 1, s)): a.ball(.021, 0, 0, .002, 'skin', 10, 7, s=(.62, 1.38, .3), rz=.14, tone=.8, col=(1.03, .88, .84)); a.tube([(-.004, -.024, .004), (.005, -.022, .005), (.006, -.012, .006), (.0125, .004, .004), (.013, .019, .006), (.003, .029, .009), (-.01, .022, .011), (-.0125, .005, .011), (-.007, -.012, .008), (-.003, -.024, .005)], .0034, 'skin', 6, res=2, tone=.95, col=(1.04, .9, .86))
        if kit['hat'] != 'bald': hair(a, kit['hair'], r, master)
        h = kit['hat']; a.zone = ZONE['hat']
        if h == 'round':
            with a.at(-.012, .176, 0, rz=.07, s=(1.1, 1.06, 1.0)): a.lathe([(.088, .004), (.15, .001), (.172, .006), (.18, .013), (.177, .0165), (.15, .0135), (.108, .019), (.1, .03), (.097, .085), (.093, .103), (.08, .112), (0, .115)], 20, mat='black', smooth=60); a.lathe([(.1015, .024), (.1035, .028), (.103, .046), (.1, .05)], 20, mat='navy', smooth=60); a.tube([(-.09, .036, .035), (-.13, .03, .046), (-.17, .0, .05), (-.185, -.045, .052)], [.007, .012, .011, .006], 'navy', 6, flat=.25, res=3)
        elif h == 'bicorne':
            with a.at(-.012, .18, 0, s=.95): bicorne(a, kit.get('lace', kit.get('epaul')))
        elif h == 'cap':  # a knitted cap, its edge turned up, the crown fallen a little back and to one side
            c = ('kerch', 'navy', 'wool')[r.randrange(3)]; n = 30; lump = lambda x, y, z: noise.noise((x * 16, y * 16, z * 16))
            def ringed(y, R, ox=0., oz=0., q=0.): return [(-.014 + ox + (R + q * lump(math.cos(t), y * 9, math.sin(t))) * math.cos(t) * 1.04, .150 + y - .07 * R * math.cos(t) + q * lump(math.cos(t), 3, math.sin(t)), oz - (R + q * lump(math.cos(t), y * 9, math.sin(t))) * .94 * math.sin(t)) for t in np.linspace(0, TAU, n, endpoint=False)]
            a.loft([ringed(*v) for v in ((.012, .096), (.022, .1015, 0, 0, .002), (.045, .1035, -.003, 0, .004), (.067, .0995, -.005, .002, .006), (.088, .0865, -.012, .004, .006), (.105, .064, -.020, .007, .006), (.116, .036, -.024, .009, .004), (.118, .008, -.026, .010))], c, smooth=80, tone=1.05)
            a.loft([ringed(*v) for v in ((.002, .097), (-.004, .1025, 0, 0, .001), (-.002, .1085, 0, 0, .002), (.016, .1105, 0, 0, .003), (.030, .1085, 0, 0, .002), (.034, .1035, 0, 0, .001), (.028, .098))], c, caps=False, smooth=80, tone=.88)
        elif h == 'band': a.lathe([(.099, -.014), (.104, -.008), (.104, .012), (.099, .018)], 20, -.012, .166, 0, 'kerch', smooth=60, rz=.12); a.ball(.014, -.118, .152, .012, 'kerch', 9, 6); [a.tube([(-.12, .152, .01), (-.15, .1, .02 + s * .015), (-.155, .035, .02 + s * .03)], [.007, .015, .005], 'kerch', 6, flat=.3, res=3) for s in (1, -1)]
        elif h == 'shako': a.lathe([(.09, .004), (.145, .001), (.16, .007), (.168, .013), (.164, .016), (.14, .013), (.106, .019), (.101, .03), (.106, .135), (.1, .143), (0, .145)], 20, -.012, .172, 0, 'black', smooth=45); a.torus(.105, .006, -.012, .204, 0, 'gold', 20, 5); a.box(.007, .055, .042, .0935, .258, 0, 'brass', c=.003); a.tube([(.09, .29, 0), (.1, .335, 0), (.09, .385, 0)], [.009, .019, .006], 'linen', 9, res=4, wob=.35)
    a.bind, a.zone = was
def frame_(p, d, hint=(1, 0, 0)):
    """A matrix at p whose y axis runs along d."""
    d = Vector(d).normalized(); h = Vector(hint); h = h - d * h.dot(d); h = h.normalized() if h.length > 1e-3 else d.orthogonal().normalized(); m = Matrix((h, d, h.cross(d))).transposed().to_4x4(); m.translation = Vector(p); return m
def footshape(shod):
    def draw(t):
        B = lambda R, *q, s=(1, 1, 1): t.ball(R, *q, 'skin', 12, 8, s=s)
        if shod:
            t.tube([(-.002, .038, 0), (-.004, .01, 0)], [.040, .041], 'skin', 14); B(.037, -.036, -.008, 0, s=(1.05, 1.0, .93)); t.tube([(-.03, -.012, 0), (.03, -.004, .001), (.075, -.017, .003), (.11, -.024, .003)], [.034, .036, .030, .024], 'skin', 14, res=3)
            B(.042, .085, -.027, .002, s=(1.1, .52, 1.02)); B(.035, .128, -.028, .001, s=(1.2, .52, 1.05)); t.box(.17, .012, .07, .035, -.034, 0, 'skin', c=.004); return
        t.tube([(0, .06, 0), (-.004, .01, 0)], [.034, .036], 'skin', 14); B(.034, -.036, -.013, 0, s=(1.05, .95, .9)); t.tube([(-.03, -.014, 0), (.025, -.006, .001), (.065, -.019, .003), (.095, -.027, .003)], [.031, .033, .026, .018], 'skin', 14, res=3); B(.038, .083, -.031, .002, s=(1.05, .40, 1.08))
        for i in range(5): z = (-.027, -.0095, .0055, .019, .031)[i]; L = (.062, .064, .057, .048, .037)[i]; R = (.0125, .0088, .0084, .0082, .008)[i]; x = .092 - .004 * i; t.tube([(x, -.031, z), (x + L * .55, -.0315, z * 1.08), (x + L, -.0375, z * 1.1)], [R, R * .95, R * .9], 'skin', 8, res=2)
    return draw
def shoe(a, p, d, mat, up=(0, 1, 0), side=1):
    """A foot, bare or in a shoe: p is a little under the ankle, .045 over the sole. side: +1 the right, whose great toe is to the left."""
    d = Vector(d).normalized(); u = Vector(up); z = d.cross(u).normalized(); u = z.cross(d); m = Matrix((d, u, z * side)).transposed().to_4x4(); m.translation = Vector(p)
    P, F = sculpt('shoe' if mat else 'foot', footshape(bool(mat)), .0062, .16 if mat else .22, 2); P = P.copy(); P[:, 1] = np.maximum(P[:, 1], -.034 if mat else -.043)
    with a.mat(m):
        if not mat: a.part(P, F, 'skin', smooth=80, tone=.96); return
        a.part(P, F, mat, smooth=70, tone=1.25)
        out = [(-.074, .018), (-.066, .030), (-.04, .036), (.0, .033), (.04, .036), (.085, .0445), (.125, .040), (.155, .026), (.168, .010)]; rim = [(x, w) for x, w in out] + [(x, -w) for x, w in out[::-1]]
        with a.at(0, -.033, 0, rx=pi / 2): a.extrude(rim, .010, mat=mat, c=.002, tone=.8)
        a.box(.05, .012, .064, -.047, -.0335, 0, mat, c=.003, tone=.8); a.tube([(.052, .022, .02), (.068, .013, .021), (.068, .013, -.021), (.052, .022, -.02)], .0028, 'pewter', 5, closed=True)

def folds(limbs, seed, body=.0022, gather=None):
    """How the cloth lies: creases across a joint, deepest on its inner side; long drags along a limb; fullness gathered into a belt. limbs: [(a, b, radius, joint strength at b, at a, the inner side of the joint)]."""
    A = [np.array(q[0]) for q in limbs]; D = [np.array(q[1]) - np.array(q[0]) for q in limbs]
    def f(vs, ns):
        m = len(vs); best = np.full(m, 9.); S = np.zeros(m); K = np.zeros(m); TH_ = np.zeros(m); IN = np.zeros(m)
        for a_, d, q in zip(A, D, limbs):
            L = np.linalg.norm(d); t = np.clip((vs - a_) @ d / L ** 2, 0, 1); v = vs - a_ - t[:, None] * d; dist = np.linalg.norm(v, axis=1) - q[2]; hit = dist < best; u = np.array(q[5]) if len(q) > 5 else np.array((1., 0, 0)); u = u - d * (u @ d) / L ** 2; u /= max(np.linalg.norm(u), 1e-6); w = np.cross(d / L, u)
            best = np.where(hit, dist, best); S = np.where(hit, t * L, S); TH_ = np.where(hit, np.arctan2(v @ w, v @ u), TH_); IN = np.where(hit, .35 + .65 * np.clip(.5 + v @ u / (2 * q[2]), 0, 1), IN)
            K = np.where(hit, q[3] * np.exp(-((1 - t) * L / .075) ** 2) + (q[4] if len(q) > 4 else 0) * np.exp(-(t * L / .085) ** 2), K)
        n1 = np.array([noise.noise((p[0] * 6 + seed, p[1] * 6, p[2] * 6)) for p in vs]); n2 = np.array([noise.noise((p[0] * 17, p[1] * 5 + seed, p[2] * 17)) for p in vs]); n3 = np.array([noise.noise((p[0] * 12 + seed, p[1] * 12 - seed, p[2] * 12)) for p in vs])
        ridge = lambda q: 1 - 2 * np.abs(np.sin(q)) ** .7  # round backs and narrow valleys
        w = np.where(best < .04, ridge(S / .030 * pi / 2 * 1.15 + .9 * np.sin(TH_ + seed) + 3.2 * n1), 0); slant = np.where(best < .04, ridge(S / .075 * pi / 2 + 1.15 * TH_ + seed + 3 * n3), 0)
        out = -K * .0072 * IN * w * .85 - .0024 * slant * (body > .001) + .0055 * n2 + body * n1 * 1.6
        out = out - np.where((best >= .04) & (body > .001), .0030 * ridge((vs[:, 1] * .9 + np.abs(vs[:, 2]) * .8) / .062 * pi / 2 + 3.5 * n1 + seed) * np.clip(.35 + 1.5 * n3, 0, 1), 0)
        if gather is not None:
            c, up_, h0, fall, amp = gather; h = (vs - np.array(c)) @ np.array(up_) - h0; t = np.arctan2(vs[:, 2], vs[:, 0]); out = out + np.where(best < .04, 0, amp * np.sin(t * 17 + 5 * n1 + seed) * np.exp(-(h / fall) ** 2))
        return out
    f.key = repr((2, [[tuple(np.round(v, 5)) if hasattr(v, '__len__') else round(float(v), 5) for v in q] for q in limbs], round(seed, 5), body, gather and [np.round(np.array(v, float), 5).tolist() for v in gather])); return f
def flesh(P, fx, up, chest):
    """A bare trunk: breast, ribs and belly, the hollow of the back between the shoulder blades."""
    fx, up, chest = (np.array(v, float) for v in (fx, up, chest)); side = np.cross(fx, up)
    def f(vs, ns):
        q = vs - chest; x, y, z = q @ fx, q @ up, np.abs(q @ side); front = np.clip(x / .06, 0, 1); back = np.clip(-x / .06, 0, 1); g = lambda v, s: np.exp(-(v / s) ** 2 / 2)
        o = front * (.010 * g(y - .005, .036) * g(z - .072, .040) - .005 * g(z, .010) * (y < .06) * (y > -.2) - .006 * g(y + .048 - .1 * np.maximum(0, z - .07), .010) * g(z - .07, .045))
        o += front * (-.0035 * (g(y + .10, .008) + g(y + .145, .008) + g(y + .19, .008)) * g(z, .05) + .003 * g(z - .032, .018) * (y < -.07)); o -= front * .004 * sum(g(y + .09 + .024 * i - .25 * (z - .1), .005) * g(z - .125, .022) for i in range(4))
        return o + back * (.009 * g(y - .015, .045) * g(z - .085, .035) - .008 * g(z, .014) + .004 * g(z - .035, .018) * (y < -.05)) + front * .005 * g(y - .095, .008) * g(z - .06, .05)
    f.key = repr(('flesh', np.round(fx, 5).tolist(), np.round(up, 5).tolist(), np.round(chest, 5).tolist())); return f
def figure(a, kit='sailor', pelvis=(0, .92, 0), lean=0, hands=((.1, .8, .28), (.1, .8, -.28)), feet=((.02, .07, .11), (-.02, .07, -.11)), head=(0, 0), side=0, elbow=(-1, -.3, 0), knee=(1, .15, 0), toes=None, s=1, grip=True, twist=0, fup=None, headless=False, master=False):
    """hands / feet: (starboard +z, port -z). lean: forward tilt of the back; head: (pitch down, yaw).
    master: the one body of this kit, to be bent by the page: each thing is drawn under the name of what it hangs on (a.bind, see skin.py)."""
    if not want(a.name): a.tips = [V(0, 0, 0)] * 2; return
    was = a.bind, a.zone
    K = KIT[kit] if isinstance(kit, str) else kit; r = a.r; P = Vector(pelvis); elb = elbow if isinstance(elbow[0], (tuple, list)) else (elbow, elbow); kn = knee if isinstance(knee[0], (tuple, list)) else (knee, knee)
    B = Matrix.Rotation(twist, 3, 'Y') @ Matrix.Rotation(side, 3, 'X') @ Matrix.Rotation(-lean, 3, 'Z'); H = Matrix.Rotation(twist * .5, 3, 'Y') @ Matrix.Rotation(-lean * .35, 3, 'Z')
    up = B @ V(0, 1, 0); fx, fz = B @ V(1, 0, 0), B @ V(0, 0, 1); hx, hz = H @ V(1, 0, 0), H @ V(0, 0, 1); hu = H @ V(0, 1, 0)
    waist = P + (hu + up).normalized() * .13; chest = waist + up * .23; neck = chest + up * .17; seed = r.random() * 40; seated = P.y < .7
    top, sleeve = K['top'], K['sleeve']; jacket = top == 'coat' or bool(K.get('short')); laced = bool(K.get('tails')) and top != 'scarlet'; tucked = not jacket and not K.get('tails') and top != 'skin'
    bare = kit in ('bare', 'gun', 'cap', 'cook', 'artisan', 'surgeon') if isinstance(kit, str) else False
    # joints
    hips = [P - hu * .03 + hz * .092, P - hu * .03 - hz * .092]; sho = [chest + up * .085 + fz * s2 * .182 for s2 in (1, -1)]; one = bool(K.get('onearm'))
    if True:
        legs = [ik(hp, ft, TH, SH, kn[i]) for i, (hp, ft) in enumerate(zip(hips, feet))]; arms = [ik(sho[i], hands[i], UA, LA, Matrix.Rotation(twist, 3, 'Y') @ V(elb[i][0], elb[i][1], elb[i][2] * s2 if len(elb[i]) > 2 else 0)) for i, s2 in enumerate((1, -1))]
        for w_, i, got, ask in [('foot', i, legs[i][1], feet[i]) for i in (0, 1)] + [('hand', i, arms[i][1], hands[i]) for i in (0, 1) if not (one and i == 0)]:
            if (Vector(ask) - got).length > .025: print(f'REACH {a.name}: {w_} {i} falls {(Vector(ask) - got).length:.3f} short')
    if master: a.frame = skin.Skeleton(hips, legs, sho, arms, neck, one)
    # --- trousers or breeches: seat and legs in one
    a.bind, a.zone = 'lower', ZONE['legs']
    breeches = not K.get('slops'); lim = []
    def lower(t):
        t.loft([ring(c - hx * q, hx, hz, rx, rz, 20, 2.2) for c, q, rx, rz in ((P - hu * .105, .004, .066, .115), (P - hu * .07, .010, .106, .150), (P - hu * .025, .013, .124, .168), (P + hu * .015, .009, .122, .169)) + (((P + hu * .045, .003, .108, .156),) if jacket else ((P + hu * .055, .003, .116, .163), (P + hu * .1, .0, .110, .157)))], K['legs'])
        [t.ball(.079, *(P - hu * .05 - hx * .047 + hz * q), K['legs'], 14, 9, s=(1, 1.05, 1)) for q in (.074, -.074)]
        for i, (hp, (k, f)) in enumerate(zip(hips, legs)):
            back = ((hp - k).normalized() + (f - k).normalized()); back = back.normalized() if back.length > .05 else -hx; o = hz * (.006 if i == 0 else -.006)
            if K.get('peg') and i: t.tube([hp + hu * .03, hp.lerp(k, .5), k + (k - hp).normalized() * .02], [.093, .082, .068], K['legs'], 16, res=4); continue
            if breeches: t.tube([hp + hu * .03 + o, hp.lerp(k, .4) - back * .008 + o, hp.lerp(k, .8) - back * .004, k - back * .004, k.lerp(f, .1)], [.095, .086, .066, .060, .051], K['legs'], 16, res=4)
            else: t.tube([hp + hu * .03 + o, hp.lerp(k, .45) - back * .008 + o, k - back * .004, k.lerp(f, .3) + back * .008, k.lerp(f, .6) + back * .004, k.lerp(f, .91)], [.098, .092, .075, .074, .077, .091], K['legs'], 16, res=4)
    for i, (hp, (k, f)) in enumerate(zip(hips, legs)): bend = 1 - abs((k - hp).normalized().dot((f - k).normalized())); inner = ((hp - k).normalized() + (f - k).normalized()); inner = tuple(inner.normalized()) if inner.length > .05 else tuple(-hx); lim += [(hp, k, .08, .75 + 2 * bend, .45 + 1.2 * (1 - abs((k - hp).normalized().dot(hu))), inner), (k, f, .07, .85 if not breeches else 0, .6 + 2 * bend, inner)]
    ltree = a.garment(lower, K['legs'], .0140, .20, 3, fine=True, fold=folds(lim, seed, .003), tone=1); a.zone = None
    # --- coat or shirt: body and sleeves in one
    a.bind = 'upper'
    skin_ = top == 'skin'
    hem = [(P - hu * .045, hx, hz, .133, .186), (P + hu * .03, hx, hz, .126, .177)] if jacket else ([(P + hu * .02, hx, hz, .090, .135), (P + hu * .07, hx, hz, .099, .145)] if skin_ else [(P + hu * .03, hx, hz, .126, .177), (P + hu * .07, hx, hz, .122, .172)]) if not tucked else [(P + hu * .052, hx, hz, .108, .156), (P + hu * .076, hx, hz, .117, .166), (P + hu * .102, hx, hz, .134, .183)]
    shape = dict(skin=((0, 0, .102, .143), (.07, .002, .104, .149), (.14, .006, .115, .163), (.23, .008, .122, .172), (.29, .003, .112, .168)), shirt=((0, .002, .131, .180), (.07, .004, .124, .172), (.14, .007, .125, .174), (.23, .009, .127, .178), (.29, .004, .119, .175)), coat=((0, 0, .114, .160), (.07, .002, .114, .161), (.14, .006, .122, .171), (.23, .009, .128, .180), (.29, .004, .119, .175)))['skin' if skin_ else 'shirt' if tucked else 'coat']
    trunk = hem + [(waist + up * h + fx * o, fx, fz, rx, rz) for h, o, rx, rz in shape] + [(chest + up * .105 - fx * .006, fx, fz, .096, .143), (chest + up * .14 - fx * .009, fx, fz, .073, .094), (neck - fx * .009, fx, fz, .056, .06)]
    alim = []; cuffs = []; front = lambda i, s2: V(1, .3, 0) if master else up + fx * .15 - fz * s2 * .3  # which way his thumb is
    def forearm(t, e, h, u):
        """Round and full below the elbow, flat at the wrist, where it runs into the hand."""
        d = (h - e).normalized(); u = (u - d * u.dot(d)).normalized(); w = d.cross(u); t.loft([ring(e.lerp(h, q), u, w, x, y, 18) for q, x, y in ((.04, .0385, .0385), (.16, .0425, .0420), (.3, .0430, .0415), (.45, .0400, .0375), (.62, .0350, .0305), (.78, .0300, .0240), (.92, .0268, .0195), (1.0, .0250, .0168), (1.05, .017, .011))], 'skin', tone=1)
    def upper(t):
        t.loft([ring(*q, 20, 2.3) for q in trunk], top)
        if jacket:  # the skirt of the jacket falls over the seat and the tops of the thighs
            t.loft([ring(c - hx * .006, hx, hz, rx, rz, 18, 2.25) for c, rx, rz in ((P - hu * .062, .143, .189), (P, .145, .191), (P + hu * .06, .132, .181))], top)
            for i, hp in enumerate(hips): k = legs[i][0]; t.tube([hp + hu * .03, hp.lerp(k, .1)], .112, top, 14)
        for i, s2 in enumerate((1, -1)):
            sh = sho[i]; e, h = arms[i]
            if one and i == 0: e = sh - up * .24 + fz * .03; h = chest - up * .06 + fx * .13 + fz * .03  # the empty right sleeve, pinned across the breast
            d = (e - sh).normalized(); t.tube([neck - up * .045 - fx * .008 + fz * s2 * .045, sh.lerp(neck, .40) - up * .014 - fx * .006, sh.lerp(neck, .14) - up * .011, sh + d * .046], [.05, .057, .058, .058], sleeve, 16, res=3); t.ball(.0575 if not skin_ else .0570, *(sh + d * .034 - up * .004), sleeve, 14, 9)
            if one and i == 0: t.tube([sh, sh.lerp(e, .5), e, e.lerp(h, .5), h], [.061, .05, .043, .032, .028], sleeve, 12, res=3)
            elif skin_: t.tube([sh, sh.lerp(e, .3), sh.lerp(e, .55), sh.lerp(e, .85), e, e.lerp(h, .16), e.lerp(h, .3)], [.059, .051, .049, .0405, .0405, .0425, .043], sleeve, 18, res=4); forearm(t, e, h, front(i, s2))
            elif bare: t.tube([sh - up * .004, sh.lerp(e, .4), sh.lerp(e, .8), e, e.lerp(h, .10), e.lerp(h, .16)], [.058, .058, .056, .054, .055, .050], sleeve, 16, res=4)  # full sleeves, rolled to the elbow
            else: t.tube([sh - up * .004, sh.lerp(e, .45), e, e.lerp(h, .5), e.lerp(h, .95)], [.057, .055, .051, .047, .0415], sleeve, 16, res=4)
            bend = 1 - abs((e - sh).normalized().dot((h - e).normalized())); inner = (sh - e).normalized() + (h - e).normalized(); inner = tuple(inner.normalized()) if inner.length > .05 else tuple(fx); alim.extend([(sh, e, .055, .85 + 2.2 * bend, .9, inner), (e, h if not bare else e.lerp(h, .16), .046, .4 if bare else .6, .75 + 2.2 * bend, inner)])
    fo = folds(alim, seed + 9, .0035 if not laced else .0015, (P + hu * .05, up, 0, .10 if tucked else .05, .0042 if tucked else .0012)) if not skin_ else flesh(P, fx, up, chest)
    tree = a.garment(upper, top, .0140 if not skin_ else .0115, .20 if not skin_ else .24, 3 if not skin_ else 6, fo, fine=True, tone=1); a.bind = 'on_upper'
    # laying things on the cloth: h is the height above the pelvis along the back, z across the breast
    def spine(h): return P + hu * h if h < .06 else P.lerp(waist, h / .13) if h < .13 else waist + up * (h - .13)
    def on(h, z, lift=.003, back=False):
        ax, sd = (hx, hz) if h < .06 else (fx, fz); d = -ax if back else ax; c = spine(h) + sd * z; q = tree.ray_cast(c, d.normalized(), .5); return (q[0] if q[0] else c + d * .12) + d * lift
    def cloth(rows, mat, n=7, lift=.004, back=False, **k):  # rows: (h, z0, z1)
        hs = np.linspace(rows[0][0], rows[-1][0], 13); q_ = np.array(rows); rows = [(h, np.interp(h, q_[:, 0], q_[:, 1]), np.interp(h, q_[:, 0], q_[:, 2])) for h in hs]
        z = lambda q, i: lerp_(q[1], q[2], i / (n - 1)); G_ = [[on(q[0], z(q, i), -.004 if i in (0, n - 1) else lift, back) for i in range(n)] for q in rows]; a.grid(n, len(rows), lambda i, j: G_[j][i], mat, flip=((rows[0][2] > rows[0][1]) == (rows[-1][0] > rows[0][0])) != back, **k)
    def strap(path, w, mat, lift=.005, back=False, res=5):
        pts = spline([(h, z, 0) for h, z in path], res); G_ = []
        for i, p in enumerate(pts): t = (pts[min(i + 1, len(pts) - 1)] - pts[max(i - 1, 0)]).normalized(); nn = V(-t.y, t.x, 0); G_.append([on(*(p + nn * w * q).to_2d(), lift if abs(q) < .45 else -.003, back) for q in (-.5, -.4, .4, .5)])
        v = (G_[1][1] - G_[0][1]).cross(G_[0][2] - G_[0][1]).dot(-fx if back else fx); a.grid(4, len(pts), lambda i, j: G_[j][i], mat, flip=v > 0)
    face_ = Matrix((fz, up, -fx)).transposed()  # x across the breast, y up it
    button = lambda h, z, mat='brass', R=.0078: a.lathe([(R, -.001), (R * .8, .0035), (0, .005)], 7, *on(h, z, .003), mat, 'x', smooth=80)
    if jacket:  # short jacket: shirt in the opening, turned-back fronts, two rows of buttons, collar
        cloth([(-.03, -.022, .022), (.06, -.024, .024), (.16, -.028, .028), (.28, -.036, .036), (.38, -.046, .046), (.45, -.05, .05), (.505, -.045, .045)], 'linen', 7, .006, tone=1)
        for s2 in (1, -1): strap([(-.04, s2 * .03), (.12, s2 * .036), (.26, s2 * .05), (.38, s2 * .068), (.46, s2 * .07), (.51, s2 * .055)], .036, top, .008, res=4); [button(.03 + i * .062, s2 * (.062 + .005 * i), 'brass') for i in range(5)]
        a.loft([ring(neck + up * y - fx * .004, fx, fz, rr, rr * 1.06, 18) for y, rr in ((-.034, .076), (.006, .078), (.013, .073), (-.03, .064))], top, caps=False, tone=.92)
    if tucked and sleeve == 'shirt': R_ = ((-.056, .112), (-.047, .114), (.000, .087), (.010, .0815), (.004, .077), (-.03, .066)); a.grid(27, 6, lambda i, j: (lambda t, y, rr: neck + up * (y - .012 * math.cos(t) - (.020 * max(0, 1 - i / 3) + .020 * max(0, 1 - (26 - i) / 3)) * (j < 2)) + fx * (rr * math.cos(t) - .004) + fz * rr * 1.06 * math.sin(t))(math.radians(30 + 300 * i / 26), *R_[j]), top, flip=True, tone=1.02)  # its collar, turned down
    if laced:  # naval full dress: white lapels buttoned back, waistcoat between, standing collar, small sword
        cloth([(.0, -.05, .05), (.08, -.045, .045), (.16, -.042, .042), (.28, -.042, .042), (.38, -.04, .04), (.46, -.034, .034), (.51, -.026, .026)], 'linen', 7, .006, tone=1); [a.ball(.0055, *on(.05 + i * .062, 0, .008), 'gold', 6, 4) for i in range(6)]
        for s2 in (1, -1): strap([(.045, s2 * .076), (.16, s2 * .072), (.28, s2 * .077), (.38, s2 * .078), (.46, s2 * .068), (.505, s2 * .05)], .046, K.get('lapel', 'linen'), .006); K.get('epaul') and strap([(.045, s2 * .102), (.16, s2 * .098), (.28, s2 * .103), (.38, s2 * .104), (.455, s2 * .092)], .01, 'gold', .008); [button(.075 + i * .062, s2 * .074, 'gold') for i in range(6)]
        a.loft([ring(neck + up * y - fx * .006, fx, fz, rr, rr * 1.06, 18) for y, rr in ((-.036, .078), (.034, .073), (.036, .068), (-.03, .064))], top, caps=False); a.torus(.0735, .0036, *(neck + up * .034 - fx * .006), 'gold', 20, 5, rz=-lean)
        a.bind, a.zone = '=pelvis' if master else '', ZONE['tails']; b0 = P + hu * .015 - hz * .2; seated or a.tube([b0 + hu * .03 + hx * .04, b0 - hu * .28 - hx * .12, b0 - hu * .6 - hx * .34], [.014, .013, .007], 'bleather', 8, res=3, flat=.6); seated or a.tube([b0 + hu * .03 + hx * .04, b0 + hu * .12 + hx * .1], .011, 'ivory', 8); seated or a.torus(.034, .005, *(b0 + hu * .085 + hx * .075), 'gold', 12, 5, axis='z'); a.bind, a.zone = 'on_upper', None
    a.bind = 'on_lower'
    if K.get('waist') and not jacket:  # a belt or sash, drawn close
        m = 26; rows = []
        for y, out in ((.032, .0), (.036, .012), (.078, .012), (.082, .0)):
            row = []
            for i in range(m): t = TAU * i / m; d = hx * math.cos(t) * .126 + hz * math.sin(t) * .177; c = P + hu * y; dn = d.normalized(); hit = [q[0] for q in (tr.ray_cast(c, dn, .4) for tr in (tree, ltree)) if q[0]]; rr = max([(q - c).length for q in hit] + [d.length * .9]); row.append(c + dn * (min(rr, d.length * 1.15) + out))
            rows.append(row)
        a.loft(rows, K['waist'], caps=False, smooth=60)
        if K['waist'] == 'bleather': c = rows[1][0].lerp(rows[2][0], .5) + hx * .003; a.box(.006, .046, .05, *c, 'brass', c=.002)
        else: a.tube([rows[1][3], rows[1][3] - hu * .1 + hx * .01, rows[1][3] - hu * .2], [.016, .024, .02], K['waist'], 6, flat=.3, res=3)
    a.bind = 'on_upper'
    if K.get('stock'): a.loft([ring(neck + up * y, fx, fz, q, q * 1.04, 16) for y, q in ((-.035, .058), (-.01, .0605), (.02, .057))], K['kerch'], caps=False); [a.blob(R, *(neck - up * y + fx * x), K['kerch'], (.5, 1.3, 1.1), .3, sub=2) for R, y, x in ((.026, .028, .07), (.03, .062, .094))]
    elif K.get('kerch') and top != 'scarlet': a.torus(.063, .0165, *(neck - up * .016), K['kerch'], 16, 7, rz=-lean, s=(1.05, 1, 1)); a.ball(.019, *(neck + fx * .074 - up * .034), K['kerch'], 9, 6); [a.tube([neck + fx * .075 - up * .035, on(.44, s2 * .012, .012), on(.36, s2 * .024, .008)], [.012, .017, .006], K['kerch'], 6, flat=.45, up=fx, res=2) for s2 in (1, -1)]
    if K.get('belts'):  # marine: stock and collar, white lace loops, crossbelts with their plate
        a.loft([ring(neck + up * y, fx, fz, q, q * 1.05, 18) for y, q in ((-.036, .077), (.03, .072), (.032, .066), (-.03, .062))], 'navy', caps=False); a.loft([ring(neck + up * y, fx, fz, q, q * 1.04, 16) for y, q in ((-.02, .06), (.042, .055))], 'bleather', caps=False)
        for i in range(6): [strap([(.07 + i * .062, s2 * .012), (.07 + i * .062, s2 * .05)], .012, 'linen', .004, res=2) for s2 in (1, -1)]; button(.07 + i * .062, 0, 'pewter')
        for s2 in (1, -1):  # over the shoulder
            c0 = chest + up * .055; path = []
            for q in np.linspace(12, 168, 15): d_ = fx * math.cos(math.radians(q)) + up * math.sin(math.radians(q)); w_ = [tree.ray_cast(c0 + fz * (s2 * .083 + z_) + d_ * .3, -d_, .35)[0] for z_ in (-.022, -.017, .017, .022)]; path.append([(p_ if p_ else c0 + d_ * .1) + d_ * (.0125 if k_ in (1, 2) else -.002) for k_, p_ in enumerate(w_)])
            a.grid(4, 15, lambda i, j: path[j][i], 'linen', flip=True)
        for s2 in (1, -1): [strap([(.47, s2 * .083), (.42, s2 * .074), (.3, s2 * .008), (.18, -s2 * .068), (.075, -s2 * .125)], .044, 'linen', .009 + .002 * s2, b) for b in (False, True)]
        a.box(.008, .046, .036, *on(.305, 0, .014), 'brass', c=.002, rz=-lean); a.bind = '=pelvis'; a.box(.075, .14, .17, *(P - hx * .175 - hu * .06 - hz * .06), 'bleather', c=.014); a.box(.012, .1, .18, *(P - hx * .216 - hu * .035 - hz * .06), 'bleather', c=.005)
    # --- legs below the breeches, feet
    for i, (k, f) in enumerate(legs):
        a.bind = f'shin{i}'; back = ((hips[i] - k).normalized() + (f - k).normalized()); back = back.normalized() if back.length > .05 else -hx
        if K.get('peg') and i:  # his wooden leg
            a.bind = f'=shin{i}'; a.mat(frame_(k, k - f)).__enter__(); a.lathe([(0, -.48), (.028, -.48), (.028, -.468), (.021, -.46), (.024, -.3), (.034, -.16), (.066, -.1), (.07, -.02), (.05, .02), (0, .02)], 14, mat='elm', smooth=60); a.torus(.068, .006, 0, -.05, 0, 'bleather', 16, 5); a.stack.pop(); continue
        if breeches: a.tube([k.lerp(f, .04), k.lerp(f, .16) + back * .004, k.lerp(f, .32) + back * .013, k.lerp(f, .5) + back * .010, k.lerp(f, .72) + back * .002, k.lerp(f, .88), f], [.046, .050, .0555, .050, .038, .0335, .036], 'linen' if K['shoe'] else 'skin', 16, res=3, tone=1.02); d = f - k; a.mat(frame_(k.lerp(f, .075), d)).__enter__(); a.lathe([(.05, -.012), (.057, -.008), (.057, .008), (.05, .012)], 14, mat='bleather' if K['shoe'] else 'linen', smooth=60); a.stack.pop()
        else: a.tube([k.lerp(f, .7), k.lerp(f, .86), f], [.043, .036, .036], 'skin', 12, tone=.98)
        td = Vector(toes[i]) if toes else Vector((1, 0, .22 if i == 0 else -.22)); a.bind = f'foot{i}'; shoe(a, f - Vector((0, .02, 0)) * (0 if fup else 1), td, K['shoe'], (fup[i] if fup else (0, 1, 0)), 1 if i == 0 else -1)
    for seated in ((False, True) if master else (seated,)) if K.get('tails') else ():  # skirts of the coat, cut away in front and hanging behind the legs
        a.bind, a.zone = ('sat', ZONE['sat']) if seated else ('tails', ZONE['tails']); L = .15 if seated else .5 if laced else .34
        for s2 in (1, -1):
            def sk(i, j, o): v = j / 7; q = i / 9; t = lerp_(math.radians(72 + 58 * v ** .8), math.radians(177), q); f_ = 1 + .16 * v + .035 * math.sin(q * 11) * v + o; c = P + hu * (.075 - (L + .075) * v); return c + hx * (.127 * f_ * math.cos(t) - .03 * v * (not seated) - .016 * min(1, v * 6) * (1 - .5 * v) * q) + hz * s2 * (.178 * f_ * math.sin(t) + .004)
            [a.grid(10, 8, lambda i, j: sk(i, j, o), K['tails'] if not (inn and laced) else 'linen', flip=(s2 > 0) == inn, smooth=70, tone=1) for o, inn in ((.02, False), (-.03, True))]; a.tube([sk(0, j, -.005) for j in range(8)] + [sk(i, 7, -.005) for i in range(1, 10)] + [sk(9, j, -.005) for j in range(6, -1, -1)], .0042, 'linen' if laced and not K.get('epaul') else 'gold' if laced else 'linen', 5)
            a.ball(.008, *(sk(9, 0, .03)), 'gold' if laced else 'pewter', 7, 5)
    a.bind, a.zone = 'apron', None
    if K.get('apron'):  # hangs clear of the foremost thigh
        hs = np.linspace(.3, -.42 if not seated else -.1, 15); zs = np.linspace(-1, 1, 9); D_ = np.zeros((15, 9)); 
        for j, h in enumerate(hs):
            for i, q in enumerate(zs):
                z = q * float(np.interp(h, (-.42, 0, .1, .3), (.165, .165, .15, .095))); c = spine(h) + hz * z; best = (on(h, z, 0) - c).dot(hx) if h > .06 else .05
                if h < .14: hit = ltree.ray_cast(c + hx * .8, -hx, 1.2); best = max(best, (hit[0] - c).dot(hx) if hit[0] else -.2)
                D_[j, i] = best + .026
        for j in range(1, 15): D_[j] = np.maximum(D_[j], D_[j - 1] - (.012 if hs[j] < .06 else .05))
        for _ in range(2): D_[:, 1:-1] = np.maximum(D_[:, 1:-1], (D_[:, :-2] + D_[:, 2:]) / 2)
        def ap(i, j, o): h = hs[j]; z = zs[i] * float(np.interp(h, (-.42, 0, .1, .3), (.165, .165, .15, .095))); return spine(h) + hz * z + hx * (D_[j, i] + o + (.006 * math.sin(zs[i] * 9 + 2) * max(0, -h) * 3) - .03 * abs(zs[i]) ** 4)
        a.grid(9, 15, lambda i, j: ap(i, j, .003), K['apron'], flip=True, tone=1); a.grid(9, 15, lambda i, j: ap(i, j, -.003), K['apron'], tone=.85)
        [a.tube([ap(0 if s2 < 0 else 8, 0, 0), *[on(h_, s2 * z_, .008) for h_, z_ in ((.33, .093), (.38, .088), (.43, .08), (.47, .07))], neck + fz * s2 * .06 - up * .012 + fx * .02], .005, 'linen', 5, res=3) for s2 in (1, -1)]
    # --- forearms, cuffs, hands
    for i, s2 in enumerate((1, -1)):
        sh = sho[i]; a.bind = 'on_upper'
        if K.get('epaul') and (K['epaul'] == 2 or i == 0):  # strap, pad and bullion, sitting on the shoulder
            c = sh - fz * s2 * .012; hit = tree.ray_cast(c + up * .25, -up, .4); c = (hit[0] if hit[0] else c + up * .06) + up * .004; m = Matrix((fx, up, fx.cross(up))).transposed().to_4x4(); m.translation = c
            with a.mat(m): a.box(.05, .009, .085, 0, .012, -s2 * .05, 'gold', rx=s2 * .3, c=.003); a.lathe([(.047, .0), (.05, .006), (.044, .016), (0, .021)], 16, 0, 0, 0, 'gold', rx=s2 * .12, smooth=60); [a.rod((.046 * math.cos(t), .004, .046 * math.sin(t)), (.054 * math.cos(t), -.036, .054 * math.sin(t)), .0052, .0045, 'gold', 6) for t in np.arange(0, 6.2, .37)]
        e, h = arms[i]; a.bind = f'farm{i}'
        if one and i == 0: h = chest - up * .06 + fx * .13 + fz * .03; e = sh - up * .24 + fz * .03; a.bind = '=chest'; a.rod(e.lerp(h, .8), h, .035, .033, K['cuff'], 12); continue
        d = (h - e).normalized()
        if bare:
            if top != 'skin': forearm(a, e, h, front(i, s2))
            if top != 'skin': a.mat(frame_(e.lerp(h, .15), d)).__enter__(); a.lathe([(.042, -.024), (.054, -.020), (.0575, -.008), (.0565, .010), (.053, .018), (.042, .019)], 16, mat=sleeve, smooth=70, tone=1); a.stack.pop()
        else: a.rod(e.lerp(h, .88), h, .03, .026, 'skin' if not laced else 'linen', 10)
        if K.get('cuff'):
            a.mat(frame_(e.lerp(h, .84), d)).__enter__(); a.lathe([(.047, -.036), (.0535, -.034), (.052, .03), (.047, .032), (.034, .03)], 16, mat=K['cuff'], smooth=40, tone=1); a.stack.pop(); laced and [a.ball(.007, *(e.lerp(h, .84) + frame_((0, 0, 0), d, fz * s2) .to_3x3() @ V(.054, y, 0)), 'gold', 7, 5) for y in (-.018, 0, .018)]
        elif not bare: a.mat(frame_(e.lerp(h, .93), d)).__enter__(); a.lathe([(.04, -.014), (.0455, -.012), (.0455, .008), (.036, .01)], 14, mat=sleeve, smooth=60, tone=.9); a.stack.pop()
        a.tips = getattr(a, 'tips', []) + [h + d * .082]; a.bind = f'hand{i}'; hand(a, h - d * .005, d, front(i, s2), s2, grip)
    if K.get('stars'):  # his four orders on the left breast, the ribbon of the Bath, medals at the neck
        a.bind = 'on_upper'; star = [((.031 if q % 2 == 0 else .017) * math.cos(q * pi / 8), (.031 if q % 2 == 0 else .017) * math.sin(q * pi / 8)) for q in range(16)]
        for q, (h_, z_) in enumerate(((.4, -.115), (.345, -.147), (.335, -.1), (.28, -.132))): m = face_.to_4x4(); m.translation = on(h_, z_, .004); a.mat(m).__enter__(); a.extrude(star, .006, mat='silver', c=.002); a.ball(.011, 0, 0, -.004, ('scarlet', 'gold', 'bluec', 'gold')[q], 9, 5, s=(1, 1, .4)); a.stack.pop()
        strap([(.5, .075), (.38, .045), (.24, -.01), (.1, -.06)], .034, 'kerch', .0045); [a.cyl(.019, .005, *on(.4 - .05 * q, 0, .012), 'gold', axis='x', seg=12) for q in (0, 1)]
    hm = Matrix.Translation(neck + up * .045 + fx * .01) @ (Matrix.Rotation(twist + head[1], 4, 'Y') @ Matrix.Rotation(-lean * .45 - head[0], 4, 'Z'))
    a.bind, a.zone = was; a.head = hm
    if not headless: headshape(a, hm, K, r)
    return dict(neck=neck, chest=chest, up=up, fx=fx, fz=fz)
