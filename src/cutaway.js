// Ways of looking inside: peel the decks away down to a level, cut the near side open,
// or make the hull see-through. Cuts are done in the ship's own frame, following the sheer.
import * as THREE from 'three';
import { DECK, HOLD_FLOOR, TIERS, deckY, halfBreadth, railTop, sheer } from './config.js';
import { skin } from './walls.js';
import { LEVEL_ORDER } from './obstacles.js';
import { detail, DETAIL_GLSL } from './detail.js';
import { life, SWAY, bendy } from './models.js';
import { WATER_Z } from './sea.js';
import { reveal, roomEye, roomSun, roomCut, REVEAL_GLSL } from './reveal.js';

// Cut height for each level: just under the beams of the deck above.
export const LEVELS = {
  all: Infinity,
  quarterdeck: DECK.poop - 0.52,
  upper: DECK.qd - 0.52,
  middle: DECK.upper - 0.52,
  lower: DECK.middle - 0.52,
  orlop: DECK.lower - 0.52,
  hold: DECK.orlop - 0.52,
};
// Used by the sailor view only (not a button): everything above head height on the poop.
export const SAILOR_LEVELS = { poop: DECK.poop + 2.1 };

// Daylight through the open ports: each is a pane of sky in the ship's side, and lights what stands before it.
// Worked out at the points of each mesh, for it changes slowly. The three ports nearest along each side are summed; tiers 0 lower, 1 middle, 2 upper.
const GUNDECKS = TIERS.slice(0, 3), num = (v) => v.toFixed(3);
const PORT_AT = GUNDECKS.flatMap((t) => t.xs.map((x) => { const y = DECK[t.deck] + t.cy + sheer(x); return new THREE.Vector2(x, halfBreadth(x, y) - skin(x, y)); }));
const EVEN = GUNDECKS.map((t) => ({ x0: t.xs[0], dx: (t.xs[t.xs.length - 1] - t.xs[0]) / (t.xs.length - 1), count: t.xs.length, w: t.w, h: t.h })); // (they stand evenly to within half a space: enough to find the nearest)
const PORTS_GLSL = `
uniform vec3 uPortSky, uPortOpen; uniform float uBelow; varying vec3 vPortLight;
uniform vec2 uPortAt[${PORT_AT.length}]; // each port: x, and the inner face of the side
vec3 portLight(vec3 p, vec3 n) {
  float up = p.y - 0.85 * pow((p.x - 2.0) / 28.0, 2.0);
  if (up < 0.95 || up > 7.2) return vec3(0.0);
  int d = up < 3.05 ? 0 : up < 5.15 ? 1 : 2, first = d == 0 ? 0 : d == 1 ? ${EVEN[0].count} : ${EVEN[0].count + EVEN[1].count};
  ${['x0', 'dx', 'count', 'w', 'h'].map((k) => `float ${k} = d == 0 ? ${num(EVEN[0][k])} : d == 1 ? ${num(EVEN[1][k])} : ${num(EVEN[2][k])};`).join(' ')}
  float cy = d == 0 ? ${num(DECK.lower + GUNDECKS[0].cy)} : d == 1 ? ${num(DECK.middle + GUNDECKS[1].cy)} : ${num(DECK.upper + GUNDECKS[2].cy)}, near = floor((p.x - x0) / dx + 0.5), sum = 0.0;
  for (int k = -1; k <= 1; k++) {
    float i = near + float(k);
    float is = step(-0.5, i) * step(i, count - 0.5), z; vec2 at = uPortAt[first + int(clamp(i, 0.0, count - 1.0))]; z = at.y;
    vec3 l = vec3(at.x, p.y - up + cy, z) - p, m = vec3(l.xy, -z - p.z); // starboard, larboard
    float a = dot(l, l), b = dot(m, m); l *= inversesqrt(a); m *= inversesqrt(b);
    sum += is * w * h * (max(0.0, dot(n, l) * 0.85 + 0.15) * max(0.0, l.z) / (3.1416 * a + w * h) + max(0.0, dot(n, m) * 0.85 + 0.15) * max(0.0, -m.z) / (3.1416 * b + w * h));
  }
  return uPortSky * uPortOpen[d] * sum;
}`;

// What a cut goes through is solid. Every timber is a closed body, so where the cut has taken its near side
// away, its far side is seen from within: there the sawn face is drawn, as it lies on the plane of the cut.
const SAWN = `
{ // back along the line of sight to where it came in through the cut
  vec3 eye = (uShipInv * vec4(cameraPosition, 1.0)).xyz, d = isOrthographic ? -mat3(uShipInv) * vec3(viewMatrix[0].z, viewMatrix[1].z, viewMatrix[2].z) * 200.0 : vCutPos - eye;
  float tz = (vCutPos.z * uCutSide - uCutZ) / (d.z * uCutSide), ty = 0.0; vec3 q = vCutPos;
  for (int i = 0; i < 3; i++) { float e = (q.x - 2.0) / 28.0; ty += (q.y - uCutY - 0.85 * e * e) / (d.y - 0.0607 * e * d.x); q = vCutPos - ty * d; }
  if (d.z * uCutSide >= 0.0 || tz < 0.0 || tz > 1.0) tz = 9.0;
  if (d.y >= 0.0 || ty < 0.0 || ty > 1.0) ty = 9.0;
  level = ty < tz; sawnBack = min(ty, tz); sawnTo = level ? vec3(0.0, 1.0, 0.0) : vec3(0.0, 0.0, uCutSide);
  if (uRoomK > 0.01) { // or to where it came into the opened room: through its top, its near side or an end
    vec3 r = roomSpace(vCutPos), e = (uRoomEye.w > 0.5 ? r - uRoomEye.xyz : uRoomEye.xyz * -200.0) + 1e-5, a = (uRoomLo - r) / e, b = (uRoomHi - r) / e, n = min(a, b), f = max(a, b);
    float s = e.z > 0.0 ? -1.0 : 1.0, slope = e.z * s - uRoomSide.y * e.x, near = slope < 0.0 ? (uRoomSide.x + uRoomSide.y * r.x - r.z * s) / slope : -9.0;
    float t = max(max(n.x, near), max(n.y, n.z));
    if (t < 0.0 && t > -1.0 && t < min(f.x, min(f.y, f.z)) && -t < sawnBack && roomBehind(r + (t - 0.002) * e, 0.0)) {
      sawnBack = -t; level = t == n.y; sawnTo = level ? vec3(0.0, 1.0, 0.0) : t == n.x ? vec3(-sign(e.x), 0.0, 0.0) : vec3(0.0, 0.0, s);
    }
  }
  if (sawnBack > 1.0) discard;
  sawnAt = vCutPos - sawnBack * d;
}`;

// Many models are bodies within bodies (a mast in its hoops, a bolt in its timber), and what lies inside must not show
// before the sawn face. So the face is drawn at its true depth, but only where the cut really passes through the model:
// where more of its far sides than of its near sides are left along the line of sight. That is counted in the stencil.
function counted(far, hang) {
  const op = far ? THREE.IncrementWrapStencilOp : THREE.DecrementWrapStencilOp;
  const mat = new THREE.MeshBasicMaterial({ side: far ? THREE.BackSide : THREE.FrontSide, colorWrite: false, depthWrite: false, depthTest: false, stencilWrite: true, stencilFunc: THREE.AlwaysStencilFunc, stencilFail: op, stencilZFail: op, stencilZPass: op });
  if (hang) mat.onBeforeCompile = (sh) => swayed(sh);
  mat.customProgramCacheKey = () => `counted${hang ? '-hang' : ''}`;
  return mat;
}
export function swayed(sh) { sh.uniforms.uSway = life.uSway; sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uSway;').replace('#include <begin_vertex>', `#include <begin_vertex>\n${SWAY}`); }

export class Cutaway {
  constructor(ship, sun, rooms) {
    this.ship = ship;
    this.sun = sun;
    this.rooms = rooms;
    this.uniforms = {
      uShipInv: { value: new THREE.Matrix4() },
      uCutY: { value: 1e5 },
      uCutZ: { value: 1e5 },
      uCutSide: { value: 1 },
    };
    // Light that finds its way below when you stand between decks with the ship whole: 1 = as outside.
    this.uniforms.uBelow = { value: 1 };
    this.uniforms.uPortSky = { value: new THREE.Color() }; this.uniforms.uPortOpen = { value: new THREE.Vector3() };
    this.uniforms.uWet = { value: 0 }; // rain on whatever lies open to the sky
    // The rig is never sliced lengthwise (cutaway drawings keep masts and sails whole).
    this.rigCutZ = { value: 1e5 };
    // The shell is never peeled below the waterline (there would be no water to hold back).
    this.shellCutY = { value: 1e5 };
    // Tall men stood taller than the beams: people are cut a head higher than the ship.
    this.headCutY = { value: 1e5 };
    this.level = 'all';
    this.cutZ = 1e5;
    this.xray = false;
    this.sectioned = false;
    this.box = null; // the one room opened in the whole ship (see reveal.js)
    this.applied = new WeakSet();
    this.limits = new WeakMap(); // by material, how it was cut: for the label mode, which must not find what is cut away (pick.js)
    this.sections = [];
    this.section();
    this.applyAll();
  }

  applyAll() {
    // Hull, interior and fittings first: a material shared with the rig keeps the hull's cut.
    const rigRoots = [this.ship.rig.group, ...Object.values(this.ship.flags).map((f) => f.mesh)];
    const inRig = (o) => { if (o.userData.side) return false; for (let p = o; p; p = p.parent) if (rigRoots.includes(p)) return true; return false; };
    const pass = (rig) => this.ship.body.traverse((o) => {
      if (!o.material || inRig(o) !== rig) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) this.inject(m, rig, !!o.userData.shell);
      // Shadows are cut along with the thing that casts them.
      if (o.castShadow) o.customDepthMaterial = this.depth(rig, !!o.userData.shell, !!o.material.userData?.people, !!o.material.userData?.crew, o.material.userData?.man);
    });
    pass(false);
    pass(true);
  }

  // Does the cut leave a man who stands with his middle here (ship's axes)?
  keeps(x, y, z) { return y <= this.headCutY.value + 0.85 * ((x - 2) / 28) ** 2 && z * this.uniforms.uCutSide.value <= this.uniforms.uCutZ.value; }

  // Is this spot of a thing with such a material still there? (p in the ship's axes) The same sums as in the shaders below.
  leaves(p, { rig = false, shell = false, people = false } = {}) {
    const U = this.uniforms, y = shell ? this.shellCutY : people ? this.headCutY : U.uCutY, z = rig ? this.rigCutZ : U.uCutZ;
    return p.y <= y.value + 0.85 * ((p.x - 2) / 28) ** 2 && p.z * U.uCutSide.value <= z.value && roomCut(p, people ? 0.62 : 0) !== 1;
  }

  // A sawn face for everything built of solid timber: drawn only while she is cut.
  section() {
    const mats = {}, S = this.ship, hull = S.body.getObjectByName('hull');
    this.side = new THREE.DataTexture(new Float32Array(SIDE_N * 4), SIDE_N, 1, THREE.RGBAFormat, THREE.FloatType);
    const within = (o, root) => { for (let p = o; p; p = p.parent) if (p === root) return true; return false; };
    let order = 3; // timber is all one colour and is counted together; everything else by itself
    const layer = (o, mat, at, capped) => {
      const m = o.isInstancedMesh ? new THREE.InstancedMesh(o.geometry, mat, 0) : new THREE.Mesh(o.geometry, mat);
      if (o.isInstancedMesh) { m.instanceMatrix = o.instanceMatrix; m.count = o.count; m.frustumCulled = o.frustumCulled; m.boundingSphere = o.boundingSphere; }
      m.name = `${o.name}-section`; m.userData = { shell: !!o.userData.shell, section: true, capped, far: within(o, S.rig.group) || /^boat/.test(o.name) }; m.visible = false; m.receiveShadow = false; m.renderOrder = at;
      this.sections.push(m); o.add(m);
    };
    const add = (o, kind) => {
      const hang = !!o.material.userData?.hang, capped = !!o.geometry.userData.closed && kind !== 'wall', key = `${!!o.userData.shell}|${hang}`, at = !capped ? 0 : kind === 'timber' ? 1 : (order += 2);
      if (capped) for (const far of [true, false]) layer(o, mats[`${far}|${key}`] ??= counted(far, hang), at, true);
      layer(o, mats[`${kind}|${capped}|${key}`] ??= sawn(kind, this.side, hang, capped), at + (capped ? 1 : 0), capped);
    };
    const all = []; S.body.traverse((o) => { if (o.isMesh) all.push(o); });
    for (const o of all) {
      if (within(o, S.rig.group)) { // masts and spars are cut with the hull (they share its material); ropes and sails are not
        if (o.name === 'channels') o.geometry.userData.closed = true;
        if (o.geometry.userData.closed) add(o, /^(mast|yard|gaff|boom|bowsprit|channels)/.test(o.name) ? 'timber' : 'prop');
      }
      else if (within(o, hull) || within(o, S.interior)) { if (!/glass$/.test(o.name)) add(o, o.name === 'ballast' ? 'stone' : /^(planking|innerPlanking|bulwark|hull_ports|stern)$/.test(o.name) ? 'wall' : /^(hull_(keel|head|hammocks|nettings)|figurehead|\w+_(carving|lining|room)|stove_flue)$/.test(o.name) ? 'prop' : 'timber'); } else if (o.geometry.userData.closed || /_moving(_part)?$/.test(o.name)) add(o, /capstan(?!_bars)|bitts/.test(o.name) ? 'timber' : 'prop'); // furniture and guns
    }
  }

  depth(rig, shell, people, crew, man = null) {
    const k = (rig ? 'R' : '') + (shell ? 'S' : '') + (people ? 'P' : '') + (crew ? 'M' : '') + (man ?? '');
    this.depths ||= {};
    if (!this.depths[k]) { this.depths[k] = new THREE.MeshDepthMaterial(); if (man) { this.depths[k].onBeforeCompile = (sh) => bendy(sh, man); this.depths[k].customProgramCacheKey = () => man; } Object.assign(this.depths[k].userData, { people, crew, depth: true }); this.inject(this.depths[k], rig, shell); }
    return this.depths[k];
  }

  inject(mat, rig = false, shell = false) {
    if (this.applied.has(mat)) return;
    this.applied.add(mat);
    this.limits.set(mat, { rig, shell, people: !!mat.userData.people });
    const people = !!mat.userData.people, crew = !!mat.userData.crew, depth = !!mat.userData.depth, ports = !depth && !rig && !!mat.isMeshStandardMaterial;
    const cloth = rig && mat.side === THREE.DoubleSide; // sails and flags veil more than ropes do
    if (rig && !depth) mat.alphaToCoverage = true; // lets sails and ropes before an open room turn ghostly
    const U = this.uniforms;
    const prev = mat.onBeforeCompile;
    const prevKey = mat.customProgramCacheKey ? mat.customProgramCacheKey() : '';
    mat.onBeforeCompile = (sh, r) => {
      if (prev) prev.call(mat, sh, r);
      sh.uniforms.uShipInv = U.uShipInv;
      Object.assign(sh.uniforms, reveal, { uRoomEye: depth ? roomSun : roomEye });
      sh.uniforms.uCutY = shell ? this.shellCutY : people ? this.headCutY : U.uCutY;
      sh.uniforms.uCutZ = rig ? this.rigCutZ : U.uCutZ;
      sh.uniforms.uCutSide = U.uCutSide;
      sh.uniforms.uBelow = U.uBelow;
      sh.uniforms.uWet = U.uWet;
      if (!depth) Object.assign(sh.uniforms, { uPortSky: U.uPortSky, uPortOpen: U.uPortOpen, uPortAt: { value: PORT_AT } });
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nuniform mat4 uShipInv;\nvarying vec3 vCutPos;' + (people ? '\nvarying vec3 vMan;' : '') + (crew ? '\nattribute vec3 aMan;' : '') + (ports ? PORTS_GLSL : ''))
        .replace('#include <project_vertex>', `#include <project_vertex>
vec4 cutP = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
cutP = instanceMatrix * cutP;
#endif
vCutPos = (uShipInv * modelMatrix * cutP).xyz;
${people ? `// A man is not sawn through: he is there or he is not, by where he stands (or hangs in his hammock).
cutP = vec4(0.0, position.y < -0.01 ? -0.4 : 0.9, 0.0, 1.0);
#ifdef USE_INSTANCING
cutP = instanceMatrix * cutP;
#endif
${crew ? 'cutP = vec4(aMan, 1.0); // (his parts have places of their own)\n' : ''}vMan = (uShipInv * modelMatrix * cutP).xyz;` : ''}
${ports ? 'vPortLight = uBelow < 0.98 ? (1.0 - uBelow) * portLight(vCutPos, mat3(uShipInv) * inverseTransformDirection(transformedNormal, viewMatrix)) : vec3(0.0);' : ''}`);
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform float uCutY, uCutZ, uCutSide, uBelow, uWet;\nvarying vec3 vCutPos;' + (people ? '\nvarying vec3 vMan;' : '') + REVEAL_GLSL + (ports ? '\nvarying vec3 vPortLight;' : ''))
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
{ vec3 at = ${people ? 'vMan' : 'vCutPos'}; float cutSheer = 0.85 * pow((at.x - 2.0) / 28.0, 2.0);
  if (at.y > uCutY + cutSheer || at.z * uCutSide > uCutZ) discard; }
int inWay = roomCut(vCutPos, ${people ? '0.62' : '0.0'});
${rig && !depth ? 'if (inWay == 1 && uRoomDither > 0.5 && mod(floor(gl_FragCoord.x) + 2.0 * floor(gl_FragCoord.y), 5.0) > 0.5) discard;' + (cloth ? '\nif (inWay == 1 && uRoomDither < 0.5 && uRoomK > 0.5 && mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.0) > 0.5) discard;' : '') : 'if (inWay == 1) discard;'}`)
        // The room stands out a little from the rest of the ship, and its edge is drawn as sawn timber.
        .replace('#include <opaque_fragment>', `#include <opaque_fragment>
if (uRoomK > 0.01) {
  vec3 q = roomSpace(vCutPos);
  bool within = all(greaterThan(q, uRoomLo - 0.4)) && all(lessThan(q, uRoomHi + vec3(0.4, 0.7, 0.4)));
  gl_FragColor.rgb *= mix(vec3(1.0), within ? vec3(1.08, 1.02, 0.93) : vec3(0.7, 0.72, 0.76), uRoomK * uRoomLit);
  ${rig ? 'if (inWay == 1) gl_FragColor.a = mix(1.0, 0.25, uRoomK);' : 'if (inWay == 2) gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.62, 0.4, 0.17), 0.85 * uRoomLit);'}
}`)
        // Wet wood and iron are darker and shine; the poop, quarterdeck, forecastle and waist lie open.
        .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
{ float up = vCutPos.y - 0.85 * pow((vCutPos.x - 2.0) / 28.0, 2.0), waist = step(1.4, vCutPos.x) * step(vCutPos.x, 15.4) * step(abs(vCutPos.z), 4.6);
  float open = max(smoothstep(vCutPos.x < -13.4 ? 9.0 : 7.1, vCutPos.x < -13.4 ? 9.15 : 7.25, up), waist * smoothstep(5.1, 5.25, up));
  float wet = uWet * max(open, step(7.6, abs(vCutPos.z)) * 0.7), top = clamp(dot(normal, (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.0, 1.0);
  material.diffuseColor *= 1.0 - 0.38 * wet;
  material.roughness = mix(material.roughness, 0.16 + material.roughness * 0.25, wet * (0.35 + 0.65 * top)); }`)
        // Sky light only: the sun's own beams through the ports and hatches stay as they are. Darkest
        // on the orlop and in the hold; the waist lies open amidships.
        .replace('#include <aomap_fragment>', `#include <aomap_fragment>
{ float up = vCutPos.y - 0.85 * pow((vCutPos.x - 2.0) / 28.0, 2.0), waist = smoothstep(0.0, 2.5, vCutPos.x) * smoothstep(17.5, 15.0, vCutPos.x);
  float deep = mix(0.3, 0.42, smoothstep(0.6, 1.2, up)), k = mix(deep, mix(0.55, 0.95, waist), smoothstep(4.7, 5.3, up));
  k = mix(1.0, mix(k, 1.0, smoothstep(6.7, 7.2, up)), 1.0 - uBelow);
  reflectedLight.indirectDiffuse *= k; reflectedLight.indirectSpecular *= k;
  ${ports ? 'reflectedLight.indirectDiffuse += vPortLight * BRDF_Lambert(material.diffuseColor);' : ''} }`);
    };
    mat.customProgramCacheKey = () => `${prevKey}|cut${rig ? 'R' : ''}${cloth ? 'C' : ''}${shell ? 'S' : ''}${people ? 'P' : ''}${crew ? 'M' : ''}`;
    mat.needsUpdate = true;
  }

  get active() { return this.level !== 'all' || this.cutZ < 50 || !!this.box; }

  get opened() { return reveal.uRoomK.value; }

  // Open one room (a box from reveal.js) and leave the ship whole about it; null shuts it again.
  openBox(box) {
    if (box?.level !== this.box?.level) this.culled = null;
    this.box = box;
  }

  // Where a thing stands, or each of its copies: boxes in the ship's frame, kept until the copies are moved.
  reach(o, into) {
    const n = o.isInstancedMesh ? o.count : 1, key = o.isInstancedMesh ? `${n}|${o.instanceMatrix.version}` : '';
    if (o.userData.reach?.key === key) return o.userData.reach.boxes;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    o.updateWorldMatrix(true, false);
    const base = into.clone().multiply(o.matrixWorld), m = new THREE.Matrix4();
    const boxes = Array.from({ length: n }, (_, i) => { if (o.isInstancedMesh) { o.getMatrixAt(i, m); m.premultiply(base); } else m.copy(base); return o.geometry.boundingBox.clone().applyMatrix4(m); });
    o.userData.reach = { key, boxes };
    return boxes;
  }

  // The sawn faces are drawn only for what the cut can reach (with room to spare for what moves).
  showSections() {
    const { uCutY: { value: cy }, uCutZ: { value: cz }, uCutSide: { value: side } } = this.uniforms, R = reveal, room = R.uRoomK.value > 0 && !this.ship.cutOpen, into = this.ship.body.matrixWorld.clone().invert();
    const lo = R.uRoomLo.value.clone(), hi = R.uRoomHi.value.clone(); if (room && this.box) { lo.min(this.box.lo); hi.max(this.box.hi); }
    for (const m of this.sections) {
      m.visible = !this.xray && (this.ship.cutOpen || (room && m.userData.capped));
      if (!m.visible) continue;
      if (m.userData.far) { m.visible = !room || /^(mast|bowsprit)/.test(m.name); continue; } // (yards swing and boats are hoisted out; neither stands in a room)
      m.visible = this.reach(m.parent, into).some((b) => {
        if (!room) return (b.max.y > cy - 0.3 && b.min.y < cy + 1.5) || (b.max.z > cz * side - 1.5 && b.min.z < cz * side + 1.5);
        // In an opened room: what crosses its top or its sides, not what stands within it or on another deck.
        const xc = Math.min(Math.max((b.min.x + b.max.x) / 2, lo.x), hi.x), y = R.uRoomDeck.value.x + R.uRoomDeck.value.y * xc, top = y + hi.y;
        if (b.max.x < lo.x - 1.5 || b.min.x > hi.x + 1.5 || b.max.z < lo.z - 1.5 || b.min.z > hi.z + 1.5 || b.max.y < y - 0.3 || b.min.y > top + 0.3) return false;
        return b.max.y > top - 0.3 || b.min.x < lo.x + 1.5 || b.max.x > hi.x - 1.5 || b.min.z < lo.z + 1.5 || b.max.z > hi.z - 1.5;
      });
    }
  }

  // Ease the opening toward the room wanted, seen from where the camera stands now.
  look(camera, sunDir, dt) {
    const R = reveal, b = this.box, e = 1 - Math.exp(-dt * 7), was = R.uRoomK.value;
    if (b) {
      const k = was < 0.02 ? 1 : e; // opens where it is wanted; from room to room it slides
      R.uRoomLo.value.lerp(b.lo, k); R.uRoomHi.value.lerp(b.hi, k);
      R.uRoomDeck.value.lerp(b.deck, k); R.uRoomSide.value.lerp(b.side, k);
      R.uRoomLit.value += (b.lit - R.uRoomLit.value) * k;
    }
    R.uRoomK.value = b ? Math.min(1, was + (1.001 - was) * e) : was < 0.02 ? 0 : was * (1 - e);
    // (the sailor's opening is a new box every frame: look again only when it has moved, or has shut)
    const at = !R.uRoomK.value ? '' : b ? `${b.level}|${[b.lo.x, b.hi.x, b.lo.z, b.hi.z].map(Math.round)}` : 'closing';
    if (at !== (this.roomShown ?? '')) { this.roomShown = at; this.showSections(); }
    if (!R.uRoomK.value) return;
    const inv = this.uniforms.uShipInv.value, d = R.uRoomDeck.value, v = new THREE.Vector3();
    camera.updateMatrixWorld();
    if (camera.isPerspectiveCamera) {
      v.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(inv);
      roomEye.value.set(v.x, v.y - d.x - d.y * v.x, v.z, 1);
    } else {
      v.setFromMatrixColumn(camera.matrixWorld, 2).transformDirection(inv);
      roomEye.value.set(v.x, v.y - d.y * v.x, v.z, 0);
    }
    v.copy(sunDir).transformDirection(inv);
    roomSun.value.set(v.x, v.y - d.y * v.x, v.z, 0);
  }

  setLevel(name) {
    this.level = name;
    const y = LEVELS[name] ?? SAILOR_LEVELS[name];
    this.uniforms.uCutY.value = Number.isFinite(y) ? y : 1e5;
    this.shellCutY.value = Math.max(this.uniforms.uCutY.value, 0.6);
    this.headCutY.value = this.uniforms.uCutY.value + 0.62;
    this.refresh();
  }

  // 0 = closed, 1 = cut open to the centreline (the starboard half removed, the keel and rudder sawn through).
  setCut(f) {
    this.cutZ = f <= 0.001 ? 1e5 : 9 - f * 8.97;
    this.uniforms.uCutZ.value = this.cutZ;
    this.uniforms.uCutSide.value = 1;
    this.refresh();
  }

  // The whole ship sawn down the middle and seen from the side, keel and all: the near half and the sea before her taken away.
  setSection(on) {
    this.sectioned = on;
    reveal.uSeaCut.value = on ? WATER_Z : 1e5;
    if (this.water) this.water.visible = on;
    this.setCut(on ? 1 : 0);
  }

  // Cut away everything beyond z = c on one side (side +1 starboard, -1 larboard).
  setCutPlane(c, side) {
    this.cutZ = c;
    this.uniforms.uCutZ.value = c;
    this.uniforms.uCutSide.value = side;
    this.refresh();
  }

  setXray(on) {
    this.xray = on;
    this.ship.body.traverse((o) => {
      if (!o.isMesh || !o.userData.shell || o.userData.section) return;
      const m = o.material;
      if (!o.userData.solid) o.userData.solid = { transparent: m.transparent, opacity: m.opacity, depthWrite: m.depthWrite };
      const s = o.userData.solid;
      m.transparent = on ? true : s.transparent;
      m.opacity = on ? 0.14 : s.opacity;
      m.depthWrite = on ? false : s.depthWrite;
      m.needsUpdate = true;
    });
    this.refresh();
  }

  refresh() {
    this.ship.cutOpen = this.level !== 'all' || this.cutZ < 50;
    for (const a of this.ship.fittings.stowed) a.visible = !['middle', 'lower', 'orlop', 'hold'].includes(this.level);
    this.ship.chimneyShown = ['all', 'poop'].includes(this.level) && this.cutZ > 50;
    this.showSections();
    if (this.shellCutY.value < 100) { // where the ship's side lies at the height of the cut
      const d = this.side.image.data, y = (x) => this.shellCutY.value + sheer(x);
      for (let i = 0; i < SIDE_N; i++) { const x = -33 + 66 * i / (SIDE_N - 1), z = halfBreadth(x, y(x)), s = (halfBreadth(x + 0.05, y(x)) - halfBreadth(x - 0.05, y(x))) * 10; d[i * 4] = z; d[i * 4 + 1] = z - skin(x, y(x)) * Math.hypot(1, s); }
      this.side.needsUpdate = true;
    }
    this.culled = null;
  }

  // Which decks are worth drawing: those peeled away are not, nor those hidden under a deck.
  shown(level, inboard) {
    const i = LEVEL_ORDER.indexOf(level);
    if (this.box) { const b = LEVEL_ORDER.indexOf(this.box.level); if (i === b || i === b - 1) return true; }
    if (this.level === 'all') {
      if (this.cutZ < 50 || this.xray || inboard) return true;
      return i >= 3 || (i === 2 && this.ship.portsOpen > 0.02); // through the hatches; through open ports
    }
    const top = LEVEL_ORDER.indexOf({ quarterdeck: 'qd' }[this.level] ?? this.level);
    return i <= top && (i >= top - 1 || this.cutZ < 50);
  }

  update(camera) {
    this.uniforms.uShipInv.value.copy(this.ship.body.matrixWorld).invert();
    const p = this.ship.body.worldToLocal(camera.position.clone());
    const inboard = this.level === 'all' && p.x > -31 && p.x < 29 && p.y < Math.min(railTop(p.x), deckY('qd', p.x) + 1.4) && Math.abs(p.z) < halfBreadth(p.x, p.y);
    this.inboard = inboard; this.eye = p;
    const key = `${this.box?.level}|${this.level}|${this.cutZ < 50}|${this.xray}|${inboard}|${this.ship.portsOpen > 0.02}`;
    if (key === this.culled) return;
    this.culled = key;
    const S = this.ship;
    for (const l of LEVEL_ORDER) {
      const on = this.shown(l, inboard);
      for (const o of [S.interior.userData.levels[l], S.stock.levels[l], this.rooms.levels[l], S.fittings.levels[l]]) if (o) o.visible = on;
    }
    for (const { mesh, list, tampions } of [...S.guns.barrels, ...S.guns.carriages]) for (const m of [mesh, tampions]) if (m) m.visible = this.shown(list[0].tier.deck, inboard) || (this.level === 'all' && this.ship.cur.runOut > 0.02);
  }
}

// End grain and saw marks. The frames of the side stand shoulder to shoulder, each a tree of its own.
// kind: wall (the ship's side), timber, stone (the ballast) or prop (furniture and guns, in their own colours).
const SIDE_N = 512;
function sawn(kind, side, hang = false, capped = false) {
  const mat = new THREE.MeshStandardMaterial({ side: THREE.BackSide, roughness: 0.85, vertexColors: kind === 'prop' });
  if (capped) Object.assign(mat, { stencilWrite: true, stencilFunc: THREE.NotEqualStencilFunc, stencilRef: 0, stencilFail: THREE.ZeroStencilOp, stencilZFail: THREE.ZeroStencilOp, stencilZPass: THREE.ZeroStencilOp });
  const wall = kind === 'wall', deep = wall || capped || kind === 'stone', stone = kind === 'stone', prop = kind === 'prop';
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uDetail = detail; sh.uniforms.uSide = { value: side };
    if (hang) swayed(sh);
    if (deep) sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nflat varying vec2 vLens;').replace('#include <project_vertex>', '#include <project_vertex>\nvLens = vec2(projectionMatrix[2][2], projectionMatrix[3][2]);');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform mat4 uShipInv; uniform sampler2D uSide; vec3 sawnAt, sawnTo; bool level; float sawnBack;${deep ? ' flat varying vec2 vLens;\nvoid atCut() { float z = isOrthographic ? -vViewPosition.z + 200.0 * sawnBack : -vViewPosition.z * (1.0 - sawnBack); gl_FragDepth = clamp((isOrthographic ? vLens.x * z + vLens.y : -(vLens.x * z + vLens.y) / z) * 0.5 + 0.5, 0.0, 1.0); }' : ''}\n${DETAIL_GLSL}`)
      .replace('#include <map_fragment>', `${SAWN}
${capped ? `${prop ? 'sawnBack += (1.0 - sawnBack) * 2e-4; ' : ''}atCut(); // (what stands on a timber, a hair before it where both are cut)` : wall ? `gl_FragDepth = gl_FragCoord.z;
if (level) { // mouldings and racks let into the side must not show through its sawn top: give that its true depth
  float i = (sawnAt.x + 33.0) / 66.0 * ${(SIDE_N - 1).toFixed(1)}; vec2 w = mix(texelFetch(uSide, ivec2(int(i), 0), 0).xy, texelFetch(uSide, ivec2(int(i) + 1, 0), 0).xy, fract(i));
  if (i > 0.0 && i < ${(SIDE_N - 1).toFixed(1)} && abs(sawnAt.z) < w.x && abs(sawnAt.z) > w.y) atCut();
}` : stone ? `gl_FragDepth = gl_FragCoord.z; if (sawnAt.y < ${(HOLD_FLOOR + 0.03).toFixed(2)}) atCut(); // it lies in the hold's lining, which must not show before it` : ''}
{ vec2 m = level ? sawnAt.xz : sawnAt.xy; float tone = hash1(vec2(floor(sawnAt.x / 0.55), 3.0));
  vec4 g = fine(${stone ? 6 : 0}, ${stone ? 'm' : 'm * vec2(1.0, 1.6) + tone * 5.0'}); float saw = 0.5 + 0.5 * sin((m.x + m.y * 0.35) * 190.0), near = smoothstep(0.02, 0.004, length(fwidth(m)));
  diffuseColor.rgb = ${stone ? '(!level && sawnAt.y < ' + (HOLD_FLOOR - 0.35).toFixed(2) + ' ? vec3(0.17, 0.115, 0.085) * (0.6 + 0.5 * hash1(floor(vec2(sawnAt.x / 0.9 + 0.5 * floor(sawnAt.y / 0.15), sawnAt.y / 0.15)))) * step(0.03, fract(sawnAt.y / 0.15)) * step(0.012, fract(sawnAt.x / 0.9 + 0.5 * floor(sawnAt.y / 0.15))) : vec3(0.20, 0.19, 0.17) * (0.35 + 1.3 * g.z))' /* pigs of iron, with shingle over them */ : prop ? 'vec3(0.75 + 0.5 * g.z) * (1.0 - 0.10 * saw * near)' : 'vec3(0.47, 0.30, 0.145) * (0.80 + 0.34 * tone) * (0.62 + 0.76 * g.z) * (1.0 - 0.10 * saw * near)'}; }`)
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize((viewMatrix * vec4(transpose(mat3(uShipInv)) * sawnTo, 0.0)).xyz);');
  };
  mat.customProgramCacheKey = () => `sawn-${kind}${hang ? '-hang' : ''}${capped ? '-capped' : ''}`;
  return mat;
}
