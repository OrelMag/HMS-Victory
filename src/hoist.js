// Hoisting out a boat, as it was done: tackles from the heads of the fore and the main mast (their pendants hang under the tops) lift her off the skid beams, tackles from
// the lower yardarms sway her out over the side, and she is lowered into the water. Also the lines the windsails hang by.
import * as THREE from 'three';
import { BOATS } from './config.js';
import { mats } from './materials.js';
import { Ropes, Blocks } from './rigging.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), TIME = 26; // seconds from the skids to the water
const LIFT = 2.8, OUT = -11.2, AFLOAT = 0.55; // up over the hammocks; clear of the anchors on the larboard side; height of her gunwale
export const WINDSAILS = [{ x: 1.0, z: -0.62 }, { x: 1.0, z: 0.62 }], WINDSAIL_TOP = 12.3; // as in blender/libs/gear.py
const part = (k, a, b) => { const t = Math.min(1, Math.max(0, (k - a) / (b - a))); return t * t * (3 - 2 * t); };

export class Hoist {
  constructor(ship) {
    this.ship = ship; this.boat = ship.fittings.pinnaceOut; // (with her lashings cast off)
    this.home = this.boat.position.clone();
    this.k = 0; this.out = false; this.air = false;
    this.ropes = new Ropes(ship.rig.group, mats().rope, 40); this.blocks = new Blocks(ship.rig.group, 12); this.ropes.mesh.userData.part = this.blocks.mesh.userData.part = 'boatTackle';
  }
  // Out (true) or in again. She only does it at anchor.
  set(out, instant = false) { this.out = out && this.ship.pose === 'anchor'; if (instant) this.k = this.out ? 1 : 0; this.stale = true; }

  update(dt, air) {
    if (this.ship.pose !== 'anchor') { this.out = false; if (!this.ship.tween) this.k = 0; } // (whoever weighs with a boat alongside has her in within the time that takes)
    const was = this.k; this.k = this.out ? Math.min(1, this.k + dt / TIME) : Math.max(0, this.k - dt / (this.ship.pose === 'anchor' ? TIME : 7));
    if (this.k === was && this.air === air && !this.stale && !(this.k > 0 && this.ship.dirty)) return;
    if (this.k === was && this.k === 0 && this.air === air && this.drawn === 0) { this.stale = false; return; }
    this.air = air; this.stale = false;
    const { k, home, boat } = this, up = home.y + LIFT;
    boat.visible = k > 0; this.ship.fittings.pinnace.visible = !boat.visible;
    boat.position.set(home.x, k < 0.7 ? home.y + LIFT * part(k, 0, 0.3) : up + (AFLOAT - up) * part(k, 0.7, 1), home.z + (OUT - home.z) * part(k, 0.32, 0.68));
    const R = this.ropes, B = this.blocks, g = this.ship.rigging, { fore, main } = this.ship.rig.masts; R.begin(); B.begin();
    if (k > 0) for (const [mast, e] of [[main, -1], [fore, 1]]) {
      const ring = boat.position.clone().add(V(e * BOATS.pinnace.L * 0.36, 0.1, 0)), hook = ring.clone().add(V(0, 0.75, 0)), yard = mast.yards.course, arm = V(0, -yard.r * 0.6, -yard.L * 0.4).applyMatrix4(yard.group.matrixWorld).applyMatrix4(this.ship.rig.group.matrixWorld.clone().invert());
      for (const s of [1, -1]) R.add(hook, boat.position.clone().add(V(e * BOATS.pinnace.L * 0.36, -0.2, s * 0.55)), 0.022); // slings
      for (const head of [g.L(mast, V(e * -0.15, mast.h.topY - 0.3, -mast.r.lower - 0.14)), arm]) {
        for (const o of [-0.05, 0.05]) R.add(head.clone().add(V(o, 0, 0)), hook.clone().add(V(o, 0, 0)), 0.018);
        B.add(head, hook, 0.3, 1.2); B.add(hook, head, 0.3, 1.2);
      }
    }
    if (air) { const [a, b] = g.stayLines['main stay']; for (const w of WINDSAILS) R.tag = 'windsail line', R.add(V(w.x, WINDSAIL_TOP, w.z), a.clone().lerp(b, (w.x - a.x) / (b.x - a.x)), 0.018); }
    R.end(); B.end(); this.drawn = R.n;
  }
}
