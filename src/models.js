// Models made in Blender (blender/*.py -> assets/*.vmesh -> dist/assets.js): loading, the one
// surface shader they share, and helpers to place them.
import * as THREE from 'three';
import { detail, DETAIL_GLSL } from './detail.js';
import { rows, SKIN_VERTEX, BLINK, LOOK_FRAGMENT } from './skin.js';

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
    const n = h.v, wide = h.b ? 3 : 2, src = new Uint8Array(buf, 8 + jl + h.o, n * (h.k ? 28 : 20) + h.i * wide);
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
    if (h.k) { // a man who bends: four bones to a point, the shares of three of them, and what the point is (skin.js)
      const own = [new Uint8Array(n * 4), new Uint8Array(n * 4)], a0 = n * 20 + h.i * wide;
      for (let k = 0; k < 8; k++) for (let i = 0, v = 0, a = a0 + k * n; i < n; i++) { v = (v + src[a + i]) & 255; own[k >> 2][i * 4 + (k & 3)] = v; }
      g.setAttribute('skinI', new THREE.BufferAttribute(own[0], 4)); g.setAttribute('skinW', new THREE.BufferAttribute(own[1], 4, true));
    }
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
  for (const n of window.VICTORY_SOLID || []) if (store.has(n) && !model(n).meta.alive) geo(n).userData.closed = true; // see section() in cutaway.js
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
// Every prop takes its colour from its mesh and its grain, pores, weave and wear from the detail
// layers (detail.js). Planking, sails and ropes have shaders of their own: see planks.js.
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
      radiance = mix(radiance, dot(radiance, vec3(0.3, 0.5, 0.2)) * warm, 0.85);
    #endif
  }
#endif
`;

export const life = { uSway: { value: new THREE.Vector2() }, uTime: { value: 0 } };
// Hanging things keep plumb as she rolls.
export const SWAY = 'transformed += transpose(mat3(instanceMatrix)) * vec3(uSway.y, 0.0, uSway.x) * min(0.0, transformed.y);';
const VARIANTS = {};

// The shared material. hang: swings with the roll of the ship; alive: breathes and shifts its weight;
// man, solo: a person who bends (skin.js): one of the crew, or one of the few others.
export function surface(kind = 'still') {
  if (VARIANTS[kind]) return VARIANTS[kind];
  const man = kind === 'man' || kind === 'solo', people = man || kind === 'alive' || kind === 'crew' || kind === 'sling';
  const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1, emissive: '#ffffff', emissiveIntensity: 0.9 });
  mat.name = `surface-${kind}`; mat.userData.man = man ? kind : null; mat.userData.hang = kind === 'hang';
  mat.userData.people = people; mat.userData.crew = kind === 'crew' || kind === 'sling'; // (sling: a man in his hammock)
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uDetail = detail; sh.uniforms.uSway = life.uSway; sh.uniforms.uTime = life.uTime;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>\nattribute vec4 surf; varying vec4 vSurf; varying vec2 vGrain; varying vec3 vOwn; varying float vSeed; uniform vec2 uSway; ${man ? '' : 'uniform float uTime;'}`)
      .replace('#include <color_vertex>', `vColor = color; vSurf = surf; vGrain = uv; vOwn = position; vSeed = 0.5;
#ifdef USE_INSTANCING
${people ? '' : 'vSeed = fract(float(gl_InstanceID) * 0.618034 + 0.5); vGrain += vec2(7.3, 3.1) * vSeed;'} // no two of a kind cut from the same board
#endif
#ifdef USE_INSTANCING_COLOR
if (surf.w > 0.8) vColor.rgb *= instanceColor.rgb;
#endif`)

      .replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
${kind === 'hang' || kind === 'sling' ? SWAY : ''}
${kind === 'alive' ? `float ph = instanceMatrix[3].x * 2.7 + instanceMatrix[3].z * 4.1;
transformed.xz += vec2(sin(uTime * 0.8 + ph), cos(uTime * 0.63 + ph * 1.3)) * 0.012 * max(0.0, transformed.y);
transformed.y += sin(uTime * 1.7 + ph) * 0.003 * smoothstep(0.7, 1.3, transformed.y);` : ''}
#endif`);
    if (man) bendy(sh, kind);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec4 vSurf; varying vec2 vGrain; varying vec3 vOwn; varying float vSeed; float gEdge, gMask, gFineness; vec2 gSlope, gAt;
${DETAIL_GLSL}${man ? LOOK_FRAGMENT : ''}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
${man ? 'float manGloss = 0.0;' : ''}
{ int id = int(vSurf.z * 5.0 + 0.5); // 1 wood, 2 cloth, 3 rope, 4 metal, stone and skin, 5 painted wood
  bool metal = id == 4 && vSurf.y > 0.2, polished = id == 1 && vSurf.x < 0.46;
  int layer = id == 1 ? 0 : id == 5 ? 1 : id == 2 ? 2 : id == 3 ? 3 : metal ? 4 : 5;
  // Cabinet wood is finer in the grain, and so is hair; blankets and carpets are coarser than linen.
  float k = polished ? 1.8 : id == 2 && vSurf.x > 0.96 ? 0.45 : 1.0;
  ${people ? 'vec2 scale = id == 1 ? vec2(1.0, 2.6) : vec2(k);' : 'vec2 scale = vec2(k);'}
  gAt = vGrain * scale;
  vec4 q = id == 0 ? vec4(0.0, 0.0, 0.5, 0.5) : fine(layer, gAt);
  ${man ? 'float broad = mottle(vOwn.xy * 0.8 + vOwn.z * 0.6), mid = mottle(vOwn.zy * 2.1 + vOwn.x * 1.7);' : 'float broad = mottle(vGrain * 0.31 + 0.37), mid = mottle(vGrain * 1.3 + 0.71);'} // handling, damp, fading
  float a = id == 1 ? (polished ? 0.75 : 1.15) : id == 2 ? 0.55 : id == 3 ? 0.9 : id == 5 ? 0.6 : metal ? 0.7 : ${people ? '0.28' : '0.6'};
  gSlope = q.xy * (id == 1 ? (polished ? 0.25 : 0.9) : id == 2 ? 0.8 : id == 3 ? 0.8 : id == 4 && !metal ? ${people ? '0.45' : '1.0'} : 1.0);
  gMask = q.w; gFineness = id == 0 ? 0.0 : metal ? 0.34 : id == 5 ? 0.2 : id == 4 ? 0.2 : 0.22;
  // Edges, found by how fast the surface turns: wood and paint rub pale there, metal rubs bright.
  float turn = length(fwidth(normalize(vNormal))) / max(1e-5, length(fwidth(vOwn)));
  gEdge = smoothstep(38.0, 130.0, turn) * (id == 1 || id == 5 ? 1.0 : id == 4 ? 0.55 : 0.0) * smoothstep(0.012, 0.002, length(fwidth(vOwn)));
  gEdge *= 0.35 + 1.3 * smoothstep(0.35, 0.7, mid);
  vec3 c = diffuseColor.rgb * max(0.0, 1.0 + (q.z - 0.5) * a);
  c *= id == 0 ? 1.0 : id == 5 ? 0.87 + 0.18 * broad + 0.08 * mid : 0.78 + 0.3 * broad + 0.14 * mid;
  ${people ? '' : `if (id == 1) { c *= 0.9 + 0.2 * vSeed; c = mix(c, dot(c, vec3(0.3, 0.5, 0.2)) * vec3(1.1, 1.0, 0.86), 0.35 * smoothstep(0.45, 0.8, broad)); } // old wood greys
  // Paint wears through to the wood in patches; iron rusts where the blacking has gone; brass dulls.
  if (id == 5) c = mix(c, vec3(0.30, 0.21, 0.13) * (0.5 + q.z), 0.5 * smoothstep(0.98, 1.06, q.w * 0.9 + 0.75 * (mid - 0.5)));
  if (metal) { float lum = dot(c, vec3(0.33)); if (vSurf.x > 0.5) c = mix(c, vec3(0.17, 0.075, 0.035), 0.38 * smoothstep(0.76, 1.0, q.w * 0.6 + mid * 0.6)); else c *= 1.0 - 0.38 * smoothstep(0.5, 0.95, q.w) * step(0.03, lum); }`}
  ${man ? 'c = manDress(c, vOwn, manGloss);' : ''}
  vec3 bare = id == 5 ? mix(c, vec3(0.36, 0.25, 0.15), 0.45) * 1.25 : c * 1.75 + 0.012;
  diffuseColor.rgb = mix(c, bare, clamp(gEdge, 0.0, 1.0)); }`)
      .replace('#include <roughnessmap_fragment>', `float roughnessFactor = clamp(vSurf.x + (gMask - 0.5) * gFineness * 1.6 - gEdge * 0.12${man ? ' + manGloss' : ''}, 0.05, 1.0);`)
      .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = vSurf.y;')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
normal = tilted(normal, -vViewPosition, gSlope, gAt, gl_FrontFacing ? 1.0 : -1.0);`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= diffuseColor.rgb * step(0.4, vSurf.w) * step(vSurf.w, 0.6);');
    if (man) sh.fragmentShader = sh.fragmentShader.replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
{ bool cloth = int(vSurf.z * 5.0 + 0.5) == 2; material.specularColor *= cloth ? 0.3 : vZone == 1 ? 0.75 : 1.0; material.specularColorBlended = mix(material.specularColor, diffuseColor.rgb, metalnessFactor); }`)
      .replace('#include <lights_fragment_begin>', `#define RE_Direct RE_Direct_Man\n#include <lights_fragment_begin>
{ float rim = pow(1.0 - saturate(dot(normal, geometryViewDir)), 3.0); if (int(vSurf.z * 5.0 + 0.5) == 2) reflectedLight.indirectDiffuse += rim * 0.35 * material.diffuseColor * irradiance * RECIPROCAL_PI; }`)
      .replace('#include <lights_physical_pars_fragment>', `#include <lights_physical_pars_fragment>
#undef RE_Direct
// Light goes a little way into skin and comes out red along the edge of the shadow; cloth has a nap that catches it.
void RE_Direct_Man(const in IncidentLight L, const in vec3 P, const in vec3 N, const in vec3 V, const in vec3 C, const in PhysicalMaterial M, inout ReflectedLight R) {
  RE_Direct_Physical(L, P, N, V, C, M, R); float d = dot(N, L.direction), lit = saturate(d); vec3 c = L.color * BRDF_Lambert(M.diffuseColor);
  if (vZone == 1 || vZone == 10) R.directDiffuse += c * vec3(0.16, 0.035, 0.015) * smoothstep(0.0, 0.12, d) * smoothstep(0.75, 0.1, d); // (only where the light falls: beyond it there is nothing but the grain of the shadow map)
  else if (int(vSurf.z * 5.0 + 0.5) == 2) R.directDiffuse += c * 0.45 * lit * pow(1.0 - saturate(dot(N, V)), 3.0);
}`);
  };
  mat.customProgramCacheKey = () => `surface-${kind}`;
  return (VARIANTS[kind] = mat);
}
export const surfaces = () => ['still', 'hang', 'alive', 'man', 'solo', 'crew', 'sling'].map(surface);

// Moves the skin of a man with his bones: for his material, and for that of his shadow.
export function bendy(sh, kind) {
  sh.uniforms.uBones = { value: rows[kind].map }; sh.uniforms.uTime = life.uTime;
  sh.vertexShader = sh.vertexShader.replace('#include <common>', `#include <common>\nuniform float uTime;\n${BLINK}${SKIN_VERTEX}`)
    .replace('#include <uv_vertex>', 'manBuild();\n#include <uv_vertex>')
    .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = normalize(mat3(manM) * normal);')
    .replace('#include <begin_vertex>', 'vec3 transformed = (manM * vec4(manAt, 1.0)).xyz;');
}
// A man farther off is drawn with fewer triangles: corners that lie within one cell of a grid, on the same limb and the same stuff and facing alike, become
// one of them. The points themselves are shared by all, so this costs nothing to load.
export const DETAIL = [0, 0.014, 0.034, 0.06]; // m: the cell, for each step
const coarse = new Map();
function thinned(name, step) {
  const g = model(name).geo; if (!step) return g.index; const key = `${name}|${step}`; if (coarse.has(key)) return coarse.get(key);
  const c = DETAIL[step], P = g.attributes.position.array, N = g.attributes.normal.array, I = g.attributes.skinI.array, W = g.attributes.skinW.array, S = g.attributes.surf.array, first = new Map(), n = P.length / 3, to = new Uint32Array(n);
  for (let i = 0; i < n; i++) {
    const a = N[i * 4], b = N[i * 4 + 1], d = N[i * 4 + 2], A = Math.abs(a), B = Math.abs(b), D = Math.abs(d), face = A > B && A > D ? (a > 0 ? 0 : 1) : B > D ? (b > 0 ? 2 : 3) : d > 0 ? 4 : 5;
    let k = Math.floor((P[i * 3] + 1) / c); k = k * 256 + Math.floor(P[i * 3 + 1] / c); k = k * 256 + Math.floor((P[i * 3 + 2] + 1) / c); k = k * 16 + W[i * 4 + 3]; k = k * 64 + I[i * 4]; k = k * 8 + Math.round(S[i * 4 + 2] / 51); k = k * 6 + face;
    if (!first.has(k)) first.set(k, i); to[i] = first.get(k);
  }
  const X = g.index.array, out = []; for (let t = 0; t < X.length; t += 3) { const a = to[X[t]], b = to[X[t + 1]], d = to[X[t + 2]]; if (a !== b && b !== d && a !== d) out.push(a, b, d); }
  const r = new THREE.BufferAttribute(n > 65535 ? Uint32Array.from(out) : Uint16Array.from(out), 1); coarse.set(key, r); return r;
}
// Meshes for n men in one kit: his body and his head, each man with a row of the texture (skin.js). step: how coarse (DETAIL).
export function men(kit, n, kind = 'man', step = 0) {
  return Object.fromEntries(['body', 'head'].map((part) => {
    const name = `w_${kit}_${part}`, src = model(name).geo, g = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(src.attributes)) g.setAttribute(k, a);
    g.setIndex(thinned(name, step)); g.boundingBox = src.boundingBox; g.boundingSphere = src.boundingSphere; g.name = name; const row = new THREE.InstancedBufferAttribute(new Float32Array(n), 1); row.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aRow', row);
    const m = new THREE.InstancedMesh(g, surface(kind), n); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(n * 3).fill(1), 3); m.instanceColor.setUsage(THREE.DynamicDrawUsage);
    m.name = name; m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.userData.who = new Int16Array(n); m.userData.rows = rows[kind]; return [part, m];
  }));
}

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
