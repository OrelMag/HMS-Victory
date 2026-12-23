// Articulated people (the sailor you steer, and crew who stroll about) and the gulls round the masts.
import * as THREE from 'three';
import { copies, single, surface } from './models.js';
import { floor } from './stage.js';
import { rng } from './textures.js';
import { JACKETS } from './stock.js';
import { Climb } from './climb.js';

const PARTS = ['body', 'uarm', 'uarm', 'farm', 'farm', 'thigh', 'thigh', 'shin', 'shin'];

// The skeleton: hips, knees, shoulders and elbows as pivots. make(part) fills in what hangs on each.
function skeleton(make) {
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
  if (b) root.add(b);
  for (const s of [1, -1]) {
    hung(hung(root, joints.shoulders, 0, 1.375, s * 0.2, 'uarm'), joints.elbows, 0, -0.28, 0, 'farm');
    hung(hung(root, joints.hips, 0, 0.9, s * 0.092, 'thigh'), joints.knees, 0, -0.415, 0, 'shin');
  }
  return { root, joints };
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

// One figure made of ordinary meshes (the sailor under your command).
export function buildFigure() {
  const mat = surface('figure');
  const { root, joints } = skeleton((part) => {
    const m = new THREE.InstancedMesh(single(`w_sailor_${part}`).geometry, mat, 1);
    m.setMatrixAt(0, new THREE.Matrix4());
    m.setColorAt(0, new THREE.Color('#2f4c86'));
    m.castShadow = m.receiveShadow = true;
    m.frustumCulled = false;
    return m;
  });
  // His feet turn at the ankle, to stand flat on a tread: they are cut from the shins (the ankle itself goes with both).
  joints.ankles = joints.knees.map((k) => {
    const shin = k.children[0], g = shin.geometry, P = g.attributes.position, I = g.index.array, leg = [], foot = [];
    for (let t = 0; t < I.length; t += 3) { const q = [I[t], I[t + 1], I[t + 2]], y = q.reduce((a, i) => a + P.getY(i), 0) / 3, bone = y < -0.3 && q.every((i) => Math.hypot(P.getX(i), P.getZ(i)) < 0.04); if (y < -0.385 || bone) foot.push(...q); if (y >= -0.385 || bone) leg.push(...q); }
    const part = (idx) => { const q = new THREE.BufferGeometry(); for (const [n, a] of Object.entries(g.attributes)) q.setAttribute(n, a); q.setIndex(idx); q.boundingSphere = g.boundingSphere; q.boundingBox = g.boundingBox; return q; };
    const m = new THREE.InstancedMesh(part(foot), mat, 1), ankle = new THREE.Group();
    m.setMatrixAt(0, new THREE.Matrix4()); m.setColorAt(0, new THREE.Color('#2f4c86')); m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
    shin.geometry = part(leg); ankle.position.y = -0.4; m.position.y = 0.4; ankle.add(m); k.add(ankle);
    return ankle;
  });
  root.userData.joints = joints;
  return root;
}

// Crew who walk about: each picks a spot on his deck in plain view, strolls there, and stops a while. Now and
// then a hand goes up or down a ladder he can see, to the deck next to his own, and later comes back.
const LEVELS = ['hold', 'orlop', 'lower', 'middle', 'upper', 'qd', 'poop'];
export class Strollers {
  constructor(parent, map) {
    this.map = map;
    const r = this.r = rng(74);
    const where = [['qd', 'officer'], ['qd', 'marine'], ['qd', 'sailor'], ['qd', 'sailor'], ['qd', 'sailor'], ['poop', 'officer'], ['poop', 'sailor'], ['upper', 'sailor'], ['upper', 'sailor'], ['upper', 'marine'], ['upper', 'sailor'],
      ['middle', 'sailor'], ['middle', 'sailor'], ['middle', 'sailor'], ['middle', 'officer'], ['lower', 'sailor'], ['lower', 'sailor'], ['lower', 'sailor'], ['lower', 'sailor'], ['orlop', 'sailor'], ['orlop', 'sailor'], ['hold', 'sailor']];
    this.men = where.map(([level, kind]) => ({ level, kind, x: 0, z: 0, ry: r() * 6, phase: r() * 6, wait: r() * 3, amp: 0, placed: false, speed: 0.75 + r() * 0.35, color: JACKETS[Math.floor(r() * JACKETS.length)] }));
    for (const m of this.men) m.home = m.level;
    for (const m of this.men) m.first = this.men.find((q) => q.level === m.level) === m;
    this.kinds = {};
    for (const kind of ['sailor', 'officer', 'marine']) {
      const men = this.men.filter((m) => m.kind === kind);
      const blank = (n) => Array.from({ length: n }, () => new THREE.Matrix4());
      const mk = (part, n) => { const m = copies(`w_${kind}_${part}`, blank(men.length * n), { cull: false, material: surface('figure'), colors: men.flatMap((q) => Array(n).fill(q.color)) }); parent.add(m); return m; };
      const { root, joints } = skeleton(() => new THREE.Object3D());
      this.kinds[kind] = { men, root, joints, mesh: { body: mk('body', 1), uarm: mk('uarm', 2), farm: mk('farm', 2), thigh: mk('thigh', 2), shin: mk('shin', 2) } };
    }
    this.version = -1;
  }

  clearLine(level, x0, z0, x1, z1) {
    const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.12);
    for (let i = 0; i <= n; i++) if (!this.map.free(level, x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n)) return false;
    return true;
  }

  // A ladder in plain view that would take him to his own deck or the next, with nobody on it.
  ladder(m) {
    const at = LEVELS.indexOf(m.home), found = [];
    this.map.portals.forEach((p, i) => {
      for (const up of [true, false]) {
        if ((up ? p.lo : p.hi) !== m.level || Math.abs(LEVELS.indexOf(up ? p.hi : p.lo) - at) > 1 || this.busy(i)) continue;
        const e = up ? p.foot : p.top;
        if (Math.hypot(e.x - m.x, e.z - m.z) < 9 && this.clearLine(m.level, m.x, m.z, e.x, e.z)) found.push({ i, p, up, x: e.x, z: e.z });
      }
    });
    return found[Math.floor(this.r() * found.length)];
  }
  // Somebody is on ladder i or on his way to it (or the sailor you steer stands by it).
  busy(i) {
    const p = this.map.portals[i], S = this.sailor;
    return this.men.some((m) => m.on?.i === i || m.to?.i === i) || (!!S && (S.climb?.f === p || [[p.lo, p.foot], [p.hi, p.top]].some(([l, e]) => S.level === l && Math.hypot(S.x - e.x, S.z - e.z) < 1.5)));
  }

  place(m) {
    for (let k = 0; k < 400; k++) {
      const x = -26 + this.r() * 51, z = (this.r() - 0.5) * 12;
      if (this.map.free(m.level, x, z) && this.clearLine(m.level, x - 0.6, z, x + 0.6, z)) { m.x = x; m.z = z; m.placed = true; m.to = null; return; }
    }
    m.placed = false;
  }

  update(dt, shown) {
    if (this.map.version !== this.version) {
      this.version = this.map.version;
      for (const m of this.men) if (!m.on && (!m.placed || !this.map.free(m.level, m.x, m.z))) this.place(m);
    }
    const zero = new THREE.Matrix4().makeScale(0, 0, 0);
    for (const K of Object.values(this.kinds)) {
      K.men.forEach((m, i) => {
        // After dark the watch below has turned in; one man a deck is left about.
        // On the tour nobody walks through the visitor's head.
        const near = this.eye && Math.hypot(this.eye.x - m.x, this.eye.z - m.z) < 0.9 && Math.abs(this.eye.y - floor(m.level, m.x, m.z) - 1) < 1.2;
        const on = m.placed && !near && (shown(m.level) || (m.on && shown(m.on.next))) && (this.below !== false || ['qd', 'poop'].includes(m.level) || m.first);
        if (m.on && !on) { m.level = m.on.next; m.x = m.on.climb.end.x; m.z = m.on.climb.end.z; m.on = null; } // out of sight he is simply there
        if (m.on) {
          const c = m.on.climb, q = c.move(dt * 0.85, false, K.joints, m.ry);
          m.ry = q.yaw; m.x = q.x; m.z = q.z;
          K.root.position.set(q.x, q.y, q.z); K.root.rotation.y = q.yaw; K.root.updateMatrixWorld(true);
          if (c.done) { m.level = m.on.next; m.x = c.end.x; m.z = c.end.z; m.on = null; m.wait = 0; m.amp = 0; }
        } else if (on) {
          let walking = false;
          if (m.to) {
            const dx = m.to.x - m.x, dz = m.to.z - m.z, d = Math.hypot(dx, dz);
            if (d < 0.1 && m.to.p) {
              const { i, p, up } = m.to, climb = new Climb(p, up, { x: m.x, y: floor(m.level, m.x, m.z), z: m.z });
              climb.t = 1; // (the joints are shared: he takes his pose at once)
              m.on = { i, climb, next: up ? p.hi : p.lo }; m.to = null;
            } else if (d < 0.1) { m.to = null; m.wait = 1.5 + this.r() * 5; }
            else {
              const st = Math.min(d, m.speed * dt), want = Math.atan2(-dz, dx), turn = Math.atan2(Math.sin(want - m.ry), Math.cos(want - m.ry));
              m.ry += turn * Math.min(1, dt * 5);
              if (Math.abs(turn) < 0.9) { m.x += dx / d * st; m.z += dz / d * st; walking = true; }
            }
          } else if ((m.wait -= dt) < 0) {
            m.wait = 0.4;
            const way = m.kind !== 'marine' && this.below !== false && this.r() < 0.1 ? this.ladder(m) : null;
            const a = this.r() * 6.28, d = 1.5 + this.r() * 7, x = m.x + Math.cos(a) * d, z = m.z + Math.sin(a) * d * 0.6;
            m.to = way ?? (this.clearLine(m.level, m.x, m.z, x, z) ? { x, z } : null);
          }
          m.amp += ((walking ? 0.42 : 0) - m.amp) * Math.min(1, dt * 7);
          m.phase += dt * 6.3 * m.speed;
          for (const q of K.joints.shoulders) q.rotation.x = 0;
          stride(K.joints, m.phase, m.amp);
          K.root.position.set(m.x, floor(m.level, m.x, m.z), m.z);
          K.root.rotation.y = m.ry;
          K.root.updateMatrixWorld(true);
        }
        const J = K.joints, set = (mesh, k, o) => mesh.setMatrixAt(k, on ? o.matrixWorld : zero);
        set(K.mesh.body, i, K.root);
        for (const s of [0, 1]) { set(K.mesh.uarm, i * 2 + s, J.shoulders[s]); set(K.mesh.farm, i * 2 + s, J.elbows[s]); set(K.mesh.thigh, i * 2 + s, J.hips[s]); set(K.mesh.shin, i * 2 + s, J.knees[s]); }
      });
      for (const m of Object.values(K.mesh)) m.instanceMatrix.needsUpdate = true;
    }
  }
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
    if (!list.length) return;
    const m = copies(name, list, { material: surface('alive'), colors: list.map(tint) });
    parent.add(m);
  };
  const parties = [];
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
      parties.push({ kind: y.name, group, until: -1 });
      for (const [n, l] of Object.entries(list)) put(group, n, l);
    }
    // A lookout in each top.
    const h = mast.h;
    put(mast.group, 'm_lookout', [M(h.topLen * 0.3, h.topY + 0.28, h.topW * 0.2, 0.3)]);
    put(mast.group, 'm_stand', [M(-h.topLen * 0.36, h.topY + 0.28, -h.topW * 0.18, 2)]);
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
  for (const [n, l] of Object.entries(climb)) put(rig.group, n, l);
  return parties;
}
