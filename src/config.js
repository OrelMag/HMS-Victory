// Shared dimensions and hull-form math for HMS Victory (1805).
// Units: metres. Axes: +x toward the bow, +y up, +z to starboard. Waterline at y = 0.

export const clamp01 = (t) => Math.min(1, Math.max(0, t));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

// (Keel, floor timbers and keelson lie as deep under the lower deck as in the section of the museum's conservation plan, figure 4, to about 0.2 m.)
export const KEEL = -6.7;   // underside of keel amidships
export const BM = 7.9;      // maximum half-breadth (beam 15.8 m)
export const ZB = 1.6;      // height of maximum breadth
export const ZTOP = 13.0;   // reference height for tumblehome
export const TUMBLE = 0.17; // fraction the side draws in by ZTOP

// Deck heights amidships (above waterline); decks rise toward the ends with the sheer.
// Lower-deck port sills sit about 1.35 m above the water (recorded: 4 ft 6 in).
export const DECK = { hold: -5.05, orlop: -1.15, lower: 1.0, middle: 3.1, upper: 5.2, qd: 7.25, poop: 9.15 };

// Fore-and-aft extents of the raised decks.
export const QD_FWD = -0.45;    // forward edge of the quarterdeck, just before the mainmast (this and the next from the museum's plans)
export const FC_AFT = 13.3;     // after edge of the forecastle
export const POOP_FWD = -16.6;  // forward edge of the poop, 2.4 m before the mizzen (museum's deck plan)

export function sheer(x) {
  const t = (x - 2) / 28;
  return 0.85 * t * t;
}

export function deckY(name, x) {
  return DECK[name] + sheer(x);
}

// Top of the hull side (bulwark rail).
// In the waist it lies lower, between a square hance in line with the mainmast (Goodwin) and the break of the forecastle; along the poop it
// is only a low rail over the deck. The heights are the frames' in the museum's conservation plan, figure 5, to about 0.2 m.
export const RAILS = { deck: 8.65, waist: 7.72, poop: 9.5, hance: [-2.12, -2.04], fore: [FC_AFT - 0.1, FC_AFT - 0.02], poopHance: [POOP_FWD - 0.25, POOP_FWD + 0.25], taffrail: [-29.8, -30.8, 0.95] }; // (taffrail: it rises again right aft)
export function railTop(x) {
  const step = ([a, b]) => clamp01((x - a) / (b - a)), { deck, waist, poop } = RAILS;
  return sheer(x) + lerp(poop, deck, step(RAILS.poopHance)) + (waist - deck) * (step(RAILS.hance) - step(RAILS.fore)) + RAILS.taffrail[2] * smoothstep(...RAILS.taffrail.slice(0, 2), x);
}

// Stem profile: x of the bow at height h.
export function xBow(h) {
  if (h < 2) {
    const t = clamp01((h - KEEL) / (2 - KEEL));
    return 24.75 + 4.3 * (1 - (1 - t) * (1 - t));
  }
  return 29.05 + 0.06 * (h - 2);
}

// Stern profile, after figure 5 of the museum's plan: the sternpost, which stands nearly upright, up to the wing transom; the lower counter,
// running out almost flat; the upper counter; and the stern above it, which overhangs all the way up. [height where it begins, how far aft it
// goes for each metre up from there, over what height the corner is rounded off]
export const WING = 2.6; // height of the wing transom
export const POST_FOOT = -26.55, POST_RAKE = 0.1075, COUNTER = [[WING, 2.2, 0.2], [3.1, 0.629, 0.2], [4.5, 0.281, 0.4]];
export function xStern(h) {
  let x = POST_FOOT - POST_RAKE * Math.max(0, h - KEEL), was = POST_RAKE;
  for (const [at, rake, r] of COUNTER) { x -= (rake - was) * (h < at - r ? 0 : h > at + r ? h - at : (h - at + r) ** 2 / (4 * r)); was = rake; }
  return x;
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
  return 0.8 * smoothstep(0.35, 2.6, h);
}

// The stern is bowed out amidships and STERN thick.
export const STERN = 0.25;
export function sternX(z, h) {
  const w = bSec(h) * wEnd(h);
  return xStern(h) - 0.3 * smoothstep(2.6, 3.4, h) * (1 - (w > 0 ? Math.min(1, (z / w) ** 2) : 1));
}

// Her stern windows, three tiers of nine, each an opening through the stern: lo..hi in height, z0..z1 across.
// The end ones stand clear of the ship's sides, which are thicker than the piers between them.
export const STERN_PIER = 0.27, STERN_AT = -30; // (STERN_AT: where the decks' heights are taken at the stern)
export const STERN_WINDOWS = [['middle', 0.45, 1.75], ['upper', 0.45, 1.75], ['qd', 0.4, 1.6]].map(([deck, a, b]) => {
  const y = deckY(deck, STERN_AT), lo = y + a, hi = y + b, w = bSec((lo + hi) / 2) * wEnd((lo + hi) / 2) - 0.55, step = (2 * w + STERN_PIER) / 9;
  return { deck, lo, hi, step, panes: Array.from({ length: 9 }, (_, i) => [-w + i * step, -w + (i + 1) * step - STERN_PIER]) };
});

// The quarter galleries, flush with the stern: three storeys of windows on each side, of which the lower two (on the middle and the
// upper deck) are closets out over the water and the third, beside the captain's cabin, is there for show. x0..x1 along her side at
// the upper deck, `out` deep, rounded off over the last `round` metres forward; `rake`: how far the fore end draws aft for each metre up.
// A door through the side leads to each closet: its middle, width, and sill and head over the deck.
export const GALLERY = { x0: -29.55, x1: -26.3, out: 1.0, round: 1.0, rake: 0.2, wall: 0.08, decks: ['middle', 'upper'], door: { x: -27.9, w: 0.84, lo: 0.2, hi: 1.63 }, floor: [-28.2, -27.1] };
export const galleryDepth = (x) => (x > GALLERY.x1 ? 0 : GALLERY.out * Math.sqrt(1 - clamp01((x - GALLERY.x1 + GALLERY.round) / GALLERY.round) ** 2));

// Waterline shape: fraction of bSec at normalised length u (0 stern .. 1 bow).
export function wShape(u, h) {
  const s = smoothstep(KEEL + 0.9, 1.5, h); // 0 deep (fine) .. 1 high (bluff)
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
// The two doors through it, out to the head: the middle of each (+-z), its width, and its height over the deck of the head.
export const HEAD_DOOR = { z: 1.52, w: 0.8, h: 1.64 };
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
export const TEX_X0 = -33, TEX_X1 = 33, TEX_H0 = -10, TEX_H1 = 14;
export const texU = (x) => (x - TEX_X0) / (TEX_X1 - TEX_X0);
export const texV = (x, h) => (h - sheer(x) - TEX_H0) / (TEX_H1 - TEX_H0);

// Gun tiers. xs: the middles of the ports, from aft forward, after the museum's conservation plan: the deck plans (figures 11 and 12) for how many and how far apart,
// the frames (figure 5) for how the rows stand one over another: a scan of two pages, about 1.4 m by the mainmast is lost in the fold between them. The two were brought
// together on the sternpost, the stem and the lower ports. The aftermost of the quarterdeck would come 0.35 m farther aft, into our gallery. The lower deck has one
// port more on each side, right forward at 26.7, that had no gun: it is left out. Heights are port centres relative to the sheer line. reach: how far the gun travels from housed to run out.
export const TIERS = [
  { name: 'lower', deck: 'lower', xs: [-24.6, -21.25, -17.95, -14.55, -11.2, -7.75, -4.4, -0.35, 3.1, 6.45, 9.8, 13.2, 16.6, 20.0, 23.4], cy: 0.82, w: 1.05, h: 0.95, lid: true, bore: 0.165, len: 3.0, reach: 1.4 },
  { name: 'middle', deck: 'middle', xs: [-22.8, -19.45, -16.1, -12.7, -9.35, -6.0, 1.45, 4.85, 8.3, 11.6, 15.0, 18.35, 21.7, 25.1], cy: 0.78, w: 0.95, h: 0.86, lid: true, bore: 0.15, len: 2.9, reach: 1.38 },
  { name: 'upper', deck: 'upper', xs: [-24.2, -21.0, -17.85, -14.4, -11.0, -7.6, -4.2, -0.6, 2.9, 6.2, 9.5, 12.9, 16.25, 19.6, 23.4], cy: 0.74, w: 0.85, h: 0.8, lid: true, bore: 0.12, len: 2.6, reach: 1.3 },
  { name: 'qd', deck: 'qd', xs: [-25.95, -22.55, -18.45, -15.35, -12.25, -8.85], cy: 0.68, w: 0.75, h: 0.7, lid: false, bore: 0.12, len: 2.2, reach: 1.19 },
  { name: 'fc', deck: 'qd', xs: [20.7], cy: 0.68, w: 0.75, h: 0.7, lid: false, bore: 0.12, len: 2.2, reach: 1.19 },
  { name: 'carronade', deck: 'qd', xs: [24.3], cy: 0.655, w: 0.85, h: 0.75, lid: false, bore: 0.2, len: 1.6, reach: 1.25, carronade: true },
];

export function portList() {
  const ports = [];
  for (const t of TIERS) {
    t.xs.forEach((x, i) => ports.push({ tier: t, i, x, y: DECK[t.deck] + t.cy + sheer(x) }));
  }
  return ports;
}

// Where the beams lie, after the framing plans of every deck in the museum's conservation plan (figure 9): one line of them for the orlop
// and the three gun decks, whose beams stand over one another there within a hand or two, so that a pillar stands over a pillar all the way
// down to the keelson. No hatchway cuts one: each opening fills the bay between two (the hanging magazines alone cut one each). The upper works have the same line, with a lighter beam
// more in every bay. (On the orlop one is in halves, by the main hatch.)
const LINE = [-28.75, -26.4, -24.9, -23.3, -21.6, -19.9, -18.0, -16.5, -14.65, -12.8, -11.2, -9.7, -7.8, -6.2, -4.2, -0.9, 2.5, 4.6, 6.2, 8.2, 9.8, 11.5, 13.5, 15.1, 16.75, 18.3, 19.8, 21.9, 24.25, 26.0];
const MORE = [-25.65, -24.1, -22.45, -20.75, -16.95, -15.6, -13.7, -12.0, -10.45, -7.0, -5.2, 14.3, 15.9, 17.5, 20.85, 23.5, 25.1];
const CUT = 0.75, EDGE = 0.8; // a beam in halves on the orlop, by the main hatch; a half-beam more under each gangway
// How broad they are, and how thick the planks upon them: heaviest under the 32-pounders, lighter the higher they lie. The breadths are
// measured off the same plans; the depths are judged, and tried against the load of her guns, boats and stores in a calculation (see the README).
export const BEAM_SIDE = { orlop: 0.37, lower: 0.4, middle: 0.37, upper: 0.32, qd: 0.25, poop: 0.2 };

// Hatchways through the decks: centre x, fore-and-aft length, athwartships width; ladder: a companionway, whose ladder comes up from the deck
// below. x is given only to say which bay it fills. (After the same plans and those of figures 11 and 12. The gratings of the galley's hatch
// are on the forecastle. Openings the plans show but do not name are left out.)
const OPEN = {
  orlop: [['after hatch', -5.2, 2.1], ['main hatch', 0.8, 2.2], ['fore hatch', 12.5, 2.1], ['magazine hatch', 20.85, 1.6]],
  lower: [['mizzen hatch', -17.2, 2.1], ['after ladderway', -15.6, 2.2, 1], ['pump ladderway', -5.2, 2.2, 1], ['main hatch', 0.8, 2.2], ['fore hatch', 12.5, 2.1], ['fore ladderway', 14.3, 2.2, 1]],
  middle: [['mizzen hatch', -17.2, 2.1], ['after ladderway', -15.6, 2.2, 1], ['steerage hatch', -13.7, 2.1], ['quarterdeck ladderway', -8.75, 2.2, 1], ['after hatch', -5.2, 2.1], ['main hatch', 0.8, 2.2], ['main ladderway', 3.55, 2.2, 1], ['waist ladderway', 9.0, 2.2, 1], ['forward hatch', 10.65, 2.1], ['fore hatch', 12.5, 2.1]],
  upper: [['steerage hatch', -12.0, 2.1], ['quarterdeck ladderway', -8.75, 2.2, 1], ['after hatch', -5.2, 2.1], ['main hatch', 0.8, 2.2], ['main ladderway', 3.55, 2.2, 1], ['jeer hatch', 7.2, 2.1], ['waist hatch', 9.0, 2.1], ['waist ladderway', 10.65, 2.2, 1], ['fore hatch', 12.5, 2.1]],
  qd: [['quarterdeck ladderway', -8.75, 2.2, 1], ['aft grating', 15.9, 1.3], ['galley hatch', 19.05, 1.3], ['fore grating', 20.3, 1.3]],
};
export const HATCHES = Object.entries(OPEN).flatMap(([deck, list]) => list.map(([name, at, d, ladder]) => {
  const line = deck === 'qd' ? [...LINE, ...MORE.filter((x) => x !== 15.9)] : LINE, a = Math.max(...line.filter((x) => x < at)), b = Math.min(...line.filter((x) => x > at));
  return { deck, name, x: (a + b) / 2, w: b - a - BEAM_SIDE[deck] - 0.02, d, ladder: !!ladder };
}));
// The two hanging magazines: boxes let down through the orlop into the hold, their floor `deep` below its deck, with a landing at the level of
// the deck at their fore end and steps down from it (the museum's conservation plan, figures 4 and 12). x0: the after end; edge: where the
// landing breaks off; z: half the breadth inside; run: how far the steps go, and half how broad they are; thick: of the boards.
export const HANGING = { deep: 0.8, z: 1.525, thick: 0.05, run: 0.77, step: 0.4, boxes: [{ name: 'fore', x0: 8.5, edge: 10.08 }, { name: 'after', x0: -10.9, edge: -8.95 }] };
// How far below the orlop the floor lies at a place: nothing but in these.
export function sunk(x, z) {
  const H = HANGING, b = Math.abs(z) < H.z && H.boxes.find((q) => x > q.x0 && x < q.edge);
  return b ? H.deep * (Math.abs(z) < H.step ? Math.min(1, (b.edge - x) / H.run) : 1) : 0;
}
export const hatchOf = (deck, name) => HATCHES.find((h) => h.deck === deck && h.name === name);

// Her six boats, by length L, breadth B and depth D in metres (34, 32, 28, 25, 25 and 18 ft long). The lengths are recorded; breadths and
// depths are judged from the usual proportions of such boats. x, z: where they stand on the skid beams; y: gunwale over the beams.
export const BOAT_KEEL = 0.07; // how far a boat's keel stands below her planking
export const SKIDS = [2.5, 4.6, 6.2, 8.2, 9.8, 11.5], SKID_TOP = 0.34; // each over a beam of the decks below, on pillars
export const BOATS = {
  launch: { L: 10.36, B: 3.0, D: 1.15, x: 6.7, z: 0 },
  barge: { L: 9.75, B: 2.15, D: 0.92, x: 6.7, z: 2.78 },
  pinnace: { L: 8.53, B: 2.05, D: 0.88, x: 6.7, z: -2.8 },
  cutter: { L: 7.62, B: 2.05, D: 0.8 },
  jolly: { L: 5.49, B: 1.75, D: 0.68, x: 6.7, z: 0 }, // the 18 ft cutter, stowed inside the launch
};

// The skylight on the poop, over the captain's cabin: a lantern set over the beams, which run on beneath it (the plank alone is cut away).
// (The quarterdeck has none: its gratings on the middle line were taken away in 1800-03, at Nelson's wish, says Goodwin.)
export const POOP_LIGHT = { name: 'poop skylight', x: -23.3, w: 2.8, d: 1.4 };

// Ladders: the rise from tread to tread, their width, the man-ropes over the treads (and their sag), and the
// top of the hatch coamings, which their heads reach and the gratings lie level with.
export const LADDER = { rise: 0.235, width: 0.76, rope: 0.8, sag: 0.13, coaming: 0.31 };

// Ladders through the ladderways run athwartships, one over another like a stair: each comes up through its opening at one side and the next
// stands at the other, on a ledge of grating where there is an opening under it, else on the deck. side: the side it comes up at.
export const LEDGE = 0.52;
export const FLIGHTS = [['orlop', 'lower', 'after ladderway', 1], ['lower', 'middle', 'after ladderway', 1], ['orlop', 'lower', 'pump ladderway', -1], ['lower', 'middle', 'quarterdeck ladderway', -1],
  ['middle', 'upper', 'quarterdeck ladderway', -1], ['upper', 'qd', 'quarterdeck ladderway', -1], ['lower', 'middle', 'main ladderway', 1], ['middle', 'upper', 'main ladderway', 1], ['lower', 'middle', 'waist ladderway', -1],
  ['middle', 'upper', 'waist ladderway', 1], ['orlop', 'lower', 'fore ladderway', 1]].map(([lo, hi, name, side]) => {
  const h = hatchOf(hi, name), ledge = HATCHES.some((q) => q.deck === lo && Math.abs(q.x - h.x) < 0.5), zTop = side * (h.d / 2 - 0.14);
  return { lo, hi, name, side, ledge, x: h.x, zTop, zFoot: ledge ? -side * (h.d / 2 - LEDGE - 0.02) : zTop - side * 1.35 };
});

// The long ladder from the hold up through the main hatch, coming out on the starboard side, its foot in the clear middle of the hold.
export const HOLD_FLOOR = -5.0;
// The grand magazine, in the fore part of the hold, stands on a floor of its own, higher than the hold's (both after the section and the
// plan of the hold in the museum's conservation plan, figures 4 and 12). x0: the bulkhead that shuts it off; floor: its height.
export const MAGAZINE = { x0: 16.3, floor: -3.6 };
export const holdY = (x) => (x > MAGAZINE.x0 ? MAGAZINE.floor : HOLD_FLOOR);
// The bottom of the ship: solid from the keel to the top of the floor timbers; upon these the keelson (half width, and its top, which
// climbs over the deadwood to either end), and about it the ballast, up to the floor of the hold, between two stout boardings. Before
// it the magazine stands on a platform of its own.
export const FLOOR_TOP = KEEL + 0.95;
export const KEELSON = { half: 0.24, top: [[-25, -3.8], [-24, -4.5], [-22, -5.2], [-21, -5.3], [19.5, -5.3], [21, -5.15], [22.75, -4.9], [24.2, -4.3], [25.1, -3.6]] };
export const BALLAST = [-20.9, 16.2], PLATFORM = [16.32, 25.3];
// How far down each mast goes: all three stand in steps on the keelson. (For the mizzen in 1805 that is assumed.)
export const MAST_FOOT = { fore: -4.75, main: -5.25, mizzen: -5.25 };
// And the magazine's own, down from its lobby on the orlop: there was no way into it from the hold.
export const holdLadders = () => [['main hatch', 1.9], ['magazine hatch', 1.3]].map(([name, run]) => {
  const h = hatchOf('orlop', name), zTop = h.d / 2 - 0.14;
  return { x: h.x, y: holdY(h.x), zFoot: zTop - run, zTop, side: 1, hatch: h };
});

// Companion ladders at the deck breaks: foot at x on the lower deck, rising `run` metres (sign =
// direction) to the edge of the deck above; one each side at +/-z.
export const COMPANIONS = [
  { from: 'upper', to: 'qd', x: QD_FWD + 2.2, run: -2.0, z: 2.6 },
  { from: 'upper', to: 'qd', x: FC_AFT - 1.65, run: 1.55, z: 2.6 },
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
export const BEAMS = { orlop: [-25.5, 25.5], lower: [-26.5, 27.3], middle: [-28.5, 27.4], upper: [-29.2, 26.7], qd: [-29.4, 26.7], poop: [-29.7, POOP_FWD] };
// Where the tiller ropes come down from the wheel (+-z), and the elm-tree pump stands on the lower deck, its pipe going on down.
export const WHEEL_ROPES = { x: POOP_FWD - 1.0, z: 0.27 }, ELM_PUMP = { x: -3.6, z: -1.03 };
// Her steering gear (after the plan and section in the museum's conservation plan). The rudder turns about the line of its pintles, which
// rakes with the sternpost: `at` is where that line meets the tiller, `axis` its direction. The tiller, R long from there and falling `drop`
// to its fore end with the deck above, runs on the sweep, an arc of timber (its radii, half its depth, and how far it goes to either side).
// max: hard over, as far as the pillars allow. barrel: the wheel's, to the middle of the rope; block: where the ropes leave the sweep.
const POST = (yy) => POST_FOOT - POST_RAKE * (yy - KEEL) - 0.097;
export const STEER = { at: [POST(3.33), 3.33], axis: [-0.10688, 0.99427], R: 6.95, drop: 0.2, max: 0.48, sweep: [7.03, 7.2], deep: 0.09, end: 0.512, block: 0.535, rope: 6.99, barrel: 0.252 };
// A point of the tiller: r along it from the rudder's axis, up over its middle line, w to starboard of it, when it lies a radians to larboard.
export function tillerAt(r, a, up = 0, w = 0) {
  const { at: [x0, y0], axis: [ax, ay], R, drop } = STEER, L = Math.hypot(R, drop), dx = R / L * r + drop / L * up, dy = -drop / L * r + R / L * up;
  const k = dx * ax + dy * ay, c = Math.cos(a), s = Math.sin(a), px = dx - k * ax, py = dy - k * ay; // (turned about the axis)
  const q = dx * ay - dy * ax; // how far it stands off the axis, square to it
  return { x: x0 + k * ax + px * c + ay * w * s, y: y0 + k * ay + py * c - ax * w * s, z: -q * s + w * c };
}
// The scuppers that drain the gun decks through her side: x along each deck (their lead is in blender/libs/gear.py, their stains in textures.js).
export const SCUPPERS = Object.fromEntries(['lower', 'middle', 'upper'].map((d) => [d, Array.from({ length: 11 }, (_, i) => -24 + i * 4.6 + (d === 'middle' ? 1.5 : 0)).filter((x) => x < 23 && !(d === 'upper' && x < -23))]));
// The boomkins, one each side of the head, that the fore tacks are hauled down to: heel, stepped against the knighthead, over the head of the door beside it, and outer end (z: mirrored to larboard).
export const BOOMKIN = { heel: [27.4, 8.05, 0.74], end: [30.0, 9.0, 4.7] };
// The topsail-sheet bitts at the main and the fore mast: deck, x, and which way they face.
export const MAST_BITTS = [['qd', -2.45 + 1.59, 0], ['qd', 22.75 - 1.49, Math.PI], ['upper', -2.45 + 1.05, 0], ['upper', 22.75 - 1.1, Math.PI]];
export const BEAM_FOOT = { orlop: 0.5, lower: 0.46, middle: 0.42, upper: 0.38, qd: 0.32, poop: 0.25 };
export const DECK_THICK = { orlop: 0.075, lower: 0.1, middle: 0.09, upper: 0.08, qd: 0.075, poop: 0.065 };
// The clamp, a thick strake along the side that carries the ends of the beams: its depth, and how far it stands out from the lining.
export const CLAMP = { deep: 0.3, proud: 0.07 };
// The galley's chimney on the forecastle; its flue comes straight up from the stove between the beams, on the middle line, about 4.8 m abaft
// the foremast (the museum's conservation plan, figures 4 and 11).
export const CHIMNEY = { x: 17.9, z: 0 }, FLUE = { x: 17.9, z: 0 };

// Masts: x position, heights above waterline, rake (radians, aft).
// Positions follow Steel's (1794) rule from the stem: fore 1/9, main 5/9, mizzen 17/20 of the gundeck, but that the mizzen stands 0.35 m
// further forward, midway between two beams, toward where the museum's plan has it.
// Rake: fore upright, main ~2 deg, mizzen ~3 deg aft.
export const MASTS = {
  fore: { x: 22.75, scale: 0.9, rake: 0.0 },
  main: { x: -2.45, scale: 1.0, rake: 0.035 },
  mizzen: { x: -18.8, scale: 0.72, rake: 0.052 },
};

// Yard lengths from Steel's 1794 table for a 100-gun ship of 2,164 tons (Victory: 2,162).
export const YARDS = {
  main: { course: 31.19, topsail: 22.25, topgallant: 14.86, royal: 10.97 },
  fore: { course: 27.15, topsail: 19.66, topgallant: 13.11, royal: 9.75 },
  mizzen: { course: 19.66, topsail: 14.94, topgallant: 9.98, royal: 7.32 },
};
// Where the masts and the main hatch hold two beams far apart there is a pair of forked half-beams on the gun decks: from the beam abaft
// (x, and how far from the middle line) curving out and forward to the side.
export const FORKS = [[-4.2, 0.98, -2.35], [-0.9, 1.36, 0.85], [21.9, 0.95, 23.15]];
export const holesIn = (deck) => HATCHES.filter((h) => h.deck === deck);
// Each deck's beams: x; z0, how far from the middle line the timber begins (0: it goes right across); light: one of those between.
export const BEAMS_AT = Object.fromEntries(Object.entries(BEAMS).map(([deck, [a, b]]) => {
  const top = deck === 'qd' || deck === 'poop', open = holesIn(deck);
  const xs = [...LINE.map((x) => (deck === 'poop' && x === -19.9 ? -20.05 : x)), /* clear of the mast, which rakes */ ...(top ? MORE : []), ...(deck === 'orlop' ? [CUT] : []), ...(deck === 'qd' ? [EDGE] : [])].sort((p, q) => p - q);
  return [deck, xs.filter((x) => x > a && x < b && !open.some((h) => Math.abs(x - h.x) < h.w / 2 && MORE.includes(x))).map((x) => {
    const light = !LINE.includes(x) && x !== -20.05;
    if (deck === 'orlop' && HANGING.boxes.some((b) => x > b.x0 && x < b.edge)) return { x, z0: HANGING.z + HANGING.thick + 0.13, light }; // cut for a hanging magazine
    if (deck === 'orlop' && x === CUT) return { x, z0: hatchOf('orlop', 'main hatch').d / 2 + 0.18, light };
    if (deck === 'qd' && x > QD_FWD && x < FC_AFT) return { x, z0: halfBreadth(x, deckY('qd', x) + 0.4) - 0.32 - GANGWAY - 0.06, light }; // under the gangways
    if (deck === 'upper' && x === 26) return { x, z0: 0.75, light }; // the bowsprit comes up through here
    return { x, z0: 0, light };
  })];
}));
export const beamNear = (deck, x) => BEAMS_AT[deck].filter((q) => !q.light).reduce((p, q) => (Math.abs(q.x - x) < Math.abs(p.x - x) ? q : p)).x;
// The bays between beams next to one another that are fit to sling a hammock in, from beam to beam.
export const baysOf = (deck) => { const B = BEAMS_AT[deck].filter((q) => !q.light); return B.slice(1).map((q, i) => ({ x: (q.x + B[i].x) / 2, w: q.x - B[i].x })); };
// The hanging knee at each end of a beam stands on whichever face of it leaves the gunport below clear; where neither does, it is cast to
// one side, its foot beside the port. x: at the beam; foot: below. None over the door of a quarter gallery.
export const KNEE = { thick: 0.16, deep: { orlop: 0.5, lower: 0.78, middle: 0.78, upper: 0.78, qd: 0.5, poop: 0.5 } };
export const KNEES = Object.fromEntries(Object.entries(BEAMS_AT).map(([deck, list]) => {
  const below = { middle: 'lower', upper: 'middle', qd: 'upper', poop: 'qd' }[deck], gd = GALLERY.door;
  const ports = below ? portList().filter((p) => p.tier.deck === below) : [], doors = deck === 'upper' || deck === 'qd';
  const clear = (x) => !ports.some((p) => Math.abs(x - p.x) < p.tier.w / 2 + KNEE.thick / 2 + 0.06) && !(doors && Math.abs(x - gd.x) < gd.w / 2 + 0.12);
  const off = BEAM_SIDE[deck] / 2 + KNEE.thick / 2 - 0.04;
  return [deck, list.map(({ x, light }) => {
    if (light) return null; // (those between have none)
    for (const s of [1, -1]) if (clear(x + s * off)) return { x: x + s * off, foot: x + s * off };
    for (let d = 0.05; d < 0.75; d += 0.05) for (const s of [1, -1]) if (clear(x + s * (off + d))) return { x: x + s * off, foot: x + s * (off + d) };
    return null;
  })];
}));
// Pillars: one under every beam of the line, on the middle line, or a pair of them where a hatchway, a capstan or a partition is beside it.
// [x, z] on each deck, r: their half thickness. In the hold they stand on the keelson.
export const CAPSTANS = [['main', -12.0], ['jeer', 7.2]];
export const PILLAR_R = { hold: 0.13, orlop: 0.12, lower: 0.11, middle: 0.1, upper: 0.09, qd: 0.075 };
export const PILLARS = (() => {
  const out = {}, over = { hold: 'orlop', orlop: 'lower', lower: 'middle', middle: 'upper', upper: 'qd', qd: 'poop' }, PAIR = 1.47;
  const beside = (x) => HATCHES.some((h) => h.deck !== 'qd' && Math.abs(x - h.x) < h.w / 2 + 0.3) || CAPSTANS.some(([, c]) => Math.abs(x - c) < 1.2);
  // (in the wardroom and the cabins they stand in the partitions) [from, to, how far out the pair stands; 0: none at all, for want of room]
  const MOVED = {
    hold: [[-26, -24.5, 0], [15, 15.2, 0], [18.2, 18.4, 0], [24, 27, 0]],
    orlop: [[-26, -24.5, 0], [-20, -19.8, 1.3], [-18.1, -17.9, 0], [18.2, 18.4, 0.95], [19, 20, 1.05], [21.3, 22, 1.68]],
    lower: [[-28, -26, 1.75], [-26, -24.5, 2.1], [-24, -23, 2.95], [-22.5, -21.5, 0], [-21, -19, 1.5], [19, 20, 1.3], [21.3, 22, 0], [24, 27, 0]], // (right aft, outside the sweep of the tiller)
    middle: [[24, 27, 0], [-30, -26, 0], [-20, -19.8, 1.5], [-26, -15.7, 2.9], [18, 20, 1.45], [21, 22, 2.05]],
    upper: [[-30, -26, 0], [-26, -16, 1.75], [19, 20, 0.9], [21.3, 22, 1.2], [23, 24.5, 0.78]],
    qd: [[-30, -26, 0], [-26, -21.55, 1.3], [-21.6, -17, 1.75]],
  };
  for (const [lo, hi] of Object.entries(over)) {
    out[lo] = [];
    for (const { x, z0, light } of BEAMS_AT[hi]) {
      if (z0 || light || (lo !== 'hold' && !BEAMS_AT[lo].some((q) => q.x === x && !q.z0))) continue; // (nor where no whole beam lies below to stand on)
      const m = MOVED[lo].find(([a, b]) => x > a && x < b), z = m ? m[2] : lo !== 'hold' && beside(x) ? PAIR : 0;
      if (z) out[lo].push([x, z], [x, -z]); else if (!m) out[lo].push([x, 0]);
    }
  }
  for (const x of SKIDS) out.upper.push([x, PAIR], [x, -PAIR]); // under the skid beams, across the open waist
  return out;
})();
// The hold riders, great timbers across the keelson and up her sides inside, to just below the lower deck: each in the bay between two beams.
export const RIDERS = [-17.2, -15.6, -12.0, -10.45, -7.0, -5.2, 0.1, 5.4, 9.2, 10.95, 12.6, 15.9, 19.05];
export const TRIM = -0.0068; // drawing 0.38 m more aft than forward
