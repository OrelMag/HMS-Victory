// Fittings of the weather decks: where the boats, anchors, wheel, lanterns and the rest stand.
// The models are made in blender/libs/deck.py.
import * as THREE from 'three';
import { BOATS, BOAT_KEEL, SKIDS, SKID_TOP, deckY, railTop, halfBreadth, xStern, FC_AFT, POOP_FWD, SKYLIGHT, CHIMNEY, MAST_FOOT, lerp } from './config.js';
import { onDeck } from './stage.js';
import { cylBetween, merge } from './geom.js';
import { mats } from './materials.js';
import { single } from './models.js';
import { windowGlass } from './glass.js';

// Take the triangles that pass `test` (given their centre) out of a mesh, as a mesh of their own
// that turns about `pivot`.
function loosen(mesh, pivot, test) {
  const g = mesh.geometry, P = g.attributes.position, I = g.index.array, stay = [], go = [];
  for (let t = 0; t < I.length; t += 3) {
    const c = [0, 1, 2].map((k) => (P.array[I[t] * 3 + k] + P.array[I[t + 1] * 3 + k] + P.array[I[t + 2] * 3 + k]) / 3);
    (test(...c) ? go : stay).push(I[t], I[t + 1], I[t + 2]);
  }
  const part = (idx) => { const q = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(g.attributes)) q.setAttribute(k, a); q.setIndex(idx); q.boundingSphere = g.boundingSphere; q.boundingBox = g.boundingBox; q.userData.closed = g.userData.closed; return q; };
  const turning = new THREE.Group(), m = new THREE.Mesh(part(go), mesh.material);
  mesh.geometry = part(stay);
  m.name = `${mesh.name}_moving`; m.castShadow = m.receiveShadow = true;
  m.position.copy(pivot).negate();
  turning.position.copy(pivot);
  turning.add(m);
  mesh.add(turning);
  return turning;
}

export const HUB = 0.9545, WHEEL = 0.83; // the wheel's axle over its platform, and its size to the drawing (it turns under the poop)

export class Fittings {
  constructor(parent, rig) {
    const M = mats();
    this.group = new THREE.Group();
    this.group.name = 'fittings';
    parent.add(this.group);
    const G = this.group;
    const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
    const put = (name, x, y, z, ry = 0) => {
      const m = single(name);
      m.position.set(x, y, z);
      m.rotation.y = ry;
      G.add(m);
      return m;
    };
    // Bolted down square to the deck.
    const stand = (name, deck, x, z = 0) => { const m = single(name); onDeck(deck, x, z).decompose(m.position, m.quaternion, m.scale); G.add(m); return m; };
    this.levels = { middle: new THREE.Group(), lower: new THREE.Group() };
    G.add(...Object.values(this.levels));

    // Boats on the skid beams in the waist.
    const { launch, barge, pinnace, jolly } = BOATS;
    const onSkids = (b) => deckY('qd', SKIDS[2]) + SKID_TOP + BOAT_KEEL + b.D;
    put('boat_launch', launch.x, onSkids(launch), launch.z);
    put('boat_barge', barge.x, onSkids(barge), barge.z);
    this.pinnace = put('boat_pinnace', pinnace.x, onSkids(pinnace), pinnace.z);
    this.pinnaceOut = put('boat_pinnace_out', pinnace.x, onSkids(pinnace), pinnace.z); this.pinnaceOut.visible = false;
    // The smallest stands inside the launch, on chocks over her bottom boards (see boat() in blender/libs/deck.py).
    put('boat_jolly', jolly.x, onSkids(launch) - launch.D * 0.74 + 0.062 + BOAT_KEEL + jolly.D, jolly.z);

    // Quarter boats on davits.
    const falls = []; this.knots = []; // where a rope is made fast: [point, name], for tools/moor.mjs
    for (const side of [1, -1]) {
      const x = -26.4, y = railTop(x) - 0.12, z = halfBreadth(x, y) + 2.0;
      put('boat_cutter', x, y, side * z);
      for (const dx of [-2.6, 2.6]) {
        // Straight timbers, each stepped in a shoe on her side and guyed fore and aft to the rail.
        const q = x + dx, hy = railTop(q) - 0.75, heel = V(q, hy, side * (halfBreadth(q, hy) + 0.09)), head = V(x + dx * 0.94, y + 1.75, side * (z + 0.05));
        const d = put('davit', heel.x, heel.y, heel.z), u = head.clone().sub(heel), L = u.length();
        d.quaternion.setFromUnitVectors(V(0, 1, 0), u.divideScalar(L)); d.scale.y = L / 3;
        put('davit_shoe', heel.x, heel.y, heel.z, side > 0 ? 0 : Math.PI);
        for (const o of [-0.06, 0.06]) falls.push(cylBetween(head.clone().add(V(o, -0.12, 0)), V(x + dx * 0.85 + o, y - 0.2, side * z), 0.018, 0.018, 4));
        this.knots.push([head.clone(), 'boat fall'], [V(x + dx * 0.85, y - 0.2, side * z), 'boat fall']);
        for (const o of [-1.7, 1.7]) { const r = Math.max(-29, q + o); falls.push(cylBetween(head.clone().add(V(0, 0.02, 0)), V(r, railTop(r) + 0.06, side * (halfBreadth(r, railTop(r)) - 0.1)), 0.014, 0.014, 4)); this.knots.push([V(r, railTop(r) + 0.06, side * (halfBreadth(r, railTop(r)) - 0.1)), 'davit guy']); }
      }
    }
    // Wheel just forward of the poop, binnacle before it.
    const wx = POOP_FWD - 1.0;
    this.wheel = loosen(stand('wheel', 'qd', wx), V(0, HUB, 0),
      (x, y, z) => Math.abs(x) < 0.68 && y > 0.125 && Math.hypot(y - HUB, z) < (Math.abs(x) < 0.44 ? 0.27 : 0.98) * WHEEL);
    stand('binnacle', 'qd', wx + 2.0);
    // Capstans, each with a drumhead on two decks.
    for (const [deck, end] of [['middle', ''], ['lower', '_l']]) {
      for (const [n, x] of [['capstan_main', -6.4], ['capstan_jeer', 3.7]]) {
        const m = single(n + end);
        m.position.set(x, deckY(deck, x) + 0.09, 0);
        this.levels[deck].add(m);
      }
    }
    put('skylight', SKYLIGHT.x, deckY('qd', SKYLIGHT.x) + 0.08, 0);
    this.skylight = windowGlass();
    { const m = single('skylight_glass', { material: this.skylight, shadow: false }); m.position.set(SKYLIGHT.x, deckY('qd', SKYLIGHT.x) + 0.08, 0); m.receiveShadow = false; m.userData.noAO = true; G.add(m); }
    this.bell = loosen(stand('belfry', 'qd', FC_AFT + 0.8), V(0, 1.4, 0),
      (x, y, z) => y > 0.6 && y < 1.39 && Math.hypot(x, z) < 0.3);
    this.ringing = 0; // seconds of ringing left
    stand('chimney', 'qd', CHIMNEY.x, CHIMNEY.z);

    // Three poop lanterns on the taffrail.
    this.lanterns = [];
    {
      const xt = xStern(railTop(-29.4)) + 0.5, y0 = railTop(-29.4) + 0.1;
      for (const [z, s] of [[0, 1.25], [4.7, 0.9], [-4.7, 0.9]]) {
        const l = put('poop_lantern', xt - 0.3, y0 + 0.4, z);
        l.scale.setScalar(s);
        const glass = new THREE.Object3D();
        glass.position.y = 0.55;
        l.add(glass);
        this.lanterns.push(glass);
      }
    }

    // Ensign staff at the taffrail, jackstaff on the bowsprit cap: up only while she lies at anchor, for under sail they stood in the way of the
    // spanker boom and the jib (Perrin, British Flags). A third of the mainmast, and half that: the rule of the time, found only at second hand,
    // but an American table of 1794 agrees. The ensign staff stands clear of the boom and of the middle lantern (assumed).
    const staff = (a, d, L, thin) => {
      const m = single('staff'), b = a.clone().addScaledVector(d.normalize(), L);
      m.position.copy(a);
      m.quaternion.setFromUnitVectors(V(0, 1, 0), d);
      m.scale.set(thin, L / 6.7, thin);
      G.add(m);
      return { mesh: m, foot: a, head: b, r: 0.085 * thin };
    };
    {
      const long = (rig.masts.main.h.lowerHead - MAST_FOOT.main) / 3;
      const xt = xStern(railTop(-29.4)) + 0.6;
      this.ensignStaff = staff(V(xt, railTop(-29.4) - 0.5, 0.85), V(-0.27, 1, 0), long + 0.5, 1.35);
      const c = rig.bowsprit.cap.clone().add(V(0, 0.4, 0));
      this.jackStaff = staff(c, V(0.14, 1, 0), long / 2, 0.8);
    }

    // Anchors: bowers catted at the catheads, sheet anchors on the sides.
    const anchor = () => { const a = single('anchor'); G.add(a); return a; };
    this.anchors = [];
    for (const side of [1, -1]) {
      const x = 25.6, y = deckY('qd', x) + 0.55, z = halfBreadth(x, y) - 0.4;
      const cat = V(x + 1.35, y + 0.2, side * (z + 1.85));
      const a = anchor();
      // Shank slopes down and aft from the cathead; arms lie across the side.
      const d = V(Math.cos(1.05), Math.sin(1.05), side * 0.05).normalize();
      const ring = cat.clone().add(V(0, -0.5, 0));
      const crown = ring.clone().addScaledVector(d, -5.65);
      crown.z = side * (halfBreadth(crown.x, crown.y) + 2.0);
      const yAxis = ring.clone().sub(crown).normalize();
      const xAxis = V(0, 0, side).sub(yAxis.clone().multiplyScalar(yAxis.z * side)).normalize();
      const zAxis = V().crossVectors(xAxis, yAxis);
      a.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis));
      a.position.copy(crown);
      // Catted: the stopper goes from one side of the cathead through the ring, up the other side and in along the cathead; the shank painter
      // holds the shank to her side abaft it.
      const eye = crown.clone().addScaledVector(yAxis, 5.46), along = V(2.0, 0.25, side * 2.5).normalize(), across = V(along.z, 0, -along.x).normalize(), end = cat.clone().addScaledVector(along, -0.28);
      const fast = [end.clone().addScaledVector(across, 0.24), eye, end.clone().addScaledVector(across, -0.24), end.clone().addScaledVector(across, -0.2).add(V(0, 0.24, 0)), end.clone().addScaledVector(along, -1.5).add(V(0, 0.23, 0))];
      const shank = crown.clone().addScaledVector(yAxis, 0.7), bolt = (o) => V(24.35 + o, railTop(24.35) - 0.3, side * (halfBreadth(24.35 + o, railTop(24.35) - 0.3) + 0.02)), parts = [[bolt(0), shank.clone().addScaledVector(xAxis, 0.17)], [bolt(0.2), shank.clone().addScaledVector(xAxis, -0.17)], [shank.clone().addScaledVector(xAxis, 0.17), shank.clone().addScaledVector(xAxis, -0.17)]];
      const held = new THREE.Mesh(merge([...fast.slice(1).map((p, i) => cylBetween(fast[i], p, 0.035, 0.035, 7)), ...parts.map(([p, q]) => cylBetween(p, q, 0.035, 0.035, 7))]), M.rope);
      held.castShadow = true; held.name = 'rope_stopper'; G.add(held);
      this.knots.push([fast[0], 'cathead stopper'], [eye, 'cathead stopper'], [fast[4], 'cathead stopper'], [bolt(0), 'shank painter'], [shank, 'shank painter']);
      this.anchors.push({ obj: a, side, home: a.position.clone(), held });
    }
    this.fishDavit = put('fish_davit', 0, 0, 0); // (rigged only while she rides to her anchor: see ship.js)
    this.stowed = []; // left out with the decks they are lashed to
    // Sheet anchors (one each side) and the spare (starboard) stowed outside, abaft the fore channels.
    // With them, on the larboard side, the stream anchor and the kedge.
    for (const [x, side, s] of [[17.6, 1, 1], [17.6, -1, 1], [9.4, 1, 1], [10.6, -1, 0.6], [6.4, -1, 0.42]]) {
      const a = anchor(); a.scale.setScalar(s); this.stowed.push(a);
      // Shank fore and aft, a fluke resting on the wale, the stock up and down; lashed to the rail and the side.
      const y = deckY('upper', x) - 0.35, z = Math.max(halfBreadth(x, y), halfBreadth(x - 1.5, y)) + 2.02 * s, ring = x - 5.0 * s;
      a.position.set(x, y, side * z);
      a.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 0, side), V(-1, 0, 0), V(0, -side, 0)));
      for (const q of [x - 0.9 * s, ring + 0.5 * s]) for (const o of [-0.05, 0.05]) falls.push(cylBetween(V(q + o, y, side * z), V(q + o, railTop(q) - 0.15, side * (halfBreadth(q, railTop(q)) + 0.02)), 0.022, 0.022, 5), cylBetween(V(q + o, y, side * z), V(q + o, y - 1.0, side * (halfBreadth(q, y - 1.0) + 0.06)), 0.022, 0.022, 5)), o > 0 && this.knots.push([V(q, y, side * z), 'anchor lashing'], [V(q, railTop(q) - 0.15, side * (halfBreadth(q, railTop(q)) + 0.02)), 'anchor lashing'], [V(q, y - 1.0, side * (halfBreadth(q, y - 1.0) + 0.06)), 'anchor lashing']);
    }
    const fm = new THREE.Mesh(merge(falls), M.rope);
    fm.castShadow = true; fm.name = 'rope_lashings';
    G.add(fm);

    // Anchor cable (shown when the bower is let go).
    this.cable = new THREE.Mesh(new THREE.BufferGeometry(), M.rope);
    this.cable.castShadow = true;
    G.add(this.cable);
    // Out through the after hawse hole on the lower deck (modelled in blender/libs/hull.py).
    this.hawse = V(28.58, 2.77, halfBreadth(28.58, 2.77) + 0.02);
  }
  // Strike the bell n times, in pairs as the half-hours are struck.
  ring(n) {
    this.strokes = Array.from({ length: n }, (_, i) => i * 0.55 + Math.floor(i / 2) * 0.6);
    this.rung = 0;
    this.ringing = this.strokes.at(-1) + 2.5;
  }

  // helm: -1 hard to port .. 1 hard to starboard.
  update(dt, helm) {
    this.turned = (this.turned ?? 0) + (helm * 5 - (this.turned ?? 0)) * Math.min(1, dt * 4);
    this.wheel.rotation.x = this.turned;
    if (this.ringing > 0) {
      for (const s of this.strokes) if (this.rung <= s && this.rung + dt > s) this.onStroke?.();
      this.ringing -= dt; this.rung += dt;
      let a = 0;
      for (const s of this.strokes) if (this.rung > s) a += Math.sin((this.rung - s) * 9) * Math.exp(-(this.rung - s) * 2.2) * 0.32;
      this.bell.rotation.x = this.ringing > 0 ? a : 0;
    }
  }

  // drop: 0 = catted, 1 = let go and holding.
  setAnchor(drop) {
    const A = this.anchors[0];
    A.obj.visible = drop < 0.95; A.held.visible = drop < 0.02; // (let go)
    A.obj.position.copy(A.home).add(new THREE.Vector3(0, -drop * 16, 0));
    if (drop > 0.02) {
      const a = this.hawse;
      const b = new THREE.Vector3(a.x + 4 + drop * 18, lerp(a.y - 1, -9, drop), a.z + drop * 3);
      const mid = a.clone().lerp(b, 0.5).add(new THREE.Vector3(0, -drop * 2.5, 0));
      const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
      this.cable.geometry.dispose();
      this.cable.geometry = new THREE.TubeGeometry(curve, 16, 0.14, 6);
      this.cable.visible = true;
    } else {
      this.cable.visible = false;
    }
  }
}
