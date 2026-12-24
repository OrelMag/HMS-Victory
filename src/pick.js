// What is it that was clicked? A line of sight through the ship finds the first thing that is drawn there: what the cuts, an opened room or
// the X-ray have taken away is passed through, and where the line comes in through a cut, it is the timber sawn there. (The cuts are made by
// the graphics card, which cannot be asked, so cutaway.js and reveal.js work them out here a second time.)
import * as THREE from 'three';
import { halfBreadth } from './config.js';
import { isSplit, split, bodies, sideAt } from './parts.js';
import { reveal, roomCut } from './reveal.js';

const WALL = /^(planking|innerPlanking|bulwark|hull_ports|stern)$/; // skins that make one solid side between them

export class Picker {
  constructor({ ship, cut, scene, sea }) { Object.assign(this, { ship, cut, scene, sea }); this.ray = new THREE.Raycaster(); }

  // Everything drawn that a line of sight can meet. The crew are asked for themselves (crew.js), and ropes are too thin to be hit by a line.
  things() {
    const solid = [], ropes = [], crew = this.ship.crew.group, open = this.cut.xray;
    const walk = (o) => {
      if (!o.visible || o === crew || o.userData.section || o.userData.mark || o === this.sea.mesh) return;
      if (o.userData.ropes) { if (o.count) ropes.push(o); } else if (o.isMesh && o.material && !(open && o.userData.shell) && this.known(o)) solid.push(o);
      for (const c of o.children) walk(c);
    };
    for (const o of this.scene.children) walk(o);
    return { solid, ropes };
  }
  // In the ship, or one of the creatures and ships about her: not the sky, the smoke or the rain.
  known(o) { if (o.userData.known === undefined) { let p = o; while (p && p !== this.ship.root && p.name !== 'fleet') p = p.parent; o.userData.known = p ? !/^(water-wall|wake)$/.test(o.name) && p !== o : /^(dolphin|whale|gull|resting)/.test(o.name); } return o.userData.known; }

  // x, y in pixels. touch: a finger, which is not so nice about ropes.
  at(x, y, camera, touch = false) {
    const { ray, cut, ship } = this, w = window.innerWidth, h = window.innerHeight; camera.updateMatrixWorld();
    ray.setFromCamera(new THREE.Vector2(x / w * 2 - 1, 1 - y / h * 2), camera);
    ray.near = camera.isOrthographicCamera ? 0 : camera.near;
    const inv = ship.body.matrixWorld.clone().invert(), own = ray.ray.clone().applyMatrix4(inv), { solid, ropes } = this.things();
    const limits = (o) => cut.limits.get(o.material) ?? {}, here = (p) => p.clone().applyMatrix4(inv);

    // --- what is solid
    const sides = new Map(), spheres = [];
    for (const o of solid) {
      if (!sides.has(o.material)) { sides.set(o.material, o.material.side); o.material.side = THREE.DoubleSide; }
      // What moves is hit where it is now, not where it was at the first click.
      if (!o.frustumCulled) { if (o.isInstancedMesh) { o.boundingSphere = null; o.boundingBox = null; } else if (!o.geometry.userData.closed) { spheres.push([o.geometry, o.geometry.boundingSphere, o.geometry.boundingBox]); o.geometry.boundingSphere = o.geometry.boundingBox = null; } }
    }
    let hits; try { hits = ray.intersectObjects(solid, false); } finally { for (const [m, s] of sides) m.side = s; for (const [g, s, b] of spheres) { g.boundingSphere = s; g.boundingBox = b; } }
    const M = new THREE.Matrix4(), N = new THREE.Matrix4(), T = new THREE.Matrix3(), D = new THREE.Vector3(), sawing = cut.active || reveal.uRoomK.value > 0.01, seen = new Map();
    let best = null, sawn = null;
    for (const q of hits) {
      const o = q.object, thin = sides.get(o.material) === THREE.DoubleSide, wall = WALL.test(o.name); if (best && !sawing) break;
      M.copy(o.matrixWorld); if (o.isInstancedMesh) { o.getMatrixAt(q.instanceId, N); M.multiply(N); }
      const back = D.copy(ray.ray.direction).applyMatrix3(T.setFromMatrix4(M.invert())).dot(q.face.normal) > 0, p = here(q.point), stays = cut.leaves(p, limits(o)), hit = { o, q, p, dist: q.distance };
      if (!best && stays && (!back || thin)) best = hit;
      if (!sawing || !(wall || o.geometry.userData.closed)) continue;
      // Went into a body where it is cut away, and comes out of it where it is not: so the line passes through its sawn face.
      const key = wall ? 'wall' : `${o.uuid}|${q.instanceId ?? ''}|${isSplit(o) ? bodies(o.geometry).of[q.faceIndex] : ''}`, k = seen.get(key) ?? 0; if (k === null) continue;
      if (!stays) { seen.set(key, k + (back ? -1 : 1)); continue; }
      seen.set(key, null); if (back && k > 0 && !sawn) sawn = { ...hit, sawn: true, wall };
    }
    // (that face lies at the cut, before all that is left)
    const first = sawn ? { ...sawn, dist: Math.min(sawn.dist, best?.dist ?? Infinity) } : best;

    // --- the sea, where nothing of hers comes before it
    const wet = this.sea.mesh.visible && ray.ray.direction.y < -1e-4 ? -ray.ray.origin.y / ray.ray.direction.y : Infinity;
    let sea = null;
    if (wet > ray.near && wet < Infinity) { const p = here(ray.ray.at(wet, new THREE.Vector3())); if (!(Math.abs(p.x) < 30 && Math.abs(p.z) < halfBreadth(p.x, p.y) + 0.05) && !(p.z > reveal.uSeaCut.value) && roomCut(p) !== 1) sea = { dist: wet, p, id: 'sea' }; }
    const behind = Math.min(first?.dist ?? Infinity, sea ? sea.dist + 0.3 : Infinity);

    // --- ropes: whichever passes nearest, within a hair's breadth before something solid and a good deal more against the sky
    const slack = (first ? 2.5 : 7) * (touch ? 1.8 : 1), tall = 2 / h; let rope = null, score = 1;
    const a = new THREE.Vector3(), b = new THREE.Vector3(), on = new THREE.Vector3(), of = new THREE.Vector3();
    for (const mesh of ropes) {
      const R = mesh.userData.ropes, line = ray.ray.clone().applyMatrix4(mesh.matrixWorld.clone().invert()), arr = mesh.instanceMatrix.array, lim = limits(mesh);
      R.segs.forEach((s, i) => {
        if (s.at >= mesh.count || arr[s.at * 16 + 15] === 0 || s[0].distanceToSquared(s[1]) < 1e-8) return;
        const d2 = line.distanceSqToSegment(a.copy(s[0]), b.copy(s[1]), on, of); if (d2 > 1) return;
        const dist = on.distanceTo(line.origin) * Math.sign(of.clone().sub(line.origin).dot(line.direction)), px = camera.isOrthographicCamera ? (camera.top - camera.bottom) / camera.zoom / h : dist * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * tall;
        if ((!camera.isOrthographicCamera && dist < ray.near) || dist > behind + 0.05) return;
        const v = Math.sqrt(d2) / (s[3] + slack * px); if (v >= score) return;
        const p = here(of.clone().applyMatrix4(mesh.matrixWorld)); if (!cut.leaves(p, lim)) return;
        score = v; rope = { o: mesh, seg: i, tag: s[2], p, dist };
      });
    }
    let hit = rope ?? (first && first.dist <= (sea?.dist ?? Infinity) + 0.3 ? first : sea);

    // --- a man, if he stands before all that
    const from = own.clone(); if (camera.isOrthographicCamera) from.origin.addScaledVector(from.direction, 100); // (he is looked for within 90 m)
    const man = ship.crew.pick(from, (X, Y, Z) => cut.leaves({ x: X, y: Y, z: Z }, { people: true }));
    if (man && !ship.crew.closed) { const p = new THREE.Vector3(man.x, man.y + 0.9, man.z), dist = p.clone().sub(own.origin).dot(own.direction); if (!hit || dist < hit.dist + 0.35) hit = { man, p, dist, id: 'man' }; }
    if (!hit || hit.id) return hit;
    return Object.assign(hit, this.tell(hit));
  }

  // Which part of the ship that is: an id for labelData.js, and which of its triangles are to be lit up (null: all).
  tell(hit) {
    const { o, q, tag } = hit;
    if (tag !== undefined) return { id: o.userData.part ?? 'rope', tag };
    if (hit.wall && hit.sawn) return { id: 'frames' };
    const part = o.userData.part; if (part) return { id: part, sail: o.userData.sail };
    if (o.name === 'planking') return { id: sideAt(hit.p) };
    if (o.name === 'innerPlanking' || o.name === 'bulwark' || o.name === 'stern') return { id: o.name };
    if (/^fleet|^flags_/.test(o.name) || o.parent?.name === 'fleet') return { id: 'ship' };
    if (isSplit(o)) { const s = split(o, q.faceIndex); return { id: s.id, name: s.name, box: s.box, members: s.members }; }
    return { id: o.name || o.geometry.name || null };
  }
}
