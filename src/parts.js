// What a part of the ship is. Many models are one mesh for a hundred timbers (all the framing of a deck, a mast with its top), so the mesh is
// taken apart here into its separate bodies, and each is told by its shape and place, which come from config.js as the models themselves do.
// Gives an id, whose words are in labelData.js. Used by the label mode (labels.js) only.
import * as THREE from 'three';
import { DECK, KEEL, HATCHES, MASTS, SKIDS, COPPER_TOP, STERN_WINDOWS, FLIGHTS, COMPANIONS, BANDS, deckY, sheer, halfBreadth, portList } from './config.js';
import { mastSpec } from './rigspec.js';
import { roomWallSegments } from './walls.js';

// ---------- The bodies of a mesh ----------
const known = new WeakMap();
// Corners that lie on one another are one corner; triangles that share a corner are one body. of: the body of each triangle; list: their boxes.
export function bodies(g) {
  if (known.has(g)) return known.get(g);
  const P = g.attributes.position, I = g.index?.array, n = I ? I.length : P.count, at = new Map(), w = new Int32Array(P.count).fill(-1), up = new Int32Array(P.count).map((_, i) => i);
  const root = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, corner = (t) => (I ? I[t] : t);
  for (let t = 0; t < n; t++) {
    const i = corner(t); if (w[i] >= 0) continue;
    const k = `${Math.round(P.getX(i) * 5000)},${Math.round(P.getY(i) * 5000)},${Math.round(P.getZ(i) * 5000)}`; if (!at.has(k)) at.set(k, i); w[i] = at.get(k);
  }
  for (let t = 0; t < n; t += 3) { const a = root(w[corner(t)]); up[root(w[corner(t + 1)])] = a; up[root(w[corner(t + 2)])] = root(a); }
  const of = new Int32Array(n / 3), list = [], name = new Map(), v = new THREE.Vector3();
  for (let t = 0; t < n; t += 3) {
    const r = root(w[corner(t)]); if (!name.has(r)) { name.set(r, list.length); list.push(new THREE.Box3()); }
    of[t / 3] = name.get(r); for (let k = 0; k < 3; k++) list[of[t / 3]].expandByPoint(v.fromBufferAttribute(P, corner(t + k)));
  }
  const out = { of, list }; known.set(g, out); return out;
}

// ---------- Telling them apart ----------
// Each takes b = { c: middle, s: size, lo, hi, side: 1 starboard, -1 larboard, across: it crosses the middle line } and gives [id, group, name]:
// bodies of the same id and group belong together (the parts of one pillar); without a group each stands by itself.
const near = (list, x, get = (q) => q.x) => list.reduce((p, q) => (Math.abs(get(q) - x) < Math.abs(get(p) - x) ? q : p));
const masts = Object.entries(MASTS).map(([name, m]) => ({ name, ...m })), mastAt = (deck, x) => near(masts, x, (m) => m.x - deckY(deck, m.x) * Math.sin(m.rake));

function framing(deck) {
  const holes = HATCHES.filter((h) => h.deck === deck);
  return ({ c, s, lo, hi, across }) => {
    const over = c.y - deckY(deck, c.x), m = mastAt(deck, c.x), mx = m.x - deckY(deck, m.x) * Math.sin(m.rake), out = Math.max(Math.abs(lo.z), Math.abs(hi.z));
    if (s.x > 1.4 && c.x > 24 && across && s.z > 1.5 && s.y > 0.25) return ['breastHook'];
    if (s.x > 5 && out > 5) return [lo.y - deckY(deck, Math.min(hi.x, Math.max(lo.x, 2))) > -0.12 ? 'waterway' : 'clamp'];
    if ((deck === 'upper' || deck === 'middle') && c.x > 23.5 && c.x < 26.4 && out < 0.75 && over > 0.05) return deck === 'upper' ? ['bowspritPartners', 'b'] : ['bowspritStep', 'b'];
    if (over > 0.05 && s.y < 0.4 && s.x < 6 && s.z < 6) {
      const h = holes.length && near(holes, c.x);
      if (h && Math.abs(c.x - h.x) < h.w / 2 + 0.25 && Math.abs(c.z) < h.d / 2 + 0.25 && (s.y > 0.25 || s.y < 0.03)) return ['coaming', h.name, h.name];
      if (Math.abs(c.x - mx) < 1.1 && out < 1.2) return ['partners', m.name, m.name];
    }
    if (s.x > 1.2 && s.z > 2.5 && !across) return ['forkBeam'];
    if (across) return s.z > 1.35 ? ['beam'] : ['mastChock', m.name, m.name];
    if (s.x < 0.2 && s.y > 0.42) return ['hangingKnee']; // (right aft the side slopes, and the knee with it)
    if (s.x < 0.6 && s.z > 1.2) return [s.x < 0.16 ? 'ledge' : 'halfBeam'];
    if (s.y > 0.42 && s.x < 1.4 && s.z < 1.4) return ['hangingKnee'];
    if (s.x > 0.55 && s.z > 0.5 && s.z < 2) return ['lodgingKnee'];
    if (s.x > 0.6 && s.z < 0.4) return Math.abs(c.x - mx) < 1.6 && out < 1.1 ? ['mastCarling', m.name, m.name] : ['carling'];
    if (s.x > 0.9 && out > 3) return ['clamp'];
    if (s.x < 0.6) return ['ledge'];
  };
}

function mast(name) {
  const S = mastSpec(name), h = S.h, k = S.scale;
  return ({ c, s }) => {
    if (s.y > 15 && c.y < h.topY) return ['lowerMast'];
    const ring = Math.abs(s.x - s.z) < 0.05 && s.y < 0.13 && Math.abs(c.x) < 0.1;
    if (c.y < h.topY - 2.3 * k || (ring && c.y < h.topY - 0.3)) return s.y > 0.12 && s.y < 0.3 ? ['mastCoat'] : ['woolding'];
    if (c.y < h.topY - 0.3 && s.y > 1) return ['hounds'];
    if (s.y > 3) return [Math.abs(c.x) < 0.1 && c.y < h.lowerHead ? 'masthead' : c.y < h.crossY + 1 ? 'topmast' : 'topgallantMast'];
    if (s.y > 1.5 && Math.abs(c.x) < 0.2 && Math.abs(c.y - (h.topY + h.lowerHead) / 2) < 0.6) return ['masthead'];
    if (c.y < h.topY + 0.3 && c.x > 0.3 && s.x < 1 && s.z < 1.2 && Math.abs(c.z) < 0.1) return ['topmastHeel', 'h'];
    if (c.y < h.topY + 0.23) return ['trestletrees', 't'];
    if (c.y < h.topY + 1.35) return s.x > 0.7 && s.x < 1.6 && Math.abs(s.x - s.z) < 0.1 && Math.abs(c.x) < 0.1 ? ['rigEyes', 'l'] : ['top', 't'];
    if (Math.abs(c.y - h.lowerHead) < 0.9 * k) return ['mastCap'];
    if (Math.abs(c.y - h.topmastHead) < 0.5 * k) return ['mastCap'];
    if (Math.abs(c.y - h.crossY) < 0.6 * k) return Math.abs(s.x - s.z) < 0.05 && s.y < 0.12 ? ['rigEyes', 'u'] : ['crosstrees', 't'];
    if (c.y > h.poleHead - 0.5) return ['truck'];
    if (c.y < h.crossY) return ['mastHoop'];
    return ['fid'];
  };
}

function yard({ c, s }) {
  if (s.x < 0.1 && s.y > 0.15) return ['footrope', 'f'];
  if (s.z > 2 && Math.abs(c.z) > 1.5) return ['stunBoom'];
  return ['yard', 'y'];
}

function bowsprit({ c, s, across }) {
  if (!across) return ['horses', 'h'];
  if (s.x > 14) return ['bowsprit'];
  if (s.x > 10) return ['jibboom'];
  if (s.x > 5) return ['flyingJibboom'];
  if (s.y > 1.8) return ['dolphinStriker'];
  if (s.x > 0.55 && s.z < 0.75 && c.x > 36) return ['bowspritCap'];
  return ['bowsprit'];
}

function head(b) {
  const { c, s, lo, hi, across } = b, z = Math.max(Math.abs(lo.z), Math.abs(hi.z)), pin = Math.max(s.x, s.y, s.z) < 0.7, floor = 6.29 + 0.55 * Math.min(1, Math.max(0, (c.x - 29.2) / 3)); // (the gratings: see blender/libs/hull.py)
  if (c.x < 27.1 && c.x > 24.4 && z > 5 && c.y > 6.4 && c.y < 10 && Math.abs(c.x - 25.6) < 1.7 && z > halfBreadth(25.6, c.y) - 1.2 && (s.z > 1.2 || c.z * b.side > halfBreadth(25.6, c.y) + 0.4)) return ['cathead', 'c'];
  if (c.x < 29.2 && c.y < 3.4 && c.y > 2 && pin) return ['hawse', 'h'];
  if (pin && !(s.y < 0.12 && s.x > 0.5) && (c.y < 4 || (c.x < 27 && c.y < 6.9))) return ['headEyebolt', `${Math.round(c.y)}`];
  if (across && s.z > 0.6 && s.z < 1.1 && s.x < 0.5 && c.x > 29 && c.y > 7.4) return ['gammoning', 'g'];
  if (s.y > 2.4 && s.x < 1.2 && z < 0.7 && c.x > 28.5) return ['gammoning', 'g'];
  if (c.x < 27.75 && c.y > 5.2 && s.x < 1.3) {
    if (c.y < 8 && Math.abs(Math.abs(c.z) - 1.52) < 0.6 && s.y < 1.9 && z < 2.3) return ['headDoor', 'd'];
    if (s.x > 0.3 && z > 3.5 && c.y < 8) return ['roundhouse', 'r'];
    if (Math.abs(Math.abs(c.z) - 0.66) < 0.05 && s.y > 2) return ['knighthead'];
    return ['beakBulkhead', 'b'];
  }
  if (s.x > 0.5 && s.x < 0.7 && s.z < 0.05 && s.y < 0.12 && z < 0.4 && c.y > 3.4) return ['gammoning', 'g']; // (its plates on the knee)
  if (c.x > 28.6 && c.x < 32 && z > 0.5 && s.x < 0.45 && s.z < 0.45 && ((s.y < 0.05 && c.y > 5.5 && c.y < floor - 0.08) || (s.y > 0.3 && s.y < 0.45 && c.y > floor && c.y < floor + 0.4))) return ['seatOfEase', `${Math.round(c.x * 1.2)}`];
  if (c.x > 28.6 && c.x < 32 && s.x > 0.4 && s.z > 0.4 && s.z < 0.9 && s.y < 0.06 && c.y > floor + 0.25) return ['seatOfEase', `${Math.round(c.x * 1.2)}`]; // (its board)
  if (c.x > 29 && c.x < 32 && s.z < 0.06 && Math.abs(c.y - floor) < 0.12 && s.y < 0.6) return ['headGrating', 'g'];
  if (c.x > 29 && c.x < 32 && c.y > 5 && c.y < 7.5 && s.x < 0.65 && s.z < 0.75 && s.y > 0.018) {
    if (s.y > 0.28 && s.x > 0.2 && s.z > 0.2) return ['seatOfEase', `${Math.round(c.x * 1.2)}`];
    if (s.y < 0.07 && s.z < 0.06 && s.x < 0.06) return ['headGrating', 'g'];
  }
  if (c.x > 29 && c.x < 32 && c.y > 5.2 && c.y < 7.4 && s.y < 0.75 && (s.y < 0.09 || (s.x < 0.2 && s.z > 0.5))) return ['headGrating', 'g'];
  if (s.x > 4 || (c.x > 32.3 && c.y > 8.4)) return [c.y > 5.8 && lo.y > 5.9 ? 'headRail' : hi.y > 8.9 ? 'headRail' : 'trailboard', c.y > 5.8 ? 'r' : 't'];
  if (s.x > 3 && z < 0.4) return ['trailboard', 't'];
  if (s.y > 0.9) return ['headTimber', 't'];
  if (c.x > 29 && c.x < 32 && s.y > 0.25 && s.y < 0.8 && s.x < 0.55 && z > 0.8) return ['seatOfEase', `${Math.round(c.x * 1.2)}`];
  if (c.x > 29.2 && z < 0.55 && c.y > 3.8 && c.y < 8.3 && pin) return ['trailboard', 't'];
  return null;
}

function keel({ c, s }) {
  if (s.x > 40) return [c.y < KEEL - 0.25 ? 'falseKeel' : 'keel'];
  if (c.x < 0) return ['sternpost'];
  return s.x > 6 || c.x > 28 ? ['kneeOfHead'] : ['stem'];
}

function sternwork({ c, lo, hi }) {
  if (lo.y > DECK.poop + 0.5) return ['taffrail', 't'];
  const y = (lo.y + hi.y) / 2, w = near(STERN_WINDOWS, y, (t) => (t.lo + t.hi) / 2);
  return y > w.lo - 0.03 && y < w.hi + 0.1 ? ['sternWindow', `${w.deck}|${w.panes.findIndex(([a, b]) => c.z > a - 0.13 && c.z < b + 0.13)}`] : ['sternBalustrade', w.deck];
}

function waist({ c, s, across }) {
  const k = near(SKIDS, c.x, (x) => x);
  if (Math.abs(c.x - k) < 0.2 && s.z > 6) return ['skidBeam'];
  if (Math.abs(c.x - k) < 0.2 && s.x < 0.16 && s.z > 0.9 && s.z < 3) return ['boatChock'];
  if (s.y > 1.4) return ['waistPost'];
  if (across && s.z > 9) return ['deckEdge', c.x < 5 ? 'a' : 'f'];
  if (s.y > 0.24 && s.y < 0.5 && s.x > 0.5) return ['deckEdge', `g${Math.sign(c.z)}`];
  return ['breastRail', c.x < 0 ? 'a' : c.x > 13 ? 'f' : `g${Math.sign(c.z)}`];
}

const flights = (deck) => [...FLIGHTS.filter((f) => f.lo === deck).map((f) => ({ x: f.x, z: (f.zFoot + f.zTop) / 2 })), ...COMPANIONS.filter((q) => q.from === deck).flatMap((q) => [1, -1].map((s) => ({ x: q.x + q.run / 2, z: s * q.z, along: true })))];
function ladders(deck) {
  const F = flights(deck);
  return ({ c }) => { let k = 0, d = 1e9; F.forEach((f, i) => { const e = f.along ? Math.hypot((c.x - f.x) * 0.35, c.z - f.z) : Math.hypot(c.x - f.x, (c.z - f.z) * 0.35); if (e < d) { d = e; k = i; } }); return ['ladder', `${k}`]; };
}

function walls(deck) {
  const W = roomWallSegments().filter((w) => w.deck === deck);
  return ({ c }) => {
    let k = 0, d = 1e9;
    W.forEach((w, i) => { const x = w.b.x - w.a.x, z = w.b.z - w.a.z, L = x * x + z * z, t = Math.min(1, Math.max(0, ((c.x - w.a.x) * x + (c.z - w.a.z) * z) / L)), e = Math.hypot(c.x - w.a.x - t * x, c.z - w.a.z - t * z); if (e < d) { d = e; k = i; } });
    return [['hold', 'orlop'].includes(deck) ? 'bulkheadRough' : 'bulkhead', `${k}`];
  };
}

const PORTS = portList();
function ports({ c }) {
  const p = PORTS.find((q) => Math.abs(q.x - c.x) < q.tier.w / 2 + 0.25 && Math.abs(q.y - c.y) < q.tier.h / 2 + 0.25);
  if (p) return ['gunport', `${p.tier.name}${p.x.toFixed(1)}|${Math.sign(c.z)}`];
  if (c.x < -28.7) return ['sternWindow', 's'];
  if (c.x < -27.2 && c.x > -28.6 && c.y > 3 && c.y < 7.2) return ['galleryRoom', 'd'];
  return ['railCap', 'r'];
}

const SPLIT = {
  hull_trim: ({ c, s }) => (Math.abs(c.x + 1.45) < 0.75 && s.x < 0.8 ? ['sideSteps', 's'] : s.x > 40 ? ['railCap'] : ['moulding']),
  hull_wales_tex: ({ c }) => (c.y < 2 ? ['mainWale'] : c.y < 4.3 ? ['middleWale'] : c.y < 6.5 ? ['channelWale'] : ['moulding']),
  hull_keel_tex: keel, hull_keel: ({ c }) => ['gudgeons', `${Math.round((c.y + 6.8) / 1.6)}`], hull_head: head, hull_ports: ports,
  hull_scuppers: ({ c }) => ['scupper', `${Math.round(c.x)}|${Math.round(c.y)}`],
  hull_nettings: () => ['nettings', 'n'], hull_hammocks: () => ['stowedHammocks'],
  anchor_linings: () => ['anchorLining', 'a'], boomkins: () => ['boomkin', 'b'],
  stern_carving: sternwork,
  gallery_room: ({ c }) => (c.x < -28.35 && c.y - deckY('middle', c.x) > 0.02 && c.y < 8 ? ['officerSeat', `${Math.round(c.y / 2)}`] : c.x > -27 && c.y < 8 ? ['galleryWash', `${Math.round(c.y / 2)}`] : ['galleryRoom', 'r']),
  hold_frame: ({ c, s }) => (s.x > 40 ? ['keelson'] : s.x < 0.15 ? ['ballastBoards'] : s.y > 5.5 ? ['rider'] : c.x > 23.5 ? ['breastHook'] : c.x < -21 ? ['crutch'] : ['mastStep']),
  bowsprit, waist, yard_sprit: yard,
  poop_rail: ({ s }) => (s.z > 9 ? ['deckEdge', 'p'] : ['breastRail', 'p']),
  rope_lashings: ({ c }) => [c.x < -20 ? 'boatFalls' : 'anchorLashing', 'l'],
  rope_stopper: () => ['catStopper'],
};
for (const d of Object.keys(DECK)) {
  if (d !== 'hold') SPLIT[`frame_${d}`] = framing(d);
  if (d !== 'poop') { SPLIT[`ladders_${d}`] = ladders(d); SPLIT[`walls_${d}`] = walls(d); SPLIT[`pillars_${d}`] = ({ c }) => ['pillar', `${c.x.toFixed(0)}|${Math.round(c.z)}`]; }
}
for (const m of Object.keys(MASTS)) { SPLIT[`mast_${m}`] = SPLIT[`mast_${m}_part`] = mast(m); for (const y of ['course', 'topsail', 'topgallant', 'royal']) SPLIT[`yard_${m}_${y}`] = yard; }

const nameOf = (o) => (o.name === 'bulkheads' ? o.geometry.name : SPLIT[o.name] ? o.name : SPLIT[o.geometry.name] ? o.geometry.name : null);
const facts = (box) => { const c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3()); return { c, s, lo: box.min, hi: box.max, side: c.z < 0 ? -1 : 1, across: box.min.z < -0.05 && box.max.z > 0.05 }; };
const twin = new Set(['pillar', 'ladder', 'coaming', 'partners', 'mastChock', 'mastCarling', 'topmastHeel', 'skidBeam', 'gammoning', 'top', 'trestletrees', 'crosstrees', 'rigEyes', 'yard', 'footrope', 'deckEdge', 'beakBulkhead', 'sternBalustrade', 'sternWindow', 'taffrail', 'bulkhead', 'bulkheadRough', 'breastRail', 'gudgeons', 'gunport', 'railCap', 'bowspritStep', 'bowspritPartners', 'boatFalls', 'anchorLashing']); // these go together across the middle line

// Is this mesh one of those made of many parts? Then what the triangle belongs to: { id, name, triangles: which of them are of that part }.
export const isSplit = (o) => !!nameOf(o);
export function split(o, face) {
  const tell = SPLIT[nameOf(o)], B = bodies(o.geometry), k = B.of[face], F = facts(B.list[k]), [id, group, name] = tell(F) ?? [null];
  return { id, name, box: B.list[k], members: () => (group == null ? [k] : B.list.flatMap((q, i) => { const f = facts(q), t = tell(f); return t && t[0] === id && t[1] === group && (twin.has(id) || f.side === F.side) ? [i] : []; })) };
}
// Every body of a mesh and what it is taken for, for tools/labels.mjs.
export const census = (o) => { const tell = SPLIT[nameOf(o)]; return bodies(o.geometry).list.map((q) => { const f = facts(q); return { id: tell(f)?.[0] ?? null, c: f.c.toArray(), s: f.s.toArray() }; }); };

// Her outer side is one skin from keel to rail: by where it was touched. p: in the ship's axes.
export function sideAt(p) {
  if (p.y < COPPER_TOP) return 'copper';
  if (p.x > 26.75 && p.y > deckY('upper', 26.9) + 0.1) return 'beakBulkhead';
  const h = p.y - sheer(p.x), band = BANDS.findIndex(([a, b]) => h > a && h < b);
  return band >= 0 ? 'sideBand' : 'sideBlack';
}
