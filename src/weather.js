// Weather: what the sky, light and air are like, rain, and lightning. Left to itself it goes with the wind.
import * as THREE from 'three';

// cover, thick: of the clouds; grey: how far they close into one sheet; sun, sky: what is left of the
// light; far: how far you can see (m); rain 0..1; storm: thunder and lightning.
const KINDS = {
  fair: { cover: 0.36, thick: 0.4, grey: 0, sun: 1, sky: 1, far: 3800, rain: 0, storm: 0 },
  cloudy: { cover: 0.62, thick: 0.8, grey: 0.12, sun: 0.85, sky: 1.05, far: 3600, rain: 0, storm: 0 },
  overcast: { cover: 0.9, thick: 1, grey: 0.99, sun: 0.2, sky: 2.8, far: 2800, rain: 0, storm: 0 },
  rain: { cover: 0.95, thick: 1, grey: 0.995, sun: 0.08, sky: 3, far: 1300, rain: 0.65, storm: 0 },
  squall: { cover: 1, thick: 1, grey: 1, sun: 0.04, sky: 2.5, far: 700, rain: 1, storm: 1 },
  fog: { cover: 0.8, thick: 1, grey: 1, sun: 0.06, sky: 2.5, far: 170, rain: 0, storm: 0 },
};
export const WEATHERS = { auto: 'With the wind', fair: 'Fair', overcast: 'Overcast', rain: 'Rain', squall: 'Squall', fog: 'Fog' };
const KEYS = Object.keys(KINDS.fair);
// The sky each strength of wind (the slider, 0..1) usually brings.
const BY_WIND = [[0.4, 'fair'], [0.68, 'cloudy'], [0.84, 'overcast'], [0.95, 'rain']];

export function weatherFor(name, wind) {
  if (KINDS[name]) return { ...KINDS[name] };
  let i = BY_WIND.findIndex(([w]) => wind <= w);
  if (i === 0) return { ...KINDS.fair };
  if (i < 0) return { ...KINDS.rain };
  const [w0, a] = BY_WIND[i - 1], [w1, b] = BY_WIND[i], f = (wind - w0) / (w1 - w0);
  return Object.fromEntries(KEYS.map((k) => [k, KINDS[a][k] + (KINDS[b][k] - KINDS[a][k]) * f]));
}

const BOX = new THREE.Vector3(36, 22, 36);

export class Weather {
  constructor(scene, env, small) {
    this.env = env;
    this.name = 'auto';
    this.now = weatherFor('fair', 0);
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches; // no flashes
    this.flash = 0; this.next = 5; this.stale = 0;
    // Rain: streaks that wrap round in a box about the eye.
    const N = small ? 1500 : 5000, at = new Float32Array(N * 6), end = new Float32Array(N * 2);
    for (let i = 0; i < N; i++) {
      const p = [Math.random() * BOX.x, Math.random() * BOX.y, Math.random() * BOX.z];
      at.set([...p, ...p], i * 6); end[i * 2 + 1] = 0.6 + Math.random() * 0.8;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(at, 3));
    g.setAttribute('end', new THREE.BufferAttribute(end, 1));
    this.count = N;
    this.rainU = { uFall: { value: new THREE.Vector3() }, uVel: { value: new THREE.Vector3(0, -8, 0) }, uMid: { value: new THREE.Vector3() }, uBox: { value: BOX }, uA: { value: 0 }, uLight: { value: 1 } };
    this.rain = new THREE.LineSegments(g, new THREE.ShaderMaterial({
      uniforms: this.rainU, transparent: true, depthWrite: false,
      vertexShader: `attribute float end; uniform vec3 uFall, uVel, uMid, uBox; varying float vA;
        void main() { vec3 p = mod(position + uFall - uMid, uBox) - uBox * 0.5;
          vA = (1.0 - smoothstep(0.35, 0.5, max(abs(p.x) / uBox.x, abs(p.z) / uBox.z))) * (end > 0.0 ? 0.15 : 1.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(p + uMid - uVel * end * 0.045, 1.0); }`,
      fragmentShader: 'uniform float uA, uLight; varying float vA; void main() { gl_FragColor = vec4(vec3(0.62, 0.67, 0.7) * uLight, uA * vA); }',
    }));
    this.rain.frustumCulled = false; this.rain.visible = false; this.rain.renderOrder = 12;
    this.rain.userData.noAO = true;
    scene.add(this.rain);
    this.apply();
  }

  set(name, instant = false) { this.name = WEATHERS[name] ? name : 'auto'; this.instant = instant; }

  // eye: where the rain is wanted (the camera, or the sailor seen from above); under: below decks.
  update(dt, { wind, windVec, eye, under, seconds = 5 }) {
    const want = weatherFor(this.name, wind), w = this.now, step = this.instant ? 1 : dt / seconds;
    let moved = false;
    for (const k of KEYS) {
      const d = want[k] - w[k], most = (k === 'far' ? 3800 : 1) * step;
      if (Math.abs(d) < 1e-4) { w[k] = want[k]; continue; }
      w[k] += Math.sign(d) * Math.min(Math.abs(d), Math.max(most, k === 'far' ? Math.abs(d) * step * 3 : 0));
      moved = true;
    }
    // The light the sky throws is costly to work out: a few times in a change is enough.
    this.stale += moved ? dt : 0;
    if (moved) this.apply();
    if ((moved && (this.instant || this.stale > 0.8)) || (!moved && this.stale > 0)) { this.env.relight(); this.stale = 0; }
    this.instant = false;

    // Lightning, and the thunder after it.
    if (w.storm > 0.6 && dt > 0) {
      this.next -= dt;
      if (this.next <= 0) {
        this.next = 7 + Math.random() * 14;
        const far = 0.4 + Math.random() * 2.6; // km
        if (!this.calm) this.flash = 1.2 - far * 0.2;
        this.onThunder?.(far * 2.9, 1 / (0.6 + far));
      }
    }
    if (this.flash > 0 || this.lit) {
      this.flash = Math.max(0, this.flash - dt * 2.8);
      this.env.setFlash(this.flash * this.flash);
      this.lit = this.flash > 0;
    }

    const R = this.rainU;
    this.rain.visible = w.rain > 0.02 && !under;
    R.uVel.value.set(windVec.x * 0.8, -8.5, windVec.z * 0.8);
    R.uFall.value.addScaledVector(R.uVel.value, dt);
    for (const a of ['x', 'y', 'z']) R.uFall.value[a] %= BOX[a];
    R.uMid.value.copy(eye);
    R.uA.value = 0.42 * Math.min(1, w.rain * 1.3);
    R.uLight.value = this.env.light;
    this.rain.geometry.setDrawRange(0, 2 * Math.floor(this.count * Math.min(1, w.rain)));
  }

  apply() { this.env.setAir(this.now); }
}
