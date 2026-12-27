"""Working gear that joins one part of the ship to another: the tiller ropes from the wheel, the messenger that brings in the
cable, the pump for sea water; and outside her, scuppers, boomkins and what the anchors need. Modelled in place, a piece for each deck, so that peeling a deck takes its own piece with it."""
from lib.kit import *
from lib.ship import *
FOOT = C.get('BEAM_FOOT', {'middle': .43})  # how far the beams reach below their deck
ip = dict(inplace=True, aod=.8)
def fl(n, x, z=0):
    """A deck with its round-up, as floor() in src/stage.js has it."""
    y = deckY(n, x); w = max(.5, halfBreadth(x, y + .25) - .1); return y + .1 * (1 - min(1, (z / w) ** 2))
def block(a, p, d, up=(0, 1, 0), s=1):
    """A single block at p, its length along d, seen on its broad side from across `up`."""
    d = Vector(d).normalized(); n = Vector(up).cross(d).normalized(); u = d.cross(n); m = Matrix((d, u, n)).transposed().to_4x4(); m.translation = Vector(p)
    with a.mat(m):
        for q in (1, -1): a.extrude([(-.13 * s, 0), (-.09 * s, .075 * s), (0, .1 * s), (.09 * s, .075 * s), (.13 * s, 0), (.09 * s, -.075 * s), (0, -.1 * s), (-.09 * s, -.075 * s)], .028 * s, 0, 0, q * .042 * s, 'elm', c=.008 * s)
        a.cyl(.07 * s, .05 * s, 0, 0, 0, 'brass', axis='z', seg=14); a.cyl(.014 * s, .13 * s, 0, 0, 0, 'iron', axis='z', seg=8)

# --- the tiller ropes: from the barrel of the wheel straight down through two decks, then under the beams of the middle deck out to
# the ends of the sweep, where they turn in to the tiller (that last part moves: src/steering.js). The way they were led in her is assumed.
WX, WZ, TR = C['WHEEL_ROPES']['x'], C['WHEEL_ROPES']['z'], .02  # (under the wheel; see its model in deck.py)
for name, lo, hi in (('upper', 'upper', 'qd'), ('middle', 'middle', 'upper')):
    a = Asset(f'wheel_ropes_{name}', FREE, **ip)
    for s in (1, -1):
        a.rod((WX, fl(lo, WX) - .02, s * WZ), (WX, fl(hi, WX) + .03, s * WZ), TR, mat='rope', seg=8)
        a.lathe([(.03, 0), (.065, 0), (.06, .03), (.03, .035)], 12, WX, fl(lo, WX) - .004, s * WZ, 'lead')  # a lead collar where each goes through the deck
a = Asset('wheel_ropes_lower', FREE, **ip); SG = C['STEER']
def under(x, z): return fl('middle', x, z) - FOOT['middle'] - .04
for s in (1, -1):
    y0 = under(WX, WZ); T_, U_ = (tillerAt(SG['rope'] + o, -s * SG['block']) for o in (0, .14)); TX, TZ = U_.x, abs(U_.z)  # where they leave the sweep, and come off the sheave there
    way = [(lerp(WX - .12, TX + .7, t), lerp(WZ + .08, TZ - .55, t)) for t in np.linspace(0, 1, 11)]; bow = [tillerAt(SG['rope'] + .07 - .07 * math.cos(q), -s * (SG['block'] + .075 * math.sin(q) / 7)) for q in np.linspace(0, pi, 7)]
    a.tube([(WX, fl('middle', WX) + .03, s * WZ), (WX, y0 + .16, s * WZ), (WX - .03, y0 + .03, s * (WZ + .02))] + [(x, min(under(x, z), lerp(under(x, z), U_.y, max(0, 1 - (x - TX) / 1.6))), s * z) for x, z in way] + bow[::-1], TR, 'rope', 7, res=2)
    d = Vector((way[1][0] - way[0][0], 0, s * (way[1][1] - way[0][1])))
    block(a, (WX - .05, y0 + .06, s * (WZ + .02)), d); a.rod((WX - .05, y0 + .14, s * (WZ + .02)), (WX - .05, fl('middle', WX) - .08, s * (WZ + .02)), .014, mat='iron', seg=8)
    m = (T_ + U_) / 2; e = tillerAt(7.06, -s * (SG['block'] + .02)) - tillerAt(7.06, -s * SG['block']); block(a, m, e, up=(-e.z, 0, e.x)); a.rod((m.x, m.y - .07, m.z), (m.x, fl('middle', m.x, m.z) - .085, m.z), .018, mat='iron', seg=8)  # the sheave lies flat, on a bolt from the deck above

# --- the elm-tree pump, by the after pumps: a bored trunk from the lower deck to the ship's bottom, that lifts clean sea water to wash
# the decks (the chain pumps clear the well). One is on her lower deck today; where it drew from is general practice.
EX, EZ = C['ELM_PUMP']['x'], C['ELM_PUMP']['z']
a = Asset('elm_pump', FREE, **ip); y = fl('lower', EX, EZ)
a.cyl(.185, 1.12 + .14, EX, y + .49, EZ, 'elm', seg=8); a.cyl(.25, .07, EX, y + .03, EZ, 'oak', seg=8, c=.012)
for h in (.2, .62, 1.05): a.cyl(.197, .05, EX, y + h, EZ, 'iron', seg=8)
a.cyl(.115, .012, EX, y + 1.122, EZ, 'ink', seg=16)
with a.at(EX, y + .82, EZ, ry=pi / 2): a.box(.34, .12, .13, .3, 0, 0, 'elm', c=.012); a.box(.02, .07, .08, .472, .0, 0, 'ink', c=.002)  # its spout, toward the middle line
for q in (1, -1): a.box(.05, .5, .02, EX + .14, y + 1.27, EZ + q * .05, 'iron', c=.004)  # the fork that carries the brake
a.cyl(.016, .15, EX + .14, y + 1.46, EZ, 'iron', axis='z', seg=10)
a.beam((EX + .24, y + 1.5, EZ), (EX - .95, y + 1.3, EZ), .05, .07, 'oak', c=.012)
a.rod((EX, y + 1.46, EZ), (EX, y + 1.0, EZ), .014, mat='iron', seg=8)
a = Asset('elm_pump_orlop', FREE, **ip); y0, y1 = fl('orlop', EX) - .06, fl('lower', EX, EZ) - .142; a.cyl(.15, y1 - y0, EX, (y0 + y1) / 2, EZ, 'elm', seg=8)
a.cyl(.165, .05, EX, fl('orlop', EX) + .9, EZ, 'iron', seg=8)
low = KEEL
while halfBreadth(EX, low) < abs(EZ) + .1: low += .01
a = Asset('elm_pump_hold', FREE, **ip); top = fl('orlop', EX) - .062; a.cyl(.13, top - low, EX, (top + low) / 2, EZ, 'elm', seg=8)
for h in (-2.4, -3.8, -5.0): a.cyl(.145, .05, EX, h, EZ, 'iron', seg=8)

# --- the messenger: an endless rope from the main capstan forward along both sides of the lower deck and round two rollers abaft the
# foremast. The cable is too thick to go round a capstan, so it is nipped to this and comes in with it, a boy walking with each nipper.
R = .05; CX = dict(C['CAPSTANS'])['main']; CR = .62 * .9
a = Asset('messenger', FREE, **ip); BX = 22.02; ends = {}
for s in (1, -1):
    near = 1.9 if s > 0 else 2.1  # close along the cable on the side that is riding
    way = [(-3.0, 2.44), (-2.0, 2.61), (-.2, 2.61), (2, 2.5), (6, 2.5), (10, 2.5), (13.2, 2.5), (14.6, 2.3), (15.8, near), (17.6, near), (19.4, near), (20.3, 2.1), (21.2, 2.12)]
    h = lambda x, z, up=0: fl('lower', x, z) + R + .006 + up
    pts = [(CX - CR * .8, h(CX, CR, .47), s * CR * .6), (CX - CR * .42, h(CX, CR, .47), s * CR * .91), (CX, h(CX, CR, .46), s * CR), (CX + .5, h(CX, CR, .43), s * (CR + .05)), (CX + 1.6, h(CX + 1.6, 1.5, .16), s * 1.2), (CX + 2.7, h(CX + 2.7, 2.1, .03), s * 2.0), (-7, h(-7, 2.4), s * 2.4)] + [(x, h(x, z), s * z) for x, z in way] + [(BX - .1, h(BX, 2.1, .22), s * 2.12), (BX + .1, h(BX, 2.0, .25), s * 2.03)]
    ends[s] = pts
a.tube(ends[1] + [(BX + .165, h(BX, 1.8, .25), 1.85), (BX + .165, h(BX, 0, .22), 0), (BX + .165, h(BX, 1.8, .25), -1.85)] + ends[-1][::-1], R, 'rope', 9, res=3)
for s in (1, -1):  # the rollers, on their pins
    y = fl('lower', BX, 1.97); a.lathe([(.12, .03), (.12, .08), (.085, .14), (.075, .28), (.085, .42), (.12, .48), (.12, .53)], 14, BX, y, s * 1.94, 'elm'); a.cyl(.16, .035, BX, y + .015, s * 1.94, 'iron', seg=18); a.cyl(.025, .1, BX, y + .57, s * 1.94, 'iron', seg=10)
for x in (15.9, 16.9, 17.9, 18.9):  # nippers: a few turns round both, the tail left for the boy's hand
    y = fl('lower', x, 1.8) + .094; cz, w = 1.79, .22
    for k in range(3): a.tube([(x + k * .036, y + .1 * math.sin(t), cz + w * math.cos(t)) for t in np.linspace(0, 2 * pi, 15)[:-1]], .013, 'tar', 5, closed=True)
    a.tube([(x + .08, y + .1, cz + .1), (x + .16, y + .05, cz + .22), (x + .3, y - .06, cz + .33), (x + .52, y - .068, cz + .3)], .013, 'tar', 5, res=3)

# --- outside: the scuppers, lead pipes through her side at each gun deck, just over their stains in the paint
def outward(x, h):
    """Square to her side, for a thing upon it to starboard."""
    e = .05; dx = (halfBreadth(x + e, h) - halfBreadth(x - e, h)) / (2 * e); dy = (halfBreadth(x, h + e) - halfBreadth(x, h - e)) / (2 * e); return V(-dx, -dy, 1).normalized()
def turned_to(p, n, s):
    """Axes at p whose y points out from the side s."""
    p, n = V(p[0], p[1], s * p[2]), V(n.x, n.y, s * n.z); return Matrix.Translation(p) @ V(0, 1, 0).rotation_difference(n).to_matrix().to_4x4()
WALES = ((2.53, 3.22, .08), (4.54, 5.31, .07), (.6, 1.1, .09))  # as in hull.py: from, to (over the sheer) and thickness
def proud(h, x): return max([t for a_, b_, t in WALES if a_ - .02 < h - sheer(x) < b_ + .02], default=0)
a = Asset('hull_scuppers', FREE, inplace=True, ao=False)
for d, xs in C['SCUPPERS'].items():
    for x in xs:
        h = DECK[d] - .05 + sheer(x); z = halfBreadth(x, h) + proud(h, x)
        for s in (1, -1):
            with a.mat(turned_to((x, h, z), outward(x, h), s)):
                a.lathe([(.058, -.03), (.058, .035), (.072, .04), (.08, .014), (.122, .01), (.128, -.03)], 16, mat='lead', smooth=40); a.cyl(.06, .02, 0, -.006, 0, 'ink', seg=16)

# --- the boomkins: a spar each side, its heel at the knighthead, out over the head rail, bowsed down against the pull of the tack
BK = C['BOOMKIN']; a = Asset('boomkins', FREE, **ip)
for s in (1, -1):
    p, q = (V(k[0], k[1], s * k[2]) for k in (BK['heel'], BK['end'])); d = (q - p).normalized(); L = (q - p).length; up = V(0, 1, 0); mid = lambda t, k=0: p.lerp(q, t) + up * (.16 * 4 * t * (1 - t) + k)  # bending down a little toward its end
    a.tube([mid(t) for t in np.linspace(0, 1, 9)], [lerp(.15, .1, t) for t in np.linspace(0, 1, 9)], 'slate', 12)
    with a.mat(Matrix.Translation(q - d * .14) @ V(0, 1, 0).rotation_difference(d).to_matrix().to_4x4()): a.lathe([(.1, -.05), (.125, -.04), (.125, .04), (.1, .05)], 14, mat='iron')
    with a.mat(Matrix.Translation(p + d * .3) @ V(0, 1, 0).rotation_difference(d).to_matrix().to_4x4()): a.lathe([(.14, -.05), (.17, -.04), (.17, .04), (.14, .05)], 14, mat='iron')
    a.box(.22, .5, .34, p.x - .16, p.y, p.z, 'slate', c=.03)  # the chock its heel is stepped in
    block(a, q - d * .14 + V(0, .24, 0), (0, 1, .2 * s), up=(1, 0, 0), s=1.35)
    for x, y in ((28.6, 4.3), (27.2, 4.1)):  # its shrouds, to eyebolts in the bow
        z = halfBreadth(x, y); e = V(x, y, s * (z + .1)); a.rod(q - d * .14 + V(0, -.11, 0), e, .025, mat='tar', seg=7); a.torus(.06, .018, *e, 'iron', 14, 7); a.rod(e, V(x, y, s * (z - .05)), .03, mat='iron', seg=8)

# --- the anchor linings: planks up and down over the wales, where the flukes of the bowers would tear her side as they come up
a = Asset('anchor_linings', FREE, **ip); X0, X1, N_ = 23.02, 25.1, 8; LO, HI, TH = 2.62, 7.45, .1
for i in range(N_):
    u0, u1 = X0 + (X1 - X0) * i / N_ + .004, X0 + (X1 - X0) * (i + 1) / N_ - .004
    marks = sorted({LO, HI, *[b_ + sheer(24) for B_ in C['BANDS'] for b_ in B_ if LO < b_ + sheer(24) < HI]})
    um = (u0 + u1) / 2; gaps = [(p_['y'] - p_['tier']['h'] / 2 - .06, p_['y'] + p_['tier']['h'] * 1.5 + .1) for p_ in portList() if abs(p_['x'] - um) < p_['tier']['w'] / 2 + .2]  # (none over a port, nor where its lid hangs)
    marks = sorted(set(marks) | {min(HI, max(LO, v_)) for g_ in gaps for v_ in g_})
    for lo, hi in zip(marks[:-1], marks[1:]):
        if hi - lo < .1 or any(a_ < (lo + hi) / 2 < b_ for a_, b_ in gaps): continue
        tone = 'ochre' if any(p_ < (lo + hi) / 2 - sheer(24) < q_ for p_, q_ in C['BANDS']) else 'slate'; ys = np.linspace(lo, hi, 5)
        for s in (1, -1):
            f = lambda x, y, o: (x, y, s * (halfBreadth(x, y) + o)); th = lambda y: TH if LO + .12 < y < HI - .12 else TH * .55
            a.loft([[f(u0, y, -.04), f(u1, y, -.04), f(u1, y, th(y)), f(u0, y, th(y))][::s] for y in ys], tone, smooth=20)

# --- the fish davit, rigged while she rides to her anchor: it swings the flukes up and in when the ring is at the cathead
a = Asset('fish_davit', FREE, **ip); FX = 22.45; fy = railTop(FX) - .8; fz = halfBreadth(FX, fy)
p, q = V(FX, fy, fz + .12), V(FX + .1, fy + 3.0, fz + 3.0); d = (q - p).normalized(); a.beam(p, q, .24, .24, 'oak', c=.02)
a.box(.42, .34, .26, FX, fy - .06, fz + .1, 'iron', c=.02)
for t in (.12, .55, .93): m = p.lerp(q, t); a.beam(m - d * .03, m + d * .03, .27, .27, 'iron', c=.01)
h_ = q - d * .16
for x in (FX - 2.4, FX + 1.9): e = V(x, railTop(x) + .07, halfBreadth(x, railTop(x)) - .1); a.rod(h_ + V(0, .1, 0), e, .02, mat='rope', seg=7)  # guys
up_, dn = h_ + V(0, -.3, .02), h_ + V(0, -2.5, .02)
block(a, up_, (0, 1, 0), up=(1, 0, 0), s=1.7); block(a, dn, (0, 1, 0), up=(1, 0, 0), s=1.7)
for o in (-.1, 0, .1): a.rod(up_ + V(0, -.1, o), dn + V(0, .1, o), .016, mat='rope', seg=6)
a.tube([dn + V(0, -.2, 0), dn + V(0, -.5, 0), dn + V(0, -.72, .1), dn + V(0, -.74, .26), dn + V(0, -.58, .34), dn + V(0, -.44, .32)], [.035, .04, .05, .045, .035, .015], 'iron', 9, res=3)  # the fish hook
e = V(FX - .5, railTop(FX - .5) + .07, halfBreadth(FX - .5, railTop(FX - .5)) - .1); a.rod(up_ + V(0, -.05, -.12), e, .016, mat='rope', seg=6)  # the fall, in over the rail

# --- the bitts at the masts: two posts through the deck and a crosspiece, where the topsail sheets are belayed, their sheaves in the feet
a = Asset('mast_bitts', solid=True)
for s in (1, -1):
    a.box(.24, 1.12, .24, 0, .56, s * .62, 'oak', c=.02); a.box(.3, .1, .3, 0, 1.14, s * .62, 'oak', c=.03); a.box(.12, .22, .06, .1, .3, s * .62, 'ink', c=.004); a.cyl(.1, .05, .09, .3, s * .62, 'brass', axis='z', seg=14)
    a.extrude([(-.36, 0), (-.1, 0), (-.1, .55)], .16, 0, 0, s * .62, 'oak', c=.015)  # a standard abaft each
    for k in range(3): a.torus(.185, .024, 0, .84 + k * .045, s * .62, 'rope', 20, 6)
a.box(.2, .2, 1.95, .1, .72, 0, 'oak', c=.02)
for z in (-.3, 0, .3): a.lathe([(.014, -.2), (.02, 0), (.026, .06), (.018, .13), (.024, .16), (0, .18)], 8, .1, .86, z, 'elm')
for z in (-.3, .3): a.use(hangcoil, .22, .84, z, ry=pi / 2, R=.13, r=.013, n=4, L=1.4)

# --- the windsails: canvas trunks that lead fresh air down the main hatch, their mouths spread to the wind, ahead. A piece for each deck.
WS = ((1.0, -.62, 2.15), (1.0, .62, 4.25)); WR = .29  # x, z and how far down each goes; see src/hoist.js
def trunk(a, x, z, y0, y1):
    n = max(3, int((y1 - y0) / .16)); hoop = lambda y: .93 + .07 * abs(math.cos((y - 2.15) / .9 * pi)) ** .5
    a.loft([[(x + WR * hoop(y) * (1 + .03 * math.sin(3 * t + y * 4)) * math.cos(t), y, z + WR * hoop(y) * (1 + .03 * math.sin(3 * t + y * 4)) * math.sin(t)) for t in np.linspace(0, TAU, 20, endpoint=False)][::-1] for y in np.linspace(y0, y1, n)], 'canvas', caps=True, smooth=70)
    y = 2.15 + .9 * math.ceil((y0 - 2.15) / .9)
    while y < y1 - .05: a.torus(WR * 1.0, .014, x, y, z, 'rope', 22, 6); y += .9
for name, lo, hi in (('lower', 1.0, 3.12), ('middle', 3.12, 5.22), ('upper', 5.22, 7.3)):
    a = Asset(f'windsail_{name}', FREE, inplace=True, aod=.6)
    for x, z, foot in WS:
        if foot < hi - .1: trunk(a, x, z, max(lo, foot), hi)
a = Asset('windsail_head', FREE, inplace=True, aod=.6)
for x, z, _ in WS:
    trunk(a, x, z, 7.3, 9.6)
    top = 12.3
    # the head: the after half of the trunk runs on up as a hood, and a wing on each side is stretched forward and out to catch the air
    sheet = lambda o: (lambda i, j: (lambda t, h: V(x + (WR + o) * math.cos(t) * (1 - .75 * max(0, h - .75) / .25) + .8 * (abs(t - pi) / (pi * .5)) ** 2 * math.sin(min(1, h / .55) * pi / 2) * (1 - max(0, h - .6) / .4 * .8), 9.58 + (top - 9.58) * h, z + (WR + o + .3 * (abs(t - pi) / (pi * .5)) ** 2 * math.sin(min(1, h / .55) * pi / 2)) * math.sin(t) * (1 - .8 * max(0, h - .75) / .25)))(pi * (.5 + i / 16), j / 14))
    a.slab(17, 15, sheet(-.006), sheet(.006), 'canvas', smooth=70)
    for e in (0, 16): a.tube([sheet(0)(e, j) for j in range(15)], .014, 'rope', 6)
    a.torus(.05, .012, x - .04, top + .03, z, 'iron', 12, 6, axis='z')
