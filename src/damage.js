// What Trafalgar did to her: shot holes in her side and sails, the wheel shot to pieces, and the mizzen topmast
// gone with all it carried. Off except in the battle (the `hurt` of each scene in battle.js).
import * as THREE from 'three';
import { BEAK, portList, deckY, sheer, xBow, POOP_FWD } from './config.js';
import { copies, single } from './models.js';
import { sideBasis } from './guns.js';
import { HUB } from './fittings.js';
import { Ropes } from './rigging.js';
import { mats } from './materials.js';
import { wounds } from './planks.js';
import { rng } from './textures.js';

const HOLES = 90, LOST = ['topsail', 'topgallant', 'royal'];

// The triangles of g whose centre passes the test, as a geometry that shares its points.
function some(g, test) {
  const P = g.attributes.position, I = g.index.array, idx = [];
  for (let t = 0; t < I.length; t += 3) if (test(...[0, 1, 2].map((k) => (P.getComponent(I[t], k) + P.getComponent(I[t + 1], k) + P.getComponent(I[t + 2], k)) / 3))) idx.push(I[t], I[t + 1], I[t + 2]);
  const q = new THREE.BufferGeometry();
  for (const [n, a] of Object.entries(g.attributes)) q.setAttribute(n, a);
  q.userData.closed = g.userData.closed; q.setIndex(idx); q.boundingSphere = g.boundingSphere; q.boundingBox = g.boundingBox;
  return q;
}
const like = (m, g) => { const q = new THREE.Mesh(g, m.material); q.name = `${m.name}_part`; q.castShadow = q.receiveShadow = true; return q; };

export class Damage {
  constructor(ship) {
    this.ship = ship;
    const { rig, body, fittings } = ship, r = rng(1805), V = (...a) => new THREE.Vector3(...a);

    // Shot holes, clear of the ports: she was fired on from ahead, then lay with her starboard side to the enemy.
    const ports = portList(), at = [];
    while (at.length < HOLES) {
      const x = -21 + 48 * Math.sqrt(r()), y = 0.9 + r() * 7.4 + sheer(x), side = r() < 0.62 ? 1 : -1;
      if (x > xBow(y) - 0.8 || (x > BEAK.x - 0.5 && y > BEAK.y + sheer(x) - 0.4) || ports.some((p) => Math.abs(p.x - x) < p.tier.w / 2 + 0.4 && Math.abs(p.y - y) < p.tier.h / 2 + 0.4)) continue;
      const b = sideBasis(x, y, side), s = 0.8 + r() * 0.9;
      at.push(new THREE.Matrix4().makeBasis(b.a, b.up, b.n).setPosition(b.p.addScaledVector(b.n, 0.004)).multiply(new THREE.Matrix4().makeRotationZ(r() * 6.28)).scale(V(s, s * (0.8 + r() * 0.4), s)));
    }
    this.holes = copies('shot_hole', at, { cull: false });
    body.add(this.holes);

    // The mizzen breaks above the cap. What was above it hangs over the larboard side by its rigging, until it is cut away.
    const mz = this.mz = rig.masts.mizzen, mesh = mz.group.children[0], cap = this.cap = mz.h.lowerHead + 0.5, whole = mesh.geometry;
    mesh.geometry = some(whole, (x, y) => y < cap);
    this.upper = like(mesh, some(whole, (x, y) => y >= cap));
    this.stump = single('mast_stump'); this.stump.position.set(mz.dTop, cap - 0.3, 0);
    mz.group.add(this.upper, this.stump);
    const wreck = this.wreck = new THREE.Group(), from = V(mz.x - 0.3, mz.h.topY + 0.6, -2.7), dir = V(0.06, -0.9, -0.43).normalize();
    const fallen = like(mesh, this.upper.geometry), yard = single('yard_mizzen_topsail'), spar = new THREE.Group();
    fallen.position.set(-mz.dTop, -cap, 0); yard.position.set(0.3, 6.2, 0); yard.rotation.set(1.15, 0.3, 0);
    spar.add(fallen, yard); spar.position.copy(from); spar.quaternion.setFromUnitVectors(V(0, 1, 0), dir);
    wreck.add(spar); rig.group.add(wreck);
    const R = new Ropes(wreck, mats().rope, 60), along = (d, o = 0) => from.clone().addScaledVector(dir, d).add(V(o, 0, 0));
    R.begin();
    for (let k = 0; k < 7; k++) R.addSag(V(mz.x + (r() - 0.7) * 2.4, mz.h.topY + 0.3, (r() - 0.6) * 4), along(3 + r() * 10, (r() - 0.5) * 0.4), 0.03, 0.05 + r() * 0.1, 5);
    for (let k = 0; k < 4; k++) { const p = along(5 + k * 3.6, r() - 0.5); R.addSag(p, p.clone().add(V((r() - 0.5) * 2, -3 - r() * 4, -0.6)), 0.022, 0.03, 3); }
    R.end();

    // The wheel: a sector of rim and a few spokes left on the stand, the rest in pieces on the deck.
    const turning = this.wheel = fittings.wheel, round = turning.children[0], left = (x, y, z) => { const a = Math.atan2(z, y - HUB) + (x > 0 ? 0.5 : -0.4); return a > 1.5 || a < -2.6 || Math.hypot(y - HUB, z) < 0.27; };
    this.wheelLeft = like(round, some(round.geometry, left)); this.wheelLeft.position.copy(round.position);
    this.wheelGone = new THREE.Group();
    [[-0.75, 1.35, 0.4, (x, y, z) => !left(x, y, z) && x < 0 && z > 0], [0.95, -1.3, 1.9, (x, y, z) => !left(x, y, z) && x > 0 && z > 0], [0.6, 1.7, -0.8, (x, y, z) => !left(x, y, z) && x > 0 && z <= 0]].forEach(([x, z, ry, test], i) => {
      const bit = like(round, some(round.geometry, test)), g = new THREE.Group(); // laid flat
      bit.position.set(0, -HUB, 0); g.add(bit); g.rotation.set(0, ry, Math.PI / 2 + 0.05, 'YXZ');
      g.position.set(POOP_FWD - 1 + x, deckY('qd', POOP_FWD - 1) + 0.55 + i * 0.01, z); this.wheelGone.add(g);
    });
    turning.parent.add(this.wheelLeft); this.wheelLeft.position.add(turning.position);
    body.add(this.wheelGone);
    for (const b of this.wheelGone.children) { b.updateMatrixWorld(true); const box = new THREE.Box3().setFromObject(b), low = this.lowest(b); b.position.y += deckY('qd', b.position.x) + 0.11 - low; void box; }
    this.set();
  }

  // The lowest point of the triangles a piece is made of (its points include those of the whole wheel).
  lowest(o) {
    let y = Infinity; const v = new THREE.Vector3();
    o.traverse((m) => { if (m.isMesh) for (const i of m.geometry.index.array) y = Math.min(y, v.fromBufferAttribute(m.geometry.attributes.position, i).applyMatrix4(m.matrixWorld).y); });
    return y;
  }

  // holes 0..1; wheel, mizzen: shot away; wreck: the topmast still hangs alongside.
  set({ holes = 0, wheel = false, mizzen = false, wreck = false } = {}) {
    this.mizzen = mizzen;
    this.holes.count = Math.round(HOLES * holes); this.holes.visible = holes > 0;
    wounds.uShot.value = holes;
    this.upper.visible = !mizzen; this.stump.visible = mizzen; this.wreck.visible = mizzen && wreck;
    this.wheel.visible = !wheel; this.wheelLeft.visible = this.wheelGone.visible = wheel; this.ship.steering.relieve(wheel);
    for (const n of ['wheel_ropes_upper', 'wheel_ropes_middle']) this.ship.interior.getObjectByName(n).visible = !wheel; // (cut below the wheel; those on the tiller are left)
    const x = this.mz.x, y = this.cap + 0.2, gone = mizzen ? (a, b, tag) => /^mizzen (topmast|topgallant|royal|backstay)/.test(tag) || [a, b].some((p) => p.y > y && Math.abs(p.x - x) < 5.5) : null;
    this.ship.rigging.setGone(gone);
    this.yards();
    this.ship.dirty = true;
  }

  // After the rig has been set: her mizzen has no yards above the crossjack.
  yards() { for (const n of LOST) if (this.mizzen) this.mz.yards[n].group.visible = false; else if (n !== 'royal') this.mz.yards[n].group.visible = true; }
}
