// The model room: ?models=<pattern> lays the matching models out on a plain ground, drawn with the
// page's own shader and light, to look at them closely. &turn=<degrees> turns them; &zoom=, &cx= and &cy=
// look closer at one spot (cx, cy in cells from the middle).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { modelNames, model, copies, surface } from './models.js';

export function studio(params, renderer) {
  const names = modelNames().filter((n) => new RegExp(params.get('models')).test(n) && !n.endsWith('_tex'));
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#a9adb1');
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  renderer.toneMappingExposure = 1;
  const W = innerWidth, H = innerHeight, n = names.length;
  let cols = 1; while (Math.ceil(n / cols) > Math.max(1, Math.floor(cols * H / W + 0.001)) && cols < 60) cols++;
  if (n === 1) cols = W / H * 1.05;
  const rows = Math.ceil(n / cols);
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
  names.forEach((n, i) => {
    const g = model(n).geo, R = new THREE.Matrix4().makeRotationY(turn), b = g.boundingBox.clone(), P = [];
    for (let k = 0; k < 8; k++) P.push(new THREE.Vector3(k & 1 ? b.max.x : b.min.x, k & 2 ? b.max.y : b.min.y, k & 4 ? b.max.z : b.min.z).applyMatrix4(R));
    const px = P.map((p) => p.dot(X)), py = P.map((p) => p.dot(Y)), s = 0.92 / Math.max(Math.max(...px) - Math.min(...px), Math.max(...py) - Math.min(...py));
    const c = b.getCenter(new THREE.Vector3()).applyMatrix4(R);
    const at = X.clone().multiplyScalar(n === 1 ? 0 : i % cols - (cols - 1) / 2).addScaledVector(Y, (rows - 1) / 2 - Math.floor(i / cols));
    const m = copies(n, [R.clone().scale(new THREE.Vector3(s, s, s)).setPosition(at.sub(c.multiplyScalar(s)))], { material: surface('still'), colors: [new THREE.Color('#5a6f96')], cull: false });
    scene.add(m);
  });
  renderer.render(scene, cam);
  renderer.render(scene, cam);
  document.getElementById('loading')?.remove();
  window.__ready = true;
}
