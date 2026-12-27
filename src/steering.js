// Her steering gear at work. The ropes that wind on the barrel of the wheel lead down through two decks and out to the ends of the sweep
// (blender/libs/gear.py), and thence along the sweep to the fore end of the tiller (here, for these parts lengthen and shorten); the tiller
// turns the rudder on its pintles. So many turns of the wheel, so many degrees of rudder: the ropes neither stretch nor slip.
import * as THREE from 'three';
import { STEER, halfBreadth, deckY, lerp, tillerAt } from './config.js';
import { mats } from './materials.js';

const V = (p) => new THREE.Vector3(p.x, p.y, p.z), AXIS = new THREE.Vector3(...STEER.axis, 0).normalize(), AT = new THREE.Vector3(...STEER.at, 0);
export const RATE = STEER.max / 4.5; // hard over from amidships in so many seconds, with two men at the wheel
const axisX = (y) => AT.x + (y - AT.y) * STEER.axis[0] / STEER.axis[1];
const turned = (p, a) => p.clone().sub(AT).applyAxisAngle(AXIS, a).add(AT);

// A rope whose run changes: a tube through n points, moved rather than made anew.
class Run {
  constructor(name, n, r, mat, way, ring = 7) {
    this.n = n; this.r = r; this.way = way; this.ring = ring;
    const g = new THREE.BufferGeometry(), idx = [], uv = [];
    for (let i = 0; i < n; i++) for (let k = 0; k <= ring; k++) uv.push(k / ring, i);
    for (let i = 0; i < n - 1; i++) for (let k = 0; k < ring; k++) { const a = i * (ring + 1) + k, b = a + ring + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    for (const e of [0, n - 1]) for (let k = 1; k < ring - 1; k++) { const o = e * (ring + 1); idx.push(o, ...(e ? [o + k + 1, o + k] : [o + k, o + k + 1])); } // its ends, closed
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * (ring + 1) * 3), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * (ring + 1) * 3), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(uv), 2));
    g.setIndex(idx); g.userData.closed = true;
    this.mesh = new THREE.Mesh(g, mat); this.mesh.name = name; this.mesh.castShadow = this.mesh.receiveShadow = true;
  }

  lay(a) {
    const P = this.way(a), { position: p, normal: q, uv } = this.mesh.geometry.attributes, d = new THREE.Vector3(), u = new THREE.Vector3(), v = new THREE.Vector3();
    let along = 0;
    for (let i = 0; i < this.n; i++) {
      d.subVectors(P[Math.min(i + 1, this.n - 1)], P[Math.max(i - 1, 0)]).normalize();
      u.set(0, 1, 0).cross(d).normalize(); v.crossVectors(d, u);
      if (i) along += P[i].distanceTo(P[i - 1]);
      for (let k = 0; k <= this.ring; k++) {
        const t = k / this.ring * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), j = i * (this.ring + 1) + k;
        const n = [u.x * c + v.x * s, u.y * c + v.y * s, u.z * c + v.z * s];
        q.setXYZ(j, ...n); p.setXYZ(j, P[i].x + n[0] * this.r, P[i].y + n[1] * this.r, P[i].z + n[2] * this.r); uv.setY(j, along);
      }
    }
    p.needsUpdate = q.needsUpdate = uv.needsUpdate = true;
    this.mesh.geometry.computeBoundingSphere(); this.mesh.geometry.computeBoundingBox();
  }
}
const between = (n, a, b, sag = 0) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), p = a.clone().lerp(b, t); p.y -= sag * 4 * t * (1 - t); return p; });

export class Steering {
  // hull: the group of her side; lower: the lower deck's, with the tiller in it; wheel: what turns on the quarterdeck.
  constructor(hull, lower, wheel) {
    const M = mats(), R = STEER.R;
    this.angle = 0; this.laid = null; this.wheel = wheel; this.lower = lower;
    const hang = (parent, name) => {
      const m = parent.getObjectByName(name), g = new THREE.Group();
      g.name = `${name}_turning`; g.position.copy(AT); m.position.copy(AT).negate(); parent.add(g); g.add(m);
      return g;
    };
    this.turning = [hang(hull, 'rudder_tex'), hang(hull, 'rudder'), hang(lower, 'tiller')];
    // The canvas coat: fast to her stern at its upper edge, to the rudder at its lower.
    this.coat = hull.getObjectByName('rudder_coat');
    this.coatAt = this.coat.geometry.attributes.position.array.slice();
    this.runs = [];
    const run = (parent, ...a) => { const r = new Run(...a); parent.add(r.mesh); this.runs.push(r); return r; };
    for (const s of [1, -1]) {
      run(lower, 'tiller_rope', 14, 0.02, M.rope, (a) => { const from = a - s * 0.14 / R, to = -s * STEER.block; return Array.from({ length: 14 }, (_, i) => V(tillerAt(lerp(R - 0.12, STEER.rope, Math.min(1, i / 2)), lerp(from, to, i / 13)))); });
      // The chains of the rudder hang slack, to hold it if the pintles should break.
      const y = 0.62, at = new THREE.Vector3(axisX(y) - 0.42, y - 0.06, s * 0.2), x = -28.15, up = new THREE.Vector3(x, 2.86, s * 3.2);
      run(hull, 'rudder_chain', 12, 0.028, M.iron, (a) => between(12, turned(at, a), up, 0.42), 6);
    }
    // Relieving tackles, from the tiller to her sides: the men in the gunroom steer with them when the wheel is shot away.
    this.relief = [1, -1].map((s) => {
      const x = -21.5, y = deckY('lower', x) + 1.25, side = new THREE.Vector3(x, y, s * (halfBreadth(x, y) - 0.62));
      return [-0.05, 0.05].map((o) => run(lower, 'relieving_tackle', 5, 0.016, M.rope, (a) => between(5, V(tillerAt(R - 0.55, a, o - 0.02, s * 0.12)), side.clone().add(new THREE.Vector3(0, o, 0)), 0.03), 6).mesh);
    }).flat();
    this.relieve(false);
    this.lay();
  }

  relieve(on) { for (const m of this.relief) m.visible = on; }

  // order: -1 hard to larboard .. 1 hard to starboard, which is where the ship is to go. The rudder follows as fast as the wheel is turned.
  update(dt, order) {
    const to = THREE.MathUtils.clamp(order, -1, 1) * STEER.max;
    this.angle += THREE.MathUtils.clamp(to - this.angle, -RATE * dt, RATE * dt);
    if (this.angle !== this.laid) this.lay();
  }
  // How far over the rudder is, -1..1.
  get over() { return this.angle / STEER.max; }

  lay() {
    const a = this.laid = this.angle;
    for (const g of this.turning) g.quaternion.setFromAxisAngle(AXIS, a);
    this.wheel.rotation.x = STEER.R * a / STEER.barrel; // the rope the tiller takes is what the barrel gives
    for (const r of this.runs) r.lay(a);
    const p = this.coat.geometry.attributes.position, v = new THREE.Vector3(), A = this.coatAt;
    for (let i = 0; i < p.count; i++) { v.fromArray(A, i * 3); const k = THREE.MathUtils.smoothstep(2.0 - v.y, 0, 0.6); v.copy(turned(v, a * k)); p.setXYZ(i, v.x, v.y, v.z); }
    p.needsUpdate = true;
  }
}

