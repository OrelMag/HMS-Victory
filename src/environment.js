// Sky, sun or moon, stars, fog and exposure for day, dusk and night; lantern light below decks.
import * as THREE from 'three';
import { Sky } from 'three/addons/objects/Sky.js';
import { sheer, deckY } from './config.js';
import { present } from './stage.js';

const TIMES = {
  day: {
    elev: 28, az: 215, color: '#ffe9c8', intensity: 3.6, hemi: ['#e6e2d6', '#4a4238', 0.55],
    exposure: 0.6, fog: '#b9c8d2', env: 0.4, sky: [2.2, 2.2, 0.003, 0.82], night: 0, light: 1,
  },
  dusk: {
    elev: 2.5, az: 255, color: '#ffb27a', intensity: 1.9, hemi: ['#e0b8a0', '#302830', 0.32],
    exposure: 0.62, fog: '#b98f7a', env: 0.55, sky: [6, 2.8, 0.006, 0.9], night: 0.5, light: 0.6,
  },
  night: {
    elev: -14, az: 255, moon: { elev: 34, az: 140 }, color: '#b4c6ff', intensity: 1.0, hemi: ['#3a4c78', '#06080e', 0.7],
    exposure: 1.25, fog: '#0d1526', env: 0.45, sky: [1.2, 0.4, 0.002, 0.8], night: 1, light: 0.16,
  },
};

function moonTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(64, 64, 20, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,250,235,1)');
  grd.addColorStop(0.5, 'rgba(255,250,235,1)');
  grd.addColorStop(0.56, 'rgba(200,210,255,0.35)');
  grd.addColorStop(1, 'rgba(200,210,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  g.fillStyle = 'rgba(160,160,150,0.35)';
  for (const [x, y, r] of [[52, 50, 8], [74, 60, 6], [60, 78, 9], [80, 44, 4]]) { g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// The clouds can close into one grey sheet, or fog, the colour of the air; lightning shows through them.
function clouded(sky, air) {
  const m = sky.material;
  Object.assign(m.uniforms, air);
  m.fragmentShader = m.fragmentShader.replace('uniform float time;', 'uniform float time; uniform float uGrey, uFlash; uniform vec3 uAir;')
    .replace('gl_FragColor = vec4( texColor, 1.0 );', `float up = max(direction.y, 0.0);
			float mottled = 1.0 + (0.22 * fbm(direction.xz / (up + 0.18) * 1.3 + time * 0.004, 0.0) - 0.1) * smoothstep(0.02, 0.35, up);
			texColor = mix(texColor, uAir * mottled, uGrey);
			gl_FragColor = vec4(texColor + vec3(0.75, 0.8, 1.0) * uFlash * (0.4 + 0.6 * up), 1.0);`);
  return sky;
}

export class Environment {
  constructor(renderer, scene) {
    this.renderer = renderer;
    this.scene = scene;
    this.air = { uGrey: { value: 0 }, uFlash: { value: 0 }, uAir: { value: new THREE.Color() } };
    this.wx = { cover: 0.4, thick: 0.4, grey: 0, sun: 1, sky: 1, far: 3800, rain: 0 };
    this.sky = clouded(new Sky(), this.air);
    this.sky.scale.setScalar(8000);
    this.sky.userData.noAO = true;
    scene.add(this.sky);
    this.pmrem = new THREE.PMREMGenerator(renderer);
    this.envScene = new THREE.Scene();
    this.envSky = clouded(new Sky(), this.air);
    this.envSky.scale.setScalar(1000);
    this.envScene.add(this.envSky);

    this.sun = new THREE.DirectionalLight('#fff1dc', 3.2);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(4096, 4096);
    const sc = this.sun.shadow.camera;
    sc.left = -60; sc.right = 60; sc.top = 60; sc.bottom = -60; sc.near = 10; sc.far = 400;
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.04;
    scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight('#cfe0f0', '#30404a', 0.5);
    scene.add(this.hemi);
    scene.fog = new THREE.Fog('#b9c8d2', 400, 3800);

    // Stars and the moon (night only).
    const N = 1800, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const u = Math.random(), v = Math.random() * 0.95 + 0.05;
      const th = u * Math.PI * 2, ph = Math.acos(1 - v);
      pos[i * 3] = Math.sin(ph) * Math.cos(th) * 3000; pos[i * 3 + 1] = Math.cos(ph) * 3000; pos[i * 3 + 2] = Math.sin(ph) * Math.sin(th) * 3000;
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: '#dfe6ff', size: 1.6, sizeAttenuation: false, fog: false, transparent: true, depthWrite: false }));
    this.stars.renderOrder = -1;
    scene.add(this.stars);
    this.moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonTexture(), fog: false, depthWrite: false }));
    this.moon.scale.setScalar(150);
    this.moon.userData.noAO = true;
    scene.add(this.moon);

    this.nightMaterials = []; // [material, dayIntensity, nightIntensity]
    this.name = null;
  }

  dir(elev, az) {
    return new THREE.Vector3().setFromSphericalCoords(1, THREE.MathUtils.degToRad(90 - elev), THREE.MathUtils.degToRad(az));
  }

  // The state of the air: see KINDS in weather.js.
  setAir(w) {
    this.wx = w;
    const T = this.T;
    if (!T) return;
    this.sun.intensity = T.intensity * w.sun;
    this.hemi.intensity = T.hemi[2] * w.sky;
    // Under cloud the air takes the colour of the cloud: grey, warmer at dusk, near black at night.
    const grey = this.air.uAir.value.set(T.moon ? '#10151f' : T.night ? '#6d6468' : '#a9b2b8').multiplyScalar((T.night ? 1 : 1.75) * (1 - 0.3 * w.rain));
    this.scene.fog.color.set(T.fog).lerp(grey, Math.min(1, w.grey * 1.1));
    this.scene.environmentIntensity = T.env * (1 + 0.8 * w.grey);
    this.scene.fog.near = Math.min(400, w.far * 0.08);
    this.scene.fog.far = w.far;
    this.air.uGrey.value = w.grey;
    for (const sky of [this.sky, this.envSky]) { sky.material.uniforms.cloudCoverage.value = w.cover; sky.material.uniforms.cloudDensity.value = w.thick; }
    this.stars.material.opacity = Math.max(0, 1 - w.grey * 1.3) * (1 - 0.5 * Math.max(0, w.cover - 0.4));
    this.moon.material.opacity = Math.max(0.08, 1 - w.grey) * (w.far < 1000 ? 0.4 : 1);
    if (this.sea) this.sea.setLight(this.sun, T.moon ? 0.12 : 1);
  }
  setFlash(f) {
    this.air.uFlash.value = f * 0.8;
    if (this.T) this.hemi.intensity = this.T.hemi[2] * this.wx.sky + f * 3;
  }
  // The light that the whole sky throws on things.
  relight() {
    const flash = this.air.uFlash.value;
    this.air.uFlash.value = 0;
    this.envRT?.dispose();
    this.envRT = this.pmrem.fromScene(this.envScene, 0, 0.1, 2000);
    this.air.uFlash.value = flash;
    this.scene.environment = this.envRT.texture;
    if (this.sea) this.sea.mesh.material.envMap = this.envRT.texture;
  }

  // noon: where the sun stands by day, if this pose has an hour of its own.
  setTime(name, sea, noon) {
    const T = { ...(TIMES[name] || TIMES.day), ...(noon && name === 'day' ? noon : {}) };
    this.name = name;
    this.night = T.night;
    const sunDir = this.dir(T.elev, T.az);
    for (const sky of [this.sky, this.envSky]) {
      const u = sky.material.uniforms;
      [u.turbidity.value, u.rayleigh.value, u.mieCoefficient.value, u.mieDirectionalG.value] = T.sky;
      u.sunPosition.value.copy(sunDir);
    }
    // The light comes from the sun, or by night from the moon.
    const lightDir = T.moon ? this.dir(T.moon.elev, T.moon.az) : sunDir;
    this.sun.position.copy(lightDir).multiplyScalar(150);
    this.sun.color.set(T.color);
    this.T = T;
    this.hemi.color.set(T.hemi[0]);
    this.hemi.groundColor.set(T.hemi[1]);
    this.renderer.toneMappingExposure = T.exposure;
    this.sea = sea ?? this.sea;
    this.setAir(this.wx);
    this.stars.visible = this.moon.visible = !!T.moon;
    if (T.moon) this.moon.position.copy(lightDir).multiplyScalar(2900);
    this.relight();
    if (sea) {
      sea.mesh.material.envMapIntensity = T.moon ? 0.07 : 0.4;
      // A rougher sea by night spreads the moon's reflection into a soft path.
      sea.mesh.material.roughness = T.moon ? 0.32 : 0.14;
    }
    for (const [m, day, night] of this.nightMaterials) m.emissiveIntensity = day + (night - day) * T.night;
    this.light = T.light; // brightness for unlit effects (foam, smoke)
    return T;
  }
}

// A small pool of point lights that follows whichever lanterns are nearest the view.
export class LanternLights {
  constructor(ship, lanterns, n = 8) {
    this.ship = ship;
    this.lanterns = lanterns; // [{ p: Vector3 (ship space) }]
    this.lights = [];
    for (let i = 0; i < n; i++) {
      const l = new THREE.PointLight('#ffb35c', 0, 14, 1.4);
      ship.body.add(l);
      this.lights.push(l);
    }
    this.timer = 0;
  }

  // below: 0..1, how far the eye is shut in between decks, where lanterns are needed at noon too.
  // room: 0..1, how far a single room stands open; its walls are close and need less light.
  // outside: seen whole from outside, only the lanterns in the open air throw light (the rest would
  // shine through her side on to the water).
  update(dt, focus, night, maxY = Infinity, below = 0, outside = false, room = 0) {
    this.timer -= dt;
    if (this.timer <= 0) {
      this.timer = 0.3;
      // Only lanterns on the decks still shown (the cut follows the sheer).
      const cands = this.lanterns.filter((l) => present(l.state ?? 'all', this.ship.when) && (!outside || l.p.y > deckY('qd', l.p.x) + 1) && l.p.y < maxY + sheer(l.p.x) + 0.3 && (below < 0.5 || Math.abs(l.p.y - focus.y) < 1.5))
        .map((l) => ({ l, d: l.p.distanceToSquared(focus) }))
        .sort((a, b) => a.d - b.d);
      this.lights.forEach((light, i) => {
        const c = cands[i];
        if (c) light.position.copy(c.l.p).add(new THREE.Vector3(0, -0.3, 0));
        light.userData.on = !!c;
      });
    }
    // Seen from close to, a lantern needs far less (and the night exposure doubles what there is).
    const k = 16 * night * (1 - below) * (1 - 0.6 * room) + (5 - 2.9 * night) * below * (1 - 0.7 * (this.day ?? 0)); // (by daylight through open ports a lantern hardly shows)
    for (const l of this.lights) l.intensity = l.userData.on ? k : 0;
  }
}
