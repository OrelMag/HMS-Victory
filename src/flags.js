// Flags of bunting: the white ensign, Nelson's flag as Vice-Admiral of the White at the fore, the unions and the jack, the signals, and the
// colours of the other ships. (No commissioning pendant: an admiral's flag takes its place.)
// Sizes after W. G. Perrin, British Flags (1922): a flag was reckoned in breadths of about 10 inches, with half a yard of fly to each.
import * as THREE from 'three';
import { flagTexture } from './textures.js';

export const BREADTH = 0.254;
const byBreadths = (n) => [n * 0.4572, n * BREADTH]; // fly, hoist (m)
// Perrin gives 26 breadths for a first rate about 1700, up to 34 in 1742, then a gradual reduction (22 at the most today): 24 is judged, as is the
// admiral's flag. The union is the one Spartiate flew at Trafalgar, 91 1/3 by 138 1/2 inches; the jack is taken to be the same.
export const SIZES = { ensign: byBreadths(24), admiral: byBreadths(10), union: [3.52, 2.32] };

const NU = 24, NV = 8;
const now = { t: 0, wind: 1 };
let made = 0;
const a = new THREE.Vector3(), b = new THREE.Vector3();

export class Flag {
  constructor(kind, [w, h], parent, map = flagTexture(kind, w, h)) {
    this.w = w; this.h = h; this.phase = made++ * 1.7;
    const g = this.geo = new THREE.PlaneGeometry(w, h, NU, NV);
    this.mesh = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map, side: THREE.DoubleSide, roughness: 0.9 }));
    this.mesh.name = `flag_${kind}`;
    this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.mesh.frustumCulled = false;
    parent?.add(this.mesh);
  }

  // Fly it from the halyard that runs along the points `line`, its head at the first, streaming toward dir (level). The cloth keeps its length:
  // each bit of the fly heads a little to one side or the other as the waves run out along it, and the less wind, the lower it hangs.
  place(line, dir) {
    const P = this.geo.attributes.position, { t, wind } = now, ds = this.w / NU, sag = 0.05 + 0.75 * (1 - wind) ** 1.3, level = ds * Math.cos(sag), drop = ds * Math.sin(sag);
    const L = Math.hypot(dir.x, dir.z) || 1, dx = dir.x / L, dz = dir.z / L, swing = 0.3 + 0.35 * wind, rate = 2 + 4 * wind;
    for (let j = 0, k = 0; j <= NV; j++) {
      const p = along(line, this.h * j / NV);
      for (let i = 0; i <= NU; i++, k++) {
        P.setXYZ(k, p.x, p.y, p.z);
        const f = (i + 0.5) / NU, q = swing * Math.min(1, f * 3) * (Math.sin(f * 8.2 - t * rate + j * 0.09 + this.phase) + 0.3 * Math.sin(f * 15 - t * rate * 1.7 - j * 0.16)), c = Math.cos(q) * level, s = Math.sin(q) * level;
        p.x += c * dx - s * dz; p.z += c * dz + s * dx; p.y -= drop;
      }
    }
    P.needsUpdate = true;
    this.geo.computeVertexNormals();
  }

  static update(t, wind) { now.t = t; now.wind = wind; }
}

// The point this far along a line of points (and on beyond its end).
function along(line, d) {
  for (let i = 1; ; i++) {
    a.copy(line[i - 1]); b.copy(line[i]).sub(a); const L = b.length();
    if (d <= L || i === line.length - 1) return new THREE.Vector3().copy(a).addScaledVector(b, d / L);
    d -= L;
  }
}
