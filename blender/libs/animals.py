"""The ship's animals, facing +x."""
from lib.figure import *
# --- animals: facing +x
def quad(a, L, H, bw, col, *q, **k):
    """Body, legs, neck and head welded into one skin; eyes, hooves, horns and snout added after."""
    def soft(t): _quad(t, L, H, bw, None, *q, soft=True, **k)
    a.fuse(soft, 'fur', voxel=max(.012, bw * .11), ratio=.5 if bw < .2 else .4, relax=3, col=col); _quad(a, L, H, bw, col, *q, soft=False, **k)
def _quad(a, L, H, bw, col, legr=.03, neck=(.12, .2), headL=.18, headr=.07, tail=None, belly=1.0, ears='up', mat='fur', legcol=None, snout=None, horns=False, soft=True):
    hb = H - bw; bx = L / 2
    if soft: a.loft([ring(V(x, hb + dy, 0), V(0, 1, 0), V(0, 0, 1), bw * k * belly, bw * k * .82, 12) for x, k, dy in ((-bx, .45, .02), (-bx * .85, .85, .01), (-bx * .4, 1.0, -.01), (bx * .2, 1.0, -.015), (bx * .7, .95, .0), (bx, .6, .03))], mat, col=col)
    for sx in (1, -1):
        for sz in (1, -1): x = sx * bx * .74; soft and a.tube([(x, hb, sz * bw * .5), (x - .02 * sx, hb * .5, sz * bw * .52), (x, .02, sz * bw * .52)], [legr * 1.9, legr * 1.1, legr * .8], mat, 7, col=legcol or col); soft or a.cyl(legr * 1.0, .045, x + .01, .02, sz * bw * .52, 'bleather', seg=6)
    n0 = V(bx * .9, hb + bw * .35, 0); n1 = n0 + V(neck[0], neck[1], 0); soft and a.tube([n0 - V(.06, .02, 0), n0.lerp(n1, .5), n1], [bw * .62, headr * 1.05, headr * .95], mat, 9, col=col)
    with a.at(*n1, rz=-.35): 
        soft and a.loft([ring(V(x * headL, y * headL, 0), V(0, 1, 0), V(0, 0, 1), headr * k, headr * k * .85, 9) for x, y, k in ((-.35, 0, .5), (-.15, .02, .95), (.2, 0, .95), (.7, -.08, .62), (1.0, -.1, .5))], mat, col=col)
        if soft: return
        if snout: a.cyl(headr * .5, .03, headL * 1.02, -.1 * headL, 0, snout, axis='x', seg=8)
        for s in (1, -1):
            a.ball(.01, headL * .28, headr * .42, s * headr * .68, 'ink', 5, 4)
            if ears == 'up': a.extrude([(-.025, 0), (.025, 0), (0, .07)], .012, -headL * .12, headr * .7, s * headr * .55, mat, rx=s * .3, col=col)
            else: a.ball(.045, -headL * .1, headr * .25, s * headr * 1.05, mat, 7, 5, s=(.7, 1.3, .3), rx=s * .6, col=col)
            if horns: a.tube([(-headL * .1, headr * .8, s * .025), (-headL * .3, headr * 1.9, s * .04), (-headL * .75, headr * 2.2, s * .06)], [.016, .012, .003], 'stonew', 6, res=3)
    if tail and not soft: a.tube([(-bx, hb + bw * .3, 0)] + [(-bx + p[0], hb + p[1], p[2]) for p in tail], [legr * .7, legr * .5, legr * .35], mat, 6, res=2, col=col)
A = Asset; W = (1, .97, .9); BR = (.32, .2, .12); BK = (.05, .05, .055)
a = A('goat', solid=False, alive=True); quad(a, .75, .68, .15, (.82, .78, .7), .022, (.14, .26), .19, .058, [(-.06, .12, 0), (-.03, .2, 0)], ears='side', horns=True); a.tube([(.585, .76, 0), (.6, .66, 0)], [.022, .003], 'fur', 5, col=W); a.blob(.06, -.16, .36, 0, 'skin', sub=1)
a = A('sheep', alive=True); a.blob(1, 0, .48, 0, 'fur', (.42, .22, .2), .16, 5, sub=3, col=W); [a.tube([(x, .4, z), (x, .02, z)], [.03, .02], 'fur', 6, col=BK) for x in (.24, -.24) for z in (.1, -.1)]
a.fuse(lambda t: (t.ball(.075, .47, .62, 0, 'fur', 10, 7, s=(1.5, .85, .8)), t.ball(.09, .36, .56, 0, 'fur', 10, 7), [t.ball(.03, .42, .66, s * .075, 'fur', 7, 5, s=(.6, .5, 1.4)) for s in (1, -1)]), 'fur', .014, .4, 2, col=BK); a.blob(.085, .4, .69, 0, 'fur', (1, .7, .9), .2, 4, col=W); [a.ball(.009, .53, .64, s * .05, 'gold', 5, 4) for s in (1, -1)]
a = A('pig', alive=True); quad(a, .95, .62, .21, (.92, .62, .52), .032, (.08, .02), .24, .115, [(-.05, .14, .03), (-.02, .16, -.03)], snout='skin', belly=1.05)
a = A('piglet', alive=True); 
with a.at(s=.45): quad(a, .95, .62, .2, (.95, .68, .58), .034, (.08, .02), .24, .12, [(-.05, .14, .03), (-.02, .16, -.03)], snout='skin')
a = A('cow', alive=True); quad(a, 1.75, 1.3, .34, (.42, .2, .1), .055, (.3, .12), .42, .13, [(-.06, .1, 0), (-.08, -.5, 0)], ears='side', horns=True, snout='fur'); a.blob(.14, -.4, .62, 0, 'skin')
def hen(a, col, peck=False):
    a.fuse(lambda t: (t.ball(1, 0, .19, 0, 'fur', 12, 8, s=(.13, .095, .08)), t.tube([(.06, .2, 0), V(.12, .24, 0).lerp(V(.17, .06, 0) if peck else V(.13, .33, 0), .5), V(.17, .06, 0) if peck else V(.13, .33, 0)], [.06, .036, .028], 'fur', 8)), 'fur', .012, .4, 3, col=col); a.loft([[(-.09, .22, z * .03), (-.2, .3, z * .045), (-.19, .33, z * .02), (-.08, .27, z * .02)] for z in (-1, -.3, .3, 1)], 'fur', col=tuple(v * .5 for v in col)); [a.rod((0, .12, s * .03), (.01, .0, s * .035), .006, mat='ochre', seg=4) for s in (1, -1)]
    h = V(.17, .06, 0) if peck else V(.13, .33, 0); a.ball(.03, *h, 'fur', 7, 5, col=col); a.extrude([(-.025, 0), (.02, 0), (.015, .03), (.0, .018), (-.01, .032), (-.02, .018)], .008, h.x, h.y + .022, 0, 'scarlet', c=.001); a.rod(h + V(.022, 0, 0), h + V(.055, -.012, 0), .011, .001, 'ochre', 5); [a.ball(.005, h.x + .015, h.y + .006, s * .026, 'ink', 4, 3) for s in (1, -1)]
a = A('hen', alive=True); hen(a, (.62, .3, .14))
a = A('hen_white', alive=True); hen(a, W, True)
a = A('cat', alive=True)
def kitty(t):
    t.loft([ring(V(x, y, 0), V(1, .35, 0).normalized(), V(0, 0, 1), r, r * .85, 10) for x, y, r in ((-.07, .01, .05), (-.07, .06, .085), (-.04, .14, .075), (.01, .21, .055), (.04, .27, .035))], 'fur'); t.ball(.05, .07, .3, 0, 'fur', 10, 7, s=(1, .92, 1)); [t.tube([(.01, .18, s * .032), (.05, .1, s * .034), (.06, .015, s * .035)], [.03, .02, .017], 'fur', 7) for s in (1, -1)]; [t.ball(.045, -.02, .045, s * .06, 'fur', 8, 5, s=(1.3, 1, .7)) for s in (1, -1)]; t.ball(.024, .108, .287, 0, 'fur', 7, 5); t.tube([(-.12, .03, 0), (-.2, .025, .06), (-.14, .025, .15), (0, .025, .13)], [.018, .017, .016, .013], 'fur', 7, res=3)
a.fuse(kitty, 'fur', .01, .4, 2, col=BK); [a.extrude([(-.018, 0), (.018, 0), (0, .042)], .01, .062, .335, s * .03, 'fur', col=BK, rx=s * .2) for s in (1, -1)]; [a.ball(.0075, .113, .312, s * .02, 'gold', 5, 4) for s in (1, -1)]; a.ball(.02, .118, .282, 0, 'fur', 6, 4, col=W)
a = A('cat_ginger', alive=False); a.fuse(lambda t: (t.torus(.11, .062, 0, .058, 0, 'fur', 16, 8), t.ball(.056, .13, .085, .06, 'fur', 10, 7)), 'fur', .012, .4, 3, col=(.75, .38, .14)); [a.extrude([(-.018, 0), (.018, 0), (0, .035)], .01, .12 + s * .02, .12, .06 + s * .02, 'fur', col=(.7, .35, .13)) for s in (1, -1)]; a.tube([(.05, .04, -.1), (.13, .03, -.02), (.18, .025, .05)], [.03, .022, .012], 'fur', 6, res=2, col=(.75, .38, .14))
a = A('dog', alive=True); quad(a, .72, .58, .14, BK, .03, (.12, .14), .2, .075, [(-.1, .12, 0), (-.18, .22, 0)], ears='side'); a.blob(.09, .36, .42, 0, 'fur', (.7, 1.1, .8), .1, col=W)
a = A('rat', alive=True); a.blob(1, 0, .035, 0, 'fur', (.08, .035, .032), .05, col=(.25, .2, .17)); a.rod((.05, .035, 0), (.12, .025, 0), .022, .006, 'fur', 7, col=(.25, .2, .17)); a.tube([(-.07, .025, 0), (-.13, .012, .02), (-.2, .01, -.01)], [.007, .005, .002], 'skin', 5, res=2); [a.ball(.011, .055, .062, s * .016, 'skin', 5, 4) for s in (1, -1)]
a = A('parrot', alive=True); a.blob(1, 0, .13, 0, 'fur', (.045, .09, .045), .04, col=(.1, .5, .14)); a.ball(.035, .015, .23, 0, 'fur', 8, 6, col=(.15, .55, .15)); a.tube([(.04, .24, 0), (.062, .232, 0), (.058, .21, 0)], [.014, .009, .002], 'ink', 5); a.tube([(-.02, .08, 0), (-.05, -.04, 0), (-.06, -.13, 0)], [.03, .02, .008], 'fur', 6, flat=.4, col=(.12, .25, .6)); a.ball(.02, .028, .235, 0, 'fur', 6, 4, col=(.9, .75, .1))
a = A('gull_body', FREE, ao=False); a.loft([ring(V(x, y, 0), V(0, 1, 0), V(0, 0, 1), r, r, 9) for x, y, r in ((-.26, 0, .012), (-.14, 0, .05), (.0, 0, .07), (.12, .01, .055), (.18, .02, .045), (.23, .02, .02))], 'fur', col=W); a.rod((.22, .02, 0), (.3, .008, 0), .012, .003, 'ochre', 5); a.extrude([(-.24, -.02), (-.4, -.07), (-.4, .07), (-.24, .02)], .008, 0, 0, 0, 'fur', rx=pi / 2, col=W, c=.001)
a = A('gull_wing', FREE, ao=False)  # the starboard wing, hinged at the origin along x
a.loft([[(c + w, y + .006, z), (c + w * .3, y + .022, z), (c - w, y, z), (c + w * .2, y - .004, z)] for c, w, y, z in ((.02, .1, 0, .03), (.05, .095, .05, .28), (.0, .07, .05, .5))], 'fur', col=(.62, .66, .7)); a.loft([[(c + w, y + .004, z), (c + w * .3, y + .014, z), (c - w, y, z), (c + w * .2, y - .003, z)] for c, w, y, z in ((.0, .07, .05, .5), (-.08, .03, .03, .68), (-.13, .006, .02, .74))], 'fur', col=BK)
