// Window glass: the stern windows and the skylight. Old crown glass, a little uneven. By day it is dark and
// shiny from outside and nearly clear from within; after dark the lamplight fills it, seen from outside.
import * as THREE from 'three';
import { detail, DETAIL_GLSL } from './detail.js';

// The faces of the mesh look outward. emissiveIntensity is the lamplight (0 by day).
export function windowGlass() {
  const mat = new THREE.MeshStandardMaterial({ color: '#1d2a33', roughness: 0.08, metalness: 0.3, emissive: '#ffb562', emissiveIntensity: 0, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  mat.forceSinglePass = true;
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uDetail = detail;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vPane;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPane = uv;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec2 vPane;\n${DETAIL_GLSL}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
vec2 light = floor(vPane * vec2(3.1, 3.15)); float own = hash1(light + 3.0); // each light set a little differently
normal = tilted(normal, -vViewPosition, (vec2(own, hash1(light + 9.0)) - 0.5) * 0.05 + (vec2(mottle(vPane * 0.33), mottle(vPane * 0.33 + 0.5)) - 0.5) * 0.12, vPane, gl_FrontFacing ? 1.0 : -1.0);`)
      // From within, a lamp's reflection must not break up into sparks over the view.
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nif (!gl_FrontFacing) roughnessFactor = 0.4;')
      .replace('#include <emissivemap_fragment>', `float lamp = gl_FrontFacing ? clamp(emissive.r, 0.0, 1.0) : 0.0;
totalEmissiveRadiance *= gl_FrontFacing ? 0.8 + 0.4 * own : 0.0;`)
      .replace('#include <opaque_fragment>', `float graze = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 4.0);
diffuseColor.a *= gl_FrontFacing ? mix(mix(0.55, 0.94, graze), 0.62, lamp) : mix(0.07, 0.45, graze);
#include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'window-glass';
  return mat;
}
