"""People. A figure faces +x, stands on y = 0, and is about 1.68 m tall. A pose gives the pelvis,
the lean of the back, and where hands and feet are; elbows and knees follow by two-bone IK."""
from .kit import *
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
def fist(t):
    B = lambda r, *p, s=(1, 1, 1): t.ball(r, *p, 'skin', 10, 7, s=s)
    B(.036, .038, 0, 0, s=(1.15, 1.12, .55)); t.tube([(-.02, 0, 0), (.02, 0, 0)], [.024, .029], 'skin', 9)
    for i in range(4): y = .031 - i * .0205; r = (.0098, .0102, .0098, .0085)[i]; t.tube([(.062, y, .004), (.086, y, -.002), (.092, y, -.022), (.074, y, -.036), (.056, y, -.03)], [r * 1.1, r * 1.05, r, r * .95, r * .8], 'skin', 8, res=2)
    t.tube([(.012, .03, -.004), (.04, .046, -.018), (.066, .04, -.034)], [.0135, .0118, .009], 'skin', 8, res=2)
def openhand(t):
    t.ball(.036, .038, 0, 0, 'skin', 10, 7, s=(1.2, 1.12, .42)); t.tube([(-.02, 0, 0), (.02, 0, 0)], [.024, .028], 'skin', 9)
    for i in range(4): y = .031 - i * .0205; L = (.066, .075, .07, .054)[i]; r = (.0095, .0099, .0095, .0083)[i]; t.tube([(.062, y, 0), (.062 + L * .5, y * 1.12, -.004), (.062 + L, y * 1.2, -.014)], [r * 1.1, r, r * .75], 'skin', 8, res=2)
    t.tube([(.012, .03, -.004), (.034, .054, -.008), (.06, .068, -.014)], [.0135, .0115, .0088], 'skin', 8, res=2)
def hand(a, h, d, up, side, grip):
    """At the wrist h, pointing along d, thumb towards up."""
    P, F = sculpt('fist' if grip else 'openhand', fist if grip else openhand, .0052, .05, 1)
    d = Vector(d).normalized(); u = Vector(up); u = u - d * u.dot(d); u = u.normalized() if u.length > .1 else Vector((0, 0, 1)); m = Matrix((d, u, d.cross(u) * side)).transposed().to_4x4(); m.translation = Vector(h)
    with a.mat(m): a.part(P, F, 'skin', smooth=80, tone=1)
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
def hair(a, mat, r):
    """Combed back in locks from the brow to the nape, cut in side whiskers before the ears."""
    o = r.random() * 40; n = 44; T_ = (0, .015, .07, .17, .3, .44, .58, .72, .85, .95); vs, uv = [], []; g = r.uniform(.75, 1.45)
    for j, t in enumerate(T_):
        for i in range(n + 1):
            ph = i / n * TAU; y0 = hairline(ph, o); y = y0 + (TOPY - .0005 - y0) * math.sin(t * pi / 2) ** (1.0 if y0 > .1 else 1.15); p = scalp(ph, y); c = V(CX, .125, 0); lock = noise.noise((math.cos(ph) * 5 + o, math.sin(ph) * 5, t * 1.2)) + .6 * noise.noise((math.cos(ph) * 12 + o, math.sin(ph) * 12, t * 1.6))
            vs.append(tuple(p + (p - c).normalized() * (-.003 if j == 0 else (.0045 if j == 1 else .0085 + .004 * math.sin(t * pi)) * (1 + .75 * lock)))); uv.append((t * .3 + o, ph * .42))
    k = n + 1; fs = [[j * k + i, (j + 1) * k + i, (j + 1) * k + i + 1, j * k + i + 1] for j in range(len(T_) - 1) for i in range(n)]; vs.append((CX, TOPY + .0085, 0)); uv.append((.3 + o, 0)); b = (len(T_) - 1) * k; fs += [[b + i, len(vs) - 1, b + i + 1] for i in range(n)]
    a.part(vs, fs, mat, uv=uv, smooth=75, tone=g)
    q = [(-.112, .062, 0), (-.128, .045, 0), (-.133, .015, .002), (-.131, -.03, .001), (-.129, -.075, 0), (-.127, -.098, 0)]; a.tube(q, [.02, .0125, .0125, .0115, .009, .002], mat, 9, res=3, tone=g); a.tube([(-.131, .036 - i * .0045, 0) if False else (-.1305 + .0145 * math.cos(t), .038 - t * .0011, .0145 * math.sin(t)) for i, t in enumerate(np.linspace(0, 19, 38))], .0032, 'black', 4)
    [a.tube([(-.143, .034, 0), (-.152, .03, s * .018), (-.149, .012, s * .024)], [.003, .007, .002], 'black', 5, flat=.4, res=2) for s in (1, -1)]
def bicorne(a, lace):
    """Cocked hat, worn athwart: two leaves turned up against the crown and meeting at the points."""
    def leaf(s, u, v, e=0): c = max(0, 1 - abs(u) ** 2.3); return V(s * (.004 + (.108 * c ** .55 + e) * (1 - .62 * v ** 1.2)), -.004 - .02 * c * (s > 0) * .4 + (.014 + .168 * c ** .85) * v + .012 * abs(u) ** 3, u * .235)
    U = [math.sin(q) for q in np.linspace(-pi / 2, pi / 2, 19)]
    for s in (1, -1):
        for e, inn in ((.0035, False), (-.0035, True)): a.grid(19, 6, lambda i, j: leaf(s, U[i], j / 5, e), 'black', flip=(s > 0) == inn, smooth=70, tone=1.0)
        a.tube([leaf(s, u, 1) for u in U], .0055 if lace else .0042, 'gold' if lace else 'black', 6)
    a.ball(.1, 0, -.012, 0, 'black', 14, 7, s=(1.0, 1.12, .84), bot=.5)
    p, q = leaf(1, -.3, .95, .007), leaf(1, -.24, .3, .007); a.tube([p, p.lerp(q, .5) + V(.003, 0, 0), q], .012, 'gold', 6, flat=.3, up=(1, 0, 0)); c = p.lerp(q, .12); a.ball(.024, *c, 'black', 10, 6, s=(.32, 1, 1)); a.ball(.0075, *(q + V(.004, 0, 0)), 'gold', 8, 5)
def headshape(a, m, kit, r):
    """m: matrix of the head (origin at the top of the neck, x forward)."""
    r = random.Random(a.name + 'head'); n = r.randrange(len(FACES)); F = FACES[n]; P, Fc = headskin(n)
    with a.mat(m):
        a.part(P, Fc, 'skin', smooth=85, tone=r.uniform(.84, 1.06), colf=complexion); a.tube([(-.02, -.075, 0), (-.012, -.03, 0), (-.006, .03, 0)], [.062, .05, .049], 'skin', 13, res=2, caps=False)
        for s in (1, -1):
            ex = facex(.1135, s * .031, F) - .0068; a.ball(.0118, ex, .1135, s * .031, 'eye', 7, 6); a.ball(.0054, ex + .0092, .1132, s * .0322, 'iris', 7, 4, s=(.62, 1, 1)); a.ball(.0027, ex + .0121, .1132, s * .0325, 'ink', 6, 4, s=(.45, 1, 1))
            a.ball(.0131, ex - .0004, .1138, s * .031, 'skin', 8, 4, s=(1, 1, 1.12), bot=.5, tone=.86, rz=.42, rx=s * .06); a.ball(.0128, ex - .0004, .113, s * .031, 'skin', 8, 4, s=(1, 1, 1.12), top=.5, tone=.9, rz=-.34)
            a.tube([(facex(y, s * z, F) + .0012, y, s * z) for y, z in ((.129, .0125), (.1328, .024), (.1325, .036), (.127, .047))], [.0022, .0042, .0036, .0015], kit['hair'], 6, res=2, flat=.6, up=(1, 0, 0))
            with a.at(-.006, .1, s * .0735, ry=s * -.42, s=(1, 1, s)): a.ball(.021, 0, 0, .002, 'skin', 10, 7, s=(.62, 1.38, .3), rz=.14, tone=.8, col=(1.03, .88, .84)); a.tube([(-.004, -.024, .004), (.005, -.022, .005), (.006, -.012, .006), (.0125, .004, .004), (.013, .019, .006), (.003, .029, .009), (-.01, .022, .011), (-.0125, .005, .011), (-.007, -.012, .008), (-.003, -.024, .005)], .0034, 'skin', 6, res=2, tone=.95, col=(1.04, .9, .86))
        if kit['hat'] != 'bald': hair(a, kit['hair'], r)
        h = kit['hat']
        if h == 'round':
            with a.at(-.012, .176, 0, rz=.07, s=(1.1, 1.06, 1.0)): a.lathe([(.088, .004), (.15, .001), (.172, .006), (.18, .013), (.177, .0165), (.15, .0135), (.108, .019), (.1, .03), (.097, .085), (.093, .103), (.08, .112), (0, .115)], 20, mat='black', smooth=60); a.lathe([(.1015, .024), (.1035, .028), (.103, .046), (.1, .05)], 20, mat='navy', smooth=60); a.tube([(-.09, .036, .035), (-.13, .03, .046), (-.17, .0, .05), (-.185, -.045, .052)], [.007, .012, .011, .006], 'navy', 6, flat=.25, res=3)
        elif h == 'bicorne':
            with a.at(-.012, .18, 0, s=.95): bicorne(a, kit.get('lace', kit.get('epaul')))
        elif h == 'cap': c = ('kerch', 'navy', 'wool')[r.randrange(3)]; a.lathe([(.099, -.006), (.103, .0), (.104, .02), (.1, .045), (.084, .076), (.055, .096), (.02, .104), (0, .105)], 20, -.014, .158, 0, c, smooth=75); a.torus(.1, .0115, -.014, .158, 0, 'wool', 22, 8); a.blob(.017, -.018, .268, 0, 'wool', amp=.25, freq=5, sub=2)
        elif h == 'band': a.lathe([(.099, -.014), (.104, -.008), (.104, .012), (.099, .018)], 20, -.012, .166, 0, 'kerch', smooth=60, rz=.12); a.ball(.014, -.118, .152, .012, 'kerch', 9, 6); [a.tube([(-.12, .152, .01), (-.15, .1, .02 + s * .015), (-.155, .035, .02 + s * .03)], [.007, .015, .005], 'kerch', 6, flat=.3, res=3) for s in (1, -1)]
        elif h == 'shako': a.lathe([(.09, .004), (.145, .001), (.16, .007), (.168, .013), (.164, .016), (.14, .013), (.106, .019), (.101, .03), (.106, .135), (.1, .143), (0, .145)], 20, -.012, .172, 0, 'black', smooth=45); a.torus(.105, .006, -.012, .204, 0, 'gold', 20, 5); a.box(.007, .055, .042, .0935, .258, 0, 'brass', c=.003); a.tube([(.09, .29, 0), (.1, .335, 0), (.09, .385, 0)], [.009, .019, .006], 'linen', 9, res=4, wob=.35)
def frame_(p, d, hint=(1, 0, 0)):
    """A matrix at p whose y axis runs along d."""
    d = Vector(d).normalized(); h = Vector(hint); h = h - d * h.dot(d); h = h.normalized() if h.length > 1e-3 else d.orthogonal().normalized(); m = Matrix((h, d, h.cross(d))).transposed().to_4x4(); m.translation = Vector(p); return m
def shoe(a, p, d, mat, up=(0, 1, 0)):
    d = Vector(d).normalized(); u = Vector(up); z = d.cross(u).normalized(); u = z.cross(d); m = Matrix((d, u, z)).transposed().to_4x4(); m.translation = Vector(p)
    with a.mat(m):
        if mat: a.loft([ring(V(x, -.04 + h / 2, 0), V(0, 1, 0), V(0, 0, 1), h / 2, w, 8, 2.6) for x, h, w in ((-.075, .05, .026), (-.055, .085, .038), (.02, .08, .042), (.09, .055, .046), (.15, .045, .036), (.17, .03, .02))], mat); a.box(.03, .012, .035, .06, .03, 0, 'brass', c=.002)
        else: a.loft([ring(V(x, -.045 + h / 2, 0), V(0, 1, 0), V(0, 0, 1), h / 2, w, 8, 2.4) for x, h, w in ((-.06, .05, .024), (-.045, .075, .032), (.03, .06, .036), (.1, .035, .042), (.14, .025, .034))], 'skin')

def folds(limbs, seed, body=.0022):
    """Creases: tight across a bent joint, long and shallow elsewhere. limbs: [(a, b, radius, joint strength at b)]."""
    A = [np.array(q[0]) for q in limbs]; D = [np.array(q[1]) - np.array(q[0]) for q in limbs]
    def f(vs, ns):
        best = np.full(len(vs), 9.); S = np.zeros(len(vs)); K = np.zeros(len(vs))
        for a_, d, q in zip(A, D, limbs):
            L = np.linalg.norm(d); t = np.clip((vs - a_) @ d / L ** 2, 0, 1); dist = np.linalg.norm(vs - a_ - t[:, None] * d, axis=1) - q[2]; hit = dist < best
            best = np.where(hit, dist, best); S = np.where(hit, t * L, S); K = np.where(hit, q[3] * np.exp(-((1 - t) * L / .085) ** 2) + (q[4] if len(q) > 4 else 0) * np.exp(-(t * L / .085) ** 2), K)
        n1 = np.array([noise.noise((p[0] * 7 + seed, p[1] * 7, p[2] * 7)) for p in vs]); n2 = np.array([noise.noise((p[0] * 15, p[1] * 5 + seed, p[2] * 15)) for p in vs])
        w = np.where(best < .035, np.sin(S / .042 * TAU + 7 * n1), 0); return K * .0062 * (w * .8 + .4 * w * w - .2) + .0042 * n2 + body * n1
    f.key = repr(([[tuple(np.round(q[0], 5)), tuple(np.round(q[1], 5))] + list(np.round(q[2:], 5)) for q in limbs], round(seed, 5), body)); return f
def figure(a, kit='sailor', pelvis=(0, .92, 0), lean=0, hands=((.1, .8, .28), (.1, .8, -.28)), feet=((.02, .07, .11), (-.02, .07, -.11)), head=(0, 0), side=0, elbow=(-1, -.3, 0), knee=(1, .15, 0), toes=None, s=1, grip=True, twist=0, fup=None, limbs=True, headless=False):
    """hands / feet: (starboard +z, port -z). lean: forward tilt of the back; head: (pitch down, yaw)."""
    if not want(a.name): a.tips = [V(0, 0, 0)] * 2; return
    if limbs == 'sitting': limbs = False; sat = True
    else: sat = False
    K = KIT[kit] if isinstance(kit, str) else kit; r = a.r; P = Vector(pelvis); elb = elbow if isinstance(elbow[0], (tuple, list)) else (elbow, elbow); kn = knee if isinstance(knee[0], (tuple, list)) else (knee, knee)
    B = Matrix.Rotation(twist, 3, 'Y') @ Matrix.Rotation(side, 3, 'X') @ Matrix.Rotation(-lean, 3, 'Z'); H = Matrix.Rotation(twist * .5, 3, 'Y') @ Matrix.Rotation(-lean * .35, 3, 'Z')
    up = B @ V(0, 1, 0); fx, fz = B @ V(1, 0, 0), B @ V(0, 0, 1); hx, hz = H @ V(1, 0, 0), H @ V(0, 0, 1); hu = H @ V(0, 1, 0)
    waist = P + (hu + up).normalized() * .13; chest = waist + up * .23; neck = chest + up * .17; seed = r.random() * 40; seated = P.y < .7 or sat
    top, sleeve = K['top'], K['sleeve']; jacket = top == 'coat' or bool(K.get('short')); laced = bool(K.get('tails')) and top != 'scarlet'; tucked = not jacket and not K.get('tails') and top != 'skin'
    bare = kit in ('bare', 'gun', 'cap', 'cook', 'artisan', 'surgeon') if isinstance(kit, str) else False
    # joints
    hips = [P - hu * .03 + hz * .092, P - hu * .03 - hz * .092]; sho = [chest + up * .085 + fz * s2 * .182 for s2 in (1, -1)]; one = bool(K.get('onearm'))
    if limbs:
        legs = [ik(hp, ft, TH, SH, kn[i]) for i, (hp, ft) in enumerate(zip(hips, feet))]; arms = [ik(sho[i], hands[i], UA, LA, Matrix.Rotation(twist, 3, 'Y') @ V(elb[i][0], elb[i][1], elb[i][2] * s2 if len(elb[i]) > 2 else 0)) for i, s2 in enumerate((1, -1))]
        for w_, i, got, ask in [('foot', i, legs[i][1], feet[i]) for i in (0, 1)] + [('hand', i, arms[i][1], hands[i]) for i in (0, 1) if not (one and i == 0)]:
            if (Vector(ask) - got).length > .025: print(f'REACH {a.name}: {w_} {i} falls {(Vector(ask) - got).length:.3f} short')
    # --- trousers or breeches: seat and legs in one
    breeches = not K.get('slops'); lim = []
    def lower(t):
        t.loft([ring(c, hx, hz, rx, rz, 18, 2.25) for c, rx, rz in ((P - hu * .1, .07, .12), (P - hu * .06, .108, .158), (P, .121, .17)) + (((P + hu * .04, .108, .156),) if jacket else ((P + hu * .05, .119, .168), (P + hu * .095, .113, .161)))], K['legs'])
        if not limbs: [t.ball(.095, *hp, K['legs'], 12, 8) for hp in hips]; return
        for i, (hp, (k, f)) in enumerate(zip(hips, legs)):
            if K.get('peg') and i: t.tube([hp + hu * .03, hp.lerp(k, .5), k + (k - hp).normalized() * .02], [.093, .082, .068], K['legs'], 14, res=4); continue
            if breeches: t.tube([hp + hu * .03, hp.lerp(k, .45), hp.lerp(k, .92), k, k.lerp(f, .1)], [.094, .083, .064, .061, .052], K['legs'], 14, res=4)
            else: t.tube([hp + hu * .03, hp.lerp(k, .5), k, k.lerp(f, .5), k.lerp(f, .9)], [.096, .087, .073, .069, .078], K['legs'], 14, res=4)
    if limbs:
        for i, (hp, (k, f)) in enumerate(zip(hips, legs)): bend = 1 - abs((k - hp).normalized().dot((f - k).normalized())); lim += [(hp, k, .08, .5 + 2 * bend, .3 + 1.2 * (1 - abs((k - hp).normalized().dot(hu)))), (k, f, .07, .55 if not breeches else 0, .5 + 2 * bend)]
    ltree = a.garment(lower, K['legs'], .0165 if limbs else .02, .16 if limbs else .2, 3, folds(lim, seed, .003) if lim else None, tone=1)
    # --- coat or shirt: body and sleeves in one
    hem = [(P - hu * .045, hx, hz, .133, .186), (P + hu * .03, hx, hz, .126, .177)] if jacket else [(P + hu * .03, hx, hz, .126, .177), (P + hu * .07, hx, hz, .122, .172)] if not tucked else [(P + hu * .055, hx, hz, .112, .16), (P + hu * .085, hx, hz, .128, .18)]
    trunk = hem + [(waist, fx, fz, .111, .157), (waist + up * .07, fx, fz, .113, .16), (waist + up * .14, fx, fz, .122, .171), (chest, fx, fz, .126, .18), (chest + up * .06, fx, fz, .117, .172), (chest + up * .105, fx, fz, .094, .14), (chest + up * .14, fx, fz, .072, .092), (neck + up * .0, fx, fz, .056, .06)]
    alim = []; cuffs = []
    def upper(t):
        t.loft([ring(*q, 20, 2.3) for q in trunk], top)
        if jacket:  # the skirt of the jacket falls over the seat and the tops of the thighs
            t.loft([ring(c, hx, hz, rx, rz, 18, 2.25) for c, rx, rz in ((P - hu * .05, .13, .182), (P, .137, .187), (P + hu * .06, .13, .18))], top)
            for i, hp in enumerate(hips): k = legs[i][0] if limbs else hp - hu * TH; t.tube([hp + hu * .03, hp.lerp(k, .1)], .112, top, 14)
        for i, s2 in enumerate((1, -1)):
            sh = sho[i]; e, h = arms[i] if limbs else (sh - up * .24, sh - up * .24)
            if one and i == 0: e = sh - up * .24 + fz * .03; h = chest - up * .06 + fx * .13 + fz * .03  # the empty right sleeve, pinned across the breast
            t.tube([neck - up * .05 + fz * s2 * .045, sh.lerp(neck, .38) - up * .014, sh.lerp(neck, .1) - up * .004, sh.lerp(e, .16)], [.05, .058, .061, .059], sleeve, 14, res=3)
            if not limbs: continue
            if one and i == 0: t.tube([sh, sh.lerp(e, .5), e, e.lerp(h, .5), h], [.061, .05, .043, .032, .028], sleeve, 12, res=3)
            elif bare: t.tube([sh, sh.lerp(e, .4), e, e.lerp(h, .14)], [.061, .055 if top != 'skin' else .049, .05 if top != 'skin' else .041, .049 if top != 'skin' else .041], sleeve, 14, res=4)
            else: t.tube([sh, sh.lerp(e, .45), e, e.lerp(h, .5), e.lerp(h, .95)], [.061, .055, .05, .046, .041], sleeve, 14, res=4)
            bend = 1 - abs((e - sh).normalized().dot((h - e).normalized())); alim.extend([(sh, e, .055, .6 + 2.2 * bend, .8), (e, h if not bare else e.lerp(h, .14), .046, 0 if bare else .5, .6 + 2.2 * bend)])
    skin_ = top == 'skin'; fo = folds(alim, seed + 9, .0035 if not laced else .0015)
    tree = a.garment(upper, top, .0155, .17 if limbs else .2, 3, None if skin_ else fo, tone=1)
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
    if laced:  # naval full dress: white lapels buttoned back, waistcoat between, standing collar, small sword
        cloth([(.0, -.05, .05), (.08, -.045, .045), (.16, -.042, .042), (.28, -.042, .042), (.38, -.04, .04), (.46, -.034, .034), (.51, -.026, .026)], 'linen', 7, .006, tone=1); [a.ball(.0055, *on(.05 + i * .062, 0, .008), 'gold', 6, 4) for i in range(6)]
        for s2 in (1, -1): strap([(.045, s2 * .076), (.16, s2 * .072), (.28, s2 * .077), (.38, s2 * .078), (.46, s2 * .068), (.505, s2 * .05)], .046, K.get('lapel', 'linen'), .006); K.get('epaul') and strap([(.045, s2 * .102), (.16, s2 * .098), (.28, s2 * .103), (.38, s2 * .104), (.455, s2 * .092)], .01, 'gold', .008); [button(.075 + i * .062, s2 * .074, 'gold') for i in range(6)]
        a.loft([ring(neck + up * y - fx * .006, fx, fz, rr, rr * 1.06, 18) for y, rr in ((-.036, .078), (.034, .073), (.036, .068), (-.03, .064))], top, caps=False); a.torus(.0735, .0036, *(neck + up * .034 - fx * .006), 'gold', 20, 5, rz=-lean)
        b0 = P + hu * .015 - hz * .2; seated or a.tube([b0 + hu * .03 + hx * .04, b0 - hu * .28 - hx * .12, b0 - hu * .6 - hx * .34], [.014, .013, .007], 'bleather', 8, res=3, flat=.6); seated or a.tube([b0 + hu * .03 + hx * .04, b0 + hu * .12 + hx * .1], .011, 'ivory', 8); seated or a.torus(.034, .005, *(b0 + hu * .085 + hx * .075), 'gold', 12, 5, axis='z')
    if K.get('waist') and not jacket:  # a belt or sash, drawn close
        m = 26; rows = []
        for y, out in ((.036, .0), (.04, .006), (.078, .006), (.082, .0)):
            row = []
            for i in range(m): t = TAU * i / m; d = hx * math.cos(t) * .126 + hz * math.sin(t) * .177; c = P + hu * y; dn = d.normalized(); hit = [q[0] for q in (tr.ray_cast(c, dn, .4) for tr in (tree, ltree)) if q[0]]; rr = max([(q - c).length for q in hit] + [d.length * .9]); row.append(c + dn * (min(rr, d.length * 1.15) + out))
            rows.append(row)
        a.loft(rows, K['waist'], caps=False, smooth=60)
        if K['waist'] == 'bleather': c = rows[1][0].lerp(rows[2][0], .5) + hx * .003; a.box(.006, .046, .05, *c, 'brass', c=.002)
        else: a.tube([rows[1][3], rows[1][3] - hu * .1 + hx * .01, rows[1][3] - hu * .2], [.016, .024, .02], K['waist'], 6, flat=.3, res=3)
    if K.get('stock'): a.loft([ring(neck + up * y, fx, fz, q, q * 1.04, 16) for y, q in ((-.035, .058), (-.01, .0605), (.02, .057))], K['kerch'], caps=False); [a.blob(R, *(neck - up * y + fx * x), K['kerch'], (.5, 1.3, 1.1), .3, sub=2) for R, y, x in ((.026, .028, .07), (.03, .062, .094))]
    elif K.get('kerch') and top != 'scarlet': a.torus(.063, .0165, *(neck - up * .016), K['kerch'], 16, 7, rz=-lean, s=(1.05, 1, 1)); a.ball(.019, *(neck + fx * .074 - up * .034), K['kerch'], 9, 6); [a.tube([neck + fx * .075 - up * .035, on(.44, s2 * .012, .012), on(.36, s2 * .024, .008)], [.012, .017, .006], K['kerch'], 6, flat=.45, up=fx, res=2) for s2 in (1, -1)]
    if K.get('belts'):  # marine: stock and collar, white lace loops, crossbelts with their plate
        a.loft([ring(neck + up * y, fx, fz, q, q * 1.05, 18) for y, q in ((-.036, .077), (.03, .072), (.032, .066), (-.03, .062))], 'navy', caps=False); a.loft([ring(neck + up * y, fx, fz, q, q * 1.04, 16) for y, q in ((-.02, .06), (.042, .055))], 'bleather', caps=False)
        for i in range(6): [strap([(.07 + i * .062, s2 * .012), (.07 + i * .062, s2 * .05)], .012, 'linen', .004, res=2) for s2 in (1, -1)]; button(.07 + i * .062, 0, 'pewter')
        for s2 in (1, -1): [strap([(.5, s2 * .085), (.42, s2 * .072), (.3, s2 * .008), (.18, -s2 * .068), (.075, -s2 * .125)], .044, 'linen', .009 + .002 * s2, b) for b in (False, True)]
        a.box(.008, .046, .036, *on(.305, 0, .014), 'brass', c=.002, rz=-lean); a.box(.075, .14, .17, *(P - hx * .175 - hu * .06 - hz * .06), 'bleather', c=.014); a.box(.012, .1, .18, *(P - hx * .216 - hu * .035 - hz * .06), 'bleather', c=.005)
    # --- legs below the breeches, feet
    for i, (k, f) in enumerate(legs if limbs else ()):
        if K.get('peg') and i: a.lathe([(.022, -.40), (.026, -.3), (.05, -.05), (.066, .0), (.05, .02), (0, .02)], 10, *k, 'oak'); continue
        if breeches: a.tube([k.lerp(f, .04), k.lerp(f, .16), k.lerp(f, .34), k.lerp(f, .55), k.lerp(f, .8), f], [.047, .05, .054, .047, .035, .035], 'linen' if K['shoe'] else 'skin', 13, res=2, tone=1.02); d = f - k; a.mat(frame_(k.lerp(f, .075), d)).__enter__(); a.lathe([(.05, -.012), (.057, -.008), (.057, .008), (.05, .012)], 14, mat='bleather' if K['shoe'] else 'linen', smooth=60); a.stack.pop()
        else: a.rod(k.lerp(f, .82), f, .037, .035, 'skin', 9)
        td = Vector(toes[i]) if toes else Vector((1, 0, .22 if i == 0 else -.22)); shoe(a, f - Vector((0, .02, 0)) * (0 if fup else 1), td, K['shoe'], (fup[i] if fup else (0, 1, 0)))
    if K.get('tails'):  # skirts of the coat, cut away in front and hanging behind the legs
        L = .15 if seated else .5 if laced else .34
        for s2 in (1, -1):
            def sk(i, j, o): v = j / 7; q = i / 9; t = lerp_(math.radians(72 + 58 * v ** .8), math.radians(177), q); f_ = 1 + .16 * v + .035 * math.sin(q * 11) * v + o; c = P + hu * (.075 - (L + .075) * v); return c + hx * (.127 * f_ * math.cos(t) - .03 * v * (not seated)) + hz * s2 * (.178 * f_ * math.sin(t) + .004)
            [a.grid(10, 8, lambda i, j: sk(i, j, o), K['tails'] if not (inn and laced) else 'linen', flip=(s2 > 0) == inn, smooth=70, tone=1) for o, inn in ((.02, False), (-.03, True))]; a.tube([sk(0, j, -.005) for j in range(8)] + [sk(i, 7, -.005) for i in range(1, 10)] + [sk(9, j, -.005) for j in range(6, -1, -1)], .0042, 'linen' if laced and not K.get('epaul') else 'gold' if laced else 'linen', 5)
            a.ball(.008, *(sk(9, 0, .03)), 'gold' if laced else 'pewter', 7, 5)
    if K.get('apron'):  # hangs clear of the foremost thigh
        hs = np.linspace(.3, -.42 if not seated else -.1, 15); zs = np.linspace(-1, 1, 9); D_ = np.zeros((15, 9)); 
        for j, h in enumerate(hs):
            for i, q in enumerate(zs):
                z = q * float(np.interp(h, (-.42, 0, .1, .3), (.165, .165, .15, .095))); c = spine(h) + hz * z; best = (on(h, z, 0) - c).dot(hx) if h > .06 else .05
                if h < .14: hit = ltree.ray_cast(c + hx * .8, -hx, 1.2); best = max(best, (hit[0] - c).dot(hx) if hit[0] else -.2)
                D_[j, i] = best + .02
        for j in range(1, 15): D_[j] = np.maximum(D_[j], D_[j - 1] - (.012 if hs[j] < .06 else .05))
        for _ in range(2): D_[:, 1:-1] = np.maximum(D_[:, 1:-1], (D_[:, :-2] + D_[:, 2:]) / 2)
        def ap(i, j, o): h = hs[j]; z = zs[i] * float(np.interp(h, (-.42, 0, .1, .3), (.165, .165, .15, .095))); return spine(h) + hz * z + hx * (D_[j, i] + o + (.006 * math.sin(zs[i] * 9 + 2) * max(0, -h) * 3) - .03 * abs(zs[i]) ** 4)
        a.grid(9, 15, lambda i, j: ap(i, j, .003), K['apron'], flip=True, tone=1); a.grid(9, 15, lambda i, j: ap(i, j, -.003), K['apron'], tone=.85)
        [a.tube([ap(0 if s2 < 0 else 8, 0, 0), spine(.42) + fz * s2 * .075 + fx * .1, neck + fz * s2 * .055 - up * .02], .005, 'linen', 5, res=3) for s2 in (1, -1)]
    # --- forearms, cuffs, hands
    for i, s2 in enumerate((1, -1)):
        sh = sho[i]
        if K.get('epaul') and (K['epaul'] == 2 or i == 0):  # strap, pad and bullion, sitting on the shoulder
            c = sh - fz * s2 * .012; hit = tree.ray_cast(c + up * .25, -up, .4); c = (hit[0] if hit[0] else c + up * .06) + up * .004; m = Matrix((fx, up, fx.cross(up))).transposed().to_4x4(); m.translation = c
            with a.mat(m): a.box(.05, .009, .085, 0, .012, -s2 * .05, 'gold', rx=s2 * .3, c=.003); a.lathe([(.047, .0), (.05, .006), (.044, .016), (0, .021)], 16, 0, 0, 0, 'gold', rx=s2 * .12, smooth=60); [a.rod((.046 * math.cos(t), .004, .046 * math.sin(t)), (.054 * math.cos(t), -.036, .054 * math.sin(t)), .0052, .0045, 'gold', 6) for t in np.arange(0, 6.2, .37)]
        if not limbs: continue
        e, h = arms[i]
        if one and i == 0: h = chest - up * .06 + fx * .13 + fz * .03; e = sh - up * .24 + fz * .03; a.rod(e.lerp(h, .8), h, .035, .033, K['cuff'], 12); continue
        d = (h - e).normalized()
        if bare:
            a.tube([e.lerp(h, .06), e.lerp(h, .28), e.lerp(h, .7), h], [.036, .0425, .031, .0245], 'skin', 13, res=2, tone=1)
            if top != 'skin': a.mat(frame_(e.lerp(h, .15), d)).__enter__(); a.lathe([(.04, -.02), (.052, -.016), (.054, 0), (.051, .014), (.04, .016)], 14, mat=sleeve, smooth=70, tone=1); a.stack.pop()
        else: a.rod(e.lerp(h, .88), h, .03, .026, 'skin' if not laced else 'linen', 10)
        if K.get('cuff'):
            a.mat(frame_(e.lerp(h, .84), d)).__enter__(); a.lathe([(.047, -.036), (.0535, -.034), (.052, .03), (.047, .032), (.034, .03)], 16, mat=K['cuff'], smooth=40, tone=1); a.stack.pop(); laced and [a.ball(.007, *(e.lerp(h, .84) + frame_((0, 0, 0), d, fz * s2) .to_3x3() @ V(.054, y, 0)), 'gold', 7, 5) for y in (-.018, 0, .018)]
        elif not bare: a.mat(frame_(e.lerp(h, .93), d)).__enter__(); a.lathe([(.04, -.014), (.0455, -.012), (.0455, .008), (.036, .01)], 14, mat=sleeve, smooth=60, tone=.9); a.stack.pop()
        a.tips = getattr(a, 'tips', []) + [h + d * .082]; hand(a, h - d * .005, d, up + fx * .15 - fz * s2 * .3, s2, grip)
    if K.get('stars'):  # his four orders on the left breast, the ribbon of the Bath, medals at the neck
        star = [((.031 if q % 2 == 0 else .017) * math.cos(q * pi / 8), (.031 if q % 2 == 0 else .017) * math.sin(q * pi / 8)) for q in range(16)]
        for q, (h_, z_) in enumerate(((.4, -.115), (.345, -.147), (.335, -.1), (.28, -.132))): m = face_.to_4x4(); m.translation = on(h_, z_, .004); a.mat(m).__enter__(); a.extrude(star, .006, mat='silver', c=.002); a.ball(.011, 0, 0, -.004, ('scarlet', 'gold', 'bluec', 'gold')[q], 9, 5, s=(1, 1, .4)); a.stack.pop()
        strap([(.5, .075), (.38, .045), (.24, -.01), (.1, -.06)], .034, 'kerch', .0045); [a.cyl(.019, .005, *on(.4 - .05 * q, 0, .012), 'gold', axis='x', seg=12) for q in (0, 1)]
    hm = Matrix.Translation(neck + up * .045 + fx * .01) @ (Matrix.Rotation(twist + head[1], 4, 'Y') @ Matrix.Rotation(-lean * .45 - head[0], 4, 'Z'))
    if not headless: headshape(a, hm, K, r)
    return dict(neck=neck, chest=chest, up=up, fx=fx, fz=fz)
