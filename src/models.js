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

// The same grain laid over a material that carries a page texture (planking, decks, sails, ropes),
// so that it holds up at arm's length. Coordinates come from the mesh itself, in metres.
const GRAIN = {
  hull: { uv: 'vec2(vDet.x * 0.42, (vDet.y + vDet.z * 0.4) * 1.5)', ch: 'r', a: 0.42, h: 0.0016, broad: 0.22 },
  planking: { uv: 'vec2(vDet.x * 0.42, (vDet.y + vDet.z * 0.4) * 1.5)', ch: 'r', a: 0.42, h: 0.0016, broad: 0.22, seams: 24 },
  deck: { uv: 'vec2(vDet.x * 0.45, vDet.z * 1.7)', ch: 'r', a: 0.6, h: 0.0018, broad: 0.3 },
  sail: { uv: 'vec2(vDet.x + vDet.z, vDet.y) * 3.0', ch: 'g', a: 0.22, h: 0.0007, broad: 0.2 },
  rope: { lay: true, a: 0.9, h: 0.006, broad: 0.25 },
};
export function detailed(mat, kind) {
  const G = GRAIN[kind], prev = mat.onBeforeCompile, key = mat.customProgramCacheKey();
  detail ||= { value: detailTexture() };
  mat.onBeforeCompile = (sh, r) => {
    prev?.call(mat, sh, r);
    sh.uniforms.uDetail = detail;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vDet; ${G.lay ? 'varying vec3 vLay;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvDet = position;
${G.lay ? `#ifdef USE_INSTANCING
{ float R = length(instanceMatrix[0].xyz); vLay = vec3(uv.x, position.y * length(instanceMatrix[1].xyz) / R, R); vDet = (instanceMatrix * vec4(position, 1.0)).xyz; }
#else
vLay = vec3(uv.x, position.y * 20.0, 0.05);
#endif` : ''}`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vDet; ${G.lay ? 'varying vec3 vLay;' : ''} uniform sampler2D uDetail; float gFine;`)
      .replace('#include <map_fragment>', `#include <map_fragment>
{ ${G.lay ? `float turn = vLay.x * 3.0 + vLay.y * 0.42; // three strands laid up right-handed
  float sharp = clamp(1.0 - fwidth(vLay.y * 0.42) * 1.6, 0.0, 1.0); gFine = mix(0.6, sqrt(abs(sin(turn * 3.14159265))), sharp);
  float broad = texture2D(uDetail, vDet.xy * 0.3 + vDet.zz * 0.17).a;`
    : `vec2 at = ${G.uv}; gFine = texture2D(uDetail, at).${G.ch} * 0.65 + texture2D(uDetail, at * 3.7 + 0.31).${G.ch} * 0.35;
  float broad = texture2D(uDetail, at * vec2(0.23, 0.06) + 0.5).a;`}
  diffuseColor.rgb *= max(0.0, 1.0 + (gFine - 0.5) * ${G.a.toFixed(3)}) * (1.0 + (broad - 0.5) * ${(G.broad * 2).toFixed(3)}); }`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + (0.5 - gFine) * 0.25, 0.05, 1.0);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
  vec3 r1 = cross(dy, normal), r2 = cross(normal, dx);
  float det = dot(dx, r1) * (gl_FrontFacing ? 1.0 : -1.0), h = gFine * ${G.lay ? 'vLay.z * 0.22' : G.h.toFixed(5)};
${G.seams ? `  // Plank seams, drawn at whatever sharpness the eye can take: 22 cm strakes, payed and painted.
  float hs = vMapUv.y * ${G.seams.toFixed(1)} / 0.22, pw = max(fwidth(hs), 1e-5), sd = abs(fract(hs + 0.5) - 0.5);
  float near = smoothstep(0.12, 0.03, pw), groove = smoothstep(0.028 + pw, 0.0, sd) * near;
  h -= groove * 0.004; diffuseColor.rgb *= 1.0 - 0.45 * groove;` : ''}
  normal = normalize(abs(det) * normal - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * smoothstep(0.02, 0.003, length(dx))); }`);
  };
  mat.customProgramCacheKey = () => `${key}|grain-${kind}`;
  return mat;
}

// Light from the sky reaches a deck by way of timber, canvas and paint: the environment's blue is
// taken down for everything but the sea, which keeps it (SKY_BLUE).
THREE.ShaderChunk.lights_fragment_maps += `
#ifndef SKY_BLUE
  { vec3 warm = vec3(1.04, 1.0, 0.94);
    #if defined( RE_IndirectDiffuse )
      irradiance = mix(irradiance, dot(irradiance, vec3(0.3, 0.5, 0.2)) * warm, 0.7);
      #if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
        iblIrradiance = mix(iblIrradiance, dot(iblIrradiance, vec3(0.3, 0.5, 0.2)) * warm, 0.7);
      #endif
    #endif
    #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
      radiance = mix(radiance, dot(radiance, vec3(0.3, 0.5, 0.2)) * warm, 0.6);
    #endif
  }
#endif
`;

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
      .replace('#include <common>', '#include <common>\nattribute vec4 surf; varying vec4 vSurf; varying vec2 vGrain; varying vec3 vOwn; uniform vec2 uSway; uniform float uTime;')
      .replace('#include <color_vertex>', `vColor = color; vSurf = surf; vGrain = uv; vOwn = position;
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
      .replace('#include <common>', '#include <common>\nvarying vec4 vSurf; varying vec2 vGrain; varying vec3 vOwn; uniform sampler2D uDetail; float gGrain, gEdge, gRelief;')
      .replace('#include <color_fragment>', `#include <color_fragment>
{ int id = int(vSurf.z * 5.0 + 0.5); // 1 wood, 2 cloth, 3 rope, 4 metal, stone and skin, 5 painted wood
  vec2 k = id == 1 ? vec2(0.45, 1.4) : id == 2 ? vec2(4.0) : id == 3 ? vec2(3.0, 6.0) : id == 5 ? vec2(0.5, 1.2) : vec2(1.7);
  vec4 q = texture2D(uDetail, vGrain * k);
  vec4 broad = texture2D(uDetail, vGrain * 0.21 + 0.37); // slow change over a surface: handling, damp, fading
  gGrain = id == 0 ? 0.5 : id == 1 ? q.r : id == 2 ? q.g : id == 3 ? q.b : id == 5 ? mix(0.5, q.r, 0.35) : q.a;
  float a = id == 1 ? 0.95 : id == 2 ? 0.26 : id == 3 ? 0.8 : id == 5 ? 0.34 : 0.4;
  gRelief = id == 1 ? 0.0016 : id == 2 ? 0.0006 : id == 3 ? 0.004 : id == 5 ? 0.0016 : id == 4 ? 0.0009 : 0.0;
  // Edges, found by how fast the surface turns: wood and paint rub pale there, metal rubs bright.
  float turn = length(fwidth(normalize(vNormal))) / max(1e-5, length(fwidth(vOwn)));
  gEdge = smoothstep(38.0, 130.0, turn) * (id == 1 || id == 5 ? 1.0 : id == 4 ? 0.55 : 0.0) * smoothstep(0.012, 0.002, length(fwidth(vOwn)));
  gEdge *= 0.55 + 0.9 * (broad.a - 0.3);
  vec3 c = diffuseColor.rgb * max(0.0, 1.0 + (gGrain - 0.5) * a) * (0.86 + 0.28 * broad.a);
  vec3 worn = id == 5 ? mix(c, vec3(0.36, 0.25, 0.15), 0.45) * 1.25 : c * 1.75 + 0.012;
  diffuseColor.rgb = mix(c, worn, clamp(gEdge, 0.0, 1.0)); }`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(vSurf.x + (0.5 - gGrain) * 0.22 - gEdge * 0.12, 0.05, 1.0);')
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vSurf.y;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
{ // The grain stands in relief: tilt the normal by its slope across the screen.
  vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition);
  vec3 r1 = cross(dy, normal), r2 = cross(normal, dx);
  float det = dot(dx, r1) * (gl_FrontFacing ? 1.0 : -1.0);
  float h = gGrain * gRelief, fade = smoothstep(0.02, 0.003, length(dx));
  vec3 g = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * fade;
  normal = normalize(abs(det) * normal - g); }`)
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
