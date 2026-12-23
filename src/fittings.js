// Fittings of the weather decks: where the boats, anchors, wheel, lanterns and the rest stand.
// The models are made in blender/libs/deck.py.
import * as THREE from 'three';
import { deckY, railTop, halfBreadth, xStern, FC_AFT, POOP_FWD, SKYLIGHT, lerp } from './config.js';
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
  const part = (idx) => { const q = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(g.attributes)) q.setAttribute(k, a); q.setIndex(idx); q.boundingSphere = g.boundingSphere; q.boundingBox = g.boundingBox; return q; };
  const turning = new THREE.Group(), m = new THREE.Mesh(part(go), mesh.material);
  mesh.geometry = part(stay);
  m.name = `${mesh.name}_moving`; m.castShadow = m.receiveShadow = true;
  m.position.copy(pivot).negate();
  turning.position.copy(pivot);
  turning.add(m);
  mesh.add(turning);
  return turning;
}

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
    this.levels = { middle: new THREE.Group(), lower: new THREE.Group() };
    G.add(...Object.values(this.levels));

    // Boats on the skid beams in the waist.
    const skidY = (x) => deckY('qd', x) + 0.35;
    put('boat_launch', 8.8, skidY(8.8) + 1.1, 0);
    put('boat_barge', 8.4, skidY(8.4) + 0.95, 2.95);
    put('boat_pinnace', 8.8, skidY(8.8) + 0.9, -2.9);

    // Quarter boats on davits.
    const falls = [];
    for (const side of [1, -1]) {
      const x = -26.4, y = railTop(x) - 0.4, z = halfBreadth(x, y) + 1.7;
      put('boat_cutter', x, y, side * z);
      for (const dx of [-2.6, 2.6]) {
        const d = put('davit', x + dx, railTop(x + dx) - 0.2, side * z, side > 0 ? 0 : Math.PI);
        for (const o of [-0.06, 0.06]) falls.push(cylBetween(V(x + dx + o, d.position.y + 1.15, side * (z + 0.42)), V(x + dx * 0.85 + o, y - 0.1, side * (z + 0.05)), 0.018, 0.018, 4));
      }
    }
    const fm = new THREE.Mesh(merge(falls), M.rope);
    fm.castShadow = true;
    G.add(fm);

    // Wheel just forward of the poop, binnacle before it.
    const wx = POOP_FWD - 1.0;
    this.wheel = loosen(put('wheel', wx, deckY('qd', wx) + 0.09, 0), V(0, 1.15, 0),
      (x, y, z) => Math.abs(x) < 0.68 && y > 0.15 && Math.hypot(y - 1.15, z) < (Math.abs(x) < 0.44 ? 0.27 : 0.98));
    put('binnacle', wx + 2.0, deckY('qd', wx + 2.0) + 0.09, 0);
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
    this.bell = loosen(put('belfry', FC_AFT + 0.8, deckY('qd', FC_AFT + 0.8) + 0.09, 0), V(0, 1.4, 0),
      (x, y, z) => y > 0.6 && y < 1.39 && Math.hypot(x, z) < 0.3);
    this.ringing = 0; // seconds of ringing left
    put('chimney', 20.3, deckY('qd', 20.3) + 0.08, 1.6);

    // Three poop lanterns on the taffrail.
    this.lanterns = [];
    {
      const xt = xStern(railTop(-29.4)) + 0.5, y0 = railTop(-29.4) + 0.1;
      for (const [z, s] of [[0, 1.25], [3.2, 0.9], [-3.2, 0.9]]) {
        const l = put('poop_lantern', xt - 0.3, y0 + 0.4, z);
        l.scale.setScalar(s);
        const glass = new THREE.Object3D();
        glass.position.y = 0.55;
        l.add(glass);
        this.lanterns.push(glass);
      }
    }

    // Ensign staff at the taffrail, jackstaff on the bowsprit cap.
    const staff = (a, b, thin) => {
      const m = single('staff'), d = b.clone().sub(a), L = d.length();
      m.position.copy(a);
      m.quaternion.setFromUnitVectors(V(0, 1, 0), d.divideScalar(L));
      m.scale.set(thin, L / 6.7, thin);
      G.add(m);
      return b;
    };
    {
      const xt = xStern(railTop(-29.4)) + 0.6;
      this.ensignStaff = staff(V(xt, railTop(-29.4) - 0.5), V(xt - 2.2, railTop(-29.4) + 6.5), 1);
      const c = rig.bowsprit.cap.clone().add(V(0, 0.4, 0));
      this.jackStaff = staff(c, c.clone().add(V(0.6, 4.2, 0)), 0.75);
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
      this.anchors.push({ obj: a, side, home: a.position.clone() });
    }
    // Sheet anchors (one each side) and the spare (starboard) stowed upright against the side,
    // in the gaps between the middle- and upper-deck ports abaft the fore channels.
    for (const [x, side] of [[14.075, 1], [14.075, -1], [11.025, 1]]) {
      const a = anchor();
      const yTop = deckY('upper', x) + 3.4, z = halfBreadth(x, yTop - 4) + 0.35;
      a.position.set(x, yTop - 5.65, side * z);
      a.rotation.set(side * 0.06, Math.PI / 2, 0);
    }
    // Stream anchor and kedge lashed on the booms in the waist.
    for (const [s, x, z] of [[0.6, 12.6, 4.7], [0.42, 12.4, -4.7]]) {
      const a = anchor();
      a.scale.setScalar(s);
      a.rotation.set(Math.PI / 2, 0, -Math.PI / 2);
      a.position.set(x - 2.6 * s, deckY('qd', x) + 0.5, z);
    }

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
    A.obj.visible = drop < 0.95;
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
