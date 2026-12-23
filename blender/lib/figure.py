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
    'captain': dict(top='navy', legs='linen', shoe='bleather', hat='bicorne', hair='hair', kerch='linen', sleeve='navy', tails='navy', cuff='gold', vest='linen', stock=True, waist=None, epaul=2),
    'admiral': dict(top='navy', legs='linen', shoe='bleather', hat='bicorne', hair='hairf', kerch='linen', sleeve='navy', tails='navy', cuff='gold', vest='linen', stock=True, waist=None, epaul=2, stars=True, onearm=True),
    'mid': dict(top='navy', legs='linen', shoe='bleather', hat='round', hair='hair', kerch='linen', sleeve='navy', vest='linen', stock=True, waist=None),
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
# --- sculpted once, then reused: heads and hands
_sc = {}
def sculpt(key, fn, voxel, ratio, relax):
    if key not in _sc: t = Asset(key); ASSETS.pop(); t.fuse(fn, 'skin', voxel, ratio, relax); _sc[key] = (np.array(t.P), t.F)
    return _sc[key]
FACES = [dict(nose=1, jaw=1, cheek=1, brow=1), dict(nose=1.25, jaw=.9, cheek=.9, brow=1.15), dict(nose=.85, jaw=1.12, cheek=1.12, brow=.9), dict(nose=1.1, jaw=1.05, cheek=.8, brow=1.25)]
def face(t, nose, jaw, cheek, brow):
    B = lambda r, x, y, z, s=(1, 1, 1), **k: t.ball(r, x, y, z, 'skin', 14, 10, s=s, **k)
    B(.098, -.008, .13, 0, (1.0, 1.04, .83)); B(.076, .018, .075, 0, (.98, 1.05, .84)); B(.036, .066, .022, 0, (.9, .85, 1.0 * jaw)); [B(.034, .022, .03, s * .043 * jaw, (1.3, .9, .75)) for s in (1, -1)]
    [B(.028, .062, .083, s * .037, (.8, .9, .9 * cheek)) for s in (1, -1)]; [B(.02, .083, .137 + .002, s * .032, (.6, .55 * brow, 1.5)) for s in (1, -1)]; B(.018, .085, .135, 0, (.7, .7, 1.2))
    t.tube([(.088, .128, 0), (.103, .11, 0), (.114 + .006 * nose, .09, 0)], [.0105, .0115, .0145 * nose], 'skin', 8, res=3); [B(.0095 * nose, .104, .085, s * .0115) for s in (1, -1)]; B(.02, .079, .054, 0, (.8, .75, 1.35)); t.rod((-.012, -.06, 0), (-.004, .05, 0), .05, .05, 'skin', 12)
    for s in (1, -1): t.torus(.018, .0062, -.004, .1, s * .083, 'skin', 12, 6, axis='z', s=(.8, 1.35, 1), ry=s * -.35); B(.012, -.002, .1, s * .08, (.8, 1.3, .5))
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
    P, F = sculpt('fist' if grip else 'openhand', fist if grip else openhand, .0052, .075, 1)
    d = Vector(d).normalized(); u = Vector(up); u = u - d * u.dot(d); u = u.normalized() if u.length > .1 else Vector((0, 0, 1)); m = Matrix((d, u, d.cross(u) * side)).transposed().to_4x4(); m.translation = Vector(h)
    with a.mat(m): a.part(P, F, 'skin', smooth=80, tone=1)
def headshape(a, m, kit, r):
    """m: matrix of the head (origin at the top of the neck, x forward)."""
    old = kit['hair'] == 'hairf'; n = r.randrange(4); P, F = sculpt(f'face{n}', lambda t: face(t, **FACES[n]), .0062, .08, 2)
    with a.mat(m):
        a.part(P, F, 'skin', smooth=80, tone=r.uniform(.86, 1.08))
        for s in (1, -1):
            a.ball(.0125, .0755, .113, s * .0315, 'eye', 9, 6); a.ball(.0058, .0855, .113, s * .0325, 'ink', 7, 4, s=(.55, 1, 1)); a.ball(.0142, .0745, .115, s * .0315, 'skin', 9, 5, s=(1.03, 1, 1.07), bot=.54, tone=.92, rz=-.3)
            a.tube([(.09, .131, s * .014), (.0935, .137, s * .031), (.081, .133, s * .05)], [.0035, .005, .003], kit['hair'], 5, res=2, flat=.7)
            a.blob(.03, .02, .078, s * .0735, kit['hair'], (.42, 1.3, .2), .2, 3, sub=2)  # side whiskers
        a.tube([(.088, .057, -.019), (.0975, .059, 0), (.088, .057, .019)], [.003, .0046, .003], 'lip', 6, res=2, tone=.85); a.tube([(.087, .051, -.016), (.0955, .0495, 0), (.087, .051, .016)], [.003, .0052, .003], 'lip', 6, res=2)
        r.random()  # (clean-shaven to a man, as the Navy was in 1805; the draw is kept so that no face changes)
        # hair: combed back in locks to a tarred queue with its ribbon
        k = 'hair%d%s' % (n % 2, old); lk = lambda t: (t.ball(.11, -.01, .137, 0, 'skin', 16, 12, s=(1.0, 1.0, .87), bot=.42, rz=.5, cap=True), t.ball(.09, -.034, .095, 0, 'skin', 12, 8, s=(.86, 1.05, .95)), [t.tube([(.08, .186 - abs(q) * .06, q * .07), (.015, .243 - abs(q) * .15, q * .09), (-.07, .205 - abs(q) * .2, q * .085), (-.112, .11, q * .04), (-.118, .05, q * .015)], [.008, .014, .015, .013, .008], 'skin', 7, res=3) for q in np.linspace(-.95, .95, 9)])
        HP, HF = sculpt(k, lk, .0075, .09, 1)
        def strand(p): u = math.atan2(p.z, p.y - .1); return .5 + .5 * math.sin(u * 23 + 5 * noise.noise(p * 14))
        g0 = r.uniform(.8, 1.5); a.part([p + (Vector(p) - Vector((-.02, .12, 0))) * (.055 * strand(Vector(p)) - .02) for p in HP], HF, kit['hair'], smooth=45, tone=g0, colf=lambda p: (.62 + .7 * strand(p),) * 3)
        [a.ball(.0135 - .0011 * i, -.123 - .003 * i, .035 - i * .017, 0, kit['hair'], 7, 5, s=(.9, .95, 1.1)) for i in range(8)]; a.torus(.0135, .005, -.123, .042, 0, 'black', 10, 4); [a.tube([(-.13, .042, 0), (-.142, .03, s * .02), (-.14, .005, s * .026)], [.004, .008, .003], 'black', 5, flat=.4) for s in (1, -1)]
        h = kit['hat']
        if h == 'round':
            with a.at(-.01, .176, 0, rz=.07, s=1.06): a.lathe([(.088, .004), (.168, .0), (.178, .006), (.18, .013), (.172, .015), (.108, .021), (.1, .03), (.098, .09), (.093, .106), (.08, .115), (0, .118)], 18, mat='black', smooth=60); a.cyl(.1015, .024, 0, .038, 0, 'navy', seg=18, caps=False); a.tube([(-.09, .036, .035), (-.15, .02, .05), (-.19, -.03, .055)], [.006, .012, .006], 'navy', 5, flat=.3, res=2)
        elif h == 'bicorne':
            with a.at(-.008, .165, 0, ry=pi / 2):
                q = [(-.25, .005), (-.17, -.004), (0, -.012), (.17, -.004), (.25, .005), (.215, .06), (.12, .135), (0, .168), (-.12, .135), (-.215, .06)]
                for s in (1, -1): a.extrude(q, .014, 0, .004, s * .092, 'black', rx=s * -.3, c=.006); a.tube([(x, y + .006, s * (.101 - .3 * y)) for x, y in q[4:] + q[:1]], .0055, 'gold', 5, res=3)
                a.ball(.103, 0, -.01, 0, 'black', 14, 7, s=(1.0, 1.0, .9), bot=.5); a.box(.04, .1, .006, .07, .085, .1, 'gold', c=.002, rx=-.3); a.lathe([(0, 0), (.026, .003), (.02, .01), (0, .008)], 12, .075, .135, .083, 'black', 'z'); a.ball(.008, .07, .045, .105, 'gold', 7, 5)
        elif h == 'cap': a.blob(.12, -.013, .152, 0, a.r.choice(('kerch', 'navy', 'wool')), (1.0, .92, .9), .07, 3, flat=-.02, sub=3); a.torus(.112, .013, -.012, .152, 0, 'wool', 18, 7, s=(1, .9, .88)); a.ball(.017, -.02, .266, 0, 'wool', 8, 6)
        elif h == 'band': a.torus(.101, .014, -.008, .162, 0, 'kerch', 18, 6, flat=1.7, s=(1.02, 1, .88), rz=.12); a.ball(.016, -.11, .148, .012, 'kerch', 8, 5); [a.tube([(-.112, .148, .01), (-.145, .1, .02 + s * .015), (-.15, .035, .02 + s * .03)], [.008, .015, .006], 'kerch', 6, flat=.35, res=2) for s in (1, -1)]
        elif h == 'shako': a.lathe([(.09, .004), (.158, .0), (.17, .008), (.158, .013), (.104, .018), (.103, .03), (.107, .14), (.1, .146), (0, .148)], 20, -.008, .165, 0, 'black', smooth=40); a.torus(.105, .007, -.008, .2, 0, 'gold', 18, 4); a.box(.008, .055, .042, .099, .255, 0, 'brass', c=.004); a.tube([(.095, .29, 0), (.102, .335, 0), (.09, .38, 0)], [.01, .019, .007], 'linen', 8, res=3, wob=.3)
def shoe(a, p, d, mat, up=(0, 1, 0)):
    d = Vector(d).normalized(); u = Vector(up); z = d.cross(u).normalized(); u = z.cross(d); m = Matrix((d, u, z)).transposed().to_4x4(); m.translation = Vector(p)
    with a.mat(m):
        if mat: a.loft([ring(V(x, -.04 + h / 2, 0), V(0, 1, 0), V(0, 0, 1), h / 2, w, 8, 2.6) for x, h, w in ((-.075, .05, .026), (-.055, .085, .038), (.02, .08, .042), (.09, .055, .046), (.15, .045, .036), (.17, .03, .02))], mat); a.box(.03, .012, .035, .06, .03, 0, 'brass', c=.002)
        else: a.loft([ring(V(x, -.045 + h / 2, 0), V(0, 1, 0), V(0, 0, 1), h / 2, w, 8, 2.4) for x, h, w in ((-.06, .05, .024), (-.045, .075, .032), (.03, .06, .036), (.1, .035, .042), (.14, .025, .034))], 'skin')

def figure(a, kit='sailor', pelvis=(0, .92, 0), lean=0, hands=((.1, .8, .28), (.1, .8, -.28)), feet=((.02, .07, .11), (-.02, .07, -.11)), head=(0, 0), side=0, elbow=(-1, -.3, 0), knee=(1, .15, 0), toes=None, s=1, grip=True, twist=0, fup=None, limbs=True):
    """hands / feet: (starboard +z, port -z). lean: forward tilt of the back; head: (pitch down, yaw)."""
    K = KIT[kit] if isinstance(kit, str) else kit; r = a.r; P = Vector(pelvis); elb = elbow if isinstance(elbow[0], (tuple, list)) else (elbow, elbow); kn = knee if isinstance(knee[0], (tuple, list)) else (knee, knee)
    B = Matrix.Rotation(twist, 3, 'Y') @ Matrix.Rotation(side, 3, 'X') @ Matrix.Rotation(-lean, 3, 'Z'); H = Matrix.Rotation(twist * .5, 3, 'Y') @ Matrix.Rotation(-lean * .35, 3, 'Z')
    up = B @ V(0, 1, 0); fx, fz = B @ V(1, 0, 0), B @ V(0, 0, 1); hx, hz = H @ V(1, 0, 0), H @ V(0, 0, 1); hu = H @ V(0, 1, 0)
    waist = P + (hu + up).normalized() * .13; chest = waist + up * .23; neck = chest + up * .17
    st = [(P - hu * .07, hx, hz, .10, .145), (P + hu * .02, hx, hz, .118, .168)]
    mid = [(waist, fx, fz, .102, .148), (waist + up * .12, fx, fz, .115, .163), (chest, fx, fz, .118, .182), (chest + up * .09, fx, fz, .1, .178), (chest + up * .135, fx, fz, .07, .115), (neck - up * .005, fx, fz, .052, .056)]
    a.loft([ring(*q, 12, 2.3) for q in st + [(waist + up * .01, fx, fz, .1, .146)]], K['legs']); body = [(P + hu * .035, hx, hz, .124, .175)] * 1 + [(P + hu * .06, hx, hz, .117, .167)] + mid
    def cloth_ring(q, n=20):  # folds gather at the waist and under the arms
        rr = ring(q[0], q[1], q[2], q[3] + .009, q[4] + .009, n, 2.3); return [p + (p - q[0]) * (.05 * noise.noise(p * 13 + V(r0, 0, 0)) + .03 * noise.noise(p * 31 + V(r0, 0, 0))) for p in rr]
    r0 = r.random() * 40; fine = []
    for u, v in zip(body, body[1:]): fine += [tuple(u[k].lerp(v[k], t) if k < 3 else lerp_(u[k], v[k], t) for k in range(5)) for t in (0, .5)]
    a.loft([cloth_ring(q) for q in fine + [body[-1]]], K['top'], tone=1)
    front = lambda c, d, w, y=0: c + fx * d + fz * w
    if kit in ('sailor', 'mid') or K['top'] == 'coat':  # short jacket: shirt showing, collar, two rows of buttons
        a.loft([[c + fx * (d + .012) + fz * w * q for q in (-1, -.5, 0, .5, 1)] for c, d, w in ((waist + up * .02, .108, .02), (chest, .124, .04), (chest + up * .1, .098, .048), (neck - up * .02, .056, .035))], 'shirt', closed=False, caps=False)
        for s2 in (1, -1): a.tube([waist + up * .03 + fx * .119 + fz * s2 * .028, chest + fx * .136 + fz * s2 * .05, chest + up * .1 + fx * .108 + fz * s2 * .062, neck - up * .02 + fx * .045 + fz * s2 * .055], [.006, .014, .018, .012], K['top'], 6, res=4, flat=.45, up=fx, tone=.86); [a.ball(.0078, *(waist + up * (.02 + i * .062) + fx * (.118 + .006 * i) + fz * s2 * (.052 + .007 * i)), 'brass', 7, 5, s=(.6, 1, 1)) for i in range(4)]
        a.loft([ring(neck + up * y - fx * .006, fx, fz, rr, rr * 1.06, 16) for y, rr in ((-.03, .072), (.012, .074), (.014, .067), (-.03, .062))], K['top'], caps=False, tone=.86)
    if K.get('tails') and K['top'] != 'scarlet':  # naval full dress: white-edged lapels, gold buttons, standing collar
        for s2 in (1, -1): a.tube([P + hu * .07 + hx * .122 + hz * s2 * .06, waist + up * .06 + fx * .12 + fz * s2 * .068, chest + up * .02 + fx * .13 + fz * s2 * .078, chest + up * .12 + fx * .08 + fz * s2 * .075], [.012, .017, .02, .014], K['cuff'], 6, res=4, flat=.4, up=fx); [a.ball(.0085, *(waist + up * (-.03 + i * .058) + fx * (.124 + .005 * min(i, 3)) + fz * s2 * (.071 + .003 * i)), 'gold', 8, 5, s=(.6, 1, 1)) for i in range(5)]
        a.loft([ring(neck + up * y - fx * .008, fx, fz, rr, rr * 1.06, 16) for y, rr in ((-.035, .073), (.03, .07), (.031, .064), (-.035, .064))], K['top'], caps=False); a.torus(.07, .004, *(neck + up * .03 - fx * .008), 'gold', 18, 4, rz=-lean)
        b0 = P + hu * .02 - hz * .185; a.tube([b0 + hu * .03 + hx * .04, b0 - hu * .28 - hx * .12, b0 - hu * .6 - hx * .34], [.014, .013, .007], 'bleather', 8, res=3, flat=.6); a.tube([b0 + hu * .03 + hx * .04, b0 + hu * .12 + hx * .1], .011, 'ivory', 8); a.torus(.034, .005, *(b0 + hu * .085 + hx * .075), 'gold', 12, 5, axis='z')
    a.rod(neck - up * .03, neck + up * .06, .05, .047, 'skin', 9)
    if K.get('waist'): a.loft([ring(P + hu * y, hx, hz, .132 + d, .184 + d, 20, 2.3) for y, d in ((.036, 0), (.042, .008), (.088, .007), (.094, 0))], K['waist'])
    if K.get('vest'): a.loft([[c + fx * (d + .013) + fz * w * q for q in (-1, -.5, 0, .5, 1)] for c, d, w in ((P + hu * .06, .118, .07), (waist + up * .05, .108, .06), (chest, .122, .055), (chest + up * .1, .098, .04), (neck - up * .02, .056, .02))], K['vest'], closed=False, caps=False)
    if K.get('vest'): [a.ball(.008, *(waist + up * (.02 + i * .07) + fx * .13), 'gold', 5, 4) for i in range(4)]
    if K.get('stock'): a.loft([ring(neck + up * y, fx, fz, .06, .062, 10) for y in (-.03, .02)], K['kerch']); a.blob(.035, *(neck - up * .045 + fx * .07), K['kerch'], (.7, 1.3, 1.1), .3, sub=1)
    elif K.get('kerch'): a.torus(.062, .018, *(neck - up * .012), K['kerch'], 12, 5, rz=-lean); a.tube([neck + fx * .06 - up * .02, neck + fx * .1 - up * .08, neck + fx * .118 - up * .15], [.018, .016, .007], K['kerch'], 5)
    if K.get('belts'):
        for s2 in (1, -1): a.tube([chest + up * .12 + fz * s2 * .11 + fx * .03, chest + fx * .13 + fz * s2 * .02, waist + fx * .118 - fz * s2 * .1, P + hu * .06 - hz * s2 * .165], .022, 'linen', 4, res=3, flat=.3)
        a.box(.03, .035, .05, *(chest + fx * .142), 'brass', c=.003); a.box(.07, .13, .17, *(P - hx * .15 - hu * .02 - hz * .06), 'bleather', c=.015)
        for i in range(5): a.ball(.008, *(waist + up * (.04 + i * .06) + fx * .125), 'pewter', 5, 4)
    # legs
    hips = [P - hu * .03 + hz * .092, P - hu * .03 - hz * .092]
    for i, (hp, ft) in enumerate(zip(hips, feet) if limbs else ()):
        k, f = ik(hp, ft, TH, SH, kn[i])
        if K.get('peg') and i: a.tube([hp, hp.lerp(k, .5), k], [.09, .082, .068], K['legs'], 13, res=4, wob=.14); a.lathe([(.022, -.40), (.026, -.3), (.05, -.05), (.066, .0), (.05, .02), (0, .02)], 10, *k, 'oak'); continue
        if K.get('slops'): a.tube([hp + hu * .02, hp.lerp(k, .5), k, k.lerp(f, .55), k.lerp(f, .9)], [.098, .089, .075, .071, .077], K['legs'], 14, res=4, wob=.16); a.torus(.075, .006, *k.lerp(f, .9), K['legs'], 14, 4, rz=0) if False else None
        else: a.tube([hp + hu * .02, hp.lerp(k, .5), k, k.lerp(f, .1)], [.095, .084, .064, .056], K['legs'], 13, res=4, wob=.09); a.tube([k.lerp(f, .06), k.lerp(f, .2), k.lerp(f, .38), k.lerp(f, .75), f], [.052, .054, .055, .038, .035], 'linen' if K['shoe'] else 'skin', 12, res=2); a.torus(.057, .006, *k.lerp(f, .09), 'black' if K['shoe'] else 'linen', 14, 4)
        a.rod(k.lerp(f, .85), f, .036, .035, 'skin', 7)
        td = Vector(toes[i]) if toes else Vector((1, 0, .22 if i == 0 else -.22)); shoe(a, f - Vector((0, .02, 0)) * (0 if fup else 1), td, K['shoe'], (fup[i] if fup else (0, 1, 0)))
    if K.get('tails'):
        for s2 in (1, -1): a.loft([[P + hu * y + hx * (-d) + hz * s2 * w0, P + hu * y - hx * (d + .03) + hz * s2 * (w0 + w1) / 2, P + hu * y - hx * d * .75 + hz * s2 * w1, P + hu * y - hx * (d - .02) * .9 + hz * s2 * (w0 + w1) / 2] for y, d, w0, w1 in ((.06, .115, .0, .15), (-.15, .15, .015, .15), (-.36, .16, .03, .12), (-.44, .16, .035, .09))], K['tails'])
    if K.get('apron'): a.loft([[c + hx * d + hz * w * q for q in (-1, -.4, .4, 1)] for c, d, w in ((chest, .135, .1), (waist, .125, .14), (P + hu * .02, .15, .16), (P - hu * .2, .17, .16), (P - hu * .4, .15, .15))], K['apron'], closed=False, caps=False)
    # arms
    for i, s2 in enumerate((1, -1)):
        sh = chest + up * .085 + fz * s2 * .185
        if K.get('onearm') and i == 0:  # the empty right sleeve pinned across the breast
            e = sh - up * .24 + fz * .03; h = chest - up * .06 + fx * .14 + fz * .02; a.tube([sh, sh.lerp(e, .5), e, h], [.064, .05, .044, .03], K['sleeve'], 8); a.rod(e.lerp(h, .8), h, .04, .034, K['cuff'], 8); continue
        if limbs:
         hh = hands[i]; e, h = ik(sh, hh, UA, LA, Matrix.Rotation(twist, 3, 'Y') @ V(elb[i][0], elb[i][1], elb[i][2] * s2 if len(elb[i]) > 2 else 0))
        else: e = sh - up * .2; h = e
        bare = kit in ('bare', 'gun', 'cap', 'cook', 'artisan', 'surgeon') if isinstance(kit, str) else False
        a.tube([neck - up * .045 + fz * s2 * .05, sh.lerp(neck, .32) - up * .012, sh - up * .006, sh.lerp(e, .22)], [.05, .06, .064, .048], K['sleeve'], 13, res=3)
        if K.get('epaul') and (K['epaul'] == 2 or i == 0): a.box(.07, .012, .1, *(sh + up * .072 - fz * s2 * .035), 'gold', rx=s2 * .25, c=.005); a.lathe([(.058, .0), (.05, .016), (0, .02)], 14, *(sh + up * .058), 'gold'); [a.rod(sh + up * .06 + fx * .056 * math.cos(t) + fz * .056 * math.sin(t), sh + up * .015 + fx * .068 * math.cos(t) + fz * .068 * math.sin(t), .0065, .005, 'gold', 5) for t in np.arange(0, 6.2, .42)]
        if not limbs: continue
        a.ball(.065, *sh.lerp(e, .06), K['sleeve'], 11, 8)
        if bare: a.tube([sh, sh.lerp(e, .5), e, e.lerp(h, .12)], [.064, .057, .053, .053], K['sleeve'], 13, res=4, wob=.2 if K['sleeve'] != 'skin' else .03); K['sleeve'] != 'skin' and a.torus(.05, .009, *e.lerp(h, .12), K['sleeve'], 12, 5, ry=.3, rz=.4); a.tube([e.lerp(h, .05), e.lerp(h, .28), e.lerp(h, .7), h], [.04, .044, .032, .025], 'skin', 12, res=2)
        else: a.tube([sh, sh.lerp(e, .5), e, e.lerp(h, .5), e.lerp(h, .93)], [.065, .058, .053, .049, .044], K['sleeve'], 13, res=4, wob=.17)
        if K.get('cuff'): a.rod(e.lerp(h, .74), e.lerp(h, .95), .053, .054, K['cuff'], 9)
        d = (h - e).normalized(); a.tips = getattr(a, 'tips', []) + [h + d * .082]; hand(a, h - d * .005, d, up + fx * .15 - fz * s2 * .3, s2, grip)
    if K.get('stars'): [a.cyl(.032 - .004 * q, .008, *(chest + fx * .128 - fz * (.075 + .05 * (q % 2)) - up * (.0 + .06 * (q // 2))), 'silver' if q else 'gold', axis='x', seg=8) for q in range(4)]; a.tube([chest + up * .13 + fz * .06, chest + fx * .13 - up * .02 + fz * .01, chest + up * .13 - fz * .06], .011, 'bluec', 4, res=3, flat=.4)
    hm = Matrix.Translation(neck + up * .045 + fx * .01) @ (Matrix.Rotation(twist + head[1], 4, 'Y') @ Matrix.Rotation(-lean * .45 - head[0], 4, 'Z'))
    headshape(a, hm, K, r)
    return dict(neck=neck, chest=chest, up=up, fx=fx, fz=fz)
