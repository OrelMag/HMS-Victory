// The layout engine: puts models about the ship, refuses anything that would stand in a gun, a
// bulkhead, a hatchway, the ship's side or something else, and draws them as instances per deck.
import * as THREE from 'three';
import { FORKS, holesIn, sunk, BEAK, DECK_THICK, PILLARS, baysOf, GANGWAY, BEAM_FOOT, KNEES, FC_AFT, POOP_FWD, QD_FWD, CLAMP, beamNear, deckY, halfBreadth, xBow, xStern, holdY } from './config.js';
import { model, copies, surface } from './models.js';
import { obstacles, overlap, LEVEL_ORDER } from './obstacles.js';
import { skin } from './walls.js';
import { rng } from './textures.js';
import { isPose, pose, poseOf, tall } from './pose.js';

const GUN_DECKS = new Set(['lower', 'middle', 'upper', 'qd']);
export const ABOVE = { hold: 'orlop', orlop: 'lower', lower: 'middle', middle: 'upper', upper: 'qd', qd: 'poop' };
const UP = new THREE.Vector3(0, 1, 0);

// Height of a deck at (x, z), with its camber; floor: what one stands on there, which in the hanging magazines lies lower.
export const floor = (deck, x, z) => (deck === 'hold' ? holdY(x) : planking(deck, x, z) - (deck === 'orlop' ? sunk(x, z) : 0));
export function planking(deck, x, z) {
  const y = deckY(deck, x), w = Math.max(0.5, halfBreadth(x, y + 0.25) - 0.1);
  return y + 0.1 * (1 - Math.min(1, (z / w) ** 2));
}
export const inside = (x, y) => halfBreadth(x, y) - skin(x, y); // inner face of the ship's side
// The under side of the beams over a deck (they are rounded up like the deck they carry).
export const beamUnder = (deck, x, z = 9) => planking(ABOVE[deck], x, z) - BEAM_FOOT[ABOVE[deck]] - 0.005;
// Is there a beam overhead within r of here, to hang things from or to knock a man's head on?
export function beamOver(deck, x, r = 0.3) {
  const up = ABOVE[deck]; if (!up || (up === 'poop' && x > POOP_FWD) || (up === 'qd' && x > QD_FWD && x < FC_AFT)) return false;
  return Math.abs(beamNear(up, x) - x) < r;
}
// From the deck to whatever is lowest overhead there: a beam, or the planks between two.
export function headroom(deck, x, z) {
  const up = ABOVE[deck], gangway = up === 'qd' && x > QD_FWD && x < FC_AFT && Math.abs(z) > halfBreadth(x, deckY('qd', x) + 0.5) - GANGWAY - 0.6;
  if (up === 'poop' && x > POOP_FWD - 0.8 && x < POOP_FWD + 0.95) return beamUnder(deck, POOP_FWD - 0.01, 9) - floor(deck, x, z) - 0.06; // (the edge of the poop)
  if (deck === 'lower' && x < -19.4) return 1.4; // (under the sweep of the tiller)
  if (deck === 'hold' || (!gangway && !beamOver(deck, x, 9))) return 9;
  if (gangway) return beamUnder(deck, x, z) - floor(deck, x, z);
  // (beside a hatchway overhead, and under the forked beams, it is the timber that counts)
  const by = holesIn(up).some((h) => Math.abs(x - h.x) < h.w / 2 + 0.2 && Math.abs(Math.abs(z) - h.d / 2 - 0.1) < 0.42) || (/lower|middle|upper/.test(up) && FORKS.some(([x0, z0, x1]) => { const q = (Math.abs(z) - z0) / (halfBreadth(x1, deckY(up, x1)) - z0); return q > -0.1 && Math.abs(x0 + (x1 - x0) * Math.min(1, Math.max(0, q / 0.62)) - x) < 0.6; }));
  if (by) return beamUnder(deck, x, z) - floor(deck, x, z) - 0.03;
  const planks = planking(ABOVE[deck], x, z) - DECK_THICK[ABOVE[deck]] - 0.13 - floor(deck, x, z); // (under the ledges)
   return beamOver(deck, x, 0.5) ? beamUnder(deck, x, Math.abs(z) > 4 ? 9 : z) - floor(deck, x, z) - 0.03 : planks;
}
// How a thing stands on a deck: square to it, for the deck slopes with the sheer and is cambered. (cx, cz) is the middle of
// what it stands on, if that is not its origin.
export function onDeck(deck, x, z, ry = 0, s = 1, lift = 0, cx = x, cz = z) {
  const e = 0.15, dx = (floor(deck, cx + e, cz) - floor(deck, cx - e, cz)) / (2 * e), dz = (floor(deck, cx, cz + e) - floor(deck, cx, cz - e)) / (2 * e);
  const up = new THREE.Vector3(-dx, 1, -dz).normalize(), a = new THREE.Vector3(Math.cos(ry), 0, -Math.sin(ry)); a.addScaledVector(up, -a.dot(up)).normalize();
  const y = floor(deck, cx, cz) + (x - cx) * dx + (z - cz) * dz + lift;
  return new THREE.Matrix4().makeBasis(a, up, new THREE.Vector3().crossVectors(a, up)).scale(new THREE.Vector3(s, s, s)).setPosition(x, y, z);
}

// When something is there: 'all' always, 'day' until the ship clears for action, 'battle' only then.
// Uncleared she keeps two watches: 'sun' by daylight only, 'dark' after hammocks are piped down.
// 'riding' and 'passage': with the cables bent to the anchors, or stowed below for an ocean passage.
// 'dying': in action, once Nelson has been carried down to the midshipmen's berth (battle.js says when).
// 'air': by day, in harbour and in dry weather, when windsails are rigged down the main hatch; 'shut': whenever they are not.
export function present(state, { cleared, night, riding, air, below }) {
  if (state === 'all') return true;
  if (state === 'wash') return false; // (a man at work before breakfast: crew.js knows when)
  if (state === 'riding') return riding;
  if (state === 'air') return !!air;
  if (state === 'shut') return !air;
  if (state === 'passage') return !riding;
  if (state === 'battle') return cleared;
  if (state === 'dying') return cleared && below === 'berth';
  return !cleared && (state === 'day' || (state === 'dark') === night);
}
const TIMES = [{ cleared: true }, { cleared: true, below: 'berth' }, { night: false, air: true }, { night: true }].map((c) => ({ riding: true, cleared: false, ...c }));
const together = (a, b) => { const q = (s) => (s === 'wash' ? 'sun' : s); return TIMES.some((c) => present(q(a), c) && present(q(b), c)); };
// After dark the hands below are in their hammocks, not at mess or at work.
const watchBelow = (name, level, state) => (state === 'day' && ['lower', 'middle', 'upper'].includes(level) && /^m_(?!hammock|patient|marine|officer|nelson|surgeon)/.test(name) ? 'sun' : state);

// People, and the hammocks they sleep in, are not drawn from here: each is a place for one of the crew (crew.js).
// Hung on a bulkhead, a thing stands off it by its own thickness (m).
const OFF = { coat_officer: 0.065, coat_marine: 0.065, coat_admiral: 0.065, coat_pegs: 0.065, hat_pegs: 0.06, painting_sea: 0.045, painting_lady: 0.045, barometer: 0.045 };
// The room a man takes up in his pose, as circles on the deck [x, z, r]: chest, seat, knees, feet, hands and what he holds.
const LONG = { m_ram: [[-0.5, 0.38], [0, 0.27], [0.5, 0.16], [1, 0.05], [1.5, -0.06]], m_spike: [[0.35, 0], [0.6, 0.1], [0.85, 0.2]], m_scrub: [[0.5, 0, 0.2], [0.25, 0, 0.27]], m_swab: [[0.4, -0.05], [0.62, -0.24, 0.29]] };
function room(name, x, z, ry) {
  if (!isPose(name)) return [[x, z, 0.2]];
  const P = pose(name), k = poseOf(name).s, c = Math.cos(ry), s = Math.sin(ry), at = (a, b, r) => [x + (a * c + b * s) * k, z + (-a * s + b * c) * k, r], out = [at(P[0] + 0.42 * Math.sin(P[3]), 0, 0.24), at(P[0], 0, 0.2)];
  for (const i of [0, 3]) out.push(at((P[0] + P[14 + i]) / 2 + 0.1, P[16 + i], 0.1), at(P[14 + i], P[16 + i], 0.1), at(P[8 + i], P[10 + i], 0.06)); for (const [a, b, r = 0.06] of LONG[name] ?? []) out.push(at(a, b, r)); return out;
}
const touch = (A, B) => A.some(([x, z, r]) => B.some(([u, v, q]) => Math.hypot(x - u, z - v) < r + q));
const BREAKS = [1.2, 3.05, 15.6]; // the ends of the waist: posts and sills across the upper deck
const CREW = /^(m_(?!below_)|hammock_(empty|low_empty)$)/;
const meta = (name) => { if (!isPose(name)) return model(name).meta; const h = tall(pose(name)) * poseOf(name).s; return { lo: [-0.25, 0, -0.27], sc: [0.5, h, 0.54], clear: true, solid: false }; };

export class Stage {
  constructor() {
    this.batches = new Map();
    this.hung = []; // what hangs about a man's head
    this.people = []; this.posts = []; this.seats = []; this.berths = [];
    this.solids = [];
    this.refused = [];
    this.crowded = [];
    this.lanterns = [];
    this.count = 0;
    this.r = rng(1805);
  }

  footprint(name, m, s) {
    const { lo, sc } = meta(name), e = m.elements;
    const cx = lo[0] + sc[0] / 2, cz = lo[2] + sc[2] / 2;
    return { cx: e[12] + e[0] * cx + e[8] * cz, cz: e[14] + e[2] * cx + e[10] * cz, hx: sc[0] / 2 * s, hz: sc[2] / 2 * s, c: e[0] / s, s: e[2] / s, y0: e[13] + lo[1] * s, y1: e[13] + (lo[1] + sc[1]) * s };
  }

  // What a footprint would run into on a level, or null.
  clash(level, f, state, slack = 0.03) {
    const O = obstacles()[level];
    const open = state === 'battle' && GUN_DECKS.has(level); // the bulkheads are down
    for (const b of O.fixed) if (overlap(f, b, slack)) return b.tag;
    for (const b of O.keep) if (!(open && b.wall) && overlap(f, b, slack)) return b.tag;
    if (!open) for (const b of O.walls) if (overlap(f, b, slack)) return b.tag;
    for (const b of this.solids) if (b.level === level && together(b.state, state) && overlap(f, b, slack)) return b.name;
    for (const sx of [1, -1]) for (const sz of [1, -1]) {
      const x = f.cx + f.c * f.hx * sx - f.s * f.hz * sz, z = f.cz + f.s * f.hx * sx + f.c * f.hz * sz;
      const y = level === 'hold' ? holdY(x) : deckY(level, x);
      if (x > (level === 'upper' || level === 'qd' ? BEAK.x - 0.2 : xBow(y + 0.5) - 0.6) || x < xStern(y + 0.5) + 0.5) return 'end of the ship';
      const w = Math.min(inside(x, y + 0.02) - 0.2, inside(x, y + 0.25) - 0.16, inside(x, y + Math.min(1.9, Math.max(0.3, f.y1 - f.y0))));
      if (Math.abs(z) > w + 0.05) return "ship's side";
    }
    return null;
  }

  // Keep a strip of deck from (x0, z0) to (x1, z1) free of things and of men who stand, though anybody may step over it.
  strip(level, x0, z0, x1, z1, w, state, name) {
    const L = Math.hypot(x1 - x0, z1 - z0), y = floor(level, (x0 + x1) / 2, (z0 + z1) / 2);
    this.solids.push({ cx: (x0 + x1) / 2, cz: (z0 + z1) / 2, hx: L / 2, hz: w, c: (x1 - x0) / L, s: (z1 - z0) / L, y0: y, y1: y + 0.15, level, state, name, low: true });
  }

  matrix(x, y, z, ry = 0, s = 1) {
    return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(UP, ry), new THREE.Vector3(s, s, s));
  }

  push(name, level, m, state, o = {}) {
    state = watchBelow(name, level, state);
    const key = `${name}|${level}|${state}|${o.minor ? 1 : 0}`;
    if (!this.batches.has(key)) this.batches.set(key, []);
    this.batches.get(key).push({ m, color: o.color });
    this.count++;
    if (/^m_(?!hammock|patient)/.test(name)) { const e = m.elements; this.people.push({ level, state, C: room(name, e[12], e[14], Math.atan2(-e[2], e[0])) }); }
    if (/^(dog|goat|sheep|hen|cat|cow|pig|grating_|chair|stool|windsor|armchair)/.test(name) || o.small) this.hung.push({ ...this.footprint(name, m, o.s ?? 1), level, state, name, room: 0.24 });
    if (CREW.test(name) || name.startsWith('cot')) {
      const e = m.elements, at = { name, level, state, m, x: e[12], y: e[13], z: e[14], ry: Math.atan2(-e[2], e[0]) };
      if (name.startsWith('cot')) this.berths.push({ ...at, cot: name === 'cot_nelson' ? 'admiral' : level === 'upper' && at.x > 20 ? 'sick' : 'cabin', lie: m.clone().multiply(this.matrix(0, name === 'cot_nelson' ? 0.14 : 0, 0)) });
      else if (/hammock/.test(name)) this.berths.push({ ...at, low: /low/.test(name) });
      else if (o.seat) this.seats.push({ ...at, ...o.seat });
      else this.posts.push({ ...at, sick: name === 'm_patient' });
    }
    if (name.startsWith('lantern') && name !== 'lantern_deck') this.lanterns.push({ p: new THREE.Vector3(0, 0, name === 'lantern_side' ? 0.3 : 0).applyMatrix4(m), state }); // that one hangs on a bracket
    return { name, level, m, state, x: m.elements[12], y: m.elements[13], z: m.elements[14] };
  }

  // Stand a model on a deck. If the exact spot is taken, the nearest free one within `nudge` is used.
  put(name, level, x, z, ry = 0, o = {}) {
    const M = meta(name), s = o.s ?? 1;
    const state = o.state ?? (M.clear && GUN_DECKS.has(level) ? 'day' : 'all');
    const c0 = M.lo[0] + M.sc[0] / 2, c2 = M.lo[2] + M.sc[2] / 2, person = name.startsWith('m_'); // men stand upright, things lie to the deck
    const at = (px, pz) => (person ? this.matrix(px, floor(level, px, pz) + (o.lift ?? 0), pz, ry, s) : onDeck(level, px, pz, ry, s, o.lift ?? 0, px + (c0 * Math.cos(ry) + c2 * Math.sin(ry)) * s, pz + (-c0 * Math.sin(ry) + c2 * Math.cos(ry)) * s));
    const solid = o.solid ?? M.solid;
    if (!solid && !o.check) {
      // The crew are no obstacle (the sailor can always squeeze by), but they do not stand in things:
      // a man whose place is taken steps to the nearest free one.
      if (o.body) {
        const high = M.lo[1] + M.sc[1] > 1.47, rail = (level === 'qd' || level === 'poop') && !/fire|rail/.test(name), taken = (px, pz) => {
          const C = room(name, px, pz, ry), [mx, mz] = C[0], y = deckY(level, mx); if (high && state !== 'battle' && beamOver(level, mx, 0.4)) return 'a beam'; // (at the guns they stoop)
          if (this.people.some((q) => q.level === level && together(q.state, state) && touch(C, q.C))) return 'another man';
          if (!/fire|rail/.test(name) && Math.abs(mz) > Math.min(inside(mx, y + 1), inside(mx, y + 1.5)) - (level === 'qd' && x < POOP_FWD ? 1.2 : rail ? 0.66 : 0.55)) return 'the side'; // (pin rails, or the knees of the beams) if (level === 'upper' && BREAKS.some((b) => C.some(([u, , r]) => Math.abs(u - b) < r + 0.06))) return 'the end of the waist';
          for (const [k, [u, v, r]] of C.entries()) {
            const f = { cx: u, cz: v, hx: r * 0.9, hz: r * 0.9, c: 1, s: 0, y0: 0, y1: 1.7 }; if (k > 7 && name === 'm_ram') break;
            let w = this.clash(level, f, state, 0); if (w === 'gun' && k > 7) w = null; w ??= ((k < 8 || /scrub|swab/.test(name)) && this.hung.find((b) => b.level === level && !b.soft && (b.y0 < y + 0.4 || (high && k === 0)) && together(b.state, state) && overlap(f, b, 0))?.name) || null; if (w) return w;
          }
          return null;
        };
        const why = taken(x, z);
        let free = null;
        for (let r = 0.1; why && !free && r <= Math.max(1.5, o.nudge ?? 0); r += 0.1) for (let a = 0; a < 12 && !free; a++) {
          const px = x + Math.cos(a * Math.PI / 6) * r, pz = z + Math.sin(a * Math.PI / 6) * r;
          if (!taken(px, pz)) free = [px, pz];
        }
        if (why && !free && o.spare) return null;
        if (free) [x, z] = free;
        else if (why) this.crowded.push(`${name} on ${level} (${state}) at ${x.toFixed(1)}, ${z.toFixed(1)}: in ${why}`);
      }
      return this.push(name, level, at(x, z), state, { minor: true, small: !person && M.lo[1] + M.sc[1] > 0.1, ...o });
    }
    let why = null;
    const spots = [[0, 0]];
    for (let r = 0.08; r <= (o.nudge ?? 0.4); r += 0.08) for (let a = 0; a < 8; a++) spots.push([Math.cos(a * Math.PI / 4) * r, Math.sin(a * Math.PI / 4) * r]);
    for (const [dx, dz] of spots) {
      const m = at(x + dx, z + dz), f = this.footprint(name, m, s);
      if (o.body) { f.hx = f.hz = o.body; f.cx = x + dx; f.cz = z + dz; f.c = 1; f.s = 0; }
      const w = this.clash(level, f, state) ?? (o.check && this.people.some((q) => q.level === level && together(q.state, state) && q.C.some(([cx, cz, r]) => overlap(f, { cx, cz, hx: r * 0.9, hz: r * 0.9, c: 1, s: 0 }))) ? 'a man' : null);
      why ??= w;
      if (w) continue;
      if (solid || o.body) this.solids.push({ ...f, level, state: watchBelow(name, level, state), name });
      return this.push(name, level, m, state, { small: !solid && !person && M.lo[1] + M.sc[1] > 0.1, ...o });
    }
    if (!o.quiet) this.refused.push(`${name} on ${level} at ${x.toFixed(1)}, ${z.toFixed(1)}: ${why}`);
    return null;
  }

  // Is one of these within (rx, rz) of a place?
  near(re, level, x, z, rx, rz) { for (const [k, l] of this.batches) { const [n, at] = k.split('|'); if (at === level && re.test(n) && l.some(({ m }) => Math.abs(m.elements[12] - x) < rx && Math.abs(m.elements[14] - z) < rz)) return true; } return false; }

  // Hang a model from the beams over a deck.
  hang(name, level, x, z, ry = 0, o = {}) {
    const state = o.state ?? (model(name).meta.clear && GUN_DECKS.has(level) ? 'day' : 'all');
    // From the nearest beam; a line is made fast to two of them.
    if (o.snap !== false) {
      const bay = (q) => baysOf(ABOVE[level]).filter((b) => b.w > 1.4).reduce((p, b) => (Math.abs(b.x - q) < Math.abs(p.x - q) ? b : p)).x;
      if (/^cot|^m_patient/.test(name) && !o.beam) { // a cot hangs from beam to beam; or, across the ship, from the ledge between two
        const across = Math.abs(Math.sin(ry)) > 0.7; x = bay(x); if (across) o = { ...o, drop: (o.drop ?? 0) - (BEAM_FOOT[ABOVE[level]] - DECK_THICK[ABOVE[level]] - 0.11) };
      } else x = beamNear(ABOVE[level], x);
      if (name === 'shirt_line') ry += Math.PI / 2; // along under its beam
      if (/^lantern/.test(name)) for (const [px, pz] of PILLARS[level] ?? []) if (Math.abs(px - x) < 0.4 && Math.abs(pz - z) < 0.42) z = pz + (z < pz ? -0.45 : 0.45);
    }
    const m = this.matrix(x, beamUnder(level, x, z) - (o.drop ?? 0), z, ry, o.s ?? 1);
    if (!/m_hammock|hammock_(low_)?empty/.test(name)) { const f = this.footprint(name, m, o.s ?? 1); if (f.y0 - floor(level, x, z) < 1.86) this.hung.push({ ...f, level, state, name, soft: /lantern/.test(name) }); }
    return this.push(name, level, m, state, o);
  }

  // Fix a model at height h: free-standing coordinates, or on the ship's side (its back to the planking).
  fix(name, level, x, z, h, ry = 0, o = {}) {
    const state = o.state ?? (model(name).meta.clear && GUN_DECKS.has(level) ? 'day' : 'all'), off = OFF[name] ?? 0;
    if (!o.side) { x += off * Math.sin(ry); z += off * Math.cos(ry); }
    return this.push(name, level, h < 0.05 && h >= 0 ? onDeck(level, x, z, ry, o.s ?? 1, h) : this.matrix(x, floor(level, x, z) + h, z, ry, o.s ?? 1), state, { minor: true, small: h < 0.05 && h >= 0 && meta(name).sc[1] > 0.08, ...o });
  }
  // On the ship's side: clear of the beams overhead, and standing off just as far as the curve of the side asks.
  side(name, level, x, s, h, out = 0.1, o = {}) {
    const { lo, sc } = model(name).meta; let k = o.s ?? 1; const base = (q) => (level === 'hold' ? holdY(q) : deckY(level, q)), up = ABOVE[level];
    if (up) {
      const over = beamUnder(level, x) - base(x), top = () => h + (lo[1] + sc[1]) * k;
      h = Math.min(h, over - 0.03 - (lo[1] + sc[1]) * k);
      if (top() > over - 0.8) { // beside the knees that hold the beams: it goes between two, if need be a little smaller
        const mid = (q) => (lo[0] + sc[0] / 2) * q * -s, c = x + mid(k), edge = KNEES[up].filter(Boolean).map((q) => [Math.min(q.x, q.foot) - 0.1, Math.max(q.x, q.foot) + 0.1]), gaps = edge.slice(1).map(([b], i) => [edge[i][1], b]);
        const [from, to] = gaps.reduce((p, q) => { const far = ([u, v]) => Math.max(u - c, c - v, 0) + (v - u < sc[0] * 0.5 ? 9 : 0); return far(q) < far(p) ? q : p; }); k = Math.min(k, Math.max(0.5, (to - from) / sc[0])); const w = sc[0] * k / 2;
        x = Math.min(to - w, Math.max(from + w, c)) - mid(k);
      }
    }
    const clamp = up ? beamUnder(level, x) - base(x) - CLAMP.deep - 0.02 : 99; // (above that the clamp under the beams stands out)
    const y = base(x), slope = Math.atan2(halfBreadth(x + 0.3, y + h) - halfBreadth(x - 0.3, y + h), 0.6), ry = s > 0 ? Math.PI + slope : -slope;
    let z = inside(x, y + h) - out;
    for (const a of [lo[0], lo[0] + sc[0] / 2, lo[0] + sc[0]]) for (const b of [lo[1], lo[1] + sc[1] / 2, lo[1] + sc[1]]) { // each corner of its back
      const px = x + (Math.cos(ry) * a + Math.sin(ry) * lo[2]) * k, dz = (-Math.sin(ry) * a + Math.cos(ry) * lo[2]) * k * s; z = Math.min(z, inside(px, y + h + b * k) - (h + b * k > clamp ? CLAMP.proud : 0) - 0.004 - dz);
    }
    return this.fix(name, level, x, s * z, h, ry, { ...o, s: k, side: true });
  }

  // Something on, or sitting at, another thing: position in that thing's own axes.
  on(base, name, x, y, z, ry = 0, o = {}) {
    if (!base) return null;
    const m = base.m.clone().multiply(this.matrix(x, y, z, ry, o.s ?? 1));
    return this.push(name, base.level, m, o.state ?? base.state, { minor: true, ...o });
  }

  // One instanced mesh per model, deck and state.
  build() {
    const group = new THREE.Group();
    group.name = 'furnishing';
    const levels = Object.fromEntries(LEVEL_ORDER.map((l) => { const g = new THREE.Group(); g.name = `stock-${l}`; group.add(g); return [l, g]; }));
    const timed = [], minor = [];
    const grey = new THREE.Color('#d8d2c4');
    for (const [key, list] of this.batches) {
      const [name, level, state, small] = key.split('|');
      if (CREW.test(name)) continue;
      const meta = model(name).meta, tiny = Math.max(...meta.sc) < 0.35;
      const mesh = copies(name, list.map((i) => i.m), {
        material: surface(meta.alive ? 'alive' : meta.hang ? 'hang' : 'still'),
        colors: list.some((i) => i.color) ? list.map((i) => i.color || grey) : null,
        shadow: !tiny && !name.startsWith('lantern') && name !== 'carpet' && name !== 'floorcloth',
      });
      if (name === 'curtains') mesh.userData.noAO = true; // thin cloth close to glass makes the shading crawl
      if (state !== 'all') timed.push([mesh, state]);
      if (small === '1') minor.push([mesh, level]);
      levels[level].add(mesh);
    }
    let when = { cleared: false, night: false, riding: true }, sparse = false, whole = null;
    const refresh = () => {
      for (const [m] of timed) m.visible = true;
      for (const [m, level] of minor) m.visible = !sparse || level === whole;
      for (const [m, st] of timed) if (!present(st, when)) m.visible = false;
    };
    Object.assign(group.userData, {
      levels, lanterns: this.lanterns, solids: this.solids.filter((b) => !b.low), refused: this.refused, crowded: this.crowded, count: this.count, hung: this.hung, posts: this.posts, seats: this.seats, berths: this.berths,
      setWhen: (w) => { group.userData.when = when = w; refresh(); },
      setSparse: (s) => { group.userData.sparse = sparse = s; refresh(); }, // small extras are left out on slow devices...
      setWhole: (level) => { if (level !== whole) { group.userData.whole = whole = level; refresh(); } }, // ...except on this deck
    });
    refresh();
    return group;
  }
}
