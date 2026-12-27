"""The ship's inside, modelled in place: decks and hatchways, beams with their knees, pillars,
ladders, panelled bulkheads with doors, waterways, clamps, breast hooks, mast steps and partners, hold riders, ballast.
Where the beams, knees and pillars stand is worked out in src/config.js (BEAMS_AT, KNEES, PILLARS); tools/frames.mjs checks what holds up what."""
from lib.kit import *
from lib.ship import *
COMP = C['COMPANIONS']; HOLD = C['HOLD_FLOOR']
A = Asset
ip = dict(inplace=True)
hw = lambda x, y: max(0, halfBreadth(x, y + .25) - .1)
inner = lambda x, y: max(.05, halfBreadth(x, y) - skin(x, y))
cam = lambda x, z, y, w: y + .1 * (1 - min(1, (z / max(.5, w)) ** 2))
HG = C['HANGING']; HT = HG['thick']
# (the hanging magazines are let down through openings of their own, which have no coaming)
WELLS = [dict(x=(b['x0'] + b['edge']) / 2, w=b['edge'] - b['x0'] + 2 * HT, d=2 * (HG['z'] + HT), well=True) for b in HG['boxes']]
def holes(n): return [h for h in HATCHES if h['deck'] == n] + (WELLS if n == 'orlop' else [])
XM = xStern(DECK['middle']) + .25; PXH = C['STEER']['at'][0] - .22 * .95  # where the middle deck begins, and the rudder's axis there
# --- decks: a grid whose lines run along the hatch edges, so the hatchways are clean openings
DTHS = C['DECK_THICK']  # four inches at most
def deck(name, x0, x1, hs, zfn=None, bulw=0):
    a = A(f'deck_{name}', FREE, ao=False, **ip) if isinstance(name, str) else name[0]; dn = name if isinstance(name, str) else name[1]
    xs = {round(x0, 4), round(x1, 4)} | {round(h['x'] + s * h['w'] / 2, 4) for h in hs for s in (1, -1)}; xs = sorted(x for x in xs if x0 - 1e-3 <= x <= x1 + 1e-3)  # (rounded, so an end may lie a hair outside)
    X = []; DTH = DTHS[dn]
    for u, v in zip(xs, xs[1:]): n = max(1, math.ceil((v - u) / .8)); X += [u + (v - u) * i / n for i in range(n)]
    X.append(xs[-1]); zs = sorted({round(s * h['d'] / 2, 3) for h in hs for s in (1, -1)} | {0}); m = max([abs(z) for z in zs] + [.5]); out = 7
    vs, uv, fs, ix = [], [], [], {}
    def pt(i, j):
        if (i, j) in ix: return ix[i, j]
        x = X[i]; y = deckY(dn, x); w = max(.05, halfBreadth(x, y + (.4 if bulw else .25)) - (bulw or .1)); e = max(.05, liner(x, y), liner(x, y - DTH)) + .03  # let into the side
        if zfn: a0, b0 = zfn(w); z = lerp(a0, b0, j / 4)
        elif j < out: z = lerp(-w, -min(m, w), j / out)
        elif j < out + len(zs) - 1: z = max(-w, min(w, zs[j - out]))
        else: z = lerp(min(m, w), w, (j - out - len(zs) + 1) / out)
        z = max(-e, min(e, z)); yy = cam(x, z, y, w)
        if i == 0 and dn != 'orlop' and x0 < -20: x = min(x, sternX(z, y) + STERN - .02)  # the after end follows the stern
        ix[i, j] = len(vs); vs.append((x, yy, z)); uv.append((x / 8, z / 8)); return ix[i, j]
    nj = 4 if zfn else 2 * out + len(zs) - 1
    for i in range(len(X) - 1):
        for j in range(nj):
            q = [pt(i, j), pt(i, j + 1), pt(i + 1, j + 1), pt(i + 1, j)]; cx = (X[i] + X[i + 1]) / 2; cz = sum(vs[k][2] for k in q) / 4
            if not zfn and any(abs(cx - h['x']) < h['w'] / 2 and abs(cz) < h['d'] / 2 for h in hs): continue
            fs.append(q)
    a.solid(vs, fs, [(v[0], v[1] - DTH, v[2]) for v in vs], 'plain', uv=uv, smooth=80, tone=1)
    return a
deck('orlop', xStern(DECK['orlop']) + .35, xBow(DECK['orlop']) - .5, holes('orlop')); deck('lower', xStern(DECK['lower']) + .25, xBow(DECK['lower']) - .35, holes('lower')); deck('middle', XM, xBow(DECK['middle']) - .35, holes('middle') + [{'x': XM + .02, 'w': .04, 'd': .96}])  # (open right aft for the head of the rudder)
deck('upper', xStern(DECK['upper']) + .6, round(BEAK['x'] - .12, 4), holes('upper'))
a = A('deck_qd', FREE, ao=False, **ip); gw = C['GANGWAY']
deck((a, 'qd'), xStern(DECK['qd']) + .4, QD_FWD, [h for h in holes('qd') if h['x'] < QD_FWD], None, BULWARK - .04); deck((a, 'qd'), FC_AFT, round(BEAK['x'] - .12, 4), [h for h in holes('qd') if h['x'] > FC_AFT], None, BULWARK - .04); deck((a, 'qd'), QD_FWD, FC_AFT, [], lambda w: (w - gw, w), BULWARK - .04); deck((a, 'qd'), QD_FWD, FC_AFT, [], lambda w: (-w, -w + gw), BULWARK - .04)
a = A('deck_poop', FREE, ao=False, **ip); deck((a, 'poop'), xStern(DECK['poop']) + .4, POOP_FWD, [C['POOP_LIGHT']], None, BULWARK - .04)
# --- framing of each deck seen from below and at its edges
def framing(lo, y_of, hs, spans, name):
    """Coamings, waterways and beams with hanging and lodging knees, carlings and ledges that belong to deck `name`."""
    a = A(f'frame_{name}', FREE, ao=False, **ip); bw = .4 if name in ('qd', 'poop') else .25; bi = BULWARK - .04 if bw == .4 else .1
    DTH = DTHS[name]; foot = C['BEAM_FOOT'][name]; side = C['BEAM_SIDE'][name]; masts = []
    for m in RIG['masts'].values():
        y = deckY(name, m['x']); mx = m['x'] - y * math.sin(m['rake'])
        if name != 'poop' or mx < POOP_FWD: masts.append((mx, m['rl0'], []))
    under = lambda x, z: cam(x, z, deckY(name, x), max(.05, halfBreadth(x, deckY(name, x) + bw) - bi)) - DTH + .006
    def timber(x, z0, z1, d=side, up=0):
        """A beam rounded up like the deck it carries, above and below."""
        h = d / 2; n = max(1, math.ceil(abs(z1 - z0) / .5)); e_ = max(abs(z0), abs(z1)); y = lambda z: under(x, z) - .006 + DTH - foot + up * (1 - smoothstep(e_ - 1.2, e_ - .55, abs(z))); a.loft([[(x - h, y(z) + .02, z), (x - h + .02, y(z), z), (x + h - .02, y(z), z), (x + h, y(z) + .02, z), (x + h, under(x, z), z), (x - h, under(x, z), z)] for z in np.linspace(z0, z1, n + 1)], 'cream', smooth=20)
    for h in hs:
        y = deckY(name, h['x']) + .1; hx, hz = h['w'] / 2 + .09, h['d'] / 2 + .09
        for s in () if h.get('well') else (1, -1): a.box(h['w'] + .36, .3, .18, h['x'], y + .06, s * hz, 'dark', c=.018); a.box(.18, .3, h['d'], h['x'] + s * hx, y + .06, 0, 'dark', c=.018); a.box(h['w'] + .36, .012, .03, h['x'], y + .213, s * hz, 'iron', c=0)
        fl = [q['x'] for q in C['BEAMS_AT'][name] if not q['z0']]; xa, xb = max(q for q in fl if q < h['x']), min(q for q in fl if q > h['x'])
        for s in (1, -1):  # carlings along either side of the opening, let into the whole beams before and abaft it, on which its coaming stands at either end
            a.beam((xa, deckY(name, xa) - (foot + .02) / 2, s * (h['d'] / 2 + .1)), (xb, deckY(name, xb) - (foot + .02) / 2, s * (h['d'] / 2 + .1)), .2, foot - .06, 'cream', c=.02)
    at = C['BEAMS_AT'][name]; full = [q['x'] for q in at if not q['z0']]; K = C['KNEE']; k = K['deep'][name]
    bay = lambda x: (max((q for q in full if q < x), default=spans[0][0]), min((q for q in full if q > x), default=spans[0][1]))
    for q, kn in zip(at, C['KNEES'][name]):
        x = q['x']; y = deckY(name, x) - .19; w = max(.05, liner(x, y - .2)) + .03
        if w < .7: continue
        up = foot * .25 if q['light'] and name in ('qd', 'poop') else 0  # (those between are shallower)
        [timber(x, s * q['z0'], s * w, up=up) for s in (1, -1)] if q['z0'] else timber(x, -w, w, up=up)
        if w < 1.6: continue
        yb = deckY(name, x) - foot + .1
        if kn:  # the hanging knee: down the side, its foot cast forward or aft where a gunport stands under it
            X = lambda yy: lerp(kn['x'], kn['foot'], clamp01((yb - .1 - yy) / .24)); hk = K['thick'] / 2; wl = lambda yy: liner(X(yy), yy)
            for s in (1, -1):
                P = [(0, w - .62), (.13, w - .56), (.2, w - .28), (.27, wl(yb - .27) - .17), (.34, wl(yb - .34) - .15), (k * .8, wl(yb - k * .8) - .115), (k, wl(yb - k) - .1)]
                a.loft([[(X(yb - d) - hk, yb - d, s * z), (X(yb - d) + hk, yb - d, s * z), (X(yb - d) + hk, yb - d, s * o), (X(yb - d) - hk, yb - d, s * o)] for d, z in P for o in [max(z + .06, wl(yb - d) + .03)]], 'cream', smooth=20)
        # the lodging knee: laid flat under the planks in the corner of beam and side, on the other face of the beam
        t = -1 if not kn or kn['x'] > x else 1; x_ = x + t * (side / 2 - .02); yy = deckY(name, x) - DTH - .13; L = .85; gd = C['GALLERY']['door']
        if any(abs(x_ + t * .45 - h['x']) < h['w'] / 2 and h['d'] / 2 > w - 1.2 for h in hs) or not -26.5 < x_ + t * L < 26.4: continue
        for s in (1, -1):
            P = [(x_, w - .8), (x_ + t * .13, w - .78), (x_ + t * .22, w - .34)] + [(x_ + t * d, liner(x_ + t * d, yy) - m) for d, m in ((.4, .2), (L, .12))] + [(x_ + t * d, liner(x_ + t * d, yy) + .03) for d in (L, .4, 0)]
            a.loft([[(px, yy + o + deckY(name, px) - deckY(name, x), s * pz) for px, pz in P] for o in (-.09, .09)], 'cream', smooth=20)
    # between the beams: carlings let in from beam to beam, and a ledge half way along each bay, all close under the planks
    xs = [q['x'] for q in at]
    for xa, xb in zip(xs, xs[1:]):
        xm = (xa + xb) / 2; w = liner(xm, deckY(name, xm) - .3); zi = max([.3] + [h['d'] / 2 + .25 for h in hs if abs(xm - h['x']) < h['w'] / 2 + .3] + [r + .4 for mx, r, _ in masts if xa < mx < xb])
        if name == 'qd' and QD_FWD - .5 < xm < FC_AFT + .3: zi = max(zi, w - gw + .25)
        if w < 1.6: continue
        for z in (2.3, 4.6) if w > 5.4 else (2.3,) if w > 3.2 else ():
            if z < zi + .1: continue
            for s in (1, -1): a.beam((xa, under(xa, z) - .075, s * z), (xb, under(xb, z) - .075, s * z), .18, .16, 'cream', c=.015)
        if name == 'lower' and abs(xm - C['ELM_PUMP']['x']) < .4: xm = C['ELM_PUMP']['x'] - .5  # clear of the pump
        if xb - xa > 1.45:
            n = 5
            for s in (1, -1): a.loft([[(xm - .05, under(xm, z) - .11, s * z), (xm + .05, under(xm, z) - .11, s * z), (xm + .05, under(xm, z), s * z), (xm - .05, under(xm, z), s * z)] for z in np.linspace(zi, w - .02, n)], 'cream', smooth=20)
    # where the masts and the main hatch hold two beams far apart, a pair of forked half-beams: from the beam abaft, beside the opening, curving out and forward to the side
    if name in ('lower', 'middle', 'upper'):
        for x0, z0, x1 in C['FORKS']:
            w = liner(x1, deckY(name, x1) - .3) + .03; h = side * .42; B = []
            for q in np.linspace(0, 1, 13): B.append((x0 + (x1 - x0) * smoothstep(0, .62, q) + .1 * (1 - q), z0 + (w - z0) * q))
            for s in (1, -1): a.loft([[(x + dx, under(x, z) - dy, s * z) for dx, dy in ((-h, foot - DTH - .02), (h, foot - DTH - .02), (h, 0), (-h, 0))] for x, z in B], 'cream', smooth=30)
    # round each mast: carlings from beam to beam either side of it, chocks before and abaft, and the partners upon the deck
    for mx, r, cut in masts:
        xa, xb = bay(mx)
        for s in (1, -1):
            a.beam((xa, deckY(name, xa) + .1 - (foot + DTH) / 2, s * (r + .19)), (xb, deckY(name, xb) + .1 - (foot + DTH) / 2, s * (r + .19)), .26, foot - DTH - .02, 'cream', c=.02)
            c = mx + s * (r + .13); a.box(.2, foot - DTH - .06, 2 * r + .2, c, deckY(name, c) + .1 - (foot + DTH) / 2, 0, 'cream', c=.015)
            a.box(2 * r + .22, .12, .1, mx, deckY(name, mx) + .13, s * (r + .06), 'oak', c=.02); a.box(.1, .12, 2 * r + .06, mx + s * (r + .06), deckY(name, mx) + .13, 0, 'oak', c=.02)
    # the clamp: a thick strake along the side, on which the ends of the beams rest
    CL = C['CLAMP']; X0, X1 = max(spans[0][0], xStern(deckY(name, -28.4) - .6) + .5), min(spans[-1][1], (BEAK['x'] - .2) if name in ('qd', 'upper') else xBow(DECK[name] - .6) - 1.0); gd = C['GALLERY']['door']
    for u, v in ([(X0, gd['x'] - gd['w'] / 2 - .1), (gd['x'] + gd['w'] / 2 + .1, X1)] if name in ('upper', 'qd') else [(X0, X1)]):
        n = max(2, math.ceil((v - u) / .7)); top = lambda x: under(x, liner(x, deckY(name, x) - foot)) - .006 + DTH - foot + .03; low = lambda x: top(x) - CL['deep'] - .03
        for s in (1, -1): a.loft([[(x, low(x), s * (liner(x, low(x)) + .03)), (x, low(x), s * max(.02, liner(x, low(x)) - CL['proud'] + .02)), (x, low(x) + .02, s * max(.02, liner(x, low(x) + .02) - CL['proud'])), (x, top(x), s * max(.02, liner(x, top(x)) - CL['proud'])), (x, top(x), s * (liner(x, top(x)) + .03))] for x in np.linspace(u, v, n + 1)], 'cream', smooth=20)
    # waterway: a heavy timber in the angle of deck and side
    if name != 'poop':
        X = np.arange(max(-28.8, xStern(deckY(name, -28)) + 1.0), BEAK['x'] - .15 if name in ('upper', 'qd') else min(27.2, xBow(DECK[name]) - 1.2), .7)
        for s in (1, -1): a.loft([[(x, deckY(name, x) + yy, s * min(inner(x, deckY(name, x) + .2) - dz, inner(x, deckY(name, x) + yy) + .06 - dz * .5)) for dz, yy in ((-.08, -.02), (.2, -.02), (.2, .07), (.09, .2), (-.08, .2))] for x in X], 'oak' if name not in ('qd',) else 'ochre', caps=True, smooth=30)
framing(0, 0, holes('orlop'), [(-26.2, 26.8)], 'orlop'); framing(0, 0, holes('lower'), [(-26.5, 27.3)], 'lower'); framing(0, 0, holes('middle'), [(-28.5, 27.4)], 'middle'); framing(0, 0, holes('upper'), [(-29.2, 26.7)], 'upper'); framing(0, 0, holes('qd'), [(-29.4, 26.7)], 'qd'); framing(0, 0, [], [(-29.7, POOP_FWD)], 'poop')
# the bowsprit's step on the middle deck, before the foremast, and its partners in the upper deck
def hook(a, y, reach=2.4, thick=.36, h=.3, mat='oak'):
    """A breast hook: a great knee laid across the bow inside, from side to side."""
    P = []
    for x in np.linspace(xBow(y) - reach, xBow(y) - .02, 40):
        ix, iz = inward(x, y); hb = halfBreadth(x, y); d = V(ix - x, 0, iz - hb)
        if iz < .06: break
        d = d.normalized(); P.append((V(ix, y, iz) - d * .03, d))
    P = P[::3] + ([P[-1]] if (len(P) - 1) % 3 else []); L = len(P)
    tip = V(P[-1][0].x + .05, y, 0); side = [(p, V(d.x, 0, d.z), thick * (.35 + .65 * k / (L - 1))) for k, (p, d) in enumerate(P)]
    line = side + [(tip, V(-1, 0, 0), thick)] + [(V(p.x, y, -p.z), V(d.x, 0, -d.z), t) for p, d, t in side[::-1]]
    a.loft([[p + V(0, -h / 2, 0), p + d * t + V(0, -h / 2, 0), p + d * t + V(0, h / 2, 0), p + V(0, h / 2, 0)] for p, d, t in line], mat, smooth=30)
for n_, y_ in (('lower', .7), ('middle', 3.45)): hook(next(q for q in ASSETS if q.name == f'frame_{n_}'), y_, mat='cream')
bsp = RIG['bowsprit']; bt = math.radians(bsp['steeve']); hx_ = bsp['x'] + bsp['from'] * math.cos(bt); hy_ = bsp['y'] + bsp['from'] * math.sin(bt); a = next(q for q in ASSETS if q.name == 'frame_middle'); xb_ = 24.25; y0 = deckY('middle', xb_) + .07; y1 = deckY('upper', xb_) - C['BEAM_FOOT']['upper'] + .1
for s in (1, -1): a.box(.34, y1 - y0, .3, xb_, (y0 + y1) / 2, s * .34, 'oak', c=.025)  # two posts, from deck to beam, that its heel is tenoned between
a.box(.5, .16, .98, hx_ + .16, deckY('middle', hx_) + .15, 0, 'oak', c=.025); a.box(.24, .16, .98, xb_ - .02, hy_ + .62, 0, 'oak', c=.02)
a = next(q for q in ASSETS if q.name == 'frame_upper'); UF = C['BEAM_FOOT']['upper']; xe_ = BEAK['x'] - .17
for s in (1, -1):
    a.box(xe_ - 25.6, .16, .2, (xe_ + 25.6) / 2, deckY('upper', 26.2) + .16, s * .6, 'oak', c=.02)
    a.beam((24.25, deckY('upper', 24.25) - (UF + .02) / 2, s * .65), (xe_, deckY('upper', xe_) - (UF + .02) / 2, s * .65), .2, UF - .06, 'cream', c=.02)  # carlings, from the last whole beam to the beakhead bulkhead, into which they are let
a.box(.2, .16, 1.0, 25.7, deckY('upper', 25.7) + .16, 0, 'oak', c=.02)
# --- ladders
LD = C['LADDER']
def ladder(a, p0, p1, w=LD['width']):
    """A ship's ladder from foot p0 to head p1: strings with the treads tenoned and wedged through them, tie
    rods, treads hollowed where feet have gone for forty years, and man-ropes on iron stanchions."""
    p0, p1 = V(*p0), V(*p1); d = p1 - p0; h = V(d.x, 0, d.z).normalized(); sd = V(-h.z, 0, h.x); up = V(0, 1, 0); n = max(3, round(d.y / LD['rise'])); out = w / 2 + .0275
    F = lambda c: (lambda m: (setattr(m, 'translation', c), m)[1])(Matrix((h, up, h.cross(up))).transposed().to_4x4())
    for s in (1, -1):
        o = sd * s * w / 2; a.beam(p0 + o - V(0, .03, 0), p1 + o + d.normalized() * .06, .055, .25, 'oak', c=.013)
        a.beam(p0.lerp(p1, .82) + sd * s * (out + .003), p1 + sd * s * (out + .003), .008, .06, 'iron', c=.002); [a.cyl(.011, .012, *(p0.lerp(p1, t) + sd * s * (out + .008)), 'iron', axis='x' if abs(sd.x) > .5 else 'z', seg=8) for t in (.85, .91, .97)]
        with a.mat(F(p0 + o + h * .0)): a.box(.34, .06, .1, 0, .02, 0, 'dark', c=.012)  # the chock it stands in
    worn = lambda s: .0045 * sum(math.exp(-((s - q) / .11) ** 2) for q in (-.1, .1)) + .002 * (1 - (2 * s / w) ** 2)
    for k in range(1, n):
        c = p0 + d * (k / n); L = w / 2 - .02; q = a.r.random() * .4 + .8; rings = []
        P = lambda u, v, s: c + h * u + up * v + sd * s
        for s in np.linspace(-L, L, 13):
            e = worn(s) * q; rings.append([P(-.115, -.0225, s), P(.115, -.0225, s), P(.115, .0225, s), P(.03, .0225 - e * .35, s), (P(-.05, .0225 - e, s)), P(-.1, .0225 - e * 1.1, s), P(-.115, .012 - e, s)])
        a.loft(rings, 'scrub', smooth=30, colf=lambda v, c=c: (lambda t: (t, t, t * .98))(.86 + 22 * worn((v - c).dot(sd)) * (1 if (v - c).y > 0 else 0)))
        a.loft([[P(-.121, -.012, s), P(-.112, -.012, s), P(-.112, .013 - worn(s) * q, s), P(-.121, .009 - worn(s) * q, s)] for s in np.linspace(-L + .012, L - .012, 13)], 'brass', smooth=30)
        for s in (1, -1):
            for u in (-.055, .055):
                with a.mat(F(c + sd * s * out + h * u)): a.box(.05, .032, .01, 0, 0, 0, 'elm', c=.002); a.box(.007, .03, .012, 0, 0, 0, 'dark', c=0)
    for k in {1, n // 2, n - 1}:
        c = p0 + d * (k / n) - V(0, .036, 0); a.rod(c - sd * (out + .012), c + sd * (out + .012), .009, mat='iron', seg=8)
        for s in (1, -1):
            with a.mat(F(c + sd * s * (out + .008))): a.box(.034, .034, .014, 0, 0, 0, 'iron', c=.003)
    R = lambda t: p0.lerp(p1, t) + V(0, LD['rope'] - LD['sag'] * 4 * t * (1 - t), 0)
    for s in (1, -1):
        q = sd * s * (w / 2 + .045); ends = (p0 + q - h * .02, p1 + q)
        for e in ends: a.rod(e, e + V(0, LD['rope'] - .03, 0), .013, mat='iron', seg=8); a.torus(.022, .008, *(e + V(0, LD['rope'], 0)), 'iron', 12, 6, axis='x' if abs(h.x) > .5 else 'z'); a.ball(.02, *(e + V(0, LD['rope'] + .045, 0)), 'brass', 10, 7); a.cyl(.024, .012, *(e + V(0, .13, 0)), 'iron', seg=10)
        pts = [ends[0] + V(0, LD['rope'], 0)] + [R(t) + q for t in (.2, .4, .6, .8)] + [ends[1] + V(0, LD['rope'], 0)]; a.tube(pts, .0165, 'rope', 8, res=4)
        for e, o in ((pts[0], pts[0] - pts[1]), (pts[-1], pts[-1] - pts[-2])): o.normalize(); a.ball(.033, *(e + o * .045), 'rope', 10, 8); a.tube([e + o * .06, e + o * .085 - V(0, .05, 0), e + o * .085 - V(0, .15, 0)], [.014, .016, .02], 'rope', 7, res=3)
        for t in (.33, .67): c = R(t) + q; g = (R(t + .02) - R(t - .02)).normalized(); a.tube([c - g * .03, c, c + g * .03], [.02, .029, .02], 'tar', 9, res=3)  # turk's heads, for a grip
stk = ['orlop', 'lower', 'middle', 'upper']; COAM = LD['coaming']
def flights_from(a, n):
    """The ladders that stand on deck n and go up through the companionways of the next, and the ledges of grating that some stand upon."""
    for F in C['FLIGHTS']:
        if F['lo'] != n: continue
        x, s = F['x'], F['side']; y = deckY(n, x) + (COAM if F['ledge'] else .05); ladder(a, (x, y, F['zFoot']), (x, deckY(F['hi'], x) + COAM, F['zTop']))
        if not F['ledge']: continue
        h = next(h for h in holes(n) if abs(h['x'] - x) < .5); w, d = h['w'], C['LEDGE']; zc = -s * (h['d'] / 2 - d / 2); nx, nz = round(w / .105), round(d / .105); x = h['x']
        [a.box(.052, .055, d, x - w / 2 + (i + .5) * w / nx, y - .03, zc, 'oak', c=.005) for i in range(nx)]; [a.box(w, .045, .05, x, y - .03, zc - d / 2 + (j + .5) * d / nz, 'oak', c=.004) for j in range(nz)]
        a.box(w + .1, .16, .09, x, y - .13, zc + s * (d / 2 - .03), 'oak', c=.01)
for n in stk[:3]: a = A(f'ladders_{n}', FREE, **ip); flights_from(a, n)
a = A('ladders_hold', FREE, **ip); [ladder(a, (q['x'], q['y'], q['zFoot']), (q['x'], deckY('orlop', q['x']) + COAM, q['zTop'])) for q in C['HOLDLAD']]
for n in ('upper', 'qd'):
    a = A(f'ladders_{n}', FREE, **ip)
    if n == 'upper': flights_from(a, n)
    for c in COMP:
        if c['from'] == n: [ladder(a, (c['x'], deckY(n, c['x']) + .05, s * c['z']), (c['x'] + c['run'], deckY(c['to'], c['x'] + c['run']), s * c['z'])) for s in (1, -1)]
keelson = lambda x: float(np.interp(x, *zip(*C['KEELSON']['top'])))
# --- pillars: turned stanchions with square heads, one over another from the keelson up
cambered = lambda dk, x, z: deckY(dk, x) + .1 * (1 - min(1, (z / max(.5, halfBreadth(x, deckY(dk, x) + (.4 if dk in ('qd', 'poop') else .25)) - (BULWARK - .04 if dk in ('qd', 'poop') else .1))) ** 2))
for lo, hi in zip(['hold'] + stk + ['qd'], stk + ['qd', 'poop']):
    a = A(f'pillars_{lo}', FREE, **ip); r = C['PILLAR_R'][lo]; q = r / .088
    for x, z in C['PILLARS'][lo]:
            skid = lo == 'upper' and any(abs(x - v) < .01 for v in SKIDS)
            y0, y1 = keelson(x) - .02 if lo == 'hold' else cambered(lo, x, z), deckY('qd', x) + .06 if skid else cambered(hi, x, z) - C['BEAM_FOOT'][hi]; H = y1 - y0; b = min(2.27 * r, .46) if lo == 'hold' else 2.27 * r
            a.box(b, .12, b, x, y0 + .05, z, 'oak', c=.015); a.lathe([(0, .1), (.97 * r, .1), (1.08 * r, .14), (.85 * r, .2), (r, .3), (r, H - .36), (.85 * r, H - .26), (1.13 * r, H - .2), (1.13 * r, H - .14), (0, H - .14)], 12, x, y0, z, 'oak', smooth=50); a.box(2.38 * r, .16, 2.38 * r, x, y1 - .07, z, 'oak', c=.015)
# --- bulkheads
WALLS = {}
for w in C['walls']: WALLS.setdefault(w['deck'], []).append(w)
AB = dict(hold='orlop', orlop='lower', lower='middle', middle='upper', upper='qd', qd='poop')
def bulkhead(a, w, only=None):
    """Panelled framing both sides of thin boarding; ends that meet the ship's side follow its curve. only: from where to where along it, for one of the panels it comes apart into."""
    dk = w['deck']; rough = dk in ('hold', 'orlop', 'lower'); P0, P1 = V(w['a']['x'], 0, w['a']['z']), V(w['b']['x'], 0, w['b']['z']); L = (P1 - P0).length; u = (P1 - P0) / L; n = V(-u.z, 0, u.x)
    y0 = lambda x: (holdY(x) if dk == 'hold' else deckY(dk, x)); y1 = lambda x: deckY(AB[dk], x) - (.4 if dk != 'hold' else .45)
    ath = abs(u.z) > .5; D = w['door']; dw = C['DOOR']
    def ends(q, t):  # height q (0..1), distance t along: pull in to the hull where it curves
        p = P0 + u * t; y = lerp(y0(p.x), y1(p.x), q); lim = inner(p.x, y) - .0
        if abs(p.z) > lim: p.z = math.copysign(lim, p.z)
        elif ath and (t < .01 or t > L - .01) and lim - abs(p.z) < 1.1: p.z = math.copysign(lim, p.z)
        return V(p.x, y, p.z)
    mt, mp = (('pine', 'oak') if rough else ('cream', 'white'))
    def slab(t0, t1, q0, q1, th, mat, off=0, N=1, M=1, tone=None):
        if only:
            t0, t1 = max(t0, only[0]), min(t1, only[1])
            if t1 - t0 < .004: return
        rows = [[ends(lerp(q0, q1, j / M), lerp(t0, t1, i / N)) for i in range(N + 1)] for j in range(M + 1)]
        for s in (1, -1):
            o = n * s * (th / 2) + n * off; vs = [tuple(p + o) for r in rows for p in r]; k = N + 1
            fs = [[j * k + i, j * k + i + 1, (j + 1) * k + i + 1, (j + 1) * k + i] for j in range(M) for i in range(N)]
            # u x up = -n for this n: front faces look along s*n
            a.part(vs, fs if (u.cross(V(0, 1, 0)).dot(n) * s) > 0 else [f[::-1] for f in fs], mat, grain=1 if rough and mat == 'pine' and th < .05 else None, tone=tone)
        rim = [r[-1] for r in rows], [r[0] for r in rows][::-1]; per = list(rows[0]) + rim[0][1:] + list(rows[-1][::-1])[1:] + rim[1][1:-1]
        m = len(per); vs = [tuple(p + n * th / 2 + n * off) for p in per] + [tuple(p - n * th / 2 + n * off) for p in per]; f = [[i, (i + 1) % m, m + (i + 1) % m, m + i] for i in range(m)]
        c = sum(per, V(0, 0, 0)) / m; q = f[0]; nn = Vector(newell(np.array([vs[i] for i in q]))); out = (Vector(vs[q[0]]) + Vector(vs[q[1]])) / 2 - c
        a.part(vs, f if nn.dot(out - n * out.dot(n)) > 0 else [g[::-1] for g in f], mat, tone=tone)
    spans = [(0, L)] if D is None else [(0, D - dw), (D + dw, L)]
    H = y1(P0.x) - y0(P0.x); high = 1 + (.45 if dk == 'hold' else .4) / H - .02 / H; dh = (1.6 if dk == 'qd' else 1.72) / H  # boarded up between the beams, clear of a doorway that reaches so far
    for t0, t1, q in ((0, L, .995),) if D is None or dh + .05 < .995 else ((0, D - dw, .995), (D + dw, L, .995), (D - dw, D + dw, dh + .05)): slab(t0, t1, q, high, .035, mt, N=max(1, round((t1 - t0) / 1.2)))
    for t0, t1 in spans:
        if t1 - t0 < .06: continue
        if rough:  # vertical boards with ledges
            if w.get('slats'):  # open battens on three rails
                k = max(1, round((t1 - t0) / .19))
                for i in range(k): slab(lerp(t0, t1, (i + .5) / k) - .045, lerp(t0, t1, (i + .5) / k) + .045, 0, 1, .035, 'pine', M=3, tone=.82 + .3 * a.r.random())
                for q in (.1, .5, .9): slab(t0, t1, q, q + .055, .085, 'oak', N=max(1, round((t1 - t0) / 1.2)))
                continue
            k = max(1, round((t1 - t0) / .24)); 
            for i in range(k): slab(lerp(t0, t1, i / k) + .003, lerp(t0, t1, (i + 1) / k) - .003, 0, 1, .035, 'pine', M=3, tone=.82 + .3 * a.r.random())
            sheets = w.get('copper') or []; bare = [s for s in (1, -1) if s not in sheets]  # a wall of the magazine is sheathed with copper on that face, over the boards, and has its ledges on the other
            for q in (.1, .5, .9) if bare else (): slab(t0, t1, q, q + .055, .085 if len(bare) == 2 else .044, 'oak', 0 if len(bare) == 2 else bare[0] * .0205, N=max(1, round((t1 - t0) / 1.2)))
            for s in sheets:
                m = max(1, round((t1 - t0) / 1.2))
                for i in range(m):
                    for j in range(3): slab(lerp(t0, t1, i / m) + .004, lerp(t0, t1, (i + 1) / m) - .004, j / 3 + .003, (j + 1) / 3 - .003, .012, 'copper', s * .022, N=2, M=2, tone=.42 + .12 * a.r.random())
        else:
            slab(t0, t1, 0, 1, .03, 'white', N=max(1, round((t1 - t0) / .8)), M=5); k = max(1, round((t1 - t0) / .72)); sw = .05
            [slab(t0, t1, q0, q1, .07, 'cream', N=k) for q0, q1 in ((0, .07), (.36, .41), (.93, 1))]; slab(t0, t1, .955, 1, .12, 'ochre', N=k)
            [slab(max(t0, lerp(t0, t1, i / k) - sw), min(t1, lerp(t0, t1, i / k) + sw), .07, .93, .066, 'cream', M=4) for i in range(k + 1)]
            for i in range(k):  # raised fields
                s0, s1 = lerp(t0, t1, i / k) + sw + .06, lerp(t0, t1, (i + 1) / k) - sw - .06
                if s1 - s0 > .12: slab(s0, s1, .12, .31, .048, 'white'); slab(s0, s1, .46, .88, .048, 'white', M=2)
    if D is not None:
        for s in (1, -1): slab(D + s * (dw + .0) - .045, D + s * (dw + .0) + .045, 0, min(1, dh + .05), .13, 'oak' if rough else 'ochre')
        slab(D - dw - .05, D + dw + .05, dh, dh + .055, .14, 'oak' if rough else 'ochre'); dh + .05 < 1 and slab(D - dw, D + dw, dh + .05, 1, .035, mt)
for dk, ws in WALLS.items(): a = A(f'walls_{dk}', FREE, ao=False, **ip); [bulkhead(a, w) for w in ws]
# the panels that the light ones are taken down in when she clears for action (src/strike.js): two bays of the framing each, and every
# doorway with its posts. Each stands in axes of its own: x along the wall from its middle, y up from the deck there, z square to the wall.
def panels(w):
    L = math.hypot(w['b']['x'] - w['a']['x'], w['b']['z'] - w['a']['z']); D = w['door']; dw = C['DOOR']; out = []
    for t0, t1 in [(0, L)] if D is None else [(0, D - dw), (D + dw, L)]:
        if t1 - t0 < .06: continue
        k = max(1, round((t1 - t0) / .72)); at = [lerp(t0, t1, min(i, k) / k) for i in range(0, k + 1, 2)] + ([t1] if k % 2 else [])
        if D is not None: at = [D - dw - .045 if abs(t - D + dw) < 1e-6 else D + dw + .045 if abs(t - D - dw) < 1e-6 else t for t in at]
        out += [(p, q, False) for p, q in zip(at, at[1:]) if q - p > .02]
    if D is not None: out.append((max(0, D - dw - .045), min(L, D + dw + .045), True))
    return sorted(out)
for dk, ws in WALLS.items():
    if dk in ('hold', 'orlop'): continue
    n = 0
    for w in ws:
        P0, P1 = V(w['a']['x'], 0, w['a']['z']), V(w['b']['x'], 0, w['b']['z']); L = (P1 - P0).length; u = (P1 - P0) / L
        for t0, t1, door in panels(w):
            c = P0 + u * ((t0 + t1) / 2); c.y = deckY(dk, c.x); ry = math.atan2(-u.z, u.x)
            a = A(f'panel_{dk}_{n:02d}', FREE, ao=False, panel=dict(deck=dk, x=c.x, y=c.y, z=c.z, ry=ry, w=t1 - t0, door=door)); n += 1
            with a.mat(Matrix.Rotation(-ry, 4, 'Y') @ Matrix.Translation(-c)): bulkhead(a, w, (t0, t1))
# the doors, each hanging from its hinges at the origin along x, shut (the page swings them: src/doors.js)
def door(name, w, h, rough, mats=None):
    a = A(name, FREE); m0, m1 = ('pine', 'oak') if rough else mats or ('cream', 'white')
    if rough:
        [a.box(w / 4 - .004, h, .032, (k + .5) * w / 4, h / 2 + .012, 0, m0, c=.004, grain=1) for k in range(4)]
        for f in (1, -1): [a.box(w - .05, .1, .022, w / 2, y, f * .026, m1, c=.005) for y in (.2, h * .52, h - .16)]
    else:
        a.box(w, h, .022, w / 2, h / 2 + .012, 0, m1, c=.003); sw = .085 if w > .6 else .055
        for f in (1, -1):
            [a.box(sw, h, .014, x, h / 2 + .012, f * .017, m0, c=.004) for x in (sw / 2, w - sw / 2)]; [a.box(w - 2 * sw + .004, hh, .014, w / 2, y, f * .017, m0, c=.004) for y, hh in ((.012 + .06, .12), (h * .46, .1), (h - .035, .094))]
            for y0, y1 in ((.13, h * .46 - .05), (h * .46 + .05, h - .082)): a.box(w - 2 * sw - .07, y1 - y0 - .07, .012, w / 2, (y0 + y1) / 2 + .006, f * .013, m1, c=.005)
    for f in (1, -1): a.cyl(.02, .012, w - .06, h * .53, f * .03, 'iron' if rough else 'brass', axis='z', seg=12); a.ball(.024, w - .06, h * .53, f * .058, 'iron' if rough else 'brass', 10, 8)
    for y in (h * .16, h * .84): a.cyl(.012, .09, .0, y, 0, 'iron' if rough else 'brass', seg=9); [a.box(.3 if rough else .07, .035, .006, .15 if rough else .035, y, f * (.04 if rough else .026), 'iron' if rough else 'brass', c=.002) for f in (1, -1)]
door('door_fine', .9, 1.55, False); door('door_low', .9, 1.44, False); door('door_rough', .9, 1.55, True); gd = C['GALLERY']['door']; door('door_leaf', gd['w'] / 2 - .008, gd['hi'] - gd['lo'] - .03, False); door('door_head', C['HEAD_DOOR']['w'] - .04, C['HEAD_DOOR']['h'] - .062, False, ('slate', 'ochre'))
# the captain's screen under the poop: glazed upper lights, a pair of open doors in the middle
a = A('screen_qd', FREE, ao=False, **ip); x = POOP_FWD - 4.6; y0, y1 = deckY('qd', x) + .02, deckY('poop', x) - .25; w = inner(x, y0 + 1); up_ = lambda z: cam(x, z, deckY('poop', x), max(.05, halfBreadth(x, deckY('poop', x) + .4) - BULWARK + .04)) - DTHS['poop'] + .006; a.loft([[(x - .025, y1 - .03, z), (x + .025, y1 - .03, z), (x + .025, up_(z), z), (x - .025, up_(z), z)] for z in np.linspace(-w, w, 15)], 'cream', smooth=20)
for s in (1, -1):
    z0 = .5; n = 6; pw = (w - z0) / n
    a.box(.05, .78, w - z0, x, y0 + .39, s * (w + z0) / 2, 'cream'); a.box(.09, .06, w - z0, x, y0 + .8, s * (w + z0) / 2, 'ochre'); a.box(.12, .12, w - z0, x, y1 - .06, s * (w + z0) / 2, 'ochre')
    for i in range(n): z = s * (z0 + pw * (i + .5)); [a.box(.02, .5, pw - .16, x + q * .03, y0 + .4, z, 'white', c=.006) for q in (1, -1)]; a.box(.012, y1 - y0 - .95, pw - .08, x, (y0 + .83 + y1 - .12) / 2, z, 'winglass', c=0); [a.box(.035, .022, pw - .08, x, y0 + .83 + k * (y1 - y0 - .95) / 3, z, 'white', c=.003) for k in (1, 2)]; a.box(.035, y1 - y0 - .95, .022, x, (y0 + .83 + y1 - .12) / 2, z, 'white', c=.003); a.box(.08, y1 - y0 - .1, .07, x, (y0 + y1) / 2, s * (z0 + pw * i), 'cream')
a.box(.12, .08, 1.1, x, y1 + .01, 0, 'ochre')
# --- edges round the open waist, breast rails, skid beams
a = A('waist', FREE, ao=False, **ip)
for x, s in ((QD_FWD, 1), (FC_AFT, -1)):
    w = inner(x, deckY('qd', x)); y = deckY('qd', x); a.box(.12, .34, 2 * w, x + s * .05, y - .1, 0, 'ochre', c=.015); a.box(.16, .06, 2 * w, x + s * .06, y + .1, 0, 'cream', c=.012); [a.lathe([(0, 0), (.09, 0), (.07, .1), (.08, 1.0), (.06, 1.5), (.1, 1.65), (0, 1.65)], 10, x + s * .02, deckY('upper', x) + .08, z, 'ochre') for z in (-2.0, 2.0)]
for s in (1, -1):
    for k in range(20): xa, xb = lerp(QD_FWD, FC_AFT, k / 20), lerp(QD_FWD, FC_AFT, (k + 1) / 20); za, zb = (halfBreadth(q, deckY('qd', q) + .4) - BULWARK - gw for q in (xa, xb)); a.beam((xa, deckY('qd', xa) - .12, s * za), (xb, deckY('qd', xb) - .12, s * zb), .12, .3, 'ochre', c=.012)
def rail(p0, p1, h, step=.24):
    p0, p1 = V(*p0), V(*p1); L = (p1 - p0).length; n = max(1, round(L / step)); a.beam(p0 + V(0, h, 0), p1 + V(0, h, 0), .15, .07, 'mahog', c=.018); a.beam(p0 + V(0, .06, 0), p1 + V(0, .06, 0), .1, .06, 'oak', c=.012)
    for i in range(n + 1): p = p0.lerp(p1, i / n); post = i in (0, n); (a.box(.09, h, .09, p.x, p.y + h / 2, p.z, 'mahog', c=.015) if post else a.lathe([(0, .08), (.022, .08), (.03, .14), (.016, .24), (.034, .42), (.018, h - .3), (.026, h - .14), (.02, h - .03), (0, h - .03)], 6, p.x, p.y, p.z, 'cream', smooth=60))
def across(x, dk, inset, gap, h=1.0):
    y = deckY(dk, x) + .1; w = halfBreadth(x, y) - BULWARK - .1 - inset; q = [-w, -gap - .45, -gap + .45, gap - .45, gap + .45, w]; [rail((x, y, q[i]), (x, y, q[i + 1]), h) for i in (0, 2, 4)]
across(QD_FWD - .1, 'qd', gw, 2.6); across(FC_AFT + .1, 'qd', gw, 2.6)
for s in (1, -1):
    pts = [(x, deckY('qd', x) + .04, s * (halfBreadth(x, deckY('qd', x) + .4) - BULWARK - gw + .08)) for x in np.linspace(QD_FWD, FC_AFT, 7)]; [rail(p, q, .95, .45) for p, q in zip(pts, pts[1:])]
for x in SKIDS: y = deckY('qd', x) + .2; w = halfBreadth(x, y) - BULWARK - gw + .2; a.box(.26, .28, 2 * w, x, y, 0, 'oak', c=.03)
for k in ('launch', 'barge', 'pinnace'):  # the boats' chocks, on every beam that lies under them
    b = BOATS[k]; y0 = deckY('qd', SKIDS[4]) + SKID_TOP + BOAT_KEEL + b['D']
    for x in SKIDS:
        if abs(x - b['x']) < b['L'] / 2 - .9: chock(a, b, x - b['x'], deckY('qd', x) + SKID_TOP - .03, y0, b['z'], x, b['B'] * .3)
a = A('poop_rail', FREE, ao=False, **ip); across(POOP_FWD - .1, 'poop', 0, 3.4); y = deckY('poop', POOP_FWD); a.box(.14, .3, 2 * inner(POOP_FWD, y), POOP_FWD + .02, y - .08, 0, 'ochre', c=.02); a.box(.2, .05, 2 * inner(POOP_FWD, y), POOP_FWD + .03, y + .09, 0, 'gold', c=.012)
# --- the hold: keelson, mast steps, riders, breast hooks and crutches, the ballast between its boardings, the platform of the magazine
FLOOR = C['FLOOR_TOP']; KH = C['KEELSON']['half']; B0, B1 = C['BALLAST']; Q0, Q1 = C['PLATFORM']
a = A('hold_frame', FREE, **ip); kx = [p[0] for p in C['KEELSON']['top']]; XK = sorted(set(kx) | set(np.arange(-20, 19.5, 2.5).tolist()))
def kring(x):
    t = keelson(x); H = [t, lerp(t, FLOOR, .5) if t - FLOOR > .6 else t - .02, FLOOR - .05]; w = lambda y: max(.04, min(KH, liner(x, y) + .02, halfBreadth(x, y) - .05))
    return [(x, y, w(y)) for y in H] + [(x, y, -w(y)) for y in H[::-1]]
a.loft([kring(x) for x in XK], 'oak', smooth=20)
for m in RIG['masts'].values():  # the steps, astride the keelson, with a knee either side
    f = m['foot']; x = m['x'] - f * math.sin(m['rake']); k = keelson(x); r = m['rl0']; w = min(1.3, 2 * (liner(x, k) + .02)) if x < 20 else min(1.3, 2 * (liner(x, f + .1) + .02)); y0, y1 = k - .06, f + .3
    a.box(2 * r + .5, y1 - y0, w, x, (y0 + y1) / 2, 0, 'oak', c=.04)
for x in C['RIDERS']:  # right across the keelson and up both sides, past the orlop, to the clamp of the lower deck
    top = deckY('lower', x) - C['BEAM_FOOT']['lower'] - C['CLAMP']['deep'] - .02; Y = [*np.linspace(FLOOR + .4, top, 15)]; half = [(max(KH + .1, liner(x, y) - .04), y) for y in Y]
    a.tube([(x, y, -z) for z, y in half[::-1]] + [(x, FLOOR + .32, -(KH + .1)), (x, keelson(x) + .1, -KH * .8), (x, keelson(x) + .1, KH * .8), (x, FLOOR + .32, KH + .1)] + [(x, y, z) for z, y in half], .17, 'oak', 4, up=(1, 0, 0))
for y in (-4.5, -3.3, -2.1): hook(a, y)
for x in (-24.2, -23.0, -21.8):  # crutches: the same aft, across the deadwood
    Y = [y for y in np.linspace(keelson(x) + .1, -2.3, 7)]; W = [(max(.12, liner(x, y) - .08), y) for y in Y]; a.tube([(x, y, -z) for z, y in W[::-1]] + [(x, Y[0] - .08, 0)] + [(x, y, z) for z, y in W], .16, 'oak', 4, up=(1, 0, 0))
for x, up_ in ((B0, .1), (B1, -.01)):  # the boardings that hold the ballast
    Y = np.linspace(FLOOR - .02, HOLD + up_, 5); W = [(max(.06, liner(x, y)) + .02, y) for y in Y]; a.loft([[(x + o, y, z) for z, y in W] + [(x + o, y, -z) for z, y in W[::-1]] for o in (-.04, .04)], 'pine', smooth=20)
a = A('ballast', FREE, ao=False, **ip); rings = []
for x in np.linspace(B0, B1, 60):
    top = [(x, HOLD + (.0 if abs(j - 4) < 3 else .05) + .03 * noise.noise(V(x * 2, j, 0)), (j / 4 - 1) * (max(.1, liner(x, HOLD)) + .02)) for j in range(9)]
    low = [(max(.05, liner(x, y)) + .02, y - .02) for y in np.linspace(HOLD - .2, FLOOR, 6)]; rings.append(top + [(x, y, z) for z, y in low] + [(x, y, -z) for z, y in low[::-1]])
a.loft(rings, 'plain', uv=[(p[0] / 4, p[2] / 4) for r in rings for p in r], smooth=45, tone=1)
a = A('hold_platform', FREE, **ip)  # boards athwart on bearers, sparkless: pegged with wood
MF = C['MAGAZINE']['floor']; n = round((Q1 - Q0) / .24)
for i in range(n):
    x0, x1 = (Q0 + (Q1 - Q0) * (i + q) / n for q in (.01, .99)); z = max(.1, min(liner(x, MF - .05) for x in (x0, x1)) + .02); a.box(x1 - x0, .05, 2 * z, (x0 + x1) / 2, MF - .025, 0, 'pine', c=.004, grain=2 if False else None, tone=.85 + .3 * a.r.random())
for z in (.62, -.62, 1.7, -1.7, 2.8, -2.8):  # and these on posts, that stand on the floor timbers or, further out, on her lining
    e = max((x for x in np.linspace(Q0, Q1, 40) if liner(x, MF - .17) > abs(z) + .06), default=Q0)
    if e < Q0 + 1: continue
    a.beam((Q0, MF - .11, z), (e, MF - .11, z), .12, .12, 'oak', c=.01)
    for x in np.arange(Q0 + .25, e - .1, 1.45):
        foot = next(y for y in np.linspace(FLOOR - .03, MF - .17, 60) if liner(x, y) > abs(z) + .03 or y > MF - .18) - .03; MF - .16 - foot > .08 and a.box(.14, MF - .16 - foot, .14, x, (MF - .16 + foot) / 2, z, 'oak', c=.012)
# --- the hanging magazines: boxes of stout boards let down between the beams of the orlop, on bearers slung from posts, with a landing and steps
a = A('hanging_magazines', FREE, **ip); HZ, HD = HG['z'], HG['deep']
for b in HG['boxes']:
    x0, xe = b['x0'], b['edge']; top = lambda x: deckY('orlop', x) + .092; low = lambda x: top(x) - HD; n = 8
    for i in range(n):  # the floor, laid athwart
        u, v = (lerp(x0, xe, (i + q) / n) for q in (.012, .988)); a.loft([[(u, low(u) - .05, z), (v, low(v) - .05, z), (v, low(v), z), (u, low(u), z)] for z in (-HZ + .002, HZ - .002)], 'pine', smooth=20, tone=.85 + .3 * a.r.random())
    wall = lambda P, Q, o, up: a.loft([[(p[0], low(p[0]) - .05, p[1]), (p[0] + o[0], low(p[0]) - .05, p[1] + o[1]), (p[0] + o[0], top(p[0]) + up, p[1] + o[1]), (p[0], top(p[0]) + up, p[1])] for p in (P, Q)], 'pine', smooth=20, tone=.82 + .3 * a.r.random())
    for s in (1, -1):
        k = round((xe - x0) / .24)
        for i in range(k): u, v = (lerp(x0, xe, (i + q) / k) for q in (.01, .99)); wall((u, s * HZ), (v, s * HZ), (0, s * HT), -.004)
    k = round(2 * HZ / .24)
    for i in range(k):
        u, v = (lerp(-HZ - HT, HZ + HT, (i + q) / k) for q in (.01, .99)); wall((x0, u), (x0, v), (-HT, 0), -.004); wall((xe, u), (xe, v), (HT, 0), -.004)
    for x in (x0 + .12, (x0 + xe) / 2, xe - .12): a.box(.13, .13, 2 * HZ + .52, x, low(x) - .115, 0, 'oak', c=.012)  # the bearers
    for x in (x0 + .12, xe - .12):  # and the posts they hang from, up to the carlings beside the opening
        for s in (1, -1): y1 = deckY('orlop', x) - C['BEAM_FOOT']['orlop'] + .1; y0 = low(x) - .17; a.box(.12, y1 - y0, .1, x, (y0 + y1) / 2, s * (HZ + HT + .055), 'oak', c=.012)
    for s in (1, -1):  # boarded breast high along the landing, either side of the steps
        k = 5
        for i in range(k):
            u, v = (s * lerp(HG['step'] + .06, HZ - .004, (i + q) / k) for q in (.01, .99)); a.loft([[(xe + .008, top(xe) - .01, z), (xe + .042, top(xe) - .01, z), (xe + .042, top(xe) + .95, z), (xe + .008, top(xe) + .95, z)] for z in (min(u, v), max(u, v))], 'pine', smooth=20, tone=.82 + .3 * a.r.random())
        a.box(.09, .05, HZ - HG['step'] - .05, xe + .025, top(xe) + .97, s * (HZ + HG['step'] + .05) / 2, 'oak', c=.01); a.box(.08, 1.0, .08, xe + .025, top(xe) + .47, s * (HG['step'] + .05), 'oak', c=.01)
        r = HG['run']; a.extrude([(xe - .002, top(xe) - .02), (xe - .16, top(xe) - .02), (xe - r - .03, low(xe - r) + .14), (xe - r - .03, low(xe - r) + .002), (xe - .002, low(xe) + .002)], .04, 0, 0, s * (HG['step'] + .03), 'oak', c=.006)
    for i in range(1, 4): x = xe - i * r / 4 + .06; a.box(.23, .04, 2 * HG['step'] + .02, x - .04, top(xe) - i * HD / 4 - .02, 0, 'oak', c=.006)
# --- the tiller under the beams of the middle deck, and the sweep on which its fore end travels (src/steering.js turns the tiller)
SG = C['STEER']; a = A('tiller', FREE, **ip); R = SG['R']
def tbar(r0, r1, w0, w1, h0, h1, mat, c=0): a.loft([[tillerAt(r, 0, u * h, v * w) for u, v in ((-1, -1), (-1, 1), (1, 1), (1, -1))] for r, w, h in ((r0, w0, h0), (r1, w1, h1))], mat, smooth=20)
tbar(-.62, .1, .11, .12, .11, .12, 'oak'); tbar(.1, .6, .12, .17, .12, .15, 'oak'); tbar(.6, R, .17, .105, .15, .1, 'oak')
for r in (.75, 1.5, 4.0, R - .14): k = (r - .6) / (R - .6); w = lerp(.17, .105, k) + .008; h = lerp(.15, .1, k) + .008; tbar(r - .03, r + .03, w, w, h, h, 'iron')
a.tube([tillerAt(R - .1, 0, .1), tillerAt(R + .01, 0, .125), tillerAt(R + .12, 0, .125), tillerAt(R + .165, 0, .1)], .021, 'iron', 8, res=3); a.ball(.03, *tillerAt(R + .165, 0, .1), 'iron', 8, 6)  # the gooseneck, that rides on the sweep
for s in (1, -1): a.torus(.045, .013, *tillerAt(R - .12, 0, 0, s * .14), 'iron', 12, 6)
a = A('tiller_sweep', FREE, **ip); T_ = np.linspace(-SG['end'], SG['end'], 41); r0, r1 = SG['sweep']; d = SG['deep']
a.loft([[tillerAt(r, t, u) for r, u in ((r0, -d), (r1, -d), (r1, d), (r0, d))] for t in T_], 'oak', smooth=20)
a.loft([[tillerAt(r, t, u) for r, u in ((r0 + .03, d - .015), (r1 - .03, d - .015), (r1 - .03, d + .012), (r0 + .03, d + .012))] for t in T_], 'iron', smooth=20)  # shod with iron, greased
def over(x, z): return cam(x, z, deckY('middle', x), hw(x, deckY('middle', x))) - DTHS['middle']
for t in np.linspace(-SG['end'] + .03, SG['end'] - .03, 7):  # hung from the deck above by iron straps on its fore side
    p = tillerAt(r1 + .012, t, -d); q = tillerAt(r1 + .012, t, d); a.tube([p, q, V(q.x + .02, over(q.x + .02, q.z) + .01, q.z)], .018, 'iron', 8, res=2); m = tillerAt((r0 + r1) / 2, t, -d - .008); a.beam(tillerAt(r0 + .01, t, -d - .008), tillerAt(r1 + .025, t, -d - .008), .05, .014, 'iron')
a = A('rudder_head', FREE, **ip); y = deckY('middle', -28.3) + .03; x0, x1 = PXH - .94, PXH + .13  # a panelled case over it in the wardroom
for s in (1, -1): a.box(x1 - x0, .78, .03, (x0 + x1) / 2, y + .39, s * .5, 'cream', c=.004); a.box(x1 - x0 - .3, .5, .012, (x0 + x1) / 2 + .05, y + .39, s * .52, 'white', c=.004)
a.box(.03, .78, 1.03, x1, y + .39, 0, 'cream', c=.004); [a.box(.012, .5, .4, x1 + .02, y + .39, s * .24, 'white', c=.004) for s in (1, -1)]; a.box(x1 - x0 + .05, .035, 1.1, (x0 + x1) / 2 + .02, y + .797, 0, 'mahog', c=.01)
