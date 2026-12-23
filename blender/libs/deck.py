"""Fittings of the weather decks: boats, anchors, wheel, binnacle, capstans, belfry, lanterns, rails."""
from lib.kit import *
from lib.ship import *
A = Asset
def boat(name, L, B, D, paint, trim='cream', oars=6, gear=True):
    """Clinker boat: gunwale amidships at y = 0, bow to +x."""
    a = A(name, FREE, aod=.6)
    half = lambda xn: (B / 2) * max(0, 1 - abs(xn) ** (1.7 if xn > 0 else 3.4)) ** .55
    def pt(xn, th, k): d = D * (.75 + .25 * (1 - xn * xn)); return V(xn * L / 2 * (1 - (1 - k) * .03), -d * math.cos(th) * (1 - .1 * abs(xn)) * k + .25 * xn * xn * D, half(xn) * math.sin(th) * k)
    NU, NS = 21, 7; xs = [math.sin((i / (NU - 1) - .5) * pi) * .4 + (i / (NU - 1) * 2 - 1) * .6 for i in range(NU)]
    for s in (1, -1):
        for j in range(NS):  # overlapping strakes
            t0, t1 = .06 + (pi / 2 - .06) * j / NS, .06 + (pi / 2 - .06) * (j + 1.12) / NS; t1 = min(t1, pi / 2)
            face = lambda i, q, k=1: tuple((lambda p: (p.x, p.y, p.z * s + s * (.022 if q == 0 else .0)))(pt(xs[i], t0 if q == 0 else t1, k)))
            a.slab(NU, 2, face, lambda i, q: face(i, q, .97), paint if j < NS - 1 else trim, flip=s < 0, smooth=30)
        lin = lambda i, j, k=.95: tuple((lambda p: (p.x, p.y, p.z * s))(pt(xs[i], .04 + (pi / 2 - .04) * j / 6, k)))
        a.slab(NU, 7, lin, lambda i, j: lin(i, j, .968), 'cream' if trim != 'cream' else 'oak', flip=s > 0)
    a.tube([(xn * L / 2, .25 * xn * xn * D + .01, s * half(xn)) for s, r in ((1, xs), (-1, xs[::-1])) for xn in r[(0 if s > 0 else 1):(NU if s > 0 else NU - 1)]], .045, trim, 5, closed=True)
    a.extrude([(-L * .47, -D * .82), (L * .4, -D * .84), (L * .505, .27 * D), (L * .47, .27 * D), (L * .38, -D * .74), (-L * .47, -D * .72)], .07, mat=paint, c=.01); a.box(.05, D * .95, B * .42, -L / 2 + .06, -D * .22, 0, trim, c=.01)
    a.extrude([(0, 0), (-.28, .05), (-.2, D * 1.15), (0, D * 1.2)], .04, -L / 2 - .01, -D * .8, 0, paint, c=.006)
    n = max(4, round(L / 1.5))
    for k in range(1, n): xn = -.8 + 1.55 * k / n; a.box(.24, .045, half(xn) * 1.88, xn * L / 2, -D * .26, 0, 'scrub'); [a.box(.05, .02, .02, xn * L / 2 + .25, .05 + .25 * xn * xn * D, s * half(xn), 'dark') for s in (1, -1)]
    for k in range(13): xn = -.84 + k * .135; a.tube([pt(xn, t, .94) for t in np.linspace(-1.5, 1.5, 9)], .018, 'oak', 4)
    a.box(L * .7, .025, B * .32, -L * .02, -D * .7, 0, 'scrub')
    if gear:
        for i in range(oars): z = (i - (oars - 1) / 2) * .09 + (B * .16); a.rod((-L * .36, -D * .18 + .03 * (i % 2), z), (L * .3, -D * .18 + .03 * (i % 2), z), .024, mat='pine', seg=6); a.box(.7, .02, .12, -L * .36 - .3, -D * .18 + .03 * (i % 2), z, 'pine', c=.005)
        a.rod((-L * .4, -D * .16, -B * .2), (L * .38, -D * .1, -B * .2), .055, .035, 'pine', 8); a.tube([(L * (i / 9 - .5) * .62, -D * .06 + .03 * math.sin(i * 3), -B * .2) for i in range(10)], [.05] + [.09] * 8 + [.05], 'canvas', 8)
        a.use(cask, -L * .12, -D * .68, B * .02, L=.6, R=.2); a.use(coil, L * .27, -D * .22, 0, R=.22, layers=2); a.use(bucket, -L * .3, -D * .68, -.1)
boat('boat_launch', 10.2, 3.0, 1.15, 'white', 'slate', 8); boat('boat_barge', 9.4, 2.4, .95, 'greenc' if False else 'green', 'ochre', 10); boat('boat_pinnace', 8.6, 2.3, .9, 'slate', 'cream', 8); boat('boat_cutter', 7.4, 2.0, .8, 'slate', 'white', 6)
# anchor: crown at the origin, shank up y, arms in x, stock along z
a = A('anchor', FREE, aod=.8)
a.lathe([(.2, -.02), (.19, .5), (.14, 3), (.115, 5.2), (.13, 5.25), (.13, 5.5), (0, 5.52)], 8, mat='iron', smooth=20)
for s in (1, -1):
    a.tube([(0, .02, 0), (s * .55, .08, 0), (s * 1.1, .38, 0), (s * 1.55, .88, 0), (s * 1.85, 1.5, 0)], [.19, .16, .135, .11, .05], 'iron', 8, res=3)
    with a.at(s * 1.52, 1.0, 0, rz=-s * .62): a.extrude([(-.42, -.45), (.42, -.45), (.4, .1), (0, .62), (-.4, .1)], .07, -s * .1, 0, 0, 'iron', ry=pi / 2, c=.02); 
a.torus(.34, .055, 0, 5.78, 0, 'tar', 18, 7, axis='z'); [a.torus(.34, .068, 0, 5.78, 0, 'rope', 3, 6, axis='z', arc=.5, rz=t) for t in (.3, 2.4, 4.5)]
for s in (1, -1): a.extrude([(0, -.2), (2.5, -.13), (2.5, .1), (0, .2)] if s > 0 else [(0, -.2), (0, .2), (-2.5, .1), (-2.5, -.13)], .34, 0, 5.0, 0, 'oak', ry=-pi / 2, c=.02)
[a.box(.38 - abs(z) * .03, .42 - abs(z) * .06, .06, 0, 5.0, z, 'iron') for z in (-2.2, -1.5, -.8, -.3, .3, .8, 1.5, 2.2)]; [a.tube([(.12 * math.cos(t), 4.3 + t * .02, .12 * math.sin(t)) for t in np.linspace(0, 25, 50)], .012, 'rope', 3)]
# the double wheel: axle along x, two wheels at x = +-0.55, hub 1.15 up (then .83 of that, to turn under the poop)
a = A('wheel', **dict(solid=True)); a.stack.append(a.stack[-1] @ T(s=(1, .83, .83)))
for x in (-.55, .55):
    a.torus(.66, .035, x, 1.15, 0, 'mahog', 28, 6, axis='x', flat=1.5); a.torus(.66, .012, x + .04, 1.15, 0, 'brass', 28, 4, axis='x'); a.torus(.66, .012, x - .04, 1.15, 0, 'brass', 28, 4, axis='x'); a.torus(.42, .022, x, 1.15, 0, 'mahog', 24, 5, axis='x'); a.cyl(.14, .16, x, 1.15, 0, 'mahog', axis='x', seg=16, c=.02); a.cyl(.09, .19, x, 1.15, 0, 'brass', axis='x', seg=14, c=.015)
    for k in range(10):
        t = k * TAU / 10
        with a.at(x, 1.15, 0, rx=t): a.lathe([(.022, .12), (.03, .2), (.018, .3), (.03, .38), (.018, .46), (.024, .6), (.026, .7), (.017, .74), (.026, .82), (.024, .92), (.012, .96), (0, .965)], 7, mat='mahog', smooth=60)
a.cyl(.21, .86, 0, 1.15, 0, 'elm', axis='x', seg=16); [a.torus(.225, .022, -.26 + i * .048, 1.15, 0, 'rope', 14, 4, axis='x') for i in range(11)]; [a.rod((s * .1, 1.1, s * .22), (s * .1, 0, s * .24), .02, mat='rope') for s in (1, -1)]
for x in (-.85, .85): a.extrude([(-.3, 0), (.3, 0), (.24, .1), (.12, .5), (.13, 1.2), (.1, 1.33), (-.1, 1.33), (-.13, 1.2), (-.12, .5), (-.24, .1)], .11, x, 0, 0, 'mahog', ry=pi / 2, c=.02); a.box(.13, .04, .16, x, 1.34, 0, 'brass', c=.01); a.cyl(.06, .14, x, 1.15, 0, 'brass', axis='x', seg=12)
a.box(1.9, .05, 1.3, 0, .025, 0, 'scrub', c=.01); [a.box(1.9, .025, .035, 0, .055, -.6 + i * .15, 'oak', c=.004) for i in range(9)]
a.stack.pop()
# binnacle: a cupboard with two compasses and a light between
a = A('binnacle', solid=True); a.box(.55, .95, 1.25, 0, .5, 0, 'mahog', c=.012); a.box(.6, .05, 1.32, 0, .03, 0, 'mahogd'); a.box(.6, .05, 1.32, 0, .99, 0, 'mahogd', c=.012); a.lathe([(.12, .02), (.13, .03), (.128, .08), (.075, .17), (.06, .22), (.062, .27), (.085, .285), (.08, .3), (.04, .335), (0, .345)], 14, 0, 1.0, 0, 'copper', smooth=60); [a.cyl(.009, .03, .062 * math.cos(t), 1.245, .062 * math.sin(t), 'ink', seg=5) for t in np.arange(0, 6.2, .785)]
for z in (-.4, .4): a.box(.012, .34, .34, -.278, .74, z, 'mahogd', c=.004); a.box(.008, .27, .27, -.284, .74, z, 'winglass', c=0); a.cyl(.11, .01, -.29, .74, z, 'china', axis='x', seg=16); a.box(.005, .19, .015, -.297, .74, z, 'red', c=0, rx=.6); a.torus(.115, .009, -.29, .74, z, 'brass', 16, 4, axis='x'); a.box(.012, .3, .34, -.278, .3, z, 'mahogd', c=.005)
a.box(.012, .3, .22, -.278, .74, 0, 'horn', c=0); [a.box(.012, .3, .012, -.284, .74, z, 'mahogd', c=0) for z in (-.055, 0, .055)]; [a.box(.012, .72, .5, .279, .51, z, 'mahogd', c=.005) for z in (-.29, .29)]; [a.box(.008, .6, .38, .286, .51, z, 'mahog', c=.003) for z in (-.29, .29)]; [a.box(.36, .72, .012, 0, .51, s * .629, 'mahogd', c=.005) for s in (1, -1)]; [a.torus(.045, .008, 0, .8, s * .643, 'brass', 12, 5, axis='z') for s in (1, -1)]; a.box(.5, .02, 1.2, 0, 1.022, 0, 'mahog', c=.008); [a.box(.012, .02, 1.25, x, .935, 0, 'brass', c=.002) for x in (-.279, .279)]; [a.ball(.014, -.29, y, z, 'brass', 6, 4) for y in (.3,) for z in (-.25, .25)]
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
a = A('skylight', solid=True); L, W, H, R = 2.6, 2.0, .55, .45; [a.box(L, H, .05, 0, H / 2, s * (W / 2 - .025), 'cream', c=.01) for s in (1, -1)]; [a.box(.05, H, W - .1, s * (L / 2 - .025), H / 2, 0, 'cream', c=.01) for s in (1, -1)]; [a.box(.7, .32, .012, x, .3, s * (W / 2 + .004), 'white', c=.005) for x in (-.8, 0, .8) for s in (1, -1)]; [a.box(.012, .32, .7, s * (L / 2 + .004), .3, z, 'white', c=.005) for z in (-.45, .45) for s in (1, -1)]; [a.box(L + .08, .06, .12, 0, H, s * (W / 2 - .02), 'mahog', c=.012) for s in (1, -1)]; [a.box(.12, .06, W - .16, s * (L / 2 - .02), H, 0, 'mahog', c=.012) for s in (1, -1)]
sl, ln = math.atan2(R, W / 2), math.hypot(R, W / 2)
for s in (1, -1): [a.box(.045, .05, ln, -L / 2 + .05 + k * (L - .1) / 7, H + R / 2 + .035, s * W / 4, 'mahog', rx=s * sl) for k in range(8)]; [a.box(L - .1, .035, .035, 0, H + R * (1 - q) + .035, s * W / 2 * q, 'mahog') for q in (.33, .66)]; [a.rod((-L / 2 + .06, H + R * (1 - q) + .11, s * W / 2 * q), (L / 2 - .06, H + R * (1 - q) + .11, s * W / 2 * q), .009, mat='brass', seg=5) for q in (.2, .5, .8)]
for x in (-L / 2 + .03, L / 2 - .03): a.extrude([(-W / 2, 0), (W / 2, 0), (0, R)], .06, x, H + .02, 0, 'mahog', ry=pi / 2)
a.box(L, .07, .09, 0, H + R + .04, 0, 'mahog')
a = A('shot_hole', FREE, ao=False)  # a round shot has gone in: a dark hole, its edge crushed and splintered (looking out along z)
a.part([(.088 * (1 + .16 * math.sin(k * 2.3)) * math.cos(k * TAU / 18), .088 * (1 + .16 * math.sin(k * 2.3)) * math.sin(k * TAU / 18), .006) for k in range(18)], [list(range(18))], 'ink')
for k in range(22):
    t = k * TAU / 22 + a.r.uniform(-.1, .1); r0, r1 = a.r.uniform(.07, .09), a.r.uniform(.11, .2) * (1.35 if abs(math.cos(t)) > .7 else .85); w = a.r.uniform(.008, .02); u, v = V(math.cos(t), math.sin(t), 0), V(-math.sin(t), math.cos(t), 0); up = V(0, 0, a.r.uniform(.01, .05))
    p = [u * r0 - v * w, u * r0 + v * w, u * r1 + up, u * r0 + V(0, 0, .016)]; a.part([tuple(q) for q in p], [[0, 2, 3], [2, 1, 3], [0, 1, 2], [1, 0, 3]], a.r.choice(('pine', 'pine', 'elm')), smooth=10)
a = A('mast_stump', FREE)  # what is left of a topmast above the cap (its foot at the origin)
mr = .2046; a.cyl(mr, .55, 0, .27, 0, 'ochre', seg=20)
for k in range(26):
    t, q = a.r.uniform(0, TAU), mr * math.sqrt(a.r.uniform(.05, .95)); w = a.r.uniform(.02, .05); h = a.r.uniform(.25, 1.5) * (1 - .4 * q / mr); x, z = q * math.cos(t), q * math.sin(t); a.loft([[(x + w * math.cos(e) * f + g * (1 - f) * .1, y, z + w * math.sin(e) * f) for e in (0, 1.6, 3.1, 4.7)] for f, y, g in ((1, .5, 0), (.8, .5 + h * .6, .3), (.12, .5 + h, math.cos(t)))], a.r.choice(('pine', 'pine', 'oak')), smooth=20)
a = A('skylight_glass', FREE, ao=False)  # its two slopes, looked at from above
for s in (1, -1): q = [(x, y, z) for y, z in ((H + .02, s * W / 2), (H + R + .02, 0)) for x in (-L / 2 + .05, L / 2 - .05)]; a.part(q, [[0, 1, 3, 2] if s > 0 else [1, 0, 2, 3]], 'winglass', uv=[(0, 0), (L, 0), (0, ln), (L, ln)], tone=1)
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
for h_ in HATCHES: grating('hatch_grate_' + h_['name'].replace(' ', '_'), h_['w'], h_['d'], coam=False)
a = A('davit', FREE); a.tube([(0, 0, -1.9), (0, .55, -1.2), (0, .92, -.5), (0, 1.12, 0), (0, 1.22, .35)], [.14, .13, .115, .1, .09], 'slate', 14, res=4, flat=.85)
DV = spline([(0, 0, -1.9), (0, .55, -1.2), (0, .92, -.5), (0, 1.12, 0), (0, 1.22, .35)], 4)
for k, r in ((4, .118), (9, .102)): a.mat(Matrix.Translation(DV[k]) @ V(0, 1, 0).rotation_difference(DV[k + 1] - DV[k - 1]).to_matrix().to_4x4()).__enter__(); a.lathe([(r, -.03), (r + .02, -.026), (r + .02, .026), (r, .03)], 14, mat='iron', smooth=40); a.stack.pop()
[a.extrude([(-.11, -.02), (.13, -.02), (.13, .1), (.06, .15), (-.11, .13)], .03, s * .075, 1.13, .39, 'slate', ry=-pi / 2, c=.006) for s in (1, -1)]; a.lathe([(0, -.045), (.085, -.045), (.09, -.04), (.07, -.02), (.07, .02), (.09, .04), (.085, .045), (0, .045)], 14, 0, 1.18, .42, 'elm', 'x', smooth=30); a.cyl(.018, .2, 0, 1.18, .42, 'ironw', axis='x', seg=8)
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
