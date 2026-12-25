// Ropes in men's hands: from whatever a rope is made fast to, through both fists of the man who hauls on it and down to the
// deck behind him. A post in the layout says what its man has hold of (lead):
//   { to: Vector3 }          a pin, a cleat or a block that does not move
//   { after: post, to }      he tails on behind another man, to the same rope
//   { gun: port, on: 'tackle' | 'lock' }   the side tackle of a gun, or the lanyard of its lock: these go with the gun as she recoils
import * as THREE from 'three';
import { mats } from './materials.js';
import { Ropes } from './rigging.js';
import { floor } from './stage.js';

const V = () => new THREE.Vector3(), THICK = 0.013, CORD = 0.006;

export class Leads {
  constructor(parent, posts) {
    this.posts = posts.filter((p) => p.lead);
    this.ropes = new Ropes(parent, mats().ropeLight, this.posts.length * 9);
    this.ropes.mesh.userData.part = 'handRope';
    this.held = new Map(this.posts.map((p) => [p, { here: false, tip: [V(), V()], back: V(), m: null }]));
    this.a = V(); this.b = V();
  }
  begin() { for (const h of this.held.values()) h.here = false; }
  // A man is drawn at his post: e, the matrix he stands in; tips, the middle of his fists in his own axes.
  man(m, e, tips) {
    const h = this.held.get(m.hold?.p); if (!h || m.go) return;
    h.here = true; h.m = m; h.tip.forEach((t, i) => t.set(...tips[i]).applyMatrix4(e)); h.back.set(-0.55, 0, 0.3).applyMatrix4(e);
  }
  // Where the rope comes from, as it is now.
  from(p, guns, out) {
    const L = p.lead, ahead = L.after && this.held.get(L.after);
    if (ahead?.here) return out.copy(ahead.rear);
    return L.gun ? guns[L.on](L.gun, out, this.held.get(p).tip[0]) : out.copy(L.to);
  }
  end(guns) {
    const R = this.ropes, { a, b } = this; R.begin();
    for (const p of this.posts) { // (whoever is nearer to where it is made fast comes first in the list)
      const h = this.held.get(p); if (!h.here) continue;
      this.from(p, guns, a);
      if (p.lead.on === 'lock') { R.addSag(a, h.tip[0], CORD, 0.05, 5); continue; }
      const [near, far] = h.tip[0].distanceToSquared(a) < h.tip[1].distanceToSquared(a) ? h.tip : [h.tip[1], h.tip[0]]; h.rear = far;
      R.add(a, near, THICK); R.add(near, far, THICK);
      if (this.posts.some((q) => q.lead.after === p && this.held.get(q).here)) continue; // the next man has it
      // Its end hangs from his hand and runs out along the deck: a curve that starts straight down.
      const y = floor(p.level, h.back.x, h.back.z) + THICK; a.copy(far);
      for (let i = 1; i <= 7; i++) { const u = i / 7, v = 1 - u; b.set(v * v * far.x + 2 * u * v * (far.x * 0.75 + h.back.x * 0.25) + u * u * h.back.x, v ** 3 * far.y + (1 - v ** 3) * y, v * v * far.z + 2 * u * v * (far.z * 0.75 + h.back.z * 0.25) + u * u * h.back.z); R.add(a, b, THICK); a.copy(b); }
    }
    R.end();
  }
}
