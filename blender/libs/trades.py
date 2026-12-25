"""Working gear: surgeon, carpenter, cooper, sailmaker, gunner, purser, steward, magazines."""
from lib.kit import *
A = Asset; C = dict(solid=True, clear=True); S = dict(solid=True)
# surgeon
a = A('surgeon_table', **S)  # sea chests with a door or grating and canvas over them
[a.use(chest, x, 0, 0, w=.8, h=.5, d=.62, paint=p) for x, p in ((-.52, 'oak'), (.5, 'blue'))]; a.box(2.05, .05, .75, 0, .54, 0, 'pine'); a.box(1.95, .012, .8, 0, .572, 0, 'canvas', c=0); [a.grid(18, 3, lambda i, j, s=s: ((i / 17 - .5) * 1.95, .578 - j * .11, s * (.4 + .012 * j * (1 + math.sin(i * 2.2)))), 'canvas', flip=s > 0) for s in (1, -1)]
[a.blob(r, x, .578, z, 'blood', (1, .05, .8), .4, 3) for x, z, r in ((.2, .1, .2), (-.2, -.05, .13), (.5, -.15, .1))]; a.use(pillow, -.76, .575, 0, w=.32, d=.5, mat='canvasd')
a = A('surgeon_tools', **S); a.box(.95, .04, .55, 0, .68, 0, 'oak'); [a.box(.05, .67, .05, x, .33, z, 'dark') for x in (-.42, .42) for z in (-.22, .22)]; a.box(.55, .05, .32, -.12, .725, 0, 'mahog'); a.box(.5, .006, .28, -.12, .752, 0, 'scarlet', c=0)
for i in range(6): z = -.11 + i * .045; a.box(.17, .008, .012 if i % 2 else .02, -.2, .76, z, 'steel', c=0); a.box(.12, .018, .018, -.05, .762, z, 'bleather', c=.004)
a.extrude([(0, 0), (.26, 0), (.26, .07), (0, .03)], .004, .08, .758, .02, 'steel', rx=-pi / 2, c=0); a.torus(.045, .01, .06, .76, 0, 'dark', 8, 4); a.use(bowl, .33, .7, .12, r=.1, h=.06, mat='pewter'); a.use(bottle, .38, .7, -.12, h=.2); a.use(bottle, .3, .7, -.18, h=.17, mat='glass'); a.blob(.07, .2, .73, -.2, 'linen', (1.3, .5, .9), .2)
a = A('medicine_chest', **S); a.box(.8, .5, .4, 0, .25, 0, 'mahog'); a.box(.8, .5, .06, -.81 + .4 - .4, .75, 0, 'mahog') if False else None
for s in (1, -1): a.box(.4, .8, .18, s * .62, .9, .1, 'mahog', ry=s * .5)
a.box(.82, .8, .26, 0, .9, -.05, 'mahog'); a.box(.76, .74, .02, 0, .9, .085, 'mahogd')
for j in range(4): a.box(.76, .015, .12, 0, .58 + j * .18, .13, 'mahog', c=0); [a.lathe([(0, 0), (.026, 0), (.026, .07), (.012, .09), (.016, .1), (0, .1)], 7, -.31 + i * .078, .588 + j * .18, .14, ('glass', 'gglass', 'china', 'winglass')[(i + j * 3) % 4]) for i in range(9)]
a = A('operating_tub', **S); tub(a, .32, .36, 'blood'); a.blob(.14, .1, .3, 0, 'linen', (1, .4, .8), .3)
a = A('bandages'); [a.mat(T(x, y, z, rz=pi / 2)).__enter__() and (roll(a, .09, .05, 'linen', y=-.05), a.stack.pop()) for x, y, z in ((0, .045, 0), (.12, .045, .03), (.05, .045, .12), (.06, .135, .05))]; a.use(blanket, .28, 0, .08, w=.26, d=.2, h=.09, mat='linen', ry=.3)
a = A('pallet', **C); a.box(1.8, .1, .62, 0, .06, 0, 'canvasd', c=.04); a.use(pillow, -.72, .104, 0, w=.3, d=.48); madebed(a, -.3, .87, .33, .285, .11, 'wool', .07, None)
# carpenter
a = A('workbench', **S); a.box(2.3, .09, .7, 0, .82, 0, 'oak', c=.012); [a.box(.12, .78, .12, x, .39, z, 'oak') for x in (-.95, .95) for z in (-.24, .24)]; a.box(1.9, .035, .5, 0, .22, 0, 'pine'); a.box(.28, .22, .08, -.8, .76, .4, 'elm'); a.cyl(.02, .3, -.8, .72, .5, 'elm', axis='z', seg=8); a.cyl(.01, .28, -.8, .72, .62, 'elm', axis='x', seg=5)
y = .866; a.box(1.3, .05, .16, .15, y + .025, -.1, 'pine'); # (the plane is in the carpenter's hands)
a.extrude([(0, 0), (.5, .02), (.5, .06), (0, .12)], .004, .4, y + .003, .22, 'steel', rx=-pi / 2, c=0); a.box(.12, .02, .1, .36, y + .01, .17, 'elm'); [(a.box(.16, .015, .015, -.6 + i * .06, y + .01, .15 + .02 * i, 'elm', ry=1.2, c=.003), a.box(.1, .004, .015, -.65 + i * .06, y + .01, .28 + .02 * i, 'steel', ry=1.2, c=0)) for i in range(4)]
a.box(.05, .05, .12, .85, y + .03, .1, 'iron'); a.rod((.85, y + .03, .1), (1.05, y + .03, -.15), .013, mat='elm'); [a.torus(.03 + .008 * (i % 3), .006, a.r.uniform(-.9, .9), y + .01 if i < 9 else .01, a.r.uniform(-.25, .3) if i < 9 else a.r.uniform(-.4, .7), 'pine', 7, 3, arc=4.5, s=(1, 2.5, 1), ry=i) for i in range(24)]; [a.box(.5, .1, .1, -.4 + i * .5, .29, -.05 + .1 * i, 'pine') for i in range(3)]
a = A('tool_wall', solid=False); boarding(a, 1.8, .9, .03, 0, 0, -.02, 'pine', 5)
for i, x in enumerate((-.75, -.45)): a.extrude([(0, 0), (.09, 0), (.05, .55), (0, .55)], .004, x, -.4, .01, 'steel', c=0); a.torus(.05, .012, x + .05, -.42, .015, 'elm', 8, 4, axis='z')
a.tube([(-.1, -.3, .02), (-.22, 0, .02), (-.1, .3, .02)], .012, 'elm', 5, res=4); a.rod((-.1, -.3, .02), (-.1, .3, .02), .003, mat='steel', seg=3)
for i in range(6): x = .08 + i * .09; a.cyl(.013, .13, x, .28, .02, 'elm', seg=6); a.box(.014 + .003 * i, .16, .006, x, .14, .02, 'steel', c=0)
for i in range(2): a.rod((.15 + i * .28, -.38, .02), (.15 + i * .28, .02, .02), .013, mat='elm'); a.box(.13 if i else .16, .06, .035, .15 + i * .28, .02, .025, 'iron')
a.torus(.13, .012, .75, .05, .02, 'steel', 14, 4, axis='z'); a.box(.02, .5, .012, .72, -.15, .02, 'elm', rz=.2)
a = A('sawhorses', **S)
for x in (-.64, .64): a.box(.1, .08, .6, x, .6, 0, 'oak'); [a.rod((x, .58, z * .24), (x + sx * .17, 0, z * .29), .03, mat='oak', seg=4) for z in (1, -1) for sx in (1, -1)]
a.box(1.96, .06, .3, 0, .67, 0, 'pine')
a = A('shot_plugs', **S); a.use(crate, 0, 0, 0, w=.7, h=.35, d=.5, fill='pine'); [a.lathe([(0, 0), (.055, 0), (.075, .18), (0, .18)], 8, -.22 + (i % 4) * .15, .24 + .03 * (i % 3), -.13 + (i // 4) * .13, 'pine', rz=a.r.uniform(-.4, .4), rx=a.r.uniform(-.4, .4)) for i in range(12)]
a = A('cooper', **S); a.use(barrel, 0, 0, 0, L=.75, R=.28, open_='dark'); [a.torus(.3 - k * .02, .012, .55, .02 + k * .025, .1, 'iron', 14, 4, s=(1, 1.6, 1)) for k in range(4)]; [a.box(.75, .02, .08, -.55, .012 + i * .022, a.r.uniform(-.04, .04), 'oak', ry=a.r.uniform(-.2, .2), c=.003) for i in range(7)]
a = A('grindstone', **S); a.cyl(.3, .09, 0, .55, 0, 'stone', axis='z', seg=18, c=.01); a.rod((0, .55, -.25), (0, .55, .25), .018, mat='iron'); a.rod((0, .55, .25), (.12, .45, .25), .014, mat='iron'); a.cyl(.018, .1, .12, .45, .3, 'elm', axis='z', seg=6); [a.box(.9, .07, .07, 0, .55, z, 'oak') for z in (-.16, .16)]; [a.box(.07, .55, .07, x, .27, z, 'oak') for x in (-.38, .38) for z in (-.16, .16)]; a.box(.6, .1, .2, 0, .22, 0, 'oak')
# sailmaker
a = A('sail_bench', **S); a.box(1.7, .05, .36, 0, .4, 0, 'oak'); [a.box(.06, .39, .32, x, .2, 0, 'oak') for x in (-.7, .7)]; a.blob(.45, .25, .45, .1, 'canvas', (1.2, .28, .8), .25, 3, sub=3); a.grid(9, 8, lambda i, j: (-.05 + i * .1 + .02 * math.sin(j), .44 - .055 * j if j < 7 else .012, .28 + .05 * j + .02 * math.sin(i * 1.3 + j)), 'canvas', flip=True); a.box(.08, .03, .06, -.6, .44, 0, 'leather'); a.cyl(.012, .15, -.45, .44, .06, 'elm', axis='x', seg=5); [a.cyl(.035, .06, -.68 + i * .09, .455, -.1, 'linen', seg=8) for i in range(3)]; a.cyl(.03, .07, -.35, .46, -.08, 'wax', seg=8)
# purser and steward
a = A('purser_desk', **S); a.box(1.2, .95, .6, 0, .48, 0, 'oak'); a.box(1.24, .03, .66, 0, .98, .02, 'mahog', rx=.12); [a.box(.5, .3, .012, x, y, .305, 'dark', c=.006) for x in (-.29, .29) for y in (.25, .62)]; a.use(book, -.1, .99, .02, open_=True, s=1.3, rx=.12); a.use(inkstand, .42, .99, -.12); a.use(candle, -.5, 1.0, -.16)
a = A('scales', **S); a.box(.76, .7, .46, 0, .36, 0, 'dark'); [boarding(a, w, .7, .03, x, .36, z, 'oak', 5, True, ry=r) for w, x, z, r in ((.8, 0, .235, 0), (.8, 0, -.235, pi), (.5, .385, 0, pi / 2), (.5, -.385, 0, -pi / 2))]; a.box(.84, .035, .54, 0, .735, 0, 'pine'); a.lathe([(.1, 0), (.09, .02), (.014, .04), (.014, .42), (0, .44)], 10, 0, .75, 0, 'brass'); a.rod((-.26, 1.17, 0), (.26, 1.14, 0), .009, mat='brass')
for s, y in ((-1, .86), (1, .83)): a.lathe([(0, 0), (.06, .005), (.11, .03), (.105, .032), (0, .012)], 12, s * .26, y, 0, 'brass'); [a.rod((s * .26 + .1 * math.cos(t), y + .03, .1 * math.sin(t)), (s * .26, 1.15, 0), .003, mat='brass', seg=3, caps=False) for t in (0, 2.1, 4.2)]
a.blob(.06, -.26, .89, 0, 'cheese'); [a.cyl(.025 - i * .005, .05 - i * .008, .05 + i * .07, .775, .17, 'brass', seg=8) for i in range(4)]
a = A('slop_shelves', **S)  # clothing, tobacco, soap, candles, sold to the men
[a.box(.04, 1.7, .45, x, .85, 0, 'pine') for x in (-.95, 0, .95)]; a.box(1.9, 1.7, .02, 0, .85, -.21, 'pine')
for j, y in enumerate((.08, .48, .88, 1.28, 1.68)): a.box(1.9, .03, .45, 0, y, 0, 'pine')
r = a.r
for j, y in enumerate((.095, .495, .895, 1.295)):
    for c in (0, 1):
        x0 = -.93 + c * .95; k = (j * 2 + c) % 5
        if k == 0: [a.use(blanket, x0 + .16 + i * .3, y, 0, w=.27, d=.36, h=.2, mat=m) for i, m in enumerate(('navy', 'shirt', 'duck'))]
        elif k == 1: [a.use(blanket, x0 + .16 + i * .3, y, 0, w=.27, d=.36, h=.24, mat=m) for i, m in enumerate(('bluec', 'kerch', 'linen'))]
        elif k == 2: [a.cyl(.045, .32, x0 + .08 + i * .1, y + .05 + (l * .085), 0, 'leather', axis='z', seg=8) for i in range(8) for l in range(2)]
        elif k == 3: [a.box(.13, .07, .2, x0 + .1 + i * .15, y + .036 + l * .073, 0, 'tallow', c=.008) for i in range(6) for l in range(3)]
        else: [a.box(.1, .09, .26, x0 + .08 + i * .115, y + .045, .02, 'bleather', c=.03) for i in range(7)]; [a.use(hat, x0 + .2 + i * .3, y + .1, 0, s=.8) for i in range(3)]
a = A('marine_shelves', **S)  # marines' coats, belts, shakos and cartridge pouches
[a.box(.04, 1.7, .42, x, .85, 0, 'pine') for x in (-.8, .8)]; [a.box(1.6, .03, .42, 0, y, 0, 'pine') for y in (.08, .6, 1.12, 1.68)]
for i in range(5): a.use(blanket, -.62 + i * .31, .095, 0, w=.27, d=.34, h=.3, mat='scarlet'); a.lathe([(.1, 0), (.09, .16), (0, .17)], 12, -.62 + i * .31, 1.14, 0, 'black'); a.box(.05, .09, .01, -.62 + i * .31, 1.23, .1, 'brass', c=0); a.box(.16, .13, .1, -.62 + i * .31, .68, .05, 'bleather', c=.02); a.box(.03, .3, .012, -.62 + i * .31, .5 + .1, .215, 'linen', c=0)
a = A('store_shelves', **S)  # jars, bottles, crocks
[a.box(.04, 1.6, .38, x, .8, 0, 'pine') for x in (-.75, .75)]; a.box(1.5, 1.6, .02, 0, .8, -.18, 'pine')
for j, y in enumerate((.1, .5, .9, 1.3, 1.6)): a.box(1.5, .03, .38, 0, y, 0, 'pine')
for i in range(5): a.use(jug, -.6 + i * .29, .115, 0, r=.1, h=.28); a.lathe([(0, 0), (.1, 0), (.11, .16), (.08, .22), (.085, .24), (0, .24)], 10, -.6 + i * .29, .515, 0, ('stonew', 'clay')[i % 2]); a.use(cheese, -.6 + i * .29, 1.315, 0, r=.1) if i % 2 else a.use(sack, -.6 + i * .29, 1.315, 0, h=.26, r=.09)
[a.use(bottle, -.66 + i * .11, .915, z, h=.27) for i in range(13) for z in (-.06, .08)]
a = A('bread_bin', **S); a.box(1.4, .85, .8, 0, .45, 0, 'dark'); [boarding(a, w, .9, .04, x, .48, z, 'pine', 5, ry=r) for w, x, z, r in ((1.5, 0, .43, 0), (1.5, 0, -.43, pi), (.9, .73, 0, pi / 2), (.9, -.73, 0, -pi / 2))]; [a.box(1.52, .03, .92, 0, y, 0, 'oak') for y in (.05, .5, .93)]; a.box(1.54, .05, .46, 0, .98, -.23, 'oak'); a.box(1.54, .05, .5, 0, 1.17, -.2, 'oak', rx=-1.0) if False else None; a.box(1.42, .02, .4, 0, .93, .24, 'biscuit'); [a.cyl(.055, .015, a.r.uniform(-.65, .65), .95 + a.r.uniform(0, .04), a.r.uniform(.08, .4), 'biscuit', seg=8, rx=a.r.uniform(-.5, .5), rz=a.r.uniform(-.5, .5)) for _ in range(46)]
# magazines
a = A('filling_table', **S); a.box(1.6, .05, .7, 0, .78, 0, 'pine'); a.box(1.6, .06, .03, 0, .83, -.34, 'copper'); [a.box(.08, .76, .08, x, .38, z, 'pine') for x in (-.7, .7) for z in (-.26, .26)]
[a.lathe([(0, 0), (.06, .01), (.065, .22), (.02, .27), (.03, .29), (0, .29)], 8, -.65 + i * .15, .805, -.15, 'linen') for i in range(6)]; a.use(bowl, .3, .805, .1, r=.13, h=.08, mat='copper'); a.cyl(.115, .01, .3, .87, .1, 'coal', seg=12); a.lathe([(.02, 0), (.025, .05), (.09, .15), (.085, .15), (.02, .06)], 10, .55, .805, -.1, 'copper'); a.cyl(.04, .1, .62, .855, .15, 'copper', seg=8); a.rod((.65, .84, .15), (.74, .88, .2), .008, mat='pine', seg=4); [a.box(.2, .005, .28, -.35 + .02 * i, .808 + .005 * i, .16, 'linen', c=0, ry=.1 * i) for i in range(5)]
a = A('light_room', **S); [boarding(a, w, 1.66, .03, x, .85, z, 'pine', n, True, ry=r) for w, x, z, n, r in ((.9, 0, .235, 5, 0), (.9, 0, -.235, 5, pi), (.5, .435, 0, 3, pi / 2), (.5, -.435, 0, 3, -pi / 2))]; a.box(.94, .04, .54, 0, 1.69, 0, 'oak', c=.008); a.box(.94, .06, .54, 0, .03, 0, 'oak', c=.008); [a.box(.94, .07, .015, 0, y, .256, 'oak', c=.004) for y in (.6, 1.5)]; moulding(a.stack and a, .5, .5, 'copper') if False else a.box(.5, .5, .03, 0, 1.13, .25, 'copper'); a.box(.42, .42, .02, 0, 1.13, .262, 'horn', c=0); [a.box(.012, .42, .02, x, 1.13, .27, 'copper', c=0) for x in (-.07, .07)]; [a.box(.42, .012, .02, 0, y, .27, 'copper', c=0) for y in (1.06, 1.2)]; a.torus(.03, .006, .3, .8, .262, 'brass', 12, 5, axis='z')
a = A('felt_slippers'); [a.use(lowshoe, x, 0, z, ry=r, L=.27, mat='wool', buckle=False) for x, z, r in ((0, 0, .1), (.02, .13, 0), (.36, .02, .4), (.4, .16, .3))]
# signals, navigation on deck
a = A('log_reel', **S); a.box(.5, .03, .4, 0, .02, 0, 'dark'); a.cyl(.108, .3, 0, .3, 0, 'rope', axis='x', seg=12); [a.torus(.112, .0105, -.137 + k * .0195, .3, 0, 'rope', 14, 5, axis='x') for k in range(15)]; [a.cyl(.17, .02, x, .3, 0, 'oak', axis='x', seg=12) for x in (-.16, .16)]; [a.box(.03, .32, .06, x, .17, 0, 'dark') for x in (-.21, .21)]
a = A('speaking_trumpet'); a.lathe([(.013, .004), (.017, -.002), (.031, .0), (.033, .012), (.024, .035), (.02, .06), (.032, .16), (.05, .3), (.074, .42), (.108, .5), (.113, .504), (.106, .496), (.07, .415), (.046, .3), (.028, .16), (.015, .06)], 18, 0, .113, 0, 'brass', 'x', smooth=70); a.torus(.05, .004, .3, .113, 0, 'brass', 18, 5, axis='x'); a.torus(.03, .005, .22, .163, 0, 'brass', 12, 5, axis='z', arc=pi)
a = A('telescope'); a.cyl(.024, .3, 0, .03, 0, 'bleather', axis='x', seg=14); a.lathe([(.0245, 0), (.028, .003), (.028, .035), (.0245, .038)], 14, -.168, .03, 0, 'brass', 'x', smooth=30); a.lathe([(.024, 0), (.0265, .003), (.0265, .018), (.021, .02)], 14, .14, .03, 0, 'brass', 'x', smooth=30); a.cyl(.02, .13, .215, .03, 0, 'brass', axis='x', seg=14); a.lathe([(.0205, 0), (.0225, .002), (.0225, .012), (.0175, .014)], 14, .27, .03, 0, 'brass', 'x', smooth=30); a.cyl(.0165, .1, .335, .03, 0, 'brass', axis='x', seg=14); a.lathe([(.017, 0), (.023, .008), (.023, .016), (.008, .018), (.008, .012)], 14, .378, .03, 0, 'brass', 'x', smooth=30); a.cyl(.021, .004, -.164, .03, 0, 'winglass', axis='x', seg=14)
a = A('signal_bundle'); [roll(a, .5, .07, m, 0, (i // 3) * .12, -.15 + (i % 3) * .15 + (.07 if i > 2 else 0)) for i, m in enumerate(('red', 'linen', 'blue', 'ochre', 'linen'))]; [a.tube([(x, .0, -.235), (x, .1, -.24), (x, .21, -.13), (x, .225, .0), (x, .2, .12), (x, .1, .225), (x, .0, .23)], .007, 'rope', 5, res=3) for x in (-.13, .13)]
a = A('swab_rack', FREE); a.box(1.0, .06, .04, 0, 0, 0, 'dark'); 
for i in range(4): x = -.36 + i * .24; a.rod((x, .02, .05), (x, -1.0, .06), .011, mat='pine'); [a.tube([(x, -.98, .06), (x + .06 * math.cos(t), -1.06, .06 + .05 * math.sin(t)), (x + .07 * math.cos(t), -1.2, .06 + .05 * math.sin(t))], .012, 'linen', 4) for t in np.arange(0, 6, 1)]
