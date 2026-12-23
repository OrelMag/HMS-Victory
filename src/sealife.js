// Life in the sea about her: dolphins that ride the bow wave, gulls that settle on the water, and now and
// then a sperm whale. The kinds are those of the waters off Cadiz; when and where they show is invented.
// She lies still at the origin and the water runs aft past her, so what drifts is carried toward -x.
import * as THREE from 'three';
import { copies } from './models.js';
import { halfBreadth, xBow } from './config.js';
import { rng } from './textures.js';

const { clamp, lerp, smoothstep } = THREE.MathUtils;
const G = 9.81, V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// ---------- Bodies ----------
// A closed skin over rings of points; paint(point, normal) gives its colour.
function skin(rings, paint) {
  const n = rings.length, m = rings[0].length, pos = [], idx = [];
  for (const r of rings) for (const p of r) pos.push(p.x, p.y, p.z);
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < m; j++) {
    const a = i * m + j, b = i * m + (j + 1) % m, c = a + m, d = b + m;
    idx.push(a, b, c, b, d, c);
  }
  for (const [i, flip] of [[0, true], [n - 1, false]]) {
    const mid = rings[i].reduce((s, p) => s.add(p), V3(0, 0, 0)).multiplyScalar(1 / m), at = pos.length / 3;
    pos.push(mid.x, mid.y, mid.z);
    for (let j = 0; j < m; j++) { const a = i * m + j, b = i * m + (j + 1) % m; idx.push(...(flip ? [at, b, a] : [at, a, b])); }
  }
  // Rings may run either way: turn the faces outward if they enclose a negative volume.
  let vol = 0;
  const P = (i) => V3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
  for (let i = 0; i < idx.length; i += 3) vol += P(idx[i]).dot(P(idx[i + 1]).cross(P(idx[i + 2])));
  if (vol < 0) for (let i = 0; i < idx.length; i += 3) [idx[i], idx[i + 1]] = [idx[i + 1], idx[i]];
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const col = new Float32Array(pos.length), N = g.attributes.normal, nor = V3(0, 0, 0);
  for (let i = 0; i < pos.length / 3; i++) { const c = paint(P(i), nor.fromBufferAttribute(N, i)); col.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g;
}
function join(parts) {
  const pos = [], nor = [], col = [], idx = [];
  for (const g of parts) {
    const at = pos.length / 3;
    for (const v of g.attributes.position.array) pos.push(v);
    for (const v of g.attributes.normal.array) nor.push(v);
    for (const v of g.attributes.color.array) col.push(v);
    for (const i of g.index.array) idx.push(at + i);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return g;
}
// The trunk, nose toward +x. table: [x, half height, half width, height of the middle], nose first.
function trunk(table, n, m, square = 1) {
  const curve = [1, 2, 3].map((k) => new THREE.CatmullRomCurve3(table.map((t) => V3(t[0], t[k], 0)), false, 'centripetal'));
  return Array.from({ length: n }, (_, i) => {
    const u = i / (n - 1), [h, w, c] = curve.map((q) => q.getPoint(u)), sq = lerp(1, square, smoothstep(h.x, table[0][0] * 0.2, table[0][0] * 0.6));
    return Array.from({ length: m }, (_, j) => {
      const a = j / m * Math.PI * 2, s = Math.sin(a), k = Math.cos(a), p = (v) => Math.sign(v) * Math.abs(v) ** sq;
      return V3(h.x, c.y + p(s) * h.y, p(k) * w.y);
    });
  });
}
// A fin from root to tip. at(k): { lead, trail, y, z, thick } a fraction k along it; across: which way it is thin.
function fin(at, across, n = 12) {
  const S = [[0, 0], [0.12, 0.7], [0.35, 1], [0.7, 0.55], [1, 0], [0.7, -0.55], [0.35, -1], [0.12, -0.7]];
  return Array.from({ length: n }, (_, i) => {
    const q = at(i / (n - 1));
    return S.map(([f, t]) => V3(lerp(q.lead, q.trail, f), q.y, q.z).addScaledVector(across, t * q.thick));
  });
}
const UP = V3(0, 1, 0), SIDE = V3(0, 0, 1);

function dolphinGeometry() {
  const C = Object.fromEntries(Object.entries({ back: '#23282e', tan: '#b7a47a', grey: '#7d868d', white: '#e4e2da' }).map(([k, v]) => [k, new THREE.Color(v)]));
  const body = trunk([[1.16, 0.012, 0.016, -0.035], [1.11, 0.028, 0.034, -0.034], [1.02, 0.036, 0.042, -0.03], [0.97, 0.06, 0.062, -0.018], [0.9, 0.112, 0.102, 0.002], [0.74, 0.165, 0.15, 0.006], [0.45, 0.212, 0.19, 0],
    [0.15, 0.222, 0.2, 0], [-0.15, 0.2, 0.172, 0.005], [-0.5, 0.145, 0.108, 0.018], [-0.8, 0.09, 0.052, 0.024], [-1.0, 0.052, 0.028, 0.024], [-1.12, 0.022, 0.018, 0.024]], 72, 32);
  // The common dolphin: a dark cape dipping to a V under the fin, tan before it on the flank and grey behind, white below.
  const paint = (p, n) => {
    const cape = 0.32 - 0.62 * Math.exp(-(((p.x - 0.02) / 0.27) ** 2)) + 0.25 * smoothstep(p.x, 0.75, 1.0), belly = -0.5 + 0.35 * smoothstep(-p.x, 0.5, 1);
    const c = C.white.clone().lerp(C.tan.clone().lerp(C.grey, smoothstep(-p.x, -0.12, 0.1)), smoothstep(n.y, belly - 0.12, belly + 0.12)).lerp(C.back, smoothstep(n.y, cape - 0.07, cape + 0.07));
    const eye = Math.hypot(p.x - 0.86, p.y - 0.005);
    return c.lerp(C.back, Math.max(1 - smoothstep(eye, 0.018, 0.04), smoothstep(p.x, 0.98, 1.02) * 0.8));
  };
  const dark = () => C.back, parts = [skin(body, paint)];
  parts.push(skin(fin((k) => ({ lead: 0.17 - 0.4 * k ** 1.15, trail: -0.16 - 0.1 * k + 0.09 * Math.sin(Math.PI * k), y: 0.18 + 0.25 * k ** 0.9, z: 0, thick: 0.022 * (1 - k) + 0.002 }), SIDE), dark));
  for (const s of [1, -1]) {
    parts.push(skin(fin((k) => ({ lead: -0.94 - 0.2 * k ** 1.4, trail: -1.15 - 0.05 * k ** 3 + 0.03 * Math.sin(Math.PI * k), y: 0.024, z: s * 0.29 * k, thick: 0.017 * (1 - k) + 0.002 }), UP), dark));
    parts.push(skin(fin((k) => ({ lead: 0.58 - 0.22 * k ** 1.3, trail: 0.42 - 0.12 * k, y: -0.1 - 0.15 * k, z: s * (0.13 + 0.2 * k), thick: 0.018 * (1 - k) + 0.002 }), UP), dark));
  }
  return join(parts);
}

function whaleGeometry() {
  const hide = new THREE.Color('#3b3a3a'), pale = new THREE.Color('#6d6a66');
  const body = trunk([[7.5, 0.5, 0.35, 0.3], [7.4, 1.0, 0.72, 0.28], [6.6, 1.3, 1.0, 0.2], [4, 1.42, 1.22, 0.1], [1.5, 1.5, 1.42, 0], [-1, 1.38, 1.3, 0], [-3.4, 1.02, 0.86, 0.08], [-5.4, 0.62, 0.44, 0.14], [-6.8, 0.34, 0.2, 0.16], [-7.4, 0.18, 0.12, 0.16]], 96, 36, 0.8);
  // Wrinkled like a prune behind the head; the low hump and the knuckles behind it.
  for (const r of body) for (const p of r) {
    const up = smoothstep(p.y, 0.1, 0.9), back = smoothstep(-p.x, -3.5, -1);
    p.y += up * (0.42 * Math.exp(-(((p.x + 2.2) / 0.75) ** 2)) + 0.1 * Math.max(0, Math.sin(p.x * 5.4)) * smoothstep(-p.x, 2.8, 3.6) * smoothstep(p.x, -6.6, -5.6)) + 0.022 * back * Math.sin(p.x * 13 + Math.sin(p.z * 4) * 1.5);
  }
  const blotch = (p) => 0.5 + 0.25 * Math.sin(p.x * 2.1 + p.z * 3) + 0.25 * Math.sin(p.x * 5.3 - p.y * 4.1);
  const paint = (p) => hide.clone().lerp(pale, 0.35 * blotch(p) * smoothstep(-p.y, -1.2, 1) + 0.1 * blotch(p));
  const parts = [skin(body, paint)];
  for (const s of [1, -1]) {
    parts.push(skin(fin((k) => ({ lead: -6.5 - 1.15 * k ** 1.3, trail: -7.75 - 0.35 * Math.sin(Math.PI * Math.min(1, k * 1.15)) - 0.05 * k, y: 0.16, z: s * 2.15 * k, thick: 0.13 * (1 - k) + 0.012 }), UP, 16), paint));
    parts.push(skin(fin((k) => ({ lead: 3.3 - 0.35 * k, trail: 2.4 - 0.2 * k, y: -0.75 - 0.6 * k, z: s * (1.1 + 0.9 * k), thick: 0.12 * (1 - k) + 0.02 }), UP), paint));
  }
  return join(parts);
}

// A gull at rest on the water: the neck drawn up, wings folded grey along the back, black tips crossed over the tail.
function restingGull() {
  const white = new THREE.Color('#e9e7e1'), ink = new THREE.Color('#141414'), bill = new THREE.Color('#c08a26');
  // [x, y, radius, flatness across] from the tail to the crown.
  const spine = [[-0.36, 0.038, 0.004, 5], [-0.27, 0.03, 0.02, 1.9], [-0.18, 0.018, 0.047, 1.25], [-0.07, 0.006, 0.07, 1.1], [0.03, 0.006, 0.075, 1.05], [0.105, 0.03, 0.06, 1], [0.14, 0.075, 0.042, 0.95], [0.153, 0.118, 0.034, 0.92], [0.17, 0.152, 0.035, 0.9], [0.2, 0.165, 0.032, 0.88], [0.228, 0.158, 0.02, 0.85], [0.24, 0.153, 0.009, 0.9]];
  const line = new THREE.CatmullRomCurve3(spine.map(([x, y]) => V3(x, y, 0)), false, 'centripetal'), girth = new THREE.CatmullRomCurve3(spine.map(([, , q, f], i) => V3(i, q, f)), false, 'centripetal');
  const rings = Array.from({ length: 44 }, (_, i) => {
    const t = i / 43, c = line.getPoint(t), d = line.getTangent(t), n = V3(-d.y, d.x, 0), g = girth.getPoint(t);
    return Array.from({ length: 18 }, (_, j) => { const a = j / 18 * Math.PI * 2; return c.clone().addScaledVector(n, Math.sin(a) * g.y).setZ(Math.cos(a) * g.y * g.z); });
  });
  const parts = [skin(rings, (p) => white.clone())];
  parts.push(skin([[0.228, 0.156, 0.0125], [0.262, 0.15, 0.0095], [0.285, 0.142, 0.0065], [0.295, 0.134, 0.001]].map(([x, y, q]) => Array.from({ length: 8 }, (_, j) => { const a = j / 8 * Math.PI * 2; return V3(x, y + Math.sin(a) * q, Math.cos(a) * q * 0.7); })), () => bill));
  for (const s of [1, -1]) parts.push(skin([[0.0065, 0], [0.005, 0.003], [0.001, 0.0045]].map(([q, h]) => Array.from({ length: 8 }, (_, j) => { const a = j / 8 * Math.PI * 2; return V3(0.202 + Math.cos(a) * q, 0.17 + Math.sin(a) * q, s * (0.0265 + h)); })), () => ink));
  const grey = new THREE.Color('#8d949b'), black = new THREE.Color('#1b1c1e');
  for (const s of [1, -1]) {
    const rings = [[0.125, 0.012, 0.012, 0.03, 0.036], [0.09, 0.034, 0.016, 0.026, 0.05], [0.02, 0.046, 0.017, 0.026, 0.056], [-0.08, 0.043, 0.015, 0.028, 0.05], [-0.18, 0.029, 0.011, 0.034, 0.032], [-0.27, 0.016, 0.007, 0.04, 0.014], [-0.36, 0.004, 0.003, 0.045, -0.006]]
      .map(([x, h, w, y, z]) => Array.from({ length: 12 }, (_, j) => { const a = j / 12 * Math.PI * 2, u = Math.sin(a) * h, v = Math.cos(a) * w; return V3(x, y + 0.012 + u * 0.85 + v * 0.3, s * (z - u * 0.5 + v)); }));
    parts.push(skin(rings, (p) => grey.clone().lerp(black, smoothstep(-p.x, 0.2, 0.25))));
  }
  return join(parts);
}

// Wet hide, bent along its length. Each has { x: beat of the tail, y: how far it sweeps, z: curve of the back }.
function hide(length, roughness) {
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness, metalness: 0 });
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uLong = { value: length };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
attribute vec3 iBend; uniform float uLong;
void bend(float x, out vec2 mid, out float turn) {
  float k = abs(iBend.z) < 1e-4 ? 1e-4 : iBend.z, a = k * x, w = clamp((uLong * 0.15 - x) / (uLong * 0.65), 0.0, 1.0), f = iBend.x + x * 4.0 / uLong;
  mid = vec2(sin(a) / k, (cos(a) - 1.0) / k + iBend.y * w * w * sin(f));
  turn = -a + iBend.y * (w * w * cos(f) * 4.0 / uLong - 2.0 * w / (uLong * 0.65) * sin(f));
}`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
vec2 mid; float turn; bend(position.x, mid, turn);
mat2 swing = mat2(cos(turn), sin(turn), -sin(turn), cos(turn));
objectNormal.xy = swing * objectNormal.xy;`)
      .replace('#include <begin_vertex>', 'vec3 transformed = vec3(mid + swing * vec2(0.0, position.y), position.z);');
  };
  mat.customProgramCacheKey = () => 'hide';
  return mat;
}
function herd(name, geometry, material, n) {
  const bend = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3).setUsage(THREE.DynamicDrawUsage);
  geometry.setAttribute('iBend', bend);
  const mesh = plain(new THREE.InstancedMesh(geometry, material, n), name);
  for (let i = 0; i < n; i++) mesh.setMatrixAt(i, NOWHERE);
  return Object.assign(mesh, { bend });
}
// The sea takes no shadows, and the shading pass knows nothing of the water: leave these out of both.
function plain(mesh, name) {
  mesh.name = name; mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = false; mesh.userData.noAO = true; mesh.visible = false;
  return mesh;
}

const POD = 7, FLOCK = 9, WHALE = 15;
const AFLOAT = 0.018; // how high a gull's middle rides (m)
const NOWHERE = new THREE.Matrix4().makeScale(0, 0, 0);

export class SeaLife {
  constructor(scene, sea, effects, small = false) {
    this.sea = sea; this.effects = effects;
    this.r = rng(1805);
    const r = this.r;
    this.dolphins = herd('dolphins', dolphinGeometry(), hide(2.3, 0.22), small ? 5 : POD);
    this.whale = herd('whale', whaleGeometry(), hide(WHALE, 0.32), 1);
    const n = small ? 6 : FLOCK, blank = (k) => Array.from({ length: k }, () => NOWHERE.clone());
    this.body = plain(copies('gull_body', blank(n), { cull: false }), 'sea gulls');
    this.wing = plain(copies('gull_wing', blank(n * 2), { cull: false }), 'sea gull wings');
    this.fold = plain(new THREE.InstancedMesh(restingGull(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75 }), n), 'resting gulls');
    for (let i = 0; i < n; i++) this.fold.setMatrixAt(i, NOWHERE);
    scene.add(this.dolphins, this.whale, this.body, this.wing, this.fold);

    this.pod = { state: 'away', until: 9, k: 0, side: 1, members: [] };
    for (let i = 0; i < this.dolphins.count; i++) {
      // Abreast of the stem and a little before or abaft it, some to each side, clear of the bobstays.
      const side = i % 2 ? -1 : 1, x = xBow(0) + 6.5 - Math.floor(i / 2) * 4.2 - r() * 1.5;
      this.pod.members.push({ x, z: side * (Math.max(halfBreadth(x - 1.5, 0), 1) + 1.9 + r() * 1.6), size: 0.9 + r() * 0.16, seed: r() * 6.28, next: r() * 4, leap: null, pos: V3(0, -9, 0) });
    }
    this.sight = { state: 'away', until: 40, x: 0, z: 0, blow: 0, pos: V3(0, -9, 0) };
    this.flock = Array.from({ length: n }, (_, i) => ({ side: i % 3 ? 1 : -1, state: 'off', until: 0, pos: V3(0, 30, 0), vel: V3(0, 0, 0), aim: V3(0, 0, 0), x: 0, z: 0, lag: V3(0, 0, 0), up: V3(0, 1, 0), yaw: 0, open: 1, bank: 0, seed: r() * 6.28, size: 1 + r() * 0.3 }));
    this.o = new THREE.Object3D(); this.o.rotation.order = 'YZX';
    this.k = new THREE.Object3D(); this.o.add(this.k);
    this.p = V3(0, 0, 0); this.gone = true;
  }

  // Bring one of them on now, in full view (for screenshots and tests).
  call(kind) {
    if (kind === 'dolphins') { Object.assign(this.pod, { state: 'ride', until: 90, k: 1 }); this.pod.members.forEach((d, i) => { d.next = 0.3 * i; }); }
    if (kind === 'whale') this.surface(110);
    if (kind === 'gulls') for (const b of this.flock) { this.hatch(b); this.settle(b, -25 + this.r() * 55, b.side * (20 + this.r() * 22)); b.lag.set(0, 0, 0); b.open = 0; }
  }

  // s: { speed, waves (scale of the wind sea), night, rain, far (m to be seen), quiet: false in action, battle }
  update(dt, s) {
    this.now = s;
    if (!this.warm) { // drawn once, too small to see, so that nothing has to be compiled when the first of them comes
      this.warm = true;
      for (const m of [this.dolphins, this.whale, this.body, this.wing, this.fold]) m.visible = true;
      return;
    }
    if (s.battle) { if (!this.gone) this.clear(); return; } // a day's work, and the other ships lie where they would swim
    this.gone = false;
    this.swim(dt); this.wander(dt); this.fly(dt);
  }
  clear() {
    Object.assign(this.pod, { state: 'away', until: 30 }); Object.assign(this.sight, { state: 'away', until: 90 });
    for (const b of this.flock) { b.state = 'off'; b.until = 5; }
    for (const m of [this.dolphins, this.whale, this.body, this.wing, this.fold]) m.visible = false;
    this.gone = true;
  }

  puff(x, y, z, vx, vy, vz, size, life, alpha, fall = -G) {
    const g = 0.93 * (this.effects.light ?? 1);
    this.effects.smoke.spawn({ pos: V3(x, y, z), vel: V3(vx, vy, vz), acc: V3(0, fall, 0), drag: 0.9, age: 0, life, fadeIn: 0.04, size0: size * 0.45, size1: size * 1.5, color: [g, g, g], alpha, fadePow: 1.2 });
  }
  splash(x, z, n, up, speed) {
    const r = this.r, y = this.sea.surfaceAt(x, z);
    for (let k = 0; k < n; k++) this.puff(x + (r() - 0.5) * 0.7, y, z + (r() - 0.5) * 0.4, (r() - 0.5) * 1.6 - speed * 0.4, up * (0.4 + r() * 0.8), (r() - 0.5) * 1.8, 0.35 + r() * 0.3, 0.45 + r() * 0.35, 0.65);
  }

  // ---------- Dolphins ----------
  swim(dt) {
    const P = this.pod, s = this.now, r = this.r, happy = s.speed > 2 && s.quiet && s.night < 0.9;
    P.until -= dt;
    if (P.state === 'away' && P.until <= 0 && happy) { P.state = 'come'; P.k = 0; P.side = r() < 0.5 ? 1 : -1; for (const d of P.members) d.next = 0.3 + r() * 2; }
    else if (P.state === 'come') { P.k = Math.min(1, P.k + dt / 13); if (P.k === 1) { P.state = 'ride'; P.until = 45 + r() * 45; } }
    else if (P.state === 'ride' && (P.until <= 0 || !happy)) { P.state = 'leave'; }
    else if (P.state === 'leave') { P.k = Math.max(0, P.k - dt / 14); if (P.k === 0) { P.state = 'away'; P.until = 50 + r() * 70; } }
    const M = this.dolphins;
    M.visible = P.state !== 'away';
    if (!M.visible) return;

    const e = P.k * P.k * (3 - 2 * P.k), ek = 6 * P.k * (1 - P.k) * (P.state === 'come' ? 1 / 13 : P.state === 'leave' ? -1 / 14 : 0);
    const back = P.state === 'leave' ? 10 : 46; // they come up from astern, but peel off to the side: she would have to stop for them to drop back far
    P.members.forEach((d, i) => {
      d.next -= dt;
      if (!d.leap && d.next <= 0 && !(P.state === 'leave' && P.k < 0.25)) { // (the last they do is under water)
        const mate = P.members[i - 2]; // two of them often go together
        if (mate?.leap && mate.leap.t < 0 && r() < 0.6) d.leap = { ...mate.leap, t: mate.leap.t - 0.12 };
        else if (r() < clamp((s.speed - 2) / 3, 0.15, 0.6)) { const v = 4.1 + r() * 1.5; d.leap = { T: v / G, v, high: true, t: 0 }; }
        else d.leap = { T: 0.62, high: false, t: 0 };
        d.leap.lead ??= d.leap.T + 0.45;
        if (!d.leap.t) d.leap.t = -d.leap.lead;
      }
      const L = d.leap;
      let y = -3, vy = 0, curve = 0, surge = 0;
      if (L) {
        const was = L.t; L.t += dt;
        const t = L.t, a = Math.abs(t);
        if (L.high) { y = L.v * L.v / (2 * G) - G * t * t / 2 - 0.05; vy = -G * t; curve = G; } else { y = -0.07 - 0.95 * t * t; vy = -1.9 * t; curve = 1.9; }
        surge = Math.sign(t) * (a < L.T ? a : L.T * Math.exp((L.T - a) / 0.8)) * 1.4; // she gains on the ship in the air and falls back below
        if (L.high && was < -L.T && t >= -L.T) this.splash(d.pos.x + 0.6, d.pos.z, 4, 2.2, s.speed);
        if (L.high && was < L.T && t >= L.T) this.splash(d.pos.x + 0.9, d.pos.z, 9, 3.4, s.speed);
        if (!L.high && was < 0 && t >= 0) for (let k = 0; k < 2; k++) this.puff(d.pos.x + 0.7, d.pos.y + 0.3, d.pos.z, -s.speed * 0.5, 1.6 + r(), (r() - 0.5) * 0.4, 0.22, 0.5, 0.35, -2); // her breath
        if (t > L.lead) { d.leap = null; d.next = 0.6 + r() * 3.2; }
      }
      const side = Math.sign(d.z), off = 1 - e, out = P.side === side ? 1 : 0.35; // each keeps to its own side of her
      d.pos.x = d.x - back * off + surge + 0.7 * Math.sin(this.beat * 0.31 + d.seed);
      d.pos.z = d.z + side * ((26 + 34 * out) * off + 0.45 + 0.45 * Math.sin(this.beat * 0.23 + d.seed * 2));
      const u = Math.max(0.5, s.speed + back * ek), w = -side * (26 + 34 * out) * ek; // through the water
      d.pos.y = this.sea.surfaceAt(d.pos.x, d.pos.z) + y;
      d.shown = y > -0.95;
      if (!d.shown) { M.setMatrixAt(i, NOWHERE); return; }
      const o = this.o, along = Math.max(3.5, Math.hypot(u, w)) + (L.high ? 1.4 : 0);
      o.position.copy(d.pos); o.scale.setScalar(d.size);
      o.rotation.set(0.12 * Math.sin(this.beat * 0.9 + d.seed), Math.atan2(-w, u), Math.atan2(vy, along));
      o.updateMatrixWorld(true);
      M.setMatrixAt(i, o.matrixWorld);
      M.bend.setXYZ(i, this.beat * 13 + d.seed, L.high ? 0.05 : 0.09, Math.min(0.55, curve / (along * along)));
    });
    this.beat += dt;
    M.instanceMatrix.needsUpdate = M.bend.needsUpdate = true;
  }
  beat = 0;

  // ---------- The whale ----------
  surface(x) {
    const r = this.r;
    Object.assign(this.sight, { state: 'up', t: 0, x: x ?? 150 + r() * 60, z: (r() < 0.5 ? -1 : 1) * (85 + r() * 60), blows: 5 + Math.floor(r() * 3), blow: 2.5 });
  }
  wander(dt) {
    const W = this.sight, s = this.now, r = this.r, M = this.whale;
    if (W.state === 'away') {
      W.until -= dt; M.visible = false;
      if (W.until <= 0 && s.speed > 1 && s.quiet && s.night < 0.9 && s.far > 600) this.surface();
      return;
    }
    W.t += dt;
    W.x += (1.1 - s.speed) * dt; // it loafs along the way she is going
    // At rest the back is awash; then it arches, stands on its head, and the flukes follow it down.
    let y = lerp(-3.4, -0.75, smoothstep(W.t, 0, 4)), pitch = lerp(0.16, 0, smoothstep(W.t, 0, 5)), curve = 0, sweep = 0.12;
    if (W.state === 'up') {
      W.blow -= dt;
      if (W.blow <= 0) {
        if (W.blows-- > 0) { W.blow = 9 + r() * 3; W.breath = 1; this.onBlow?.(W.pos); }
        else { W.state = 'dive'; W.d = 0; }
      }
      if (W.x < -190 || !s.quiet || s.night >= 0.9) { W.state = 'dive'; W.d = 0; }
    }
    if (W.state === 'dive') {
      const d = W.d += dt;
      curve = 0.13 * smoothstep(d, 0, 3.5) * (1 - smoothstep(d, 4.2, 8));
      pitch = -0.32 * smoothstep(d, 1, 4) - 1.0 * smoothstep(d, 3.6, 8);
      y = -0.75 + 0.5 * smoothstep(d, 0, 2.5) - 4.4 * smoothstep(d, 3.4, 8) - 1.5 * Math.max(0, d - 7.4) ** 1.15;
      sweep = 0.12 * (1 - smoothstep(d, 0, 2));
      if (d > 8 && d - dt <= 8) this.splash(W.x, W.z, 6, 1.6, s.speed);
      if (d > 13) { W.state = 'away'; W.until = 150 + r() * 150; M.visible = false; return; }
    }
    W.level = lerp(W.level ?? 0, this.sea.surfaceAt(W.x, W.z), W.t < 0.1 ? 1 : 1 - Math.exp(-dt * 1.2)); // too big to follow every wave
    W.pos.set(W.x, W.level + y, W.z);
    if (W.breath > 0) { // forward and to the left, as no other whale's
      W.breath -= dt / 1.1;
      for (W.due = (W.due ?? 0) + dt * 45; W.due >= 1; W.due--) this.puff(W.x + 7, W.pos.y + 1.6, W.z - 0.4, 2.6 + r() * 1.6 - s.speed * 0.6, 5 + r() * 2.6, -1.6 - r() * 1.2, 1.5 + r() * 1.0, 1.7 + r() * 0.9, 0.5, -3.2);
    }
    const o = this.o;
    o.position.copy(W.pos); o.rotation.set(0, 0, pitch); o.scale.setScalar(1); o.updateMatrixWorld(true);
    M.visible = true;
    M.setMatrixAt(0, o.matrixWorld); M.bend.setXYZ(0, W.t * 1.3, sweep, curve);
    M.instanceMatrix.needsUpdate = M.bend.needsUpdate = true;
  }

  // ---------- Gulls ----------
  hatch(b) { // out of the haze, well off
    const r = this.r;
    b.pos.set(-60 + r() * 160, 14 + r() * 10, b.side * (190 + r() * 60)); b.vel.set(4, 0, -b.side * 8);
    b.open = 1; b.state = 'air'; b.until = 8 + r() * 14; this.roam(b);
  }
  roam(b) { const r = this.r; b.aim.set(-45 + r() * 110, 2.5 + r() * 9, b.side * (28 + r() * 34)); b.turn = 3 + r() * 4; }
  settle(b, x, z) { b.state = 'sit'; b.until = 25 + this.r() * 50; b.x = x; b.z = z; b.lag.copy(b.pos).sub(this.sea.float(x, z, this.p)); }
  fly(dt) {
    const s = this.now, r = this.r, light = s.night < 0.9, calm = light && s.quiet && s.rain < 0.3 && s.waves < 1.9;
    let shown = false;
    this.flock.forEach((b, i) => {
      b.until -= dt;
      if (b.state === 'off') {
        if (b.until <= 0 && calm) this.hatch(b);
        else { this.body.setMatrixAt(i, NOWHERE); this.fold.setMatrixAt(i, NOWHERE); this.wing.setMatrixAt(i * 2, NOWHERE); this.wing.setMatrixAt(i * 2 + 1, NOWHERE); return; }
      }
      shown = true;
      const o = this.o, k = this.k, p = this.p;
      let flap = 0, pitch = 0;
      if (b.state === 'sit') {
        b.x -= s.speed * dt;
        b.lag.multiplyScalar(Math.exp(-dt * 5));
        this.sea.float(b.x, b.z, p);
        // The slope under it, eased, so that it tips with the waves.
        const e = 0.5, q = V3(p.x + e, this.sea.surfaceAt(p.x + e, p.z), p.z).sub(p), w = V3(p.x, this.sea.surfaceAt(p.x, p.z + e), p.z + e).sub(p);
        b.up.lerp(w.cross(q).normalize(), 1 - Math.exp(-dt * 4)).normalize();
        b.pos.copy(p).add(b.lag); b.pos.y += AFLOAT * b.size;
        b.open = Math.max(0, b.open - dt * 1.8);
        b.yaw += 0.12 * Math.sin(this.beatOf(b) * 0.4) * dt; b.bank *= Math.exp(-dt * 5);
        flap = -0.7 * b.open;
        if (b.until <= 0 || !calm || b.x < -100) { b.state = 'air'; b.until = 10 + r() * 16; b.vel.set(3 - s.speed, 3.2, b.side); this.roam(b); b.aim.x = 20 + r() * 50; b.aim.y = 7 + r() * 6; b.turn = 7; }
      } else {
        const want = V3(0, 0, 0), landing = b.state === 'land';
        if (landing) {
          b.x -= s.speed * dt;
          this.sea.float(b.x, b.z, p); p.y += AFLOAT * b.size;
          want.copy(p).sub(b.pos); const d = want.length();
          want.multiplyScalar(Math.min(11, 1.1 * d + 1) / Math.max(d, 0.01)); want.x -= s.speed;
          want.y = Math.max(want.y, -2.6);
          flap = d < 6 ? -0.45 + 0.5 * Math.sin(this.beatOf(b) * 13) : 0.1; pitch = 0.45 * (1 - smoothstep(d, 1, 7));
          if (d < 0.3) this.settle(b, b.x, b.z);
          else if (!calm) { b.state = 'air'; b.until = 10; this.roam(b); }
        } else {
          b.turn -= dt;
          if (!light || !s.quiet) { b.aim.set(b.pos.x + 40, 20, b.side * 400); b.turn = 9; if (Math.abs(b.pos.z) > 260 || !light) { b.state = 'off'; b.until = 15 + r() * 25; } }
          else if (b.until <= 0 && calm) { b.state = 'land'; b.x = -5 + r() * 55 + s.speed * 5; b.z = b.side * (20 + r() * 26); }
          else if (b.turn <= 0 || b.aim.distanceTo(b.pos) < 7) this.roam(b);
          want.copy(b.aim).sub(b.pos).setLength(9.5);
          const gust = Math.sin(this.beatOf(b) * 0.6);
          flap = 0.1 + 0.5 * Math.sin(this.beatOf(b) * 9) * smoothstep(gust + Math.max(0, b.vel.y) * 0.7, 0, 0.8);
        }
        const yaw0 = b.yaw;
        b.vel.lerp(want, 1 - Math.exp(-dt * (landing ? 2.4 : 1.3)));
        b.pos.addScaledVector(b.vel, dt);
        if (b.state !== 'sit') {
          b.pos.y = Math.max(b.pos.y, this.sea.surfaceAt(b.pos.x, b.pos.z) + (landing ? 0.03 : 0.6));
          b.open = Math.min(1, b.open + dt * 4);
          if (b.vel.x + s.speed || b.vel.z) b.yaw = Math.atan2(-b.vel.z, b.vel.x + s.speed);
          const rate = Math.atan2(Math.sin(b.yaw - yaw0), Math.cos(b.yaw - yaw0)) / Math.max(dt, 1e-3);
          b.bank += (clamp(-rate * 0.6, -0.8, 0.8) - b.bank) * (1 - Math.exp(-dt * 3));
          pitch += clamp(b.vel.y * 0.05, -0.3, 0.35);
        }
        b.up.set(0, 1, 0);
      }
      o.position.copy(b.pos); o.scale.setScalar(b.size);
      o.quaternion.setFromUnitVectors(UP, b.up).multiply(TURN.setFromEuler(EULER.set(b.bank, b.yaw, pitch, 'YZX')));
      k.rotation.set(0, 0, 0); k.scale.set(1, 1, 1); o.updateMatrixWorld(true);
      this.body.setMatrixAt(i, b.open < 0.25 ? NOWHERE : o.matrixWorld);
      this.fold.setMatrixAt(i, b.open < 0.25 ? o.matrixWorld : NOWHERE);
      const span = smoothstep(b.open, 0.2, 0.9);
      for (const [n, a] of [[0, -flap], [1, Math.PI + flap]]) {
        if (b.open < 0.25) { this.wing.setMatrixAt(i * 2 + n, NOWHERE); continue; }
        k.rotation.set(a, 0, 0); k.scale.set(1, 1, lerp(0.15, 1, span)); k.updateMatrixWorld(true);
        this.wing.setMatrixAt(i * 2 + n, k.matrixWorld);
      }
    });
    this.wings += dt;
    for (const m of [this.body, this.wing, this.fold]) { m.visible = shown; m.instanceMatrix.needsUpdate = true; }
  }
  wings = 0;
  beatOf(b) { return this.wings + b.seed; }
}
const TURN = new THREE.Quaternion(), EULER = new THREE.Euler();
