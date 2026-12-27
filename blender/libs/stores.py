"""Stores and cargo: casks, sacks, crates, chests, rope, shot, powder, hammocks, livestock pens."""
from lib.kit import *
A = Asset
S = dict(solid=True)
C = dict(solid=True, clear=True)
a = A('leaguer', aod=.7, **S); cask(a, 1.6, .52, seg=12)
a = A('butt', aod=.7, **S); cask(a, 1.3, .42, seg=12)
a = A('hogshead', **S); cask(a, 1.0, .36)
a = A('barrel', **S); barrel(a, .85, .3)
a = A('barrel_open_flour', **S); barrel(a, .8, .3, open_='flour'); a.box(.09, .02, .2, .08, .72, 0, 'pine', rx=.4)
a = A('barrel_open_biscuit', **S); barrel(a, .8, .3, open_='biscuit'); [a.cyl(.055, .014, a.r.uniform(-.16, .16), .71 + i * .003, a.r.uniform(-.16, .16), 'biscuit', seg=8, rx=a.r.uniform(-.4, .4), rz=a.r.uniform(-.4, .4)) for i in range(16)]
a = A('barrel_open_apples', **S); barrel(a, .8, .3, open_='dark'); heap(a, 'apple', .2, 18, .69, .048)
a = A('barrel_open_beef', **S); barrel(a, .8, .3, open_='meat'); [a.blob(.1, .12 * math.cos(t), .72, .12 * math.sin(t), 'meat', (1, .5, .8), sub=1) for t in (0, 2, 4)]; a.blob(.07, 0, .75, 0, 'fat', (1, .5, .8), sub=1)
a = A('barrel_water', **S); barrel(a, .8, .3, open_='water'); a.torus(.05, .008, .1, .73, .05, 'copper', 8, 4); a.rod((.12, .72, .05), (.2, .95, .1), .009, mat='copper')
a = A('scuttlebutt', **S); [a.box(.12, .16, .7, s * .32, .08, 0, 'dark') for s in (1, -1)]; a.use(cask, 0, .1, 0, L=1.05, R=.38); a.box(.22, .03, .22, 0, .87, 0, 'dark'); a.use(mug, .02, .885, 0, mat='copper'); a.tube([(.02, .95, 0), (.2, .9, .2), (.25, .7, .37)], .005, 'steel', 4, res=4)
a = A('powder', **S); barrel(a, .56, .2, 'copper', 'pine', seg=12)
a = A('powder_open', **S); barrel(a, .56, .2, 'copper', 'pine', seg=12, open_='coal'); a.use(bowl, 0, .5, 0, r=.07, h=.05, mat='copper')
a = A('barrel_stack', **S); [a.use(barrel, x, 0, z, L=.62, R=.24) for x, z in ((-.26, 0), (.26, 0), (0, .45))]; a.use(barrel, 0, .62, .16, L=.62, R=.24)
a = A('cask_rack', **S)  # small spirit casks on a stillage
for s in (1, -1): a.box(1.7, .1, .1, 0, .3, s * .2, 'dark'); [a.box(.1, .3, .1, x, .15, s * .2, 'dark') for x in (-.75, .75)]
for x in (-.52, 0, .52):
    with a.at(x, .33, 0, ry=pi / 2): cask(a, .62, .23)
    a.cyl(.012, .1, x, .43, .36, 'brass', axis='z', seg=6); a.box(.05, .012, .012, x, .46, .39, 'brass', c=.002)
a.use(bucket, 0, 0, .42, R=.11, H=.2)
a = A('sack', **S); sack(a, lean=.1)
a = A('sacks', **S); [a.use(sack, x, 0, z, ry=r, h=h, lean=l) for x, z, r, h, l in ((-.28, .05, .4, .62, .1), (.26, -.04, 2, .56, .25), (.02, .4, 4, .5, .2))]
a = A('sacks_flat', **S)
for l in range(3):
    for i in range(3 - l): a.use(lsack, (a.r.random() - .5) * .06, l * .25, (i - (2 - l) / 2) * .46, ry=(a.r.random() - .5) * .16, L=.85, r=.18)
a = A('sack_potato', **S); sack(a, .42, .25, tied=False); heap(a, 'potato', .15, 14, .33, .042); [a.ball(.045, .3 + i * .08, .04, .1 - i * .07, 'potato', 7, 5) for i in range(3)]
a = A('sack_pease', **S); sack(a, .42, .25, tied=False); a.ball(.2, 0, .33, 0, 'pease', 12, 5, s=(1, .35, .9)); a.box(.03, .02, .22, .05, .42, 0, 'pine', rx=-.5)
a = A('sack_onion', **S); sack(a, .4, .24, tied=False); heap(a, 'onion', .15, 14, .31, .042)
a = A('chest', **C); chest(a)
a = A('chest_blue', **C); chest(a, paint='blue')
a = A('chest_green', **C); chest(a, .82, .4, .42, paint='green')
a = A('chest_open', **C); chest(a, open_=True); a.use(blanket, -.2, .32, 0, w=.36, d=.34, mat='shirt'); a.use(hat, .2, .36, .02); a.use(book, .2, .36, -.12, ry=.3)
a = A('chest_cards', **C); chest(a); [a.box(.06, .002, .09, a.r.uniform(-.25, .25), .447 + i * .0012, a.r.uniform(-.1, .12), 'paper' if i % 3 else 'red', c=0, ry=a.r.random() * 3) for i in range(12)]; a.use(mug, .32, .445, .1); a.use(mug, -.34, .445, -.08, ry=2)
a = A('officer_trunk', **C); a.box(1.0, .4, .5, 0, .24, 0, 'bleather', c=.03); a.box(1.02, .1, .52, 0, .47, 0, 'bleather', c=.045); [a.box(.04, .54, .53, x, .26, 0, 'brass', c=.003) for x in (-.38, .38)]; [a.ball(.012, x * .06, .42, .255, 'brass', 5, 4) for x in range(-7, 8)]; a.box(.09, .07, .014, 0, .39, .258, 'brass', c=.003); [a.box(.1, .04, .1, x, .02, z, 'dark') for x in (-.4, .4) for z in (-.18, .18)]
a = A('crate', **S); crate(a)
a = A('crate_lemons', **S); crate(a, fill='straw'); heap(a, 'lemon', .2, 22, .3, .04)
a = A('crate_oranges', **S); crate(a, fill='straw'); heap(a, 'fruit', .2, 22, .3, .042)
a = A('crate_cabbage', **S); crate(a, .8, .4, .55, fill='straw'); [a.blob(.125, x, .37 + y, z, 'cabbage', (1, .9, 1), .16, 3, tone=1.05 - y) for x, y, z in ((-.24, 0, .12), (0, 0, .13), (.24, 0, .1), (-.22, 0, -.13), (.02, 0, -.12), (.25, 0, -.13), (-.1, .14, 0), (.13, .14, .01))]
a = A('crate_bottles', **S); crate(a, .62, .24, .42, fill='straw'); [a.use(bottle, -.22 + i * .11, .05, -.12 + j * .12) for i in range(5) for j in range(3)]
a = A('crates', **S); a.use(crate, 0, 0, 0); a.use(crate, .72, 0, .04, ry=.05, w=.6, h=.5, d=.5); a.use(crate, .3, .5, 0, ry=.2, w=.62, h=.34, d=.42)
a = A('candle_box', **S); crate(a, .5, .16, .3, fill='pine'); [a.cyl(.012, .26, -.2 + i * .027, .145, 0, 'tallow', axis='z', seg=5) for i in range(16)]
a = A('basket_bread'); basket(a, handle=True); [a.use(loaf, .1 * math.cos(t), .17, .1 * math.sin(t), ry=t) for t in (0, 2.1, 4.2)]; a.use(loaf, 0, .25, 0)
a = A('basket_apple'); basket(a, fill='apple')
a = A('basket_linen'); basket(a, .32, .3); a.blob(.27, 0, .28, 0, 'linen', (1, .5, 1), .3, 3); a.blob(.12, .1, .38, .06, 'shirt', (1, .4, 1), .3, 3)
a = A('basket_empty'); basket(a, handle=True)
a = A('cheeses', **S); a.use(cheese, 0, 0, 0, r=.17); a.use(cheese, .01, .1, .01, r=.165); a.use(cheese, .3, 0, .12, r=.15); a.use(cheese, 0, .2, 0, r=.14)
# rope, spars, sails
a = A('cable_coil', aod=1.2, **S)
for l in range(4):
    for k in range(5): a.torus(1.0 - k * .165, .082, .015 * math.sin(l + k), .085 + l * .15, .015 * math.cos(l * 2 + k), 'tar', 26, 6)
a.tube([(1.0, .7, 0), (1.05, .78, -.5), (.9, .72, -.95), (.4, .5, -1.25), (.1, .1, -1.6)], .08, 'tar', 6, res=4)
a = A('rope_coil', **S); coil(a, .36, .028, 5, 4)
a = A('rope_coil_tar', **S); coil(a, .32, .032, 4, 5, 'tar')
a = A('rope_coil_s'); coil(a, .24, .018, 5, 1)
a = A('flemish_coil'); [a.torus(.36 - k * .034, .017, 0, .017, 0, 'rope', 22, 4) for k in range(10)]
a = A('rope_reel', **S); [a.cyl(.42, .05, x, .44, 0, 'pine', axis='x', seg=16, c=.008) for x in (-.4, .4)]; a.cyl(.3, .76, 0, .44, 0, 'rope', axis='x', seg=14); [a.torus(.305, .022, -.34 + k * .052, .44, 0, 'rope', 14, 4, axis='x') for k in range(14)]; [a.box(.06, .5, .5, x, .25, 0, 'dark') for x in (-.5, .5)]; a.cyl(.03, 1.1, 0, .44, 0, 'iron', axis='x', seg=8)
a = A('hawser_heap', **S); a.tube([(.6 * math.cos(t * 1.7) * (1 - t * .03), .05 + .02 * t, .42 * math.sin(t * 1.9 + .4)) for t in np.linspace(0, 11, 44)], .045, 'rope', 6)
a = A('sail_bundle', **S); a.blob(1, 0, .3, 0, 'canvas', (1.5, .33, .36), .08, 1.8, flat=-.29, sub=3); [a.torus(.33, .016, x, .3, 0, 'rope', 14, 4, axis='x', s=(1, .98, 1.05)) for x in (-1.0, -.5, 0, .5, 1.0)]
a = A('sail_stack', **S)
for i, (y, z, l) in enumerate(((0, -.42, 1.5), (0, .38, 1.4), (.5, -.03, 1.45))):
    with a.at(.05 * i, y, z): a.blob(1, 0, .29, 0, 'canvas', (l, .31, .37), .09, 1.8, flat=-.28, sub=3, tone=.92 + i * .06); [a.torus(.33, .015, x, .29, 0, 'rope', 12, 4, axis='x', s=(1, .94, 1.08)) for x in (-.9, -.3, .3, .9)]
a = A('canvas_bolts', **S); [roll(a, .75 - .02 * (i % 2), .09, ('canvas', 'canvasd', 'canvas', 'linen', 'canvas')[i], 0, (i // 3) * .16, -.19 + (i % 3) * .19 + (.09 if i > 2 else 0)) for i in range(5)]
a = A('timber', **S); [a.box(3.0, .05, .26, (i % 2) * .1, .03 + i * .056, (i % 3 - 1) * .03, 'pine') for i in range(6)]; [a.box(.12, .05, .4, x, .0, 0, 'dark') for x in (-1, 1)]
a = A('spare_spars', aod=1.2, **S); [a.rod((-3.4, .14 + y, z), (3.4, .14 + y, z), .13, .085, 'pine', 10) for y, z in ((0, -.28), (0, 0), (0, .28), (.23, -.14), (.23, .14))]; [a.tube([(x, .0, -.45), (x, .42, -.3), (x, .5, 0), (x, .42, .3), (x, 0, .45)], .02, 'rope', 5, res=3) for x in (-2, 0, 2)]
a = A('blocks', **S); [a.use(block, x, 0, z, ry=r, size=s, sheaves=n) for x, z, r, s, n in ((0, 0, .2, .3, 2), (.24, .1, 1, .22, 1), (-.22, .12, 2, .26, 2), (.05, .28, .6, .2, 1), (-.12, -.2, 1.4, .22, 1))]; a.use(deadeye, .32, 0, -.14, ry=.6)
a = A('blocks_rack', solid=True); a.box(1.6, 1.7, .04, 0, .95, -.12, 'pine'); [a.box(1.7, .05, .22, 0, y, 0, 'dark') for y in (.12, .66, 1.2, 1.74)]; [a.box(.05, 1.75, .22, x, .875, 0, 'dark') for x in (-.83, .83)]
for y in (.145, .685, 1.225):
    for i in range(7):
        with a.at(-.68 + i * .225, y, .02, ry=a.r.uniform(-.4, .4)): (deadeye(a, .1) if (i + int(y * 9)) % 3 == 0 else block(a, a.r.uniform(.18, .27), 1 + i % 2))
a = A('rope_wall', solid=True); a.box(2.0, .1, .05, 0, 1.75, 0, 'dark'); 
for i in range(7): x = -.87 + i * .29; a.cyl(.02, .14, x, 1.75, .07, 'dark', axis='z', seg=6); a.use(hangcoil, x, 1.76, .09, R=.12 + .02 * (i % 3), r=.015, n=5, mat='tar' if i % 3 == 0 else 'rope', L=1.9 if i % 2 else 1.5)
a = A('tar_barrel', **S); barrel(a, .7, .26, open_='ink'); a.rod((.05, .5, 0), (.18, 1.0, .06), .014, mat='pine'); a.lathe([(0, .7), (.18, .69), (.2, .5)], 10, 0, 0, 0, 'ink')
a = A('paint_pots'); [(a.cyl(.07 + .01 * (i % 2), .13, x, .065, z, 'lead', seg=10), a.cyl(.064, .012, x, .128, z, m, seg=10)) for i, (x, z, m) in enumerate(((0, 0, 'ochre'), (.2, .05, 'slate'), (.09, .2, 'white'), (-.14, .14, 'red')))]; a.rod((.0, .12, 0), (.1, .3, -.05), .008, mat='pine'); a.cyl(.016, .06, -.01, .11, .005, 'hair', seg=6)
# ordnance stores
a = A('shot_garland'); a.box(1.5, .1, .2, 0, .05, 0, 'dark'); [shot(a, .078, -.62 + k * .178, .055) for k in range(8)]
a = A('shot_garland_12'); a.box(1.5, .08, .16, 0, .04, 0, 'dark'); [shot(a, .056, -.66 + k * .132, .045) for k in range(11)]
a = A('shot_pile', **S); a.box(.72, .06, .72, 0, .03, 0, 'dark'); a.use(shotpile, 0, .05, 0)
a = A('shot_locker', **S); [boarding(a, 1.5, .8, .06, 0, .4, z, 'oak', 5, ry=r) for z, r in ((.45, 0), (-.45, pi))]; [a.box(.06, .8, .9, x, .4, 0, 'oak') for x in (-.75, 0, .75)]; [shot(a, .08, -.63 + i * .165 + (.08 if j % 2 else 0), .62 + .02 * ((i + j) % 3), -.33 + j * .165) for i in range(8) for j in range(5)]
a = A('grape_shot'); 
for x in (0, .24, .46): 
    a.cyl(.09, .02, x, .01, 0, 'iron', seg=10); a.cyl(.012, .26, x, .13, 0, 'iron', seg=6)
    for l in range(3): [a.ball(.034, x + .052 * math.cos(t), .05 + l * .07, .052 * math.sin(t), 'iron', 6, 5) for t in (0, 1.57, 3.14, 4.71)]
    a.tube([(x + .085 * math.cos(t), .02 + t * .011, .085 * math.sin(t)) for t in np.linspace(0, 19, 40)], .005, 'rope', 3)
a = A('bar_shot'); [(a.cyl(.02, .3, 0, .055, z, 'iron', axis='x', seg=6), a.ball(.055, -.17, .055, z, 'iron', 8, 6), a.ball(.055, .17, .055, z, 'iron', 8, 6)) for z in (0, .14, .28)]
a = A('cartridge_rack', **S); a.box(.36, 1.6, .05, 0, .8, -.85, 'pine'); a.box(.36, 1.6, .05, 0, .8, .85, 'pine'); a.box(.03, 1.6, 1.7, -.17, .8, 0, 'pine')
for y in (.1, .47, .84, 1.21, 1.58): a.box(.36, .035, 1.7, 0, y, 0, 'pine')
for y in (.12, .49, .86, 1.23): [a.lathe([(0, 0), (.066, .01), (.07, .24), (.02, .29), (.035, .31), (0, .31)], 8, .04, y, -.72 + k * .16, 'linen' if y > .2 else 'burlap') for k in range(10)]
a = A('cartridge_box'); a.lathe([(0, 0), (.1, 0), (.103, .008), (.1, .02), (.1, .37)], 14, mat='leather', smooth=40); a.lathe([(.102, .355), (.108, .358), (.108, .43), (.1, .442), (0, .446)], 14, mat='leather', smooth=40, tone=1.08); [a.torus(.1015, .003, 0, y, 0, 'leather', 14, 5, tone=.6) for y in (.03, .33)]; a.tube([(.112, .3, 0), (.115, .42, 0), (.07, .53, 0), (0, .56, 0), (-.07, .53, 0), (-.115, .42, 0), (-.112, .3, 0)], .008, 'rope', 6, res=3)
a = A('match_tub'); tub(a, .22, .3, 'soil'); [a.tube([(.2 * math.cos(t), .32, .2 * math.sin(t)), (.1 * math.cos(t), .34, .1 * math.sin(t)), (0, .24, 0)], .008, 'rope', 4, res=3) for t in (0, 1.6, 3.1, 4.7)]
a = A('gun_tools', hangable=True)  # rammer, sponge, worm, handspikes: on beckets along the deckhead (y=0), along z
for i, k in enumerate(('ram', 'sponge', 'worm', 'spike', 'spike')):
    x = (i - 2) * .11
    if k == 'spike': a.rod((x, -.06, -.8), (x, -.06, .8), .018, .032, 'pine', 6)
    else:
        a.rod((x, -.06, -1.45), (x, -.06, 1.35), .017, mat='pine', seg=6)
        if k == 'ram': a.cyl(.06, .16, x, -.06, 1.4, 'elm', axis='z', seg=10)
        if k == 'sponge': a.cyl(.062, .3, x, -.06, 1.4, 'fur', axis='z', seg=10, tone=.7)
        if k == 'worm': a.tube([(x + .035 * math.cos(t), -.06 + .035 * math.sin(t), 1.35 + t * .012) for t in np.linspace(0, 12, 20)], .008, 'iron', 4)
for z in (-.7, .7): a.tube([(-.3, 0, z), (-.29, -.1, z), (0, -.12, z), (.29, -.1, z), (.3, 0, z)], .009, 'rope', 4)
# weapons racks
a = A('musket_rack', **S); a.box(1.5, .1, .3, 0, .05, 0, 'dark'); a.box(1.5, .06, .1, 0, 1.0, -.06, 'dark'); [a.box(.07, 1.3, .1, x, .65, -.1, 'dark') for x in (-.74, .74)]
for i in range(9): 
    with a.at(-.62 + i * .155, .1, .06, rx=-.09, ry=pi / 2): musket(a, i % 2 == 0)
a = A('cutlass_rack', **S); a.box(1.3, .12, .07, 0, 1.25, 0, 'dark'); a.box(1.3, .1, .07, 0, .6, 0, 'dark'); [a.box(.07, 1.35, .07, x, .68, -.02, 'dark') for x in (-.62, .62)]
for i in range(9): 
    with a.at(-.52 + i * .13, 1.32, .07, rz=pi, ry=pi / 2): cutlass(a)
a = A('pike_rack', **S); [a.box(.5, .06, .5, 0, y, 0, 'dark') for y in (.03, 1.1)]; [a.use(pike, .15 * math.cos(t) * r, .04, .15 * math.sin(t) * r) for r in (.6, 1.2) for t in np.arange(0, 6.2, 1.05 if r > 1 else 2.1)]; [a.box(.05, 1.1, .05, x, .55, z, 'dark') for x in (-.22, .22) for z in (-.22, .22)]
a = A('pistol_board'); boarding(a, 1.2, .7, .03, 0, .35, 0, 'oak', 5); 
for i in range(3):
    for j in range(3): 
        with a.at(-.42 + i * .4, .13 + j * .22, .035): pistol(a)
# pens and coops
a = A('coop', **S)
for y in (.05, .62): a.box(1.5, .05, .62, 0, y, 0, 'pine')
a.box(1.5, .55, .03, 0, .34, -.3, 'pine'); [a.box(.05, .6, .62, x, .33, 0, 'pine') for x in (-.74, 0, .74)]; [a.box(.022, .54, .022, -.7 + k * .1, .33, .3, 'pine', c=.003) for k in range(15)]; a.box(1.4, .03, .5, 0, .09, 0, 'hay'); a.box(1.3, .05, .08, 0, .12, .36, 'dark')
a = A('sty', **S)
for z in (.75, -.75):
    for y in (.2, .45, .7): a.box(2.0, .14, .035, 0, y, z, 'old')
for x in (1.0, -1.0):
    for y in (.2, .45, .7): a.box(.035, .14, 1.5, x, y, 0, 'old')
    for z in (.72, -.72): a.box(.09, .85, .09, x, .43, z, 'dark')
a.box(1.95, .05, 1.45, 0, .03, 0, 'hay'); [a.blob(.2, a.r.uniform(-.75, .75), .06, a.r.uniform(-.5, .5), 'hay', (1, .3, 1), .3, 3) for _ in range(7)]; [a.rod((x, .07, z), (x + .13 * math.cos(q), .1, z + .13 * math.sin(q)), .004, mat='hay', seg=3, tone=.7 + .1 * (k % 7)) for k in range(70) for x, z, q in ((a.r.uniform(-.85, .85), a.r.uniform(-.6, .6), a.r.random() * 6),)]; a.box(.6, .16, .22, .55, .12, .56, 'dark'); a.box(.52, .02, .15, .55, .2, .56, 'water')
def swell(vs, ns): return np.array([(.012 * noise.noise(Vector(p) * 6) + .008 * noise.noise(Vector(p) * 21)) * (0 if p[1] < .03 else 1) - .018 * max(math.exp(-((p[0] - .25) / .03) ** 2), math.exp(-((p[0] + .25) / .03) ** 2)) for p in vs])
swell.key = 'bale'
a = A('hay_bale', **S); a.garment(lambda t: t.box(.9, .4, .5, 0, .21, 0, 'hay', c=.05), 'hay', .026, .4, 2, swell, tone=1); [a.tube([(x, .425, -.2), (x, .43, .2), (x, .36, .262), (x, .06, .262), (x, .004, .2), (x, .004, -.2), (x, .06, -.262), (x, .36, -.262)], .011, 'rope', 6, closed=True) for x in (-.25, .25)]; [a.rod((x, y, s * .235), (x + a.r.uniform(-.09, .09), y + a.r.uniform(-.05, .05), s * a.r.uniform(.262, .285)), .004, mat='hay', seg=3, tone=a.r.uniform(.7, 1.3)) for s in (1, -1) for x, y in ((a.r.uniform(-.4, .4), a.r.uniform(.06, .36)) for _ in range(16))]; [a.rod((a.r.uniform(-.4, .4), .4, a.r.uniform(-.2, .2)), (a.r.uniform(-.5, .5), .48, a.r.uniform(-.3, .3)), .005, mat='hay', seg=3) for _ in range(14)]
# pumps
a = A('pump_case', **S); a.box(.42, 1.15, .42, 0, .575, 0, 'oak', c=.05); [a.box(.45, .05, .45, 0, y, 0, 'iron', c=.05) for y in (.2, .95)]; a.box(.5, .08, .5, 0, 1.17, 0, 'dark'); a.torus(.2, .025, 0, 1.3, 0, 'iron', 12, 5, axis='z'); [a.cyl(.05, .02, .2 * math.cos(t), 1.3 + .2 * math.sin(t), 0, 'leather', axis='z', seg=8) for t in np.arange(0, 6.2, .9)]
a = A('pump_winch', **S)
for z in (-2.2, 0, 2.2): a.box(.12, 1.25, .14, 0, .62, z, 'dark'); a.box(.3, .08, .3, 0, .04, z, 'dark')
a.cyl(.035, 4.6, 0, 1.15, 0, 'ironw', axis='z', seg=8)
for z, s in ((-1.1, 1), (1.1, -1)): [a.box(.05, .36, .03, 0, 1.15 + s * .17, z + d, 'iron') for d in (-.6, .6)]; a.cyl(.03, 1.2, 0, 1.15 + s * .33, z, 'pine', axis='z', seg=8)
a = A('pump_dale', **S); a.box(.3, .04, 2.6, 0, .3, 0, 'pine'); [a.box(.035, .22, 2.6, x, .4, 0, 'pine') for x in (-.15, .15)]; [a.box(.36, .3, .08, 0, .15, z, 'dark') for z in (-1, 1)]
for n_ in ('bitts', 'bitts_after'):  # (the after pair, where no cable is turned up)
    a = A(n_, aod=1.4, **S); [a.box(.46, 1.52, .46, 0, .76, z, 'oak', c=.04) for z in (-1.1, 1.1)]; a.box(.42, .42, 3.7, .1, 1.05, 0, 'oak', c=.04); n_ == 'bitts' and [a.torus(.33, .085, 0, .95 + k * .17, s * 1.1, 'tar', 14, 6) for k in range(3) for s in (1, -1)]; [a.extrude([(0, 0), (.9 if n_ == 'bitts' else .6, 0), (0, .9)], .3, .22, .0, z, 'oak', c=.03) for z in (-1.1, 1.1)]
# hammocks
def hammock(a, body='canvas', full=True):
    n = 17; rings = []
    for i in range(n):
        t = i / (n - 1) * 2 - 1; w = .30 * (1 - abs(t) ** 2.6) ** .7 + .03; y = -.38 + .14 * t * t; d = (.15 if full else .05) * (1 - abs(t) ** 2.4) + .025
        rings.append([(t * .98, y - d * math.sin(q) * (1 if math.sin(q) > 0 else .75), w * math.cos(q) * .8) for q in np.linspace(0, TAU, 18, endpoint=False)])
    a.loft([[(x, y + .012 * noise.noise(Vector((x * 5, z * 9, 1))) + .007 * math.sin(z * 60) * abs(x) ** 3, z) for x, y, z in r] for r in rings], body, tone=1)
    for s in (1, -1): [a.rod((s * .965, -.235, k * .008), (s * 1.2, -.02, k * .001), .0032, mat='rope', seg=3, caps=False) for k in range(-4, 5)]; a.torus(.03, .006, s * 1.2, -.02, 0, 'iron', 6, 3, axis='z')
a = A('hammock', HANG, clear=True); hammock(a)
a = A('hammock_roll', FREE, clear=True); bundle(a, .95, .13)
a = A('hammock_rolls', **C); [a.use(bundle, 0, y, z, L=.95, r=.13) for y, z in ((0, -.28), (0, 0), (0, .28), (.23, -.14), (.23, .14), (.46, 0))]
# manger board for the bow, wheelbarrow-like odds
a = A('ballast_pigs', **S); [a.box(.9, .13, .14, (k % 2) * .05, .07 + (k // 4) * .14, -.25 + (k % 4) * .165, 'rust') for k in range(8)]
a = A('coal_heap', **S); [a.blob(a.r.uniform(.05, .1), a.r.uniform(-.4, .4), .05 + .16 * a.r.random(), a.r.uniform(-.3, .3), 'coal', amp=.4, freq=3, sub=1) for _ in range(34)]; a.box(1.0, .22, .04, 0, .11, .38, 'old'); a.box(.04, .22, .76, .5, .11, 0, 'old'); a.box(.04, .22, .76, -.5, .11, 0, 'old')
a = A('firewood', **S); 
for k in range(27):  # cleft billets: bark on the round, pale wood on the split
    x, y, t = -.42 + (k % 7) * .14 + (.07 if (k // 7) % 2 else 0), .055 + (k // 7) * .1, a.r.random() * 6; R = a.r.uniform(.056, .068); L = .55 * a.r.uniform(.9, 1); arc = (TAU, pi, pi * .62)[k % 3]; q = [(R * math.cos(u), R * math.sin(u)) for u in np.linspace(0, arc, 12, endpoint=arc < 6)]; q = q if arc > 6 else q + ([(0, 0)] if arc < 3 else []); cx, cy = np.mean(q, 0)
    with a.at(x, y, 0, rz=t): p = [(u - cx, v - cy) for u, v in q]; n = len(p); a.part([(u, v, s * L / 2) for s in (-1, 1) for u, v in p], [[i, (i + 1) % n, n + (i + 1) % n, n + i] for i in range(n)], 'elm' if arc > 4 else 'pine', smooth=40, tone=a.r.uniform(.6, .9) if arc > 4 else a.r.uniform(.8, 1.05)); [a.part([(u, v, s * L / 2) for u, v in p], [list(range(n)) if s > 0 else list(range(n))[::-1]], 'pine', tone=a.r.uniform(.85, 1.1)) for s in (1, -1)]; arc < 4 and a.part([(u * 1.03, v * 1.03, s * L * .499) for s in (-1, 1) for u, v in p[:12]], [[i, i + 1, 13 + i, 12 + i] for i in range(11)], 'dark', smooth=60)
