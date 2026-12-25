// Guns, carriages and port lids. Lids swing open and guns run out; broadside with recoil.
import * as THREE from 'three';
import { portList, halfBreadth, beamNear } from './config.js';
import { beamUnder, beamOver, floor, onDeck } from './stage.js';
import { mats } from './materials.js';
import { copies } from './models.js';
import { Ropes, Blocks } from './rigging.js';
import { skin, reachOf } from './walls.js';

// Outward hull basis at a point on the side (side = +1 starboard, -1 port).
export function sideBasis(x, y, side) {
  const e = 0.05;
  const z = halfBreadth(x, y);
  const dzdx = (halfBreadth(x + e, y) - halfBreadth(x - e, y)) / (2 * e);
  const dzdy = (halfBreadth(x, y + e) - halfBreadth(x, y - e)) / (2 * e);
  // Outward normal of the surface |z| = halfBreadth(x, y).
  const n = new THREE.Vector3(-dzdx, -dzdy, side).normalize();
  const a = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), n).normalize();
  const up = new THREE.Vector3().crossVectors(n, a).normalize();
  return { p: new THREE.Vector3(x, y, side * z), n, a, up };
}

export class Guns {
  constructor(parent) {
    const M = mats();
    this.group = new THREE.Group();
    this.group.name = 'guns';
    parent.add(this.group);
    this.ports = [];
    for (const p of portList()) {
      for (const side of [1, -1]) {
        const b = sideBasis(p.x, p.y, side);
        // Guns point square out of the port (horizontal).
        const out = new THREE.Vector3(b.n.x, 0, b.n.z).normalize();
        this.ports.push({ ...p, side, reach: reachOf(p), basis: b, out, recoil: 0, fireAt: -1 });
      }
    }
    // Instanced barrels & carriages by tier.
    this.byTier = new Map();
    for (const port of this.ports) {
      const key = port.tier.name;
      if (!this.byTier.has(key)) this.byTier.set(key, []);
      this.byTier.get(key).push(port);
    }
    this.barrels = [];
    this.carriages = [];
    for (const [key, list] of this.byTier) {
      const kind = key === 'fc' ? 'qd' : key; // the forecastle guns are quarterdeck 12-pounders
      const blank = list.map(() => new THREE.Matrix4());
      const tm = copies(`tampion_${kind}`, blank, { cull: false }), bm = copies(`gun_${kind}`, blank, { cull: false }), cm = copies(`carriage_${kind}`, blank, { cull: false });
      this.group.add(bm, cm, tm);
      this.barrels.push({ mesh: bm, list, tampions: tm });
      this.carriages.push({ mesh: cm, list });
      list.forEach((p, i) => { p.made = { barrel: bm, carriage: cm, i }; });
    }
    // Port lids, hung from their upper edge.
    this.lidPorts = this.ports.filter((p) => p.tier.lid);
    this.lids = {};
    for (const p of this.lidPorts) (this.lids[p.tier.name] ||= []).push(p);
    for (const [k, list] of Object.entries(this.lids)) {
      const mesh = copies(`lid_${k}`, list.map(() => new THREE.Matrix4()), { cull: false });
      list.forEach((p, i) => { p.lid = { mesh, i }; });
      this.group.add(mesh);
      this.lids[k] = mesh;
    }
    // Port tackles: the lids are hauled up by ropes led through the side above the port, and joined
    // inboard to a tackle under the beams.
    this.lidRopes = new Ropes(this.group, M.rope, this.lidPorts.length * 11);
    this.lidBlocks = new Blocks(this.group, this.lidPorts.length * 2);
    this.lidBlocks.mesh.castShadow = false;
    this.lidRopes.mesh.castShadow = false;
    this.lidRopes.mesh.userData.part = this.lidBlocks.mesh.userData.part = 'portTackle';
    // Breeching ropes: from ringbolts either side of each port to the cascabel of the gun.
    this.breeching = new Ropes(this.group, M.rope, this.ports.length * 6);
    this.breeching.mesh.castShadow = false;
    this.breeching.mesh.userData.part = 'breeching';
    this._m = new THREE.Matrix4();
    this._b = new THREE.Matrix4();
    this._r = new THREE.Matrix4();
    this.apply(0, 0);
  }

  // Where the muzzle is, outboard of the ship's side (m): run out it stands up to half a metre out of the port;
  // housed, or brought up by the breeching after firing, it is well inboard.
  // It stops when the carriage comes up against the waterway or the side (reachOf in walls.js).
  out(p) { return Math.max(-0.9, -0.9 + p.run * p.reach - p.recoil * Math.min(1.4, p.reach - 0.1)); }
  // How much higher the deck is under the carriage than at the level the ports were measured from (it is cambered).
  rise(p) { const back = this.out(p) - p.tier.len * (p.tier.carronade ? 0.55 : 0.6), x = p.basis.p.x + p.out.x * back, z = p.basis.p.z + p.out.z * back; return floor(p.tier.deck, x, z) + 0.01 - (p.y - p.tier.cy); }

  // open: 0..1 lid angle, runOut: 0..1 guns run out, lowest: 0 when the lower-deck ports are kept
  // shut for the sea.
  apply(open, runOut, lowest = 1) {
    for (const p of this.ports) { const k = p.tier.name === 'lower' ? lowest : 1; p.open = open * k; p.run = Math.min(runOut, k < 1 ? k * k * runOut : runOut); }
    const m = this._m, B = this._b, Rm = this._r;
    this.lidPorts.forEach((p) => {
      const { a, up, n, p: c } = p.basis;
      const t = p.tier;
      const pivot = c.clone().addScaledVector(up, t.h / 2 + 0.04).addScaledVector(n, 0.02);
      B.makeBasis(a, up, n).setPosition(pivot);
      Rm.makeRotationX(-p.open * 1.45);
      m.copy(B).multiply(Rm);
      p.lid.mesh.setMatrixAt(p.lid.i, m);
    });
    for (const mesh of Object.values(this.lids)) mesh.instanceMatrix.needsUpdate = true;
    const LR = this.lidRopes;
    LR.begin(); this.lidBlocks.begin();
    {
      const corner = new THREE.Vector3();
      this.lidPorts.forEach((p) => {
        p.lid.mesh.getMatrixAt(p.lid.i, m);
        const { a, up, n, p: c } = p.basis, SKIN = skin(p.x, p.y);
        for (const s of [-0.32, 0.32]) {
          corner.set(s * p.tier.w, -p.tier.h * 0.94, 0.1).applyMatrix4(m);
          const hole = c.clone().addScaledVector(up, p.tier.h / 2 + 0.42).addScaledVector(a, s * p.tier.w).addScaledVector(n, 0.03);
          if (p.open > 0.05) LR.add(corner, hole, 0.018);
          const inner = hole.clone().addScaledVector(p.out, -SKIN - 0.05), join = c.clone().addScaledVector(p.out, -SKIN - 0.4 - 0.55 * p.open); join.y = Math.min(hole.y - 0.05, beamUnder(p.tier.deck, join.x, join.z) - 0.13);
          if (p.open > 0.05) LR.add(hole, inner, 0.018);
          LR.add(inner, join, 0.016);
          if (s > 0) { // the tackle hangs from an eyebolt in the nearest beam (in the waist, in the planks of the gangway)
            const eye = c.clone().addScaledVector(p.out, -SKIN - 1.75), up_ = { lower: 'middle', middle: 'upper', upper: 'qd' }[p.tier.deck], beam = beamOver(p.tier.deck, eye.x, 0.7); if (beam) eye.x = beamNear(up_, eye.x); eye.y = Math.min(hole.y - 0.02, beamUnder(p.tier.deck, eye.x, eye.z) - 0.13); const fall = eye.clone().addScaledVector(p.out, 0.12).addScaledVector(a, 0.1).setY(hole.y - 0.42);
            LR.add(eye, eye.clone().setY(beam ? beamUnder(p.tier.deck, eye.x, eye.z) + 0.03 : floor(up_, eye.x, eye.z) - 0.07), 0.014);
            LR.add(join, eye, 0.012); LR.add(eye, fall, 0.012); LR.add(fall, eye, 0.012);
            this.lidBlocks.add(join, eye, 0.06, 0.55); this.lidBlocks.add(eye, join, 0.06, 0.55);
          }
        }
      });
    }
    LR.end(); this.lidBlocks.end();

    const q = new THREE.Quaternion(), pos = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1);
    const fwd = new THREE.Vector3(0, 0, 1);
    for (const { mesh, list, tampions } of this.barrels) {
      list.forEach((p, i) => {
        const t = p.tier;
        q.setFromUnitVectors(fwd, p.out);
        const surf = p.basis.p.clone();
        const muzzleOut = this.out(p);
        pos.copy(surf).addScaledVector(p.out, muzzleOut - t.len * (t.carronade ? 1.15 : 1));
        pos.y = p.y - 0.02 + this.rise(p);
        mesh.setMatrixAt(i, m.compose(pos, q, one));
        if (p.run > 0.3) m.makeScale(0, 0, 0); // out before she fires
        tampions.setMatrixAt(i, m);
      });
      mesh.instanceMatrix.needsUpdate = tampions.instanceMatrix.needsUpdate = true;
    }
    for (const { mesh, list } of this.carriages) {
      list.forEach((p, i) => {
        const t = p.tier;
        const muzzleOut = this.out(p);
        pos.copy(p.basis.p).addScaledVector(p.out, muzzleOut - t.len * (t.carronade ? 1.26 : 0.88));
        const mid = pos.clone().addScaledVector(p.out, t.len * 0.25); // half way between its axles
        mesh.setMatrixAt(i, onDeck(t.deck, pos.x, pos.z, Math.atan2(p.out.x, p.out.z), 1, 0.01, mid.x, mid.z));
      });
      mesh.instanceMatrix.needsUpdate = true;
    }
    this.updateBreeching();
  }

  updateBreeching() {
    const R = this.breeching;
    R.begin(); this.knots = []; // (where each goes round the neck of the cascabel)
    for (const p of this.ports) {
      const t = p.tier;
      if (t.carronade) continue;
      const out = this.out(p);
      const breech = p.basis.p.clone().addScaledVector(p.out, out - t.len - 0.1).setY(p.y - 0.02 + this.rise(p));
      this.knots.push([breech, 'breeching']);
      for (const s of [1, -1]) {
        // To a ringbolt on the inside of her side, by the port.
        const ring = p.basis.p.clone().addScaledVector(p.basis.a, s * (t.w / 2 + 0.28)).addScaledVector(p.out, -skin(p.x, p.y) - 0.01);
        ring.y = p.y - 0.25;
        R.addSag(ring, breech, 0.028, 0.06, 3);
      }
    }
    R.end();
  }

  // What the men at a gun have hold of: the block of the side tackle nearer to a place, and the lanyard of the lock (blender/libs/guns.py).
  tackle(p, out, at) {
    const t = p.tier, l = t.len * 0.5, foot = 0.22 * (0.7 + t.bore * 2) * 0.75, x = t.carronade ? t.bore * 1.5 + 0.03 : (t.bore * 1.62 * 1.09 + t.bore * 0.85 + 0.09) * 1.12, best = new THREE.Vector3(); let d = Infinity;
    p.made.carriage.getMatrixAt(p.made.i, this._m);
    for (const s of [1, -1]) { best.set(s * x, t.carronade ? 0.36 : foot + (t.cy - 0.02 - foot) * 0.5, t.carronade ? t.len * 1.2 : l + 0.12).applyMatrix4(this._m); const q = best.distanceToSquared(at); if (q < d) { d = q; out.copy(best); } }
    return out;
  }
  lock(p, out) { p.made.barrel.getMatrixAt(p.made.i, this._m); const t = p.tier; return (t.carronade ? out.set(0, t.bore * 1.37, 0.03) : out.set(0.05, t.bore * 1.13, -0.3)).applyMatrix4(this._m); }

  muzzle(p) {
    const out = this.out(p);
    return p.basis.p.clone().addScaledVector(p.out, out + 0.1).setY(p.y + this.rise(p));
  }
}
