// Captain Hardy, whom you steer, the gulls round the masts, and the men aloft. (The rest of the crew: crew.js.)
import * as THREE from 'three';
import { copies, men } from './models.js';
import { rows, looks, bone, setBone, finish, ZONE } from './skin.js';
import { drawn, draw, gait, pose, poseOf, work, still, UA, N } from './pose.js';
import { reach } from './climb.js';
import { rng } from './textures.js';

// The skeleton of the player: hips, knees, shoulders, elbows and ankles as pivots, which walking, climbing and crouching turn (sailor.js, climb.js).
function skeleton() {
  const root = new THREE.Group(), joints = { hips: [], knees: [], shoulders: [], elbows: [], ankles: [] };
  const hung = (parent, list, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); list.push(g); return g; };
  const hips = new THREE.Group(), chest = new THREE.Group(); root.add(hips, chest); // (the hips may turn to where he walks while he looks elsewhere)
  for (const s of [1, -1]) {
    hung(hung(chest, joints.shoulders, 0, 1.365, s * 0.182), joints.elbows, 0, -UA, 0);
    hung(hung(hung(hips, joints.hips, 0, 0.89, s * 0.092), joints.knees, 0, -0.415, 0), joints.ankles, 0, -0.4, 0);
  }
  joints.chest = chest; return { root, joints, hips, chest };
}

// Walk cycle: phase in radians, amp 0 (standing) to about 0.75 (running): the crew's own gait (pose.js), as turns of his joints. J.bob: how far his hips
// sink with it, which the caller takes off his height.
const TIGH = 0.415, SHIN = 0.4;
export function stride(j, phase, amp) {
  const G = gait(phase, Math.max(amp, 1e-3)), k = Math.min(1, amp / 0.24), c = Math.cos(2 * Math.PI * G.u), m = Math.min(1.5, amp / 0.42); j.bob = -G.drop * k; j.tip ??= [0, 0];
  for (const i of [0, 1]) {
    const [x, y, tip] = G.feet[i], [t, a, fold] = reach(x * k, 0.89 + j.bob - (0.07 + (y - 0.07) * k), TIGH, SHIN), v = -Math.cos(2 * Math.PI * (G.u + i * 0.5 - 0.03)) * k;
    j.hips[i].rotation.z = t + a; j.knees[i].rotation.z = -fold; j.tip[i] = tip * k; j.ankles[i].rotation.z = fold - t - a - j.tip[i];
    j.shoulders[i].rotation.z = 0.36 * m * v + 0.04; j.elbows[i].rotation.z = 0.2 + 0.18 * m * (0.5 + 0.5 * v) + 0.95 * G.run * k;
  }
  j.chest.rotation.y = -0.09 * m * c * k; j.sway = 0.13 * m * c * k;
}

// After stride(): his pelvis is lowered by drop (the caller lowers the figure), and his feet stay where they are; tuck draws them up in a jump.
export function squat(j, drop, tuck = 0) {
  if (drop + tuck < 1e-3) return;
  for (const i of [0, 1]) {
    const h = j.hips[i].rotation.z, k = h + j.knees[i].rotation.z, f = TIGH * Math.sin(h) + SHIN * Math.sin(k), d = TIGH * Math.cos(h) + SHIN * Math.cos(k) - drop - tuck;
    const [t, a, fold] = reach(f, Math.max(0.16, d), TIGH, SHIN); j.hips[i].rotation.z = t + a; j.knees[i].rotation.z = -fold; j.ankles[i].rotation.z = fold - t - a - (j.tip?.[i] ?? 0);
  }
}

// The man you are: one body, bent as his skeleton stands. kit: how he is dressed (blender/libs/people.py).
export function buildFigure(kit = 'captain') {
  drawn(); const { root, joints, hips, chest } = skeleton(), { body, head } = men(kit, 1, 'solo'), R = rows.solo, row = R.take(), M = new THREE.Matrix4(), L = looks(0, kit, 'captain'); L[19] = ZONE.sat; R.look(row, L);
  for (const m of [body, head]) { m.setMatrixAt(0, M); m.setColorAt(0, new THREE.Color('#2f4c86')); m.geometry.attributes.aRow.array[0] = row; root.add(m); }
  const set = (k, o, y = 0) => { const e = M.elements; setBone(k, e[0], e[1], e[2], e[4], e[5], e[6], e[8], e[9], e[10], e[12] + y * e[4], e[13] + y * e[5], e[14] + y * e[6]); };
  const under = (o) => { M.copy(o.matrix); for (let p = o.parent; p !== root; p = p.parent) M.premultiply(p.matrix); return M; }, grip = [0.15, 0.15];
  // Called whenever his joints have been turned. grip: how far his hands are closed.
  root.userData.bend = (g = 0.15) => {
    for (const o of [hips, chest, ...joints.hips, ...joints.knees, ...joints.ankles, ...joints.shoulders, ...joints.elbows]) o.updateMatrix();
    under(hips); set(bone.pelvis, hips, 0.92); under(chest); set(bone.chest, chest, 0.92); set(bone.head, chest, 1.495);
    for (const i of [0, 1]) for (const [b, j] of [['uarm', 'shoulders'], ['farm', 'elbows'], ['thigh', 'hips'], ['shin', 'knees'], ['foot', 'ankles']]) { under(joints[j][i]); set(bone[b](i), joints[j][i]); }
    grip[0] = grip[1] = g; finish(R.data, R.bones(row), grip); R.changed();
  };
  root.userData.bend(); Object.assign(root.userData, { joints, hips, chest, head });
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
    const kit = poseOf(name).kit, g = new THREE.Group(), parts = Object.values(men(kit, list.length, 'solo', 1)), R = rows.solo, first = R.take(list.length), P = new Float32Array(N), T = still(); g.name = name; g.count = list.length;
    list.forEach((M, i) => { const c = tint(); R.look(first + i, looks(900 + first + i, kit)); for (const m of parts) { m.setMatrixAt(i, M); m.setColorAt(i, c); m.geometry.attributes.aRow.array[i] = first + i; } });
    for (const m of parts) { m.name = name; m.userData.mates = parts; m.raycast = () => {}; g.add(m); }
    // A line of sight meets him as he hangs there, not as he was drawn: near enough, a stout line from his knees to his crown.
    const Q = pose(name), foot = new THREE.Vector3(Q[0] * 0.5, 0.35, 0), crown = new THREE.Vector3(Q[0] + 0.7 * Math.sin(Q[3]), Q[1] + 0.7 * Math.cos(Q[3]), 0);
    parts[0].raycast = (ray, hits) => list.forEach((M, i) => {
      const W = M.clone().premultiply(parts[0].matrixWorld), on = new THREE.Vector3(), d2 = ray.ray.distanceSqToSegment(foot.clone().applyMatrix4(W), crown.clone().applyMatrix4(W), on), distance = on.distanceTo(ray.ray.origin); if (d2 > 0.05 || distance < ray.near || distance > ray.far) return;
      hits.push({ distance, point: on.clone(), object: parts[0], instanceId: i, faceIndex: 0, face: { a: 0, b: 0, c: 0, normal: ray.ray.direction.clone().negate().transformDirection(W.invert()) } });
    });
    // They breathe, shift their weight and look about them.
    const live = (t) => { list.forEach((_, i) => { P.set(pose(name)); work(name, P, T, t + (first + i) * 7.3); draw(P, null, R.data, R.bones(first + i)); }); R.changed(); };
    live(0); aloft.push([g, live]); parent.add(g); return g;
  };
  const aloft = [], parties = [], standing = []; // standing: those there all the time, or by daylight only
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
  let turn = 0;
  const update = (t) => { for (let k = 0; k < aloft.length; k++) { const [g, live] = aloft[turn = (turn + 1) % aloft.length]; let on = true; for (let o = g; o; o = o.parent) if (!o.visible) { on = false; break; } if (on) return live(t); } }; // one party a frame: they are far off
  return { parties, standing: standing.filter(Boolean), update };
}
