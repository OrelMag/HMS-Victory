"""Signs of life: the litter, gear and small belongings that make each deck look lived in and worked on.
Flat scatter reads from above; the hung and wall pieces fill the space at head height."""
from lib.kit import *
from lib.ship import *
SKIN = C['SKIN']
A = Asset; S = dict(solid=True); C = dict(solid=True, clear=True); D = dict(clear=True)

# ---------- small recipes ----------
def shoe(a, L=.27): lowshoe(a, L)
def shoes(a): a.use(shoe, 0, 0, 0, ry=.1); a.use(shoe, .03, 0, .14, ry=-.25)
def curl(a, R=.04, mat='pine'):  # a shaving off the plane
    n = 9; w = .035; o = a.r.random() * 6; rr = [R * (1 - .06 * i) for i in range(n)]; p = [(rr[i] * math.cos(o + i * .75), R + rr[i] * math.sin(o + i * .75)) for i in range(n)]
    for f in (False, True): a.grid(n, 2, lambda i, j: (p[i][0], p[i][1] + .002, (j - .5) * w + i * .004), mat, flip=f)
def scatter(a, R, n, fn, sq=1.0):
    for i in range(n): q = math.sqrt(a.r.random()) * R; t = a.r.random() * TAU; a.use(fn, q * math.cos(t), 0, q * math.sin(t) * sq, ry=a.r.random() * TAU)
def straws(a, R, n, sq=1.0, y=.012, mat='hay'):
    for _ in range(n):
        q = math.sqrt(a.r.random()) * R; t = a.r.random() * TAU; u = a.r.random() * TAU; L = a.r.uniform(.07, .2); x, z = q * math.cos(t), q * math.sin(t) * sq
        a.rod((x, y * a.r.uniform(.4, 1.6), z), (x + L * math.cos(u), y * a.r.uniform(.4, 2.6), z + L * math.sin(u)), .0045, mat=mat, seg=3, caps=False, tone=a.r.uniform(.75, 1.25))
def dust(a, R, mat, n=26, sq=.8, h=.012, tone=None):  # fine stuff lying in ragged patches
    for i in range(n): q = R * math.sqrt(a.r.random()); t = i * 2.4; k = 1.25 - q / R; a.blob(R * .24 * k * a.r.uniform(.6, 1.2), q * math.cos(t), 0, q * math.sin(t) * sq, mat, (1, h / (R * .24), a.r.uniform(.5, 1)), .5, 2.6, sub=1, ry=t, tone=(tone or 1) * a.r.uniform(.9, 1.1))
def flag(a, w, h, cols, wave=.03): # laid or hung cloth in vertical stripes, both faces
    k = len(cols)
    for i, c in enumerate(cols): sheet(a, 7, 9, lambda p, q: (-w / 2 + w * (i + p / 6) / k, -h * q / 8, wave * (math.sin((i + p / 6) / k * 9 + q * .3) + .4 * math.sin((i + p / 6) / k * 23 + q)) * (.3 + q / 8)), c, .004, smooth=70)

# ---------- scatter on the planking ----------
a = A('shavings'); dust(a, .6, 'biscuit', 22, .8, .008); scatter(a, .75, 60, curl, .8); [a.box(a.r.uniform(.05, .14), .018, .03, a.r.uniform(-.5, .5), .014, a.r.uniform(-.4, .4), 'pine', ry=a.r.random() * 3) for _ in range(7)]
a = A('sawdust'); dust(a, .52, 'biscuit', 40, .6, .014, 1.05); dust(a, .16, 'biscuit', 8, .9, .05); [a.box(.1, .05, .07, x, .025, z, 'oak', ry=r) for x, z, r in ((.36, .16, .4), (-.4, -.1, 1.3), (.1, -.27, 2))]
a = A('oak_chips'); [a.extrude([(0, 0), (a.r.uniform(.05, .12), .01), (.04, a.r.uniform(.02, .05))], .014, .6 * math.sqrt(a.r.random()) * math.cos(i * 2.4), .012, .5 * math.sqrt(a.r.random()) * math.sin(i * 2.4), 'oak', rx=pi / 2, rz=i, c=.002) for i in range(30)]
a = A('straw_litter', aod=.3); straws(a, .85, 190, .75)
a = A('coal_spill', aod=.4); dust(a, .48, 'coal', 26, .75, .007); [a.blob(a.r.uniform(.02, .05), .55 * math.sqrt(a.r.random()) * math.cos(i * 2.4), .025, .42 * math.sqrt(a.r.random()) * math.sin(i * 2.4), 'coal', amp=.35, sub=1) for i in range(20)]
a = A('ash_heap'); dust(a, .3, 'stone', 22, .8, .03); a.use(bucket, .34, 0, .12, mat='iron', hoop=None, fill='stone'); a.tube([(-.4, .02, .1), (-.1, .06, .05), (.1, .1, 0)], .012, 'iron', 5); a.box(.18, .01, .14, -.02, .06, .06, 'iron', ry=.4)
a = A('oakum_pile', **D); [a.blob(.16, x, .06, z, 'rope', (1.2, .5, 1), .4, 3.5, tone=t) for x, z, t in ((0, 0, 1), (.2, .1, 1.15), (.08, -.15, .9))]; [a.tube([(.3 * math.cos(t), .02, .3 * math.sin(t)), (.42 * math.cos(t + .3), .02, .4 * math.sin(t + .3)), (.5 * math.cos(t + .2), .012, .46 * math.sin(t + .5))], .009, 'tar' if i % 2 else 'rope', 4, res=3) for i, t in enumerate(np.arange(0, 6.2, .7))]; a.use(tub, -.42, 0, .05, R=.17, H=.18, fill='rope', handles=False)
a = A('rope_ends'); [a.tube([(a.r.uniform(-.4, .4), .013, a.r.uniform(-.3, .3)) for _ in range(5)], .012, ('rope', 'tar')[i % 2], 5, res=5) for i in range(4)]; a.lathe([(0, 0), (.016, .02), (.012, .14), (0, .26)], 8, .15, .018, .12, 'steel', 'x')

# ---------- belongings ----------
a = A('shoes', **D); shoes(a)
a = A('kit_heap', **D)  # a ditty bag, hat, shoes and a rolled blanket left by a mess
a.use(sack, 0, 0, 0, h=.4, r=.125, mat='canvas'); a.use(bundle, .08, 0, -.27, ry=.15, L=.62, r=.09, mat='wool', ties=2); a.use(hat, .3, 0, .02); a.use(shoes, -.28, 0, .02, ry=1.2)
a = A('dice_game', **D)  # crown and anchor on a scrap of canvas
a.box(.62, .006, .46, 0, .004, 0, 'canvasd', c=0, ry=.1); [a.box(.17, .002, .19, (i % 3 - 1) * .19, .009, (i // 3 - .5) * .21, ('red', 'navy', 'linen')[(i + i // 3) % 3], c=0, ry=.1) for i in range(6)]; [a.box(.022, .022, .022, x, .02, z, 'ivory', c=.004, ry=r) for x, z, r in ((.05, .02, .3), (-.06, .06, 1), (.02, -.09, 2))]
[a.cyl(.014, .004, a.r.uniform(-.25, .25), .012 + i * .0004, a.r.uniform(-.18, .18), 'copper', seg=8) for i in range(12)]; a.use(mug, -.38, 0, .16); a.use(mug, .4, 0, -.12, mat='elm', ry=2); a.lathe([(.035, 0), (.045, .09), (.04, .09), (.03, .01)], 10, .37, 0, .14, 'leather')
a = A('hat_pegs', FREE, **D); a.box(1.25, .07, .03, 0, 0, -.02, 'dark'); [a.rod((x, 0, 0), (x, .02, .09), .009, mat='oak', seg=5) for x in (-.5, -.17, .16, .5)]
with a.at(-.5, -.06, .05, rx=1.25): hat(a)
with a.at(.5, -.06, .05, rx=1.25): hat(a)
a.use(coat, -.17, 0, .06, mat='navy', trim=None, L=.62, s=.85); a.use(coat, .16, 0, .06, mat='wool', trim=None, L=.6, s=.85)
a = A('mess_net', HANG, **D)  # bread bag, onions and greens hung out of the rats' reach
for x, m, r in ((-.34, 'onion', .042), (.0, 'cabbage', .085), (.34, 'potato', .045)):
    a.rod((x, 0, 0), (x, -.16, 0), .005, mat='rope', seg=4); a.torus(.03, .008, x, -.16, 0, 'rope', 8, 4); n = 4 if r > .06 else 18
    for i in range(n): t = i * 2.4; l = i / n; q = (.105 - .05 * abs(l - .4)) * (.9 if n > 4 else .6); a.ball(r, x + q * math.cos(t), -.26 - .2 * l, q * math.sin(t), m, 8, 5)
    for k in range(9): t = k * TAU / 9; a.tube([(x + .025 * math.cos(t), -.16, .025 * math.sin(t)), (x + .15 * math.cos(t + .3), -.27, .15 * math.sin(t + .3)), (x + .14 * math.cos(t + .6), -.42, .14 * math.sin(t + .6)), (x, -.55, 0)], .0045, 'rope', 3, res=3)
a = A('ham_net', HANG, **D); a.rod((0, 0, 0), (0, -.14, 0), .006, mat='rope', seg=4); a.use(sack, 0, -.5, 0, h=.385, r=.105, mat='canvas')

# ---------- about the guns ----------
a = A('hammock_battens', HANG)  # cleats along a beam, each man's place marked, a few lashings left hanging
a.box(2.3, .07, .035, 0, .05, 0, 'oak')
for i in range(7):
    x = -1.05 + i * .35; a.tube([(x, .05, .02), (x, .0, .06), (x, -.035, .05), (x, -.03, .02)], .009, 'iron', 5, res=2); a.box(.06, .04, .004, x + .09, .055, .02, 'cream', c=0); [a.box(.007, .025, .002, x + .075 + k * .014, .055, .0225, 'ink', c=0) for k in range(1 + i % 3)]
    if i % 3 == 1: a.tube([(x, -.03, .05), (x + .02, -.16, .055), (x - .02, -.27, .05), (x + .01, -.33, .055)], .008, 'rope', 4, res=3)
a = A('wad_net', HANG)  # wads in a net between the beams, ready to the gun
for i in range(11): t = i * 2.4; q = .13 * math.sqrt((i % 6 + .5) / 6); a.cyl(.072, .075, q * 1.6 * math.cos(t), -.17 - .085 * (i // 6), q * math.sin(t), 'rope', axis='xyz'[i % 3], seg=9, c=.014, tone=a.r.uniform(.8, 1.15))
for k in range(7): x = -.3 + k * .1; a.tube([(x, 0, -.2), (x, -.2, -.17), (x, -.31, 0), (x, -.2, .17), (x, 0, .2)], .005, 'rope', 3, res=3)
[a.tube([(-.32, y, z), (.32, y, z)], .005, 'rope', 3) for y, z in ((-.2, -.18), (-.3, -.07), (-.3, .07), (-.2, .18))]
a = A('gun_horns', FREE)  # powder horns, priming wires and a lock cover on their hooks by the port
a.box(.62, .06, .03, 0, 0, -.02, 'oak'); [a.rod((x, 0, 0), (x, .015, .06), .007, mat='iron', seg=5) for x in (-.24, -.04, .13, .25)]
a.tube([(-.24, -.12, .05), (-.22, -.25, .05), (-.13, -.33, .05), (-.02, -.34, .05)], [.04, .036, .024, .009], 'ivory', 9, res=4, tone=.8); a.cyl(.041, .015, -.24, -.115, .05, 'brass', seg=10); a.tube([(-.24, .01, .05), (-.3, -.1, .05), (-.24, -.12, .05)], .005, 'rope', 4, res=3); a.tube([(-.24, .01, .05), (-.12, -.16, .05), (-.02, -.34, .05)], .005, 'rope', 4, res=3)
[a.rod((.13 + i * .012, 0, .05), (.13 + i * .02, -.3, .045), .0035, mat='steel', seg=4) for i in range(3)]; a.box(.13, .15, .06, .25, -.12, .04, 'leather', c=.02); a.box(.11, .012, .064, .25, -.07, .04, 'bleather', c=.003)
a = A('crows', FREE)  # handspikes and crows in cleats on the side
for x in (-.5, .5): a.box(.06, .34, .05, x, 0, .0, 'oak')
[a.box(1.55, .05, .055, .03 * i, .1 - i * .085, .055, 'elm', c=.014) for i in range(2)]; [a.rod((-.72, -.075 - i * .05, .05), (.72, -.075 - i * .05, .05), .014, mat='iron') for i in range(2)]
a = A('mess_kids', **C)  # the messes' wooden kids lined up for the cook, each with its tally
for i, (x, z) in enumerate(((0, 0), (.34, .05), (.68, -.02), (.16, .32), (.52, .34))): a.use(tub, x - .34, 0, z - .15, R=.145, H=.17, fill=('pease', 'meat', 'biscuit', None, 'pease')[i], handles=False); a.box(.05, .035, .006, x - .34 + .13, .13, z - .15 + .07, 'brass', c=0, ry=.6)
a.use(tub, -.18, .17, .17, R=.145, H=.17, handles=False)

# ---------- the galley ----------
a = A('slush_tub', **S); tub(a, .27, .4, 'tallow'); a.rod((.05, .28, .02), (.26, .72, .1), .012, mat='iron'); a.blob(.05, .24, .4, -.12, 'tallow', (1, .4, 1), .2); a.use(jug, .38, 0, .1, r=.07, h=.17)
a = A('ladle_rail', HANG); a.rod((-.6, -.05, 0), (.6, -.05, 0), .009, mat='iron', seg=6); [a.rod((s * .58, 0, 0), (s * .58, -.05, 0), .006, mat='iron', seg=4) for s in (1, -1)]
for i in range(7):
    x = -.5 + i * .165; L = .3 + .06 * (i % 3); a.rod((x, -.05, 0), (x, -.05 - L, 0), .006, mat=('iron', 'copper')[i % 2], seg=5)
    if i % 3 == 0: a.ball(.05, x, -.07 - L, 0, 'copper', 10, 6, s=(1, .7, 1), top=.5)
    elif i % 3 == 1: a.cyl(.055, .008, x, -.08 - L, 0, 'iron', axis='z', seg=12)
    else: a.box(.06, .11, .006, x, -.1 - L, 0, 'iron', c=.002)
a = A('peelings', **D); [a.tube([(.4 * math.sqrt(a.r.random()) * math.cos(i * 2.4) + d * .02, .008 + .006 * (d % 2), .35 * math.sqrt((i + 1) / 22) * math.sin(i * 2.4) + d * .015) for d in range(3)], .009, ('potato', 'onion', 'cabbage')[i % 3], 4, flat=.3) for i in range(22)]; a.use(basket, .1, 0, 0, R=.18, H=.2, fill='potato', n=16); a.use(bucket, -.3, 0, .1, R=.12, H=.2, fill='water')

# ---------- cabins ----------
def drape(a, x0, x1, y0, y1, mat, n=15, k=9.0, pull=0):
    n = n * 2 - 1
    def at(i, j): u, v = i / (n - 1), j / 7; return x0 + (x1 - x0) * u * (1 - pull * math.sin(v * pi * .72)), y1 + (y0 - y1) * v, .035 * math.sin(u * k * 3.1) * (.5 + .5 * v) + .04
    sheet(a, n, 8, at, mat, .006, smooth=70)
a = A('curtains', FREE)  # one stern window's worth: a brass rod, valance and a pair tied back
a.cyl(.012, 1.34, 0, 0, .05, 'brass', axis='x', seg=8); drape(a, -.66, .66, -.24, .01, 'scarlet', 31, 7); a.tube([(-.66, -.245, .06), (.66, -.245, .06)], .012, 'gold', 5)
for s in (1, -1): drape(a, s * .66, s * .3, -1.42, -.02, 'scarlet', 13, 5, .5); a.torus(.07, .011, s * .585, -1.0, .05, 'gold', 12, 5, s=(1, 1, .7))
a = A('decanter_tray', **D); a.box(.46, .014, .3, 0, .008, 0, 'silver', c=.005); a.use(decanter, -.13, .015, .03); a.use(decanter, -.02, .015, -.06, fill='stonew'); [a.use(wglass, x, .015, z) for x, z in ((.1, .06), (.17, -.03), (.09, -.08))]; a.use(plate, .02, .015, .09, r=.05, mat='china')
a = A('letters', **D)  # correspondence, sealing wax, a sand pot
[a.use(paper, x, i * .003, z, ry=r) for i, (x, z, r) in enumerate(((0, 0, .1), (.17, .05, -.3), (-.16, .06, .5), (.05, -.12, 1.2)))]; [a.box(.13, .008, .09, x, .016, z, 'paper', c=.002, ry=r) for x, z, r in ((.1, .12, .4), (-.1, -.1, .1))]; [a.cyl(.014, .005, x, .022, z, 'red', seg=9) for x, z in ((.1, .12), (-.1, -.1))]; a.cyl(.009, .1, -.24, .012, -.08, 'red', axis='x', seg=6); a.lathe([(0, 0), (.03, 0), (.026, .05), (.034, .065), (0, .06)], 10, .28, .003, -.1, 'pewter')
a = A('charts_floor', **D)  # charts unrolled where there was room for them, held flat with books
a.use(chart, 0, 0, 0, ry=.1, w=1.05, d=.72); a.use(chart, .5, .008, .42, ry=-.5, w=.8, d=.55); a.use(book, -.42, .02, .2, ry=.4); a.use(book, .36, .02, -.26, ry=1.2, mat='greenc'); a.use(scroll, -.5, 0, -.5, ry=.3, L=.8); a.use(scroll, .1, 0, -.56, ry=-.1, L=.7); [a.rod((-.05, .03, .05), (.09 * s - .05, .025, .2), .004, mat='brass', seg=5) for s in (1, -1)]
a = A('chart_wall', FREE, **D)  # the coast by Cadiz, framed
a.box(1.2, .86, .025, 0, 0, 0, 'mahog'); a.box(1.12, .78, .012, 0, 0, .012, 'map', c=0); a.extrude([(.56, .39), (.56, -.39), (.2, -.39), (.24, -.27), (.12, -.2), (.05, -.05), (.14, .02), (.02, .14), (.1, .2), (-.04, .39)], .004, 0, 0, .019, 'biscuit', c=0, tone=.85); a.tube([(.2, -.39, .022), (.24, -.27, .022), (.12, -.2, .022), (.05, -.05, .022), (.14, .02, .022), (.02, .14, .022), (.1, .2, .022), (-.04, .39, .022)], .005, 'ink', 4, tone=3)
[a.box(.5, .003, .002, -.18, -.12, .0195, 'ink', c=0, rz=k * pi / 8, tone=5) for k in range(8)]; a.torus(.07, .004, -.18, -.12, .02, 'red', 20, 4, axis='z')
a = A('chart_rack', FREE, **D); [a.box(.03, .5, .16, x, 0, .02, 'mahog') for x in (-.45, .45)]; [a.box(.9, .02, .16, 0, y, .02, 'mahog') for y in (-.22, .0, .22)]; [a.cyl(.03, .84 + .06 * (i % 3), .02 * (i % 2), -.18 + (i // 4) * .22, -.03 + (i % 4) * .035, ('map', 'paper', 'canvasd')[i % 3], axis='x', seg=9) for i in range(8)]
a = A('shaving_stand', **D); a.lathe([(.16, 0), (.15, .02), (.025, .05), (.02, .5), (.035, .6), (.02, .72), (.14, .78), (.15, .8), (0, .8)], 14, mat='mahog', smooth=40); a.use(bowl, 0, .8, 0, r=.12, h=.07); a.box(.02, .012, .13, .1, .81, -.08, 'ivory', c=.003); a.box(.24, .3, .015, 0, 1.06, -.11, 'mahog', rx=-.15); a.box(.2, .26, .006, 0, 1.06, -.1, 'mirror', c=0, rx=-.15); a.rod((0, .8, -.12), (0, .95, -.12), .01, mat='brass')
a = A('sea_boots', **D)
for z, r in ((0, .1), (.17, -.15)):
    with a.at(0, 0, z, ry=r): shoe(a, .3); a.lathe([(.043, .05), (.05, .1), (.052, .19), (.066, .31), (.071, .4), (.075, .43), (.07, .433), (.064, .38), (.045, .2)], 16, -.085, 0, 0, 'bleather', smooth=70); [a.tube([(-.085, .4, s * .07), (-.085, .455, s * .074), (-.085, .4, s * .078)], .006, 'leather', 5, flat=.5, res=3) for s in (1, -1)]

# ---------- weather decks ----------
a = A('watch_stand', **S)  # beside the binnacle: half-hour glass, traverse board and the slate log
[a.box(.05, 1.15, .05, x, .57, 0, 'oak') for x in (-.3, .3)]; [a.box(.07, .05, .4, x, .025, 0, 'oak') for x in (-.3, .3)]; a.box(.66, .03, .26, 0, .7, .06, 'oak'); a.use(hourglass, -.2, .715, .07, h=.24); a.box(.36, .26, .02, .05, .98, .02, 'mahog'); a.box(.31, .21, .008, .05, .98, .032, 'slate', c=0); [a.box(a.r.uniform(.1, .22), .005, .002, .0, 1.05 - k * .03, .037, 'cream', c=0) for k in range(5)]
a.extrude([(.15 * math.cos(t), .15 * math.sin(t)) for t in np.linspace(0, TAU, 17)[:-1]] , .025, 0, .42, .03, 'oak'); [a.cyl(.005, .006, (.045 + .04 * j) * math.cos(t), .42 + (.045 + .04 * j) * math.sin(t), .045, 'ink', axis='z', seg=5) for t in np.linspace(0, TAU, 17)[:-1] for j in range(3)]; [a.rod((.085 * math.cos(t), .42 + .085 * math.sin(t), .04), (.085 * math.cos(t), .42 + .085 * math.sin(t), .075), .005, mat='red', seg=5) for t in (0, .4, .8, 1.2)]
a = A('pikes_mast')  # boarding pikes becketed round a mast (radius .5)
for y in (.62, 1.75): a.torus(.545, .02, 0, y, 0, 'iron', 26, 5)
for k in range(14): t = k * TAU / 14 + .2; a.use(pike, .585 * math.cos(t), .02, .585 * math.sin(t), ry=-t, L=2.15)
a = A('deck_buckets'); [a.use(bucket, x, 0, z, ry=r, R=.13, H=.27, mat=m, fill=f) for x, z, r, m, f in ((0, 0, .3, 'oak', 'water'), (.32, .06, 1.7, 'canvas', None), (.62, -.04, 2.6, 'oak', None))]; a.use(coil, .3, 0, .34, R=.15, r=.011, turns=5, layers=1)
a = A('anchor_buoy', **S)  # painted cask buoy with its rope becketed on
a.mat(T(0, .28, -.55, rx=pi / 2)).__enter__(); staves(a, [(.085, .0), (.16, .16), (.225, .33), (.27, .5), (.285, .62), (.27, .74), (.225, .88), (.16, 1.02), (.085, 1.18)], 16, 'red'); boards(a, .085, 1.178, 2, 'red', 1); boards(a, .085, .002, 2, 'red', -1); a.stack.pop(); [a.torus(r, .02, 0, .28, z - .55, 'tar', 16, 5, axis='z') for r, z in ((.255, .4), (.3, .62), (.255, .84))]; [a.tube([(.29 * math.cos(t) * k, .28 + .29 * math.sin(t) * k, z - .55) for k, z in ((.4, .05), (.88, .4), (1.02, .62), (.88, .84), (.4, 1.14))], .014, 'rope', 4, res=3) for t in np.arange(.5, 6.5, 1.57)]; a.use(coil, .5, 0, .1, R=.24, r=.02, turns=3, layers=3)
a = A('fish_tub', **C)  # the forecastle's catch, and the hand line that took it
tub(a, .3, .28, 'water')
def fish(a, L=.34): a.tube([(-L / 2, 0, 0), (-L * .25, .01, 0), (L * .1, .012, 0), (L * .32, .004, 0), (L * .42, 0, 0)], [.008, .045, .05, .022, .012], 'pewter', 9, res=3, flat=.62); a.extrude([(0, 0), (.08, .06), (.06, 0), (.08, -.06)], .006, L * .42, 0, 0, 'lead', c=.001); a.ball(.007, -L * .36, .012, .026, 'ink', 6, 4)
[a.use(fish, x, .26 + i * .02, z, ry=r) for i, (x, z, r) in enumerate(((0, .06, .2), (.03, -.08, 2.9), (-.04, 0, 1.2)))]; [a.use(fish, .5, .04, z, ry=r) for z, r in ((.1, .3), (-.06, .1))]; a.box(.14, .02, .2, -.45, .012, .1, 'pine'); [a.torus(.08, .004, -.45, .026 + k * .006, .1, 'rope', 12, 4, s=(.8, 1, 1.2)) for k in range(4)]
a = A('laundry', **C); tub(a, .33, .32, 'water'); a.blob(.2, .06, .28, .02, 'linen', (1, .4, .9), .35, 3); a.use(basket, .68, 0, .1, R=.26, H=.22); a.blob(.23, .68, .24, .1, 'shirt', (1, .4, 1), .4, 3); a.blob(.13, .74, .33, .04, 'bluec', (1, .4, 1), .4, 3); a.box(.12, .05, .07, -.42, .025, .2, 'tallow', c=.015)
a = A('signal_open', **D)  # flags (7 and 9, as in src/textures.js) shaken out and being folded, the code book beside them
with a.at(0, .02, -.35, rx=-pi / 2): flag(a, 1.1, .75, ('blue', 'linen', 'blue'), .02)
with a.at(.5, .035, -.1, rx=-pi / 2, rz=.5): flag(a, .8, .6, ('ochre', 'blue'), .025)
a.use(book, -.72, 0, .1, ry=.3, open_=True, mat='lead'); [a.use(blanket, -.65 + i * .01, i * .06, -.35, w=.32, d=.24, h=.05, mat=m) for i, m in enumerate(('blue', 'linen', 'red'))]
a = A('spare_oars', **D); [a.rod((-1.9 + .1 * i, .035 + .06 * (i // 3), (i % 3 - 1) * .1), (1.5 + .1 * i, .035 + .06 * (i // 3), (i % 3 - 1) * .1), .026, mat='pine', seg=8) for i in range(5)]; [a.box(.75, .02, .13, 1.75 + .1 * i, .035 + .06 * (i // 3), (i % 3 - 1) * .11, 'pine', c=.006) for i in range(5)]; [a.torus(.17, .012, x, .07, 0, 'rope', 12, 5, axis='x', s=(1, .5, 1)) for x in (-1, .8)]
a = A('hewn_spar', **C)  # a topmast fid and spar under the adze
a.lathe([(0, -1.35), (.11, -1.35), (.13, 0), (.105, 1.35), (0, 1.35)], 8, 0, .36, 0, 'pine', 'x', smooth=10, poly=True); [a.extrude([(-.22, 0), (.22, 0), (.18, .25), (.08, .2), (-.08, .2), (-.18, .25)], .14, x, 0, 0, 'oak', ry=pi / 2) for x in (-.9, .9)]; a.rod((.3, .02, .42), (.95, .06, .5), .016, mat='elm'); a.tube([(.3, .02, .42), (.28, .1, .42), (.22, .17, .42)], [.02, .022, .01], 'steel', 6, flat=.4); a.box(.3, .1, .09, -.4, .05, .4, 'oak', ry=.3)
a = A('milking', **C); a.cyl(.15, .035, 0, .27, 0, 'elm', seg=12, c=.008); [a.rod((.09 * math.cos(t), .26, .09 * math.sin(t)), (.14 * math.cos(t), 0, .14 * math.sin(t)), .015, mat='elm') for t in (0, 2.1, 4.2)]; a.use(bucket, .4, 0, .08, R=.14, H=.24, fill='flour')

# ---------- orlop ----------
a = A('cable_tier', aod=1.4, **S)  # a bower cable faked down in long bights on a grating, stopped with nippers
[a.box(3.3, .07, .09, 0, .035, -1.0 + i * .22, 'oak') for i in range(10)]; [a.box(.1, .05, 2.1, x, .09, 0, 'oak') for x in (-1.3, 0, 1.3)]
for l in range(4):
    for k in range(5):
        hz = .98 - k * .17 - .02 * (l % 2); hx = .62; o = .02 * math.sin(l * 2 + k); pts = [(hx + hz * math.cos(t) + o, .195 + l * .152, hz * math.sin(t)) for t in np.linspace(-pi / 2, pi / 2, 9)] + [(-hx + hz * math.cos(t) + o, .195 + l * .152, hz * math.sin(t)) for t in np.linspace(pi / 2, 3 * pi / 2, 9)]
        a.tube(pts, .08, 'tar', 7, closed=True, tone=.95 + .25 * a.r.random())
[a.tube([(x, .12, s * 1.08), (x, .5, s * 1.1), (x, .8, s * .9), (x, .8, s * .3)], .02, 'rope', 5, res=3) for x in (-.5, .5) for s in (1, -1)]
a = A('nippers_hung', HANG); a.box(.9, .06, .05, 0, -.03, 0, 'oak'); [a.use(hangcoil, -.35 + i * .175, -.06, .03, ry=pi / 2, R=.075, r=.012, n=4, L=2.6, mat=('rope', 'tar')[i % 2]) for i in range(5)]
a = A('gun_spares', **S)  # spare trucks on a bar, axletrees and quoins
[a.cyl(.2, .1, -.5 + i * .115, .2, 0, 'elm', axis='x', seg=16, c=.012) for i in range(7)]; a.rod((-.62, .2, 0), (.32, .2, 0), .03, mat='pine'); [a.box(1.1, .13, .15, .0, .07 + (i // 2) * .135, .36 + (i % 2) * .17, 'oak', c=.012) for i in range(4)]; [a.extrude([(0, 0), (.4, 0), (.4, .05), (0, .17)], .17, .5, 0, -.1 + i * .2, 'pine') for i in range(2)]; [a.cyl(.03, .3, .75, .03 + .05 * i, .42, 'iron', axis='z', seg=8) for i in range(2)]
a = A('iron_stores', **S)  # hoops, chain plates and bolts for the armourer and the cooper
[a.torus(.36 - .006 * i, .012, .02 * math.sin(i), .015 + i * .028, .02 * math.cos(i * 2), 'iron', 20, 4, s=(1, 1.6, 1)) for i in range(9)]; a.use(crate, .75, 0, .05, w=.5, h=.24, d=.4, fill='rust'); [a.cyl(.012, .2, .75 + a.r.uniform(-.15, .15), .2 + .01 * i, .05 + a.r.uniform(-.1, .1), 'iron', axis='x', seg=6, ry=a.r.random() * 3) for i in range(9)]; [a.rod((-.35 + .05 * i, .02, .52), (.85 + .05 * i, .02, .56 + .04 * i), .016, mat='iron') for i in range(3)]
a = A('surgeon_shelf', FREE, **D)  # bottles in a fiddled rack, jars, splints
[a.box(1.15, .02, .16, 0, y, .06, 'pine') for y in (-.2, .08)]; [a.box(.02, .5, .16, x, 0, .06, 'pine') for x in (-.57, .57)]; [a.box(1.15, .02, .01, 0, y, .135, 'pine') for y in (-.14, .15)]
for i in range(9): (a.use(bottle, -.5 + i * .12, .09, .06, h=.2, r=.035, mat=('gglass', 'glass', 'leather')[i % 3]) if i < 6 else a.lathe([(0, 0), (.045, 0), (.05, .1), (.035, .13), (.04, .15), (0, .15)], 10, -.5 + i * .12, .09, .06, 'china'))
for i in range(6): a.lathe([(0, 0), (.055, 0), (.06, .1), (.045, .14), (.05, .16), (0, .165)], 10, -.48 + i * .125, -.19, .06, ('china', 'stonew')[i % 2]); a.box(.05, .04, .003, -.48 + i * .125, -.13, .12, 'paper', c=0)
[a.box(.035, .008, .1, .42 + i * .04, -.185 + i * .01, .06, 'pine', c=0) for i in range(3)]; a.cyl(.035, .06, .36, -.16, .06, 'linen', seg=10)
a = A('saw_roll', **D)  # the surgeon's instruments laid out on their canvas
a.box(.8, .008, .4, 0, .005, 0, 'canvas', c=0); a.box(.44, .05, .003, -.12, .035, -.1, 'steel', c=0); a.box(.13, .07, .025, .17, .035, -.1, 'ebony', c=.01)
[(a.box(.17, .003, .018, -.25 + i * .13, .012, .06, 'steel', c=0, ry=pi / 2), a.box(.09, .014, .02, -.25 + i * .13, .014, .17, 'ivory', c=.004, ry=pi / 2)) for i in range(5)]; a.torus(.05, .006, .32, .014, .04, 'leather', 12, 5); a.use(mug, .34, 0, .14, r=.035, h=.08)
a = A('berth_litter', **D)  # a midshipmen's mess: candle in a bottle, sums on a slate, a flute, an orange
a.use(bottle, -.3, 0, .05, h=.24); a.cyl(.012, .1, -.3, .29, .05, 'tallow', seg=6); a.ball(.011, -.3, .355, .05, 'flame', 6, 5, s=(.7, 1.9, .7)); a.box(.24, .012, .18, .02, .008, .06, 'oak', ry=.3); a.box(.2, .004, .14, .02, .016, .06, 'slate', c=0, ry=.3); [a.box(.1, .001, .005, .01, .0185, .03 + k * .025, 'cream', c=0, ry=.3) for k in range(3)]; a.cyl(.011, .4, .05, .012, -.14, 'ebony', axis='x', seg=8, ry=.1); a.ball(.036, .26, .036, -.04, 'fruit', 9, 6); a.use(book, .3, 0, .12, ry=.5, mat='bleather'); a.use(mug, -.16, 0, -.08)
a = A('rat_trap'); a.box(.36, .03, .2, 0, .015, 0, 'pine'); [a.tube([(x, .03, -.08), (x, .13, -.06), (x, .15, 0), (x, .13, .06), (x, .03, .08)], .003, 'iron', 4, res=2) for x in np.linspace(-.15, .15, 9)]; a.blob(.02, .1, .045, 0, 'cheese', sub=1)
a = A('lantern_side', FREE); a.box(.07, .3, .03, 0, .12, -.03, 'iron'); a.tube([(0, .2, -.02), (0, .24, .08), (0, .2, .17)], .011, 'iron', 5, res=3); a.use(lantern, 0, .21, .17, h=.32, r=.08)

# ---------- hold ----------
a = A('cask_wedges', aod=.4)  # quoins and billets that chock the ground tier
[a.extrude([(0, 0), (.26, 0), (.26, .13)], .1, x, 0, z, 'pine', ry=r) for x, z, r in ((0, 0, 0), (.4, .06, pi), (.1, .3, .2))]; [a.rod((x, .04, z), (x + .3, .04, z + .1), .035, mat='old', seg=6) for x, z in ((-.2, .15), (.2, -.12))]
a = A('dunnage', **S); [a.rod((-.45 + a.r.uniform(-.05, .05), .06 + .1 * (i // 5), (i % 5 - 2) * .115 + .05 * (i // 5 % 2)), (.45 + a.r.uniform(-.05, .05), .06 + .1 * (i // 5), (i % 5 - 2) * .115 + .05 * (i // 5 % 2)), .054, mat=('old', 'elm', 'pine')[i % 3], seg=7) for i in range(14)]
a = A('shooks', **S)  # casks knocked down to save room: bundled staves, spare heads
for k in range(2):
    with a.at(k * .42, 0, 0): [a.box(.09, .92, .022, .13 * math.cos(t), .46, .13 * math.sin(t), 'oak', ry=pi / 2 - t, c=.004) for t in np.linspace(0, TAU, 9)[:-1]]; [a.torus(.155, .011, 0, y, 0, 'rope', 14, 4) for y in (.2, .72)]
[(a.mat(T(-.42 - .03 * i, .28, 0, rz=.16 - pi / 2)).__enter__(), a.cyl(.27, .02, seg=16, c=.003), boards(a, .262, .0115, 4, 'oak', 1), boards(a, .262, -.0115, 4, 'oak', -1), a.stack.pop()) for i in range(4)]
a = A('shingle', aod=.35); [a.blob(a.r.uniform(.035, .095), .95 * math.sqrt(a.r.random()) * math.cos(i * 2.4), .012, .8 * math.sqrt(a.r.random()) * math.sin(i * 2.4), 'stone', (1.2, .6, .9), .16, sub=2, ry=i, tone=a.r.uniform(.5, 1.15)) for i in range(75)]
a = A('cask_tackle', HANG)  # a tackle down the main hatch with a cask in its can hooks
a.use(block, 0, -.36, 0, s=1, size=.28, sheaves=2); [a.rod((x, -.34, z), (x * .8, -1.85, z), .013, mat='rope', seg=5) for x in (-.05, .05) for z in (-.03, .03)]; a.use(block, 0, -2.1, 0, size=.24); a.torus(.05, .013, 0, -2.13, 0, 'iron', 10, 5, axis='z')
[a.tube([(0, -2.17, 0), (s * .3, -2.5, 0), (s * .53, -2.68, 0), (s * .5, -2.72, 0)], .014, 'iron', 5) for s in (1, -1)]; a.use(cask, 0, -3.2, 0, L=1.0, R=.36); a.tube([(.05, -.3, .05), (.12, -1.2, .1), (.1, -2.4, .42), (.2, -3.3, .5)], .012, 'rope', 5, res=5)
a = A('cooper_kit'); a.use(bucket, 0, 0, 0, R=.13, H=.22); a.cyl(.055, .13, .3, .055, .1, 'elm', axis='z', seg=10); a.rod((.3, .055, .1), (.62, .03, .0), .013, mat='pine'); [a.cyl(.03, .05, .15 + .08 * i, .025, .28, 'pine', r1=.024, seg=8) for i in range(5)]; a.box(.3, .2, .015, -.32, .1, .1, 'pine', rx=-.3); [a.box(.006, .1, .003, -.42 + i * .035, .1, .115, 'ink', c=0, rx=-.3) for i in range(6)]; a.cyl(.02, .5, -.1, .02, .35, 'copper', axis='x', seg=9)

# ---------- the anchor cables on the lower deck, modelled in place ----------
hy = HAWSE_Y; hx = side_x(2.3, hy)
a = A('cables_in', FREE, inplace=True, aod=.8)
for s in (1, -1):
    d = lambda x: deckY('lower', x) + .1; R = .085
    a.tube([(hx + .1, hy, s * 2.3), (26.2, d(26.2) + .82, s * 1.98), (23.5, d(23.5) + .8, s * 1.42), (21.5, d(21.5) + .96, s * 1.62), (21.33, d(21.3) + 1.27, s * 1.65), (21.0, d(21) + 1.39, s * 1.66), (20.68, d(20.7) + 1.27, s * 1.66), (20.52, d(20.5) + .96, s * 1.66), (20.1, d(20) + .35, s * 1.66), (19.5, d(19.5) + R, s * 1.68), (17.4, d(17.4) + R - .01, s * 1.72), (15.6, d(15.6) + R - .01, s * 1.72), (14.2, d(14.2) + R - .01, s * 1.62), (13.45, d(13.4) + .2, s * 1.42), (13.05, d(13) + .4, s * 1.16), (12.88, d(12.9) + .3, s * .92), (12.8, d(12.8) - .1, s * .8), (12.78, d(12.8) - .7, s * .78), (12.78, d(12.8) - 1.7, s * .8)], R, 'tar', 9, res=7)
    for x, z in ((25.4, 1.85), (24.3, 1.6)): a.torus(.1, .022, x, d(x) + .82, s * z, 'rope', 12, 6, axis='x')
    [a.tube([(17.9 - k * 1.1, d(17.9) + .01, s * (1.72 - .1 * k) - .2), (17.9 - k * 1.1, d(17.9) + .2, s * (1.72 - .1 * k)), (17.9 - k * 1.1, d(17.9) + .01, s * (1.72 - .1 * k) + .2)], .018, 'rope', 5, res=5) for k in range(2)]
a = A('hawse_holes', FREE, inplace=True, ao=False)  # the inboard mouths, lead-lined (the outer ones are in hull.py)
for s in (1, -1):
    for z in (2.3, 1.45):
        x = side_x(z, hy); e = .06; g = (halfBreadth(x + e, hy) - halfBreadth(x - e, hy)) / (2 * e); n = V(-g, 0, s).normalized(); q = Vector((0, 0, 1)).rotation_difference(n).to_matrix().to_4x4(); q.translation = (x, hy, s * halfBreadth(x, hy))
        q.translation = Vector((x, hy, s * halfBreadth(x, hy))) - n * skin(x, hy)
        with a.mat(q): a.torus(.2, .05, 0, 0, -.02, 'lead', 22, 8, axis='z'); a.cyl(.175, .03, 0, 0, -.012, 'ink', axis='z', seg=18)
a = A('hawse_plugs', FREE, inplace=True, ao=False)  # at sea, cables unbent: wooden plugs driven in, with a lanyard
for s in (1, -1):
    for z in (2.3, 1.45):
        x = side_x(z, hy); e = .06; g = (halfBreadth(x + e, hy) - halfBreadth(x - e, hy)) / (2 * e); n = V(-g, 0, s).normalized(); q = Vector((0, 0, 1)).rotation_difference(n).to_matrix().to_4x4()
        q.translation = Vector((x, hy, s * halfBreadth(x, hy))) - n * skin(x, hy)
        with a.mat(q): a.cyl(.19, .12, 0, 0, -.07, 'elm', axis='z', seg=18, c=.015); a.torus(.05, .012, 0, 0, -.14, 'rope', 10, 4, axis='z')
        q.translation = Vector((x, hy, s * halfBreadth(x, hy)))
        with a.mat(q): a.cyl(.165, .06, 0, 0, .0, 'slate', axis='z', seg=18, c=.01)
print('HAWSE', hx, hy)
