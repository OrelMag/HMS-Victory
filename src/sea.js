// Ocean: Gerstner waves on a radially dense grid, with matching CPU sampling for ship motion.
import * as THREE from 'three';
import { waterNormalTexture } from './textures.js';
import { halfBreadth } from './config.js';

const G = 9.81;
// [dirX, dirZ, wavelength, amplitude, steepness]
const WAVES = [
  [1.0, 0.35, 64, 0.55, 0.5],
  [0.75, -0.65, 37, 0.32, 0.55],
  [0.25, 1.0, 19, 0.16, 0.6],
  [-0.55, 0.8, 11, 0.08, 0.6],
  [0.9, -0.2, 7, 0.045, 0.5],
];

const WIND_SEA = WAVES.length; // these are raised by the wind; the last is a swell from far away
WAVES.push([1.0, 0.0, 130, 1.0, 0]);

const waveData = WAVES.map(([dx, dz, L, A, Q], i) => {
  const l = Math.hypot(dx, dz);
  const k = (2 * Math.PI) / L;
  return { dx: dx / l, dz: dz / l, k, A, Q: i < WIND_SEA ? Q / (k * A * WIND_SEA) : 0.5, c: Math.sqrt(G / k) };
});

// How she answers the sea. Rolling, she is a damped pendulum with a period of her own; a hull this
// long and deep averages out waves shorter than herself.
const HULL_L = 50, HULL_B = 13, ROLL_PERIOD = 9.5, ROLL_DAMP = 0.16;
const sinc = (u) => (Math.abs(u) < 1e-3 ? 1 : Math.sin(u) / u);
const slopeAvg = (u) => (Math.abs(u) < 1e-2 ? 1 : (3 * (Math.sin(u) - u * Math.cos(u))) / (u * u * u));

// Water must not show inside the hull when it is cut open: half-breadths of the hull at three
// heights around the waterline, sampled along its length, so the shaders can discard inside it.
const HB_N = 64, HB_X0 = -30, HB_X1 = 30, HB_Y = [-1.2, 0, 1.2];
const hbTable = HB_Y.map((y) => Array.from({ length: HB_N }, (_, i) => halfBreadth(HB_X0 + (i / (HB_N - 1)) * (HB_X1 - HB_X0), y)));
export const HULL_MASK_GLSL = `
uniform mat4 uShipInv; uniform float uHB0[${HB_N}], uHB1[${HB_N}], uHB2[${HB_N}];
bool insideHull(vec3 world) {
  vec3 lp = (uShipInv * vec4(world, 1.0)).xyz;
  float fx = (lp.x - (${HB_X0.toFixed(1)})) / ${(HB_X1 - HB_X0).toFixed(1)} * ${(HB_N - 1).toFixed(1)};
  if (fx <= 0.0 || fx >= ${(HB_N - 1).toFixed(1)}) return false;
  int i = int(floor(fx)); float f = fract(fx);
  float a = mix(uHB0[i], uHB0[i + 1], f), b = mix(uHB1[i], uHB1[i + 1], f), c = mix(uHB2[i], uHB2[i + 1], f);
  float t = clamp((lp.y - (${HB_Y[0].toFixed(1)})) / ${(HB_Y[2] - HB_Y[0]).toFixed(1)}, 0.0, 1.0);
  float hb = t < 0.5 ? mix(a, b, t * 2.0) : mix(b, c, t * 2.0 - 1.0);
  return abs(lp.z) < hb - 0.04;
}`;
export function hullMaskUniforms() {
  return {
    uShipInv: { value: new THREE.Matrix4() },
    uHB0: { value: hbTable[0] }, uHB1: { value: hbTable[1] }, uHB2: { value: hbTable[2] },
  };
}

// GLSL for the surface height (no horizontal drift), for things that float on the sea.
const NW = waveData.length;
export const SEA_HEIGHT_GLSL = `
uniform vec2 uWaveDir[${NW}]; uniform float uWaveAmp[${NW}], uWavePhase[${NW}];
float seaHeight(vec2 q) {
  float y = 0.0;
${waveData.map((w, i) => `  y += uWaveAmp[${i}] * sin(${w.k.toFixed(5)} * dot(uWaveDir[${i}], q) - uWavePhase[${i}]);`).join('\n')}
  return y;
}`;

// Tileable blotchy noise for breaking foam.
function foamNoiseTexture() {
  const S = 256, c = document.createElement('canvas');
  c.width = c.height = S;
  const g = c.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, S, S);
  let seed = 5;
  const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 700; i++) {
    const x = r() * S, y = r() * S, rad = 2 + r() * 14, a = 0.15 + r() * 0.35;
    for (const [dx, dy] of [[0, 0], [S, 0], [-S, 0], [0, S], [0, -S]]) {
      const grd = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad);
      grd.addColorStop(0, `rgba(255,255,255,${a})`);
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd;
      g.fillRect(x + dx - rad, y + dy - rad, rad * 2, rad * 2);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export class Sea {
  constructor(envMap) {
    this.time = 0;
    this.offset = new THREE.Vector2();
    const N = 420, R = 4000;
    const pos = new Float32Array(N * N * 3);
    const uv = new Float32Array(N * N * 2);
    const m = (s) => Math.sign(s) * Math.pow(Math.abs(s), 2.6) * R;
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const k = j * N + i;
      const x = m(i / (N - 1) * 2 - 1), z = m(j / (N - 1) * 2 - 1);
      pos[k * 3] = x; pos[k * 3 + 1] = 0; pos[k * 3 + 2] = z;
      uv[k * 2] = x / 70; uv[k * 2 + 1] = z / 70;
    }
    const idx = new Uint32Array((N - 1) * (N - 1) * 6);
    let p = 0;
    for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) {
      const a = j * N + i, b = a + 1, c = a + N, d = c + 1;
      idx[p++] = a; idx[p++] = c; idx[p++] = b;
      idx[p++] = b; idx[p++] = c; idx[p++] = d;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * N * 3).fill(0).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), R * 1.5);

    const normalMap = waterNormalTexture();
    const mat = new THREE.MeshStandardMaterial({
      color: '#062a3a', roughness: 0.14, metalness: 0.0, envMap, envMapIntensity: 0.4,
      normalMap, normalScale: new THREE.Vector2(0.09, 0.09),
    });
    this.uniforms = {
      uTime: { value: 0 },
      uOffset: { value: this.offset },
      uWaveDir: { value: waveData.map((w) => new THREE.Vector2(w.dx, w.dz)) },
      uWaveAmp: { value: waveData.map((w) => w.A) },
      uWavePhase: { value: waveData.map(() => 0) },
      uPinch: { value: 1 },
      uCaps: { value: 0 },
      uFoamTex: { value: foamNoiseTexture() },
      uLight: { value: 1 },
      ...hullMaskUniforms(),
    };
    const U = this.uniforms;
    const waveGLSL = waveData.map((w, i) =>
      `wave(p, uWaveDir[${i}], ${w.k.toFixed(5)}, uWaveAmp[${i}], ${w.Q.toFixed(5)} * uPinch, uWavePhase[${i}], disp, tx, tz);`,
    ).join('\n');
    mat.defines = { ...mat.defines, SKY_BLUE: 1 };
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U);
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', `#include <common>
uniform vec2 uWaveDir[${NW}]; uniform float uWaveAmp[${NW}], uWavePhase[${NW}], uPinch;
varying float vCrest; varying vec3 vSeaWorld; varying float vSteep;
void wave(vec2 p, vec2 d, float k, float A, float Q, float phase, inout vec3 disp, inout vec3 tx, inout vec3 tz) {
  float f = k * dot(d, p) - phase;
  float s = sin(f), co = cos(f);
  disp += vec3(Q * A * d.x * co, A * s, Q * A * d.y * co);
  tx += vec3(-Q * d.x * d.x * k * A * s, d.x * k * A * co, -Q * d.x * d.y * k * A * s);
  tz += vec3(-Q * d.x * d.y * k * A * s, d.y * k * A * co, -Q * d.y * d.y * k * A * s);
}`)
        .replace('#include <beginnormal_vertex>', `
vec2 p = position.xz;
vec3 disp = vec3(0.0); vec3 tx = vec3(1.0, 0.0, 0.0); vec3 tz = vec3(0.0, 0.0, 1.0);
float fade = 1.0 - smoothstep(600.0, 2500.0, length(position.xz));
${waveGLSL}
disp *= fade;
vec3 objectNormal = normalize(mix(vec3(0.0, 1.0, 0.0), cross(tz, tx), fade));
vCrest = disp.y;
// How sharply the Gerstner waves pinch at this point (the Jacobian of the horizontal motion).
vSteep = 1.0 - (tx.x * tz.z - tx.z * tz.x);
#ifdef USE_TANGENT
vec3 objectTangent = vec3(tangent.xyz);
#endif`)
        .replace('#include <begin_vertex>', `vec3 transformed = position + disp;
vSeaWorld = transformed;`);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', `#include <common>
varying float vCrest; varying vec3 vSeaWorld; varying float vSteep;
uniform float uCaps, uTime, uLight; uniform vec2 uOffset; uniform sampler2D uFoamTex;
${HULL_MASK_GLSL}`)
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
if (insideHull(vSeaWorld)) discard;`)
        .replace('#include <color_fragment>', `#include <color_fragment>
float crest = smoothstep(0.95, 1.6, vCrest);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.05, 0.2, 0.24), smoothstep(-0.8, 1.4, vCrest) * 0.22);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.75, 0.8, 0.8), crest * 0.18);
// Whitecaps: broken foam on the steepest crests, breaking up as it drifts.
vec2 fp = (vSeaWorld.xz + uOffset) / 9.0;
float n = texture2D(uFoamTex, fp).r * 0.6 + texture2D(uFoamTex, fp * 2.7 + uTime * 0.02).r * 0.4;
// The pinch of the waves only reaches about 0.45, so caps start well below that in a strong wind.
float capMask = smoothstep(0.55 - 0.5 * uCaps, 0.75 - 0.45 * uCaps, vSteep + vCrest * 0.2);
float cap = capMask * smoothstep(0.3, 0.6, n) * (0.4 + 0.6 * uCaps) * step(0.01, uCaps);
cap *= 1.0 - smoothstep(500.0, 1500.0, length(vSeaWorld.xz));
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92) * uLight, clamp(cap * 1.4, 0.0, 0.9));`);
    };
    // Ripples down to a hand's breadth, crossing one another, so that the water holds up close to.
    const swellShader = mat.onBeforeCompile;
    mat.onBeforeCompile = (sh, r) => {
      swellShader(sh, r);
      sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ vec2 w = vSeaWorld.xz + uOffset; const mat2 A = mat2(0.80, 0.60, -0.60, 0.80), B = mat2(0.45, -0.89, 0.89, 0.45);
  float far = length(vViewPosition), calm = 0.2 + 1.2 * texture2D(uFoamTex, w / 41.0).r; // catspaws: rough here, smooth there
  vec2 s = (texture2D(normalMap, w / 27.0 + uTime * vec2(0.011, 0.006)).xy - 0.5) * 0.10
    + (texture2D(normalMap, A * w / 11.3 + uTime * vec2(-0.017, 0.022)).xy - 0.5) * A * 0.09 * smoothstep(150.0, 30.0, far) * calm
    + ((texture2D(normalMap, B * w / 4.3 + uTime * vec2(0.031, -0.022)).xy - 0.5) * B * 0.09 + (texture2D(normalMap, w.yx / 2.37 + uTime * vec2(-0.05, 0.037)).yx - 0.5) * 0.05) * smoothstep(60.0, 10.0, far) * calm;
  normal = normalize(normal + mat3(viewMatrix) * vec3(s.x, 0.0, s.y)); }`);
    };
    // Normal map uv needs the scrolling offset too.
    this.normalMap = normalMap;
    this.mesh = new THREE.Mesh(geo, mat);
    // No shadows on the water: real sea shows them only faintly, and a shadow map this size would clip.
    this.mesh.receiveShadow = false;
    this.mesh.frustumCulled = false;
    this.mesh.name = 'sea';
    this.mesh.userData.noAO = true;
    // Where the sea is cut away round the open hull you look down into deep water, not at the sky.
    this.deep = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#0b2f40' }));
    this.deep.position.y = -14;
    this.deep.userData.noAO = true;
    this.mesh.add(this.deep);
  }

  update(t, shipDistance) {
    this.time = t;
    this.uniforms.uTime.value = t;
    this.offset.set(shipDistance, 0);
    this.normalMap.offset.set((shipDistance / 70 + t * 0.004) % 1, (t * 0.003) % 1);
  }

  // The state of the sea. windTo / swellTo: the ways the wind sea and the swell run (radians, from +x
  // toward +z); scale: of the wind sea; swell: amplitude of the swell in metres.
  setState({ windTo, scale, swellTo, swell }) {
    const U = this.uniforms, base = Math.atan2(waveData[0].dz, waveData[0].dx);
    waveData.forEach((w, i) => {
      const a = i < WIND_SEA ? Math.atan2(w.dz, w.dx) + windTo - base : swellTo;
      U.uWaveDir.value[i].set(Math.cos(a), Math.sin(a));
      U.uWaveAmp.value[i] = i < WIND_SEA ? w.A * scale : swell;
    });
    U.uPinch.value = Math.min(1, 1.25 / scale); // crests sharpen only so far before they break
  }

  // Carry the waves on to time t, the ship having run `distance` in all. Each wave keeps its own
  // phase, so a change of course or wind turns the sea without setting it racing.
  advance(t, distance) {
    const dt = t - (this.lastT ?? 0), run = distance - (this.lastRun ?? 0), U = this.uniforms;
    this.lastT = t; this.lastRun = distance;
    waveData.forEach((w, i) => {
      U.uWavePhase.value[i] = (U.uWavePhase.value[i] + w.k * (w.c * dt - U.uWaveDir.value[i].x * run)) % (2 * Math.PI);
    });
  }

  // Heave (m), pitch (bow up) and roll (starboard side up), in radians, of the ship at speed V.
  // The steady answer to each wave is known exactly, so nothing has to be stepped through time.
  motion(V) {
    const U = this.uniforms, wn = (2 * Math.PI) / ROLL_PERIOD, out = { heave: 0, pitch: 0, roll: 0 };
    waveData.forEach((w, i) => {
      const d = U.uWaveDir.value[i], A = U.uWaveAmp.value[i], ph = U.uWavePhase.value[i];
      const ux = w.k * d.x * HULL_L / 2, uz = w.k * d.y * HULL_B / 2, over = sinc(ux) * sinc(uz);
      out.heave += -A * over * Math.sin(ph);
      out.pitch += A * w.k * d.x * slopeAvg(ux) * sinc(uz) * Math.cos(ph);
      const meet = w.k * (w.c - d.x * V), r = Math.abs(meet) / wn; // how often she meets it
      const gain = 1 / Math.hypot(1 - r * r, 2 * ROLL_DAMP * r), lag = Math.atan2(2 * ROLL_DAMP * r, 1 - r * r) * Math.sign(meet);
      out.roll += A * w.k * d.y * sinc(ux) * slopeAvg(uz) * gain * Math.cos(ph - lag);
    });
    return out;
  }

  // Whitecaps: none in light airs, scattered in a fresh breeze, many near a gale.
  setCaps(strength) {
    this.uniforms.uCaps.value = Math.max(0, Math.min(1, (strength - 0.35) / 0.6));
  }

  // Height of the surface near world (x, z), ignoring the small horizontal drift.
  heightAt(x, z) {
    const U = this.uniforms;
    let y = 0;
    waveData.forEach((w, i) => {
      const d = U.uWaveDir.value[i];
      y += U.uWaveAmp.value[i] * Math.sin(w.k * (d.x * x + d.y * z) - U.uWavePhase.value[i]);
    });
    return y;
  }
}
