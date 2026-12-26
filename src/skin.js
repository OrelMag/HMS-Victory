// The one body of a man, and how he is bent. Blender draws each kit once, standing with his arms held out (blender/lib/figure.py), and ties every
// point of him to the bones near it (blender/lib/skin.py, which has the same list). Here the bones of each man are worked out from his pose and
// written to a texture, a row to a man; the shader moves the skin with them. The same row says what he looks like: complexion, hair, the build of
// his face, how his clothes are coloured and how dirty they are. So no two men are alike, though all come from a dozen bodies.
import * as THREE from 'three';

const SIDE = ['swing', 'half', 'uarm', 'elbow', 'farm', 'f1', 'f2', 'f3', 'thumb', 'hip', 'thigh', 'knee', 'shin', 'foot', 'toe'];
export const BONES = ['pelvis', 'chest', 'head', ...[0, 1].flatMap((i) => SIDE.map((b) => b + i))];
const NB = BONES.length, at = (b, i) => 3 + i * SIDE.length + SIDE.indexOf(b), LOOK = 6, WIDE = NB * 3 + LOOK;
const [SW, HF, UP, EL, FA, F1, F2, F3, TH, HI, LE, KN, SI, FO, TO] = SIDE.map((b) => at(b, 0)), PER = SIDE.length;

// ---------- Rows: one texture for the crew, written anew whenever they are drawn; one for the few others (the player, the men aloft) ----------
export class Rows {
  constructor(n) { this.data = new Float32Array(WIDE * 4 * n); this.n = n; this.used = 0; this.map = new THREE.DataTexture(this.data, WIDE, n, THREE.RGBAFormat, THREE.FloatType); this.map.needsUpdate = true; }
  take(k = 1) { const r = this.used; this.used += k; if (this.used > this.n) throw new Error(`no room for ${this.used} men`); return r; }
  bones(row) { return row * WIDE * 4; }
  look(row, L) { this.data.set(L, (row * WIDE + NB * 3) * 4); }
  of(row) { const o = this.bones(row); return this.data.slice(o, o + NB * 12); } // (for tools/through.mjs)
  gone(row) { return this.data[(row * WIDE + NB * 3 + 4) * 4 + 3] | 0; }
  changed() { this.map.needsUpdate = true; }
}
export const rows = { man: new Rows(440), solo: new Rows(64) };

// ---------- The bones ----------
// F: where each bone is (its axes a, b, c as columns: front, up along it, across; and its origin). F0: the same when he stands as he was drawn.
const F = new Float32Array(NB * 12), F0 = new Float32Array(NB * 12), D = new Float32Array(NB * 12), qs = Array.from({ length: 3 }, () => new Float64Array(4));
let hand = null, bound = false;
export const setBone = (k, ax, ay, az, bx, by, bz, cx, cy, cz, x, y, z) => { k *= 12; F[k] = ax; F[k + 1] = ay; F[k + 2] = az; F[k + 3] = bx; F[k + 4] = by; F[k + 5] = bz; F[k + 6] = cx; F[k + 7] = cy; F[k + 8] = cz; F[k + 9] = x; F[k + 10] = y; F[k + 11] = z; };
export const bone = { pelvis: 0, chest: 1, head: 2, uarm: (i) => UP + i * PER, farm: (i) => FA + i * PER, thigh: (i) => LE + i * PER, shin: (i) => SI + i * PER, foot: (i) => FO + i * PER };
// D (columns like F): how bone k has moved from where it was drawn.
function moved(k) {
  const o = k * 12; for (let r = 0; r < 3; r++) { const x = F[o + r], y = F[o + 3 + r], z = F[o + 6 + r]; D[o + r] = x * F0[o] + y * F0[o + 3] + z * F0[o + 6]; D[o + 3 + r] = x * F0[o + 1] + y * F0[o + 4] + z * F0[o + 7]; D[o + 6 + r] = x * F0[o + 2] + y * F0[o + 5] + z * F0[o + 8]; }
  hold(k, F0, o + 9, F, o + 9);
}
// Its turn is known: shift it so that the point p0 (as drawn) comes to p.
function hold(k, p0, i, p, j) { const o = k * 12, x = p0[i], y = p0[i + 1], z = p0[i + 2]; for (let r = 0; r < 3; r++) D[o + 9 + r] = p[j + r] - (D[o + r] * x + D[o + 3 + r] * y + D[o + 6 + r] * z); }
function toQ(o, q) {
  const a = D[o], e = D[o + 4], i = D[o + 8], t = a + e + i; let s;
  if (t > 0) { s = Math.sqrt(t + 1) * 2; q[3] = s / 4; q[0] = (D[o + 5] - D[o + 7]) / s; q[1] = (D[o + 6] - D[o + 2]) / s; q[2] = (D[o + 1] - D[o + 3]) / s; }
  else if (a > e && a > i) { s = Math.sqrt(1 + a - e - i) * 2; q[3] = (D[o + 5] - D[o + 7]) / s; q[0] = s / 4; q[1] = (D[o + 3] + D[o + 1]) / s; q[2] = (D[o + 6] + D[o + 2]) / s; }
  else if (e > i) { s = Math.sqrt(1 + e - a - i) * 2; q[3] = (D[o + 6] - D[o + 2]) / s; q[0] = (D[o + 3] + D[o + 1]) / s; q[1] = s / 4; q[2] = (D[o + 7] + D[o + 5]) / s; }
  else { s = Math.sqrt(1 + i - a - e) * 2; q[3] = (D[o + 1] - D[o + 3]) / s; q[0] = (D[o + 6] + D[o + 2]) / s; q[1] = (D[o + 7] + D[o + 5]) / s; q[2] = s / 4; }
}
function fromQ(q, o) { const l = Math.sqrt(q[0] * q[0] + q[1] * q[1] + q[2] * q[2] + q[3] * q[3]) || 1, x = q[0] / l, y = q[1] / l, z = q[2] / l, w = q[3] / l; D[o] = 1 - 2 * (y * y + z * z); D[o + 1] = 2 * (x * y + w * z); D[o + 2] = 2 * (x * z - w * y); D[o + 3] = 2 * (x * y - w * z); D[o + 4] = 1 - 2 * (x * x + z * z); D[o + 5] = 2 * (y * z + w * x); D[o + 6] = 2 * (x * z + w * y); D[o + 7] = 2 * (y * z - w * x); D[o + 8] = 1 - 2 * (x * x + y * y); }
// Bone k turned half way between two others, and held at the joint of bone j.
function between(k, u, v, j) { const [p, q] = qs; toQ(u * 12, p); toQ(v * 12, q); const s = p[0] * q[0] + p[1] * q[1] + p[2] * q[2] + p[3] * q[3] < 0 ? -1 : 1; for (let i = 0; i < 4; i++) p[i] += s * q[i]; fromQ(p, k * 12); hold(k, F0, j * 12 + 9, F, j * 12 + 9); }
// Bone k goes with bone u, and swings with the limb j without turning about it.
function swings(k, u, j) {
  const o = j * 12 + 3, e = u * 12, x = F0[o], y = F0[o + 1], z = F0[o + 2], a0 = D[e] * x + D[e + 3] * y + D[e + 6] * z, a1 = D[e + 1] * x + D[e + 4] * y + D[e + 7] * z, a2 = D[e + 2] * x + D[e + 5] * y + D[e + 8] * z, b0 = F[o], b1 = F[o + 1], b2 = F[o + 2], p = qs[0], q = qs[1], w = 1 + a0 * b0 + a1 * b1 + a2 * b2;
  toQ(u * 12, q); if (w < 0.02) { fromQ(q, k * 12); return hold(k, F0, j * 12 + 9, F, j * 12 + 9); }
  p[0] = a1 * b2 - a2 * b1; p[1] = a2 * b0 - a0 * b2; p[2] = a0 * b1 - a1 * b0; p[3] = w; const l = Math.sqrt(p[0] * p[0] + p[1] * p[1] + p[2] * p[2] + w * w); for (let i = 0; i < 4; i++) p[i] /= l;
  const r = qs[2]; r[0] = p[3] * q[0] + p[0] * q[3] + p[1] * q[2] - p[2] * q[1]; r[1] = p[3] * q[1] - p[0] * q[2] + p[1] * q[3] + p[2] * q[0]; r[2] = p[3] * q[2] + p[0] * q[1] - p[1] * q[0] + p[2] * q[3]; r[3] = p[3] * q[3] - p[0] * q[0] - p[1] * q[1] - p[2] * q[2];
  fromQ(r, k * 12); hold(k, F0, j * 12 + 9, F, j * 12 + 9);
}
// Bone k goes with bone u, turned besides by the angle g about the axis n through the point p (both as drawn).
const R = new Float64Array(9), E = new Float64Array(3);
function bends(k, u, n, p, g) {
  const c = Math.cos(g), s = Math.sin(g), t = 1 - c, x = n[0], y = n[1], z = n[2], o = k * 12, v = u * 12; R[0] = t * x * x + c; R[1] = t * x * y + s * z; R[2] = t * x * z - s * y; R[3] = t * x * y - s * z; R[4] = t * y * y + c; R[5] = t * y * z + s * x; R[6] = t * x * z + s * y; R[7] = t * y * z - s * x; R[8] = t * z * z + c;
  for (let r = 0; r < 3; r++) E[r] = p[r] - (R[r] * p[0] + R[3 + r] * p[1] + R[6 + r] * p[2]);
  for (let r = 0; r < 3; r++) { const a = D[v + r], b = D[v + 3 + r], d = D[v + 6 + r]; D[o + r] = a * R[0] + b * R[1] + d * R[2]; D[o + 3 + r] = a * R[3] + b * R[4] + d * R[5]; D[o + 6 + r] = a * R[6] + b * R[7] + d * R[8]; D[o + 9 + r] = a * E[0] + b * E[1] + d * E[2] + D[v + 9 + r]; }
}
// How he was drawn (F, just set) is kept. m: the shape of his hand, from Blender.
export function bind(m) {
  F0.set(F); bound = true;
  hand = [0, 1].map((i) => {
    const f = (FA + i * PER) * 12, d = [-F0[f + 3], -F0[f + 4], -F0[f + 5]], w = [0, 1, 2].map((r) => F0[f + 9 + r] + d[r] * (m.reach - 0.005)); let u = [1, 0.3, 0]; const k = u[0] * d[0] + u[1] * d[1]; u = u.map((v, r) => v - k * d[r]); const l = Math.hypot(...u); u = u.map((v) => v / l);
    const s = i ? -1 : 1, z = [(d[1] * u[2] - d[2] * u[1]) * s, (d[2] * u[0] - d[0] * u[2]) * s, (d[0] * u[1] - d[1] * u[0]) * s], to = (p) => [0, 1, 2].map((r) => w[r] + d[r] * p[0] + u[r] * p[1] + z[r] * p[2]), way = (p) => [0, 1, 2].map((r) => d[r] * p[0] + u[r] * p[1] + z[r] * p[2]);
    const J = []; let a = 0, x = m.knuckle[0], q = m.knuckle[1]; m.curl.forEach((c, j) => { J.push(to([x, 0, q])); a += c; x += Math.cos(a) * m.phalanx[j]; q -= Math.sin(a) * m.phalanx[j]; });
    const v = (p, r) => { const e = p.map((t, j) => t - r[j]), n = Math.hypot(...e); return e.map((t) => t / n); }, A = way(v(m.thumb[2], m.thumb[0])), B = way(v(m.round[2], m.round[0])), n = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]], sn = Math.hypot(...n);
    const e = (FO + i * PER) * 12, ball = [0, 1, 2].map((r) => F0[e + 9 + r] + F0[e + r] * 0.085 - F0[e + 3 + r] * 0.055), sole = [F0[e + 6], F0[e + 7], F0[e + 8]];
    return { J, ball, sole, across: u.map((t) => t * s), thumb: to(m.thumb[0]), about: n.map((t) => t / sn), far: Math.asin(Math.min(1, sn)), curl: m.fist.map((c, j) => c - m.curl[j]) };
  });
}
// The rest of his bones from the few that a pose gives; written out as rows of three texels to a bone. grip: how far each hand is closed (0 at rest, 1 a fist, below 0 held flat).
// rough: he is too far off for his fingers to be seen.
export function finish(out, o, grip, rough = false) {
  if (!bound) throw new Error('nobody has been drawn yet');
  moved(0); moved(1); moved(2);
  for (let i = 0; i < 2; i++) {
    const s = i * PER, u = UP + s, f = FA + s, l = LE + s, n = SI + s, t = FO + s; moved(u); moved(f); moved(l); moved(n); moved(t);
    swings(SW + s, 1, u); between(HF + s, SW + s, u, u); between(EL + s, u, f, f); swings(HI + s, 0, l); between(KN + s, l, n, n); const H = hand[i];
    if (rough) for (let k = F1 + s; k <= TH + s; k++) D.copyWithin(k * 12, f * 12, f * 12 + 12);
    else {
      const g = grip[i]; for (let j = 0; j < 3; j++) bends(F1 + s + j, j ? F1 + s + j - 1 : f, H.across, H.J[j], g < 0 ? g * 0.32 : H.curl[j] * g);
      bends(TH + s, f, H.about, H.thumb, H.far * Math.max(0, g));
    }
    // Up on his toes, they stay flat on the deck.
    const dip = Math.asin(Math.max(-1, Math.min(1, -F[t * 12 + 1]))); bends(TO + s, t, H.sole, H.ball, dip > 1 ? 0.5 : Math.max(0, Math.min(0.95, dip)));
  }
  for (let k = 0; k < NB; k++) { const d = k * 12, p = o + d; for (let r = 0; r < 3; r++) { out[p + r * 4] = D[d + r]; out[p + r * 4 + 1] = D[d + 3 + r]; out[p + r * 4 + 2] = D[d + 6 + r]; out[p + r * 4 + 3] = D[d + 9 + r]; } }
}

// ---------- What he looks like ----------
export const ZONE = { hat: 1, queue: 2, tails: 4, sat: 8 }; // what may be left out (bits)
const lin = (c) => new THREE.Color(c), over = (c, base) => { const a = lin(c), b = lin(base); return [a.r / b.r, a.g / b.g, a.b / b.b]; };
const SKINS = [['#c8936f', 5], ['#d3a07c', 5], ['#ba8260', 5], ['#d9a78a', 3], ['#a9714e', 3], ['#8a5a3c', 1], ['#5b3a28', 1.1], ['#432a1e', 0.7]], HAIRS = [['#3a2718', 6], ['#241912', 5], ['#5a3c22', 5], ['#7d5a34', 3], ['#a07c4c', 2], ['#6e3318', 1.5], ['#77706a', 1.2]], GREY = ['#8a8478', '#a39d92', '#6d665d'];
const DUCK = ['#d8d0ba', '#cbbf9f', '#e0dccf', '#b9ad91', '#8f8a7d', '#3c4f6b'], KERCH = ['#1a1a1d', '#1a1a1d', '#7a2a24', '#2c466a', '#8a7a3c', '#6a2f3f'];
const DRILL = /^(marine|officer|captain|admiral|mid|surgeon|purser)$/;
// id: a number of his own. The same number always gives the same man.
export function looks(id, kit, group = 'hand') {
  let q = (id * 2654435761 + 97) >>> 0; const r = () => { q = (q + 0x6d2b79f5) >>> 0; let t = Math.imul(q ^ (q >>> 15), q | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }, n = () => (r() + r() + r()) / 1.5 - 1; // n: about 0, -1 to 1
  const pick = (l) => { let s = r() * l.reduce((a, e) => a + e[1], 0); for (const e of l) if ((s -= e[1]) <= 0) return e[0]; return l[0][0]; }, boy = group === 'boy', smart = DRILL.test(kit), old = /surgeon|cook|artisan|admiral/.test(kit) || (!boy && r() < 0.08);
  let tone = smart || boy ? SKINS[Math.floor(r() * 4)][0] : pick(SKINS); const dark = /^#(5b|43|8a)/.test(tone), hair = kit === 'admiral' ? '#a39d92' : kit === 'captain' ? '#5a3c22' : dark ? '#1c1512' : old && !(kit === 'artisan' && r() < 0.5) ? GREY[Math.floor(r() * 3)] : pick(HAIRS); if (kit === 'captain' || kit === 'admiral') tone = '#d3a07c';
  const own = /^(sailor|bare|gun|cap)$/.test(kit), legs = kit === 'cap' ? over(['#34557c', '#3f5f83', '#2b4463', '#5a6470'][Math.floor(r() * 4)], '#34557c') : own ? over(DUCK[Math.floor(r() * 6)], '#d8d0ba') : [1, 1, 1];
  const shirt = (own && kit !== 'sailor') || kit === 'cook' || kit === 'artisan' ? [0, 0, 0, 1, 1, 2, 2, 3][Math.floor(r() * 8)] : 0, stripedLegs = /^(sailor|bare|gun)$/.test(kit) && r() < 0.22 ? 1 : 0, kerch = own ? over(KERCH[Math.floor(r() * 6)], '#7a2a24') : [1, 1, 1];
  const s = kit === 'admiral' ? 0 : r();
  return Float32Array.from([...over(tone, '#c8936f'), dark || boy ? 0 : smart ? 0.12 + 0.2 * r() : 0.25 + 0.75 * r(), ...over(hair, '#3a2718'), (boy ? -0.3 : 0) + 0.5 * n(),
    1.0 * n() + (boy ? -0.5 : 0), 0.9 * n() - (boy ? 0.4 : 0), n() + (boy ? 0.7 : 0), n() - (boy ? 0.8 : 0), shirt, stripedLegs, boy ? -0.6 : kit === 'cook' || kit === 'purser' ? 0.7 + 0.3 * r() : 0.75 * n(), smart ? 0.12 : /officer|captain/.test(group) ? 0.05 : 0.35 + 0.65 * r(), ...legs, (own && s < 0.45 ? ZONE.queue : 0) | (/^(bare|surgeon|purser)$/.test(kit) ? ZONE.hat : 0), ...kerch, r() * 60]);
}
// Which of the things that may be left out he goes without just now.
export const without = (L, bits) => { const v = L[19] | 0; return (v & (ZONE.queue | ZONE.hat)) | bits; };

// ---------- The shader ----------
export const SKIN_VERTEX = `attribute vec4 skinI, skinW; attribute float aRow; uniform highp sampler2D uBones; mat4 manM; vec4 manFace, manCloth, manLegs; vec3 manAt; flat varying int vZone; flat varying float vRow;
vec4 manTexel(int i) { return texelFetch(uBones, ivec2(i, int(aRow + 0.5)), 0); }
void manBone(float i, float w) { if (w < 0.002) return; int k = int(i + 0.5) * 3; manM[0] += w * manTexel(k); manM[1] += w * manTexel(k + 1); manM[2] += w * manTexel(k + 2); }
float manBump(float v, float s) { v /= s; return exp(-0.5 * v * v); }
void manBuild() {
  int zone = int(skinW.w * 255.0 + 0.5); vZone = zone; vRow = aRow; vec3 w = skinW.xyz; float w3 = max(0.0, 1.0 - w.x - w.y - w.z); manM = mat4(0.0); manM[3] = vec4(0.0, 0.0, 0.0, 1.0);
  manBone(skinI.x, w.x); manBone(skinI.y, w.y); manBone(skinI.z, w.z); manBone(skinI.w, w3); manM = transpose(manM);
  manFace = manTexel(${NB * 3 + 2}); manCloth = manTexel(${NB * 3 + 3}); manLegs = manTexel(${NB * 3 + 4}); float full = manTexel(${NB * 3 + 1}).w;
  vec3 p = position, q = p - vec3(0.01, 1.495, 0.0); float z = abs(q.z);
  if (q.y > -0.03 && z < 0.2 && zone != 6) { // his own face, made from the plain one
    float front = smoothstep(0.02, 0.07, q.x), nose = manBump(q.z, 0.0105) * front, side = sign(q.z);
    p.x += nose * (0.0065 * manFace.x * manBump(q.y - 0.087, 0.012) + 0.0035 * manFace.y * manBump(q.y - 0.105, 0.010)) + front * 0.0036 * manFace.y * manBump(q.y - 0.133, 0.007) * manBump(z - 0.028, 0.018);
    p.y -= nose * 0.003 * manFace.x * manBump(q.y - 0.083, 0.006);
    p.z += side * (0.0048 * manFace.z * manBump(q.y - 0.088, 0.018) * smoothstep(0.03, 0.055, z) + 0.0070 * manFace.w * manBump(q.y - 0.025, 0.028) * smoothstep(0.012, 0.045, z)) * smoothstep(-0.03, 0.04, q.x);
    p.x += front * (0.0050 * manFace.w * manBump(q.y - 0.02, 0.014) * manBump(q.z, 0.02) + 0.003 * manFace.z * manBump(q.y - 0.088, 0.014) * manBump(z - 0.045, 0.016));
    p.y += 0.010 * (manFace.x - manFace.z) * 0.5 * smoothstep(0.1, 0.0, q.y); // a long face or a short
    if (zone == 2) p += normal * 0.0042 * full - ((int(manLegs.w + 0.5) & 1) == 0 ? normal * 0.02 * smoothstep(0.155, 0.19, q.y) : vec3(0.0)); // flat under a hat
    if (zone == 10) { float s = sin(uBlink(manTexel(${NB * 3 + 5}).w)), c = sqrt(1.0 - s * s); vec2 e = p.xy - vec2(0.0636, 1.6088); p.xy = vec2(0.0636, 1.6088) + vec2(c * e.x + s * e.y, c * e.y - s * e.x); }
  } else if (z < 0.24 && p.y > 0.86 && p.y < 1.42) { float g = manCloth.z; vec2 e = p.xz / max(0.05, length(p.xz)); p.xz += e * g * smoothstep(0.86, 0.94, p.y) * smoothstep(1.42, 1.3, p.y) * (0.005 + (0.0075 + 0.0055 * e.x) * manBump(p.y - 1.05, 0.11)); } // stout or spare
  int gone = int(manLegs.w + 0.5); if ((zone == 6 && (gone & 1) != 0) || (zone == 7 && (gone & 2) != 0) || (zone == 8 && (gone & 4) != 0) || (zone == 9 && (gone & 8) != 0)) p = vec3(0.0, 1.2, 0.0);
  manAt = p;
}
`;
// He blinks now and then.
export const BLINK = 'float uBlink(float seed) { float t = fract(uTime * 0.23 + seed * 0.37) * 4.3; return 0.62 * smoothstep(0.0, 0.07, t) * smoothstep(0.2, 0.1, t); }\n';
export const LOOK_FRAGMENT = `float manBumpF(float v, float s) { v /= s; return exp(-0.5 * v * v); }
flat varying int vZone; flat varying float vRow; uniform highp sampler2D uBones;
vec4 manLook(int i) { return texelFetch(uBones, ivec2(${NB * 3} + i, int(vRow + 0.5)), 0); }
float manLine(float x, float gap, float fat, float px) { float d = abs(fract(x / gap) - 0.5) * gap; return mix(ruled(d, fat, px), 2.0 * fat / gap, smoothstep(0.25 * gap, 0.7 * gap, px)); }
// Colours him: c is what Blender painted, with the shade in its folds.
vec3 manDress(vec3 c, vec3 own, inout float gloss) {
  vec4 a = manLook(0), h = manLook(1), k = manLook(3), l = manLook(4), n = manLook(5); vec3 q = own - vec3(0.01, 1.495, 0.0); float z = abs(q.z), arm = smoothstep(0.2, 0.225, z) * step(1.0, own.y), along = arm > 0.5 ? dot(vec2(1.365 - own.y, abs(own.z) - 0.182), vec2(0.766, 0.643)) : own.y;
  float m1 = mottle(own.xy * 2.1 + own.zx * 1.3 + n.w * 0.17), m2 = mottle(own.zy * 7.0 + own.x * 3.0 + n.w * 0.31), mid = 0.092 + 0.113 * (0.89 - own.y);
  vec2 about = vZone == 4 ? vec2(z - mid, own.x) / 0.085 : arm > 0.5 ? vec2(dot(vec2(1.365 - own.y, abs(own.z) - 0.182), vec2(-0.643, 0.766)), own.x) / 0.055 : own.zx / vec2(0.17, 0.12); float round = atan(about.x, about.y) * (vZone == 4 ? 0.085 : arm > 0.5 ? 0.055 : 0.146), px = length(fwidth(own)) + 1e-6;
  if (vZone == 1 || vZone == 10) {
    c *= a.rgb; float weather = q.y > -0.09 ? 1.0 : arm > 0.5 ? smoothstep(0.24, 0.36, along) : own.y < 0.4 ? 0.4 : 0.0; // face, neck and forearms have seen the sun
    c *= mix(vec3(1.08, 1.06, 1.05), vec3(0.97, 0.89, 0.83), weather) * (0.86 + 0.28 * m1) * mix(vec3(1.0), vec3(1.10, 0.95, 0.92), smoothstep(0.5, 0.75, m2) * 0.6);
    if (q.y > -0.02 && a.w > 0.01 && vZone == 1) { float jaw = smoothstep(0.075, 0.045, q.y + 0.35 * max(0.0, 0.045 - q.x)) * smoothstep(-0.03, 0.02, q.x) * smoothstep(-0.02, 0.01, q.y) + 0.8 * manBumpF(q.y - 0.0695, 0.006) * manBumpF(q.z, 0.022) * step(0.05, q.x); jaw *= 1.0 - 0.85 * manBumpF(q.y - 0.056, 0.006) * manBumpF(q.z, 0.019);
      c = mix(c, c * (0.42 + 0.3 * h.rgb / max(1.0, max(h.r, max(h.g, h.b)))), clamp(jaw, 0.0, 1.0) * a.w * (0.45 + 0.6 * fine(5, own.xy * 9.0 + own.z * 7.0).z)); }
    if (q.y < -0.4) c *= mix(vec3(1.0), vec3(0.62, 0.55, 0.5), k.w * smoothstep(0.12, 0.02, own.y) * (0.4 + 0.6 * m2)); // bare feet on a tarry deck
    c = mix(vec3(dot(c, vec3(0.3, 0.55, 0.15))), c, 0.86); gloss = -0.10 - 0.10 * m2;
  } else if (vZone == 2 || vZone == 7) { if (vSurf.z < 0.3) c *= h.rgb * (0.8 + 0.4 * m2); gloss = 0.02; }
  else if (vZone == 3 || vZone == 4) {
    float kind = vZone == 3 ? k.x : k.y > 0.5 ? 4.0 : 0.0; if (vZone == 4) c *= l.rgb; float light = smoothstep(0.12, 0.35, dot(c, vec3(0.33)));
    if (kind > 0.5) { float s = kind < 1.5 ? manLine(along, 0.026, 0.0045, px) : kind < 2.5 ? max(manLine(along, 0.0218, 0.0035, px), manLine(round, 0.0218, 0.0035, px)) * 0.8 : kind < 3.5 ? manLine(round, 0.0182, 0.003, px) : manLine(round, 0.0205, 0.0035, px); c = mix(c, c * vec3(0.24, 0.33, 0.52), s * 0.85 * light); }
    float hem = vZone == 4 ? smoothstep(0.34, 0.05, own.y) + 0.8 * manBumpF(own.y - 0.5, 0.07) * smoothstep(0.0, 0.05, own.x) + 0.5 * manBumpF(own.y - 0.87, 0.07) * smoothstep(0.0, -0.08, own.x) : 0.7 * manBumpF(own.y - 1.05, 0.1) * smoothstep(0.02, 0.1, own.x) + arm * smoothstep(0.2, 0.5, along);
    c *= mix(vec3(1.0), vec3(0.60, 0.53, 0.44), clamp(k.w * (0.12 + hem) * smoothstep(0.30, 0.72, 0.55 * m1 + 0.5 * m2), 0.0, 0.8)); c *= 0.90 + 0.22 * m1; }
  else if (vZone == 5) c *= n.rgb;
  return c;
}
`;
