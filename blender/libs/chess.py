"""A turned chess set of the old English pattern (before Staunton), in ivory and ebony, with the
game in progress: the position after the opening moves of a real sort of game, men taken at the side."""
from lib.kit import *
SQ = .052
def foot(r, h=.0): return [(0, 0), (r, 0), (r * 1.02, .003), (r * .98, .007), (r * .84, .0095), (r * .88, .0125), (r * .78, .0155)]
def turned(a, prof, m, seg=11):
    """Rounds every swelling of the profile the way a gouge does; steps under 2 mm stay crisp."""
    q = []; n = len(prof)
    for i in range(n - 1):
        p0, p1, p2, p3 = (Vector(prof[max(0, min(n - 1, j))]) for j in (i - 1, i, i + 1, i + 2)); k = 4 if (p2 - p1).length > .0035 and i else 1
        if (p1 - p0).length < .0035: p0 = p1 - (p2 - p1) * .4
        if (p3 - p2).length < .0035: p3 = p2 + (p2 - p1) * .4
        for j in range(k): t = j / k; v = .5 * (2 * p1 + (p2 - p0) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (3 * p1 - p0 - 3 * p2 + p3) * t ** 3); q.append((max(0, v.x), v.y))
    a.lathe(q + [prof[-1]], seg, mat=m, smooth=50, tone=1)
def piece(a, k, m):
    if k == 'P': turned(a, foot(.0135) + [(.0062, .021), (.0046, .029), (.0085, .0315), (.0088, .0335), (.0052, .0355), (.0084, .0415), (.0078, .0465), (.0045, .0498), (0, .0508)], m)
    if k == 'R':
        turned(a, foot(.0165) + [(.0098, .022), (.0085, .04), (.0118, .043), (.0122, .046), (.0106, .048), (.0112, .058), (.0085, .058), (.0085, .053), (0, .053)], m)
        for i in range(6): a.box(.0036, .005, .0048, .0099 * math.cos(i * TAU / 6), .0598, .0099 * math.sin(i * TAU / 6), m, ry=-i * TAU / 6, c=.0006, tone=1)
    if k == 'B': turned(a, foot(.0155) + [(.0068, .024), (.005, .042), (.01, .0455), (.0104, .0478), (.0062, .05), (.0088, .056), (.0092, .061), (.0062, .069), (.0026, .0735), (.0036, .0755), (.003, .0785), (0, .0795)], m); a.box(.007, .0011, .0125, .0052, .066, 0, 'ink' if m == 'ivory' else 'ivory', rz=.75, c=0)
    if k == 'N':
        turned(a, foot(.0165) + [(.0092, .02), (.0085, .026), (.0115, .029), (.0112, .032), (0, .033)], m)
        q = [(-.0105, .031), (.0085, .031), (.0068, .0385), (.0035, .0445), (.0042, .0485), (.0095, .0478), (.0138, .0455), (.0168, .0478), (.0165, .0515), (.0108, .0575), (.0062, .0625), (.0035, .0645), (.0018, .069), (-.0005, .065), (-.0055, .0625), (-.0098, .056), (-.0118, .047), (-.0118, .038)]
        h = lambda t: (t.extrude(q, .0092, mat=m, c=.0022), t.tube([(-.002, .03, 0), (-.0035, .042, 0), (-.0012, .053, 0)], [.0098, .0082, .0066], m, 12, res=3), [t.ball(.0052, .001, .055, z, m, 10, 7, s=(1.2, 1.1, .7)) for z in (-.0026, .0026)], [t.ball(.003, -.0118 + .0014 * abs(i - 1.5), .038 + i * .0066, 0, m, 8, 6, s=(1, 1.1, 1.1)) for i in range(5)])
        a.fuse(h, m, .0007, .1, 2, tone=1); o = 'ink' if m == 'ivory' else 'ivory'; [(a.ball(.0009, .0068, .0573, z * .0052, o, 6, 4), a.ball(.0006, .0152, .0492, z * .0042, o, 5, 4)) for z in (1, -1)]
    if k == 'Q': turned(a, foot(.0175) + [(.0076, .027), (.0054, .054), (.0112, .0585), (.0116, .061), (.0066, .0635), (.0068, .067), (.0112, .078), (.0104, .0795), (.0045, .0785), (.0034, .083), (.0042, .0855), (0, .0885)], m); [a.ball(.0017, .0106 * math.cos(t), .0797, .0106 * math.sin(t), m, 6, 4) for t in np.arange(0, 6.2, TAU / 9)]
    if k == 'K': turned(a, foot(.018) + [(.0082, .029), (.0058, .059), (.0118, .0635), (.0122, .0665), (.0072, .069), (.0074, .073), (.0118, .0845), (.0108, .087), (.0058, .0905), (.0026, .0925), (.0034, .095), (0, .0965)], m); a.box(.0024, .0125, .0024, 0, .1015, 0, m, c=.0005, tone=1); a.box(.0024, .0025, .0085, 0, .1025, 0, m, c=.0005, tone=1)
# files along x (a..h), ranks along z (1 nearest +z): ivory at +z
GAME = {'ivory': 'Kg1 Qd1 Ra1 Rf1 Bc4 Bg5 Nc3 Nf3 Pa2 Pb2 Pc2 Pf2 Pg2 Ph2 Pe4 Pd3', 'ebony': 'Kg8 Qe7 Ra8 Rf8 Bc5 Bg4 Nd4 Nf6 Pa7 Pb7 Pc7 Pf7 Pg7 Ph6 Pe5 Pd6'}
# the crew's game, further on: the men taken stand beside the board, the king's knight is in the player's hand
CREW = {'ivory': 'Kg1 Qd1 Ra1 Rf1 Bc4 Nc3 Pa2 Pb2 Pc2 Pf2 Pg2 Pe4', 'ebony': 'Kg8 Qe7 Ra8 Rf8 Bc5 Bg4 Nf6 Pa7 Pb7 Pc7 Pf7 Pg7 Pe5'}
def game(a, pos=GAME):
    W = SQ * 8; a.box(W + .05, .022, W + .05, 0, .011, 0, 'dark', c=.004); a.box(W + .012, .002, W + .012, 0, .0225, 0, 'maple', c=0, tone=.9)
    for i in range(8):
        for j in range(8): a.box(SQ - .0006, .002, SQ - .0006, (i - 3.5) * SQ, .0238, (3.5 - j) * SQ, 'maple' if (i + j) % 2 else 'dark', c=0, tone=a.r.uniform(.86, 1.06))
    for m, men in pos.items():
        for q in men.split():
            with a.at((ord(q[1]) - 100.5) * SQ + a.r.uniform(-.003, .003), .0248, (4.5 - int(q[2])) * SQ + a.r.uniform(-.003, .003), ry=(pi / 2 if m == 'ivory' else -pi / 2) + a.r.uniform(-.3, .3)): piece(a, q[0], m)
def table(a, h=.72):
    a.box(.74, .026, .62, 0, h - .013, 0, 'oak', c=.008); a.box(.6, .07, .48, 0, h - .06, 0, 'oak'); [a.lathe([(.016, 0), (.024, .03), (.018, .06), (.028, h * .5), (.02, h * .72), (.03, h * .78), (.03, h - .03)], 9, x, 0, z, 'oak', smooth=55) for x in (-.27, .27) for z in (-.21, .21)]
if __import__('sys').argv[-1] == 'chess':
    a = Asset('chess_set', GROUND, aod=.12); game(a)
    a = Asset('chess_table', GROUND, aod=.3, solid=True, clear=True); table(a); a.use(game, 0, .72, 0, pos=CREW)
    for i, (k, m) in enumerate((('P', 'ebony'), ('P', 'ebony'), ('N', 'ebony'))): a.use(piece, .29 + (i % 2) * .035, .72, .2 - i * .04, k=k, m=m)
    for i, (k, m) in enumerate((('P', 'ivory'), ('P', 'ivory'), ('B', 'ivory'))): a.use(piece, -.3 - (i % 2) * .03, .72, -.22 + i * .042, k=k, m=m)
    a.use(mug, .31, .72, -.24); a.use(mug, -.32, .72, .23, ry=2); a.use(candle, .32, .72, -.08, h=.07, stick='pewter')
    a = Asset('chess_table_fine', GROUND, aod=.3, solid=True, clear=True); a.cyl(.36, .026, 0, .707, 0, 'mahog', seg=30, c=.01); a.lathe([(.05, .1), (.03, .2), (.05, .3), (.028, .42), (.045, .52), (.03, .62), (.1, .69)], 14, mat='mahogd', smooth=60); [a.tube([(0, .2, 0), (.16 * math.cos(t), .18, .16 * math.sin(t)), (.33 * math.cos(t), .03, .33 * math.sin(t))], [.04, .03, .022], 'mahogd', 9, res=4) for t in (.5, 2.6, 4.7)]; a.use(game, 0, .72, 0); a.use(wglass, .29, .72, .12); a.use(wglass, -.29, .72, -.12)
    for k in 'PRNBQK': b = Asset(f'chess_{k}', GROUND, aod=.05); piece(b, k, 'ivory')
