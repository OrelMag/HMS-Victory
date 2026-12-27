// Opening one room in the side of the whole ship. The room is a box, and whatever stands between
// the eye and that box is left out: decks above, the near side, the near bulkheads, even the sea.
// The cut runs along the lines of sight, so its own faces are never seen, and the rest stays whole.
import * as THREE from 'three';
import { BEAK, DECK, GALLERY, holdY, sheer, deckY, halfBreadth, xBow, xStern } from './config.js';
import { skin } from './walls.js';

const TOP = { hold: DECK.orlop, orlop: DECK.lower, lower: DECK.middle, middle: DECK.upper, upper: DECK.qd, qd: DECK.poop };
const INSET = 0.15; // the bulkheads themselves lie outside the box

// Room space: x and z as in the ship, y the height over the deck, which rises with the sheer.
export const reveal = {
  uRoomK: { value: 0 },                      // 0 shut .. 1 open
  uRoomLo: { value: new THREE.Vector3() }, uRoomHi: { value: new THREE.Vector3() },
  uRoomDeck: { value: new THREE.Vector2() }, // height of the deck at x = 0, and its slope
  uRoomSide: { value: new THREE.Vector2() }, // half-breadth inside the planking, the same way
  uRoomLit: { value: 0 },                    // how far it stands out: not at all on the open deck
  uSeaCut: { value: 1e5 },                   // the sea is taken away to starboard of this (the side section)
  uRoomDither: { value: 0 },                 // no multisampling: ghosts are drawn as a fine screen
};
export const roomEye = { value: new THREE.Vector4(0, 1, 0, 0) }; // the eye in room space (w 1), or the way to it (w 0)
export const roomSun = { value: new THREE.Vector4(0, 1, 0, 0) }; // for the shadows, the same toward the sun

export const REVEAL_GLSL = `
uniform float uRoomK, uRoomLit, uRoomDither, uSeaCut; uniform vec3 uRoomLo, uRoomHi; uniform vec2 uRoomDeck, uRoomSide; uniform vec4 uRoomEye;
vec3 roomSpace(vec3 p) { return vec3(p.x, p.y - uRoomDeck.x - uRoomDeck.y * p.x, p.z); }
// Does the line of sight, carried on past q, enter the room? A low sill of the near walls is left.
bool roomBehind(vec3 q, float grow) {
  vec3 lo = uRoomLo + vec3(0.0, 0.35, 0.0), mid = (lo + uRoomHi) * 0.5, h = (uRoomHi - lo) * 0.5 * uRoomK + grow;
  vec3 d = (uRoomEye.w > 0.5 ? q - uRoomEye.xyz : -uRoomEye.xyz) + 1e-5;
  vec3 a = (mid - h - q) / d, b = (mid + h - q) / d, n = min(a, b), f = max(a, b);
  return min(f.x, min(f.y, f.z)) > max(0.0, max(n.x, max(n.y, n.z)));
}
bool roomHolds(vec3 q, float head) {
  if (any(lessThan(q, uRoomLo)) || any(greaterThan(q, uRoomHi + vec3(0.0, head, 0.0)))) return false;
  float toEye = uRoomEye.w > 0.5 ? uRoomEye.z - q.z : uRoomEye.z;
  return !(q.z * toEye > 0.0 && abs(q.z) > uRoomSide.x + uRoomSide.y * q.x); // the ship's side curves into the box
}
// 0 leave it, 1 in the way, 2 the edge of the opening.
int roomCut(vec3 p, float head) {
  if (uRoomK < 0.01) return 0;
  vec3 q = roomSpace(p);
  if (roomHolds(q, head)) return 0;
  return roomBehind(q, 0.0) ? 1 : roomBehind(q, 0.07) ? 2 : 0;
}`;

// The same as roomCut() above, for the label mode, which looks along the same lines of sight.
export function roomCut(p, head = 0) {
  const R = reveal, K = R.uRoomK.value; if (K < 0.01) return 0;
  const q = [p.x, p.y - R.uRoomDeck.value.x - R.uRoomDeck.value.y * p.x, p.z], lo = R.uRoomLo.value.toArray(), hi = R.uRoomHi.value.toArray(), e = roomEye.value, E = [e.x, e.y, e.z], S = R.uRoomSide.value;
  if (q.every((v, i) => v >= lo[i] && v <= hi[i] + (i === 1 ? head : 0)) && !(q[2] * (e.w > 0.5 ? E[2] - q[2] : E[2]) > 0 && Math.abs(q[2]) > S.x + S.y * q[0])) return 0;
  lo[1] += 0.35;
  const behind = (grow) => {
    let into = 0, out = Infinity;
    for (let i = 0; i < 3; i++) { const mid = (lo[i] + hi[i]) / 2, h = (hi[i] - lo[i]) / 2 * K + grow, d = (e.w > 0.5 ? q[i] - E[i] : -E[i]) + 1e-5, a = (mid - h - q[i]) / d, b = (mid + h - q[i]) / d; into = Math.max(into, Math.min(a, b)); out = Math.min(out, Math.max(a, b)); }
    return out > into;
  };
  return behind(0) ? 1 : behind(0.07) ? 2 : 0;
}

const inner = (level, x) => {
  const y = level === 'hold' ? holdY(x) : deckY(level, x);
  const e = level === 'hold' ? 0.12 : 0.5; // (in the hold the bilge comes in fast)
  return Math.min(halfBreadth(x, y + e) - skin(x, y + e), halfBreadth(x, y + 1.7) - skin(x, y + 1.7));
};

// The box for part of a deck.
export function boxFor(level, x0, x1, z0, z1, deep = 0) { // (deep: how far its floor lies below the deck)
  const at = level === 'hold' ? holdY((x0 + x1) / 2) + 1 : deckY(level, 0) + 1;
  x0 = Math.max(x0, xStern(at) + 0.3) + INSET; x1 = Math.min(x1, level === 'upper' || level === 'qd' ? BEAK.x - 0.15 : xBow(at) - 0.5) - INSET;
  const xc = (x0 + x1) / 2, flat = level === 'hold';
  const slope = flat ? 0 : (sheer(x1) - sheer(x0)) / (x1 - x0), base = flat ? holdY(xc) : deckY(level, xc) - slope * xc;
  const b0 = inner(level, x0), b1 = inner(level, x1), bs = (b1 - b0) / (x1 - x0), wide = Math.max(b0, b1, inner(level, xc));
  const top = level === 'poop' ? 2.1 : TOP[level] - 0.52 + sheer(xc) - (base + slope * xc);
  return {
    level, lit: 1, deck: new THREE.Vector2(base, slope), side: new THREE.Vector2(b0 - bs * x0 - 0.05, bs),
    lo: new THREE.Vector3(x0, -0.02 - deep, Math.max(z0 + INSET, -wide)), hi: new THREE.Vector3(x1, top, Math.min(z1 - INSET, wide)),
  };
}

// About a man out on the ship's head, whose deck lies at y: only the sails and spars over him are in the way.
export function boxAtHead(x, y, z) {
  return { level: 'upper', lit: 0, deck: new THREE.Vector2(y, 0), side: new THREE.Vector2(99, 0), lo: new THREE.Vector3(Math.max(BEAK.x + 0.05, x - 2), 0, z - 2), hi: new THREE.Vector3(x + 2, 2, z + 2) };
}

// Rooms without bulkheads, and single things such as the capstan, are shown with some deck about them.
export function boxForRoom(r) {
  let { x0, x1, z0, z1 } = r;
  if (r.out) { // a quarter gallery: outside the ship's side, its own outer wall left out toward the eye
    const box = boxFor(r.deck, x0 - 0.6, x1 + 0.4, -9, 9), at = (x) => halfBreadth(x, deckY(r.deck, x) + 1), xc = (x0 + x1) / 2, slope = (at(x1) - at(x0)) / (x1 - x0), z = [at(x0 - 0.6) - 0.05, at(xc) + GALLERY.out + 0.1];
    box.lo.z = r.out > 0 ? z[0] : -z[1]; box.hi.z = r.out > 0 ? z[1] : -z[0]; box.side.set(at(xc) - slope * xc + GALLERY.out * 0.72, slope);
    return box;
  }
  if (!r.walls) {
    const xc = (x0 + x1) / 2, zc = (z0 + z1) / 2, hx = Math.max(3.5, (x1 - x0) / 2), hz = Math.max(3.5, (z1 - z0) / 2);
    x0 = xc - hx; x1 = xc + hx; z0 = zc - hz; z1 = zc + hz;
  }
  return boxFor(r.deck, x0, x1, z0, z1, r.deep);
}
