"""Working gear that joins one part of the ship to another: the tiller ropes from the wheel, the messenger that brings in the
cable, the pump for sea water. Modelled in place, a piece for each deck, so that peeling a deck takes its own piece with it."""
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
# the sides, where the ropes already on the tiller (structure.py) meet them. The way they were led in her is assumed.
WX, WZ, TR = C['WHEEL_ROPES']['x'], C['WHEEL_ROPES']['z'], .02  # (under the wheel; see its model in deck.py)
for name, lo, hi in (('upper', 'upper', 'qd'), ('middle', 'middle', 'upper')):
    a = Asset(f'wheel_ropes_{name}', FREE, **ip)
    for s in (1, -1):
        a.rod((WX, fl(lo, WX) - .02, s * WZ), (WX, fl(hi, WX) + .03, s * WZ), TR, mat='rope', seg=8)
        a.lathe([(.03, 0), (.065, 0), (.06, .03), (.03, .035)], 12, WX, fl(lo, WX) - .004, s * WZ, 'lead')  # a lead collar where each goes through the deck
a = Asset('wheel_ropes_lower', FREE, **ip); TX, TZ, TY = -20.8, 4.6, deckY('middle', -24) - .5
def under(x, z): return fl('middle', x, z) - FOOT['middle'] - .04
for s in (1, -1):
    y0 = under(WX, WZ); way = [(lerp(WX - .12, TX + .55, t), lerp(WZ + .08, TZ - .3, t)) for t in np.linspace(0, 1, 11)]
    a.tube([(WX, fl('middle', WX) + .03, s * WZ), (WX, y0 + .16, s * WZ), (WX - .03, y0 + .03, s * (WZ + .02))] + [(x, under(x, z), s * z) for x, z in way] + [(TX + .12, TY - .02, s * (TZ - .04)), (TX, TY, s * TZ)], TR, 'rope', 7, res=2)
    d = Vector((way[1][0] - way[0][0], 0, s * (way[1][1] - way[0][1])))
    block(a, (WX - .05, y0 + .06, s * (WZ + .02)), d); a.rod((WX - .05, y0 + .14, s * (WZ + .02)), (WX - .05, fl('middle', WX) - .08, s * (WZ + .02)), .014, mat='iron', seg=8)
    block(a, (TX, TY, s * (TZ + .02)), (.3, 0, -s)); a.rod((TX, TY, s * (TZ + .12)), (TX - .02, TY + .02, s * (TZ + .42)), .02, mat='rope', seg=7); a.torus(.05, .014, TX - .02, TY + .02, s * (TZ + .46), 'iron', 12, 6)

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
R = .05; CX = -6.4; CR = .62 * .9
a = Asset('messenger', FREE, **ip); BX = 22.02; ends = {}
for s in (1, -1):
    near = 1.9 if s > 0 else 2.1  # close along the cable on the side that is riding
    way = [(-3.0, 2.44), (-2.0, 2.61), (-.2, 2.61), (2, 2.5), (6, 2.5), (10, 2.5), (13.2, 2.5), (14.6, 2.3), (15.8, near), (17.6, near), (19.4, near), (20.3, 2.1), (21.2, 2.12)]
    h = lambda x, z, up=0: fl('lower', x, z) + R + .006 + up
    pts = [(CX - CR * .8, h(CX, CR, .47), s * CR * .6), (CX - CR * .42, h(CX, CR, .47), s * CR * .91), (CX, h(CX, CR, .46), s * CR), (CX + .5, h(CX, CR, .43), s * (CR + .05)), (-4.7, h(-4.7, 1.5, .16), s * 1.45), (-3.8, h(-3.8, 2.1, .03), s * 2.12)] + [(x, h(x, z), s * z) for x, z in way] + [(BX - .1, h(BX, 2.1, .22), s * 2.12), (BX + .1, h(BX, 2.0, .25), s * 2.03)]
    ends[s] = pts
a.tube(ends[1] + [(BX + .165, h(BX, 1.8, .25), 1.85), (BX + .165, h(BX, 0, .22), 0), (BX + .165, h(BX, 1.8, .25), -1.85)] + ends[-1][::-1], R, 'rope', 9, res=3)
for s in (1, -1):  # the rollers, on their pins
    y = fl('lower', BX, 1.97); a.lathe([(.12, .03), (.12, .08), (.085, .14), (.075, .28), (.085, .42), (.12, .48), (.12, .53)], 14, BX, y, s * 1.94, 'elm'); a.cyl(.16, .035, BX, y + .015, s * 1.94, 'iron', seg=18); a.cyl(.025, .1, BX, y + .57, s * 1.94, 'iron', seg=10)
for x in (15.9, 16.9, 17.9, 18.9):  # nippers: a few turns round both, the tail left for the boy's hand
    y = fl('lower', x, 1.8) + .094; cz, w = 1.79, .22
    for k in range(3): a.tube([(x + k * .036, y + .1 * math.sin(t), cz + w * math.cos(t)) for t in np.linspace(0, 2 * pi, 15)[:-1]], .013, 'tar', 5, closed=True)
    a.tube([(x + .08, y + .1, cz + .1), (x + .16, y + .05, cz + .22), (x + .3, y - .06, cz + .33), (x + .52, y - .068, cz + .3)], .013, 'tar', 5, res=3)
