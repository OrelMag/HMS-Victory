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
    'officer': dict(top='navy', legs='linen', shoe='bleather', hat='bicorne', hair='hair', kerch='linen', sleeve='navy', tails='navy', cuff='linen', vest='linen', stock=True, waist=None, epaul=1),
    'admiral': dict(top='navy', legs='linen', shoe='bleather', hat='bicorne', hair='hairf', kerch='linen', sleeve='navy', tails='navy', cuff='gold', vest='linen', stock=True, waist=None, epaul=2, stars=True, onearm=True),
    'mid': dict(top='navy', legs='linen', shoe='bleather', hat='round', hair='hair', kerch='linen', sleeve='navy', vest='linen', stock=True, waist=None),
    'surgeon': dict(top='linen', legs='wool', shoe='bleather', hat=None, hair='hairf', kerch='linen', sleeve='linen', stock=True, waist='bleather', apron='linen'),
    'cook': dict(top='shirt', legs='wool', shoe='bleather', hat='cap', hair='hairf', kerch='kerch', sleeve='shirt', slops=True, waist='bleather', apron='duck', peg=True),
    'artisan': dict(top='shirt', legs='wool', shoe='bleather', hat='cap', hair='hairf', kerch='kerch', sleeve='shirt', slops=True, waist='bleather', apron='leather'),
}
def ring(c, ux, uz, rx, rz, n=12, p=2.0):
    out = []
    for i in range(n):
        t = TAU * i / n; ca, sa = math.cos(t), math.sin(t); k = (abs(ca) ** p + abs(sa) ** p) ** (-1 / p); out.append(c + ux * (rx * ca * k) + uz * (-rz * sa * k))
    return out
def headshape(a, m, kit, r):
    """m: matrix of the head (origin at the top of the neck, x forward)."""
    with a.mat(m):
        a.ball(.1, .008, .115, 0, 'skin', 12, 8, s=(.98, 1.16, .84)); a.ball(.066, .034, .055, 0, 'skin', 9, 6, s=(.95, .85, .86)); a.ball(.017, .108, .098, 0, 'skin', 6, 5, s=(1.1, 1.3, .8))
        for s in (1, -1): a.ball(.02, .0, .1, s * .086, 'skin', 6, 5, s=(.7, 1.2, .5)); a.ball(.0095, .094, .127, s * .033, 'ink', 5, 4); a.box(.012, .007, .034, .1, .146, s * .034, kit['hair'], c=.002)
        a.box(.006, .006, .04, .0985, .055, 0, 'kerch', c=.001)
        if r.random() < .45 and kit['hair'] == 'hair' and kit['hat'] in ('round', 'cap', 'band'): a.ball(.064, .038, .045, 0, kit['hair'], 9, 5, s=(.98, .7, .95), tone=1.2)
        a.lathe([(.102, 0), (.108, .03), (.1, .075), (.062, .115), (0, .13)], 12, -.01, .118, 0, kit['hair'], smooth=80); a.ball(.092, -.028, .098, 0, kit['hair'], 10, 6, s=(.9, .95, .98)); a.tube([(-.1, .07, 0), (-.125, 0, 0), (-.12, -.1, 0)], [.02, .017, .008], kit['hair'], 6, res=2); a.torus(.018, .006, -.122, .01, 0, 'black', 8, 3)
        h = kit['hat']
        if h == 'round': a.use(hat, -.008, .168, 0, rz=.06, s=1.04)
        elif h == 'bicorne': a.use(hat, -.005, .165, 0, ry=pi / 2 if r.random() < 2 else 0, kind='bicorne', s=.98)
        elif h == 'cap': a.lathe([(.108, 0), (.114, .035), (.106, .08), (.06, .13), (.0, .14)], 12, -.01, .128, 0, 'kerch' if r.random() < .5 else 'navy', smooth=70); a.torus(.108, .012, -.008, .135, 0, 'wool', 12, 4)
        elif h == 'band': a.torus(.101, .014, -.004, .15, 0, 'kerch', 12, 4, flat=1.6); a.tube([(-.1, .15, .01), (-.15, .1, .03), (-.16, .04, .02)], .011, 'kerch', 4)
        elif h == 'shako': a.lathe([(.16, .0), (.165, .008), (.1, .015), (.104, .13), (0, .135)], 14, -.006, .155, 0, 'black', smooth=30); a.box(.012, .05, .035, .1, .24, 0, 'brass', c=.002); a.tube([(.095, .27, 0), (.1, .32, 0), (.085, .35, 0)], [.012, .016, .006], 'linen', 6)
def shoe(a, p, d, mat, up=(0, 1, 0)):
    d = Vector(d).normalized(); u = Vector(up); z = d.cross(u).normalized(); u = z.cross(d); m = Matrix((d, u, z)).transposed().to_4x4(); m.translation = Vector(p)
    with a.mat(m):
        if mat: a.loft([ring(V(x, -.04 + h / 2, 0), V(0, 1, 0), V(0, 0, 1), h / 2, w, 8, 2.6) for x, h, w in ((-.075, .05, .026), (-.055, .085, .038), (.02, .08, .042), (.09, .055, .046), (.15, .045, .036), (.17, .03, .02))], mat); a.box(.03, .012, .035, .06, .03, 0, 'brass', c=.002)
        else: a.loft([ring(V(x, -.045 + h / 2, 0), V(0, 1, 0), V(0, 0, 1), h / 2, w, 8, 2.4) for x, h, w in ((-.06, .05, .024), (-.045, .075, .032), (.03, .06, .036), (.1, .035, .042), (.14, .025, .034))], 'skin')

def figure(a, kit='sailor', pelvis=(0, .92, 0), lean=0, hands=((.1, .8, .28), (.1, .8, -.28)), feet=((.02, .07, .11), (-.02, .07, -.11)), head=(0, 0), side=0, elbow=(-1, -.3, 0), knee=(1, .15, 0), toes=None, s=1, grip=True, twist=0, fup=None):
    """hands / feet: (starboard +z, port -z). lean: forward tilt of the back; head: (pitch down, yaw)."""
    K = KIT[kit] if isinstance(kit, str) else kit; r = a.r; P = Vector(pelvis); elb = elbow if isinstance(elbow[0], (tuple, list)) else (elbow, elbow); kn = knee if isinstance(knee[0], (tuple, list)) else (knee, knee)
    B = Matrix.Rotation(twist, 3, 'Y') @ Matrix.Rotation(side, 3, 'X') @ Matrix.Rotation(-lean, 3, 'Z'); H = Matrix.Rotation(twist * .5, 3, 'Y') @ Matrix.Rotation(-lean * .35, 3, 'Z')
    up = B @ V(0, 1, 0); fx, fz = B @ V(1, 0, 0), B @ V(0, 0, 1); hx, hz = H @ V(1, 0, 0), H @ V(0, 0, 1); hu = H @ V(0, 1, 0)
    waist = P + (hu + up).normalized() * .13; chest = waist + up * .23; neck = chest + up * .17
    st = [(P - hu * .07, hx, hz, .10, .145), (P + hu * .02, hx, hz, .118, .168)]
    mid = [(waist, fx, fz, .102, .148), (waist + up * .12, fx, fz, .115, .163), (chest, fx, fz, .118, .182), (chest + up * .09, fx, fz, .1, .178), (chest + up * .135, fx, fz, .07, .115), (neck - up * .005, fx, fz, .052, .056)]
    a.loft([ring(*q, 12, 2.3) for q in st + [(waist + up * .01, fx, fz, .1, .146)]], K['legs']); a.loft([ring(q[0], q[1], q[2], q[3] + .008, q[4] + .008, 14, 2.3) for q in ([(P + hu * .05, hx, hz, .115, .165)] + mid)], K['top'], tone=1)
    a.rod(neck - up * .03, neck + up * .06, .05, .047, 'skin', 9)
    if K.get('waist'): a.loft([ring(P + hu * y, hx, hz, .128, .178, 14, 2.3) for y in (.055, .095)], K['waist'])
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
    for i, (hp, ft) in enumerate(zip(hips, feet)):
        k, f = ik(hp, ft, TH, SH, kn[i])
        if K.get('peg') and i: a.tube([hp, hp.lerp(k, .5), k], [.09, .082, .066], K['legs'], 9); a.lathe([(.022, -.40), (.026, -.3), (.05, -.05), (.066, .0), (.05, .02), (0, .02)], 10, *k, 'oak'); continue
        if K.get('slops'): a.tube([hp + hu * .02, hp.lerp(k, .5), k, k.lerp(f, .55), k.lerp(f, .9)], [.096, .087, .073, .07, .074], K['legs'], 10)
        else: a.tube([hp + hu * .02, hp.lerp(k, .5), k, k.lerp(f, .1)], [.094, .083, .063, .056], K['legs'], 10); a.tube([k.lerp(f, .06), k.lerp(f, .35), k.lerp(f, .75), f], [.053, .055, .038, .036], 'linen' if K['shoe'] else 'skin', 9)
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
        hh = hands[i]; e, h = ik(sh, hh, UA, LA, Matrix.Rotation(twist, 3, 'Y') @ V(elb[i][0], elb[i][1], elb[i][2] * s2 if len(elb[i]) > 2 else 0))
        bare = kit in ('bare', 'gun', 'cap', 'cook', 'artisan', 'surgeon') if isinstance(kit, str) else False
        a.ball(.068, *sh, K['sleeve'], 9, 6)
        if bare: a.tube([sh, sh.lerp(e, .5), e, e.lerp(h, .12)], [.062, .055, .05, .05], K['sleeve'], 9); a.tube([e.lerp(h, .05), e.lerp(h, .3), h], [.041, .043, .028], 'skin', 8)
        else: a.tube([sh, sh.lerp(e, .5), e, e.lerp(h, .5), e.lerp(h, .93)], [.063, .056, .05, .047, .043], K['sleeve'], 9)
        if K.get('cuff'): a.rod(e.lerp(h, .74), e.lerp(h, .95), .053, .054, K['cuff'], 9)
        d = (h - e).normalized(); a.ball(.04, *(h + d * .03), 'skin', 8, 6, s=(1.05, 1, .8))
        if not grip: a.tube([h + d * .04, h + d * .1], [.03, .018], 'skin', 6, flat=.5)
        else: a.ball(.017, *(h + d * .03 + up * .03 + fx * .01), 'skin', 6, 4)
        if K.get('epaul') and (K['epaul'] == 2 or i == 0): a.lathe([(.07, -.03), (.066, .0), (.05, .02), (0, .025)], 10, *(sh + up * .05), 'gold', rx=-s2 * .2)
    if K.get('stars'): [a.cyl(.032 - .004 * q, .008, *(chest + fx * .128 - fz * (.075 + .05 * (q % 2)) - up * (.0 + .06 * (q // 2))), 'silver' if q else 'gold', axis='x', seg=8) for q in range(4)]; a.tube([chest + up * .13 + fz * .06, chest + fx * .13 - up * .02 + fz * .01, chest + up * .13 - fz * .06], .011, 'bluec', 4, res=3, flat=.4)
    hm = Matrix.Translation(neck + up * .045 + fx * .01) @ (Matrix.Rotation(twist + head[1], 4, 'Y') @ Matrix.Rotation(-lean * .45 - head[0], 4, 'Z'))
    headshape(a, hm, K, r)
    return dict(neck=neck, chest=chest, up=up, fx=fx, fz=fz)
