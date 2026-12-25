// How a man holds himself. A pose is a flat list of numbers: where his pelvis is and how his back leans, and the points his
// hands, feet, elbows and knees go to (figure axes: x forward, y up, z to his right). Blender writes the working poses
// (blender/libs/people.py); walking and climbing make their own; and because they are all the same kind of list, one flows into
// the next. draw() then bends the limbs to reach those points.
import * as THREE from 'three';
import { model } from './models.js';

export const UA = 0.29, LA = 0.27, TH = 0.42, SH = 0.41;
// [pelvis 0-2, lean 3, side 4, twist 5, nod 6, turn 7, hands 8-13, feet 14-19, elbows 20-25, knees 26-31, toes 32-37]
const N = 38, HAND = 8, FOOT = 14, ELBOW = 20, KNEE = 26, TOE = 32;
const memo = new Map(), knelt = new Map();
export const isPose = (n) => n in model('w_sailor_body').meta.poses;
export const poseOf = (n) => model('w_sailor_body').meta.poses[n];
export function pose(name) {
  if (memo.has(name)) return memo.get(name);
  const q = poseOf(name), P = Float32Array.from([...q.pelvis, q.lean, q.side, q.twist, ...q.head, ...q.hands.flat(), ...q.feet.flat(), ...q.elbow.flat(), ...q.knee.flat(), ...q.toes.flat()]);
  P[ELBOW + 5] *= -1;
  // Kneeling, he rests on his toes: up with him till they are on the deck and not in it.
  let low = 0; for (const i of [0, 3]) { const t = P.subarray(TOE + i, TOE + i + 3), l = Math.hypot(...t); low = Math.min(low, P[FOOT + i + 1] - (t[1] < -0.3 * l ? 0.15 * -t[1] / l + 0.02 : 0.07)); }
  if (low < 0) { P[1] -= low; for (const i of [HAND, HAND + 3, FOOT, FOOT + 3]) P[i + 1] -= low; } knelt.set(name, -low);
  memo.set(name, P); return P;
}
export const STAND = Float32Array.from([0, 0.92, 0, 0, 0, 0, 0, 0, 0.1, 0.8, 0.27, 0.1, 0.8, -0.27, 0.02, 0.07, 0.11, -0.02, 0.07, -0.11, -1, -0.3, 0, -1, -0.3, 0, 1, 0.15, 0, 1, 0.15, 0, 1, 0, 0.22, 1, 0, -0.22]);
export const tall = (P) => P[1] + 0.53 * Math.cos(P[3]) + 0.3; // the crown of his head

export function mix(out, a, b, k) { for (let i = 0; i < N; i++) out[i] = a[i] + (b[i] - a[i]) * k; return out; }

// A walking step: ph in radians, amp 0 (standing) to 0.75 (running); room: headroom, he stoops if it is less than his height.
export function walking(out, ph, amp, room = 9) {
  out.set(STAND);
  if (amp > 0.01) {
    let low = 9;
    for (const i of [0, 1]) {
      const a = ph + i * Math.PI, sw = Math.sin(a), h = sw * amp, k = h - Math.max(0, Math.cos(a)) * amp * 1.5 - 0.04, s = -sw * amp * 0.8, e = s + 0.18 + amp * 0.7 + Math.max(0, -sw) * amp * 0.4;
      const x = TH * Math.sin(h) + SH * Math.sin(k), y = 0.89 - TH * Math.cos(h) - SH * Math.cos(k), z = i ? -1 : 1;
      out[FOOT + i * 3] = x; out[FOOT + i * 3 + 1] = y; low = Math.min(low, y);
      out[HAND + i * 3] = UA * Math.sin(s) + LA * Math.sin(e); out[HAND + i * 3 + 1] = 1.365 - UA * Math.cos(s) - LA * Math.cos(e); out[HAND + i * 3 + 2] = 0.25 * z;
      const lift = Math.max(0, y - 0.09) * 2.5; out[TOE + i * 3 + 1] = x < 0 ? -lift : lift * 0.3; // he comes up on his toes behind
    }
    const d = 0.07 - low; out[1] += d; for (const i of [1, 4]) { out[HAND + i] += d; out[FOOT + i] += d; } // the foot that bears him is on the deck
  }
  stoop(out, room);
  return out;
}
// Returns how far his hands go with him, for the tool in them.
export function stoop(P, room) {
  const over = tall(P) + 0.03 - room; if (over <= 0) return null;
  let L = P[3]; const down = Math.min(0.06, over * 0.4), y0 = P[1] - down, need = room - 0.03;
  while (L < 1.1 && y0 + 0.53 * Math.cos(L) + 0.3 * Math.cos(L * 0.45) > need) L += 0.02;
  const dx = 0.445 * (Math.sin(L) - Math.sin(P[3])), dy = 0.445 * (Math.cos(L) - Math.cos(P[3])) - down;
  P[1] = y0; P[3] = L; P[6] -= L * 0.3; for (const i of [0, 3]) { P[HAND + i] += dx; P[HAND + i + 1] += dy; }
  return [dx, dy];
}

// The joints that Climb turns (climb.js), and the same figure as a pose.
export const joints = () => { const j = () => [0, 1].map(() => ({ rotation: new THREE.Euler() })); return { hips: j(), knees: j(), shoulders: j(), elbows: j() }; };
export function fromJoints(out, J) {
  out.set(STAND); out[1] = 0.93;
  for (const i of [0, 1]) {
    const z = i ? -1 : 1, h = J.hips[i].rotation.z, k = h + J.knees[i].rotation.z, s = J.shoulders[i].rotation.z, e = s + J.elbows[i].rotation.z, rx = J.shoulders[i].rotation.x;
    out[FOOT + i * 3] = 0.415 * Math.sin(h) + 0.4 * Math.sin(k); out[FOOT + i * 3 + 1] = 0.9 - 0.415 * Math.cos(h) - 0.4 * Math.cos(k); out[FOOT + i * 3 + 2] = 0.092 * z;
    const y = -0.28 * Math.cos(s) - 0.29 * Math.cos(e); out[HAND + i * 3] = 0.28 * Math.sin(s) + 0.29 * Math.sin(e); out[HAND + i * 3 + 1] = 1.375 + y * Math.cos(rx); out[HAND + i * 3 + 2] = 0.2 * z + y * Math.sin(rx);
  }
  return out;
}

// ---------- Work: what moves, and with what he holds. T moves the tool: a shift, and a turn (about z) round a point ----------
export const still = () => ({ x: 0, y: 0, z: 0, a: 0, px: 0, py: 0 });
const S = Math.sin, C = Math.cos, up = (v) => Math.max(0, v);
const hand = (P, i, x, y, z = 0) => { P[HAND + i * 3] += x; P[HAND + i * 3 + 1] += y; P[HAND + i * 3 + 2] += z; };
const slide = (P, T, x, y, z, i = -1) => { if (i !== 1) hand(P, 0, x, y, z); if (i !== 0) hand(P, 1, x, y, z); T.x += x; T.y += y; T.z += z; };
// A tool that strikes is modelled as it lands. Lifted from there: turned by a round (px, py) and shifted, and the hands on it with it.
const lift = (P, T, hands, a, px, py, dx, dy) => { for (const i of hands) { const k = HAND + i * 3, x = P[k] - px, y = P[k + 1] - py; P[k] = px + dx + x * C(a) - y * S(a); P[k + 1] = py + dy + x * S(a) + y * C(a); } T.a = a; T.px = px; T.py = py; T.x += dx; T.y += dy; };
const beat = (t, w) => { const u = (t * w) % 1; return u < 0.65 ? S(u / 0.65 * Math.PI / 2) : C((u - 0.65) / 0.35 * Math.PI / 2); }; // slowly up, quickly down
const now = (t, every, long) => { const u = t % every; return u < long ? S(u / long * Math.PI) ** 2 : 0; }; // now and then
const haul = (P, T, t) => { const k = 0.5 + 0.5 * S(t * 2.1); P[3] -= 0.12 * k; P[0] -= 0.05 * k; slide(P, T, -0.1 * k, -0.02 * k, 0); };
const pen = (P, T, t, i) => slide(P, T, 0.008 * S(t * 7), 0.004 * S(t * 11), (i ? 1 : -1) * 0.03 * S(t * 0.9), i);
const MOVES = {
  m_haul1: haul, m_haul2: haul, m_haul3: haul, m_tackle: (P, T, t) => { const k = 0.5 + 0.5 * S(t * 2.1); P[3] += 0.1 * k; slide(P, T, 0.06 * k, 0.01 * k, 0); },
  m_scrub: (P, T, t) => { const k = S(t * 3.4); slide(P, T, 0.1 * k, 0, 0.03 * C(t * 1.7)); P[0] += 0.03 * k; },
  m_swab: (P, T, t) => { const k = S(t * 2); slide(P, T, 0.07 * k, 0, 0.1 * C(t * 1)); P[5] += 0.1 * k; },
  m_coil: (P, T, t) => { const k = S(t * 2.6); hand(P, 0, 0.06 * k, 0.05 * up(k), 0.05 * k); P[3] += 0.03 * k; },
  m_helm: (P, T, t) => { P[7] += 0.25 * S(t * 0.19); }, // (his hands go with the spokes: crew.js)
  m_saw: (P, T, t) => { const k = 0.09 * S(t * 4); slide(P, T, k * 0.865, -k * 0.5, 0, 0); P[3] += k * 0.4; }, // along its own edge, in the kerf
  m_plane: (P, T, t) => { const k = 0.17 * S(t * 2.6); slide(P, T, 0, 0, k); P[2] += k * 0.55; P[4] += k * 0.5; }, // along the plank, from side to side before him
  m_hammer: (P, T, t) => { const k = beat(t, 1.1); lift(P, T, [0], 1.25 * k, 0.28, 0.83, 0.02 * k, 0.46 * k); P[3] -= 0.12 * k; },
  m_adze: (P, T, t) => { const k = beat(t, 0.62); lift(P, T, [0, 1], 0.75 * k, 0.42, 0.9, -0.06 * k, 0.24 * k); P[3] -= 0.18 * k; },
  m_cook: (P, T, t) => slide(P, T, 0.03 * C(t * 2.2), 0, 0.04 * S(t * 2.2), 0),
  m_surgeon: (P, T, t) => slide(P, T, 0.03 * S(t * 3), 0, 0.01 * S(t), 0),
  m_barber: (P, T, t) => slide(P, T, 0, 0.03 * S(t * 1.8), 0, 0),
  m_ram: (P, T, t) => { slide(P, T, 0, 0.006 * S(t * 1.1), 0); P[7] += 0.15 * S(t * 0.5); }, // she is loaded: he stands by with the rammer
  m_spike: (P, T, t) => { const k = 0.02 * S(t * 1.5); hand(P, 0, 0, k); hand(P, 1, 0, k); P[3] -= k; T.y += k; },
  m_shot: (P, T, t) => slide(P, T, 0, 0.025 * S(t * 1.3), 0),
  m_lanyard: (P, T, t) => { P[7] += 0.12 * S(t * 0.6); },
  m_sit_eat: (P, T, t) => { const k = now(t, 4.5, 1.8); slide(P, T, -0.2 * k, 0.4 * k, -0.06 * k, 0); P[3] -= 0.12 * k; },
  m_sit_drink: (P, T, t) => { const k = now(t, 9, 2.6); slide(P, T, -0.03 * k, 0.17 * k, -0.02 * k, 0); P[6] -= 0.2 * k; },
  m_sit_talk: (P, T, t) => { hand(P, 0, 0.02 * S(t * 2.1), 0.06 * S(t * 1.3) * up(S(t * 0.4)), 0.04 * S(t * 1.7)); P[7] += 0.3 * S(t * 0.5); },
  m_talk: (P, T, t) => { hand(P, 0, 0.03 * S(t * 2.1), 0.07 * S(t * 1.4) * up(S(t * 0.4)), 0.05 * S(t * 1.6)); P[7] += 0.2 * S(t * 0.45); },
  m_sit_cards: (P, T, t) => { const k = now(t, 7, 1.4); hand(P, 0, 0.13 * k, -0.06 * k, 0.03 * k); },
  m_sit_sew: (P, T, t) => { const k = now(t, 2.6, 2.4); hand(P, 0, -0.06 * k, 0.24 * k, 0.05 * k); },
  m_sit_fiddle: (P, T, t) => { const k = S(t * 6) * (0.4 + 0.6 * Math.abs(S(t * 0.8))); hand(P, 0, 0.035 * k, -0.015 * k, 0.07 * k); P[6] += 0.05 * S(t * 3); P[1] += 0; },
  m_sit_deck: (P, T, t) => { const k = S(t * 2.2); hand(P, 0, 0.02 * k, 0.05 * up(k), 0.05 * k); },
  m_dance: (P, T, t) => { const b = t * 5.2, k = S(b), h = 0.05 * Math.abs(k), on = k > 0 ? 0 : 1; P[1] += h - 0.03; for (const i of [0, 1]) { const q = FOOT + i * 3; P[q] = 0.04 + (i === on ? 0.15 * Math.abs(k) : 0); P[q + 1] = (i === on ? 0.11 + 0.2 * Math.abs(k) : 0.135); P[q + 2] = i ? -0.1 : 0.1; hand(P, i, 0, h); } P[5] += 0.15 * S(b / 2); },
  m_officer_write: (P, T, t) => pen(P, T, t, 0), m_purser: (P, T, t) => pen(P, T, t, 0), m_nelson_write: (P, T, t) => pen(P, T, t, 1),
  m_chess_move: (P, T, t) => { const k = now(t, 11, 2.4); slide(P, T, -0.05 * k, 0.07 * k, 0.02 * k, 0); },
  m_officer_chess: (P, T, t) => { const k = now(t, 13, 2.4); hand(P, 0, -0.05 * k, 0.07 * k, 0.02 * k); },
  m_lookout: (P, T, t) => { P[7] += 0.5 * S(t * 0.25); P[5] += 0.15 * S(t * 0.25); },
  m_officer_glass: (P) => P, m_mid: (P, T, t) => { P[6] += 0.1 * S(t * 0.3); },
  m_basket: (P, T, t) => slide(P, T, 0, 0.008 * S(t * 2), 0),
};
// The same man left-handed.
export function mirror(P) { P[2] *= -1; P[4] *= -1; P[5] *= -1; P[7] *= -1; for (let k = HAND; k < N; k += 6) for (let j = 0; j < 3; j++) { const v = P[k + j]; P[k + j] = P[k + j + 3]; P[k + j + 3] = v; } for (let k = HAND + 2; k < N; k += 3) P[k] *= -1; return P; }
const CALM = /marine|glass|fire|rail|spike|ram|scrub|sew|plane|saw|hammer|adze|barber|shave/; // those do not look about them
export function work(name, P, T, t) {
  T.x = T.z = T.a = 0; T.y = knelt.get(name) ?? 0;
  MOVES[name]?.(P, T, t);
  // He breathes, shifts his weight and looks about.
  const b = 0.004 * S(t * 1.6); P[HAND + 1] += b * 0.6; P[HAND + 4] += b * 0.6; P[3] += b * 0.8;
  if (P[1] > 0.8 && !MOVES[name]) P[2] += 0.012 * S(t * 0.55);
  if (!CALM.test(name) && P[1] > 0.4) P[7] += 0.22 * S(t * 0.31) * S(t * 0.13 + 1);
}

// ---------- Drawing ----------
// put(part, matrix as 16 numbers): the parts of a man standing at the matrix R (his feet, upright, scaled).
const M = new Float32Array(16), m3 = new Float32Array(9);
const rot = (o, tw, sd, ln) => { // Ry(tw) Rx(sd) Rz(-ln), row by row
  const cy = C(tw), sy = S(tw), cx = C(sd), sx = S(sd), cz = C(ln), sz = -S(ln);
  o[0] = cy * cz + sy * sx * sz; o[1] = -cy * sz + sy * sx * cz; o[2] = sy * cx; o[3] = cx * sz; o[4] = cx * cz; o[5] = -sx; o[6] = -sy * cz + cy * sx * sz; o[7] = sy * sz + cy * sx * cz; o[8] = cy * cx;
};
let R = null, put = null;
function send(part, ax, ay, az, bx, by, bz, cx, cy, cz, x, y, z) { // axes a, b, c and origin, in figure axes
  for (const [i, u, v, w] of [[0, ax, ay, az], [4, bx, by, bz], [8, cx, cy, cz]]) { M[i] = R[0] * u + R[4] * v + R[8] * w; M[i + 1] = R[1] * u + R[5] * v + R[9] * w; M[i + 2] = R[2] * u + R[6] * v + R[10] * w; M[i + 3] = 0; }
  M[12] = R[0] * x + R[4] * y + R[8] * z + R[12]; M[13] = R[1] * x + R[5] * y + R[9] * z + R[13]; M[14] = R[2] * x + R[6] * y + R[10] * z + R[14]; M[15] = 1; put(part, M);
}
// A bone from p along d (unit), its front turned to f.
function bone(part, x, y, z, dx, dy, dz, fx, fy, fz) {
  const k = fx * dx + fy * dy + fz * dz; fx -= k * dx; fy -= k * dy; fz -= k * dz; let l = Math.hypot(fx, fy, fz);
  if (l < 1e-3) { fx = 1 - dx * dx; fy = -dx * dy; fz = -dx * dz; l = Math.hypot(fx, fy, fz) || 1; } fx /= l; fy /= l; fz /= l;
  const ux = -dx, uy = -dy, uz = -dz; send(part, fx, fy, fz, ux, uy, uz, fy * uz - fz * uy, fz * ux - fx * uz, fx * uy - fy * ux, x, y, z);
}
// Two bones from p to a point, bent towards the pole; front: +1 the joint is at the front (a knee), -1 at the back (an elbow).
const end = [0, 0, 0], way = [0, 0, 0];
export const tips = [[0, 0, 0], [0, 0, 0]]; // of the man last drawn: the middle of each fist, in his own axes
function limb(a, b, x, y, z, tx, ty, tz, A, B, qx, qy, qz, front) {
  let dx = tx - x, dy = ty - y, dz = tz - z, r = Math.hypot(dx, dy, dz) || 1e-4; dx /= r; dy /= r; dz /= r; r = Math.min(A + B - 0.002, Math.max(Math.abs(A - B) + 0.03, r));
  let k = qx * dx + qy * dy + qz * dz; qx -= k * dx; qy -= k * dy; qz -= k * dz; k = Math.hypot(qx, qy, qz); if (k < 1e-3) { qx = -dy; qy = dx; qz = 0; k = Math.hypot(qx, qy) || 1; } qx /= k; qy /= k; qz /= k;
  const u = (A * A - B * B + r * r) / (2 * r), h = Math.sqrt(Math.max(0, A * A - u * u)), jx = dx * u + qx * h, jy = dy * u + qy * h, jz = dz * u + qz * h, ex = dx * r - jx, ey = dy * r - jy, ez = dz * r - jz;
  bone(a, x, y, z, jx / A, jy / A, jz / A, qx * front, qy * front, qz * front);
  bone(b, x + jx, y + jy, z + jz, ex / B, ey / B, ez / B, qx * front, qy * front, qz * front);
  end[0] = x + dx * r; end[1] = y + dy * r; end[2] = z + dz * r; way[0] = ex / B; way[1] = ey / B; way[2] = ez / B;
}
export function draw(P, matrix, dress, sink) {
  R = matrix; put = sink; const [x, y, z] = P, o = m3; rot(o, P[5], P[4], P[3]);
  send(dress.sat && y < 0.7 ? 'sat' : 'body', o[0], o[3], o[6], o[1], o[4], o[7], o[2], o[5], o[8], x, y, z);
  const at = (u, v, w) => [x + o[0] * u + o[1] * v + o[2] * w, y + o[3] * u + o[4] * v + o[5] * w, z + o[6] * u + o[7] * v + o[8] * w];
  const n = at(0.01, 0.575, 0), sl = [at(0, 0.445, 0.182), at(0, 0.445, -0.182)], hp = [at(0, -0.03, 0.092), at(0, -0.03, -0.092)], pin = dress.oneArm ? at(0.15, 0.3, 0.05) : null, tw = P[5], ct = C(tw), st = S(tw);
  { const t = P[5] + P[7], a = P[3] * 0.45 + P[6], q = [C(t) * C(a), -S(a), -S(t) * C(a), C(t) * S(a), C(a), -S(t) * S(a), S(t), 0, C(t)]; send(dress.bareHead ? 'head0' : 'head', ...q, ...n); }
  for (const i of [0, 1]) {
    const h = HAND + i * 3, f = FOOT + i * 3, e = ELBOW + i * 3, k = KNEE + i * 3, w = TOE + i * 3, s = sl[i], g = hp[i], t = i === 0 && pin ? pin : [P[h], P[h + 1], P[h + 2]];
    limb('uarm', i ? 'farm_l' : 'farm', ...s, ...t, UA, LA, P[e] * ct + P[e + 2] * st, P[e + 1], -P[e] * st + P[e + 2] * ct, -1);
    for (const j of [0, 1, 2]) tips[i][j] = end[j] + way[j] * 0.082;
    limb('thigh', i && dress.peg ? 'shin_l' : 'shin', ...g, P[f], P[f + 1], P[f + 2], TH, SH, P[k], P[k + 1], P[k + 2], 1);
    if (i && dress.peg) continue;
    let ax = P[w], ay = P[w + 1], az = P[w + 2], l = Math.hypot(ax, ay, az); ax /= l; ay /= l; az /= l;
    let ux = 0, uy = 1; if (Math.abs(ay) > 0.8) { ux = 1; uy = 0; }
    const d = ux * ax + uy * ay; let bx = ux - d * ax, by = uy - d * ay, bz = -d * az; l = Math.hypot(bx, by, bz); bx /= l; by /= l; bz /= l;
    send('foot', ax, ay, az, bx, by, bz, ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx, ...end);
  }
}
// Where the tool is: R times the shift and turn of T.
export function tool(matrix, T, sink) {
  R = matrix; put = sink; const c = C(T.a), s = S(T.a);
  send('tool', c, s, 0, -s, c, 0, 0, 0, 1, T.x + T.px - c * T.px + s * T.py, T.y + T.py - s * T.px - c * T.py, T.z);
}
