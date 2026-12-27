// Everything fixed that stands on a deck, as flat shapes: used both by the layout (nothing may be
// put where something already stands) and by the sailor's walk map.
import {
  BEAK, HEAD_DOOR, ELM_PUMP, WHEEL_ROPES, holesIn, HANGING, POOP_LIGHT, CAPSTANS, GALLERY, holdY, MASTS, PILLARS, PILLAR_R, CHIMNEY, FLUE, QD_FWD, FC_AFT, POOP_FWD, portList, halfBreadth, deckY,
} from './config.js';
import { flights } from './climb.js';
import { mastSpec } from './rigspec.js';
import { roomWallSegments, skin, reachOf, DOOR } from './walls.js';

export const LEVEL_ORDER = ['hold', 'orlop', 'lower', 'middle', 'upper', 'qd', 'poop'];
export const SCREEN_X = POOP_FWD - 4.6; // the captain's screen under the poop
export const holesFor = holesIn;

const box = (cx, cz, hx, hz, rot = 0, tag = '') => ({ cx, cz, hx, hz, c: Math.cos(rot), s: Math.sin(rot), tag });

// Square-to-the-side direction at a port.
function outAt(x, y) {
  const e = 0.05, d = (halfBreadth(x + e, y) - halfBreadth(x - e, y)) / (2 * e), l = Math.hypot(d, 1);
  return { x: -d / l, z: 1 / l };
}
// A gun's footprint; run: 0 run in, 1 run out, null for the room it needs in both.
export function gunBox(p, side, run = null) {
  const t = p.tier, reach = reachOf(p), o = outAt(p.x, p.y), ox = o.x, oz = o.z * side;
  const lo = (run ?? 0) * reach - 0.9 - t.len - 0.42, hi = Math.min((run ?? 1) * reach - 0.9, 0);
  const mid = (lo + hi) / 2;
  return { ...box(p.x + ox * mid, side * halfBreadth(p.x, p.y) + oz * mid, (hi - lo) / 2, t.carronade ? 0.42 : Math.min(0.62, t.bore * 1.62 * 1.09 + t.bore * 1.75 + 0.02), Math.atan2(oz, ox), 'gun'), gun: true };
}

// { level: { fixed: [...], walls: [...], keep: [...] } }. walls come down when clearing for action
// (gun decks); keep: places to leave free (doorways, the ends of ladders), not obstacles themselves.
let memo = null;
export function obstacles() {
  if (memo) return memo;
  const out = Object.fromEntries(LEVEL_ORDER.map((l) => [l, { fixed: [], walls: [], keep: [] }]));
  const tierLevel = (t) => (t.deck === 'qd' ? 'qd' : t.deck);
  for (const l of LEVEL_ORDER) for (const h of holesFor(l)) out[l].fixed.push(box(h.x, 0, h.w / 2 + 0.2, h.d / 2 + 0.2, 0, h.name));
  for (const p of portList()) for (const s of [1, -1]) out[tierLevel(p.tier)].fixed.push(gunBox(p, s));
  for (const [n, m] of Object.entries(MASTS)) {
    const r = mastSpec(n).rl0 + 0.1; // with the partners about its foot
    for (const l of LEVEL_ORDER) if (!(l === 'poop' && m.x > POOP_FWD)) out[l].fixed.push(box(m.x - (l === 'hold' ? holdY(m.x) : deckY(l, m.x)) * Math.sin(m.rake), 0, l === 'hold' ? 0.76 : r, l === 'hold' ? 0.66 : r, 0, `${n} mast`));
  }
  for (const [l, xs] of Object.entries(PILLARS)) for (const [x, z] of xs) out[l].fixed.push(box(x, z, PILLAR_R[l] * 1.2, PILLAR_R[l] * 1.2, 0, 'pillar'));
  for (const { edge } of HANGING.boxes) for (const s of [1, -1]) { // the boarding along the landing of a hanging magazine, and the sides of its steps
    const { z, step, run } = HANGING; out.orlop.fixed.push(box(edge + 0.03, s * (z + step) / 2, 0.03, (z - step) / 2, 0, 'magazine landing'), box(edge - run / 2, s * (step + 0.03), run / 2, 0.03, 0, 'magazine steps'));
  }
  { // the flue from the galley crosses the upper deck
    const dx = CHIMNEY.x - FLUE.x, dz = CHIMNEY.z - FLUE.z;
    out.upper.fixed.push(box((CHIMNEY.x + FLUE.x) / 2, (CHIMNEY.z + FLUE.z) / 2, Math.hypot(dx, dz) / 2 + 0.2, 0.22, Math.atan2(dz, dx), 'flue'));
  }
  const cap = { middle: [0.92, 0.7], lower: [0.79, 0.61] };
  for (const [l, [a, b]] of Object.entries(cap)) CAPSTANS.forEach(([, x], i) => out[l].fixed.push(box(x, 0, [a, b][i] * 0.93, [a, b][i] * 0.93, 0, 'capstan')));
  out.middle.fixed.push(box(-28.1, 0, 0.55, 0.56, 0, "rudder's head"));
  // The tiller ropes, on their way down from the wheel, and the elm-tree pump with its pipe (blender/libs/gear.py).
  for (const l of ['upper', 'middle']) out[l].fixed.push(box(WHEEL_ROPES.x, 0, 0.08, WHEEL_ROPES.z + 0.06, 0, 'tiller ropes'));
  for (const [l, r] of [['lower', 0.25], ['orlop', 0.18], ['hold', 0.16]]) out[l].fixed.push(box(ELM_PUMP.x, ELM_PUMP.z, r, r, 0, 'elm-tree pump'));
  // Quarterdeck and forecastle fittings.
  const Q = out.qd.fixed;
  Q.push(box(POOP_FWD - 1, 0, 0.67, 0.82, 0, 'wheel'), box(POOP_FWD + 0.6, 0, 0.32, 0.68, 0, 'binnacle'),
    box(FC_AFT + 0.8, 0, 0.55, 0.55, 0, 'belfry'), box(CHIMNEY.x, CHIMNEY.z, 0.36, 0.36, 0, 'chimney'), box(MASTS.main.x, 0, 1.02, 1.12, 0, 'fife rail'), box(MASTS.fore.x, 0, 1.12, 1.12, 0, 'fife rail'));
  out.poop.fixed.push(box(POOP_LIGHT.x, 0, POOP_LIGHT.w / 2 + 0.25, POOP_LIGHT.d / 2 + 0.25, 0, 'poop skylight'));
  out.upper.fixed.push(box(26.3, 0, 0.75, 0.72, 0, 'bowsprit'));
  out.middle.fixed.push(box(25.7, 0, 1.65, 0.52, 0, 'bowsprit')); // (from its step up to where one can walk under it)
  for (const x of [QD_FWD + 0.02, FC_AFT - 0.02]) for (const z of [-2, 2]) out.upper.fixed.push(box(x, z, 0.1, 0.1, 0, 'post')); // the turned posts at either end of the waist (blender/libs/structure.py)
  // The doors of the quarter galleries: their two leaves stand open into the cabin.
  for (const l of GALLERY.decks) for (const s of [1, -1]) {
    const { x, w } = GALLERY.door, z = halfBreadth(x, deckY(l, x) + 0.9) - skin(x, deckY(l, x) + 0.9);
    out[l].keep.push(box(x, s * (z - 0.55), w / 2, 0.55, 0, 'gallery door'));
    for (const e of [1, -1]) out[l].fixed.push(box(x + e * (w / 2 + 0.02), s * (z - 0.2), 0.02, 0.2, 0, 'gallery door'));
  }
  // The doors to the head, through the beakhead bulkhead: room to come up to them.
  for (const s of [1, -1]) out.upper.keep.push(box(BEAK.x - 0.55, s * HEAD_DOOR.z, 0.4, HEAD_DOOR.w / 2, 0, 'door to the head'));
  // Ladders: their footprint is solid (in the ladderways the hatch is that already), both ends must stay clear.
  for (const { lo, hi, a, b, foot, top } of flights()) {
    const along = a.x === b.x;
    out[lo].fixed.push(box((a.x + b.x) / 2, (a.z + b.z) / 2, Math.abs(b.x - a.x) / 2 + (along ? 0.47 : 0.05), Math.abs(b.z - a.z) / 2 + (along ? 0.05 : 0.47), 0, 'ladder'));
    out[lo].keep.push(box(foot.x, foot.z, 0.5, 0.5, 0, 'ladder foot')); out[hi].keep.push(box(top.x, top.z, 0.5, 0.5, 0, 'ladder head'));
  }
  // Bulkheads, with the doorway open and room either side of it.
  const wall = (l, a, b, door) => {
    const L = Math.hypot(b.x - a.x, b.z - a.z);
    if (L < 0.05) return;
    const ux = (b.x - a.x) / L, uz = (b.z - a.z) / L, rot = Math.atan2(uz, ux);
    const seg = (d0, d1) => { if (d1 - d0 > 0.05) out[l].walls.push({ ...box(a.x + ux * (d0 + d1) / 2, a.z + uz * (d0 + d1) / 2, (d1 - d0) / 2, 0.06, rot, 'bulkhead'), wall: true }); };
    if (door == null) seg(0, L);
    else {
      seg(0, door - DOOR); seg(door + DOOR, L);
      out[l].keep.push({ ...box(a.x + ux * door, a.z + uz * door, DOOR, 0.75, rot, 'doorway'), wall: true });
    }
  };
  for (const w of roomWallSegments()) wall(w.deck, w.a, w.b, w.door);
  const hw = halfBreadth(SCREEN_X, deckY('qd', SCREEN_X) + 1) - skin(SCREEN_X, deckY('qd', SCREEN_X) + 1);
  wall('qd', { x: SCREEN_X, z: -hw }, { x: SCREEN_X, z: hw }, hw);
  { const W = out.qd.walls, mine = W.filter((b) => Math.abs(b.cx - SCREEN_X) < 0.05); out.qd.walls = W.filter((b) => !mine.includes(b)); out.qd.fixed.push(...mine.map((b) => ({ ...b, wall: false }))); } // (the screen stands in action too)
  return (memo = out);
}

// Do two flat boxes overlap by more than `slack`?
export function overlap(a, b, slack = 0) {
  const dx = b.cx - a.cx, dz = b.cz - a.cz;
  for (const q of [a, b]) for (const [x, z] of [[q.c, q.s], [-q.s, q.c]]) {
    const ra = a.hx * Math.abs(a.c * x + a.s * z) + a.hz * Math.abs(-a.s * x + a.c * z);
    const rb = b.hx * Math.abs(b.c * x + b.s * z) + b.hz * Math.abs(-b.s * x + b.c * z);
    if (Math.abs(dx * x + dz * z) > ra + rb - slack) return false;
  }
  return true;
}
