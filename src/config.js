// Shared dimensions and hull-form math for HMS Victory (1805).
// Units: metres. Axes: +x toward the bow, +y up, +z to starboard. Waterline at y = 0.

export const clamp01 = (t) => Math.min(1, Math.max(0, t));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

export const KEEL = -7.4;   // underside of keel amidships
export const BM = 7.9;      // maximum half-breadth (beam 15.8 m)
export const ZB = 1.6;      // height of maximum breadth
export const ZTOP = 13.0;   // reference height for tumblehome
export const TUMBLE = 0.17; // fraction the side draws in by ZTOP

// Deck heights amidships (above waterline); decks rise toward the ends with the sheer.
// Lower-deck port sills sit about 1.35 m above the water (recorded: 4 ft 6 in).
export const DECK = { hold: -5.75, orlop: -1.15, lower: 1.0, middle: 3.1, upper: 5.2, qd: 7.25, poop: 9.15 };

// Fore-and-aft extents of the raised decks.
export const QD_FWD = 1.2;      // forward edge of the quarterdeck
export const FC_AFT = 15.6;     // after edge of the forecastle
export const POOP_FWD = -17.2;  // forward edge of the poop, 2.4 m before the mizzen (museum's deck plan)

export function sheer(x) {
  const t = (x - 2) / 28;
  return 0.85 * t * t;
}

export function deckY(name, x) {
  return DECK[name] + sheer(x);
}

// Top of the hull side (bulwark rail).
export function railTop(x) {
  let y = 8.65 + sheer(x);
  y += 1.9 * smoothstep(POOP_FWD + 1.0, POOP_FWD - 1.0, x);
  y += 0.35 * smoothstep(-25, -29.5, x);
  return y;
}

// Stem profile: x of the bow at height h.
export function xBow(h) {
  if (h < 2) {
    const t = clamp01((h - KEEL) / (2 - KEEL));
    return 24.75 + 4.3 * (1 - (1 - t) * (1 - t));
  }
  return 29.05 + 0.06 * (h - 2);
}

// Stern profile: sternpost below the wing transom, raking counter above.
export const WING = 1.6; // height of the wing transom
export function xStern(h) {
  if (h < WING) {
    const t = clamp01((h - KEEL) / (WING - KEEL));
    return lerp(-25.75, -27.65, t);
  }
  return -27.65 - 1.1 * smoothstep(WING, 4.5, h) - 0.11 * Math.max(0, h - 4.5);
}

// Midship section half-breadth at height h.
export function bSec(h) {
  if (h <= KEEL) return 0;
  if (h < ZB) {
    const r = (ZB - h) / (ZB - KEEL);
    return BM * Math.pow(1 - Math.pow(r, 2.4), 1 / 2.4);
  }
  const r = (h - ZB) / (ZTOP - ZB);
  return BM * (1 - TUMBLE * Math.pow(r, 1.6));
}

// Fraction of the stern end that stays open (transom) at height h. Below the counter the planking of her run sweeps in to the
// sternpost (a round tuck).
export function wEnd(h) {
  return 0.8 * smoothstep(0.35, 2.5, h);
}

// The stern is bowed out amidships and STERN thick.
export const STERN = 0.25;
export function sternX(z, h) {
  const w = bSec(h) * wEnd(h);
  return xStern(h) - 0.45 * smoothstep(1, 3, h) * (1 - (w > 0 ? Math.min(1, (z / w) ** 2) : 1));
}

// Her stern windows, three tiers of nine, each an opening through the stern: lo..hi in height, z0..z1 across.
// The end ones stand clear of the ship's sides, which are thicker than the piers between them.
export const STERN_PIER = 0.27;
export const STERN_WINDOWS = [['middle', 0.45, 1.75], ['upper', 0.45, 1.75], ['qd', 0.4, 1.6]].map(([deck, a, b]) => {
  const y = deckY(deck, -28.5), lo = y + a, hi = y + b, w = bSec((lo + hi) / 2) * wEnd((lo + hi) / 2) - 0.55, step = (2 * w + STERN_PIER) / 9;
  return { deck, lo, hi, step, panes: Array.from({ length: 9 }, (_, i) => [-w + i * step, -w + (i + 1) * step - STERN_PIER]) };
});

// The quarter galleries, flush with the stern: three storeys of windows on each side, of which the lower two (on the middle and the
// upper deck) are closets out over the water and the third, beside the captain's cabin, is there for show. x0..x1 along her side at
// the upper deck, `out` deep, rounded off over the last `round` metres forward; `rake`: how far the fore end draws aft for each metre up.
// A door through the side leads to each closet: its middle, width, and sill and head over the deck.
export const GALLERY = { x0: -28.4, x1: -23.45, out: 1.0, round: 1.0, rake: 0.08, wall: 0.08, decks: ['middle', 'upper'], door: { x: -24.55, w: 0.84, lo: 0.2, hi: 1.63 }, floor: [-26.85, -24.2] };
export const galleryDepth = (x) => (x > GALLERY.x1 ? 0 : GALLERY.out * Math.sqrt(1 - clamp01((x - GALLERY.x1 + GALLERY.round) / GALLERY.round) ** 2));

// Waterline shape: fraction of bSec at normalised length u (0 stern .. 1 bow).
export function wShape(u, h) {
  const s = smoothstep(-6.5, 1.5, h); // 0 deep (fine) .. 1 high (bluff)
  const ub = lerp(0.58, 0.73, s);
  if (u > ub) {
    const r = clamp01((u - ub) / (1 - ub));
    const a = lerp(1.7, 2.2, s);
    const b = lerp(1.05, 0.46, s);
    return Math.pow(Math.max(0, 1 - Math.pow(r, a)), b);
  }
  const us = lerp(0.44, 0.24, s);
  if (u < us) {
    const r = clamp01((us - u) / us);
    const a = lerp(1.6, 2.0, s);
    const b = lerp(1.15, 0.65, s);
    const we = wEnd(h);
    return we + (1 - we) * Math.pow(Math.max(0, 1 - Math.pow(r, a)), b);
  }
  return 1;
}

// Above the upper deck she does not run out to the stem: a flat bulkhead across the ship closes her (the beakhead bulkhead), and the
// open head lies before it. x: where it stands; y: where it begins, over the sheer.
export const BEAK = { x: 26.9, y: DECK.upper + 0.25 };
export function halfBreadth(x, h) {
  return x > BEAK.x && h > BEAK.y + sheer(x) ? 0 : halfBreadthRaw(x, h);
}

// Her lines as they would run on to the stem at every height.
export function halfBreadthRaw(x, h) {
  const xs = xStern(h), xb = xBow(h);
  if (x < xs || x > xb) return 0;
  return bSec(h) * wShape((x - xs) / (xb - xs), h);
}

// Hull texture mapping: u along the length, v by height relative to the sheer.
export const TEX_X0 = -31, TEX_X1 = 31, TEX_H0 = -10, TEX_H1 = 14;
export const texU = (x) => (x - TEX_X0) / (TEX_X1 - TEX_X0);
export const texV = (x, h) => (h - sheer(x) - TEX_H0) / (TEX_H1 - TEX_H0);

// Gun tiers. Heights are port centres relative to the sheer line. reach: how far the gun travels from housed to run out.
export const TIERS = [
  { name: 'lower', deck: 'lower', count: 15, x0: -20.4, dx: 3.0, cy: 0.82, w: 1.05, h: 0.95, lid: true, bore: 0.165, len: 3.0, reach: 1.4 },
  { name: 'middle', deck: 'middle', count: 14, x0: -21.0, dx: 3.05, cy: 0.78, w: 0.95, h: 0.86, lid: true, bore: 0.15, len: 2.9, reach: 1.38 },
  { name: 'upper', deck: 'upper', count: 15, x0: -21.0, dx: 3.05, cy: 0.74, w: 0.85, h: 0.8, lid: true, bore: 0.12, len: 2.6, reach: 1.3 },
  { name: 'qd', deck: 'qd', count: 6, x0: -20.4, dx: 3.0, cy: 0.68, w: 0.75, h: 0.7, lid: false, bore: 0.12, len: 2.2, reach: 1.19 },
  { name: 'fc', deck: 'qd', count: 1, x0: 18.6, dx: 3.0, cy: 0.68, w: 0.75, h: 0.7, lid: false, bore: 0.12, len: 2.2, reach: 1.19 },
  { name: 'carronade', deck: 'qd', count: 1, x0: 21.4, dx: 3.0, cy: 0.66, w: 0.85, h: 0.75, lid: false, bore: 0.2, len: 1.6, reach: 1.25, carronade: true },
];

export function portList() {
  const ports = [];
  for (const t of TIERS) {
    for (let i = 0; i < t.count; i++) {
      const x = t.x0 + i * t.dx;
      ports.push({ tier: t, x, y: DECK[t.deck] + t.cy + sheer(x) });
    }
  }
  return ports;
}

// Hatchways through the decks: centre x, fore-and-aft length, athwartships width.
export const HATCHES = [
  { name: 'after hatch', x: -8.4, w: 2.2, d: 2.0 },
  { name: 'main hatch', x: 1.8, w: 2.6, d: 2.4 },
  { name: 'main ladderway', x: 6.0, w: 2.4, d: 2.4, ladder: true },
  { name: 'fore ladderway', x: 10.2, w: 3.0, d: 2.6, ladder: true },
  { name: 'fore hatch', x: 13.6, w: 1.8, d: 1.8 },
  { name: 'forward hatch', x: 18.2, w: 2.2, d: 2.0 },
  { name: 'after ladderway', x: -12.2, w: 2.0, d: 1.6, ladder: true },
];

// Her six boats, by length L, breadth B and depth D in metres (34, 32, 28, 25, 25 and 18 ft long). The lengths are recorded; breadths and
// depths are judged from the usual proportions of such boats. x, z: where they stand on the skid beams; y: gunwale over the beams.
export const BOAT_KEEL = 0.07; // how far a boat's keel stands below her planking
export const SKIDS = [3.95, 7.95, 12.2, 14.75], SKID_TOP = 0.34; // each over a beam of the decks below, on pillars
export const BOATS = {
  launch: { L: 10.36, B: 3.0, D: 1.15, x: 9.4, z: 0 },
  barge: { L: 9.75, B: 2.15, D: 0.92, x: 9.3, z: 2.83 },
  pinnace: { L: 8.53, B: 2.05, D: 0.88, x: 9.4, z: -2.8 },
  cutter: { L: 7.62, B: 2.05, D: 0.8 },
  jolly: { L: 5.49, B: 1.75, D: 0.68, x: 9.4, z: 0 }, // the 18 ft cutter, stowed inside the launch
};

// The light that the skylight on the quarterdeck lets down to the deck below.
export const SKYLIGHT = { name: 'skylight', x: -8.8, w: 2.2, d: 1.6 };

// Ladders: the rise from tread to tread, their width, the man-ropes over the treads (and their sag), and the
// top of the hatch coamings, which their heads reach and the gratings lie level with.
export const LADDER = { rise: 0.235, width: 0.76, rope: 0.8, sag: 0.13, coaming: 0.31 };

// Ladders through the ladderways run athwartships. Each ladderway has two lanes: one lies open for the ladder
// from the deck below, the other has a grating, on which the ladder to the deck above stands. So a man always
// has the opening over his head. The lanes change sides from deck to deck (side = +1 starboard, -1 port),
// and so does the edge at which the ladder comes up.
export function ladderwayLadder(h, side = 1) {
  const zTop = side * (h.d / 2 - 0.14);
  return { x: h.x + side * (h.w / 4 + 0.03), zFoot: zTop - side * 1.05, zTop, side };
}

// The long ladder from the hold up through the main hatch, coming out on the starboard side, its foot in the clear middle of the hold.
export const HOLD_FLOOR = -5.7;
// The bottom of the ship: solid from the keel to the top of the floor timbers; upon these the keelson (half width, and its top, which
// climbs over the deadwood to either end), and about it the ballast, up to the floor of the hold, between two stout boardings. Before
// it the magazine and the filling room stand on a platform of their own.
export const FLOOR_TOP = KEEL + 0.75;
export const KEELSON = { half: 0.24, top: [[-25, -4.7], [-24, -5.4], [-22, -6.1], [-21, -6.2], [19.5, -6.2], [21, -6.05], [22.75, -5.8], [24.2, -5.2], [25.1, -4.5]] };
export const BALLAST = [-20.9, 15.0], PLATFORM = [15.05, 23.9];
// How far down each mast goes: all three stand in steps on the keelson. (For the mizzen in 1805 that is assumed.)
export const MAST_FOOT = { fore: -5.65, main: -5.95, mizzen: -5.95 };
export function holdLadder() {
  const h = HATCHES.find((q) => q.name === 'main hatch'), zTop = h.d / 2 - 0.14;
  return { x: h.x, zFoot: zTop - 1.9, zTop, side: 1, hatch: h };
}

// Companion ladders at the deck breaks: foot at x on the lower deck, rising `run` metres (sign =
// direction) to the edge of the deck above; one each side at +/-z.
export const COMPANIONS = [
  { from: 'upper', to: 'qd', x: QD_FWD + 2.2, run: -2.0, z: 2.6 },
  { from: 'upper', to: 'qd', x: FC_AFT - 2.2, run: 2.0, z: 2.6 },
  { from: 'qd', to: 'poop', x: POOP_FWD + 2.3, run: -2.0, z: 3.4 },
];
export const GANGWAY = 2.5; // width of the gangways along the sides of the waist

// Paint bands (heights relative to the sheer line).
export const BANDS = TIERS.slice(0, 3).map((t) => {
  const c = DECK[t.deck] + t.cy;
  return [c - t.h / 2 - 0.2, c + t.h / 2 + 0.2];
});
export const COPPER_TOP = 0.45; // absolute height of the copper sheathing

// Deck beams, which carry each deck: rounded up like the deck itself. The first of them, their spacing, and how far
// their under side lies below the top of the deck (the poop is a light deck, on lighter beams).
export const BEAMS = { orlop: [-26.2, 26.8], lower: [-26.5, 27.3], middle: [-26.8, 27.4], upper: [-27, 26.7], qd: [-27.5, 26.7], poop: [-28.2, POOP_FWD] };
// Where the tiller ropes come down from the wheel (+-z), and the elm-tree pump stands on the lower deck, its pipe going on down.
export const WHEEL_ROPES = { x: POOP_FWD - 1.0, z: 0.27 }, ELM_PUMP = { x: -4.15, z: -0.9 };
// Her steering gear (after the plan and section in the museum's conservation plan). The rudder turns about the line of its pintles, which
// rakes with the sternpost: `at` is where that line meets the tiller, `axis` its direction. The tiller, R long from there and falling `drop`
// to its fore end with the deck above, runs on the sweep, an arc of timber (its radii, half its depth, and how far it goes to either side).
// max: hard over, as far as the pillars allow. barrel: the wheel's, to the middle of the rope; block: where the ropes leave the sweep.
const POST = (yy) => lerp(-25.75, -27.65, (yy - KEEL) / (WING - KEEL)) - 0.097;
export const STEER = { at: [POST(3.33), 3.33], axis: [-0.20654, 0.97844], R: 6.95, drop: 0.2, max: 0.48, sweep: [7.03, 7.2], deep: 0.09, end: 0.512, block: 0.535, rope: 6.99, barrel: 0.252 };
// A point of the tiller: r along it from the rudder's axis, up over its middle line, w to starboard of it, when it lies a radians to larboard.
export function tillerAt(r, a, up = 0, w = 0) {
  const { at: [x0, y0], axis: [ax, ay], R, drop } = STEER, L = Math.hypot(R, drop), dx = R / L * r + drop / L * up, dy = -drop / L * r + R / L * up;
  const k = dx * ax + dy * ay, c = Math.cos(a), s = Math.sin(a), px = dx - k * ax, py = dy - k * ay; // (turned about the axis)
  const q = dx * ay - dy * ax; // how far it stands off the axis, square to it
  return { x: x0 + k * ax + px * c + ay * w * s, y: y0 + k * ay + py * c - ax * w * s, z: -q * s + w * c };
}
// The scuppers that drain the gun decks through her side: x along each deck (their lead is in blender/libs/gear.py, their stains in textures.js).
export const SCUPPERS = Object.fromEntries(['lower', 'middle', 'upper'].map((d) => [d, Array.from({ length: 11 }, (_, i) => -24 + i * 4.6 + (d === 'middle' ? 1.5 : 0)).filter((x) => x < 23 && !(d === 'upper' && x < -23))]));
// The boomkins, one each side of the head, that the fore tacks are hauled down to: heel and outer end (z: mirrored to larboard).
export const BOOMKIN = { heel: [27.3, 7.64, 1.75], end: [30.0, 9.0, 4.7] };
// The topsail-sheet bitts at the main and the fore mast: deck, x, and which way they face.
export const MAST_BITTS = [['qd', -2.45 + 1.8, 0], ['qd', 22.75 - 1.9, Math.PI], ['upper', -2.45 + 1.05, 0], ['upper', 22.75 - 1.1, Math.PI]];
export const BEAM_FOOT = { orlop: 0.415, lower: 0.46, middle: 0.42, upper: 0.38, qd: 0.32, poop: 0.25 };
// How broad they are, and how thick the planks upon them: heaviest under the 32-pounders, lighter the higher they lie. No table of
// her beams' sizes was found, so these are judged, and tried against the load of her guns, boats and stores in a calculation (see the README).
export const BEAM_SIDE = { orlop: 0.4, lower: 0.46, middle: 0.42, upper: 0.38, qd: 0.3, poop: 0.26 };
export const DECK_THICK = { orlop: 0.075, lower: 0.1, middle: 0.09, upper: 0.08, qd: 0.075, poop: 0.065 };
// The clamp, a thick strake along the side that carries the ends of the beams: its depth, and how far it stands out from the lining.
export const CLAMP = { deep: 0.3, proud: 0.07 };
// The galley's chimney on the forecastle; its flue comes up from the stove between the beams.
export const CHIMNEY = { x: 19.1, z: 1.6 }, FLUE = { x: 20.275, z: 0 };

// Masts: x position, heights above waterline, rake (radians, aft).
// Positions follow Steel's (1794) rule from the stem: fore 1/9, main 5/9, mizzen 17/20 of the gundeck.
// Rake: fore upright, main ~2 deg, mizzen ~3 deg aft.
export const MASTS = {
  fore: { x: 22.75, scale: 0.9, rake: 0.0 },
  main: { x: -2.45, scale: 1.0, rake: 0.035 },
  mizzen: { x: -19.15, scale: 0.72, rake: 0.052 },
};

// Yard lengths from Steel's 1794 table for a 100-gun ship of 2,164 tons (Victory: 2,162).
export const YARDS = {
  main: { course: 31.19, topsail: 22.25, topgallant: 14.86, royal: 10.97 },
  fore: { course: 27.15, topsail: 19.66, topgallant: 13.11, royal: 9.75 },
  mizzen: { course: 19.66, topsail: 14.94, topgallant: 9.98, royal: 7.32 },
};
// Where the beams lie: one line of them for every deck, so that a pillar stands over a pillar all the way down to the keelson. They lie
// clear of the hatchways and the masts. Of these the orlop has the twenty that Steel gives a ship of her rate, the aftermost 25 ft before
// the after perpendicular and the foremost 10 ft abaft the fore one (quoted by Goodwin), and three more abaft them under the bread room,
// which were added to her at some time. The other decks follow the orlop, not the museum's framing plans (see the README).
const LINE = [-26.9, -25.4, -23.6, -22.1, -20.35, -17.45, -15.8, -13.45, -10.35, -7.1, -5.2, -3.5, -1.45, 0.25, 3.95, 7.95, 12.2, 14.75, 16.85, 19.6, 21.6, 23.8, 25.3, 26.6];
// Beams cut by a hatchway: in two halves, let into the carlings that run along its sides from beam to beam.
const HALVES = [-11.9, -8.7, 2.1, 5.95, 10.1, 18.2];
export const holesIn = (deck) => (deck === 'qd' ? [SKYLIGHT] : deck === 'poop' || deck === 'hold' ? [] : HATCHES.filter((h) => deck !== 'orlop' || (h.x > -14 && h.x < 15)));
// Each deck's beams: x, and z0, how far from the middle line the timber begins (0: it goes right across).
export const BEAMS_AT = Object.fromEntries(Object.entries(BEAMS).map(([deck, [a, b]]) => [deck, [...LINE, ...HALVES].sort((p, q) => p - q).filter((x) => x > a && x < b && (deck !== 'orlop' || (x > -25.41 && x < 25.5))).map((x) => {
  const h = holesIn(deck).find((q) => Math.abs(x - q.x) < q.w / 2 + 0.05);
  if (deck === 'qd' && x > QD_FWD && x < FC_AFT) return { x, z0: halfBreadth(x, deckY('qd', x) + 0.4) - 0.32 - GANGWAY - 0.06 }; // under the gangways
  return { x, z0: h ? h.d / 2 + 0.18 : 0 };
})]));
export const beamNear = (deck, x) => BEAMS_AT[deck].reduce((p, q) => (Math.abs(q.x - x) < Math.abs(p.x - x) ? q : p)).x;
// The bays between beams next to one another that are fit to sling a hammock in, from beam to beam.
export const baysOf = (deck) => BEAMS_AT[deck].slice(1).map((q, i) => ({ x: (q.x + BEAMS_AT[deck][i].x) / 2, w: q.x - BEAMS_AT[deck][i].x }));
// The hanging knee at each end of a beam stands on whichever face of it leaves the gunport below clear; where neither does, it is cast to
// one side, its foot beside the port. x: at the beam; foot: below. None over the door of a quarter gallery.
export const KNEE = { thick: 0.16, deep: { orlop: 0.5, lower: 0.78, middle: 0.78, upper: 0.78, qd: 0.5, poop: 0.5 } };
export const KNEES = Object.fromEntries(Object.entries(BEAMS_AT).map(([deck, list]) => {
  const below = { middle: 'lower', upper: 'middle', qd: 'upper', poop: 'qd' }[deck], gd = GALLERY.door;
  const ports = below ? portList().filter((p) => p.tier.deck === below) : [], doors = deck === 'upper' || deck === 'qd';
  const clear = (x) => !ports.some((p) => Math.abs(x - p.x) < p.tier.w / 2 + KNEE.thick / 2 + 0.06) && !(doors && Math.abs(x - gd.x) < gd.w / 2 + 0.12);
  const off = BEAM_SIDE[deck] / 2 + KNEE.thick / 2 - 0.04;
  return [deck, list.map(({ x }) => {
    for (const s of [1, -1]) if (clear(x + s * off)) return { x: x + s * off, foot: x + s * off };
    for (let d = 0.05; d < 0.75; d += 0.05) for (const s of [1, -1]) if (clear(x + s * (off + d))) return { x: x + s * off, foot: x + s * (off + d) };
    return null;
  })];
}));
// Pillars: one under every beam, on the middle line, or a pair of them where something stands there. [x, z] on each deck, r: their half
// thickness. In the hold they stand on the keelson.
export const PILLAR_R = { hold: 0.13, orlop: 0.12, lower: 0.11, middle: 0.1, upper: 0.09, qd: 0.075 };
export const PILLARS = (() => {
  const out = {}, over = { hold: 'orlop', orlop: 'lower', lower: 'middle', middle: 'upper', upper: 'qd', qd: 'poop' };
  // (in the wardroom and the cabins they stand in the partitions) [from, to, how far out the pair stands; 0: none at all, for want of room]
  const MOVED = {
    hold: [[-26, -24.5, 0], [-1.7, -1.2, 0], [18, 18.4, 0], [24, 27, 0]],
    orlop: [[-26, -25, 0], [-16.2, -15.4, 1.35], [19, 20, 0.6], [21.3, 22, 1.68]],
    lower: [[-28, -26, 0], [-26, -25, 1.9], [-24, -23, 2.75], [-22.5, -21.5, 4.1], [-21, -20, 0], [-17.5, -17.4, 1.5], [-7.3, -7, 1.25], [3, 4.6, 1.1], [21.3, 22, 0], [25, 27, 0]], // (right aft, outside the sweep of the tiller)
    middle: [[-28, -26, 0], [-20.5, -20.2, 2.48], [-26, -15.7, 2.9], [-7.3, -7, 1.35], [3, 4.6, 1.2], [19, 22, 2.05]],
    upper: [[-28, -26, 0], [-26, -13, 1.75], [-1.5, -1.4, 1.2], [19, 20, 0.9], [21.3, 22, 1.2], [23, 24.5, 0.78]],
    qd: [[-28, -26, 0], [-26, -21.8, 1.3], [-21, -17, 1.75]],
  };
  for (const [lo, hi] of Object.entries(over)) {
    out[lo] = [];
    for (const { x, z0 } of BEAMS_AT[hi]) {
      if (z0 || (lo !== 'hold' && !BEAMS_AT[lo].some((q) => q.x === x && !q.z0))) continue; // (nor where no whole beam lies below to stand on)
      const m = MOVED[lo].find(([a, b]) => x > a && x < b);
      if (!m) out[lo].push([x, 0]); else if (m[2]) out[lo].push([x, m[2]], [x, -m[2]]);
    }
  }
  for (const x of SKIDS) out.upper.push([x, 0]); // under the skid beams, across the open waist
  return out;
})();
// The hold riders, great timbers across the keelson and up her sides inside, to just below the lower deck: each in the bay between two beams.
export const RIDERS = [-16.85, -14.6, -11.2, -9.5, -6.15, -4.7, 1.1, 4.95, 9.0, 11.1, 13.5, 15.8, 18.9];
export const TRIM = -0.0068; // drawing 0.38 m more aft than forward
