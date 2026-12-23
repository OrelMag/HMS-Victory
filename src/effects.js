// Gun smoke, muzzle flashes and the ship's wake.
import * as THREE from 'three';
import { puffTexture, rng } from './textures.js';
import { halfBreadth, xStern, xBow } from './config.js';
import { reveal } from './reveal.js';
import { SEA_HEIGHT_GLSL, HULL_MASK_GLSL } from './sea.js';

const VS = `
attribute vec4 iData; // xyz position, w size
attribute vec4 iColor; // rgb, alpha
varying vec2 vUv; varying vec4 vColor;
#include <fog_pars_vertex>
void main() {
  vUv = uv;
  vColor = iColor;
  vec4 mvPosition = viewMatrix * vec4(iData.xyz, 1.0);
  mvPosition.xy += position.xy * iData.w;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;
const FS = `
uniform sampler2D map;
varying vec2 vUv; varying vec4 vColor;
#include <fog_pars_fragment>
void main() {
  vec4 t = texture2D(map, vUv);
  gl_FragColor = vec4(vColor.rgb, t.a * vColor.a);
  if (gl_FragColor.a < 0.003) discard;
  #include <fog_fragment>
}`;

class Particles {
  constructor(scene, max, additive) {
    this.max = max;
    const g = new THREE.InstancedBufferGeometry();
    const q = new THREE.PlaneGeometry(1, 1);
    g.index = q.index;
    g.attributes.position = q.attributes.position;
    g.attributes.uv = q.attributes.uv;
    this.data = new Float32Array(max * 4);
    this.color = new Float32Array(max * 4);
    g.setAttribute('iData', new THREE.InstancedBufferAttribute(this.data, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('iColor', new THREE.InstancedBufferAttribute(this.color, 4).setUsage(THREE.DynamicDrawUsage));
    g.instanceCount = 0;
    this.geo = g;
    const mat = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { map: { value: puffTexture() } }]),
      vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, fog: true,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    mat.uniforms.map.value = puffTexture();
    this.mesh = new THREE.Mesh(g, mat);
    this.mesh.frustumCulled = false;
    this.mesh.userData.noAO = true;
    this.mesh.renderOrder = additive ? 11 : 10;
    scene.add(this.mesh);
    this.list = [];
  }

  spawn(p) { if (this.list.length < this.max) this.list.push(p); }

  update(dt, camPos) {
    const L = this.list;
    for (let i = L.length - 1; i >= 0; i--) {
      const p = L[i];
      p.age += dt;
      if (p.age >= p.life) { L.splice(i, 1); continue; }
      p.pos.addScaledVector(p.vel, dt);
      p.vel.multiplyScalar(Math.exp(-p.drag * dt));
      p.vel.addScaledVector(p.acc, dt);
    }
    // Sort far-to-near for alpha blending.
    if (camPos) L.sort((a, b) => b.pos.distanceToSquared(camPos) - a.pos.distanceToSquared(camPos));
    L.forEach((p, i) => {
      const t = p.age / p.life;
      this.data[i * 4] = p.pos.x; this.data[i * 4 + 1] = p.pos.y; this.data[i * 4 + 2] = p.pos.z;
      this.data[i * 4 + 3] = p.size0 + (p.size1 - p.size0) * Math.sqrt(t);
      const a = p.alpha * Math.min(1, p.age / (p.fadeIn || 0.0001)) * (1 - t) ** p.fadePow;
      this.color[i * 4] = p.color[0]; this.color[i * 4 + 1] = p.color[1]; this.color[i * 4 + 2] = p.color[2];
      this.color[i * 4 + 3] = a;
    });
    this.geo.instanceCount = L.length;
    this.geo.attributes.iData.needsUpdate = true;
    this.geo.attributes.iColor.needsUpdate = true;
  }
}

export class Effects {
  constructor(scene) {
    this.scene = scene;
    this.smoke = new Particles(scene, 1800, false);
    this.flash = new Particles(scene, 200, true);
    this.rand = rng(99);
    this.lights = [];
    for (let i = 0; i < 2; i++) {
      const l = new THREE.PointLight('#ffb060', 0, 20, 1.6);
      scene.add(l);
      this.lights.push({ l, t: 1 });
    }
    this.li = 0;
  }

  // World-space muzzle position and outward direction.
  gunshot(pos, dir, wind) {
    this.onShot?.(pos);
    const r = this.rand;
    for (let k = 0; k < 3; k++) {
      this.flash.spawn({
        pos: pos.clone().addScaledVector(dir, 0.6 + k * 0.9), vel: dir.clone().multiplyScalar(14),
        acc: new THREE.Vector3(), drag: 6, age: 0, life: 0.14 + r() * 0.06,
        size0: 2.6 - k * 0.5, size1: 3.6 - k * 0.6, color: [1, 0.62, 0.25], alpha: 1, fadePow: 1,
      });
    }
    for (let k = 0; k < 14; k++) {
      const v = dir.clone().multiplyScalar(10 + r() * 22)
        .add(new THREE.Vector3((r() - 0.5) * 4, (r() - 0.3) * 3, (r() - 0.5) * 4));
      const g = (0.82 + r() * 0.12) * (this.light ?? 1);
      this.smoke.spawn({
        pos: pos.clone().addScaledVector(dir, 0.5), vel: v, acc: new THREE.Vector3(wind.x, 0.35, wind.z),
        drag: 1.4 + r() * 0.6, age: 0, life: 9 + r() * 7, fadeIn: 0.15,
        size0: 1.2 + r(), size1: 9 + r() * 7, color: [g, g, g * 0.98], alpha: 0.55, fadePow: 1.6,
      });
    }
    const L = this.lights[this.li++ % this.lights.length];
    L.l.position.copy(pos).addScaledVector(dir, 2);
    L.t = 0;
  }

  // A shot striking the water: a thin white column.
  splash(pos) {
    const r = this.rand, g = 0.95 * (this.light ?? 1);
    for (let k = 0; k < 16; k++) this.smoke.spawn({
      pos: pos.clone().add(new THREE.Vector3((r() - 0.5) * 0.8, 0, (r() - 0.5) * 0.8)), vel: new THREE.Vector3((r() - 0.5) * 2, 5 + r() * 9, (r() - 0.5) * 2), acc: new THREE.Vector3(0, -9.8, 0),
      drag: 0.25, age: 0, life: 1.3 + r() * 0.8, fadeIn: 0.04, size0: 0.7 + r() * 0.5, size1: 2.2 + r() * 1.6, color: [g, g, g], alpha: 0.8, fadePow: 1.1,
    });
  }

  musket(pos, dir, wind) {
    const r = this.rand, g = 0.85 * (this.light ?? 1);
    this.flash.spawn({ pos: pos.clone(), vel: dir.clone().multiplyScalar(5), acc: new THREE.Vector3(), drag: 6, age: 0, life: 0.1, size0: 0.35, size1: 0.6, color: [1, 0.7, 0.35], alpha: 1, fadePow: 1 });
    this.smoke.spawn({ pos: pos.clone(), vel: dir.clone().multiplyScalar(4 + r() * 2), acc: new THREE.Vector3(wind.x, 0.3, wind.z), drag: 2.2, age: 0, life: 2.5 + r() * 1.5, fadeIn: 0.05, size0: 0.3, size1: 2 + r(), color: [g, g, g], alpha: 0.5, fadePow: 1.5 });
    this.onMusket?.(pos);
  }

  // The galley fire: a thin grey thread from the chimney, carried off by the wind.
  chimney(pos, wind) {
    const r = this.rand, g = (0.4 + r() * 0.14) * (this.light ?? 1);
    this.smoke.spawn({
      pos: pos.clone().add(new THREE.Vector3((r() - 0.5) * 0.1, 0, (r() - 0.5) * 0.1)), vel: new THREE.Vector3(-0.35, 1.3 + r() * 0.4, 0), acc: new THREE.Vector3(wind.x * 0.09, 0.62, wind.z * 0.09),
      drag: 0.55, age: 0, life: 5 + r() * 3, fadeIn: 0.4, size0: 0.28 + r() * 0.12, size1: 2.6 + r() * 1.6, color: [g, g, g * 1.02], alpha: 0.42, fadePow: 1.4,
    });
  }

  // Spray thrown up where the bow meets the sea; world-space position and the ship's velocity.
  spray(pos, out, vel, amount) {
    const r = this.rand;
    const n = Math.floor(amount + r());
    for (let k = 0; k < n; k++) {
      const v = out.clone().multiplyScalar(1.5 + r() * 3).add(new THREE.Vector3(0, 2.5 + r() * 3.5, 0)).add(vel.clone().multiplyScalar(0.6));
      const g = 0.9 * (this.light ?? 1);
      this.smoke.spawn({
        pos: pos.clone().add(new THREE.Vector3((r() - 0.5) * 1.5, r() * 0.3, (r() - 0.5) * 0.6)), vel: v,
        acc: new THREE.Vector3(0, -9.8, 0), drag: 0.8, age: 0, life: 0.9 + r() * 0.5, fadeIn: 0.05,
        size0: 0.9 + r() * 0.6, size1: 3.5 + r() * 2.5, color: [g, g, g], alpha: 0.85, fadePow: 1.1,
      });
    }
  }

  update(dt, camPos) {
    this.smoke.update(dt, camPos);
    this.flash.update(dt, null);
    for (const L of this.lights) {
      L.t += dt;
      L.l.intensity = L.t < 0.18 ? 900 * (1 - L.t / 0.18) : 0;
    }
  }
}

// Foam around the waterline and a wake trail astern; strength scales with speed.
export class Wake {
  constructor(parent, seaUniforms) {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const r = rng(41);
    g.fillStyle = 'rgba(0,0,0,0)';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 1400; i++) {
      const x = r() * 256, y = r() * 256, s = 1 + r() * 7;
      g.fillStyle = `rgba(255,255,255,${0.1 + r() * 0.35})`;
      g.beginPath(); g.ellipse(x, y, s * 1.6, s, 0, 0, Math.PI * 2); g.fill();
      for (const [dx, dy] of [[256, 0], [-256, 0], [0, 256], [0, -256]]) {
        g.beginPath(); g.ellipse(x + dx, y + dy, s * 1.6, s, 0, 0, Math.PI * 2); g.fill();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    this.tex = tex;
    this.uniforms = { uFoam: { value: tex }, uScroll: { value: 0 }, uStrength: { value: 0 }, uLight: { value: 1 } };

    const pos = [], uv = [], alpha = [], idx = [];
    // A foam strip: f(t) -> { x, z, px, pz, half, a }, sampled along its length (t) and across (s).
    const strip = (n, cols, f, uvScale = 12) => {
      const base = pos.length / 3;
      for (let i = 0; i < n; i++) {
        const q = f(i / (n - 1));
        for (let j = 0; j < cols; j++) {
          const s = (j / (cols - 1)) * 2 - 1;
          const x = q.x + q.px * s * q.half, z = q.z + q.pz * s * q.half;
          pos.push(x, 0, z);
          uv.push(x / uvScale, z / uvScale);
          alpha.push(Math.min(1, q.a(s)));
        }
      }
      for (let i = 0; i < n - 1; i++) for (let j = 0; j < cols - 1; j++) {
        const a = base + i * cols + j, b = a + cols, c2 = a + 1, d = b + 1;
        idx.push(a, b, c2, b, d, c2);
      }
    };
    const x0 = xStern(0) + 0.3, x1 = xBow(0);

    // Foam pushed up along the waterline, heaviest at the bow (the bow wave).
    for (const side of [1, -1]) {
      strip(110, 6, (u) => {
        const x = x0 + (x1 - x0) * u;
        const w = 1.6 + 6.5 * u ** 3;
        const hb = halfBreadth(x, 0.05);
        return { x: x + 0.6 * u ** 2, z: side * (hb - 0.3 + w / 2), px: 0, pz: side, half: w / 2,
          a: (s) => ((1 - (s + 1) / 2) ** 1.3) * (0.6 + 1.3 * u ** 2.2) };
      }, 9);
    }
    // Churned water astern: widens and fades.
    strip(60, 9, (t) => ({
      x: x0 - t * 260, z: 0, px: 0, pz: 1, half: 2.6 + 18 * t ** 0.8,
      a: (s) => (1 - t) ** 1.8 * (1 - s * s) * 0.95 * Math.min(1, t * 40 + 0.3),
    }), 14);
    // The two arms of the Kelvin wake, spreading back from the bow at 19.5 degrees.
    const k = THREE.MathUtils.degToRad(19.5);
    for (const side of [1, -1]) {
      const xs = x1 - 3.5, zs = side * (halfBreadth(xs, 0.05) + 1.5);
      const dx = -Math.cos(k), dz = side * Math.sin(k);
      strip(50, 5, (t) => {
        const d = t * 240;
        return { x: xs + dx * d, z: zs + dz * d, px: dz * side, pz: -dx * side, half: 1.4 + d * 0.035,
          a: (s) => 0.6 * (1 - t) ** 1.5 * (1 - s * s) * Math.min(1, t * 30 + 0.2) };
      }, 12);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    geo.setAttribute('alpha', new THREE.Float32BufferAttribute(alpha, 1));
    geo.setIndex(idx);
    const mat = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, this.uniforms]),
      vertexShader: `attribute float alpha; varying float vA; varying vec2 vUv; varying vec3 vWorldP;
        ${SEA_HEIGHT_GLSL}
        #include <fog_pars_vertex>
        varying float vWash;
        void main(){ vA = alpha; vUv = uv; vec3 p = position; p.y = seaHeight(p.xz) + 0.07;
        // Foam thickens where a crest is pushed up against the hull.
        vWash = smoothstep(-0.2, 0.7, p.y);
        vWorldP = (modelMatrix * vec4(p, 1.0)).xyz;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
        }`,
      fragmentShader: `uniform sampler2D uFoam; uniform float uScroll, uStrength, uLight; varying float vA; varying vec2 vUv; varying vec3 vWorldP; varying float vWash;
        ${HULL_MASK_GLSL}
        #include <fog_pars_fragment>
        void main(){ if (insideHull(vWorldP)) discard; float f = texture2D(uFoam, vUv + vec2(uScroll, 0.0)).a;
        float f2 = texture2D(uFoam, vUv * 0.6 + vec2(uScroll * 0.7, 0.31)).a;
        gl_FragColor = vec4(vec3(0.95) * uLight, (f * 0.7 + f2 * 0.6) * vA * clamp(uStrength * (1.0 + vWash * 0.7), 0.0, 1.2));
        #include <fog_fragment>
        }`,
      transparent: true, depthWrite: false, fog: true, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -2,
    });
    mat.uniforms.uFoam.value = tex;
    for (const k of ['uWaveDir', 'uWaveAmp', 'uWavePhase', 'uShipInv', 'uHB0', 'uHB1', 'uHB2', ...Object.keys(reveal), 'uRoomEye']) mat.uniforms[k] = seaUniforms[k];
    this.uniforms = mat.uniforms;
    this.mesh = new THREE.Mesh(geo, mat);
    this.mesh.renderOrder = 2;
    this.mesh.userData.noAO = true;
    this.mesh.frustumCulled = false;
    parent.add(this.mesh);
  }

  update(distance, speed) {
    this.uniforms.uScroll.value = (distance / 9) % 1;
    this.uniforms.uStrength.value = Math.min(1, speed / 4); // none when she lies still
  }
}
