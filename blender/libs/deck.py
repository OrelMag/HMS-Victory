"""Fittings of the weather decks: boats, anchors, wheel, binnacle, capstans, belfry, lanterns, rails."""
from lib.kit import *
from lib.ship import *
A = Asset
def boat(name, kind, paint, trim='cream', oars=6, clinker=False, stern=False, nest=False, gripes=True, masts=1):
    """Gunwale amidships at y = 0, bow to +x. clinker: overlapping strakes; carvel boats have theirs edge to edge. stern: cushioned
    benches and a backboard, for officers. nest: the middle thwarts are out, and a smaller boat stands inside."""
    b = BOATS[kind]; L, B, D = b['L'], b['B'], b['D']; H = L / 2
    a = A(name, FREE, aod=.6); half = lambda xn: boatHalf(b, xn); pt = lambda xn, th, k=1: V(*boatAt(b, xn, th, k)); rim = lambda xn: .25 * xn * xn * D
    NU, NS = 25, 9 if clinker else 10; xs = [math.sin((i / (NU - 1) - .5) * pi) * .4 + (i / (NU - 1) * 2 - 1) * .6 for i in range(NU)]; lap = 1.13 if clinker else .985
    for s in (1, -1):
        for j in range(NS):
            t0, t1 = .05 + (pi / 2 - .05) * j / NS, min(pi / 2, .05 + (pi / 2 - .05) * (j + lap) / NS)
            face = lambda i, q, k=1: tuple((lambda p: (p.x, p.y, p.z * s + s * (.02 if q == 0 and clinker else 0)))(pt(xs[i], t0 if q == 0 else t1, k)))
            a.slab(NU, 2, face, lambda i, q: face(i, q, .97), paint if j < NS - 1 else trim, flip=s < 0, smooth=30)
        lin = lambda i, j, k=.955: tuple((lambda p: (p.x, p.y, p.z * s))(pt(xs[i], .04 + (pi / 2 - .04) * j / 8, k)))
        a.slab(NU, 9, lin, lambda i, j: lin(i, j, .97), 'cream' if trim != 'cream' else 'oak', flip=s > 0)
    a.tube([(xn * H, rim(xn) + .01, s * half(xn)) for s, r in ((1, xs), (-1, xs[-2::-1])) for xn in r], .04, trim, 6, closed=True)
    a.loft([[tuple(pt(-1, t) + V(o, 0, 0)) for t in np.linspace(-pi / 2, pi / 2, 19)] for o in (-.02, .035)], paint, smooth=20)  # the transom
    # keel, deadwood and stem in one, under her planking
    kb = -D - BOAT_KEEL; low = [(xn * H, pt(xn, 0).y + .02) for xn in np.linspace(.95, -.99, 24)]
    a.extrude([(-H - .02, kb), (H * .6, kb), (H * .78, kb + .06), (H * .9, -D * .74), (H * .975, -D * .36), (H * 1.012, .27 * D), (H * 1.03, .4 * D), (H * .985, .4 * D), (H * .965, -.1 * D)] + low, .075, mat=paint, c=.008)
    rh = .36 * D - kb; a.extrude([(0, 0), (-.3, .03), (-.27, rh * .45), (-.14, rh * .7), (-.14, rh), (0, rh)], .04, -H - .045, kb + .01, 0, paint, c=.006)  # rudder, on two irons, and her tiller
    for y in (kb + .2, -.1 * D): a.box(.16, .035, .06, -H - .06, y, 0, 'iron', c=.004)
    a.beam((-H - .16, .33 * D, 0), (-H + .62, .36 * D, 0), .04, .045, 'oak', c=.01)
    yt = -D * .27; span = lambda xn, y: next(p.z for p in (pt(xn, t, .955) for t in np.linspace(pi / 2, 0, 60)) if p.y <= y)  # the thwarts, each let down on a rising and held by knees
    n = max(4, round(L / 1.15)); T_ = [-.62 + 1.38 * k / (n - 1) for k in range(n)]
    for k, xn in enumerate(T_):
        w = span(xn, yt)
        for s in (1, -1):  # tholes for the oars, a pair to each man
            for d in (.14, .3): x = xn * H + d; q = x / H; q < .9 and a.cyl(.013, .11, x, rim(q) + .085, s * half(q), 'dark', seg=6)
        if nest and abs(xn * H) < BOATS['jolly']['L'] / 2 + .3: continue
        a.box(.23, .042, 2 * w, xn * H, yt, 0, 'scrub', c=.006)
        for s in (1, -1): z = span(xn, yt + .16); a.extrude([(0, 0), (-.2, 0), (-.16, .035), (-.045, .06), (0, .2)] if s > 0 else [(0, 0), (.2, 0), (.16, .035), (.045, .06), (0, .2)], .035, xn * H, yt + .02, s * min(z, w + .02), 'oak', ry=-pi / 2, c=.004)
    for s in (1, -1): a.tube([(xn * H, yt - .04, s * (span(xn, yt - .04) - .012)) for xn in np.linspace(-.93, .86, 20)], .022, 'oak', 5)  # the risings
    for k in range(17): xn = -.9 + k * .108; a.tube([pt(xn, t, .945) for t in np.linspace(-1.52, 1.52, 13)], .016, 'oak', 5)
    ys = -D * .74; wb = B * .15
    for i in range(3): a.box(L * .5, .024, wb - .012, -L * .02, ys, (i - 1) * wb, 'scrub', c=.004)  # bottom boards
    yb = -D * .3; xb = -H * .66  # stern sheets: a bench on either side and one across
    for s in (1, -1): r = [(xn * H, span(xn, yb)) for xn in np.linspace(-.97, -.68, 6)]; a.loft([[(x, yb - .02, s * z), (x, yb + .02, s * z), (x, yb + .02, s * max(.08, z - .34)), (x, yb - .02, s * max(.08, z - .34))] for x, z in r], 'scrub', smooth=20)
    a.box(.32, .042, 2 * span(-.93, yb) - .04, -H * .93, yb + .002, 0, 'scrub', c=.006)
    if stern:
        for s in (1, -1): a.box(.95, .05, .26, -H * .8, yb + .045, s * (span(-.8, yb) - .2), 'bluec', c=.018)
        w = 2 * span(-.86, .0) - .02; a.extrude([(-w / 2, -.16), (w / 2, -.16), (w / 2, .08), (w * .3, .2), (0, .25), (-w * .3, .2), (-w / 2, .08)], .03, -H * .86, 0, 0, trim, ry=pi / 2, c=.006)  # the backboard
    for x, y in ((H * .86, rim(.86) - .14), (-H * .95, rim(.95) - .1)): a.torus(.045, .01, x, y, 0, 'iron', 12, 5, axis='x'); a.box(.05, .05, .09, x, y + .05, 0, 'oak', c=.006)
    a.tube([(H * .86, rim(.86) - .18, 0), (H * .78, yt + .02, .05), (H * .7, yt + .035, .12)], .013, 'rope', 6, res=3); a.use(coil, H * T_[-1] + .02, yt + .022, .02, R=.17, r=.013, turns=4, layers=2)  # her painter
    oar = lambda x0, l, y, z: (a.rod((x0 + .7, y, z), (x0 + l, y, z), .024, mat='pine', seg=7), a.rod((x0 + l - .02, y, z), (x0 + l + .16, y, z), .017, mat='pine', seg=7), a.box(.72, .016, .12, x0 + .36, y, z, 'pine', c=.005))
    if nest:  # her own oars along her sides on short bearers, and chocks for the boat within
        j = BOATS['jolly']; yj = ys + .012 + .05 + BOAT_KEEL + j['D']
        for s in (1, -1):
            for x in (-1.7, 1.5): w = span(x / H, yt); a.box(.14, .05, w - .98, x, yt - .02, s * (w + .98) / 2, 'oak', c=.006)
            for i in range(oars // 2): oar(-2.35, 4.5, yt + .03 + .05 * (i // 3), s * (1.05 + .1 * (i % 3)))
        for x in (-1.45, 1.35): chock(a, j, x, ys + .014, yj, 0, x, .52)
    else:
        Lo = min(4.6, L * .62); x0 = -Lo * .5 - .1; z0 = -.1 - B * .1
        for i in range(oars): oar(x0, Lo, yt + .046 + .05 * (i // 5), -(z0 - .1 * (i % 5)) if B > 1.9 or i % 5 < 3 else -z0)
        zm = -B * .22; a.rod((-L * .32, yt + .075, zm), (L * .33, yt + .075, zm), .05, .034, 'pine', 9); masts > 1 and a.rod((-L * .3, yt + .068, zm + .13), (L * .24, yt + .068, zm + .13), .043, .03, 'pine', 9)  # mast, with her sail rolled on its yard
        a.tube([(L * (i / 11 - .5) * .56, yt + .19 + .006 * (i % 2), zm + .02) for i in range(12)], [.045, .066] + [.078 + .006 * (i % 2) for i in range(8)] + [.066, .04], 'canvas', 9)
        for i in range(7): a.torus(.084, .008, L * (i / 6 - .5) * .48, yt + .19, zm + .02, 'rope', 12, 5, axis='x')
        a.use(cask, -L * .1, ys + .014, B * .04, L=.8, R=.17); a.use(bucket, L * .2, ys + .014, -.05, fill=None)
        a.tube([(-L * .27, ys + .05, -.12), (-L * .27 + .95, ys + .05, -.1)], .02, 'oak', 6); a.box(.12, .03, .03, -L * .27 + .98, ys + .05, -.1, 'iron', c=.004)  # boathook
    if gripes and 'x' in b:  # lashed down to the skid beams
        for xw in [q for q in SKIDS if abs(q - b['x']) < H - .9]:
            x = xw - b['x']; xn = x / H; w = half(xn); g = rim(xn) + .06; foot = kb + .03; j = BOATS['jolly']
            top = [(x, max(g, yj + .055), s * (boatHalf(j, x / (j['L'] / 2)) + .02)) for s in (-1, 1)] if nest else [(x, g - .012, 0)]
            a.tube([(x, foot, -w - .07), (x, g - .1, -w - .05), (x, g, -w)] + top + [(x, g, w), (x, g - .1, w + .05), (x, foot, w + .07)], .015, 'tar', 6)
            for s in (1, -1): a.torus(.045, .011, x, foot + .01, s * (w + .07), 'iron', 12, 5, axis='x'); a.cyl(.05, .035, x, foot + .24, s * (w + .06), 'elm', axis='x', seg=12); [a.tube([(x + o, foot + .02, s * (w + .07)), (x - o, foot + .22, s * (w + .06))], .008, 'rope', 5) for o in (-.025, .025)]
# The three big boats carvel, the cutters clinker, as such boats were commonly built.
boat('boat_launch', 'launch', 'white', 'slate', 12, nest=True); boat('boat_barge', 'barge', 'green', 'ochre', 10, stern=True); [boat(n_, 'pinnace', 'slate', 'cream', 8, stern=True, gripes=g_) for n_, g_ in (('boat_pinnace', True), ('boat_pinnace_out', False))]  # (the second with her lashings cast off: src/hoist.js)
boat('boat_cutter', 'cutter', 'slate', 'white', 6, clinker=True, masts=2); boat('boat_jolly', 'jolly', 'slate', 'white', 4, clinker=True, gripes=False)
# --- where the watch washes: a cask sawn in half, buckets on lanyards to draw with, a bench
a = A('wash_place'); tub(a, .43, .46, 'water', seg=20)
with a.at(-.92, 0, .03):  # the bench, on two splayed trestles
    a.box(.92, .04, .3, 0, .46, 0, 'scrub', c=.008); [a.beam((x, .45, z * .09), (x + .05 * (1 if x > 0 else -1), .0, z * .16), .045, .045, 'oak', c=.006) for x in (-.34, .34) for z in (1, -1)]; [a.box(.03, .05, .22, x * 1.05, .2, 0, 'oak', c=.005) for x in (-.36, .36)]
    a.lathe([(0, .012), (.09, .012), (.1, 0), (.12, .01), (.17, .085), (.162, .09), (.112, .024), (0, .02)], 20, .16, .48, .01, 'elm', smooth=40); a.lathe([(0, .019), (.115, .019), (.142, .055), (0, .056)], 20, .16, .48, .01, 'water', smooth=20)  # a turned bowl of water
    a.box(.1, .035, .06, -.08, .498, .07, 'tallow', c=.012, ry=.3); a.box(.13, .008, .035, -.09, .484, -.06, 'ivory', c=.003, ry=-.25); [a.box(.003, .007, .03, -.145 + .009 * i, .484, -.03 - .002 * i, 'ivory', c=0, ry=-.25) for i in range(13)]  # soap and a comb
    TW = ((.2, .166, 0, .012), (.34, .165, 0, .013), (.475, .162, .008, .01), (.492, .13, .012, 0), (.489, .0, .012, 0), (.489, -.13, .012, 0), (.47, -.162, .006, -.012), (.3, -.166, 0, -.012)); DX = (0, .06, .13, .2, .26)
    a.slab(5, 8, lambda i, j: (-.42 + DX[i], TW[j][0] + TW[j][2], TW[j][1] + TW[j][3]), lambda i, j: (-.42 + DX[i], TW[j][0], TW[j][1]), 'linen', smooth=60)  # a towel over its end
for x, z, r, f in ((.62, .2, .5, 'water'), (.6, -.2, 2.0, None)): a.use(bucket, x, 0, z, ry=r, R=.15, H=.3, fill=f)
a.tube([(.6, .43, -.2), (.72, .33, -.24), (.79, .014, -.2), (.84, .014, -.08), (.8, .014, .0)], .01, 'rope', 6, res=4); a.use(coil, .92, 0, -.02, R=.12, r=.01, turns=4, layers=1)
# anchor: crown at the origin, shank up y, arms in x, stock along z
a = A('anchor', FREE, aod=.8)
a.lathe([(.2, -.02), (.19, .5), (.14, 3), (.115, 5.2), (.13, 5.25), (.13, 5.5), (0, 5.52)], 8, mat='iron', smooth=20)
for s in (1, -1):
    a.tube([(0, .02, 0), (s * .55, .08, 0), (s * 1.1, .38, 0), (s * 1.55, .88, 0), (s * 1.85, 1.5, 0)], [.19, .16, .135, .11, .05], 'iron', 8, res=3)
    with a.at(s * 1.52, 1.0, 0, rz=-s * .62): a.extrude([(-.42, -.45), (.42, -.45), (.4, .1), (0, .62), (-.4, .1)], .07, -s * .1, 0, 0, 'iron', ry=pi / 2, c=.02); 
a.torus(.34, .055, 0, 5.78, 0, 'tar', 18, 7, axis='z'); [a.torus(.34, .068, 0, 5.78, 0, 'rope', 3, 6, axis='z', arc=.5, rz=t) for t in (.3, 2.4, 4.5)]
for s in (1, -1): a.extrude([(0, -.2), (2.5, -.13), (2.5, .1), (0, .2)] if s > 0 else [(0, -.2), (0, .2), (-2.5, .1), (-2.5, -.13)], .34, 0, 5.0, 0, 'oak', ry=-pi / 2, c=.02)
[a.box(.38 - abs(z) * .03, .42 - abs(z) * .06, .06, 0, 5.0, z, 'iron') for z in (-2.2, -1.5, -.8, -.3, .3, .8, 1.5, 2.2)]; [a.tube([(.12 * math.cos(t), 4.3 + t * .02, .12 * math.sin(t)) for t in np.linspace(0, 25, 50)], .012, 'rope', 3)]
# the double wheel, by the museum's deck plan and photographs of the one she carries: axle along x, rims 4 ft across, 27 in apart, on a barrel
# 20 in thick; broad plain rims, naves as wide as the barrel, and black posts, the foremost with a gilt wreath. (The after post is assumed like it.)
a = A('wheel', solid=True); HY = .93
a.cyl(.036, 1.3, 0, HY, 0, 'iron', axis='x', seg=16)  # the axle, from post to post
a.cyl(.232, .62, 0, HY, 0, 'mahogd', axis='x', seg=32, c=.006); [a.torus(.25, .02, -.2 + i * .04, HY, 0, 'rope', 30, 6, axis='x') for i in range(11)]
for x in (-.34, .34):
    a.lathe([(.5, -.034), (.512, -.04), (.59, -.04), (.6, -.03), (.6, .03), (.59, .04), (.512, .04), (.5, .034), (.5, -.034)], 48, x, HY, 0, 'mahogd', axis='x', smooth=30)
    a.cyl(.25, .085, x, HY, 0, 'mahogd', axis='x', seg=36, c=.01)
    for k in range(10):
        with a.at(x, HY, 0, rx=k * TAU / 10):
            a.box(.05, .045, .06, 0, .262, 0, 'mahogd', c=.006); a.box(.05, .03, .055, 0, .49, 0, 'mahogd', c=.005); a.box(.048, .03, .05, 0, .61, 0, 'mahogd', c=.005)
            a.lathe([(.017, .28), (.024, .3), (.016, .315), (.026, .35), (.02, .4), (.015, .44), (.024, .46), (.017, .48)], 12, mat='mahogd', smooth=60)
            a.lathe([(.017, .62), (.022, .635), (.013, .65), (.018, .69), (.026, .745), (.024, .785), (.012, .812), (0, .816)], 12, mat='mahog', smooth=60)
for s in (1, -1):
    x = s * .585; a.extrude([(-.24, 0), (.24, 0), (.24, .1), (.15, .16), (.13, HY - .2), (.13, 1.6), (-.13, 1.6), (-.13, HY - .2), (-.15, .16), (-.24, .1)], .12, x, 0, 0, 'slate', ry=pi / 2, c=.012)
    a.cyl(.19, .135, x, HY, 0, 'slate', axis='x', seg=28, c=.012); a.box(.15, .035, .3, x, 1.615, 0, 'gold', c=.008); a.box(.14, .02, .28, x, HY + .225, 0, 'gold', c=.004)
    a.torus(.13, .006, x + s * .068, HY, 0, 'gold', 28, 5, axis='x')  # the wreath: leaves along a stem
    for k in range(22):
        t = k * TAU / 22 + .14; q = .13 + (.017 if k % 2 else -.017); a.blob(.02, x + s * .07, HY + q * math.cos(t), q * math.sin(t), 'gold', (.35, 1.25, .6), .1, sub=1)
a.box(1.05, .06, .3, 0, .03, 0, 'scrub', c=.01); [a.box(.98, .035, .16, 0, .0175, q * .4, 'scrub', c=.008) for q in (1, -1)]
[a.rod((.05 * q, HY, q * .272), (.05 * q, 0, q * .272), .02, mat='rope', seg=8) for q in (1, -1)]; [a.lathe([(.024, .036), (.05, .036), (.045, .05), (.024, .052)], 12, .05 * q, 0, q * .272, 'lead') for q in (1, -1)]
# binnacle: a cupboard painted black, with two compasses and a light between, and a straight copper funnel
a = A('binnacle', solid=True); a.box(.55, .95, 1.25, 0, .5, 0, 'slate', c=.012); a.box(.6, .05, 1.32, 0, .03, 0, 'slate'); a.box(.6, .05, 1.32, 0, .99, 0, 'slate', c=.012); a.lathe([(.085, .02), (.09, .035), (.06, .05), (.055, .06), (.055, .3), (.05, .3), (0, .3)], 20, 0, 1.0, 0, 'copper', smooth=40); a.lathe([(0, .33), (.075, .325), (.08, .335), (0, .385)], 20, 0, 1.0, 0, 'copper', smooth=30); [a.rod((.045 * math.cos(t), 1.29, .045 * math.sin(t)), (.045 * math.cos(t), 1.33, .045 * math.sin(t)), .005, mat='copper', seg=5) for t in (0, 2.1, 4.2)]
for z in (-.4, .4): a.box(.012, .34, .34, -.278, .74, z, 'slate', c=.004); a.box(.008, .27, .27, -.284, .74, z, 'winglass', c=0); a.cyl(.11, .01, -.29, .74, z, 'china', axis='x', seg=16); a.box(.005, .19, .015, -.297, .74, z, 'red', c=0, rx=.6); a.torus(.115, .009, -.29, .74, z, 'brass', 16, 4, axis='x'); a.box(.012, .3, .34, -.278, .3, z, 'slate', c=.005)
a.box(.012, .3, .22, -.278, .74, 0, 'horn', c=0); [a.box(.012, .3, .012, -.284, .74, z, 'slate', c=0) for z in (-.055, 0, .055)]; [a.box(.012, .72, .5, .279, .51, z, 'slate', c=.005) for z in (-.29, .29)]; [a.box(.008, .6, .38, .286, .51, z, 'slate', c=.003) for z in (-.29, .29)]; [a.box(.36, .72, .012, 0, .51, s * .629, 'slate', c=.005) for s in (1, -1)]; [a.torus(.045, .008, 0, .8, s * .643, 'brass', 12, 5, axis='z') for s in (1, -1)]; a.box(.5, .02, 1.2, 0, 1.022, 0, 'slate', c=.008); [a.box(.012, .02, 1.25, x, .935, 0, 'brass', c=.002) for x in (-.279, .279)]; [a.ball(.014, -.29, y, z, 'brass', 6, 4) for y in (.3,) for z in (-.25, .25)]
def capstan(name, r):
    """Drumhead, whelps, chocks and pawls, with four bars shipped on the large one."""
    a = A(name, solid=True); a.lathe([(r * .55, 0), (r * .5, .12), (r * .42, .5), (r * .5, .95)], 12, mat='oak'); a.cyl(r * 1.25, .06, 0, .03, 0, 'oak', seg=20, c=.01)
    for k in range(8):
        t = k * TAU / 8
        with a.at(ry=t): a.extrude([(r * .4, .14), (r * .92, .14), (r * .78, .5), (r * .82, .96), (r * .4, .96)], .1, mat='oak', c=.012); a.box(.22, .06, .07, r * 1.02, .09, .1, 'iron', ry=.4)
        with a.at(ry=t + pi / 8): a.box(.1, .08, r * .5, r * .66, .3, 0, 'elm'); a.box(.1, .08, r * .5, r * .64, .72, 0, 'elm')
    a.lathe([(0, .96), (r * 1.12, .96), (r * 1.2, 1.0), (r * 1.2, 1.22), (r * 1.12, 1.27), (0, 1.29)], 24, mat='oak', smooth=30); a.torus(r * 1.205, .02, 0, 1.02, 0, 'iron', 24, 4); a.torus(r * 1.205, .02, 0, 1.2, 0, 'iron', 24, 4); a.cyl(r * .3, .03, 0, 1.3, 0, 'brass', seg=16, c=.008)
    for k in range(12): t = k * TAU / 12; a.box(.02, .1, .1, r * 1.2 * math.cos(t), 1.11, r * 1.2 * math.sin(t), 'ink', ry=-t, c=0)
    [a.torus(r * .9, .05, 0, .42 + i * .1, 0, 'tar', 22, 6) for i in range(3)]
capstan('capstan_main', .72); capstan('capstan_main_l', .62); capstan('capstan_jeer', .55); capstan('capstan_jeer_l', .48)
a = A('capstan_bars', solid=True, clear=True); [a.box(2.6, .09, .1, 0, .05 + (i // 4) * .1, -.18 + (i % 4) * .12, 'elm') for i in range(8)]
def skylight(NM, L, W, H, R):
    a = A(NM, solid=True); [a.box(L, H, .05, 0, H / 2, s * (W / 2 - .025), 'cream', c=.01) for s in (1, -1)]; [a.box(.05, H, W - .1, s * (L / 2 - .025), H / 2, 0, 'cream', c=.01) for s in (1, -1)]; [a.box(.27 * L, .32, .012, x, .3, s * (W / 2 + .004), 'white', c=.005) for x in (-.31 * L, 0, .31 * L) for s in (1, -1)]; [a.box(.012, .32, .7, s * (L / 2 + .004), .3, z, 'white', c=.005) for z in (-.45, .45) for s in (1, -1)]; [a.box(L + .08, .06, .12, 0, H, s * (W / 2 - .02), 'mahog', c=.012) for s in (1, -1)]; [a.box(.12, .06, W - .16, s * (L / 2 - .02), H, 0, 'mahog', c=.012) for s in (1, -1)]
    sl, ln = math.atan2(R, W / 2), math.hypot(R, W / 2)
    for s in (1, -1): [a.box(.045, .05, ln, -L / 2 + .05 + k * (L - .1) / 7, H + R / 2 + .035, s * W / 4, 'mahog', rx=s * sl) for k in range(8)]; [a.box(L - .1, .035, .035, 0, H + R * (1 - q) + .035, s * W / 2 * q, 'mahog') for q in (.33, .66)]; [a.rod((-L / 2 + .06, H + R * (1 - q) + .11, s * W / 2 * q), (L / 2 - .06, H + R * (1 - q) + .11, s * W / 2 * q), .009, mat='brass', seg=5) for q in (.2, .5, .8)]
    for x in (-L / 2 + .03, L / 2 - .03): a.extrude([(-W / 2, 0), (W / 2, 0), (0, R)], .06, x, H + .02, 0, 'mahog', ry=pi / 2)
    a.box(L, .07, .09, 0, H + R + .04, 0, 'mahog')
    a = A(NM + '_glass', FREE, ao=False)  # its two slopes, looked at from above
    for s in (1, -1): q = [(x, y, z) for y, z in ((H + .02, s * W / 2), (H + R + .02, 0)) for x in (-L / 2 + .05, L / 2 - .05)]; a.part(q, [[0, 1, 3, 2] if s > 0 else [1, 0, 2, 3]], 'winglass', uv=[(0, 0), (L, 0), (0, ln), (L, ln)], tone=1)
SL, PL = C['SKYLIGHT'], C['POOP_LIGHT']; skylight('skylight', SL['w'] + .4, SL['d'] + .4, .55, .45); skylight('poop_skylight', PL['w'] + .3, PL['d'] + .3, .5, .32)
a = A('shot_hole', FREE, ao=False)  # a round shot has gone in: a dark hole, its edge crushed and splintered (looking out along z)
a.part([(.088 * (1 + .16 * math.sin(k * 2.3)) * math.cos(k * TAU / 18), .088 * (1 + .16 * math.sin(k * 2.3)) * math.sin(k * TAU / 18), .006) for k in range(18)], [list(range(18))], 'ink')
for k in range(22):
    t = k * TAU / 22 + a.r.uniform(-.1, .1); r0, r1 = a.r.uniform(.07, .09), a.r.uniform(.11, .2) * (1.35 if abs(math.cos(t)) > .7 else .85); w = a.r.uniform(.008, .02); u, v = V(math.cos(t), math.sin(t), 0), V(-math.sin(t), math.cos(t), 0); up = V(0, 0, a.r.uniform(.01, .05))
    p = [u * r0 - v * w, u * r0 + v * w, u * r1 + up, u * r0 + V(0, 0, .016)]; a.part([tuple(q) for q in p], [[0, 2, 3], [2, 1, 3], [0, 1, 2], [1, 0, 3]], a.r.choice(('pine', 'pine', 'elm')), smooth=10)
a = A('mast_stump', FREE)  # what is left of a topmast above the cap (its foot at the origin)
mr = .2046; a.cyl(mr, .55, 0, .27, 0, 'ochre', seg=20)
for k in range(26):
    t, q = a.r.uniform(0, TAU), mr * math.sqrt(a.r.uniform(.05, .95)); w = a.r.uniform(.02, .05); h = a.r.uniform(.25, 1.5) * (1 - .4 * q / mr); x, z = q * math.cos(t), q * math.sin(t); a.loft([[(x + w * math.cos(e) * f + g * (1 - f) * .1, y, z + w * math.sin(e) * f) for e in (0, 1.6, 3.1, 4.7)] for f, y, g in ((1, .5, 0), (.8, .5 + h * .6, .3), (.12, .5 + h, math.cos(t)))], a.r.choice(('pine', 'pine', 'oak')), smooth=20)
a = A('belfry', solid=True)  # canopied, with Victory's bell
for x in (.42, -.42):
    for z in (.42, -.42): a.lathe([(.08, 0), (.08, .12), (.05, .2), (.055, .9), (.045, 1.35), (.075, 1.45), (.075, 1.6)], 10, x, 0, z, 'ochre')
a.box(1.1, .1, 1.1, 0, 1.65, 0, 'ochre', c=.02); a.box(1.2, .05, 1.2, 0, 1.73, 0, 'gold', c=.015); a.lathe([(.8, 1.75), (.7, 1.82), (.55, 1.94), (.36, 2.05), (.2, 2.13), (.11, 2.22), (.07, 2.3)], 4, mat='slate', smooth=40, ry=pi / 4, poly=True); [a.tube([(.565 * sx, 1.77, .565 * sz), (.49 * sx, 1.835, .49 * sz), (.385 * sx, 1.955, .385 * sz), (.25 * sx, 2.065, .25 * sz), (.14 * sx, 2.145, .14 * sz), (.05 * sx, 2.31, .05 * sz)], .018, 'gold', 6, res=2) for sx in (1, -1) for sz in (1, -1)]; a.ball(.07, 0, 2.36, 0, 'gold', 9, 6); [a.torus(.42, .03, *((0, 1.5, s * .42) if ax == 'z' else (s * .42, 1.5, 0)), 'gold', 12, 5, axis=ax, arc=pi if ax == 'z' else TAU / 2, s=(1, .25, 1)) for s in (1, -1) for ax in ('z',)]
a.lathe([(.27, .98), (.24, 1.03), (.17, 1.14), (.145, 1.28), (.1, 1.36), (0, 1.38)], 18, mat='brass', smooth=60); a.lathe([(.255, .985), (.16, 1.14), (0, 1.3)][::-1], 18, mat='brass', smooth=60); a.ball(.04, 0, .99, 0, 'iron', 8, 5); a.rod((0, 1.0, 0), (0, 1.35, 0), .012, mat='iron'); a.box(.08, .12, .9, 0, 1.46, 0, 'oak'); a.tube([(0, .96, 0), (.03, .8, .02), (.0, .62, 0)], .013, 'linen', 5); a.torus(.15, .005, 0, 1.2, 0, 'gold', 18, 3)
a = A('chimney', solid=True); a.box(.62, 1.5, .62, 0, .75, 0, 'copper', c=.02); [a.box(.66, .05, .66, 0, y, 0, 'copper', c=.01) for y in (.05, .75, 1.45)]; a.tube([(0, 1.5, 0), (0, 1.75, 0), (-.12, 1.95, 0), (-.42, 2.0, 0)], [.24, .24, .25, .27], 'copper', 20, res=6, up=(0, 0, 1)); a.cyl(.235, .012, -.424, 2.0, 0, 'ink', axis='x', seg=20)
a = A('poop_lantern', FREE)  # origin at the foot of the glass
S6 = 6
a.lathe([(.08, -.38), (.16, -.3), (.1, -.2), (.3, -.06), (.36, 0)], S6, mat='gold', smooth=20, poly=True); a.lathe([(.30, 0), (.42, 1.05)], S6, mat='horn', smooth=5, poly=True)
for k in range(6): t = k * TAU / 6; a.rod((.31 * math.cos(t), 0, .31 * math.sin(t)), (.43 * math.cos(t), 1.05, .43 * math.sin(t)), .024, mat='gold', seg=5); a.torus(.06, .016, .47 * math.cos(t), 1.12, .47 * math.sin(t), 'gold', 8, 4, axis='z', ry=-t); a.ball(.03, .33 * math.cos(t), 0, .33 * math.sin(t), 'gold', 6, 4)
[a.torus(.31 + .115 * y, .015, 0, y, 0, 'gold', 6, 4) for y in (.35, .7)]; a.lathe([(.47, 1.05), (.45, 1.13), (.3, 1.32), (.16, 1.42), (.13, 1.55), (.2, 1.6), (.06, 1.74), (.05, 1.85), (0, 1.9)], 12, mat='gold', smooth=50); a.ball(.06, 0, 1.9, 0, 'gold', 8, 6); a.tube([(0, -.35, 0), (.25, -.6, 0), (.7, -.75, 0)], .05, 'iron', 6, res=3)
# rails, pins and ropes at the bulwarks
a = A('pin', FREE); a.lathe([(.0, -.2), (.014, -.19), (.018, 0), (.024, .02), (.028, .09), (.018, .17), (.026, .2), (0, .22)], 7, mat='elm')
a = A('hang_coil', FREE); hangcoil(a, .17, .015, 5, L=1.55)
a = A('hang_coil_tar', FREE); hangcoil(a, .15, .017, 4, 'tar', 1.7)
a = A('pin_rail', FREE); a.box(1, .07, .15, 0, 0, 0, 'mahog', c=.012); a.box(1, .02, .17, 0, .04, 0, 'oak', c=.006)
a = A('ring_bolt', FREE); a.torus(.065, .011, .0, .012, 0, 'ironw', 12, 4); a.cyl(.028, .02, -.065, .01, 0, 'iron', seg=6)
a = A('fife_rail', solid=True)  # round a mast: centre at the origin
r, h = .98, .85
for x, z in ((-r, -r), (-r, r), (r, -r), (r, r), (-r, 0), (r, 0), (0, -r), (0, r)): a.lathe([(.08, 0), (.08, .1), (.045, .16), (.06, .4), (.045, .66), (.08, .74), (.08, .84)], 9, x, 0, z, 'oak')
for s in (1, -1): a.box(2 * r + .22, .09, .2, 0, h, s * r, 'oak', c=.015); a.box(.2, .09, 2 * r + .22, s * r, h, 0, 'oak', c=.015)
for s in (1, -1):
    for k in range(7):
        q = -.75 + k * .25
        if abs(q) < .05: continue
        for x, z, ry in ((q, s * r, 0), (s * r, q, pi / 2)):
            with a.at(x, h + .04, z): a.lathe([(.014, -.2), (.02, 0), (.026, .06), (.018, .13), (.024, .16), (0, .18)], 6, mat='elm')
            if k % 2: a.use(hangcoil, x + (s * .1 if ry else 0), h + .03, z + (0 if ry else s * .1), ry=ry + pi / 2, R=.13, r=.013, n=4, L=1.5)
def grating(name, w, d, coam=True):
    a = A(name, aod=.4)
    if coam:
        for s in (1, -1): a.box(w + .3, .2, .15, 0, .1, s * (d / 2 + .075), 'oak', c=.015); a.box(.15, .2, d, s * (w / 2 + .075), .1, 0, 'oak', c=.015)
    a.box(w, .02, d, 0, .06, 0, 'ink', c=0); n = round(w / .11); m = round(d / .11)
    for i in range(n): a.box(.05, .05, d, -w / 2 + (i + .5) * w / n, .17, 0, 'oak', c=.006)
    for j in range(m): a.box(w, .04, .05, 0, .17, -d / 2 + (j + .5) * d / m, 'oak', c=.006)
grating('grating_a', 1.6, 2.2); grating('grating_b', 1.8, 2.4)
for h_ in HATCHES:
    if not h_['ladder'] and h_['name'] not in ('skylight', 'magazine hatch'): grating(f"hatch_grate_{h_['deck']}_{h_['name'].replace(' ', '_')}", h_['w'] - .02, h_['d'] - .02, coam=False)
# a davit: a straight tapered timber, heel at the origin, 3 m long up y, with iron bands and a sheave let into its head
a = A('davit', FREE); a.beam((0, -.02, 0), (0, 3.0, 0), .2, .22, 'slate', up=(0, 0, 1), c=.035)
for y in (.3, 1.55, 2.62): a.box(.222, .055, .242, 0, y, 0, 'iron', c=.012)
a.box(.05, .3, .245, 0, 2.86, 0, 'dark', c=.004); a.cyl(.085, .044, 0, 2.86, .06, 'elm', axis='x', seg=16); a.cyl(.018, .25, 0, 2.86, .06, 'ironw', axis='x', seg=8)
for s in (1, -1): a.torus(.045, .012, s * .118, 2.62, 0, 'iron', 14, 7, axis='z')
a = A('davit_shoe', FREE); a.box(.42, .16, .3, 0, -.1, 0, 'slate', c=.03); a.box(.42, .3, .1, 0, .02, -.08, 'slate', c=.02)
for s in (1, -1): a.box(.05, .26, .3, s * .15, .06, .02, 'iron', c=.012)
[a.torus(.035, .009, s * .1, 1.02, .02, 'ironw', 10, 5, axis='x') for s in (1, -1)]
a = A('staff', FREE); a.lathe([(.09, 0), (.08, 3), (.05, 6.7), (.0, 6.72)], 9, mat='pine'); a.ball(.1, 0, 6.8, 0, 'gold', 9, 6, s=(1, .8, 1))
a = A('swivel', solid=False); a.lathe([(.07, 0), (.07, .06), (.06, .1), (.06, .36), (.072, .4), (.072, .46)], 8, mat='oak', poly=True, smooth=10); a.cyl(.074, .03, 0, .44, 0, 'iron', seg=12); a.cyl(.02, .1, 0, .49, 0, 'ironw', seg=8)
a.tube([(0, .62, .07), (0, .56, .072), (0, .52, .04), (0, .51, 0), (0, .52, -.04), (0, .56, -.072), (0, .62, -.07)], .013, 'iron', 8, res=3); a.cyl(.016, .17, 0, .62, 0, 'ironw', axis='z', seg=9)
a.lathe([(0, -.33), (.017, -.325), (.02, -.305), (.012, -.29), (.03, -.28), (.05, -.265), (.053, -.25), (.05, -.235), (.055, -.2), (.055, -.06), (.059, -.055), (.059, -.035), (.052, -.03), (.045, .1), (.049, .105), (.049, .12), (.043, .125), (.038, .3), (.052, .36), (.053, .375), (.045, .385), (.024, .385), (.022, .2), (0, .2)], 14, 0, .62, 0, 'iron', 'x', smooth=40); a.tube([(-.32, .62, 0), (-.42, .61, 0), (-.55, .56, 0)], [.011, .01, .012], 'iron', 7, res=3)
a = A('arms_chest', solid=True); a.box(1.4, .55, .55, 0, .3, 0, 'slate', c=.012); a.box(1.44, .06, .6, 0, .6, 0, 'slate', c=.015); [a.box(.05, .6, .58, x, .32, 0, 'iron', c=.003) for x in (-.5, .5)]; a.box(.4, .12, .006, 0, .35, .28, 'cream', c=0); a.box(.09, .11, .014, 0, .53, .288, 'iron', c=.003); [a.tube([(s * .7, .42, -.1), (s * .735, .33, -.06), (s * .735, .33, .06), (s * .7, .42, .1)], .014, 'rope', 6, res=3) for s in (1, -1)]; [a.box(.03, .06, .28, s * .705, .44, 0, 'dark') for s in (1, -1)]
a = A('hen_ladder'); [a.box(1.0, .03, .03, 0, .02, z, 'pine') for z in (-.12, .12)]; [a.box(.03, .02, .3, -.45 + i * .15, .04, 0, 'pine') for i in range(7)]
a = A('rig_block', FREE); 
with a.at(0, -.16, 0): block(a, .32, 1)
a = A('rig_deadeye', FREE); 
with a.at(0, -.17, 0): deadeye(a, .17)
