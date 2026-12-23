// The layout engine: puts models about the ship, refuses anything that would stand in a gun, a
// bulkhead, a hatchway, the ship's side or something else, and draws them as instances per deck.
import * as THREE from 'three';
import { BEAK, BEAM_FOOT, BEAM_STEP, FC_AFT, POOP_FWD, QD_FWD, beamNear, deckY, halfBreadth, xBow, xStern, HOLD_FLOOR } from './config.js';
import { model, copies, surface } from './models.js';
import { obstacles, overlap, LEVEL_ORDER } from './obstacles.js';
import { SKIN } from './walls.js';
import { rng } from './textures.js';

const GUN_DECKS = new Set(['lower', 'middle', 'upper', 'qd']);
export const ABOVE = { hold: 'orlop', orlop: 'lower', lower: 'middle', middle: 'upper', upper: 'qd', qd: 'poop' };
const UP = new THREE.Vector3(0, 1, 0);

// Height of a deck at (x, z), with its camber.
export function floor(deck, x, z) {
  if (deck === 'hold') return HOLD_FLOOR;
  const y = deckY(deck, x), w = Math.max(0.5, halfBreadth(x, y + 0.25) - 0.1);
  return y + 0.1 * (1 - Math.min(1, (z / w) ** 2));
}
export const inside = (x, y) => halfBreadth(x, y) - SKIN; // inner face of the ship's side
// The under side of the beams over a deck (they are rounded up like the deck they carry).
export const beamUnder = (deck, x, z = 9) => floor(ABOVE[deck], x, z) - BEAM_FOOT[ABOVE[deck]] - 0.005;
// Is there a beam overhead within r of here, to hang things from or to knock a man's head on?
export function beamOver(deck, x, r = 0.3) {
  const up = ABOVE[deck]; if (!up || (up === 'poop' && x > POOP_FWD) || (up === 'qd' && x > QD_FWD && x < FC_AFT)) return false;
  return Math.abs(beamNear(up, x) - x) < r;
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
export function present(state, { cleared, night, riding }) {
  if (state === 'all') return true;
  if (state === 'riding') return riding;
  if (state === 'passage') return !riding;
  if (state === 'battle') return cleared;
  return !cleared && (state === 'day' || (state === 'dark') === night);
}
const TIMES = [{ cleared: true }, { night: false }, { night: true }].map((c) => ({ riding: true, cleared: false, ...c }));
const together = (a, b) => TIMES.some((c) => present(a, c) && present(b, c));
// After dark the hands below are in their hammocks, not at mess or at work.
const watchBelow = (name, level, state) => (state === 'day' && ['lower', 'middle', 'upper'].includes(level) && /^m_(?!hammock|patient|marine|officer|nelson|surgeon)/.test(name) ? 'sun' : state);

export class Stage {
  constructor() {
    this.batches = new Map();
    this.solids = [];
    this.refused = [];
    this.crowded = [];
    this.lanterns = [];
    this.count = 0;
    this.r = rng(1805);
  }

  footprint(name, m, s) {
    const { lo, sc } = model(name).meta, e = m.elements;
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
      const y = level === 'hold' ? HOLD_FLOOR : deckY(level, x);
      if (x > (level === 'upper' || level === 'qd' ? BEAK.x - 0.2 : xBow(y + 0.5) - 0.6) || x < xStern(y + 0.5) + 0.5) return 'end of the ship';
      const w = Math.min(inside(x, y + 0.02) - 0.2, inside(x, y + 0.25) - 0.16, inside(x, y + Math.min(1.9, Math.max(0.3, f.y1 - f.y0))));
      if (Math.abs(z) > w + 0.05) return "ship's side";
    }
    return null;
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
    if (name.startsWith('lantern') && name !== 'lantern_deck') this.lanterns.push(new THREE.Vector3(0, 0, name === 'lantern_side' ? 0.3 : 0).applyMatrix4(m)); // that one hangs on a bracket
    return { name, level, m, state, x: m.elements[12], y: m.elements[13], z: m.elements[14] };
  }

  // Stand a model on a deck. If the exact spot is taken, the nearest free one within `nudge` is used.
  put(name, level, x, z, ry = 0, o = {}) {
    const meta = model(name).meta, s = o.s ?? 1;
    const state = o.state ?? (meta.clear && GUN_DECKS.has(level) ? 'day' : 'all');
    const c0 = meta.lo[0] + meta.sc[0] / 2, c2 = meta.lo[2] + meta.sc[2] / 2, person = name.startsWith('m_'); // men stand upright, things lie to the deck
    const at = (px, pz) => (person ? this.matrix(px, floor(level, px, pz) + (o.lift ?? 0), pz, ry, s) : onDeck(level, px, pz, ry, s, o.lift ?? 0, px + (c0 * Math.cos(ry) + c2 * Math.sin(ry)) * s, pz + (-c0 * Math.sin(ry) + c2 * Math.cos(ry)) * s));
    const solid = o.solid ?? meta.solid;
    if (!solid && !o.check) {
      // The crew are no obstacle (the sailor can always squeeze by), but they do not stand in things:
      // a man whose place is taken steps to the nearest free one.
      if (o.body) {
        const tall = meta.lo[1] + meta.sc[1] > 1.5, taken = (px, pz) => (tall && beamOver(level, px) ? 'a beam' : null) ?? this.clash(level, { cx: px, cz: pz, hx: 0.12, hz: 0.12, c: 1, s: 0, y0: 0, y1: 1.7 }, state, 0);
        const why = taken(x, z);
        let free = null;
        for (let r = 0.1; why && !free && r <= Math.max(0.7, o.nudge ?? 0); r += 0.1) for (let a = 0; a < 12 && !free; a++) {
          const px = x + Math.cos(a * Math.PI / 6) * r, pz = z + Math.sin(a * Math.PI / 6) * r;
          if (!taken(px, pz)) free = [px, pz];
        }
        if (free) [x, z] = free;
        else if (why) this.crowded.push(`${name} on ${level} (${state}) at ${x.toFixed(1)}, ${z.toFixed(1)}: in ${why}`);
      }
      return this.push(name, level, at(x, z), state, { minor: true, ...o });
    }
    let why = null;
    const spots = [[0, 0]];
    for (let r = 0.08; r <= (o.nudge ?? 0.4); r += 0.08) for (let a = 0; a < 8; a++) spots.push([Math.cos(a * Math.PI / 4) * r, Math.sin(a * Math.PI / 4) * r]);
    for (const [dx, dz] of spots) {
      const m = at(x + dx, z + dz), f = this.footprint(name, m, s);
      if (o.body) { f.hx = f.hz = o.body; f.cx = x + dx; f.cz = z + dz; f.c = 1; f.s = 0; }
      const w = this.clash(level, f, state);
      why ??= w;
      if (w) continue;
      if (solid || o.body) this.solids.push({ ...f, level, state: watchBelow(name, level, state), name });
      return this.push(name, level, m, state, o);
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
    if (o.snap !== false) { const b = beamNear(ABOVE[level], x); x = name === 'shirt_line' ? b + (x < b ? -1 : 1) * BEAM_STEP / 2 : b; }
    return this.push(name, level, this.matrix(x, beamUnder(level, x, z) - (o.drop ?? 0), z, ry, o.s ?? 1), state, o);
  }

  // Fix a model at height h: free-standing coordinates, or on the ship's side (its back to the planking).
  fix(name, level, x, z, h, ry = 0, o = {}) {
    const state = o.state ?? (model(name).meta.clear && GUN_DECKS.has(level) ? 'day' : 'all');
    return this.push(name, level, h < 0.05 && h >= 0 ? onDeck(level, x, z, ry, o.s ?? 1, h) : this.matrix(x, floor(level, x, z) + h, z, ry, o.s ?? 1), state, { minor: true, ...o });
  }
  side(name, level, x, s, h, out = 0.1, o = {}) {
    const y = level === 'hold' ? HOLD_FLOOR : deckY(level, x);
    const z = inside(x, y + h) - out;
    const slope = Math.atan2(halfBreadth(x + 0.3, y + h) - halfBreadth(x - 0.3, y + h), 0.6);
    return this.fix(name, level, x, s * z, h, s > 0 ? Math.PI + slope : -slope, o);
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
      levels, lanterns: this.lanterns, solids: this.solids, refused: this.refused, crowded: this.crowded, count: this.count,
      setWhen: (w) => { when = w; refresh(); },
      setSparse: (s) => { sparse = s; refresh(); }, // small extras are left out on slow devices...
      setWhole: (level) => { if (level !== whole) { whole = level; refresh(); } }, // ...except on this deck
    });
    refresh();
    return group;
  }
}
