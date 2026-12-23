// Every bulkhead as a segment on its deck, with its doorway. Plain data: used by the sailor's walk
// map here and by the Blender script that models the bulkheads.
import { deckY, halfBreadth, sheer } from './config.js';
import { ROOMS } from './roomData.js';

export const SKIN = 0.36; // thickness of the ship's side from the upper deck up
// Lower down it is thicker: [height over the sheer, thickness]. With the wale outside it comes to nearly 60 cm at the water. The 60 cm
// is the figure commonly given for her; how it tapers is judged.
export const SKINS = [[0.9, 0.5], [1.9, 0.46], [3.9, 0.4], [5.2, SKIN]];
export function skin(x, y) {
  const h = y - sheer(x); let i = SKINS.findIndex(([q]) => h < q); if (i < 0) return SKIN; if (!i) return SKINS[0][1];
  const [a, u] = SKINS[i - 1], [b, v] = SKINS[i]; return u + (v - u) * (h - a) / (b - a);
}
export const DOOR = 0.5;  // half-width of a doorway

// Clamp a z to the inside of the hull at x on a deck.
const inHull = (deck, x, z) => {
  const y = deckY(deck, x) + 1.0, w = halfBreadth(x, y) - skin(x, y);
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
        a = { x, z: inHull(r.deck, x, r.z0) };
        b = { x, z: inHull(r.deck, x, r.z1) };
        shift = a.z - r.z0; // doorway offsets are measured from the room's edge, not the trimmed wall end
      } else {
        const z = side === 'stbd' ? r.z1 : r.z0;
        a = { x: r.x0, z: inHull(r.deck, r.x0, z) };
        b = { x: r.x1, z: inHull(r.deck, r.x1, z) };
      }
      out.push({ deck: r.deck, a, b, door: door == null ? null : door - shift });
    }
  }
  return out;
}
