"""The ship's company: the parts of a man for each kind of dress, which the page puts together and moves (src/crew.js); the
poses he takes, as figures, each with whatever he holds as a model of its own; and the few who are modelled whole
(men aloft, asleep or hurt)."""
from lib.figure import *
from lib.core import ASSETS
POSES = {}
def man(name, kit='sailor', kind=GROUND, s=1, tips=(None, None), **p):
    """A pose: written down for the page. What is drawn on the asset afterwards is what he holds. tips: where the middle of a fist is to be, for a hand that has hold of something."""
    a = Asset(name, FREE, prop=True); hat = isinstance(kit, str); q = dict(pelvis=(0, .92, 0), lean=0, hands=((.1, .8, .28), (.1, .8, -.28)), feet=((.02, .07, .11), (-.02, .07, -.11)), head=(0, 0), side=0, twist=0, elbow=(-1, -.3, 0), knee=(1, .15, 0), toes=None); q.update({k: v for k, v in p.items() if k in q})
    two = lambda v: v if isinstance(v[0], (tuple, list)) else (v, v); q['elbow'] = two(q['elbow']); q['knee'] = two(q['knee']); q['toes'] = q['toes'] or ((1, 0, .22), (1, 0, -.22))
    k = kit if hat else next(n for n, d in KIT.items() if d['top'] == kit['top'] and d.get('onearm') == kit.get('onearm') and d.get('epaul') == kit.get('epaul') and d['hair'] == kit['hair'] and d.get('lapel') == kit.get('lapel') and d.get('cuff') == kit.get('cuff'))
    POSES[name] = dict(q, kit='purser' if name == 'm_purser' else k, hat=hat, s=s)
    B = Matrix.Rotation(q['twist'], 3, 'Y') @ Matrix.Rotation(q['side'], 3, 'X') @ Matrix.Rotation(-q['lean'], 3, 'Z'); a.tips = []
    q['hands'] = [list(h) for h in q['hands']]
    for i, s2 in enumerate((1, -1)):
        sh = Vector(q['pelvis']) + B @ V(0, .445, s2 * .182); fist_ = lambda: (lambda e, h: h + (h - e).normalized() * .082)(*ik(sh, q['hands'][i], UA, LA, (q['elbow'][i][0], q['elbow'][i][1], q['elbow'][i][2] * s2)))
        if tips[i]:
            q['hands'][i] = list(tips[i])
            for _ in range(60): q['hands'][i] = [u + .7 * (v - w) for u, v, w in zip(q['hands'][i], tips[i], fist_())]
            assert (fist_() - Vector(tips[i])).length < .004, (name, i, 'cannot reach', tuple(fist_()))
        a.tips.append(fist_())
    POSES[name]['hands'] = q['hands']
    return a
def whole(name, kit='sailor', kind=FREE, **p):
    a = Asset(name, kind, alive=True); figure(a, kit, **p); return a
SIT = dict(pelvis=(0, .53, 0), feet=((.42, .07, .12), (.38, .07, -.13)))
# --- idle, on deck
man('m_stand', hands=((.05, .8, .27), (.05, .8, -.27)))
man('m_arms', hands=((.24, 1.17, -.1), (.25, 1.13, .1)), elbow=((-.2, -.6, .9), (-.2, -.6, .9)), head=(.05, .3))
man('m_talk', hands=((.34, 1.2, .24), (.05, .8, -.27)), head=(0, -.35), lean=.04, grip=False)
man('m_hips', 'cap', hands=((.02, 1.0, .2), (.02, 1.0, -.2)), elbow=((-.5, 0, 1), (-.5, 0, 1)))
man('m_rail', pelvis=(-.12, .9, 0), lean=.45, hands=((.38, 1.03, .16), (.4, 1.03, -.14)), feet=((-.02, .07, .12), (-.3, .07, -.1)), elbow=((-.6, -1, .5), (-.6, -1, .5)), head=(-.2, .1))
a = man('m_pipe', hands=((.22, 1.38, .08), (.05, .8, -.27)), head=(0, .2)); a.tube([(.13, 1.5, .03), (.22, 1.45, .05), (.26, 1.45, .055)], .005, 'china', 4); a.cyl(.012, .035, .27, 1.465, .055, 'china', seg=6)
a = man('m_point', hands=((.52, 1.42, .3), (.05, .8, -.27)), head=(-.05, -.1), grip=False)
a = man('m_lookout', hands=((.18, 1.62, .1), (.2, 1.1, -.2)), head=(-.1, 0), elbow=((-.2, -.3, 1), (-.2, -.8, .6)), grip=False)
whole('m_aloft1', hands=((.18, 1.62, .1), (.2, 1.1, -.2)), head=(-.1, 0), elbow=((-.2, -.3, 1), (-.2, -.8, .6)), grip=False); whole('m_aloft2', 'cap', hands=((.05, .8, .27), (.05, .8, -.27)))
# --- work
# (the ropes that men haul on run from their hands to whatever they are made fast to: src/leads.js)
man('m_haul1', pelvis=(-.22, .8, 0), lean=-.32, hands=((.42, 1.12, .05), (.26, 1.1, -.05)), feet=((.35, .07, .13), (-.2, .07, -.15)), head=(.15, 0))
man('m_haul2', 'bare', pelvis=(-.1, .84, 0), lean=.28, hands=((.6, 1.08, .05), (.42, 1.06, -.05)), feet=((.3, .07, .13), (-.38, .07, -.13)))
man('m_haul3', 'cap', pelvis=(-.3, .72, 0), lean=-.45, hands=((.4, 1.05, .05), (.24, 1.03, -.05)), feet=((.42, .07, .15), (.12, .07, -.15)), head=(.2, 0))
a = man('m_scrub', 'bare', pelvis=(-.3, .45, 0), lean=1.3, hands=((.47, .15, .1), (.42, .15, -.1)), feet=((-.72, .1, .13), (-.7, .1, -.13)), knee=(.6, -1, 0), toes=((-.3, -1, 0), (-.3, -1, 0)), elbow=(-.5, .2, .4), head=(-.5, 0)); a.box(.24, .11, .15, .5, .055, 0, 'stone', c=.02)
a = man('m_swab', 'bare', lean=.22, hands=((.3, 1.1, .12), (.36, .84, -.1)), feet=((.14, .07, .14), (-.2, .07, -.12)), head=(.35, 0)); a.rod((.12, 1.5, .2), (.62, .1, -.24), .013, mat='pine'); [a.tube([(.6, .16, -.22), (.62 + .1 * math.cos(t), .08, -.24 + .1 * math.sin(t)), (.62 + .17 * math.cos(t), .015, -.24 + .17 * math.sin(t))], .015, 'linen', 4) for t in np.arange(0, 6.2, .7)]
a = man('m_carry_sack', 'cap', lean=.18, hands=((.2, 1.42, .24), (.05, .82, -.27)), feet=((.24, .07, .1), (-.22, .07, -.1)), head=(.1, -.3)); 
with a.at(-.03, 1.52, .16, ry=.1): lsack(a, .75, .15)
a = man('m_carry_cask', 'bare', lean=-.06, hands=((.34, .98, .22), (.34, .98, -.22)), feet=((.2, .07, .11), (-.2, .07, -.11))); 
with a.at(.34, .94, 0, ry=pi / 2): cask(a, .48, .17)
a = man('m_carry_bucket', 'bare', side=.08, hands=((.04, .72, .33), (.05, .85, -.36)), feet=((.2, .07, .1), (-.2, .07, -.1))); a.use(bucket, .05, .32, .34, fill='water', lean=0)
a = man('m_basket', 'cap', hands=((.34, 1.02, .2), (.34, 1.02, -.2)), feet=((.18, .07, .11), (-.2, .07, -.11))); a.use(basket, .36, .96, 0, R=.22, H=.18, fill='potato')
a = man('m_coil', pelvis=(-.1, .84, 0), lean=.95, hands=((.43, .68, .1), (.41, .62, -.1)), feet=((.1, .07, .14), (-.18, .07, -.14)), head=(-.1, 0)); a.torus(.2, .016, .46, .45, 0, 'rope', 14, 4, axis='x', s=(1, 1.4, 1)); a.torus(.21, .016, .49, .44, 0, 'rope', 14, 4, axis='x', s=(1, 1.4, 1)); a.use(coil, .5, 0, 0, R=.3)
man('m_helm', pelvis=(-.02, .82, 0), tips=((.49, 1.14, .147), (.49, 1.48, -.10)), feet=((.12, .07, .17), (-.14, .07, -.17)), head=(-.05, 0), lean=.1)  # knees bent under the beams of the poop; two spokes of the wheel, 72 and 36 degrees round from its top (HELM_GRIP in src/crew.js)
a = whole('m_climb', 'bare', FREE, pelvis=(-.22, .92, 0), lean=.16, hands=((.18, 1.86, .17), (.14, 1.52, -.17)), feet=((.02, .42, .13), (-.06, .05, -.13)), head=(-.5, 0), toes=((1, .1, 0), (1, .1, 0)), elbow=(-.7, -.5, .5))
whole('m_climb2', 'cap', FREE, pelvis=(-.24, .98, 0), lean=.2, hands=((.16, 1.55, .17), (.22, 1.9, -.17)), feet=((-.06, .05, .13), (.02, .44, -.13)), head=(-.4, .2), toes=((1, .1, 0), (1, .1, 0)), elbow=(-.7, -.5, .5))
# on a yard: the feet on the footrope at y = 0, the spar at y = 1.0 before the waist
whole('m_yard1', 'bare', FREE, pelvis=(-.18, .9, 0), lean=.95, hands=((.34, .82, .2), (.36, .86, -.18)), feet=((-.12, .06, .14), (-.16, .06, -.14)), head=(-.25, .2), elbow=(-.4, -.4, 1))
whole('m_yard2', 'sailor', FREE, pelvis=(-.16, .9, 0), lean=.7, hands=((.3, .98, .3), (.3, .98, -.26)), feet=((-.1, .06, .14), (-.14, .06, -.14)), head=(-.5, -.3), elbow=(-.4, -.4, 1))
# --- sitting
a = man('m_sit_eat', 'bare', **SIT, lean=.2, hands=((.42, .86, .1), (.4, .82, -.16)), head=(.15, 0)); a.box(.012, .012, .15, .46, .88, .1, 'pewter', c=0, ry=.8)
a = man('m_sit_drink', 'sailor', **SIT, lean=-.05, hands=((.2, 1.12, .07), (.38, .8, -.17)), head=(-.2, 0)); a.use(mug, .24, 1.1, .05, rz=.5)
man('m_sit_talk', 'cap', **SIT, lean=.12, hands=((.44, .98, .22), (.4, .8, -.16)), head=(0, .5), grip=False)
a = man('m_sit_cards', 'sailor', **SIT, lean=.16, hands=((.36, .94, .09), (.34, .94, -.08)), head=(.25, 0)); [a.box(.003, .09, .06, .4, 1.0, -.05 + i * .025, 'paper', c=0, rx=(i - 2) * .2, rz=-.25) for i in range(5)]
a = man('m_sit_sew', 'bare', **SIT, lean=.3, hands=((.36, .82, .1), (.3, .76, -.1)), head=(.35, 0)); a.blob(.2, .3, .7, 0, 'canvas', (1, .4, 1.4), .3, 3); a.grid(6, 5, lambda i, j: (.44 + .05 * j, .73 - .15 * j if j < 4 else .02, -.25 + .1 * i), 'canvas'); a.grid(6, 5, lambda i, j: (.439 + .05 * j, .73 - .15 * j if j < 4 else .02, -.25 + .1 * i), 'canvas', flip=True)
a = man('m_sit_fiddle', 'cap', **SIT, lean=-.05, hands=((.32, 1.06, .1), (.34, 1.08, -.33)), head=(.12, -.3), elbow=((-.2, -.5, 1), (-.2, -1, .3)))
with a.at(.15, 1.075, -.1, ry=.9, rx=.2): a.extrude([(-.14, 0), (-.1, .075), (-.03, .05), (.02, .05), (.08, .085), (.16, .06), (.18, 0), (.16, -.06), (.08, -.085), (.02, -.05), (-.03, -.05), (-.1, -.075)], .035, mat='mahog', rx=pi / 2, c=.008); a.box(.24, .016, .024, .27, .02, 0, 'dark')
a.rod((.37, 1.06, .2), (.2, 1.135, -.2), .005, mat='pine', seg=4)
a = man('m_sit_deck', 'bare', pelvis=(0, .12, 0), lean=.12, feet=((.32, .07, -.12), (.36, .07, .14)), knee=((.3, 1, .9), (.3, 1, -.9)), hands=((.36, .42, .1), (.34, .42, -.1)), head=(.3, 0)); a.tube([(.3, .4, .1), (.42, .42, 0), (.36, .38, -.12), (.5, .1, -.3), (.6, .02, -.1), (.8, .02, .2)], .014, 'rope', 5, res=3)
a = man('m_dance', 'sailor', pelvis=(0, .96, 0), side=.06, hands=((.2, 1.12, .12), (.2, 1.1, -.12)), feet=((.05, .1, .08), (.2, .38, -.2)), elbow=((-.1, -.1, 1), (-.1, -.1, 1)), knee=((1, 0, .2), (.8, .3, -.7)), head=(-.1, .2), toes=((1, -.3, .3), (.9, -.7, -.3)))
# --- at the chessboard: one ponders, one moves, one looks on
CH = dict(pelvis=(0, .5, 0), feet=((.36, .07, .16), (.3, .07, -.17)))
man('m_chess_think', 'sailor', **CH, lean=.38, hands=((.33, .955, .03), (.36, .79, -.2)), elbow=((.1, -1, .5), (-.4, -.6, .5)), head=(.12, 0))
a = man('m_chess_move', 'cap', **CH, lean=.42, hands=((.55, .90, .05), (.3, .79, -.2)), elbow=((-.25, -.55, .9), (-.4, -.6, .5)), head=(.3, 0))
from libs.chess import piece
t = a.tips[0]
with a.at(t.x + .012, t.y - .066, t.z - .012, ry=.6): piece(a, 'N', 'ivory')
for n, h, hd in (('m_officer_chess', ((.52, .88, .05), (.3, .79, -.2)), (.25, 0)), ('m_officer_chess_think', ((.32, .955, .03), (.34, .79, -.2)), (.1, 0))): man(n, 'officer', **CH, lean=.38, hands=h, elbow=((-.25, -.55, .9) if n == 'm_officer_chess' else (.1, -1, .5), (-.4, -.6, .5)), head=hd)
man('m_chess_watch', 'sailor', pelvis=(-.12, .84, 0), lean=.68, hands=((.2, .62, .16), (.2, .62, -.16)), feet=((.06, .07, .16), (-.05, .07, -.16)), elbow=(-.6, .1, .8), head=(.0, .15))
# --- asleep and hurt
DROP = .29  # every other man slings his on longer clews, for there are fourteen inches to a man and his shoulders are broader
def sleeper(name, drop=0, full=True):
    """A man asleep in his hammock: the canvas cradles him, his head in the hollow of the pillow and the blanket drawn up to his chest."""
    a = Asset(name, HANG, clear=True); n = 15; rings_ = []
    wide = lambda t: ((.30 if full else .15) * (1 - abs(t) ** 2.6) ** .7 + .03) * .8; edge = lambda t: -.38 + .14 * t * t; deep = lambda t: (.16 if full else .1) * (1 - abs(t) ** 2.4) + .025
    bed = lambda x, z: edge(x / .98) - .62 * deep(x / .98) * max(0, 1 - (z / wide(x / .98)) ** 2) ** .5  # the inside of the canvas
    for s in (1, -1):
        for k in (-2, 0, 2): a.rod((s * .97, -.245 - drop, k * .012), (s * 1.2, -.02, k * .004), .005, mat='rope', seg=3, caps=False)
    with a.at(0, -drop, 0):
        for i in range(n): t = i / (n - 1) * 2 - 1; rings_.append([(t * .98, edge(t) - deep(t) * math.sin(q) * (1 if math.sin(q) > 0 else -.62), wide(t) * math.cos(q)) for q in np.linspace(0, TAU, 16, endpoint=False)])
        a.loft(rings_, 'canvas')
        lie = (lambda x: np.interp(x, (-.3, -.1, .1, .45, .66, .74, .82), (.2, .2, .175, .14, .15, .17, .05))) if full else (lambda x: np.interp(x, (.4, .7), (.03, .004)))
        W = lambda x: wide(x / .98) * .88
        def top(x, z): v = abs(z) / W(x); return bed(x, z) + .012 + lie(x) * (1 - v ** 2.4) - (.022 * math.exp(-(z / .035) ** 2) * min(1, max(0, (x - .05) / .2)) if full else 0)
        cover(a, -.2 if full else -.45, .82 if full else .7, W, top, lambda x, z: bed(x, z) - .003, 'wool', 14, 11, fold=.12)
        with a.at(-.59, 0, 0): pillow(a, .28, .31 if full else .17, .085 if full else .07, n=11, bed=lambda x, z: bed(x - .59, z) + .003)
        if not full: return
        a.tube([(-.42, -.335, 0), (-.36, -.345, 0), (-.28, -.36, 0), (-.1, -.37, 0)], [.05, .1, .125, .12], 'shirt', 14, flat=.8, up=(0, 1, 0)); a.tube([(-.31, -.35, -.13), (-.31, -.34, 0), (-.31, -.35, .13)], [.055, .075, .055], 'shirt', 12); a.ball(.056, -.31, -.35, -.13, 'shirt', 12, 8)
        headshape(a, T(-.43, -.315, 0) @ rot(0, 0, 1.3) @ rot(0, .35, 0), dict(KIT['bare'], hat='cap'), a.r)
        a.tube([(-.31, -.33, .14), (-.1, top(-.1, .15) + .035, .15), (.06, top(.06, .03) + .05, .03)], [.052, .046, .036], 'shirt', 9, res=3); a.ball(.036, .09, top(.09, 0) + .045, .01, 'skin', 9, 6, s=(1.3, .7, 1))
sleeper('m_hammock'); sleeper('m_hammock_low', DROP); sleeper('hammock_empty', 0, False); sleeper('hammock_low_empty', DROP, False)
def lying(name, y, bed, mat='wool', turned='linen', blood=False, kit='bare', kind=GROUND, **m):
    """On his back, his head on the pillow at -x; bed: how far the mattress is below the middle of him."""
    a = Asset(name, kind, alive=False, **m)
    with a.at(-.05, y, 0, rz=pi / 2): figure(a, kit, pelvis=(0, 0, 0), hands=((.13, .22, .1), (.02, -.05, -.235)), feet=((.02, -.83, .1), (.0, -.83, -.1)), head=(.35, .2), toes=((1, -.2, .2), (1, -.2, -.2)))
    lie = lambda x: np.interp(x, (-.2, .0, .15, .4, .55, .66, .76, .82, .875, .912), (.15, .165, .205, .205, .17, .18, .255, .265, .25, .12)); f = y - bed
    W = lambda x: np.interp(x, (.7, .875, .912), (.33, .322, .3))
    def top(x, z): v = abs(z) / W(x); k = np.interp(x, (-.17, .12), (1, 0)); return f + .018 + (bed + lie(x)) * ((1 - k) * (1 - v ** np.interp(x, (.5, .85), (3, 2.2))) + k * max(1 - min(1, abs(z) / .215) ** 2.6, .75 * (1 - v ** 6))) - .03 * math.exp(-(z / .045) ** 2) * min(1, max(0, (x - .05) / .2))
    cover(a, -.17, .912, W, top, lambda x, z: f - .01, mat, 24, 19, fold=.13, foldmat=turned)
    if blood: a.torus(.105, .017, -.76, y + .06, 0, 'linen', 10, 5, axis='x'); a.ball(.04, -.72, y + .15, .03, 'blood', 7, 4, s=(1, .3, 1)); a.blob(.07, -.32, y + .13, .05, 'blood', (1.2, .15, 1), .3)
    return a
lying('m_wounded', .14, .09, turned=None, blood=True); lying('m_patient', -.78, .09, kind=HANG)
lying('m_operated', .7, .13, 'canvas', None, blood=True)
# --- gun crew
ram = lambda x: (x, 1.048 - .0634 * x, .27 - .22 * x)  # the rammer passes his right side, clear of his hip, and across before him (src/stage.js and crew.js keep room for it)
a = man('m_ram', 'gun', pelvis=(-.1, .86, 0), lean=.35, tips=(ram(.2), ram(.5)), feet=((.32, .07, .1), (-.36, .07, -.14)), twist=.1); a.rod(ram(-.5), ram(1.55), .018, mat='pine'); a.rod(ram(-.63), ram(-.47), .06, mat='elm', seg=8)
a = man('m_lanyard', 'gun', pelvis=(-.2, .5, 0), lean=.15, hands=((.3, .86, .12), (.2, .55, -.2)), feet=((.3, .07, .14), (-.42, .1, -.12)), knee=((1, .5, 0), (.5, -1, 0)), toes=((1, 0, .1), (.3, -1, 0)), head=(.05, 0))
a = man('m_spike', 'gun', pelvis=(0, .8, 0), lean=.6, hands=((.5, .72, .1), (.38, .8, -.1)), feet=((.25, .07, .16), (-.3, .07, -.14))); a.rod((.28, .823, -.04), (1.05, .28, .3), .03, .022, 'pine')  # (its butt ends before him)
man('m_tackle', 'gun', pelvis=(-.28, .7, 0), lean=-.4, hands=((.4, .85, .04), (.24, .84, -.04)), feet=((.4, .07, .13), (.02, .07, -.15)), head=(.2, 0))
a = man('m_shot', 'gun', lean=.05, hands=((.3, 1.0, .08), (.3, 1.0, -.08)), feet=((.12, .07, .12), (-.12, .07, -.12)), head=(.2, .2)); shot(a, .08, .32, 1.0, 0)
a = man('m_boy', 'bare', s=.82, hands=((.3, .98, .06), (.3, .92, -.1)), feet=((.26, .07, .1), (-.24, .07, -.1)), lean=.12); a.cyl(.08, .36, .33, 1.0, 0, 'leather', seg=9); a.cyl(.086, .06, .33, 1.17, 0, 'leather', seg=9)
# --- marines
a = man('m_marine', 'marine', hands=((.12, .78, .27), (.03, .78, -.25)), feet=((.0, .07, .07), (.0, .07, -.07))); a.use(musket, .13, .02, .31, ry=0)
a = man('m_marine_rest', 'marine', hands=((.2, .95, .1), (.2, 1.05, -.06)), feet=((.05, .07, .14), (-.05, .07, -.14)), head=(0, .4)); 
with a.at(.23, .02, .02, ry=pi / 2): musket(a)
a = man('m_marine_fire', 'marine', pelvis=(-.05, .88, 0), hands=((.12, 1.36, .1), (.46, 1.4, -.02)), feet=((-.22, .07, .14), (.26, .07, -.1)), elbow=((-.3, -.1, 1), (0, -1, .2)), head=(.1, -.1), lean=.06)
with a.at(-.12, 1.43, .1, rz=-pi / 2, ry=0): musket(a)
# --- officers
man('m_officer', 'officer', hands=((-.14, .95, .04), (-.15, .92, -.03)), elbow=(-.4, 0, 1), feet=((.04, .07, .1), (-.02, .07, -.1)), head=(-.05, .2))
man('m_captain', 'captain', hands=((-.14, .95, .04), (-.15, .92, -.03)), elbow=(-.4, 0, 1), feet=((.05, .07, .1), (-.03, .07, -.1)), head=(.02, -.2))  # Hardy
a = man('m_officer_glass', 'officer', hands=((.2, 1.53, .06), (.45, 1.53, -.02)), elbow=((-.1, -.4, 1), (0, -1, .3)), head=(-.05, 0)); a.cyl(.022, .3, .28, 1.565, .02, 'bleather', axis='x', seg=8); a.cyl(.018, .22, .52, 1.57, .02, 'brass', axis='x', seg=8)
a = man('m_officer_sit', dict(KIT['officer'], hat=None), **SIT, lean=.05, hands=((.4, .84, .15), (.38, .82, -.16)), head=(0, .25))
a = man('m_officer_write', dict(KIT['officer'], hat=None), **SIT, lean=.28, hands=((.44, .82, .12), (.42, .8, -.14)), head=(.3, 0)); a.tube([(.46, .83, .12), (.42, .92, .17), (.36, 1.05, .2)], [.002, .012, .002], 'linen', 4, res=3, flat=.3)
a = man('m_mid', 'mid', hands=((.3, 1.22, .06), (.05, .8, -.26)), head=(-.1, .1)); a.box(.16, .12, .004, .36, 1.24, .02, 'mahog', rz=.2) ; a.torus(.1, .007, .36, 1.2, .02, 'brass', 12, 3, axis='z', arc=pi, rz=pi)
man('m_mid_sit', dict(KIT['mid'], hat=None), **SIT, lean=.15, hands=((.42, .84, .12), (.4, .84, -.14)), head=(.2, .3))
man('m_nelson', 'admiral', hands=((0, 0, 0), (.02, .8, -.25)), feet=((.04, .07, .09), (-.03, .07, -.1)), head=(-.06, .1))
a = man('m_nelson_write', dict(KIT['admiral'], hat=None), **SIT, lean=.22, hands=((0, 0, 0), (.44, .82, -.1)), head=(.28, -.1)); a.tube([(.46, .83, -.1), (.42, .92, -.15), (.36, 1.05, -.18)], [.002, .012, .002], 'linen', 4, res=3, flat=.3)
# --- trades
a = man('m_surgeon', 'surgeon', lean=.38, hands=((.46, .92, .12), (.46, .9, -.14)), feet=((.05, .07, .13), (-.08, .07, -.13)), head=(.3, 0)); a.box(.18, .03, .004, .56, .92, .1, 'steel', c=0, ry=.4)
a = man('m_cook', 'cook', lean=.12, hands=((.4, 1.5, .1), (.1, 1.0, -.24)), tips=((.5, 1.62, .06), None), elbow=(-.4, -.6, .6), feet=((.04, .07, .12), (-.02, .07, -.12)), head=(.25, 0)); a.rod((.41, 1.695, .06), (.8, 1.37, .05), .013, mat='pine'); a.box(.012, .12, .07, .785, 1.385, .05, 'pine', rz=.87)  # the paddle, down in the open copper
a = man('m_saw', 'artisan', pelvis=(-.1, .86, 0), lean=.7, tips=((.4, .81, .08), (.54, .74, -.18)), feet=((.02, .07, .14), (-.3, .07, -.14)), head=(.05, 0)); a.extrude([(0, -.03), (.55, -.35), (.57, -.30), (0, .09)], .004, .4, .81, .08, 'steel', c=0); a.torus(.05, .013, .38, .82, .08, 'elm', 8, 4, axis='z')  # its teeth are in the plank, .66 before him
a = man('m_hammer', 'artisan', pelvis=(-.06, .84, 0), lean=.45, tips=((.33, .81, .22), (.45, .80, -.08)), elbow=((-.5, -.2, .7), (-.5, -.5, .4)), feet=((.1, .07, .14), (-.25, .07, -.14)), head=(.3, 0)); a.rod((.27, .81, .22), (.63, .82, .22), .013, mat='elm'); a.box(.055, .13, .05, .62, .82, .22, 'iron')  # as it comes down on the rim of a cask, .68 before him
a = man('m_adze', 'artisan', pelvis=(-.12, .84, 0), lean=.5, tips=((.42, .90, .05), (.24, 1.06, -.02)), feet=((.12, .07, .15), (-.25, .07, -.15)), head=(.25, 0)); a.rod((.18, 1.113, -.04), (.68, .67, .15), .014, mat='elm'); a.box(.024, .19, .08, .70, .585, .15, 'steel', rz=.18, c=.003)  # as it bites into a spar, .72 before him
a = man('m_plane', 'artisan', pelvis=(-.12, .86, 0), lean=.6, tips=((.48, 1.015, .1), (.48, 1.0, -.09)), feet=((.05, .07, .14), (-.32, .07, -.13)), head=(.15, 0)); a.box(.065, .06, .27, .48, .946, 0, 'elm', c=.01); a.box(.036, .07, .04, .48, 1.0, .09, 'elm'); a.cyl(.02, .05, .48, .995, -.08, 'elm', seg=8); a.box(.05, .09, .006, .48, .99, .02, 'steel', rx=.6, c=0)
a = man('m_purser', dict(KIT['officer'], hat=None, tails=None, short=True), lean=.25, hands=((.42, 1.02, .12), (.42, 1.02, -.14)), head=(.3, 0)); a.tube([(.43, 1.04, .12), (.4, 1.12, .16), (.34, 1.24, .18)], [.002, .012, .002], 'linen', 4, res=3, flat=.3)
a = man('m_barber', 'cap', lean=.15, tips=((.46, 1.215, .1), (.55, 1.38, -.02)), elbow=(-.2, -.6, .8), head=(.25, 0)); a.box(.1, .015, .003, .53, 1.225, .08, 'steel', c=0)
man('m_shave', 'bare', **SIT, lean=-.08, hands=((.3, .72, .12), (.3, .72, -.12)), head=(-.12, 0))  # his customer

# --- a man in parts, each hanging from its joint at the origin: x forward, the limbs down -y
def parts(tag, kit):
    K = KIT[kit] if isinstance(kit, str) else kit; sl = K.get('slops'); C1 = dict(tone=1); bare = kit in ('bare', 'gun', 'cap', 'cook', 'artisan', 'surgeon')
    a = Asset(f'w_{tag}_body', FREE)
    with a.at(0, -.92, 0): figure(a, kit, limbs=False, headless=True)
    if K.get('tails'):  # the skirts of his coat gathered under him when he sits
        a = Asset(f'w_{tag}_sat', FREE)
        with a.at(0, -.92, 0): figure(a, kit, limbs='sitting', headless=True)
    a = Asset(f'w_{tag}_head', FREE); headshape(a, Matrix.Identity(4), K, a.r)
    if K['hat'] in ('bicorne', 'round', 'shako'): b = Asset(f'w_{tag}_head0', FREE); headshape(b, Matrix.Identity(4), dict(K, hat=None), b.r)  # hats off below
    skin_ = K['top'] == 'skin'
    b = Asset(f'w_{tag}_uarm', FREE); r0, r1 = (.053, .043) if skin_ else (.057, .049); b.ball(r0, mat=K['sleeve'], seg=9, rings=6, **C1); b.tube([(0, 0, 0), (0, -.09, 0), (0, -.18, 0), (0, -UA, 0)], [r0, r0, (r0 + r1) / 2, r1], K['sleeve'], 14, res=4, wob=0 if skin_ else .1, **C1)
    for side, n in ((1, 'farm'), (-1, 'farm_l')):
        c = Asset(f'w_{tag}_{n}', FREE)
        if bare:
            c.ball(r1, mat=K['sleeve'], seg=9, rings=6, **C1); c.tube([(0, 0, 0), (0, -.075, 0), (0, -.19, 0), (0, -.265, 0)], [.041, .0425, .031, .0245], 'skin', 13, res=2, **C1)
            if not skin_: c.tube([(0, 0, 0), (0, -.045, 0)], [.049, .052], K['sleeve'], 14, res=3, **C1)
        else:
            c.ball(.0495, mat=K['sleeve'], seg=9, rings=6, **C1); c.tube([(0, 0, 0), (0, -.12, 0), (0, -.245, 0)], [.049, .046, .041], K['sleeve'], 14, res=5, wob=.1, **C1); m = K.get('cuff') or K['sleeve']
            c.lathe([(0, -.262), (.03, -.262), (.047, -.26), (.0525, -.254), (.0525, -.198), (.047, -.194), (0, -.194)] if K.get('cuff') else [(0, -.258), (.03, -.258), (.0455, -.256), (.0455, -.236), (.04, -.232), (0, -.232)], 14, mat=m, smooth=50, **C1)
        if not (K.get('onearm') and side == 1): hand(c, (0, -.255, 0), (0, -1, 0), (1, 0, 0), side, True)
    d = Asset(f'w_{tag}_thigh', FREE); d.ball(.093, mat=K['legs'], seg=10, rings=7, **C1); d.tube([(0, 0, 0), (0, -.21, 0), (0, -TH, 0)], [.094, .086, .073 if sl else .061], K['legs'], 14, res=5, wob=.09, **C1)
    e = Asset(f'w_{tag}_shin', FREE); e.ball(.073 if sl else .061, mat=K['legs'], seg=10, rings=7, **C1)
    if sl: e.tube([(0, 0, 0), (0, -.2, 0), (0, -.37, 0)], [.073, .069, .077], K['legs'], 14, res=5, wob=.09, **C1); e.rod((0, -.34, 0), (0, -SH, 0), .036, mat='skin', seg=9)
    else: e.tube([(0, 0, 0), (0, -.05, 0)], [.061, .055], K['legs'], 14, **C1); e.lathe([(0, -.05), (.05, -.05), (.057, -.046), (.057, -.03), (.05, -.026), (0, -.026)], 14, mat='bleather', smooth=60); e.tube([(0, -.03, 0), (0, -.13, 0), (0, -.3, 0), (0, -SH, 0)], [.05, .054, .038, .035], 'linen', 13, res=3, **C1)
    if K.get('peg'): g = Asset(f'w_{tag}_shin_l', FREE); g.lathe([(0, -.48), (.028, -.48), (.028, -.468), (.021, -.46), (.024, -.3), (.034, -.16), (.066, -.1), (.07, -.02), (.05, .02), (0, .02)], 14, mat='elm', smooth=60); g.torus(.068, .006, 0, -.05, 0, 'bleather', 16, 5)  # his wooden leg
    f = Asset(f'w_{tag}_foot', FREE); f.ball(.036, mat='skin' if sl else 'linen', seg=9, rings=6); shoe(f, (0, -.02, 0), (1, 0, 0), K['shoe'])
for tag in ('sailor', 'bare', 'cap', 'gun', 'marine', 'officer', 'captain', 'admiral', 'mid', 'surgeon', 'cook', 'artisan'): parts(tag, tag)
parts('purser', dict(KIT['officer'], hat=None, tails=None, short=True))
ASSETS[:] = [a for a in ASSETS if a.F]  # (a pose with nothing in his hands has no model)
next(a for a in ASSETS if a.name == 'w_sailor_body').meta['poses'] = {k: {n: ([list(map(list, v)) if isinstance(v[0], (tuple, list)) else list(v)][0] if isinstance(v, (tuple, list)) else v) for n, v in q.items()} for k, q in POSES.items()}
