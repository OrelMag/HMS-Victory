"""The ship's lines: a port of src/config.js, checked against samples dumped by tools/dump-config.mjs.
Coordinates are the page's: x to the bow, y up, z to starboard, metres, waterline at y = 0."""
from mathutils import Vector
import json, math, os
C = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'config.json')))
KEEL, BM, ZB, ZTOP, TUMBLE, WING = (C[k] for k in ('KEEL', 'BM', 'ZB', 'ZTOP', 'TUMBLE', 'WING'))
DECK, QD_FWD, FC_AFT, POOP_FWD = C['DECK'], C['QD_FWD'], C['FC_AFT'], C['POOP_FWD']
HATCHES, TIERS, MASTS, RIG = C['HATCHES'], C['TIERS'], C['MASTS'], C['rig']
BULWARK = 0.32
BOATS, SKIDS, SKID_TOP, BOAT_KEEL = C['BOATS'], C['SKIDS'], C['SKID_TOP'], C['BOAT_KEEL']

def clamp01(t): return min(1.0, max(0.0, t))
def lerp(a, b, t): return a + (b - a) * t
def smoothstep(a, b, x):
    t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t)
def sheer(x): return 0.85 * ((x - 2) / 28) ** 2
def deckY(n, x): return DECK[n] + sheer(x)
def holdY(x): return C['MAGAZINE']['floor'] if x > C['MAGAZINE']['x0'] else C['HOLD_FLOOR']
def railTop(x):
    R = C['RAILS']; step = lambda q: clamp01((x - q[0]) / (q[1] - q[0]))
    return sheer(x) + lerp(R['poop'], R['deck'], step(R['poopHance'])) + (R['waist'] - R['deck']) * (step(R['hance']) - step(R['fore'])) + R['taffrail'][2] * smoothstep(*R['taffrail'][:2], x)
def xBow(h):
    if h < 2:
        t = clamp01((h - KEEL) / (2 - KEEL)); return 24.75 + 4.3 * (1 - (1 - t) ** 2)
    return 29.05 + 0.06 * (h - 2)
def xStern(h):
    x = C['POST_FOOT'] - C['POST_RAKE'] * max(0, h - KEEL); was = C['POST_RAKE']
    for at, rake, r in C['COUNTER']: x -= (rake - was) * (0 if h < at - r else h - at if h > at + r else (h - at + r) ** 2 / (4 * r)); was = rake
    return x
def bSec(h):
    if h <= KEEL: return 0.0
    if h < ZB:
        r = (ZB - h) / (ZB - KEEL); return BM * max(0, 1 - r ** 2.4) ** (1 / 2.4)
    return BM * (1 - TUMBLE * ((h - ZB) / (ZTOP - ZB)) ** 1.6)
def wEnd(h): return 0.8 * smoothstep(.35, 2.6, h)
def wShape(u, h):
    s = smoothstep(KEEL + .9, 1.5, h); ub = lerp(.58, .73, s)
    if u > ub:
        r = clamp01((u - ub) / (1 - ub)); return max(0, 1 - r ** lerp(1.7, 2.2, s)) ** lerp(1.05, .46, s)
    us = lerp(.44, .24, s)
    if u < us:
        r = clamp01((us - u) / us); we = wEnd(h)
        return we + (1 - we) * max(0, 1 - r ** lerp(1.6, 2.0, s)) ** lerp(1.15, .65, s)
    return 1.0
BEAK = C['BEAK']; BEAK_Y = BEAK['y']  # the flat bulkhead that closes her above the upper deck
def halfBreadth(x, h): return 0. if x > BEAK['x'] and h > BEAK_Y + sheer(x) else halfBreadthRaw(x, h)
def halfBreadthRaw(x, h):
    a, b = xStern(h), xBow(h)
    if x < a or x > b: return 0.0
    return bSec(h) * wShape((x - a) / (b - a), h)
SKIN = C['SKIN']
def skin(x, h):
    """How thick the side is here: thicker low down (see src/walls.js)."""
    q = h - sheer(x); S = C['SKINS']
    if q <= S[0][0]: return S[0][1]
    for (a, u), (b, v) in zip(S, S[1:]):
        if q < b: return u + (v - u) * (q - a) / (b - a)
    return S[-1][1]
def inward(x, h):
    """The inner face of the side: set in by its thickness, square to the planking (and no thinner under the bottom)."""
    e = .04; T = skin(x, h); z = halfBreadthRaw(x, h); dx = (halfBreadthRaw(min(x + e, xBow(h) - 1e-4), h) - halfBreadthRaw(max(x - e, xStern(h) + 1e-4), h)) / (2 * e); l = math.hypot(dx, 1); zi = z - T / l
    if h < KEEL + 1.5: zi = min(zi, halfBreadthRaw(x, h - T))
    return x + dx / l * T, max(0., zi) if zi > .02 else 0.
def liner(x, h):
    """Half-breadth between the inner faces, just here."""
    q = x
    for _ in range(14): ix, iz = inward(min(max(q, xStern(h) + .01), xBow(h) - .01), h); q += (x - ix) * .7
    return iz
STERN = C['STERN']  # thickness of the stern
def sternW(h): return bSec(h) * wEnd(h)
def sternX(z, h):
    """The stern, bowed out amidships."""
    w = sternW(h); return xStern(h) - .3 * smoothstep(2.6, 3.4, h) * (1 - (min(1, (z / w) ** 2) if w > 0 else 1))
def side_x(z, y):
    """Where the bow is z wide on each side at height y."""
    lo, hi = 24, xBow(y)
    for _ in range(40): m = (lo + hi) / 2; lo, hi = (m, hi) if halfBreadth(m, y) > z else (lo, m)
    return lo
HAWSE_Y = deckY('lower', 27.5) + .95 + .05
def tillerAt(r, a, up=0, w=0):
    """tillerAt() of src/config.js."""
    S = C['STEER']; (x0, y0), (ax, ay), R, drop = S['at'], S['axis'], S['R'], S['drop']; L = math.hypot(R, drop); dx, dy = R / L * r + drop / L * up, -drop / L * r + R / L * up
    k = dx * ax + dy * ay; c, s = math.cos(a), math.sin(a); return Vector((x0 + k * ax + (dx - k * ax) * c + ay * w * s, y0 + k * ay + (dy - k * ay) * c - ax * w * s, -(dx * ay - dy * ax) * s + w * c))
def texU(x): return (x - C['TEX_X0']) / (C['TEX_X1'] - C['TEX_X0'])
def texV(x, h): return (h - sheer(x) - C['TEX_H0']) / (C['TEX_H1'] - C['TEX_H0'])
def portList():
    return [dict(tier=t, x=x, y=DECK[t['deck']] + t['cy'] + sheer(x)) for t in TIERS for x in t['xs']]

for x, h, hb, rt, sh, xb, xs in C['samples']:
    for a, b in ((halfBreadth(x, h), hb), (railTop(x), rt), (sheer(x), sh), (xBow(h), xb), (xStern(h), xs)):
        assert abs(a - b) < 1e-9, f'ship.py differs from src/config.js at x={x} h={h}: {a} {b}'
def boatHalf(b, xn):
    """Half-breadth of a boat at the gunwale, xn from -1 (transom) to 1 (stem)."""
    return b['B'] / 2 * (max(0, 1 - xn ** 1.9) ** .6 if xn > 0 else 1 - .5 * abs(xn) ** 2.8)
def boatAt(b, xn, th, k=1):
    """A point on her skin: th from 0 at the keel to +-90 degrees at the gunwale, k < 1 inside it."""
    d = b['D'] * (.86 + .14 * (1 - xn * xn)); f = .82 + .18 * min(1, abs(xn) ** 3)  # full in the bilge amidships, finer at the ends
    return (xn * b['L'] / 2 * (1 - (1 - k) * .03), -d * math.cos(th) * k + .25 * xn * xn * b['D'], boatHalf(b, xn) * math.copysign(abs(math.sin(th)) ** f, th) * k)
def boatBottom(b, x, z):
    """Height of her planking over (x, z), for what she rests on."""
    lo, hi = 0, math.pi / 2; xn = x / (b['L'] / 2)
    for _ in range(30):
        m = (lo + hi) / 2; lo, hi = (m, hi) if boatAt(b, xn, m)[2] < abs(z) else (lo, m)
    return boatAt(b, xn, lo)[1]
def chock(a, b, x, base, y, z, xw, w):
    """A chock hollowed to the boat's bottom, with a notch for her keel. Its foot at base; the boat's gunwale amidships at y; at x along her."""
    q = [w * (i / 9) for i in range(10)]; top = [(-t, y + boatBottom(b, x, t) - .004) for t in q[:0:-1] if t > .07] + [(-.05, y - b['D'] - BOAT_KEEL + .02), (.05, y - b['D'] - BOAT_KEEL + .02)] + [(t, y + boatBottom(b, x, t) - .004) for t in q[1:] if t > .07]
    lowest = min(p[1] for p in top); foot = min(base, lowest - .02)
    a.extrude([(-w - .05, foot), (w + .05, foot)] + top[::-1], .14, xw, 0, z, 'oak', ry=math.pi / 2, c=.008)
