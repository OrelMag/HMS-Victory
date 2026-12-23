// Geometry helpers.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export { mergeGeometries };

// Build an indexed grid. pos(i, j) -> [x, y, z]; uv(i, j, p) -> [u, v].
// Triangles are wound so the face normal follows di x dj (reversed when flip).
export function gridGeometry(nu, nv, pos, uv, flip = false) {
  const P = new Float32Array(nu * nv * 3);
  const U = new Float32Array(nu * nv * 2);
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const k = j * nu + i;
      const p = pos(i, j);
      P[k * 3] = p[0]; P[k * 3 + 1] = p[1]; P[k * 3 + 2] = p[2];
      const t = uv ? uv(i, j, p) : [i / (nu - 1), j / (nv - 1)];
      U[k * 2] = t[0]; U[k * 2 + 1] = t[1];
    }
  }
  const idx = [];
  for (let j = 0; j < nv - 1; j++) {
    for (let i = 0; i < nu - 1; i++) {
      const a = j * nu + i, b = a + 1, c = a + nu, d = c + 1;
      if (flip) idx.push(a, d, b, a, c, d);
      else idx.push(a, b, d, a, d, c);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(U, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

// Same grid on both sides of the centreline (pos returns starboard, z >= 0).
export function mirroredGrid(nu, nv, pos, uv, flip = false) {
  const s = gridGeometry(nu, nv, pos, uv, flip);
  const p = gridGeometry(nu, nv, (i, j) => {
    const q = pos(i, j);
    return [q[0], q[1], -q[2]];
  }, uv, !flip);
  return mergeGeometries([s, p]);
}

// A box spanning from point a to point b with the given cross-section.
const _up = new THREE.Vector3(0, 1, 0);
export function beamBetween(a, b, w, h, upHint = _up) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const g = new THREE.BoxGeometry(len, h, w);
  const x = dir.clone().normalize();
  let z = new THREE.Vector3().crossVectors(x, upHint);
  if (z.lengthSq() < 1e-6) z.set(0, 0, 1);
  z.normalize();
  const y = new THREE.Vector3().crossVectors(z, x);
  const m = new THREE.Matrix4().makeBasis(x, y, z);
  m.setPosition(a.clone().add(b).multiplyScalar(0.5));
  g.applyMatrix4(m);
  return g;
}

// A tapered cylinder from a to b.
export function cylBetween(a, b, r0, r1 = r0, seg = 10) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  const g = new THREE.CylinderGeometry(r1, r0, len, seg, 1);
  const q = new THREE.Quaternion().setFromUnitVectors(_up, dir.clone().normalize());
  g.applyQuaternion(q);
  g.translate((a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
  return g;
}

// A rail with balusters between two points (posts every `step`).
export function balustrade(a, b, height, step = 0.28, railW = 0.14) {
  const parts = [];
  const top = (p) => p.clone().add(new THREE.Vector3(0, height, 0));
  parts.push(beamBetween(top(a), top(b), railW, 0.09));
  const len = a.distanceTo(b);
  const n = Math.max(1, Math.round(len / step));
  for (let i = 0; i <= n; i++) {
    const p = a.clone().lerp(b, i / n);
    const g = new THREE.CylinderGeometry(0.035, 0.05, height, 6);
    g.translate(p.x, p.y + height / 2, p.z);
    parts.push(g);
  }
  return mergeGeometries(parts.map((g) => g.index ? g.toNonIndexed() : g));
}

// Some of the triangles of a closed body (idx), as a geometry that shares its points, shut again where it was parted.
export function parted(g, idx) {
  const P = g.attributes.position, at = new Map(), w = new Map(), E = new Map(), next = new Map();
  for (const i of idx) if (!w.has(i)) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map((v) => Math.round(v * 5000)).join(); if (!at.has(k)) at.set(k, i); w.set(i, at.get(k)); }
  const count = (a, b, n) => { const k = `${a},${b}`; E.set(k, (E.get(k) || 0) + n); };
  for (let t = 0; t < idx.length; t += 3) for (let k = 0; k < 3; k++) { const a = w.get(idx[t + k]), b = w.get(idx[t + (k + 1) % 3]); if (a !== b) { count(a, b, 1); count(b, a, -1); } }
  for (const [k, n] of E) for (let i = 0; i < n; i++) { const [a, b] = k.split(',').map(Number); if (!next.has(a)) next.set(a, []); next.get(a).push(b); }
  const shut = [];
  for (const a of next.keys()) while (next.get(a).length) { // round each open edge, and a fan across it
    const path = [a];
    for (let v; (v = next.get(path[path.length - 1])?.pop()) !== undefined;) {
      const i = path.indexOf(v); if (i < 0) { path.push(v); continue; }
      const loop = path.splice(i + 1); for (let j = 0; j + 1 < loop.length; j++) shut.push(v, loop[j + 1], loop[j]);
    }
  }
  const q = new THREE.BufferGeometry();
  for (const [n, a] of Object.entries(g.attributes)) q.setAttribute(n, a);
  q.setIndex([...idx, ...shut]); q.boundingSphere = g.boundingSphere; q.boundingBox = g.boundingBox; q.userData.closed = g.userData.closed;
  return q;
}

export function merge(list) {
  const norm = list.map((g) => (g.index ? g.toNonIndexed() : g));
  for (const g of norm) {
    if (!g.attributes.uv) {
      g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    }
    if (!g.attributes.normal) g.computeVertexNormals();
  }
  return mergeGeometries(norm);
}
