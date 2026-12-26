// The model room: ?models=<pattern> lays the matching models out on a plain ground, drawn with the
// page's own shader and light, to look at them closely. &turn=<degrees> turns them; &zoom=, &cx= and &cy=
// look closer at one spot (cx, cy in cells from the middle).
// ?men=m_haul1,cap:m_talk,sailor:walk shows men at what they do (a kit may be named; &t= the moment, &id= the first man's number, &bare hats off).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { modelNames, model, copies, surface, men } from './models.js';
import { rows, looks, without, ZONE } from './skin.js';
import { draw, pose, poseOf, work, still, tool, walking, N } from './pose.js';

export function studio(params, renderer) {
  const crowd = params.get('men')?.split(','), names = crowd ?? modelNames().filter((n) => new RegExp(params.get('models')).test(n) && !n.endsWith('_tex'));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#a9adb1');
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  renderer.toneMappingExposure = 1;
  const W = innerWidth, H = innerHeight, n = names.length;
  let cols = 1; while (Math.ceil(n / cols) > Math.max(1, Math.floor(cols * H / W + 0.001)) && cols < 60) cols++;
  if (n === 1) cols = W / H * 1.05;
  const lines = Math.ceil(n / cols);
  document.head.insertAdjacentHTML('beforeend', '<style>body > :not(#app) { display: none !important }</style>');
  const cam = new THREE.OrthographicCamera(-cols / 2, cols / 2, cols / 2 * H / W, -cols / 2 * H / W, 0.1, 100);
  cam.zoom = +(params.get('zoom') || 1); cam.updateProjectionMatrix();
  const dir = new THREE.Vector3(1, 0.62, 1.25).normalize();
  cam.position.copy(dir).multiplyScalar(40); cam.lookAt(0, 0, 0); cam.updateMatrixWorld(true);
  const X = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), Y = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1);
  cam.position.addScaledVector(X, +(params.get('cx') || 0)).addScaledVector(Y, +(params.get('cy') || 0));
  const key = new THREE.DirectionalLight('#fff0d8', 2.6); key.position.set(-2, 6, 7);
  const rim = new THREE.DirectionalLight('#cfe0ff', 1.6); rim.position.set(3, 3, -6);
  scene.add(key, rim);
  const turn = THREE.MathUtils.degToRad(+(params.get('turn') || 0));
  if (crowd) crowd.forEach((what, i) => {
    const [a, b] = what.split(':'), name = b ?? a, base = /^walk/.test(name) ? null : poseOf(name), kit = b ? a : base?.kit ?? 'sailor', id = +(params.get('id') || 1) + i, R = rows.solo, row = R.take(), P = new Float32Array(N), T = still(), t = +(params.get('t') || 0) + (/@/.test(name) ? +name.split('@')[1] : 0);
    if (base) { P.set(pose(name)); work(name, P, T, t); } else walking(P, t * 6.3 + i * +(params.get('step') || 0.7), +(params.get('amp') || 0.42));
    draw(P, { oneArm: kit === 'admiral' }, R.data, R.bones(row)); const L = looks(id, kit); L[19] = without(L, (params.has('bare') ? ZONE.hat : 0) | (P[1] < 0.7 ? ZONE.tails : ZONE.sat)); R.look(row, L); R.changed();
    const s = 0.5, at = X.clone().multiplyScalar(i % cols - (cols - 1) / 2).addScaledVector(Y, (lines - 1) / 2 - Math.floor(i / cols) - 0.44), Q = new THREE.Matrix4().makeRotationY(turn).scale(new THREE.Vector3(s, s, s)).setPosition(at), color = new THREE.Color(['#5a6f96', '#efe8d6', '#c98f7a', '#9fb2c6'][id % 4]);
    for (const m of Object.values(men(kit, 1, 'solo'))) { m.setMatrixAt(0, Q); m.setColorAt(0, color); m.geometry.attributes.aRow.array[0] = row; scene.add(m); }
    if (base && modelNames().includes(name)) tool(Q.elements, T, (M) => scene.add(copies(name, [new THREE.Matrix4().fromArray(M)], { material: surface('still'), cull: false })));
  });
  else names.forEach((n, i) => {
    const g = model(n).geo, R = new THREE.Matrix4().makeRotationY(turn), b = g.boundingBox.clone(), P = [];
    for (let k = 0; k < 8; k++) P.push(new THREE.Vector3(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z).applyMatrix4(R));
    const px = P.map((p) => p.dot(X)), py = P.map((p) => p.dot(Y)), s = 0.92 / Math.max(Math.max(...px) - Math.min(...px), Math.max(...py) - Math.min(...py));
    const c = b.getCenter(new THREE.Vector3()).applyMatrix4(R);
    const at = X.clone().multiplyScalar(n === 1 ? 0 : i % cols - (cols - 1) / 2).addScaledVector(Y, (lines - 1) / 2 - Math.floor(i / cols));
    const m = copies(n, [R.clone().scale(new THREE.Vector3(s, s, s)).setPosition(at.sub(c.multiplyScalar(s)))], { material: surface('still'), colors: [new THREE.Color('#5a6f96')], cull: false });
    scene.add(m);
  });
  renderer.render(scene, cam);
  renderer.render(scene, cam);
  document.getElementById('loading')?.remove();
  window.__ready = true;
}
