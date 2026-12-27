// What the player's feet and head meet, for real heights: the decks and the ship's head to stand on, low things to step or
// climb onto, what hangs low to stoop under. (The crew keep to the flat walk map: sailor.js, paths.js.)
import { BEAK, HEAD_DOOR, deckY, halfBreadthRaw, sheer, xBow, holdY } from './config.js';
import { BOWSPRIT } from './rigspec.js';
import { floor, headroom } from './stage.js';

export const STEP = 0.3;    // what he walks up without a thought
export const GRAB = 1.17;   // the highest ledge he gets onto with a jump and his hands
export const TALL = 1.7, LOW = 1.08; // the room he needs, upright and crouching
export const GIRTH = 0.16;  // half the gap he can get through, sideways if he must

// ---------- The head: her deck before the beakhead bulkhead, and the gratings beyond it (blender/libs/hull.py) ----------
const clamp01 = (v) => Math.min(1, Math.max(0, v)), LOW_RAIL = [[27.15, 3.95], [27.9, 3.4], [29.2, 2.45], [30.6, 1.5], [31.7, 0.78]];
const beakY = (x) => BEAK.y + sheer(x), GRATE = 29.25, TIP = 31.55, IN = BEAK.x - 0.4; // (IN: where the walk map of the upper deck ends)
const railZ = (x) => { for (let i = 1; i < LOW_RAIL.length; i++) if (x <= LOW_RAIL[i][0]) { const [a, p] = LOW_RAIL[i - 1], [b, q] = LOW_RAIL[i]; return p + (q - p) * (x - a) / (b - a); } return 0.7; };
export const atHead = (level, x) => level === 'upper' && x > BEAK.x - 0.12;
export function openHead(x, z) {
  z = Math.abs(z); if (x < IN || x > TIP) return false;
  if (x < BEAK.x + GIRTH + 0.02) return Math.abs(z - HEAD_DOOR.z) < HEAD_DOOR.w / 2 - GIRTH; // in a doorway
  if (z > railZ(x) - GIRTH - 0.1) return false;
  return x > GRATE || z < halfBreadthRaw(Math.min(x, xBow(beakY(x)) - 1e-3), beakY(x)) - 0.12;
}
const headFloor = (x) => (x < GRATE ? beakY(x) : beakY(29) + 0.075 + 0.55 * clamp01((x - 29.2) / 3));
// What stands there: the seats, the knee rising to the figure, the lashings of the bowsprit, the knightheads and roundhouses.
export function headThings() {
  const box = (cx, cz, hx, hz, y1, tag, rot = 0) => ({ cx, cz, hx, hz, c: Math.cos(rot), s: Math.sin(rot), y0: 0, y1, tag }), out = [], fy = deckY('upper', 30) + 2.36, kneeY = beakY(29) + 0.02;
  for (let x = 29.35; x < 32.6; x += 0.25) out.push(box(x, 0, 0.13, 0.25, kneeY + (fy - kneeY) * clamp01((x + 0.12 - 29.2) / 3.55), 'knee of the head'));
  for (let x = BEAK.x + 0.15; x < 31.6; x += 0.3) { const y = BOWSPRIT.y + (x - BOWSPRIT.x) * Math.tan(BOWSPRIT.steeve * Math.PI / 180); out.push(box(x, 0, 0.16, 0.47, y + 0.55, 'bowsprit')); }
  for (const [x, l] of [[29.95, 0.3], [31.08, 0.28]]) out.push(box(x, 0, l, 0.34, 99, 'gammoning'));
  for (const s of [1, -1]) {
    for (const x of [29.28, 30.05, 31.12]) { const m = (railZ(x + 0.15) - railZ(x - 0.15)) / 0.3, l = Math.hypot(1, m), q = x + m / l * 0.37; out.push(box(q, s * (railZ(x) - 0.37 / l), 0.27, 0.27, headFloor(q) + 0.44, 'seat of ease', Math.atan(m) * s)); }
    out.push(box(BEAK.x + 0.19, s * 0.66, 0.2, 0.15, 99, 'knighthead'), box(BEAK.x + 0.2, s * (halfBreadthRaw(BEAK.x, 8.8) - 0.98), 0.38, 0.6, 99, 'roundhouse'));
  }
  return out;
}
const bowsprit = (x, z) => (x > BEAK.x && Math.abs(z) < 0.6 ? BOWSPRIT.y + (x - BOWSPRIT.x) * Math.tan(BOWSPRIT.steeve * Math.PI / 180) - 0.58 : Infinity);

// ---------- Anywhere ----------
export const deckAt = (level, x, z) => (atHead(level, x) ? headFloor(x) : floor(level, x, z));
// The height of what is over his head there.
export function overhead(level, x, z) {
  if (level === 'upper' && x > IN) return x < BEAK.x + 0.12 && x > BEAK.x - 0.3 ? beakY(BEAK.x) + HEAD_DOOR.h : x > BEAK.x ? bowsprit(x, z) : floor(level, x, z) + headroom(level, IN, z);
  return (level === 'hold' ? holdY(x) : floor(level, x, z)) + headroom(level, x, z);
}

// Some things are not the box that holds them. In their own axes: [x, z, half x, half z, from, to] over their foot, for him to pass between.
const PARTS = {
  // the crank of the chain pumps, on three posts: he ducks under its axle
  pump_winch: [...[-2.2, 0, 2.2].map((z) => [0, z, 0.15, 0.15, 0, 1.3]), [0, 0, 0.05, 2.3, 1.1, 1.2], [0, 1.1, 0.05, 0.62, 0.79, 1.2], [0, -1.1, 0.05, 0.62, 1.1, 1.5]],
};

// (behind a gun there is a hand's breadth to spare, which the layout keeps free but a man need not)
const slim = (b) => (b.gun ? { ...b, hx: b.hx - 0.06, cx: b.cx + b.c * 0.06, cz: b.cz + b.s * 0.06 } : b);
// The things on one deck, sorted into strips a metre long so that few need be looked at.
export class Things {
  constructor(shapes) {
    this.strips = new Map();
    for (const b of shapes) for (const p of PARTS[b.name] ? PARTS[b.name].map(([x, z, hx, hz, lo, hi]) => ({ ...b, cx: b.cx + x * b.c - z * b.s, cz: b.cz + x * b.s + z * b.c, hx, hz, y0: b.y0 + lo, y1: b.y0 + hi })) : [slim(b)]) {
      const r = Math.abs(p.c) * p.hx + Math.abs(p.s) * p.hz + GIRTH + 0.05;
      for (let i = Math.floor(p.cx - r); i <= Math.floor(p.cx + r); i++) { if (!this.strips.has(i)) this.strips.set(i, []); this.strips.get(i).push(p); }
    }
  }
  over(x, z) {
    return (this.strips.get(Math.floor(x)) ?? []).filter((b) => { const dx = x - b.cx, dz = z - b.cz; return Math.abs(dx * b.c + dz * b.s) < b.hx + GIRTH && Math.abs(-dx * b.s + dz * b.c) < b.hz + GIRTH; });
  }
}

// The height his feet come to at a spot, if he may be there: up to `reach` he gets onto a thing, higher it is in his way, unless it
// hangs clear of the room he takes up (tall). Null where he cannot be.
export function stand(map, level, x, z, reach, tall) {
  const c = map.cell(x, z); if (c < 0 || !map.open[level][c]) return null;
  const deck = deckAt(level, x, z), here = map.things[level].over(x, z); let y = deck;
  for (const b of here) if ((b.y1 ?? Infinity) <= Math.max(reach, deck + STEP)) y = Math.max(y, b.y1);
  if (here.some((b) => (b.y1 ?? Infinity) > y + 1e-3 && (b.y0 ?? -Infinity) < y + tall)) return null;
  return y > deck + 1e-3 && overhead(level, x, z) - y < LOW ? null : y;
}
