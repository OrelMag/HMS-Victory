"""The ship's inside, modelled in place: decks and hatchways, beams with their knees, pillars,
ladders, panelled bulkheads with doors, waterways, hold riders, ballast."""
from lib.kit import *
from lib.ship import *
COMP = C['COMPANIONS']; HOLD = C['HOLD_FLOOR']
A = Asset
ip = dict(inplace=True)
hw = lambda x, y: max(0, halfBreadth(x, y + .25) - .1)
inner = lambda x, y: max(.05, halfBreadth(x, y) - SKIN)
cam = lambda x, z, y, w: y + .1 * (1 - min(1, (z / max(.5, w)) ** 2))
def holes(n): return [h for h in HATCHES if n != 'orlop' or -14 < h['x'] < 15]
# --- decks: a grid whose lines run along the hatch edges, so the hatchways are clean openings
DTH = .1  # four-inch deck
def deck(name, x0, x1, hs, zfn=None, bulw=0):
    a = A(f'deck_{name}', FREE, ao=False, **ip) if isinstance(name, str) else name[0]; dn = name if isinstance(name, str) else name[1]
    xs = {round(x0, 4), round(x1, 4)} | {round(h['x'] + s * h['w'] / 2, 4) for h in hs for s in (1, -1)}; xs = sorted(x for x in xs if x0 <= x <= x1)
    X = []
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
deck('orlop', xStern(DECK['orlop']) + .35, xBow(DECK['orlop']) - .5, holes('orlop')); deck('lower', xStern(DECK['lower']) + .25, xBow(DECK['lower']) - .35, HATCHES); deck('middle', xStern(DECK['middle']) + .25, xBow(DECK['middle']) - .35, HATCHES); deck('upper', xStern(DECK['upper']) + .6, round(BEAK['x'] - .12, 4), HATCHES)
a = A('deck_qd', FREE, ao=False, **ip); gw = C['GANGWAY']
deck((a, 'qd'), xStern(DECK['qd']) + .4, QD_FWD, [C['SKYLIGHT']], None, BULWARK - .04); deck((a, 'qd'), FC_AFT, round(BEAK['x'] - .12, 4), [], lambda w: (-w, w), BULWARK - .04); deck((a, 'qd'), QD_FWD, FC_AFT, [], lambda w: (w - gw, w), BULWARK - .04); deck((a, 'qd'), QD_FWD, FC_AFT, [], lambda w: (-w, -w + gw), BULWARK - .04)
a = A('deck_poop', FREE, ao=False, **ip); deck((a, 'poop'), xStern(DECK['poop']) + .4, POOP_FWD, [], lambda w: (-w, w), BULWARK - .04)
# --- framing of each deck seen from below and at its edges
def framing(lo, y_of, hs, spans, name):
    """Coamings, waterways and beams with hanging and lodging knees that belong to deck `name`."""
    a = A(f'frame_{name}', FREE, ao=False, **ip); bw = .4 if name in ('qd', 'poop') else .25; bi = BULWARK - .04 if bw == .4 else .1
    under = lambda x, z: cam(x, z, deckY(name, x), max(.05, halfBreadth(x, deckY(name, x) + bw) - bi)) - DTH + .006
    foot = C['BEAM_FOOT'][name]
    def timber(x, z0, z1, d=.26, up=0):
        """A beam rounded up like the deck it carries, above and below."""
        h = d / 2; n = max(1, math.ceil(abs(z1 - z0) / .6)); y = lambda z: under(x, z) - .006 + DTH - foot + up; a.loft([[(x - h, y(z) + .02, z), (x - h + .02, y(z), z), (x + h - .02, y(z), z), (x + h, y(z) + .02, z), (x + h, under(x, z), z), (x - h, under(x, z), z)] for z in np.linspace(z0, z1, n + 1)], 'cream', smooth=20)
    for h in hs:
        y = deckY(name, h['x']) + .1; hx, hz = h['w'] / 2 + .09, h['d'] / 2 + .09
        for s in (1, -1): a.box(h['w'] + .36, .3, .18, h['x'], y + .06, s * hz, 'dark', c=.018); a.box(.18, .3, h['d'], h['x'] + s * hx, y + .06, 0, 'dark', c=.018); a.box(h['w'] + .36, .012, .03, h['x'], y + .213, s * hz, 'iron', c=0)
        for s in (1, -1):  # carlings either side of the opening, and half-beams across its ends
            q = under(h['x'], hz) - .004; a.beam((h['x'] - h['w'] / 2 - .2, deckY(name, h['x'] - h['w'] / 2 - .2) - .22, s * (h['d'] / 2 + .1)), (h['x'] + h['w'] / 2 + .2, deckY(name, h['x'] + h['w'] / 2 + .2) - .22, s * (h['d'] / 2 + .1)), .2, .36, 'cream', c=.02); timber(h['x'] + s * (h['w'] / 2 + .1), -h['d'] / 2, h['d'] / 2, .2, .03)
    for x0, x1 in spans:
        x = x0 + .4
        while x < x1:
            y = deckY(name, x) - .19; w = max(.05, liner(x, y - .2)) + .03
            if w > .7:
                inh = [h for h in (hs if name in ('qd', 'poop') else HATCHES) if abs(x - h['x']) < h['w'] / 2 + .05]
                waist = name == 'qd' and QD_FWD < x < FC_AFT
                if inh or waist:
                    z0 = inh[0]['d'] / 2 + .18 if inh else max(.6, inner(x, y) - gw - .05); [timber(x, s * z0, s * w) for s in (1, -1)]
                else: timber(x, -w, w)
                if w > 1.6:
                    k = .78 if name in ('middle', 'upper', 'lower') else .5; yb = y - .2; wl = inner(x, yb - k) - 0
                    gd = C['GALLERY']['door']; k0 = name in ('upper', 'qd') and abs(x + .17 - gd['x']) < gd['w'] / 2 + .1  # no knee in the door of a quarter gallery
                    for s in () if k0 else (1, -1): a.extrude([(w + .02, 0), (w - .62, 0), (w - .56, -.13), (w - .28, -.2), (min(w, wl) - .13, -.42 * k / .5 * .8), (min(w, wl) - .1, -k), (wl + .03, -k)] if s > 0 else [(-(w + .02), 0), (-(w - .62), 0), (-(w - .56), -.13), (-(w - .28), -.2), (-(min(w, wl) - .13), -.42 * k / .5 * .8), (-(min(w, wl) - .1), -k), (-(wl + .03), -k)], .16, x + .17, yb + .06, 0, 'cream', ry=-pi / 2, c=.014)
            x += 1.25
    # waterway: a heavy timber in the angle of deck and side
    if name != 'poop':
        X = np.arange(max(-26.8, xStern(DECK[name]) + 1.0), BEAK['x'] - .15 if name in ('upper', 'qd') else min(27.2, xBow(DECK[name]) - 1.2), .7)
        for s in (1, -1): a.loft([[(x, deckY(name, x) + yy, s * min(inner(x, deckY(name, x) + .2) - dz, inner(x, deckY(name, x) + yy) + .06 - dz * .5)) for dz, yy in ((-.08, -.02), (.2, -.02), (.2, .07), (.09, .2), (-.08, .2))] for x in X], 'oak' if name not in ('qd',) else 'ochre', caps=True, smooth=30)
framing(0, 0, holes('orlop'), [(-26.2, 26.8)], 'orlop'); framing(0, 0, HATCHES, [(-26.5, 27.3)], 'lower'); framing(0, 0, HATCHES, [(-26.8, 27.4)], 'middle'); framing(0, 0, HATCHES, [(-27, 26.7)], 'upper'); framing(0, 0, [C['SKYLIGHT']], [(-27.5, 26.7)], 'qd'); framing(0, 0, [], [(-28.2, POOP_FWD)], 'poop')
# the bowsprit's step on the upper deck, before the foremast, and its partners in the forecastle
bsp = RIG['bowsprit']; bt = math.radians(bsp['steeve']); hx_ = bsp['x'] + bsp['from'] * math.cos(bt); hy_ = bsp['y'] + bsp['from'] * math.sin(bt); a = next(q for q in ASSETS if q.name == 'frame_upper')
for s in (1, -1): y = deckY('upper', hx_); a.box(.34, hy_ + .42 - y, .3, hx_ - .02, (y + hy_ + .42) / 2 - .02, s * .34, 'oak', c=.025)
y = deckY('upper', hx_); a.box(.3, .3, .98, hx_ + .02, hy_ - .62, 0, 'oak', c=.025); a.box(.24, .16, .98, hx_ - .02, hy_ + .5, 0, 'oak', c=.02)
a = next(q for q in ASSETS if q.name == 'frame_qd'); xc_ = bsp['x'] + (deckY('qd', 24.6) + .1 - bsp['y']) / math.tan(bt); y = deckY('qd', xc_) + .14
for s in (1, -1): a.box(2.5, .16, .2, xc_, y, s * .58, 'oak', c=.02); a.box(.2, .16, .98, xc_ + s * 1.16, y, 0, 'oak', c=.02)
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
def lanes(a, k):
    """Gratings over those lanes of deck k's ladderways that no ladder comes up."""
    for h in holes(stk[k]):
        if not h.get('ladder'): continue
        y = deckY(stk[k], h['x']) + COAM; w, dd = h['w'], h['d']; a.box(.12, .3, dd, h['x'], y - .15, 0, 'dark', c=.012)
        for s in (1, -1):
            if k and s == (1 if (k - 1) % 2 else -1) and (k > 1 or -14 < h['x'] < 15): continue
            x0, x1 = sorted((h['x'] + s * .06, h['x'] + s * w / 2)); nx, nz = round((x1 - x0) / .105), round(dd / .105)
            [a.box(.052, .055, dd, x0 + (i + .5) * (x1 - x0) / nx, y - .03, 0, 'oak', c=.005) for i in range(nx)]; [a.box(x1 - x0, .045, .05, (x0 + x1) / 2, y - .03, -dd / 2 + (j + .5) * dd / nz, 'oak', c=.004) for j in range(nz)]
            [a.box(x1 - x0, .09, .07, (x0 + x1) / 2, y - .1, z, 'oak', c=.008) for z in (-dd / 2 + .04, 0, dd / 2 - .04)]
for i in range(3):
    a = A(f'ladders_{stk[i]}', FREE, **ip); lanes(a, i)
    for L in C['LAD']:
        q = L['s'] if i % 2 else L['p']; h = next(h for h in HATCHES if h['name'] == L['h'])
        if i == 0 and not -14 < h['x'] < 15: continue
        ladder(a, (q['x'], deckY(stk[i], h['x']) + COAM, q['zFoot']), (q['x'], deckY(stk[i + 1], h['x']) + COAM, q['zTop']))
a = A('ladders_hold', FREE, **ip); q = C['HOLDLAD']; ladder(a, (q['x'], HOLD, q['zFoot']), (q['x'], deckY('orlop', q['x']) + COAM, q['zTop']))
for n in ('upper', 'qd'):
    a = A(f'ladders_{n}', FREE, **ip)
    if n == 'upper': lanes(a, 3)
    for c in COMP:
        if c['from'] == n: [ladder(a, (c['x'], deckY(n, c['x']) + .05, s * c['z']), (c['x'] + c['run'], deckY(c['to'], c['x'] + c['run']), s * c['z'])) for s in (1, -1)]
# --- pillars: turned stanchions with square heads
for lo, hi in zip(stk, stk[1:]):
    a = A(f'pillars_{lo}', FREE, **ip)
    for x in C['PILLARS'][lo]:
            y0, y1 = deckY(lo, x) + .1, deckY(hi, x) + .1 - C['BEAM_FOOT'][hi]; H = y1 - y0
            a.box(.2, .12, .2, x, y0 + .05, 0, 'oak', c=.015); a.lathe([(0, .1), (.085, .1), (.095, .14), (.075, .2), (.088, .3), (.088, H - .36), (.07, H - .26), (.1, H - .2), (.1, H - .14), (0, H - .14)], 10, x, y0, 0, 'oak', smooth=50); a.box(.21, .16, .21, x, y1 - .07, 0, 'oak', c=.015)
# --- bulkheads
WALLS = {}
for w in C['walls']: WALLS.setdefault(w['deck'], []).append(w)
AB = dict(hold='orlop', orlop='lower', lower='middle', middle='upper', upper='qd', qd='poop')
def bulkhead(a, w):
    """Panelled framing both sides of thin boarding; ends that meet the ship's side follow its curve."""
    dk = w['deck']; rough = dk in ('hold', 'orlop', 'lower'); P0, P1 = V(w['a']['x'], 0, w['a']['z']), V(w['b']['x'], 0, w['b']['z']); L = (P1 - P0).length; u = (P1 - P0) / L; n = V(-u.z, 0, u.x)
    y0 = lambda x: (HOLD if dk == 'hold' else deckY(dk, x)); y1 = lambda x: deckY(AB[dk], x) - (.4 if dk != 'hold' else .45)
    ath = abs(u.z) > .5; D = w['door']; dw = C['DOOR']
    def ends(q, t):  # height q (0..1), distance t along: pull in to the hull where it curves
        p = P0 + u * t; y = lerp(y0(p.x), y1(p.x), q); lim = inner(p.x, y) - .0
        if abs(p.z) > lim: p.z = math.copysign(lim, p.z)
        elif ath and (t < .01 or t > L - .01) and lim - abs(p.z) < 1.1: p.z = math.copysign(lim, p.z)
        return V(p.x, y, p.z)
    mt, mp = (('pine', 'oak') if rough else ('cream', 'white'))
    def slab(t0, t1, q0, q1, th, mat, off=0, N=1, M=1, tone=None):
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
            k = max(1, round((t1 - t0) / .24)); 
            for i in range(k): slab(lerp(t0, t1, i / k) + .003, lerp(t0, t1, (i + 1) / k) - .003, 0, 1, .035, 'pine', M=3, tone=.82 + .3 * a.r.random())
            [slab(t0, t1, q, q + .055, .085, 'oak', N=max(1, round((t1 - t0) / 1.2))) for q in (.1, .5, .9)]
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
# the doors, each hanging from its hinges at the origin along x, shut (the page swings them: src/doors.js)
def door(name, w, h, rough):
    a = A(name, FREE); m0, m1 = ('pine', 'oak') if rough else ('cream', 'white')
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
door('door_fine', .9, 1.55, False); door('door_low', .9, 1.44, False); door('door_rough', .9, 1.55, True); gd = C['GALLERY']['door']; door('door_leaf', gd['w'] / 2 - .008, gd['hi'] - gd['lo'] - .03, False)
# the captain's screen under the poop: glazed upper lights, a pair of open doors in the middle
a = A('screen_qd', FREE, ao=False, **ip); x = POOP_FWD - 4.6; y0, y1 = deckY('qd', x) + .02, deckY('poop', x) - .25; w = inner(x, y0 + 1); up_ = lambda z: cam(x, z, deckY('poop', x), max(.05, halfBreadth(x, deckY('poop', x) + .4) - BULWARK + .04)) - DTH + .006; a.loft([[(x - .025, y1 - .03, z), (x + .025, y1 - .03, z), (x + .025, up_(z), z), (x - .025, up_(z), z)] for z in np.linspace(-w, w, 15)], 'cream', smooth=20)
for s in (1, -1):
    z0 = .5; n = 6; pw = (w - z0) / n
    a.box(.05, .78, w - z0, x, y0 + .39, s * (w + z0) / 2, 'cream'); a.box(.09, .06, w - z0, x, y0 + .8, s * (w + z0) / 2, 'ochre'); a.box(.12, .12, w - z0, x, y1 - .06, s * (w + z0) / 2, 'ochre')
    for i in range(n): z = s * (z0 + pw * (i + .5)); [a.box(.02, .5, pw - .16, x + q * .03, y0 + .4, z, 'white', c=.006) for q in (1, -1)]; a.box(.012, y1 - y0 - .95, pw - .08, x, (y0 + .83 + y1 - .12) / 2, z, 'winglass', c=0); [a.box(.035, .022, pw - .08, x, y0 + .83 + k * (y1 - y0 - .95) / 3, z, 'white', c=.003) for k in (1, 2)]; a.box(.035, y1 - y0 - .95, .022, x, (y0 + .83 + y1 - .12) / 2, z, 'white', c=.003); a.box(.08, y1 - y0 - .1, .07, x, (y0 + y1) / 2, s * (z0 + pw * i), 'cream')
a.box(.12, .08, 1.1, x, y1 + .01, 0, 'ochre')
# --- edges round the open waist, breast rails, skid beams
a = A('waist', FREE, ao=False, **ip)
for x, s in ((QD_FWD, 1), (FC_AFT, -1)):
    w = inner(x, deckY('qd', x)); y = deckY('qd', x); a.box(.12, .34, 2 * w, x + s * .05, y - .1, 0, 'ochre', c=.015); a.box(.16, .06, 2 * w, x + s * .06, y + .1, 0, 'cream', c=.012); [a.lathe([(0, 0), (.09, 0), (.07, .1), (.08, 1.0), (.06, 1.5), (.1, 1.65), (0, 1.65)], 10, x + s * .02, deckY('upper', x) + .08, z, 'ochre') for z in (-3.2, -1.3, 1.3, 3.2)]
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
for x in (3.6, 7.0, 10.4, 13.8): y = deckY('qd', x) + .2; w = halfBreadth(x, y) - BULWARK - gw + .2; a.box(.26, .28, 2 * w, x, y, 0, 'oak', c=.03)
for x, zs in ((5.6, (0, 2.95, -2.9)), (11.6, (0, 2.95, -2.9))):  # boat chocks
    for z, d in zip(zs, (1.0, .75, .75)): a.extrude([(-.75 * d, 0), (.75 * d, 0), (.7 * d, .4), (.35 * d, .16), (0, .1), (-.35 * d, .16), (-.7 * d, .4)], .14, x, deckY('qd', x) + .3, z, 'oak', ry=pi / 2, c=.02)
a = A('poop_rail', FREE, ao=False, **ip); across(POOP_FWD - .1, 'poop', 0, 3.4); y = deckY('poop', POOP_FWD); a.box(.14, .3, 2 * inner(POOP_FWD, y), POOP_FWD + .02, y - .08, 0, 'ochre', c=.02); a.box(.2, .05, 2 * inner(POOP_FWD, y), POOP_FWD + .03, y + .09, 0, 'gold', c=.012)
# --- the hold: keelson, riders, mast steps, the ballast
a = A('hold_frame', FREE, **ip); a.beam((-21, HOLD - .02, 0), (20, HOLD - .02, 0), .5, .3, 'oak', c=.03)
for x in np.arange(-18, 19, 3.0):
    for s in (1, -1): pts = [(x, y, s * (inner(x, y) - .04)) for y in np.linspace(HOLD - .1, DECK['orlop'] + sheer(x) - .5, 8)]; a.tube(pts, .17, 'oak', 4, up=(1, 0, 0))
for m in ('main', 'fore'): x = MASTS[m]['x']; a.box(1.5, .5, 1.3, x, HOLD + .2, 0, 'oak', c=.05)
a = A('ballast', FREE, ao=False, **ip); FLOOR = KEEL + .55; rings = []
for x in np.arange(-21, 20.4, .6):
    top = [(x, HOLD + (.0 if abs(j - 4) < 3 else .05) + .03 * noise.noise(V(x * 2, j, 0)), (j / 4 - 1) * (max(.1, liner(x, HOLD)) + .02)) for j in range(9)]
    low = [(max(.05, liner(x, y)) + .02, y - .02) for y in np.linspace(HOLD - .3, FLOOR, 5)]; rings.append(top + [(x, y, z) for z, y in low] + [(x, y, -z) for z, y in low[::-1]])
a.loft(rings, 'plain', uv=[(p[0] / 4, p[2] / 4) for r in rings for p in r], smooth=45, tone=1)
# --- tiller under the beams of the middle deck
a = A('tiller', FREE, **ip); y = deckY('middle', -24) - .5; a.beam((-27.6, y, 0), (-19.8, y + .05, 0), .3, .3, 'oak', c=.05); [a.box(.05, .34, .34, x, y + .01, 0, 'iron') for x in (-27.2, -26.6, -22)]; [a.tube([(-19.9, y + .05, s * .15), (-20.4, y, s * 2.4), (-20.8, y, s * 4.6)], .03, 'rope', 5, res=3) for s in (1, -1)]; a.box(.4, .1, 9.4, -20.6, y - .22, 0, 'oak', c=.02)
