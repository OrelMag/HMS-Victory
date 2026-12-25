// Captain Hardy, whom you steer, the gulls round the masts, and the men aloft. (The rest of the crew: crew.js.)
import * as THREE from 'three';
import { copies, single, surface } from './models.js';
import { reach } from './climb.js';
import { rng } from './textures.js';

// The skeleton: hips, knees, shoulders and elbows as pivots. make(part) fills in what hangs on each.
function skeleton(make) {
  const left = (s, part) => (s < 0 ? `${part}_l` : part);
  const root = new THREE.Group(), joints = { hips: [], knees: [], shoulders: [], elbows: [] };
  const hung = (parent, list, x, y, z, part) => {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const p = make(part);
    if (p) g.add(p);
    parent.add(g);
    list.push(g);
    return g;
  };
  const b = make('body');
  if (b) { b.position.y = 0.92; root.add(b); }
  const hips = new THREE.Group(); root.add(hips); // (they may turn to where he walks while he looks elsewhere)
  for (const s of [1, -1]) {
    hung(hung(root, joints.shoulders, 0, 1.375, s * 0.2, 'uarm'), joints.elbows, 0, -0.28, 0, left(s, 'farm'));
    hung(hung(hips, joints.hips, 0, 0.9, s * 0.092, 'thigh'), joints.knees, 0, -0.415, 0, 'shin');
  }
  return { root, joints, hips };
}

// Walk cycle: phase in radians, amp 0 (standing) to about 0.75 (running).
export function stride(j, phase, amp) {
  for (const i of [0, 1]) {
    const a = phase + i * Math.PI, sw = Math.sin(a);
    j.hips[i].rotation.z = sw * amp;
    j.knees[i].rotation.z = -Math.max(0, Math.cos(a)) * amp * 1.5 - 0.04;
    j.shoulders[i].rotation.z = -sw * amp * 0.8;
    j.elbows[i].rotation.z = 0.18 + amp * 0.7 + Math.max(0, -sw) * amp * 0.4;
  }
}

// After stride(): his pelvis is lowered by drop (the caller lowers the figure), and his feet stay where they are; tuck draws them up in a jump.
export function squat(j, drop, tuck = 0) {
  for (const i of [0, 1]) {
    if (drop + tuck < 1e-3) { j.ankles[i].rotation.z = 0; continue; }
    const h = j.hips[i].rotation.z, k = h + j.knees[i].rotation.z, f = 0.415 * Math.sin(h) + 0.4 * Math.sin(k), d = 0.415 * Math.cos(h) + 0.4 * Math.cos(k) - drop - tuck;
    const [t, a, fold] = reach(f, Math.max(0.16, d), 0.415, 0.4); j.hips[i].rotation.z = t + a; j.knees[i].rotation.z = -fold; j.ankles[i].rotation.z = fold - t - a;
  }
}

// One figure made of ordinary meshes: the man you are. kit: how he is dressed (blender/libs/people.py).
export function buildFigure(kit = 'captain') {
  const mat = surface('figure');
  const part = (name) => {
    const m = new THREE.InstancedMesh(single(`w_${kit}_${name}`).geometry, mat, 1);
    m.setMatrixAt(0, new THREE.Matrix4());
    m.setColorAt(0, new THREE.Color('#2f4c86'));
    m.castShadow = m.receiveShadow = true;
    m.frustumCulled = false;
    return m;
  };
  const { root, joints, hips } = skeleton(part);
  // His feet turn at the ankle, to stand flat on a tread; and he keeps his hat on.
  joints.ankles = joints.knees.map((k) => { const ankle = new THREE.Group(); ankle.position.y = -0.4; ankle.add(part('foot')); k.add(ankle); return ankle; });
  const head = part('head'); head.position.set(0.01, 1.495, 0); root.add(head);
  Object.assign(root.userData, { joints, hips, head });
  // Seen through his own eyes his head is not drawn, but it still casts its shadow with the rest of him.
  root.userData.headless = (on) => { head.count = on ? 0 : 1; };
  head.onBeforeShadow = () => { head.userData.n = head.count; head.count = 1; }; head.onAfterShadow = () => { head.count = head.userData.n; };
  return root;
}

// Gulls wheeling round the ship.
export class Gulls {
  constructor(scene, n = 16) {
    const r = rng(9), blank = (k) => Array.from({ length: k }, () => new THREE.Matrix4());
    this.birds = Array.from({ length: n }, (_, i) => ({ R: 14 + r() * 42, h: 6 + r() * 44, x: (r() - 0.6) * 36, w: (0.14 + r() * 0.12) * (i % 2 ? 1 : -1), p: r() * 6.28, f: 5 + r() * 3, s: 1 + r() * 0.35 }));
    this.body = copies('gull_body', blank(n), { cull: false });
    this.wing = copies('gull_wing', blank(n * 2), { cull: false });
    for (const m of [this.body, this.wing]) scene.add(m);
    this.o = new THREE.Object3D(); this.o.rotation.order = 'YXZ';
    this.k = new THREE.Object3D(); this.o.add(this.k);
  }
  update(t, night) {
    this.body.visible = this.wing.visible = night < 0.9;
    if (night >= 0.9) return;
    const o = this.o, k = this.k;
    this.birds.forEach((b, i) => {
      const a = b.p + t * b.w, R = b.R * (1 + 0.15 * Math.sin(a * 2.3 + b.p));
      o.position.set(b.x + Math.cos(a) * R, b.h + Math.sin(t * 0.35 + b.p) * 2.2, Math.sin(a) * R);
      o.rotation.set(-0.35 * Math.sign(b.w), Math.atan2(-Math.cos(a) * b.w, -Math.sin(a) * b.w), 0.05 * Math.sin(t + b.p));
      o.scale.setScalar(b.s);
      const glide = Math.max(0, Math.sin(t * 0.5 + b.p * 3));
      const flap = 0.12 + Math.sin(t * b.f + b.p) * 0.55 * glide;
      k.rotation.set(0, 0, 0); k.scale.set(1, 1, 1); o.updateMatrixWorld(true);
      this.body.setMatrixAt(i, o.matrixWorld);
      k.rotation.set(-flap, 0, 0); k.updateMatrixWorld(true); this.wing.setMatrixAt(i * 2, k.matrixWorld);
      // The port wing: the same one turned over (a half turn, so it is not mirrored inside out).
      k.rotation.set(Math.PI + flap, 0, 0); k.updateMatrixWorld(true); this.wing.setMatrixAt(i * 2 + 1, k.matrixWorld);
    });
    this.body.instanceMatrix.needsUpdate = this.wing.instanceMatrix.needsUpdate = true;
  }
}

// Men aloft: lookouts in the tops, hands on the shrouds, and topmen who lie out on a yard only while
// its sail is being made, reefed or furled. Returns those parties: [{ kind, group }].
export function menAloft(rig, rigging) {
  const r = rng(12), tint = () => new THREE.Color(['#efe8d6', '#9fb2c6', '#c98f7a', '#d8cfb8', '#2c3f66'][Math.floor(r() * 5)]);
  const put = (parent, name, list) => {
    if (!list.length) return null;
    const m = copies(name, list, { material: surface('alive'), colors: list.map(tint) });
    parent.add(m); return m;
  };
  const parties = [], standing = []; // standing: those there all the time, or by daylight only
  const M = (x, y, z, ry) => new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z);
  // Topmen on the footropes of the upper yards, facing forward over the spar.
  for (const mast of Object.values(rig.masts)) {
    for (const y of Object.values(mast.yards)) {
      if (y.name === 'royal' || (y.name === 'course' && mast.name === 'mizzen')) continue;
      const list = { m_yard1: [], m_yard2: [] };
      for (const z of y.name === 'topsail' ? [-0.3, -0.21, 0.24, 0.33] : [-0.22, 0.26]) {
        const zz = z * y.L, t = zz / (y.L * 0.47);
        // Feet on the footrope: the yard is at the height of his waist.
        const foot = -y.r - 0.9 * (1 - t * t) - 0.15;
        list[r() < 0.5 ? 'm_yard1' : 'm_yard2'].push(M(-0.36, Math.min(foot, -0.85), zz, 0));
      }
      const group = new THREE.Group();
      group.visible = false;
      y.group.add(group);
      parties.push({ kind: y.name, group, until: -1, men: list.m_yard1.length + list.m_yard2.length });
      for (const [n, l] of Object.entries(list)) put(group, n, l);
    }
    // A lookout in each top.
    const h = mast.h;
    standing.push(put(mast.group, 'm_aloft1', [M(h.topLen * 0.3, h.topY + 0.28, h.topW * 0.2, 0.3)]));
    standing.push(put(mast.group, 'm_aloft2', [M(-h.topLen * 0.36, h.topY + 0.28, -h.topW * 0.18, 2)]));
  }
  // Climbers on the lower shrouds, leaning in along the ratlines.
  const climb = { m_climb: [], m_climb2: [] };
  const up = new THREE.Vector3(0, 1, 0);
  for (const [name, f, side, k] of [['main', 0.35, 1, 3], ['main', 0.6, -1, 4], ['fore', 0.45, 1, 3], ['fore', 0.25, -1, 2], ['mizzen', 0.4, 1, 2]]) {
    const lower = rigging.colliders[name].lower, half = lower.length / 2;
    const [a, b] = lower[(side > 0 ? 0 : half) + k];
    const p = a.clone().lerp(b, f), y = b.clone().sub(a).normalize(), z = new THREE.Vector3(1, 0, 0).addScaledVector(y, -y.x).normalize(), x = new THREE.Vector3().crossVectors(y, z);
    if (x.z * side > 0) { x.negate(); z.negate(); } // face inboard, body outside the shrouds
    const m = new THREE.Matrix4().makeBasis(x, y, z).setPosition(p.addScaledVector(x, -0.2));
    climb[r() < 0.5 ? 'm_climb' : 'm_climb2'].push(m);
  }
  for (const [n, l] of Object.entries(climb)) standing.push(put(rig.group, n, l));
  return { parties, standing: standing.filter(Boolean) };
}
