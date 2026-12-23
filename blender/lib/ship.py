"""The ship's lines: a port of src/config.js, checked against samples dumped by tools/dump-config.mjs.
Coordinates are the page's: x to the bow, y up, z to starboard, metres, waterline at y = 0."""
import json, math, os
C = json.load(open(os.path.join(os.path.dirname(__file__), '..', 'config.json')))
KEEL, BM, ZB, ZTOP, TUMBLE, WING = (C[k] for k in ('KEEL', 'BM', 'ZB', 'ZTOP', 'TUMBLE', 'WING'))
DECK, QD_FWD, FC_AFT, POOP_FWD = C['DECK'], C['QD_FWD'], C['FC_AFT'], C['POOP_FWD']
HATCHES, TIERS, MASTS, RIG = C['HATCHES'], C['TIERS'], C['MASTS'], C['rig']
BULWARK = 0.32

def clamp01(t): return min(1.0, max(0.0, t))
def lerp(a, b, t): return a + (b - a) * t
def smoothstep(a, b, x):
    t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t)
def sheer(x): return 0.85 * ((x - 2) / 28) ** 2
def deckY(n, x): return DECK[n] + sheer(x)
def railTop(x):
    return 8.65 + sheer(x) + 1.9 * smoothstep(POOP_FWD + 1, POOP_FWD - 1, x) + 0.35 * smoothstep(-25, -29.5, x)
def xBow(h):
    if h < 2:
        t = clamp01((h - KEEL) / (2 - KEEL)); return 24.75 + 4.3 * (1 - (1 - t) ** 2)
    return 29.05 + 0.06 * (h - 2)
def xStern(h):
    if h < WING: return lerp(-25.75, -27.65, clamp01((h - KEEL) / (WING - KEEL)))
    return -27.65 - 1.1 * smoothstep(WING, 4.5, h) - 0.11 * max(0, h - 4.5)
def bSec(h):
    if h <= KEEL: return 0.0
    if h < ZB:
        r = (ZB - h) / (ZB - KEEL); return BM * max(0, 1 - r ** 2.4) ** (1 / 2.4)
    return BM * (1 - TUMBLE * ((h - ZB) / (ZTOP - ZB)) ** 1.6)
def wEnd(h): return 0.8 * smoothstep(.35, 2.5, h)
def wShape(u, h):
    s = smoothstep(-6.5, 1.5, h); ub = lerp(.58, .73, s)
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
def inward(x, h):
    """The inner face of the side: set in by its thickness, square to the planking (and no thinner under the bottom)."""
    e = .04; z = halfBreadthRaw(x, h); dx = (halfBreadthRaw(min(x + e, xBow(h) - 1e-4), h) - halfBreadthRaw(max(x - e, xStern(h) + 1e-4), h)) / (2 * e); l = math.hypot(dx, 1); zi = z - SKIN / l
    if h < -5.2: zi = min(zi, halfBreadthRaw(x, h - SKIN))
    return x + dx / l * SKIN, max(0., zi) if zi > .02 else 0.
def liner(x, h):
    """Half-breadth between the inner faces, just here."""
    q = x
    for _ in range(14): ix, iz = inward(min(max(q, xStern(h) + .01), xBow(h) - .01), h); q += (x - ix) * .7
    return iz
STERN = C['STERN']  # thickness of the stern
def sternW(h): return bSec(h) * wEnd(h)
def sternX(z, h):
    """The stern, bowed out amidships."""
    w = sternW(h); return xStern(h) - .45 * smoothstep(1, 3, h) * (1 - (min(1, (z / w) ** 2) if w > 0 else 1))
def side_x(z, y):
    """Where the bow is z wide on each side at height y."""
    lo, hi = 24, xBow(y)
    for _ in range(40): m = (lo + hi) / 2; lo, hi = (m, hi) if halfBreadth(m, y) > z else (lo, m)
    return lo
HAWSE_Y = deckY('lower', 27.5) + .95 + .05
def texU(x): return (x - C['TEX_X0']) / (C['TEX_X1'] - C['TEX_X0'])
def texV(x, h): return (h - sheer(x) - C['TEX_H0']) / (C['TEX_H1'] - C['TEX_H0'])
def portList():
    return [dict(tier=t, x=t['x0'] + i * t['dx'], y=DECK[t['deck']] + t['cy'] + sheer(t['x0'] + i * t['dx'])) for t in TIERS for i in range(t['count'])]

for x, h, hb, rt, sh, xb, xs in C['samples']:
    for a, b in ((halfBreadth(x, h), hb), (railTop(x), rt), (sheer(x), sh), (xBow(h), xb), (xStern(h), xs)):
        assert abs(a - b) < 1e-9, f'ship.py differs from src/config.js at x={x} h={h}: {a} {b}'
