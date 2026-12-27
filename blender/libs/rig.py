"""Masts, tops, caps, yards, bowsprit, gaff and boom. Masts in the mast's own axes (foot at the
waterline height), yards along z about their slings, gaff and boom along +x from the jaws."""
from lib.kit import *
from lib.ship import RIG
def spar(a, L, r, mat='slate', seg=10, oct_=True, end=.45):
    """Yard along z, thick in the slings."""
    p = [(r * (1 - (1 - end) * (i / 10) ** 1.6), i / 10 * L / 2) for i in range(11)]
    prof = [(q[0], -q[1]) for q in p[:0:-1]] + p; a.lathe([(0, -L / 2)] + prof + [(0, L / 2)], seg, mat=mat, axis='z')
    if oct_: a.lathe([(0, -L * .122), (r * .98, -L * .122), (r * 1.09, -L * .12), (r * 1.09, L * .12), (r * .98, L * .122), (0, L * .122)], 8, mat=mat, axis='z', poly=True, smooth=10)
for name, m in RIG['masts'].items():
    h = m['h']; s = m['scale']; d0 = m['d0']; a = Asset(f'mast_{name}', FREE, ao=True, aod=1.2)
    y0 = m['foot']
    a.lathe([(0, y0), (m['rl0'], y0), (m['rl0'], d0), (m['rl0'] * .97, (d0 + h['topY']) / 2), (m['rl1'] * 1.05, h['topY']), (0, h['topY'])], 18, mat='ochre' if False else 'pine')
    y = d0 + 3.3
    while y < h['topY'] - 1.6:  # wooldings: turns of rope between wooden hoops
        r = m['rl0'] + (m['rl1'] * 1.05 - m['rl0']) * (y - d0) / (h['topY'] - d0); [a.torus(r + .012, .022, 0, y + k * .042, 0, 'tar', 18, 4) for k in range(6)]; [a.cyl(r + .045, .05, 0, y + q, 0, 'pine', seg=18, c=.008) for q in (-.05, .26)]; y += 1.55
    a.cyl(m['rl0'] * 1.45, .16, 0, d0 + (2.1 if name != 'mizzen' else 4.0), 0, 'canvasd', r1=m['rl0'] * 1.12, seg=18)  # mast coat at the weather deck
    H, T0 = h['lowerHead'], h['topY']; a.box(m['rl1'] * 1.7, H - T0, m['rl1'] * 1.7, 0, (H + T0) / 2, 0, 'slate', c=.03)
    [a.extrude([(-.3 * s, 0), (.34 * s, 0), (.42 * s, 2.2 * s), (-.34 * s, 2.2 * s)], .14, 0, T0 - 2.25 * s, q * (m['rl1'] + .05), 'slate', c=.02) for q in (1, -1)]
    tl, tw = h['topLen'], h['topW'] / 2
    for z in (-1, 1): a.box(tl * .86, .24 * s, .16, tl * .04, T0 - .02, z * (m['rl1'] + .08), 'slate', c=.015)
    for x in (-tl * .3, -m['rl1'] - .2, m['dTop'] + .35, tl * .42): a.box(.16, .14, tw * 1.9 if x < tl * .3 else tw * 1.45, x, T0 + .15, 0, 'slate', c=.015)
    # the top: planks with the lubber's hole, a rim, battens, rail, netting, and gear stowed on it
    out = lambda x: tw if x < tl * .25 else tw * math.sqrt(max(0, 1 - ((x - tl * .25) / (tl * .30)) ** 2)); hx = (-tl * .3, m['dTop'] - m['rt0'] - .12); hz = min(tw * .5, 1.0 * s); n = round(tl / .16)
    for i in range(n):
        x = -tl * .45 + (i + .5) * tl / n; w = out(x + tl / n * .4)
        if w < .15: continue
        if hx[0] < x < hx[1]: [a.box(tl / n - .012, .05, w - hz, x, T0 + .245, q * (w + hz) / 2, 'old', c=.004) for q in (1, -1)]
        else: a.box(tl / n - .012, .05, w * 2, x, T0 + .245, 0, 'old', c=.004)
    rim = [(-tl * .45, T0 + .28, -tw), (tl * .25, T0 + .28, -tw)] + [(tl * .25 + tl * .3 * math.sin(t), T0 + .28, -tw * math.cos(t)) for t in np.linspace(.2, pi - .2, 9)] + [(tl * .25, T0 + .28, tw), (-tl * .45, T0 + .28, tw)]; a.tube(rim, .065, 'slate', 5, closed=True)
    for k in range(9): z = -tw + 2 * tw * k / 8; a.rod((-tl * .43, T0 + .27, z), (-tl * .43, T0 + 1.2, z), .028, mat='slate', seg=6)
    a.rod((-tl * .43, T0 + 1.2, -tw), (-tl * .43, T0 + 1.2, tw), .045, mat='slate', seg=7); a.rod((-tl * .43, T0 + .72, -tw), (-tl * .43, T0 + .72, tw), .02, mat='rope', seg=4)
    a.blob(1, -tl * .37, T0 + .52, tw * .5, 'canvas', (.18, .2, tw * .4), .1); a.use(coil, tl * .2, T0 + .27, tw * .55, R=.3, layers=2); a.use(coil, tl * .22, T0 + .27, -tw * .6, R=.26, layers=3, mat='tar'); a.use(crate, -tl * .2, T0 + .27, -tw * .75, w=.6, h=.3, d=.4)
    if name == 'main':  # the irons of the top-lantern (src/masts.js), either side of it
        for s_ in (1, -1): a.tube([(-tl * .43, T0 + 1.15, s_ * .28), (-tl * .43 - .25, T0 + .95, s_ * .2), (-tl * .43 - .42, T0 + .86, 0)], .02, 'iron', 6, res=4); a.tube([(-tl * .43, T0 + .3, s_ * .28), (-tl * .43 - .3, T0 + .5, s_ * .12), (-tl * .43 - .42, T0 + .7, 0)], .022, 'iron', 6, res=4)
    # caps, topmast, crosstrees, topgallant mast and truck
    dT, dG = m['dTop'], m['dTg']; a.extrude([(-m['rl1'] - .3 * s, -.5 * s), (dT + m['rt0'] + .1, -.5 * s), (dT + m['rt0'] + .32, 0), (dT + m['rt0'] + .1, .5 * s), (-m['rl1'] - .3 * s, .5 * s)], .42 * s, 0, H + .15, 0, 'slate', rx=pi / 2, c=.03)
    a.lathe([(0, h['topmastHeel']), (m['rt0'], h['topmastHeel']), (m['rt0'], T0 + 1), (m['rt1'] * 1.05, h['crossY']), (0, h['crossY'])], 14, dT, 0, 0, 'pine'); a.box(m['rt0'] * 2.1, .9 * s, m['rt0'] * 2.1, dT, h['topmastHeel'] + .5 * s, 0, 'pine', c=.05); a.box(.12, .12, 1.1 * s, dT, h['topmastHeel'] + .3 * s, 0, 'iron'); a.cyl(m['rt1'], h['topmastHead'] - h['crossY'], dT, (h['topmastHead'] + h['crossY']) / 2, 0, 'slate', r1=m['rt1'] * .9, seg=10)
    cw = h['crossW'] / 2; [a.box(2.3 * s, .14, .11, dT - .05, h['crossY'], q * (m['rt1'] + .07), 'slate', c=.012) for q in (1, -1)]
    for i, x in enumerate((-.85, -.1, .7)): a.tube([(dT + x * s + q * .0 - .12 * (abs(q) ** 2), h['crossY'] + .12, q * cw * (1 - .1 * i)) for q in (-1, -.5, 0, .5, 1)], [.05, .07, .08, .07, .05], 'slate', 5)
    a.box(dG - dT + m['rt1'] + m['rg0'] + .3, .24 * s, .5 * s, (dT + dG) / 2, h['topmastHead'] + .1, 0, 'slate', c=.02)
    a.lathe([(0, h['tgHeel']), (m['rg0'], h['tgHeel']), (m['rg0'], h['crossY'] + 1), (m['rg1'] * 1.3, h['tgHead']), (m['rg1'] * .7, h['poleHead']), (0, h['poleHead'])], 10, dG, 0, 0, 'pine'); a.cyl(m['rg1'] * 1.6, .1, dG, h['tgHead'], 0, 'slate', seg=10); a.lathe([(0, 0), (.13 * s, .01), (.2 * s, .08), (.2 * s, .14), (.1 * s, .22), (0, .24)], 12, dG, h['poleHead'], 0, 'gold')
    for t, r in ((h['crossY'] - 6 * s, m['rt1'] * 1.25), (h['crossY'] - 1.2 * s, m['rt1'] * 1.15)): a.cyl(r, .08, dT, t, 0, 'iron', seg=14)
    [a.torus(m['rl1'] + .1, .05, 0, T0 + .35 + k * .1, 0, 'tar', 14, 5) for k in range(4)]; [a.torus(m['rt1'] + .05, .035, dT, h['crossY'] + .2 + k * .07, 0, 'tar', 12, 4) for k in range(3)]
    for y in m['yards']:
        a = Asset(f'yard_{name}_{y["name"]}', FREE, aod=.6); L, r = y['L'], y['r']; spar(a, L, r)
        q = np.linspace(-1, 1, 17); a.tube([(-.15, -r - .9 * (1 - t * t) - .15, t * L * .47) for t in q], .022, 'tar', 4)
        z = 2.2
        while z < L * .45: [a.rod((-.1, -r * .6, sd * z), (-.15, -r - .9 * (1 - (z / (L * .47)) ** 2) - .15, sd * z), .014, mat='tar', seg=3, caps=False) for sd in (1, -1)]; z += 2.4
        [(a.box(r * .5, r * .3, .22, 0, r * 1.05, sd * L * .485, 'slate'), a.box(r * .4, r * .4, .3, r * .5, -r * .8, sd * L * .1, 'slate')) for sd in (1, -1)]
        [a.torus(r * 1.12, .03, 0, 0, z, 'tar', 12, 4, axis='z') for z in (-.32, -.24, -.16, .16, .24, .32)]; [a.torus(r * .95, .018, 0, 0, sd * L * f, 'iron', 10, 4, axis='z') for sd in (1, -1) for f in (.2, .34)]
        [a.ball(.1, 0, -r - .14, sd * z, 'elm', 8, 5, s=(.8, 1.3, .6)) for sd in (1, -1) for z in (L * .12, L * .3)]
        if name != 'mizzen' and y['name'] in ('course', 'topsail'):
            br = .09 * s * (1.2 if y['name'] == 'course' else 1)
            for sd in (1, -1): a.rod((r * .8, r * .75, sd * L * .2), (r * .8, r * .75, sd * (L * .5 + 2.6 * s)), br, br * .8, 'pine', 8); [a.torus(br + .03, .022, r * .8, r * .75, sd * z, 'iron', 10, 4, axis='z') for z in (L * .22, L * .48)]
bs = RIG['bowsprit']; th = math.radians(bs['steeve']); a = Asset('bowsprit', FREE, aod=1)
m = Matrix.Translation((bs['x'], bs['y'], 0)) @ rot(0, 0, th)
with a.mat(m):
    rodx = lambda x0, x1, y, r0, r1, mat, seg=14: a.rod((x0, y, 0), (x1, y, 0), r0, r1, mat, seg)
    f0 = bs['from']; rodx(f0, 24.6, 0, .47 - .0062 * f0, .33, 'pine', 24); rodx(18.4, 34.5, .6, .2, .12, 'pine'); rodx(31.8, 40.8, .9, .11, .06, 'pine', 10)
    for x in (f0 + .3, 7.4, 12, 14, 16, 18, 20, 22): a.cyl((.47 - .0062 * f0) + (.33 - .47 + .0062 * f0) * (x - f0) / (24.6 - f0) + .014, .09, x, 0, 0, 'iron', axis='x', seg=24)
    a.extrude([(-.32, -.35), (.32, -.35), (.36, .3), (.25, 1.0), (-.25, 1.0), (-.36, .3)], .36, 24.1, 0, 0, 'slate', ry=pi / 2, c=.03); a.extrude([(-.2, .4), (.2, .4), (.17, 1.1), (-.17, 1.1)], .28, 34, 0, 0, 'slate', ry=pi / 2, c=.02); a.rod((24.3, -.2, 0), (24.3, -2.8, 0), .085, .05, 'slate', 8); [a.torus(.24, .02, x, .6, 0, 'iron', 12, 4, axis='x') for x in (20, 28)]
    for s in (1, -1): a.rod((10.2, 1.25, s * .55), (23.8, 1.0, s * .5), .022, mat='rope', seg=4); [a.rod((x, .2, s * .38), (x, 1.2, s * .54), .02, mat='iron', seg=4) for x in (10.2, 13, 16, 19, 21.6, 23.6)]


a = Asset('yard_sprit', FREE, aod=.6); spar(a, bs['spritL'], bs['spritR']); [a.torus(bs['spritR'] * 1.1, .025, 0, 0, z, 'tar', 12, 4, axis='z') for z in (-.2, -.1, .1, .2)]
def jaws(a, r, L, r1):
    a.rod((.3, 0, 0), (L, 0, 0), r, r1, 'slate', 12); a.ball(r1 * 1.15, L, 0, 0, 'slate', 8, 5); [a.tube([(.75, 0, s * r * .5), (.2, 0, s * r * 1.5), (-.35, 0, s * r * 2.3)], [r * .6, r * .55, r * .4], 'oak', 7, res=3) for s in (1, -1)]; [a.torus(r * 1.08, .022, x, 0, 0, 'iron', 12, 4, axis='x') for x in (.9, 1.3, L * .4, L * .7)]; a.tube([(-.35, 0, -r * 2.2), (-.6, 0, 0), (-.35, 0, r * 2.2)], .02, 'rope', 4, res=4); [a.ball(.05, -.35 - .24 * math.cos(t), 0, r * 2.1 * math.sin(t), 'elm', 7, 5) for t in (-1, -.5, 0, .5, 1)]
a = Asset('gaff', FREE); jaws(a, .2, RIG['gaffL'], .12)
a = Asset('boom', FREE); jaws(a, .24, RIG['boomL'], .16)
