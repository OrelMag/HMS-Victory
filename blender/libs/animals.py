"""The ship's animals, facing +x. Each is sculpted as one skin (masses of muscle over a barrel,
jointed legs, a modelled head) with its markings painted per vertex; eyes, horns and hooves follow."""
from lib.figure import *
A = Asset; W = (.86, .83, .76); BR = (.32, .17, .09); BK = (.035, .035, .04); TAN = (.5, .27, .11)
def mix(a, b, t): t = max(0, min(1, t)); t = t * t * (3 - 2 * t); return tuple(p + (q - p) * t for p, q in zip(a, b))
def pat(p, f, s=0): return noise.noise(Vector(p) * f + Vector((s, s * 1.7, 0)))
def beast(a, L, H, w, colf, leg=.03, neck=(.12, .2), head=(.18, .07), snout=.5, dewlap=0, belly=1, hoof='bleather', voxel=.013, ratio=.3, hr=-.35, paw=False, ears=None, horns=None, tail=None, tuft=None, eye='ink'):
    """L body length, H height at the withers, w half width; head = (length, radius)."""
    hb = H - w * 1.02; bx = L / 2; hl, r = head; n0 = V(bx * .82, hb + w * .3, 0); n1 = V(bx * .9 + neck[0], hb + w * .35 + neck[1], 0); R = Matrix.Rotation(hr, 3, 'Z'); q = lambda x, y, z=0: n1 + R @ V(x * hl, y * hl, z)
    def body(t):
        B = lambda k, x, y, z, s=(1, 1, 1): t.ball(k, x, y, z, 'fur', 14, 9, s=s)
        t.loft([ring(V(x, hb + dy * w, 0), V(0, 1, 0), V(0, 0, 1), w * k * (belly if abs(x) < bx * .6 else 1), w * k * .8, 16) for x, k, dy in ((-bx * .98, .42, .3), (-bx * .82, .84, .12), (-bx * .4, .96, -.04), (0, 1.02, -.12), (bx * .4, 1.0, -.08), (bx * .78, .88, .05), (bx * .98, .5, .15))], 'fur')
        for z in (1, -1):
            B(w * .72, -bx * .72, hb + w * .02, z * w * .36, (1.05, 1.15, .62)); B(w * .62, bx * .7, hb - w * .05, z * w * .4, (.85, 1.25, .55))
            Z = z * w * .55; t.tube([(-bx * .74, hb, Z), (-bx * .62, hb * .66, Z), (-bx * .92, hb * .42, Z), (-bx * .86, hb * .16, Z), (-bx * .82, .012, Z)], [leg * 2.7, leg * 1.7, leg * 1.0, leg * .75, leg * .95], 'fur', 10, res=3)
            t.tube([(bx * .72, hb, Z), (bx * .68, hb * .7, Z), (bx * .73, hb * .42, Z), (bx * .72, hb * .16, Z), (bx * .74, .012, Z)], [leg * 2.3, leg * 1.45, leg * 1.1, leg * .75, leg * .95], 'fur', 10, res=3)
            if paw: [t.ball(leg * 1.15, x + leg * .7, leg * .7, Z, 'fur', 10, 7, s=(1.5, .7, 1.05)) for x in (-bx * .82, bx * .74)]
        t.tube([n0 - V(w * .5, w * .1, 0), n0.lerp(n1, .5) + V(w * .02, 0, 0), n1], [w * .82, (w * .5 + r) * .62, r * .92], 'fur', 14, res=3)
        if dewlap: t.tube([q(0, -.3), n0.lerp(n1, .4) + V(w * .4, -w * .5, 0), n0 + V(w * .2, -w * .7, 0)], [r * .3, dewlap, dewlap * .8], 'fur', 8, res=3)
        t.ball(r, *q(.05, .02), 'fur', 14, 10, s=(1.15, 1, .92)); t.tube([q(.1, 0), q(.55, -.09), q(1, -.16)], [r * .86, r * (snout + .16), r * snout], 'fur', 12, res=3); t.ball(r * snout * 1.04, *q(.97, -.16), 'fur', 12, 8)
        for z in (1, -1): t.ball(r * .5, *q(.2, -.2, z * r * .42), 'fur', 10, 7, s=(1.3, 1, .7)); t.ball(r * .3, *q(.34, .2, z * r * .52), 'fur', 8, 6, s=(1.3, .7, .8))
        if tail: t.tube([(-bx * .9, hb + w * .55, 0)] + [(-bx + x, hb + y, z) for x, y, z in tail], [leg * .95, leg * .7, leg * .5, leg * .35], 'fur', 8, res=3)
    a.fuse(body, 'fur', voxel, ratio, 2, colf=colf, tone=1)
    for z in (1, -1):
        e = q(.31, .13, z * r * .73); a.ball(r * .15, *e, eye, 9, 6); a.ball(r * .035, *(e + V(r * .08, r * .07, z * r * .11)), 'eye', 5, 4)
        a.ball(r * .1, *q(1.0 + snout * .28 * r / hl, -.13, z * r * snout * .45), 'ink', 6, 4)
        if ears:
            k, up, out, c = ears; b = q(-.02, .0, z * r * .75) + V(0, r * .5, 0); tip = b + V(-k * .25, k * up, z * k * out); s_ = V(k * .3, 0, 0); mid = b.lerp(tip, .5)
            a.loft([[b - s_ * .7, b + V(0, -k * .06, z * k * .1), b + s_ * .7, b + V(0, k * .08, -z * k * .06)], [mid - s_, mid + V(0, -k * .08, z * k * .07), mid + s_, mid + V(0, k * .1, -z * k * .04)], [tip - s_ * .12, tip + V(0, 0, z * .002), tip + s_ * .12, tip + V(0, .002, 0)]], 'fur', col=c, smooth=60)
        if horns: b = q(-.12, 0, z * r * .5) + V(0, r * .75, 0); a.tube([b] + [b + V(x, y, z * o) for x, y, o in horns], [r * .24, r * .19, r * .12, .002], 'stonew', 9, res=4)
        if not paw: [a.lathe([(leg * 1.28, 0), (leg * 1.05, leg * 1.5), (0, leg * 1.6)], 9, x + leg * .1, 0, z * w * .55, hoof) for x in (-bx * .82, bx * .74)]
    if tuft: x, y, z = tail[-1]; a.blob(tuft, -bx + x, hb + y - tuft * .6, z, 'fur', (.6, 1.5, .6), .3, 4, sub=2, col=colf(V(9, 9, 9)))
    return q, hb
a = A('goat', solid=False, alive=True); q, hb = beast(a, .74, .66, .145, lambda p: mix(BR, W, (pat(p, 4.5, 3) + (.42 - p.y) * 1.2 + (.35 if .02 < p.x < .3 and p.y < .75 else 0)) * 6 + .5), .02, (.12, .24), (.2, .062), .5, 0, 1.12, ears=(.13, -.15, .8, BR), horns=[(-.05, .1, .015), (-.13, .15, .05), (-.2, .13, .09)], tail=[(-.04, .12, 0), (-.05, .19, 0), (-.02, .22, 0)])
a.tube([q(.85, -.3), q(.9, -.62), q(.84, -.95)], [.02, .017, .002], 'fur', 7, res=3, wob=.4, col=W); a.fuse(lambda t: (t.ball(.075, -.17, hb - .13, 0, 'skin', 12, 8, s=(1.1, .9, .9)), [t.tube([(-.16, hb - .17, z * .035), (-.15, hb - .24, z * .045)], [.018, .008], 'skin', 8) for z in (1, -1)]), 'skin', .01, .35, 1)
a = A('sheep', alive=True); C = (.72, .67, .56)  # fleece in locks over a dark face
def fleece(t):
    t.blob(1, 0, .5, 0, 'fur', (.43, .225, .205), .08, 3, sub=4, seed=3); t.ball(.13, .37, .6, 0, 'fur', 12, 8)
    for i in range(330):
        u = 1 - 2 * (i + .5) / 330; th = i * 2.39996; c = math.sqrt(1 - u * u); t.ball(.03 + .008 * pat((i, 0, 0), .37), .425 * u, .5 + .222 * c * math.sin(th), .202 * c * math.cos(th), 'fur', 6, 4)
a.fuse(fleece, 'fur', .014, .22, 1, col=C, tone=1); [a.tube([(x, .38, z), (x + d, .2, z), (x, .02, z)], [.034, .021, .022], 'fur', 10, res=3, col=BK) for x, d in ((.25, .01), (-.25, -.03)) for z in (.1, -.1)]; [a.lathe([(.026, 0), (.021, .035), (0, .036)], 9, x + .004, 0, z, 'bleather') for x in (.25, -.25) for z in (.1, -.1)]
a.fuse(lambda t: (t.ball(.072, .47, .66, 0, 'fur', 14, 9, s=(1.15, 1, .88)), t.tube([(.48, .65, 0), (.55, .615, 0), (.605, .585, 0)], [.06, .048, .036], 'fur', 12), t.tube([(.3, .56, 0), (.45, .65, 0)], [.09, .066], 'fur', 12), [t.loft([[(.45 + dx, .68 + dy * s - .03 * u, z * (.05 + .1 * u)) for dx, dy in ((-.03, 0), (0, .012), (.03, 0), (0, -.012))] for u, s in ((0, .8), (.5, 1.1), (1, .3))], 'fur') for z in (1, -1)]), 'fur', .009, .3, 1, col=BK); a.blob(.075, .435, .725, 0, 'fur', (1, .6, .95), .22, 5, sub=3, col=C)
[(a.ball(.0105, .52, .675, s * .046, 'gold', 8, 5), a.ball(.005, .527, .677, s * .0525, 'ink', 6, 4)) for s in (1, -1)]
PK = (.72, .4, .31)
def swine(a, L, H, w, spots): 
    q, hb = beast(a, L, H, w, lambda p: mix(mix(PK, (.8, .5, .4), .5 + pat(p, 5)), BK, (pat(p, 3.2, 8) - .12) * 9) if spots else mix(PK, (.82, .52, .43), .5 + pat(p, 7)), .031, (.07, .0), (.25, .115), .46, .05, 1.1, hoof='horn' if 0 else 'bleather', ears=(.13, .75, .35, (.6, .3, .24)), tail=[(-.05, .13, .03), (-.09, .08, 0), (-.06, .13, -.03)], hr=-.42)
    with a.at(*q(1.17, -.17), rz=-.42): a.cyl(.054, .022, 0, 0, 0, 'skin', axis='x', seg=12, c=.006); [a.ball(.009, .012, .004, s * .02, 'ink', 7, 4, s=(.5, 1.3, .8)) for s in (1, -1)]
a = A('pig', alive=True); swine(a, .98, .66, .2, True)
a = A('piglet', alive=True)
with a.at(s=.45): swine(a, .9, .62, .185, False)
a = A('cow', alive=True); RD = (.27, .085, .035); q, hb = beast(a, 1.75, 1.28, .31, lambda p: mix(RD, W, (pat(p, 1.9, 5) - .08 + (.25 if p.y < .8 else 0) * (1 if abs(p.x) < .7 else 0)) * 8), .05, (.26, .14), (.44, .135), .58, .07, 1.12, voxel=.024, ratio=.34, ears=(.2, .1, .85, RD), horns=[(-.02, .03, .13), (.05, .09, .22), (.1, .19, .24)], tail=[(-.08, .08, 0), (-.1, -.3, 0), (-.08, -.62, 0)], tuft=.06)
a.fuse(lambda t: (t.ball(.17, -.42, hb - .3, 0, 'skin', 14, 9, s=(1.15, .8, .95)), [t.tube([(-.42 + x, hb - .38, z), (-.42 + x, hb - .5, z * 1.1)], [.028, .017], 'skin', 9) for z in (.06, -.06) for x in (.07, -.07)]), 'skin', .017, .35, 1)
def feathers(a, pts, L, w, col, d=None):
    """Overlapping quills: pts = [(root, direction)], each a thin leaf."""
    for p, d in pts:
        p = V(*p); d = V(*d).normalized(); s = d.cross(V(0, 1, 0) if abs(d.y) < .9 else V(1, 0, 0)).normalized(); n = s.cross(d); sh = a.r.uniform(.78, 1.12); c = tuple(v * sh for v in (col(p) if callable(col) else col))
        a.loft([[p + d * L * u - s * w * k, p + d * L * u + n * .003, p + d * L * u + s * w * k, p + d * L * u - n * .001] for u, k in ((0, .5), (.35, .95), (.75, .9), (1, .25))], 'fur', col=c, smooth=50)
def hen(a, C, D, peck=False):
    h = V(.18, .045, 0) if peck else V(.135, .345, 0); nk = V(.145, .19, 0) if peck else V(.125, .27, 0); bar = lambda p: mix(C, D, .5 + .9 * math.sin(p.x * 120 + p.y * 60) + pat(p, 20))
    a.fuse(lambda t: (t.loft([ring(V(x, y, 0), V(-.3, 1, 0).normalized(), V(0, 0, 1), r, r * .88, 14) for x, y, r in ((-.15, .25, .022), (-.1, .22, .066), (-.03, .19, .092), (.04, .185, .088), (.09, .2, .06), (.115, .215, .03))], 'fur'), t.tube([(.05, .21, 0), nk, h], [.07, .042, .027], 'fur', 12, res=3), t.ball(.031, *h, 'fur', 12, 8), [t.tube([(-.005, .15, s * .04), (.0, .085, s * .042)], [.036, .013], 'fur', 9) for s in (1, -1)]), 'fur', .0085, .4, 1, colf=bar, tone=1)
    for s in (1, -1):
        feathers(a, [((.045 - i * .022, .225 - j * .022 + i * .003, s * (.082 - .010 * (i > 4) * (i - 4) - .002 * j)), (-1, -.2 + .01 * i, -s * .05 * (i > 3))) for j in range(4) for i in range(7)], .078, .0185, lambda p: bar(p)); a.tube([(0, .1, s * .042), (-.008, .055, s * .042), (.004, .006, s * .043)], [.0075, .0058, .006], 'ochre', 7)
        for t in (-.5, 0, .5, pi): a.tube([(.004, .007, s * .043), (.004 + .038 * math.cos(t) * (.6 if t == pi else 1), .006, s * .043 + .038 * math.sin(t))], [.0052, .0022], 'ochre', 5)
        a.ball(.0055, h.x + .016, h.y + .007, s * .0255, 'ochre', 7, 5); a.ball(.0032, h.x + .0175, h.y + .0075, s * .029, 'ink', 5, 4); a.ball(.0095, h.x + .02, h.y - .03, s * .008, 'scarlet', 7, 5, s=(.7, 1.5, .5))
    feathers(a, [((-.125, .25 + abs(i) * -.004, i * .006), (-1, 1.15 - abs(i) * .13, i * .1)) for i in range(-4, 5)], .15, .019, lambda p: D)
    a.fuse(lambda t: [t.ball(.0105, h.x + x, h.y + y, 0, 'scarlet', 8, 6, s=(.9, 1.6, .55)) for x, y in ((.016, .032), (.004, .04), (-.009, .041), (-.021, .034))] + [t.tube([(h.x + .022, h.y + .024, 0), (h.x - .024, h.y + .022, 0)], .0085, 'scarlet', 7)], 'scarlet', .0045, .5, 1); a.tube([h + V(.024, .002, 0), h + V(.044, -.003, 0), h + V(.058, -.013, 0)], [.0115, .0085, .0015], 'ochre', 8, res=2)
a = A('hen', alive=True); hen(a, (.42, .16, .05), (.16, .05, .02))
a = A('hen_white', alive=True); hen(a, (.82, .79, .72), (.6, .57, .52), True)
tab = lambda C, D, f=60: (lambda p: mix(C, D, .5 + 1.2 * math.sin(p.x * f + p.y * f * .7 + 3 * pat(p, 9)) + pat(p, 18)))
def cathead(a, x, y, z, colf, col, rot_=0, asleep=False):
    with a.at(x, y, z, ry=rot_):
        a.fuse(lambda t: (t.ball(.047, 0, 0, 0, 'fur', 14, 10, s=(1, .92, 1.02)), t.ball(.021, .036, -.013, .009, 'fur', 9, 7), t.ball(.021, .036, -.013, -.009, 'fur', 9, 7), t.ball(.016, .034, -.025, 0, 'fur', 8, 6), t.tube([(.034, .012, 0), (.049, -.003, 0)], [.016, .01], 'fur', 8), [t.loft([[(-.012 + u * .003 + dx * k, .027 + u * .045, s * (.026 + .006 * u) + dz * k) for dx, dz in ((.012, 0), (0, .016), (-.01, 0), (0, -.016))] for u, k in ((0, 1.25), (.5, .75), (1, .12))], 'fur') for s in (1, -1)]), 'fur', .0055, .35, 1, colf=colf, tone=1)
        for s in (1, -1):
            if asleep: a.tube([(.041, .006, s * .012), (.0415, .003, s * .02), (.035, .007, s * .029)], .0016, 'ink', 5, res=2)
            else: a.ball(.0092, .0375, .0075, s * .0195, 'gold', 10, 7); a.ball(.0055, .0425, .0078, s * .0208, 'ink', 8, 5, s=(.8, 1.3, .55))
            [a.rod((.05, -.013, s * .014), (.052 + .004 * i, -.016 + .012 * (i - 1), s * .062), .0005, .0002, 'white', 3) for i in range(3)]
        a.ball(.0048, .0545, -.004, 0, 'lip', 7, 5, s=(.7, .8, 1.3))
a = A('cat', alive=True)
def kitty(t):
    t.loft([ring(V(x, y, 0), V(1, .35, 0).normalized(), V(0, 0, 1), r, r * .85, 14) for x, y, r in ((-.07, .01, .055), (-.07, .06, .088), (-.045, .13, .078), (.005, .2, .06), (.035, .255, .044), (.055, .29, .034))], 'fur')
    for s in (1, -1): t.tube([(.0, .19, s * .034), (.045, .11, s * .036), (.055, .04, s * .034), (.06, .015, s * .033)], [.036, .022, .0155, .017], 'fur', 10, res=2); t.ball(.018, .073, .012, s * .033, 'fur', 10, 7, s=(1.5, .7, 1)); t.ball(.055, -.04, .06, s * .05, 'fur', 12, 8, s=(1.15, 1.05, .7)); t.ball(.018, .02, .012, s * .075, 'fur', 9, 6, s=(2.2, .7, 1))
    t.tube([(-.12, .03, 0), (-.2, .025, .06), (-.14, .025, .15), (0, .022, .135), (.05, .02, .1)], [.02, .019, .018, .016, .011], 'fur', 10, res=4)
sm = lambda p: mix(BK, W, (.045 - ((p.x - .085) ** 2 + (p.y - .19) ** 2 * .5 + p.z ** 2) ** .5) * 60 + (3 if p.y < .035 and p.x > .05 and abs(p.z) < .06 else 0))
a.fuse(kitty, 'fur', .0085, .3, 1, colf=sm, tone=1); cathead(a, .08, .325, 0, lambda p: mix(BK, W, (p.x - .035 - p.y * .9) * 90), BK)
a = A('cat_ginger', alive=False); G = tab((.6, .27, .08), (.3, .1, .025), 75)
def curled(t):
    P = [(.115 * math.cos(u), .058 + .012 * math.sin(u * .5), .1 * math.sin(u)) for u in np.linspace(.9, 5.7, 12)]; t.tube(P, [.04, .055, .064, .07, .073, .074, .074, .073, .07, .066, .058, .045], 'fur', 12, res=2); t.ball(.075, -.0, .035, 0, 'fur', 12, 8, s=(1.2, .6, 1.1)); [t.tube([(.09, .035, -.06 + i * .03), (.14, .02, -.02 + i * .035), (.135, .017, .035 + i * .02)], [.024, .018, .017], 'fur', 9, res=2) for i in (0, 1)]; t.tube([(.06, .03, -.1), (.13, .024, -.075), (.18, .022, .0), (.165, .02, .08)], [.022, .021, .019, .012], 'fur', 10, res=3)
a.fuse(curled, 'fur', .009, .3, 1, colf=G, tone=1); cathead(a, .115, .088, .07, G, None, -.7, True)
a = A('dog', alive=True); q, hb = beast(a, .7, .57, .125, lambda p: mix(mix(BK, W, (.13 - ((p.x - .4) ** 2 * .7 + (p.y - .36) ** 2 * .5 + p.z ** 2) ** .5) * 25 + (2 if p.y < .07 else 0)), TAN, (p.x - .56) * 16), .024, (.13, .15), (.2, .075), .47, 0, .95, paw=True, ears=(.12, -.75, .28, BK), tail=[(-.08, .13, 0), (-.16, .22, .02), (-.2, .32, .02)], voxel=.011, hr=-.2)
a.ball(.017, *q(1.13, -.09), 'ink', 9, 6, s=(.8, .8, 1.1)); a.torus(.077, .009, *(V(.29, hb + .02, 0).lerp(q(0, 0), .62)), 'leather', 16, 6, rz=-.75)
a = A('rat', alive=True); RT = (.13, .095, .07); a.fuse(lambda t: (t.loft([ring(V(x, y, 0), V(0, 1, 0), V(0, 0, 1), r, r * .95, 12) for x, y, r in ((-.085, .025, .012), (-.065, .034, .032), (-.02, .036, .036), (.03, .034, .027), (.06, .032, .02), (.09, .026, .011), (.108, .023, .005))], 'fur'), [t.tube([(x, .02, s * .02), (x + .012, .004, s * .026)], [.011, .005], 'fur', 7) for s in (1, -1) for x in (-.05, .035)]), 'fur', .005, .4, 1, colf=lambda p: mix((.34, .28, .22), RT, p.y * 45 - .4), tone=1); a.tube([(-.08, .022, 0), (-.13, .008, .02), (-.19, .006, .005), (-.25, .006, -.03)], [.008, .0055, .004, .0015], 'skin', 8, res=4)
for s in (1, -1): a.ball(.0125, .052, .056, s * .016, 'skin', 9, 6, s=(.35, 1, 1), ry=s * .4); a.ball(.0038, .083, .035, s * .0105, 'ink', 6, 4); [a.rod((.104, .024, s * .004), (.1 + i * .006, .02 + i * .008, s * .035), .0004, .0002, 'white', 3) for i in range(3)]
a.ball(.004, .111, .023, 0, 'skin', 6, 4)
a = A('parrot', alive=True); GN = (.06, .36, .07); BL = (.05, .16, .5); YE = (.8, .55, .05)
a.fuse(lambda t: (t.loft([ring(V(x, y, 0), V(1, .25, 0).normalized(), V(0, 0, 1), r, r * .95, 14) for x, y, r in ((-.03, .04, .016), (-.022, .08, .037), (-.005, .13, .046), (.008, .175, .039), (.016, .215, .032))], 'fur'), t.ball(.037, .022, .243, 0, 'fur', 12, 9, s=(1.05, 1, .92))), 'fur', .0065, .35, 1, colf=lambda p: mix(mix(GN, (.16, .5, .1), .5 + pat(p, 30)), YE, (.042 - ((p.x - .05) ** 2 + (p.y - .24) ** 2 + (p.z * .6) ** 2) ** .5) * 90), tone=1)
a.tube([(.05, .252, 0), (.073, .247, 0), (.08, .23, 0), (.072, .214, 0)], [.0165, .013, .0085, .0015], 'ink', 9, res=3); a.tube([(.05, .232, 0), (.062, .226, 0)], [.011, .005], 'ink', 7)
for s in (1, -1): a.ball(.0085, .041, .252, s * .0285, 'white', 8, 5, s=(1, 1, .5)); a.ball(.0045, .043, .253, s * .033, 'ink', 6, 4); feathers(a, [((-.004 - i * .006, .185 - i * .02, s * (.042 - .002 * j)), (-.35, -1, -s * .12)) for i in range(5) for j in range(3)], .075, .0125, lambda p: GN if p.y > .13 else BL); a.tube([(-.004, .075, s * .014), (.004, .034, s * .017)], [.014, .007], 'fur', 8, col=GN), [a.tube([(.004, .036, s * .017), (.028 + .006 * i, .01, s * (.01 + .012 * i)), (.03 + .005 * i, -.006, s * (.01 + .012 * i))], [.0055, .0045, .002], 'stone', 6, res=2) for i in (0, 1)]
feathers(a, [((-.03, .06, i * .005), (-.32, -1, i * .05)) for i in range(-2, 3)], .2, .012, lambda p: (.45, .06, .04)); feathers(a, [((-.026, .07, i * .006), (-.35, -1, i * .08)) for i in range(-2, 3)], .12, .013, lambda p: BL)
a = A('gull_body', FREE, ao=False); a.loft([ring(V(x, y, 0), V(0, 1, 0), V(0, 0, 1), r, r * w_, 16) for x, y, r, w_ in ((-.27, .0, .008, 2), (-.22, -.002, .024, 1.5), (-.15, -.006, .046, 1.15), (-.06, -.01, .064, 1.05), (.03, -.008, .068, 1), (.1, .002, .058, .95), (.15, .014, .043, .92), (.19, .022, .039, .92), (.225, .021, .032, .9), (.248, .016, .016, .9))], 'fur', col=W, smooth=80)
a.tube([(.24, .018, 0), (.275, .014, 0), (.3, .004, 0)], [.0125, .009, .0015], 'ochre', 8, res=3); [a.ball(.0052, .212, .032, s * .0315, 'ink', 7, 5) for s in (1, -1)]; [a.tube([(-.1, -.05, s * .022), (-.17, -.052, s * .02), (-.24, -.035, s * .018)], [.008, .006, .004], 'cheek', 6, res=2) for s in (1, -1)]
[a.loft([[(x + dx, .003 + .004 * k - .0015 * abs(k), z * k_ + z * 0 + w_ * dz) for dx, dz in ((0, -1), (.002, 0), (0, 1), (-.002, 0))] for x, w_, k_ in ((-.22, .012, k * .012 / max(abs(k), 1) if k else 0), (-.32, .02, 1), (-.4, .016, 1.25))], 'fur', col=W, smooth=60) for k in range(-3, 4) for z in (k * .017,)]
a = A('gull_wing', FREE, ao=False)  # the starboard wing, hinged at the origin along x: a thick fore edge, quills trailing
GW = [(.045, .105, 0, .03), (.075, .1, .032, .14), (.085, .092, .05, .28), (.05, .08, .052, .42), (.005, .066, .046, .54)]
a.loft([[(c + w * u, y + h, z) for u, h in ((1, 0), (.86, .013), (.5, .017), (0, .011), (-.55, .004), (-.6, .0), (0, .002), (.6, -.003), (.9, -.005))] for c, w, y, z in GW], 'fur', col=(.5, .54, .59), smooth=70)
def lead(z): return tuple(float(np.interp(z, [g[3] for g in GW], [g[k] for g in GW])) for k in range(3))
for k in range(17):  # secondaries, then the long black primaries fanning to the tip
    t = k / 16; z = .04 + .5 * t; c, w, y = lead(z); prim = max(0, (t - .62) / .38); L = .1 + .025 * math.sin(t * pi) + .15 * prim; d = V(-1, -.03, .06 + 1.55 * prim ** 1.3).normalized(); b = V(c - w * .35, y + .004, z); q = V(.06 * prim, 0, 1).normalized(); W2 = .021 + .004 * prim
    a.loft([[b + d * L * u + q * W2 * v * h_ + V(0, e, 0) for v, e in ((-1, 0), (0, .002), (1, 0), (0, -.0015))] for u, h_ in ((0, .7), (.4, 1), (.8, .85), (1, .2))], 'fur', col=(.52, .56, .61) if prim < .05 else tuple(p + (r_ - p) * min(1, prim * 1.8) for p, r_ in zip((.52, .56, .61), BK)), smooth=60)
