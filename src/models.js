// Models made in Blender (blender/*.py -> assets/*.vmesh -> dist/assets.js): loading, the one
// surface shader they share, and helpers to place them.
import * as THREE from 'three';

const store = new Map(); // name -> { geo, meta }

async function unpack(b64) {
  const bin = atob(b64), z = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) z[i] = bin.charCodeAt(i);
  return new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

const LIN = new Uint16Array(256).map((_, i) => { const c = i / 255; return Math.round((c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4) * 65535); });

function read(buf) {
  const jl = new DataView(buf).getUint32(4, true);
  const heads = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 8, jl)));
  for (const h of heads) {
    const n = h.v, wide = h.b ? 3 : 2, src = new Uint8Array(buf, 8 + jl + h.o, n * 20 + h.i * wide);
    // Stored as differences, plane by plane, because that compresses well: see pack() in blender/lib/core.py.
    const pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), nor = new Int8Array(n * 4), col = new Uint16Array(n * 4), srf = new Uint8Array(n * 4);
    const wide16 = (k, out, stride, at, lo, size) => {
      for (let i = 0, v = 0, a = 2 * k * n, b = a + n; i < n; i++) { v = (v + (src[a + i] | (src[b + i] << 8))) & 65535; out[i * stride + at] = lo + v / 65535 * size; }
    };
    const bytes = (k, set) => { for (let i = 0, v = 0, a = (10 + k) * n; i < n; i++) { v = (v + src[a + i]) & 255; set(i, v); } };
    for (let k = 0; k < 3; k++) wide16(k, pos, 3, k, h.lo[k], h.sc[k]);
    for (let k = 0; k < 2; k++) wide16(3 + k, uv, 2, k, h.ul[k], h.us[k]);
    for (let k = 0; k < 3; k++) { bytes(k, (i, v) => { nor[i * 4 + k] = (v << 24) >> 24; }); bytes(3 + k, (i, v) => { col[i * 4 + k] = LIN[v]; }); }
    for (let k = 0; k < 4; k++) bytes(6 + k, (i, v) => { srf[i * 4 + k] = v; });
    const idx = h.b ? new Uint32Array(h.i) : new Uint16Array(h.i);
    for (let i = 0, next = 0, a = n * 20; i < h.i; i++) {
      const v = next - (src[a + i] | (src[a + h.i + i] << 8) | (h.b ? src[a + 2 * h.i + i] << 16 : 0));
      idx[i] = v; if (v === next) next++;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor, 4, true));
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    g.setAttribute('color', new THREE.BufferAttribute(col, 4, true));
    for (let i = 3; i < col.length; i += 4) col[i] = 65535;
    g.setAttribute('surf', new THREE.BufferAttribute(srf, 4, true));
    g.setIndex(new THREE.BufferAttribute(idx, 1));
    g.computeBoundingBox(); g.computeBoundingSphere();
    g.name = h.n;
    store.set(h.n, { geo: g, meta: h });
  }
}

export async function loadModels() {
  const packs = window.VICTORY_ASSETS;
  if (!packs) throw new Error('dist/assets.js is missing: run "npm run assets"');
  for (const buf of await Promise.all(Object.values(packs).map(unpack))) read(buf);
  window.VICTORY_ASSETS = null; // free the text
}

export function model(name) {
  const m = store.get(name);
  if (!m) throw new Error(`No model called ${name}`);
  return m;
}
export const geo = (name) => model(name).geo;
export const hasModel = (name) => store.has(name);
export const modelNames = () => [...store.keys()];

// ---------- Surface ----------
// One tiling texture holds the grain of everything: R wood, G weave, B laid rope, A mottling.
function detailTexture() {
  const N = 512, d = new Uint8Array(N * N * 4);
  // Tiling value noise with its own lattice size in each direction.
  const layer = (nx, ny, seed) => {
    const L = new Float32Array(nx * ny);
    let s = seed;
    for (let i = 0; i < L.length; i++) { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; L[i] = s / 4294967296; }
    const sm = (t) => t * t * (3 - 2 * t);
    return (x, y) => {
      const fx = x / N * nx, fy = y / N * ny, i = fx | 0, j = fy | 0, u = sm(fx - i), v = sm(fy - j), i1 = (i + 1) % nx, j1 = (j + 1) % ny;
      return (L[j * nx + i] * (1 - u) + L[j * nx + i1] * u) * (1 - v) + (L[j1 * nx + i] * (1 - u) + L[j1 * nx + i1] * u) * v;
    };
  };
  const g = [layer(3, 24, 3), layer(5, 70, 7), layer(9, 170, 11)], warp = layer(4, 4, 5), n = [layer(8, 8, 13), layer(24, 24, 17), layer(80, 80, 19), layer(200, 200, 23)];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = (y * N + x) * 4, yw = (y + warp(x, y) * 40) % N;
    const w = g[0](x, yw) * 0.4 + g[1](x, yw) * 0.38 + g[2](x, y) * 0.22;
    const c = 0.5 + 0.28 * Math.sin(x / N * Math.PI * 2 * 32) * (((y * 32 / N) | 0) % 2 ? 1 : -1) + 0.22 * Math.cos(y / N * Math.PI * 2 * 64);
    const r = Math.abs(Math.sin((x / N * 8 + y / N * 4) * Math.PI));
    const m = n[0](x, y) * 0.35 + n[1](x, y) * 0.3 + n[2](x, y) * 0.2 + n[3](x, y) * 0.15;
    d[i] = w * 255; d[i + 1] = Math.max(0, Math.min(1, c)) * 255; d[i + 2] = r * 255; d[i + 3] = m * 255;
  }
  const t = new THREE.DataTexture(d, N, N, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true;
  return t;
}

export const life = { uSway: { value: new THREE.Vector2() }, uTime: { value: 0 } };
const VARIANTS = {}; let detail = null;

// The shared material. hang: swings with the roll of the ship; alive: breathes and shifts its weight;
// figure: an articulated person.
export function surface(kind = 'still') {
  if (VARIANTS[kind]) return VARIANTS[kind];
  detail ||= { value: detailTexture() };
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, emissive: '#ffffff', emissiveIntensity: 0.9 });
  mat.name = `surface-${kind}`;
  mat.userData.people = kind === 'alive' || kind === 'figure';
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uDetail = detail; sh.uniforms.uSway = life.uSway; sh.uniforms.uTime = life.uTime;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 surf; varying vec4 vSurf; varying vec2 vGrain; uniform vec2 uSway; uniform float uTime;')
      .replace('#include <color_vertex>', `vColor = color; vSurf = surf; vGrain = uv;
#ifdef USE_INSTANCING_COLOR
if (surf.w > 0.8) vColor.rgb *= instanceColor.rgb;
#endif`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
${kind === 'hang' ? 'transformed += transpose(mat3(instanceMatrix)) * vec3(uSway.y, 0.0, uSway.x) * min(0.0, transformed.y);' : ''}
${kind === 'alive' ? `float ph = instanceMatrix[3].x * 2.7 + instanceMatrix[3].z * 4.1;
transformed.xz += vec2(sin(uTime * 0.8 + ph), cos(uTime * 0.63 + ph * 1.3)) * 0.012 * max(0.0, transformed.y);
transformed.y += sin(uTime * 1.7 + ph) * 0.003 * smoothstep(0.7, 1.3, transformed.y);` : ''}
#endif`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec4 vSurf; varying vec2 vGrain; uniform sampler2D uDetail; float gGrain;')
      .replace('#include <color_fragment>', `#include <color_fragment>
{ int id = int(vSurf.z * 4.0 + 0.5);
  vec2 k = id == 1 ? vec2(0.45, 1.4) : id == 2 ? vec2(4.0) : id == 3 ? vec2(3.0, 6.0) : vec2(1.7);
  vec4 q = texture2D(uDetail, vGrain * k);
  gGrain = id == 0 ? 0.5 : id == 1 ? q.r : id == 2 ? q.g : id == 3 ? q.b : q.a;
  float a = id == 1 ? 1.15 : id == 2 ? 0.28 : id == 3 ? 0.8 : 0.6;
  diffuseColor.rgb *= max(0.0, 1.0 + (gGrain - 0.5) * a); }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(vSurf.x + (0.5 - gGrain) * 0.25, 0.04, 1.0);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vSurf.y;')
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= diffuseColor.rgb * step(0.4, vSurf.w) * step(vSurf.w, 0.6);');
  };
  mat.customProgramCacheKey = () => `surface-${kind}`;
  return (VARIANTS[kind] = mat);
}
export const surfaces = () => ['still', 'hang', 'alive', 'figure'].map(surface);

// Copies of one model. matrices: THREE.Matrix4[]; colors: THREE.Color[] for the parts that take a tint.
export function copies(name, matrices, { material, colors, shadow = true, cull = true } = {}) {
  const { geo: g, meta } = model(name);
  const mesh = new THREE.InstancedMesh(g, material || surface(meta.hang ? 'hang' : 'still'), matrices.length);
  matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
  if (colors) colors.forEach((c, i) => mesh.setColorAt(i, c));
  mesh.name = name;
  mesh.castShadow = shadow; mesh.receiveShadow = true;
  mesh.frustumCulled = cull;
  if (cull && matrices.length) mesh.computeBoundingSphere();
  return mesh;
}
export function single(name, { shadow = true, material } = {}) {
  const m = new THREE.Mesh(geo(name), material || surface());
  m.name = name; m.castShadow = shadow; m.receiveShadow = true;
  return m;
}
