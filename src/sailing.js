// How she sails: plain functions of the wind, with nothing drawn, so tools/sailing.mjs can check them.
// Angles are in radians from the bow unless named otherwise; speeds in metres per second.
//
// Sail carried follows Beaufort's own scale (what "a well-conditioned man-of-war" could just carry
// full and by): royals in a fresh breeze (5); single-reefed topsails and topgallants in a strong
// breeze (6); double reefs in a near gale (7); treble-reefed topsails and courses in a gale (8).

export const KNOT = 0.5144;
const rad = (d) => (d * Math.PI) / 180;
export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const wrapDeg = (a) => ((a + 540) % 360) - 180;
const lerpTable = (T, x) => {
  if (x <= T[0][0]) return T[0][1];
  for (let i = 1; i < T.length; i++) if (x <= T[i][0]) return T[i - 1][1] + (T[i][1] - T[i - 1][1]) * (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0]);
  return T[T.length - 1][1];
};

// The wind slider, 0..1, as a wind speed: light air to a gale.
export const windSpeed = (str) => 0.8 + 19 * Math.pow(clamp01(str), 1.6);
const LIMITS = [0.3, 1.6, 3.4, 5.5, 8.0, 10.8, 13.9, 17.2, 20.8];
export const beaufort = (U) => { let f = 0; while (f < LIMITS.length && U >= LIMITS[f]) f++; return f; };
export const FORCE_NAMES = ['Calm', 'Light air', 'Light breeze', 'Gentle breeze', 'Moderate breeze', 'Fresh breeze', 'Strong breeze', 'Near gale', 'Gale', 'Strong gale'];

// Six points: a square-rigged ship lies no closer to the wind than this.
export const CLOSE_HAULED = 67.5;

// Reef bands down a topsail, as fractions of its hoist: four on the fore and main, three on the mizzen.
export const REEFS = { fore: [0.11, 0.22, 0.33, 0.45], main: [0.11, 0.22, 0.33, 0.45], mizzen: [0.14, 0.27, 0.41] };
// Fraction of the topsail rolled up with `n` reefs in (n may be part way between two).
export function reefDepth(mast, n) {
  const B = REEFS[mast] || REEFS.main, m = Math.min(n, B.length), i = Math.floor(m);
  const at = (k) => (k <= 0 ? 0 : B[Math.min(k, B.length) - 1]);
  return at(i) + (at(i + 1) - at(i)) * (m - i);
}

// Share of the total driving canvas each sail contributes.
const AREA = {
  course: 0.3, topsail: 0.32, topgallant: 0.13, royal: 0.05, sprit: 0,
  foreTopmastStaysail: 0.04, jib: 0.04, flyingJib: 0.03, mainTopmastStaysail: 0.02, mizzenStaysail: 0.02, spanker: 0.05,
  stunTop: 0.06, stunTg: 0.03, stunLower: 0.05,
};
export const SAIL_KEYS = Object.keys(AREA);

// What the wind lets her carry: 1 or 0 for each sail, and the number of reefs in the topsails.
export function sailPlan(dir, str) {
  const abs = Math.abs(wrapDeg(dir)), U = windSpeed(str);
  const felt = U * (1 - 0.2 * Math.max(0, -Math.cos(rad(abs)))); // running, she feels less of it
  const upTo = (f) => (felt < LIMITS[f] ? 1 : 0); // carried up to and including force f
  const fair = abs >= 100 ? 1 : 0; // studding sails want the wind abaft the beam
  const reach = abs <= 150 ? 1 : 0; // staysails between the masts are blanketed with the wind aft
  return {
    course: 1, topsail: 1, topgallant: upTo(6), royal: upTo(5), sprit: 1,
    foreTopmastStaysail: 1, jib: upTo(7), flyingJib: upTo(5), mainTopmastStaysail: upTo(6) * reach, mizzenStaysail: upTo(6) * reach, spanker: upTo(7),
    stunTop: fair * upTo(4), stunTg: fair * upTo(3), stunLower: (abs >= 125 ? 1 : 0) * upTo(3),
    reefs: 3 - upTo(5) - upTo(6) - upTo(7),
    lowerPorts: upTo(5), // the lower-deck ports are barely 1.4 m above the water
  };
}

// Bracing. The yards are measured from square across the ship: the lower yard goes round until it
// brings up on the lee shrouds. With reefs in, the topsail yard hangs lower, where the topmast
// shrouds are wider, and will not go round so far (nor the yards above it); she then lies less close.
const LIMIT = { course: 50, topsail: 50, topgallant: 49, royal: 48 };
const FAN = { course: 1, topsail: 0.99, topgallant: 0.98, royal: 0.97 };
export const braceLimit = (yard, reefs) => rad(LIMIT[yard] - (yard === 'course' ? 0 : (yard === 'topsail' ? 5 : 8) * Math.max(0, (reefs || 0) - 1)));

// Speed against the angle of the true wind, best = 1.
const POLAR = [[58, 0], [63, 0.3], [CLOSE_HAULED, 0.55], [80, 0.8], [100, 0.94], [130, 1], [155, 0.95], [180, 0.84]];

// Everything the wind drives. S: the state (which sails are set, reefs, anchor). dir: degrees the
// true wind comes FROM relative to the bow (+90 starboard beam, 180 astern).
export function sail(S, dir, str) {
  const rel = rad(wrapDeg(dir * (1 - S.anchor))); // at anchor she swings head to wind
  const abs = Math.abs(rel), deg = abs * 180 / Math.PI, sign = rel < 0 ? -1 : 1, free = 1 - S.anchor;
  const U = windSpeed(str);
  const reef = reefDepth('main', S.reefs || 0);
  let area = 0;
  for (const k of SAIL_KEYS) area += AREA[k] * (S[`set.${k}`] ?? 0) * (k === 'topsail' ? 1 - reef : 1);
  const drive = clamp01((deg - 55) / 11);
  const push = 0.6 * U * Math.sqrt(area) * lerpTable(POLAR, deg);
  const speed = 5 * Math.tanh(push / 5) * free;
  // True and apparent wind, as the way the air moves in the ship's frame (x forward, z starboard).
  const toward = [-Math.cos(rel) * U, -Math.sin(rel) * U];
  const apparent = [toward[0] - speed, toward[1]];
  const Ua = Math.hypot(...apparent), aw = Math.abs(Math.atan2(-apparent[1], -apparent[0])); // where it seems to come from
  // The yard splits the angle between the wind and the keel, as far as the rigging lets it.
  const want = (Math.PI - aw) / 2 * free;
  const brace = {};
  for (const k of Object.keys(FAN)) brace[k] = sign * Math.min(braceLimit(k, S.reefs), want * FAN[k]);
  // Heel: pressure of the apparent wind on what is set, stiffening as she goes over.
  const press = 0.0013 * Ua * Ua * area * Math.sin(aw) * Math.min(1, Math.abs(brace.topsail) / rad(LIMIT.topsail)) * drive;
  return {
    rel, U, force: beaufort(U), lee: rel < 0 ? 1 : -1, area, drive, speed, toward, apparent, apparentSpeed: Ua, apparentAngle: aw,
    brace, heel: -sign * 0.17 * Math.tanh(press / 0.17),
    boomSwing: -sign * (0.06 + 0.3 * clamp01((aw - 0.6) / 2.3)) * free,
    belly: (0.3 + 0.7 * Math.min(1, str)) * Math.max(drive, 0.06) * (1 - 0.35 * reef),
    luff: (1 - drive) * (0.2 + str),
    // Significant wave height for the wind (m), and what the drawn wind sea must be scaled by to give it.
    waveScale: (0.15 + 0.215 * U) / 1.86 * (1 - 0.5 * S.anchor),
  };
}

export const knots = (v) => v / KNOT;
