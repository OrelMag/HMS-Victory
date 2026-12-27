// Every bulkhead as a segment on its deck, with its doorway. Plain data: used by the sailor's walk
// map here and by the Blender script that models the bulkheads.
import { deckY, holdY, halfBreadth, sheer } from './config.js';
import { ROOMS } from './roomData.js';

export const SKIN = 0.36; // thickness of the ship's side from the upper deck up
// Lower down it is thicker: [height over the sheer, thickness]. With the wale outside it comes to nearly 60 cm at the water. The 60 cm
// is the figure commonly given for her; how it tapers is judged.
export const SKINS = [[0.9, 0.5], [1.9, 0.46], [3.9, 0.4], [5.2, SKIN]];
export function skin(x, y) {
  const h = y - sheer(x); let i = SKINS.findIndex(([q]) => h < q); if (i < 0) return SKIN; if (!i) return SKINS[0][1];
  const [a, u] = SKINS[i - 1], [b, v] = SKINS[i]; return u + (v - u) * (h - a) / (b - a);
}

// How far a gun can travel from housed to run out (m): its tier's reach, or less where its carriage first comes up against her side or the
// waterway. She narrows toward the stern, and most of all low down, so the aftermost guns of the lower deck stop soonest. The shapes are
// those of carriage() in blender/libs/guns.py and of the waterway in blender/libs/structure.py.
const CLEAR = 0.02, WATERWAY = [[0.07, 0.2], [0.2, 0.09]]; // [up to this height over the deck, how far it stands out from the side]
const reaches = new Map();
export function reachOf(p) {
  const t = p.tier, key = `${t.name}${p.x}`; if (t.carronade) return t.reach; // (its slide pivots on the sill)
  if (reaches.has(key)) return reaches.get(key);
  const e = 0.05, d = (halfBreadth(p.x + e, p.y) - halfBreadth(p.x - e, p.y)) / (2 * e), L = Math.hypot(d, 1), ox = -d / L, oz = 1 / L, base = halfBreadth(p.x, p.y);
  const R = t.bore * 1.62, w = R * 2.18, th = t.bore * 0.85, l = t.len * 0.5, rf = 0.22 * (0.7 + t.bore * 2), foot = rf * 0.75, step = t.cy - 0.02 - foot;
  const at = []; // [across, height, forward of the hind end]
  for (const s of [1, -1]) {
    for (const k of [0.045, 0.795]) for (const h of [0.03, 0.07, 0.12, 0.2, rf]) at.push([s * (w / 2 + th + t.bore * k), h, l - 0.16 + Math.sqrt(rf * rf - (rf - h) ** 2)]); // the fore trucks
    for (const k of [-0.042, 0.042]) at.push([s * ((w / 2 + th + 0.09) * 1.12 + k), foot + step * 0.5, l + 0.204]); // the blocks of the side tackles
    at.push([s * (w / 2 + th - 0.02), foot, l], [s * (w / 2 + th - 0.02), t.cy - 0.05, l]); // the cheeks
  }
  let reach = t.reach;
  for (let i = 0; i < 8; i++) {
    let over = 0;
    for (const [a, h, f] of at) {
      const out = reach - 0.9 - t.len * 0.88 + f, x = p.x + ox * out + oz * a, z = base + oz * out - ox * a, deck = deckY(t.deck, x), side = (up) => halfBreadth(x, deck + up) - skin(x, deck + up);
      over = Math.max(over, z - side(h + 0.01) + CLEAR);
      const face = WATERWAY.find(([up]) => h <= up); if (face) over = Math.max(over, z - Math.min(side(0.2) - face[1], side(face[0]) + 0.06 - face[1] / 2));
    }
    if (over < 0.001) break;
    reach -= over;
  }
  reaches.set(key, reach); return reach;
}
export const DOOR = 0.5;  // half-width of a doorway

// Clamp a z to the inside of the hull at x on a deck.
const inHull = (deck, x, z) => {
  const y = (deck === 'hold' ? holdY(x) : deckY(deck, x)) + 1.0, w = halfBreadth(x, y) - skin(x, y);
  return Math.max(-w, Math.min(w, z));
};

export function roomWallSegments() {
  const out = [];
  for (const r of ROOMS) {
    for (const w of r.walls || []) {
      const [side, door] = Array.isArray(w) ? w : [w, null];
      let a, b, shift = 0;
      if (side === 'fore' || side === 'aft') {
        const x = side === 'fore' ? r.x1 : r.x0;
        const [z0, z1] = r.wide?.[side] ?? [r.z0, r.z1]; // (wide: a bulkhead that runs on past the room)
        a = { x, z: inHull(r.deck, x, z0) };
        b = { x, z: inHull(r.deck, x, z1) };
        shift = a.z - z0; // doorway offsets are measured from the room's edge, not the trimmed wall end
      } else {
        // (taper: how far from the middle line the side walls stand at the after and the fore end, where they close in with the ship)
        const [za, zb] = r.taper ? r.taper.map((q) => (side === 'stbd' ? q : -q)) : side === 'stbd' ? [r.z1, r.z1] : [r.z0, r.z0];
        a = { x: r.x0, z: inHull(r.deck, r.x0, za) };
        b = { x: r.x1, z: inHull(r.deck, r.x1, zb) };
      }
      // copper: which faces are sheathed with it, inward ('in'), outward ('out') or both; as signs along the wall's normal (-uz, ux).
      const c = r.copper?.[side], inward = side === 'fore' || side === 'port' ? 1 : -1;
      out.push({ deck: r.deck, a, b, door: door == null ? null : door - shift, ...(r.slats ? { slats: 1 } : {}), ...(c ? { copper: c === 'both' ? [1, -1] : [c === 'in' ? inward : -inward] } : {}) });
    }
  }
  return out;
}
