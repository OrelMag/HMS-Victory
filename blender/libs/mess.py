"""The people's mess gear and the galley."""
from lib.kit import *
A = Asset; C = dict(solid=True, clear=True); S = dict(solid=True)
def bench(a, L=1.8): a.box(L, .04, .26, 0, .43, 0, 'scrub', c=.008); [a.extrude([(-.12, 0), (-.06, 0), (0, .08), (.06, 0), (.12, 0), (.09, .41), (-.09, .41)], .035, x, 0, 0, 'oak', ry=pi / 2) for x in (-L / 2 + .2, L / 2 - .2)]
def mess(a, v):
    """Mess table for eight between two guns: along z, its outer end at z = 0 on the ship's side,
    the inboard end slung from the beam. Benches either side."""
    L = 1.95; a.box(.78, .04, L, 0, .75, L / 2, 'scrub', c=.008); [a.box(.7, .05, .06, 0, .71, z, 'oak') for z in (.3, L - .3)]
    for s in (1, -1): a.box(.03, .035, L, s * .385, .775, L / 2, 'oak', c=.004); a.rod((s * .33, .77, L - .06), (s * .3, 1.93, L - .06), .009, mat='rope', seg=4, caps=False); a.use(bench, s * .6, 0, L * .52, ry=pi / 2, L=1.55)
    y = .772; r = a.r
    if v == 0:  # dinner
        for i in range(4):
            for s in (1, -1): a.use(trencher, s * .24, y, .28 + i * .44, ry=r.uniform(-.2, .2), food=('meat', 'pease', 'meat', 'potato')[i]); a.use(mug, s * .1, y, .42 + i * .44, ry=r.random() * 6, mat='pewter' if i % 2 else 'elm')
        a.use(tub, 0, y, .25, R=.13, H=.14, fill='pease', handles=False); a.use(basket, 0, y, 1.62, R=.13, H=.09, fill='biscuit', n=9)
    if v == 1:  # grog and cards
        for i in range(5): a.use(mug, r.uniform(-.3, .3), y, .3 + i * .33, ry=r.random() * 6)
        [a.box(.055, .002, .085, r.uniform(-.2, .2), y + .001 * i, 1.0 + r.uniform(-.2, .2), 'paper' if i % 3 else 'red', c=0, ry=r.random() * 3) for i in range(14)]; a.use(candle, .05, y, .62, stick='iron', h=.07); a.use(jug, -.15, y, .3); [a.box(.018, .018, .018, .1 + i * .05, y + .01, 1.35, 'china', c=.003) for i in range(2)]; a.tube([(.2, y + .015, 1.5), (.28, y + .012, 1.6), (.36, y + .03, 1.66)], .006, 'china', 4); a.use(plate, -.2, y, 1.6, mat='pewter', food='cheese')
    if v == 2:  # cleared away, kids and cans stacked for the cook
        a.use(tub, .05, y, .3, R=.16, H=.17, handles=False); [a.use(trencher, -.18, y + i * .019, .7, ry=i * .1) for i in range(6)]; [a.use(mug, .2, y, .6 + i * .11) for i in range(4)]; a.use(bucket, .05, y, 1.3, R=.12, H=.2); a.use(biscuits, -.2, y, 1.15); a.use(book, .2, y, 1.7, ry=.4, mat='bleather')
    if v == 3:  # make and mend
        a.blob(.2, -.05, y + .05, .6, 'shirt', (1, .35, 1.3), .3, 3); a.blob(.16, .12, y + .04, 1.1, 'navy', (1.1, .35, 1.2), .3, 3); a.use(basket, .2, y, .35, R=.1, H=.07); a.box(.02, .012, .12, -.2, y + .01, 1.1, 'steel', c=0, ry=.6); a.ball(.03, .0, y + .03, 1.45, 'linen', 7, 5); a.ball(.03, .08, y + .03, 1.5, 'navy', 7, 5); a.use(mug, -.25, y, 1.6)
        # a ship model being carved
        a.extrude([(-.14, 0), (.12, 0), (.17, .05), (-.15, .055)], .045, .0, y + .01, 1.75, 'pine', ry=.3, c=.01); [a.cyl(.003, .16, x, y + .14, 1.75 - x * .3, 'pine', seg=4) for x in (-.08, 0, .09)]
for v in range(4): a = A(f'mess_{v}', **C); mess(a, v)
def rack(a):  # mess shelf on the ship's side: plates, mugs, bread barge
    a.box(1.1, .02, .17, 0, 0, 0, 'pine'); a.box(1.1, .02, .17, 0, .26, 0, 'pine'); [a.box(.02, .4, .17, x, .13, 0, 'pine') for x in (-.55, .55)]; [a.box(1.1, .02, .012, 0, y, .08, 'pine') for y in (.05, .31)]
    [a.cyl(.1, .012, -.42 + i * .035, .115, -.01, 'pewter' if i % 2 else 'scrub', axis='x', seg=10) for i in range(9)]; [a.use(mug, .08 + i * .12, .01, 0) for i in range(4)]; a.use(jug, -.4, .27, 0, h=.15, r=.055); a.use(biscuits, -.15, .27, 0); [a.use(mug, .1 + i * .12, .27, 0, mat='elm') for i in range(3)]
a = A('mess_shelf', FREE, clear=True); rack(a)
def bagged(a, x, y, z, r, h, m):  # a drawstring bag, its neck gathered
    o = a.r.random() * 9; n = 20; a.loft([[(x + r * k * (1 + .1 * noise.noise(Vector((math.cos(t) * 1.5 + o, v * 5, math.sin(t) * 1.5))) + g * math.cos(t * 9)) * math.cos(t), y + h * v, z + r * k * (1 + g * math.cos(t * 9)) * math.sin(t) * .92) for t in np.linspace(0, TAU, n, endpoint=False)] for k, v, g in ((.45, 0, 0), (.85, .03, 0), (1.02, .16, 0), (1.05, .35, 0), (.96, .55, .015), (.74, .72, .05), (.42, .83, .12), (.33, .87, .14), (.5, .95, .14), (.56, 1.0, .16), (.42, .985, .14))], m, tone=1); a.torus(r * .36, .005, x, y + h * .865, z, 'rope', 12, 5)
a = A('ditty_bags', FREE, clear=True); a.box(1.2, .06, .03, 0, 0, -.02, 'dark')
for i in range(5): x = -.48 + i * .24; m = ('canvas', 'canvasd', 'linen', 'burlap', 'canvas')[i]; bagged(a, x, -.42, .07, .085, .36, m); a.tube([(x, .01, .03), (x + .012, -.05, .06), (x, -.1, .07)], .005, 'rope', 5, res=3); a.rod((x, .0, -.02), (x, .014, .05), .008, mat='oak', seg=6)
a = A('shirt_line', HANG, clear=True); a.tube([(-1.875, .02, 0), (-1.6, 0, 0), (-.8, -.07, 0), (0, -.1, 0), (.8, -.07, 0), (1.6, 0, 0), (1.875, .02, 0)], .007, 'rope', 4, res=3)
def hung(a, poly, x, y, m, key):
    """Washing on the line: cut from one shape, sagging between its pegs and blown a little."""
    def wave(vs, ns): return np.array([.004 * noise.noise(Vector((p[0] * 14, p[1] * 5, key))) for p in vs])
    wave.key = ('hung', key); f = lambda t: t.extrude(poly, .026, mat=m, c=.005)
    with a.at(x, y, 0):
        n0 = len(a.P); a.garment(f, m, .0125, .2, 2, wave, tone=1)
        for k in range(n0, len(a.P)): q = a.P[k]; d = y - q[1]; a.P[k] = (q[0], q[1], q[2] + .05 * min(1, max(0, d) * 2) * math.sin(q[0] * 15 + key + d * 3) + .06 * max(0, d) ** 1.5)
        for q in (-.17, .17): a.box(.014, .05, .018, q, .0, 0, 'pine', c=.003)
def shirt(a, x, y, m): hung(a, [(-.19, -.6), (0, -.615), (.19, -.6), (.175, -.3), (.17, -.14), (.3, -.44), (.385, -.4), (.29, -.12), (.23, -.01), (.08, .0), (.05, -.035), (-.05, -.035), (-.08, 0), (-.23, -.01), (-.29, -.12), (-.385, -.4), (-.3, -.44), (-.17, -.14), (-.175, -.3)], x, y, m, x * 7)
def trous(a, x, y, m): hung(a, [(-.19, 0), (.19, 0), (.215, -.35), (.225, -.78), (.055, -.78), (.02, -.3), (0, -.24), (-.02, -.3), (-.055, -.78), (-.225, -.78), (-.215, -.35)], x, y, m, x * 7)
shirt(a, -1.05, -.06, 'linen'); trous(a, -.35, -.09, 'duck'); shirt(a, .35, -.09, 'bluec'); shirt(a, 1.05, -.06, 'kerch')
a = A('mess_kid', **C); tub(a, .2, .22, 'pease')
a = A('grog_tub', **S); tub(a, .42, .62, 'wine'); a.torus(.42, .012, 0, .62, 0, 'brass', 16, 4); [a.box(.09, .06, .004, .35 * math.cos(t), .42, .4 * math.sin(t), 'gold', c=0) for t in ()]; a.box(.8, .04, .1, 0, .64, 0, 'oak'); [a.use(mug, -.22 + i * .17, .66, 0, mat='copper') for i in range(3)]
a = A('steep_tub', **S); tub(a, .5, .55, 'water'); [a.blob(.1, .2 * math.cos(t), .43, .2 * math.sin(t), 'meat', (1.2, .5, .9), .2) for t in (0, 1.6, 3.4, 4.8)]; hoop_(a, .5 * .925, .24, .5 * .935, .275, seg=14)
a = A('wash_tub', **S); tub(a, .36, .36, 'water'); a.blob(.2, .05, .3, 0, 'linen', (1, .4, .9), .3, 3); a.box(.3, .5, .025, -.12, .42, .1, 'pine', rx=.3, rz=.2)
a = A('bucket'); bucket(a)
a = A('bucket_water'); bucket(a, fill='water')
a = A('bucket_sand'); bucket(a, fill='straw')
a = A('fire_bucket'); lbucket(a)
a = A('fire_buckets', FREE); a.box(1.6, .05, .04, 0, .02, -.03, 'dark'); [a.use(lbucket, -.66 + i * .33, -.42, .11) for i in range(5)]; [a.rod((-.66 + i * .33, .02, 0), (-.66 + i * .33, 0, .1), .008, mat='iron', seg=4) for i in range(5)]
a = A('lantern', HANG); a.rod((0, .1, 0), (0, -.05, 0), .005, mat='iron', seg=4); lantern(a, .36, .09, y=-.02)
a = A('lantern_brass', HANG); a.rod((0, .1, 0), (0, -.05, 0), .005, mat='brass', seg=4); lantern(a, .38, .1, 'brass', y=-.02)
a = A('lantern_deck'); a.use(lantern, 0, .345, 0)
a = A('holystones'); [a.box(.22, .1, .14, x, .05, z, 'stone', c=.02, ry=r) for x, z, r in ((0, 0, .1), (.28, .05, .5), (.1, .2, 1.2))]; a.use(bucket, -.28, 0, .06, fill='straw')
a = A('mop_bucket'); bucket(a, fill='water'); a.rod((.02, .1, 0), (.28, 1.35, .05), .013, mat='pine'); [a.tube([(.02, .15, 0), (.08 * math.cos(t), .1, .08 * math.sin(t)), (.1 * math.cos(t), .03, .1 * math.sin(t))], .012, 'linen', 4) for t in np.arange(0, 6, .8)]
a = A('broom', FREE); a.rod((0, .2, 0), (0, 1.35, 0), .012, mat='pine'); a.lathe([(.085, 0), (.075, .08), (.05, .17), (.018, .25)], 14, mat='hay', smooth=70); [a.rod((.055 * math.cos(t), .1, .055 * math.sin(t)), (.095 * math.cos(t + .1), a.r.uniform(-.012, .01), .095 * math.sin(t + .1)), .0045, .003, 'hay', 4) for t in np.arange(0, 6.2, .3)]; [a.torus(R, .005, 0, y, 0, 'rope', 12, 5) for R, y in ((.032, .22), (.052, .165))]
# the galley
a = A('stove', aod=1.2, **S)  # the Brodie: iron firehearth on brick, coppers, ovens, open range forward, spits, condenser
a.box(3.0, .1, 2.5, 0, .05, 0, 'brick', c=.01); [a.box(.36, .012, .22, -1.3 + (i % 8) * .37, .105, -1.12 + (i // 8) * .235, 'brick', c=.003, tone=.8 + .4 * a.r.random()) for i in range(80)]
a.box(1.9, 1.2, 1.9, .3, .72, 0, 'iron', c=.02); a.box(2.0, .07, 2.0, .3, 1.34, 0, 'ironw', c=.02); [a.box(.05, 1.22, .05, .3 + sx * .95, .72, sz * .95, 'ironw') for sx in (1, -1) for sz in (1, -1)]
for s in (1, -1):  # oven doors on both sides, with rails
    for x in (-.25, .5): a.box(.56, .46, .03, x + .1, .66, s * .965, 'ironw', c=.008); [a.box(.08, .03, .02, x - .15, y, s * .985, 'iron') for y in (.5, .82)]; a.cyl(.016, .1, x + .3, .66, s * 1.0, 'brass', seg=6)
    a.box(.5, .2, .03, .1, 1.13, s * .965, 'iron'); a.box(.42, .12, .012, .1, 1.13, s * .985, 'ember', c=.003); [a.box(.012, .14, .02, -.08 + k * .06, 1.13, s * .99, 'iron', c=0) for k in range(7)]; a.rod((-.7, 1.28, s * 1.08), (1.3, 1.28, s * 1.08), .014, mat='brass'); [a.rod((x, 1.28, s * 1.08), (x, 1.3, s * .97), .01, mat='brass', seg=4) for x in (-.6, .3, 1.2)]
for x, r, z in ((.72, .36, -.45), (.72, .36, .45)):  # coppers with lids, one steaming open
    a.lathe([(r, 0), (r * 1.04, .25), (r * 1.0, .3), (r * .93, .3), (r * .9, .1)], 18, x, 1.36, z, 'copper', smooth=40)
a.lathe([(.37, 0), (.3, .06), (.05, .1), (0, .1)], 18, .72, 1.66, -.45, 'copper'); a.torus(.05, .012, .72, 1.77, -.45, 'brass', 8, 4, axis='z', arc=pi); a.cyl(.34, .01, .72, 1.6, .45, 'pease', seg=16); a.rod((.8, 1.5, .4), (1.0, 2.0, .3), .014, mat='pine')
# open fire aft: grate, embers, spit with a joint, cranes with pots
a.box(.55, .08, 1.7, -.9, .3, 0, 'iron'); a.box(.45, .1, 1.4, -.9, .38, 0, 'coal'); [a.blob(.07, -.9 + a.r.uniform(-.15, .15), .44, a.r.uniform(-.6, .6), 'ember' if i % 2 else 'coal', amp=.3, sub=1) for i in range(18)]; [a.box(.02, .22, .02, -1.16, .44, -.7 + k * .1, 'iron', c=0) for k in range(15)]
a.rod((-1.3, .8, -.95), (-1.3, .8, .95), .014, mat='steel'); a.blob(.17, -1.3, .8, .25, 'meat', (.9, .9, 1.6), .1, sub=2); a.blob(.11, -1.3, .8, -.35, 'bread', (.9, .9, 1.3), .1, sub=2); [a.box(.05, .75, .05, -1.3, .45, z, 'iron') for z in (-.9, .9)]; a.torus(.13, .012, -1.3, .8, 1.0, 'iron', 12, 4, axis='z')
for z in (-.45, .5): a.lathe([(0, 0), (.13, .02), (.15, .12), (.12, .2), (.13, .22), (0, .2)], 12, -.95, .62, z, 'iron'); a.torus(.12, .007, -.95, .84, z, 'iron', 10, 4, axis='z', arc=pi); a.rod((-.95, .96, z), (-.95, 1.3, z), .007, mat='iron', seg=4)
a.box(.62, .45, 1.8, -.72, 1.5, 0, 'iron', c=.03); [a.torus(.28, .02, -.1, y, 0, 'brass', 4, 4, ry=pi / 4) for y in ()]; a.lathe([(.12, 0), (.15, .1), (.12, .3), (.04, .36)], 12, .15, 1.38, -.75, 'copper'); a.tube([(.15, 1.72, -.75), (.15, 1.8, -.9), (.15, 1.5, -1.12), (.15, .5, -1.12)], .025, 'copper', 6, res=3)
from lib.ship import C as SC, deckY
a = A('stove_flue', FREE, inplace=True)  # from the hood of the open range up through two decks to the chimney on the forecastle
fx, fz, cx, cz = SC['FLUE']['x'], SC['FLUE']['z'], SC['CHIMNEY']['x'], SC['CHIMNEY']['z']; ym, yu, yq = deckY('middle', fx), deckY('upper', fx) + .1, deckY('qd', cx) + .1
a.tube([(fx, ym + 1.5, fz), (fx, yu + .1, fz), (fx, yu + .28, fz), (cx, yq - .5, cz), (cx, yq - .32, cz), (cx, yq + .1, cz)], .17, 'copper', 20, res=5, up=(0, 0, 1))
for x, y, z in ((fx, yu, fz), (cx, yq - .36, cz)): a.lathe([(0, 0), (.27, 0), (.27, .05), (.18, .1), (0, .1)], 20, x, y - .01, z, 'iron', smooth=30)
a = A('chopping_block', **S); a.cyl(.27, .68, 0, .34, 0, 'elm', seg=12, c=.02); a.blob(.13, -.04, .71, 0, 'meat', (1.4, .6, .9), .15); a.box(.2, .1, .008, .16, .75, .08, 'steel', rx=1.3, c=0); a.rod((.26, .72, .1), (.36, .74, .14), .014, mat='dark')
a = A('galley_table', **S); a.box(1.7, .06, .75, 0, .8, 0, 'scrub', c=.012); [a.box(.08, .78, .08, x, .39, z, 'oak') for x in (-.75, .75) for z in (-.28, .28)]; a.box(1.6, .035, .65, 0, .25, 0, 'oak')
y = .83; a.use(loaf, -.65, y, .15); a.use(loaf, -.62, y, -.08, ry=.6); a.use(plate, -.3, y, .1, r=.15, mat='pewter', food='meat'); a.use(bowl, 0, y, -.12, r=.15, h=.09, mat='stonew', fill='onion', n=5); a.blob(.12, .3, y + .05, .1, 'cabbage', (1, .9, 1), .16, 3); a.box(.25, .004, .04, .05, y + .004, .2, 'steel', c=0, ry=.4); a.cyl(.03, .32, .6, y + .03, .1, 'pine', axis='x', seg=8, ry=.5); a.blob(.1, .55, y + .02, -.12, 'flour', (1.4, .25, 1), .2)
[a.lathe([(0, 0), (.13, .01), (.16, .16), (.15, .16), (0, .04)], 12, -.5 + i * .4, .27, 0, m) for i, m in enumerate(('copper', 'iron', 'copper'))]
a = A('pan_rail', FREE); a.box(1.5, .06, .03, 0, 0, -.02, 'iron'); 
for i in range(5): x = -.6 + i * .3; r = (.12, .1, .14, .09, .11)[i]; m = ('copper', 'iron', 'copper', 'copper', 'iron')[i]; a.lathe([(0, 0), (r, 0), (r * 1.08, .07), (r, .07), (r * .95, .015), (0, .015)], 12, x, -.35, .03, m, 'z'); a.box(.025, .26, .012, x, -.13, .035, 'iron')
a = A('dresser', solid=True); a.box(1.6, .04, .45, 0, .85, .05, 'pine', c=.01); a.box(1.5, .8, .4, 0, .42, .03, 'pine'); [a.box(.45, .6, .014, x, .43, .235, 'oak', c=.006) for x in (-.5, 0, .5)]; [a.box(1.5, .025, .2, 0, y, -.08, 'pine') for y in (1.2, 1.5, 1.8)]; [a.box(.03, 1.0, .2, x, 1.35, -.08, 'pine') for x in (-.75, .75)]; a.box(1.5, .95, .015, 0, 1.35, -.175, 'oak')
[a.cyl(.1, .012, -.62 + i * .21, 1.31, -.12, ('pewter', 'china', 'delft')[i % 3], axis='z', seg=12, rx=-.15) for i in range(7)]; [a.cyl(.1, .012, -.62 + i * .21, 1.61, -.12, ('delft', 'china')[i % 2], axis='z', seg=12, rx=-.15) for i in range(7)]; [a.use(jug, -.6 + i * .24, 1.81, -.08, h=.17, r=.06, mat=('stonew', 'china', 'pewter')[i % 3]) for i in range(6)]; a.use(loaf, -.4, .87, .08); a.use(cheese, .1, .87, .05, r=.13); a.use(bottle, .45, .87, .05); a.use(bottle, .56, .87, 0); a.use(candle, .65, .87, .15)
a = A('hams', HANG); a.box(1.4, .04, .04, 0, -.03, 0, 'iron'); 
for i in range(5): x = -.55 + i * .27; a.rod((x, -.04, 0), (x, -.16, 0), .005, mat='rope', seg=3); (a.blob(.11, x, -.34, 0, 'meat', (.75, 1.5, .6), .1, tone=1 - i * .06) if i % 2 == 0 else [a.ball(.045, x + .03 * math.cos(k * 2), -.2 - k * .055, .03 * math.sin(k * 2), 'onion', 7, 5) for k in range(7)])
a = A('herbs', HANG, clear=True); a.rod((-.3, -.03, 0), (.3, -.03, 0), .007, seg=6)
for x, m in ((-.2, 'cabbage'), (0, 'green'), (.2, 'pease')):  # bunches tied by the stalks, heads down
    a.torus(.016, .005, x, -.085, 0, 'rope', 9, 5); a.rod((x, -.03, 0), (x, -.085, 0), .003, mat='rope', seg=4)
    for i in range(16):
        t = i * 2.4; R = .015 + .05 * a.r.random(); L = .16 + .13 * a.r.random(); p = Vector((x + .006 * math.cos(t), -.05, .006 * math.sin(t))); q = Vector((x + R * math.cos(t), -.09 - L, R * math.sin(t))); a.tube([p, p.lerp(q, .4) - Vector((0, .02, 0)), q], [.0025, .002, .001], m, 4)
        for k in range(5): c = p.lerp(q, .4 + .15 * k); u = Vector((math.cos(t + k * 2.2), -.7, math.sin(t + k * 2.2))).normalized(); w = u.cross(Vector((0, 1, 0))).normalized() * .009; a.loft([[c - w * .3, c + w * .3, c + w * .3 + Vector((0, .001, 0))], [c + u * .02 - w, c + u * .02 + w, c + u * .02 + Vector((0, .004, 0))], [c + u * .043 - w * .1, c + u * .043 + w * .1, c + u * .043 + Vector((0, .001, 0))]], m, tone=a.r.uniform(.75, 1.25))
