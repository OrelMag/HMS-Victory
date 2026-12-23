"""Ordnance. Barrels lie along +z with the base ring at z = 0; carriages stand on y = 0 with the
hind end at z = 0 (src/guns.js places and recoils them)."""
from lib.core import *
from lib.ship import TIERS
SIDE = {}

def barrel(t):
    n, L, b = t['name'], t['len'], t['bore']; R = b * 1.62
    a = Asset(f'gun_{n}', FREE)
    if t.get('carronade'):
        R = b * 1.3
        p = [(0, -.3), (R * .32, -.28), (R * .4, -.22), (R * .22, -.16), (R * .6, -.09), (R * .95, 0), (R * 1.04, .02), (R * 1.04, .08), (R * .98, .1), (R * .97, .3 * L), (R * 1.02, .31 * L), (R * 1.02, .35 * L),
             (R * .9, .37 * L), (R * .78, .86 * L), (R * .9, .9 * L), (R * .95, .96 * L), (R * .9, L), (b * .52, L), (b * .5, L * .8), (0, L * .8)]
        a.lathe(p, 20, mat='iron', axis='z'); a.box(R * .5, R * .9, R * .8, 0, -R * 1.2, .45 * L, 'iron', c=.02); a.cyl(.03, R * .8, 0, -R * 1.35, .45 * L, 'ironw', axis='x', seg=8)
        a.box(.03, .05, .1, 0, R * 1.05, .06, 'brass')
        return
    z = lambda f: f * L
    p = [(0, -.36), (.045, -.355), (.085, -.32), (.09, -.28), (.05, -.225), (R * .3, -.2), (R * .62, -.14), (R * .92, -.09), (R * 1.0, -.075), (R * 1.09, -.06), (R * 1.09, 0), (R * 1.0, .015),
         (R * .99, z(.09)), (R * 1.03, z(.093)), (R * 1.03, z(.105)), (R * .985, z(.108)), (R * .93, z(.3)), (R * .98, z(.305)), (R * .98, z(.325)), (R * .88, z(.33)), (R * .83, z(.5)), (R * .88, z(.505)), (R * .88, z(.525)), (R * .77, z(.53)),
         (R * .60, z(.9)), (R * .66, z(.905)), (R * .66, z(.918)), (R * .6, z(.922)), (R * .72, z(.965)), (R * .74, z(.98)), (R * .66, z(.995)), (b * .6, L), (b * .5, L - .01), (b * .5, L * .82), (0, L * .82)]
    a.lathe(p, 20, mat='iron', axis='z')
    a.cyl(b * .5, R * 2.9, 0, -.02, z(.42), 'ironw', axis='x', seg=12, c=.006); a.cyl(b * .62, R * 2.0, 0, -.02, z(.42), 'iron', axis='x', seg=12, c=.01)
    # flintlock, vent patch, royal cypher, tampion with its lanyard
    a.box(.05, .035, .11, .02, R * 1.06, .1, 'brass'); a.box(.02, .07, .03, .045, R * 1.12, .12, 'steel'); a.tube([(.03, R * 1.1, .07), (.02, R * 1.05, -.1), (.05, R * .7, -.3)], .006, 'rope', 4, res=3)
    a.torus(R * .3, .012, 0, R * .915, z(.24), 'iron', 12, 4, s=(1, .5, 1.25)); a.ball(R * .13, 0, R * .93, z(.285), 'iron', 6, 4); a.box(R * .28, .012, .12, 0, R * .94, z(.235), 'iron')

def tampion(t):
    """The stopper in the muzzle, taken out before the gun is fired (same axes as the barrel)."""
    L, b = t['len'], t['bore']; a = Asset(f'tampion_{t["name"]}', FREE, ao=False); a.lathe([(0, 0), (b * .47, 0), (b * .5, .06), (b * .5, .078), (b * .47, .086), (b * .2, .09), (0, .09)], 14, 0, 0, L - .088, 'red', 'z', smooth=40); a.tube([(0, .026 * math.cos(t), .012 + .026 * math.sin(t)) for t in np.linspace(-.6, pi + .6, 11)] if False else [(.028 * math.cos(t), -.004 - .028 * abs(math.sin(t)) - .01, L + .006 + .012 * math.sin(t)) for t in np.linspace(0, pi, 9)], .006, 'rope', 6)

def carriage(t):
    n, L, b = t['name'], t['len'], t['bore']; a = Asset(f'carriage_{n}', GROUND)
    ax = t['cy'] - .04; R = b * 1.62
    if t.get('carronade'):
        W = b * 3; Z = L * .78; zl = L * .55; D = L * 1.45
        for s in (1, -1): a.box(W * .3, .14, D, s * W * .35, .36, Z, 'ochre', c=.012); a.box(W * .06, .03, D * .96, s * W * .22, .442, Z, 'ironw', c=.004)  # the slide: two cheeks with a slot between, iron-shod
        [a.box(W * .42, .12, .12, 0, .36, z, 'ochre') for z in (.09, L * 1.4)]; [a.box(b * 3.6, .12, .16, 0, .24, z, 'dark', c=.012) for z in (.2, L * 1.3)]
        a.box(b * 2.5, .1, L * .8, 0, .505, zl, 'ochre', c=.015, tone=.94); a.box(b * 2.1, .03, L * .5, 0, .57, zl, 'oak', c=.01); a.cyl(.03, .3, 0, .4, zl, 'iron', seg=8); a.cyl(.055, .02, 0, .275, zl, 'iron', seg=8)
        for s in (1, -1):
            a.cyl(.13, .07, s * b * 1.9, .13, .2, 'iron', axis='x', seg=16, c=.012); a.cyl(.035, .11, s * b * 1.9, .13, .2, 'ironw', axis='x', seg=9, c=.006); a.box(.03, .16, .1, s * b * 1.62, .2, .2, 'iron')
            a.extrude([(-.13, .5), (.13, .5), (.075, .66), (.06, ax + .02), (0, ax + .055), (-.06, ax + .02), (-.075, .66)], .05, s * b * .62, 0, zl, 'iron', ry=-pi / 2, c=.008); a.cyl(.03, .02, s * (b * .62 + .032), ax - .01, zl, 'ironw', axis='x', seg=8)
            a.torus(.05, .011, s * (W / 2 + .008), .36, .5, 'ironw', 12, 5, axis='x'); a.torus(.05, .011, s * (W / 2 + .008), .36, L * 1.2, 'ironw', 12, 5, axis='x'); [a.ball(.016, s * W / 2, .36, z, 'iron', 7, 5, s=(.6, 1, 1)) for z in (.12, .3, L * .7, L)]
        a.cyl(.05, .4, 0, .2, L * 1.4, 'iron', seg=12); a.cyl(.085, .02, 0, .43, L * 1.4, 'ironw', seg=12); a.cyl(.018, .45, 0, ax - .1, .1, 'ironw', seg=9); [a.torus(.0185, .003, 0, ax - .3 + k * .018, .1, 'ironw', 8, 4) for k in range(12)]; a.cyl(.014, .28, 0, ax + .1, .1, 'ironw', axis='x', seg=8); a.cyl(.014, .28, 0, ax + .1, .1, 'ironw', axis='z', seg=8); [a.ball(.02, x, ax + .1, .1 + z, 'ironw', 8, 5) for x, z in ((.14, 0), (-.14, 0), (0, .14), (0, -.14))]
        return
    l = L * .56; zt = L * .3; rh, rf = .19 * (.7 + b * 2), .22 * (.7 + b * 2); w = R * 2.18; th = b * .85
    ybot = rf * .75; top = ax + .02
    step = (top - ybot)
    cheek = [(0, ybot), (l * .30, ybot), (l * .38, ybot + .05), (l * .52, ybot + .05), (l * .6, ybot), (l, ybot), (l, top - .03), (l - .04, top), (zt - .13, top), (zt - .13, top - step * .2), (zt - .32, top - step * .2 - .01), (zt - .32, top - step * .42),
             (zt - .52, top - step * .43), (zt - .52, top - step * .64), (0.03, top - step * .66), (0, top - step * .7)]
    for s in (1, -1):
        a.extrude([(p[0], p[1]) for p in cheek], th, s * (w / 2 + th / 2 - .02), 0, 0, 'ochre', ry=-pi / 2, c=.012, tone=.95 + .08 * s)
        # cap square, bolts, eye bolts and side-tackle ring
        a.box(th * .7, .025, .24, s * (w / 2 + th / 2 - .02), top + .012, zt, 'iron'); a.cyl(b * .58, th * .72, s * (w / 2 + th / 2 - .02), top - .01, zt, 'iron', axis='x', seg=10)
        for z in (.08, l * .45, l * .9): a.cyl(.022, .02, s * (w / 2 + th - .012), ybot + step * .3, z, 'iron', axis='x', seg=6)
        a.torus(.055, .013, s * (w / 2 + th + .0), ybot + step * .45, l * .62, 'ironw', 10, 4, axis='x'); a.torus(.04, .01, s * (w / 2 + th), ybot + step * .25, .2, 'ironw', 8, 4, axis='x')
        for r, z in ((rh, .16), (rf, l - .16)):
            a.cyl(r, b * .75, s * (w / 2 + th + b * .42), r, z, 'elm', axis='x', seg=16, c=.012); a.cyl(.05, b * .95, s * (w / 2 + th + b * .42), r, z, 'dark', axis='x', seg=8); a.box(.03, .12, .012, s * (w / 2 + th + b * .86), r, z, 'iron')
    for r, z in ((rh, .16), (rf, l - .16)): a.box(w + th * 2 + .08, .15, .17, 0, r + .015, z, 'oak', c=.012)
    a.box(w * .98, step * .55, .1, 0, ybot + step * .4, l - .12, 'ochre'); a.box(w * .8, .07, l * .62, 0, ybot + step * .18, l * .36, 'oak')
    q = ax - R * .95; y0 = ybot + step * .18 + .035  # the quoin fills the gap below the breech
    a.extrude([(0, y0), (.42, y0), (.42, y0 + .05), (0, max(y0 + .1, q))], w * .42, 0, 0, .02, 'pine', ry=-pi / 2); a.cyl(.018, .14, 0, y0 + .06, -.04, 'pine', axis='z', seg=6)
    a.torus(.055, .013, 0, ybot + .06, -.03, 'ironw', 10, 4, axis='z')
    # side tackles hooked on, falls coiled on the deck behind
    for s in (1, -1):
        x = s * (w / 2 + th + .09); a.ball(.07, x, ybot + step * .45, l * .62 + .1, 'elm', 8, 5, s=(.6, .8, 1.2)); a.ball(.07, x * 1.12, ybot + step * .5, l + .12, 'elm', 8, 5, s=(.6, .8, 1.2))
        for d in (-.02, .02): a.rod((x, ybot + step * .45 + d, l * .62 + .12), (x * 1.12, ybot + step * .5 + d, l + .1), .011, mat='rope', seg=4, caps=False)
        for k in range(3): a.torus(.17 - k * .035, .016, s * (w / 2 + .02), .018 + k * .006, -.28, 'rope', 14, 4)

def lid(t):
    w, h = t['w'] + .12, t['h'] + .1; a = Asset(f'lid_{t["name"]}', FREE, ao=False)
    a.box(w, h, .07, 0, -h / 2, .035, 'slate', c=.006); a.box(w - .14, h - .12, .05, 0, -h / 2, -.02, 'cream', c=.01)
    for y in (.3, .7): a.box(w - .02, .012, .004, 0, -h * y, .071, 'ink', c=0)
    for s in (1, -1):
        a.box(.065, h * .94, .022, s * w * .28, -h * .47, .08, 'iron'); a.cyl(.028, .15, s * w * .28, .005, .07, 'ironw', axis='x', seg=8)
        for k in (.15, .45, .8): a.ball(.018, s * w * .28, -h * k, .09, 'iron', 6, 4)
        a.torus(.035, .009, s * w * .32, -h * .9, .1, 'ironw', 8, 4, axis='x')
    a.torus(.05, .011, 0, -h * .85, -.05, 'ironw', 8, 4, axis='x')

for t in TIERS:
    if t['name'] == 'fc': continue
    barrel(t); carriage(t); tampion(t)
    if t['lid']: lid(t)
