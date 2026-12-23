// Every bulkhead as a segment on its deck, with its doorway. Plain data: used by the sailor's walk
// map here and by the Blender script that models the bulkheads.
import { deckY, halfBreadth } from './config.js';
import { ROOMS } from './roomData.js';

export const SKIN = 0.36; // thickness of the ship's side
export const DOOR = 0.5;  // half-width of a doorway

// Clamp a z to the inside of the hull at x on a deck.
const inHull = (deck, x, z) => {
  const w = halfBreadth(x, deckY(deck, x) + 1.0) - SKIN;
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
