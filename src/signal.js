// Nelson's signal before Trafalgar, "England expects that every man will do his duty", in the numbers of Popham's code: twelve hoists,
// one after another, with the telegraph flag kept up beside them until the message ends.
// The hoists, and the colours of the numeral flags from the change of November 1803 to 1810, are those of W. G. Perrin, British Flags
// (1922), plate XIII and note 389 (drawn in signalTexture() in textures.js). Uncertain: which mast she used (the mizzen here), and which way
// the diagonal of the telegraph flag ran.
import * as THREE from 'three';
import { Flag } from './flags.js';
import { signalTexture } from './textures.js';
import { mats } from './materials.js';
import { Ropes } from './rigging.js';
import { railTop, halfBreadth } from './config.js';

export const HOISTS = [['253', 'England'], ['269', 'expects'], ['863', 'that'], ['261', 'every'], ['471', 'man'], ['958', 'will'], ['2s0', 'do'], ['370', 'his'],
  ['4', 'd'], ['21', 'u'], ['19', 't'], ['24', 'y']]; // s: the substitute, which repeats the flag above it. (In the code u stands before v, and i does for j.)
const EACH = 2.9, W = 3.3, H = 2.5, GAP = 0.35; // seconds to a hoist; metres
export const MESSAGE = HOISTS.length * EACH + 3;
const ease = (t) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };

export class Signal {
  constructor(ship) {
    this.ship = ship; this.on = false; this.t = 0;
    this.flags = [0, 1, 2].map(() => new Flag('signal', [W, H], ship.body, signalTexture('0')));
    this.telegraph = new Flag('telegraph', [W, H], ship.body, signalTexture('telegraph'));
    this.ropes = new Ropes(ship.body, mats().ropeLight, 4); this.maps = {}; this.ropes.mesh.userData.part = 'signalHalyard';
    this.show(false);
  }
  show(on) { this.on = on; this.t = 0; for (const f of [...this.flags, this.telegraph]) f.mesh.visible = false; this.ropes.mesh.visible = on; }
  // The word now flying, for the caption.
  get word() { const i = Math.floor(this.t / EACH); return this.on && HOISTS[i] ? { i, code: HOISTS[i][0].replace('s', '2'), word: HOISTS[i][1] } : null; }

  // head: the mizzen masthead; dir: where the flags stream; high: the same for the telegraph flag, which lies along the topgallant sail. The halyards come down to the rail on that side, clear of the sails.
  update(dt, head, dir, high) {
    if (!this.on) return;
    this.t = (this.t + dt) % MESSAGE;
    const s = Math.sign(dir.z) || 1, x = -28.7, foot = new THREE.Vector3(x, railTop(x) + 0.1, s * (halfBreadth(x, railTop(x)) - 0.15)), x2 = x - 0.6, foot2 = new THREE.Vector3(x2, railTop(x2) + 0.1, s * (halfBreadth(x2, railTop(x2)) - 0.15)), i = Math.floor(this.t / EACH), hoist = HOISTS[i]?.[0] ?? '', k = (this.t - i * EACH) / EACH;
    const L = head.distanceTo(foot), down = foot.clone().sub(head).divideScalar(L), up = Math.min(ease(k / 0.22), ease((1 - k) / 0.12)); // run up, and hauled down
    this.flags.forEach((f, n) => {
      f.mesh.visible = n < hoist.length; if (!f.mesh.visible) return;
      f.mesh.material.map = this.maps[hoist[n]] ??= signalTexture(hoist[n]);
      const at = Math.min(L - H - 0.1, L * (0.36 + 0.56 * (1 - up)) + n * (H + GAP)); f.place([head.clone().addScaledVector(down, at), foot], dir); // toggled to the halyard
    });
    this.telegraph.mesh.visible = !!hoist;
    this.telegraph.place([head.clone().lerp(foot2, 0.2), foot2], high);
    const R = this.ropes; R.begin(); R.add(head, foot, 0.012); R.add(head, foot2, 0.012); R.end();
  }
}
