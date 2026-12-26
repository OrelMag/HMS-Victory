// How a man holds himself. A pose is a flat list of numbers: where his pelvis is and how his back leans, and the points his
// hands, feet, elbows and knees go to (figure axes: x forward, y up, z to his right). Blender writes the working poses
// (blender/libs/people.py); walking and climbing make their own; and because they are all the same kind of list, one flows into
// the next. draw() then bends the limbs to reach those points.
import * as THREE from 'three';
import { model } from './models.js';
import { bone, setBone, bind, finish } from './skin.js';

export const UA = 0.29, LA = 0.27, TH = 0.42, SH = 0.41;
// [pelvis 0-2, lean 3, side 4, twist 5, nod 6, turn 7, hands 8-13, feet 14-19, elbows 20-25, knees 26-31, toes 32-37,
//  grip 38-39 (how far each hand is closed: 0 at rest, 1 a fist, below 0 held flat), hips turned 40 and tilted 41 of themselves]
export const N = 42; const HAND = 8, FOOT = 14, ELBOW = 20, KNEE = 26, TOE = 32, GRIP = 38, HIP = 40;
// How the hands are held in the poses where they are not both closed on something.
const HANDS = [[/^m_(stand|aloft2)$/, [0.12, 0.05]], [/^m_arms$/, [0.35, 0.3]], [/^m_(talk|sit_talk)$/, [-0.5, 0.1]], [/^m_point$/, [-0.8, 0.1]], [/^m_hips$/, [0.6, 0.6]], [/^m_(rail|yard\d)$/, [0.55, 0.55]], [/^m_(lookout|aloft1)$/, [-0.7, 0.4]], [/^m_(pipe|carry_bucket|surgeon|officer_write|purser|barber|sit_drink|lanyard|mid)$/, [1, 0.1]], [/^m_hammer$/, [1, 0.25]], [/^m_nelson_write$/, [0, 1]],
  [/^m_carry_(sack|cask)$/, [0.3, 0.2]], [/^m_(shot|basket)$/, [0.25, 0.25]], [/^m_boy$/, [0.3, 0.3]], [/^m_scrub$/, [0.35, 0.35]], [/^m_(dance|officer|captain)$/, [0.5, 0.45]], [/^m_(chess_think|officer_chess_think)$/, [0.7, 0.05]], [/^m_(chess_move|officer_chess)$/, [0.75, 0.05]], [/^m_(chess_watch|shave|mid_sit|officer_sit|nelson)$/, [0.1, 0.1]], [/^m_sit_(cards|sew|deck|fiddle)$/, [0.75, 0.7]], [/^m_sit_eat$/, [1, 0.15]], [/^m_marine$/, [0.9, 0.05]], [/^m_plane$/, [0.8, 0.9]], [/^m_cook$/, [1, 0.2]]];
const memo = new Map(), knelt = new Map();
export const isPose = (n) => n in model('w_sailor_body').meta.poses;
export const poseOf = (n) => model('w_sailor_body').meta.poses[n];
export function pose(name) {
  if (memo.has(name)) return memo.get(name);
  const q = poseOf(name), P = Float32Array.from([...q.pelvis, q.lean, q.side, q.twist, ...q.head, ...q.hands.flat(), ...q.feet.flat(), ...q.elbow.flat(), ...q.knee.flat(), ...q.toes.flat(), ...(HANDS.find(([p]) => p.test(name)) ?? [0, [1, 1]])[1], 0, 0]);
  P[ELBOW + 5] *= -1;
  // Kneeling, he rests on his toes: up with him till they are on the deck and not in it.
  let low = 0; for (const i of [0, 3]) { const t = P.subarray(TOE + i, TOE + i + 3), l = Math.hypot(...t); low = Math.min(low, P[FOOT + i + 1] - (t[1] < -0.3 * l ? 0.15 * -t[1] / l + 0.02 : 0.07)); }
  if (low < 0) { P[1] -= low; for (const i of [HAND, HAND + 3, FOOT, FOOT + 3]) P[i + 1] -= low; } knelt.set(name, -low);
  memo.set(name, P); return P;
}
export const STAND = Float32Array.from([0, 0.92, 0, 0, 0, 0, 0, 0, 0.1, 0.8, 0.27, 0.1, 0.8, -0.27, 0.02, 0.07, 0.11, -0.02, 0.07, -0.11, -1, -0.3, 0, -1, -0.3, 0, 1, 0.15, 0, 1, 0.15, 0, 1, 0, 0.22, 1, 0, -0.22, 0.12, 0.05, 0, 0]);
export const tall = (P) => P[1] + 0.53 * Math.cos(P[3]) + 0.3; // the crown of his head

export function mix(out, a, b, k) { for (let i = 0; i < N; i++) out[i] = a[i] + (b[i] - a[i]) * k; return out; }

// How a man walks. ph: where he is in his stride, in radians (his right heel comes down at 0, his left at half way); amp: how far he steps out,
// 0.42 at a walk, 0.75 at a run. A foot that bears him stays where it is on the deck while he goes over it: so his phase must go on by
// 2 pi for every STRIDE * amp metres. It comes down on the heel, lies flat, and leaves by the toes.
export const STRIDE = 2.6; export const pace = (amp) => 2 * Math.PI / (STRIDE * Math.max(0.24, amp)); // radians to the metre
const ease = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const BALL = 0.085, HEEL = 0.06, ANKLE = 0.065, tread = { feet: [[0, 0, 0], [0, 0, 0]], drop: 0, u: 0, run: 0 };
export function gait(ph, amp) { // feet: how far before him each ankle is, how high over the deck, and how the foot is tipped (toes down +)
  const L = STRIDE * amp, run = ease(0.56, 0.72, amp), duty = 0.6 - 0.2 * run, a = duty * L / 2, G = tread, k = Math.min(1, amp / 0.4), off = (0.62 + 0.25 * run) * k, on = 0.26 * k * (1 - 0.7 * run);
  const lift = (x, p) => [x + BALL - BALL * C(p) + ANKLE * S(p), BALL * S(p) + ANKLE * C(p) + 0.005], land = (x, q) => [x - HEEL + HEEL * C(q) - ANKLE * S(q), HEEL * S(q) + ANKLE * C(q) + 0.005];
  G.u = ((ph / (2 * Math.PI)) % 1 + 1) % 1; G.run = run;
  for (const i of [0, 1]) {
    const u = (G.u + i * 0.5) % 1, F = G.feet[i];
    if (u < duty) { const v = u / duty, x = a - 2 * a * v, q = on * (1 - ease(0, 0.16, v)), p = off * ease(0.5, 1, v) ** 1.4; const [X, Y] = q > 0.001 ? land(x, q) : lift(x, p); F[0] = X; F[1] = Y; F[2] = p - q; }
    else { const v = (u - duty) / (1 - duty), [x0, y0] = lift(-a, off), [x1, y1] = land(a, on), h = ease(0, 1, v) * 0.7 + v * 0.3; F[0] = x0 + (x1 - x0) * h; F[1] = y0 + (y1 - y0) * v + (0.055 + 0.13 * run) * k * S(Math.PI * Math.min(1, v * 1.12)) ** 1.5 * (1 - 0.45 * v); F[2] = off + (-on - off) * ease(0, 0.75, v); }
  }
  // His hips are lowest when both feet are down (at a run, when he lands), and no lower than his legs need.
  const reach = a - 0.02, low = Math.max(0, 0.912 - (Math.sqrt(0.825 ** 2 - Math.min(0.6, reach) ** 2) + 0.108)), w = 0.5 + 0.5 * C(4 * Math.PI * G.u);
  G.drop = 0.004 * k + low * w * (1 - run) + run * (0.052 - 0.04 * (0.5 - 0.5 * C(4 * Math.PI * (G.u - duty / 2)))); return G;
}
// The same as a pose; room: headroom, he stoops if it is less than his height. own: his own way of walking (0 to 1).
export function walking(out, ph, amp, room = 9, own = 0.5) {
  out.set(STAND);
  if (amp > 0.01) {
    const G = gait(ph, amp), k = ease(0, 0.24, amp), m = Math.min(1.5, amp / 0.42), c = C(2 * Math.PI * G.u), swing = (0.30 + 0.16 * own) * m, to = (j, v) => { out[j] += (v - out[j]) * k; };
    to(1, 0.922 - G.drop); to(2, 0.020 * C(2 * Math.PI * (G.u - 0.3)) * (1 - 0.6 * G.run)); to(3, 0.02 + 0.07 * amp + 0.03 * own + 0.10 * G.run);
    const tw = -(0.07 + 0.05 * own) * m * c; to(5, tw); to(7, -tw * 0.9); to(6, 0.02 + 0.015 * C(4 * Math.PI * G.u)); to(HIP, (0.13 + 0.05 * own) * m * c); to(HIP + 1, 0.055 * m * C(2 * Math.PI * (G.u - 0.82)));
    for (const i of [0, 1]) {
      const z = i ? -1 : 1, F = G.feet[i], f = FOOT + i * 3, h = HAND + i * 3, v = -C(2 * Math.PI * (G.u + i * 0.5 - 0.03)), s = swing * v + 0.04, e = s + 0.20 + 0.16 * m * (0.5 + 0.5 * v) + 0.95 * G.run;
      to(f, F[0]); to(f + 1, F[1]); to(f + 2, z * 0.082); to(TOE + i * 3, C(F[2])); to(TOE + i * 3 + 1, -S(F[2])); to(TOE + i * 3 + 2, z * (0.08 + 0.16 * own) * C(F[2]));
      const sx = 0.445 * S(out[3]) + z * 0.182 * S(tw), sy = out[1] + 0.445 * C(out[3]); to(h, sx + UA * S(s) + LA * S(e)); to(h + 1, sy - (UA * C(s) + LA * C(e)) * 0.985); to(h + 2, z * (0.255 - 0.05 * Math.max(0, v) * m - 0.05 * G.run)); to(GRIP + i, 0.25 + 0.5 * G.run);
    }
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
  out.set(STAND); out[1] = 0.93; out[GRIP] = out[GRIP + 1] = 0.9;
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
const heave = (t) => { const u = (t * 0.36) % 1; return u < 0.34 ? ease(0, 0.34, u) : u < 0.5 ? 1 : 1 - ease(0.5, 1, u); }; // all together: a pull with the whole back, a moment's hold, and forward again
const haul = (P, T, t) => { const k = heave(t); P[3] -= 0.15 * k; P[0] -= 0.07 * k; P[1] -= 0.035 * k; P[6] += 0.12 * k; slide(P, T, -0.12 * k, -0.02 * k, 0); };
const pen = (P, T, t, i) => slide(P, T, 0.008 * S(t * 7), 0.004 * S(t * 11), (i ? 1 : -1) * 0.03 * S(t * 0.9), i);
const MOVES = {
  m_haul1: haul, m_haul2: haul, m_haul3: haul, m_tackle: (P, T, t) => { const k = 1 - heave(t); P[3] += 0.12 * k; P[1] += 0.02 * k; slide(P, T, 0.07 * k, 0.01 * k, 0); },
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
  m_spike: (P, T, t) => { const k = 0.008 * S(t * 1.5); hand(P, 0, 0, k); hand(P, 1, 0, k); P[3] -= k; T.y += k; T.x -= 0.012; },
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
export function mirror(P) { P[2] *= -1; P[4] *= -1; P[5] *= -1; P[7] *= -1; { const g = P[GRIP]; P[GRIP] = P[GRIP + 1]; P[GRIP + 1] = g; P[HIP] *= -1; P[HIP + 1] *= -1; } for (let k = HAND; k < GRIP; k += 6) for (let j = 0; j < 3; j++) { const v = P[k + j]; P[k + j] = P[k + j + 3]; P[k + j + 3] = v; } for (let k = HAND + 2; k < GRIP; k += 3) P[k] *= -1; return P; }
const EASY = /^m_(stand|arms|talk|hips|pipe|point|lookout|mid|captain|officer|nelson|marine_rest|aloft\d)$/;
const CALM = /marine|glass|fire|rail|spike|ram|scrub|sew|plane|saw|hammer|adze|barber|shave/; // those do not look about them
export function work(name, P, T, t) {
  T.x = T.z = T.a = 0; T.y = knelt.get(name) ?? 0;
  MOVES[name]?.(P, T, t);
  // He breathes, shifts his weight and looks about.
  const b = 0.004 * S(t * 1.6); P[HAND + 1] += b * 0.6; P[HAND + 4] += b * 0.6; P[3] += b * 0.8;
  // Standing about, he has his weight on one leg, and after a while on the other.
  if (EASY.test(name)) { const w = Math.max(-1, Math.min(1, 2.6 * S(t * 0.21 + 0.6 * S(t * 0.083)))); P[2] += 0.034 * w; P[1] -= 0.009; P[HIP + 1] -= 0.065 * w; P[4] -= 0.028 * w; P[3] += 0.012; P[7] += 0.05 * w; const q = 0.445 * -0.028 * w; hand(P, 0, 0, -0.008 + 0.012 * w, 0.034 * w - q); hand(P, 1, 0, -0.008 - 0.012 * w, 0.034 * w - q); }
  else if (P[1] > 0.8 && !MOVES[name]) P[2] += 0.008 * S(t * 0.55);
  if (!CALM.test(name) && P[1] > 0.4) P[7] += 0.22 * S(t * 0.31) * S(t * 0.13 + 1);
}

// ---------- Drawing ----------
const m3 = new Float32Array(9), h3 = new Float32Array(9);
const rot = (o, tw, sd, ln) => { // Ry(tw) Rx(sd) Rz(-ln), row by row
  const cy = C(tw), sy = S(tw), cx = C(sd), sx = S(sd), cz = C(ln), sz = -S(ln);
  o[0] = cy * cz + sy * sx * sz; o[1] = -cy * sz + sy * sx * cz; o[2] = sy * cx; o[3] = cx * sz; o[4] = cx * cz; o[5] = -sx; o[6] = -sy * cz + cy * sx * sz; o[7] = sy * sz + cy * sx * cz; o[8] = cy * cx;
};
// A bone from p along d (unit), its front turned to f.
function limbBone(k, x, y, z, dx, dy, dz, fx, fy, fz) {
  const q = fx * dx + fy * dy + fz * dz; fx -= q * dx; fy -= q * dy; fz -= q * dz; let l = Math.hypot(fx, fy, fz);
  if (l < 1e-3) { fx = 1 - dx * dx; fy = -dx * dy; fz = -dx * dz; l = Math.hypot(fx, fy, fz) || 1; } fx /= l; fy /= l; fz /= l;
  const ux = -dx, uy = -dy, uz = -dz; setBone(k, fx, fy, fz, ux, uy, uz, fy * uz - fz * uy, fz * ux - fx * uz, fx * uy - fy * ux, x, y, z);
}
// Two bones from p to a point, bent towards the pole; front: +1 the joint is at the front (a knee), -1 at the back (an elbow).
const end = [0, 0, 0], way = [0, 0, 0];
export const tips = [[0, 0, 0], [0, 0, 0]]; // of the man last drawn: the middle of each fist, in his own axes
function limb(a, b, x, y, z, tx, ty, tz, A, B, qx, qy, qz, front) {
  let dx = tx - x, dy = ty - y, dz = tz - z, r = Math.hypot(dx, dy, dz) || 1e-4; dx /= r; dy /= r; dz /= r; r = Math.min(A + B - 0.002, Math.max(Math.abs(A - B) + 0.03, r));
  let k = qx * dx + qy * dy + qz * dz; qx -= k * dx; qy -= k * dy; qz -= k * dz; k = Math.hypot(qx, qy, qz); if (k < 1e-3) { qx = -dy; qy = dx; qz = 0; k = Math.hypot(qx, qy) || 1; } qx /= k; qy /= k; qz /= k;
  const u = (A * A - B * B + r * r) / (2 * r), h = Math.sqrt(Math.max(0, A * A - u * u)), jx = dx * u + qx * h, jy = dy * u + qy * h, jz = dz * u + qz * h, ex = dx * r - jx, ey = dy * r - jy, ez = dz * r - jz;
  limbBone(a, x, y, z, jx / A, jy / A, jz / A, qx * front, qy * front, qz * front);
  limbBone(b, x + jx, y + jy, z + jz, ex / B, ey / B, ez / B, qx * front, qy * front, qz * front);
  end[0] = x + dx * r; end[1] = y + dy * r; end[2] = z + dz * r; way[0] = ex / B; way[1] = ey / B; way[2] = ez / B;
}
function lay(P, dress) {
  const [x, y, z] = P, o = m3, h = h3; rot(o, P[5], P[4], P[3]); rot(h, P[5] * 0.5 + P[HIP], P[4] * 0.4 + P[HIP + 1], P[3] * 0.35);
  setBone(bone.pelvis, h[0], h[3], h[6], h[1], h[4], h[7], h[2], h[5], h[8], x, y, z); setBone(bone.chest, o[0], o[3], o[6], o[1], o[4], o[7], o[2], o[5], o[8], x, y, z);
  const at = (m, u, v, w) => [x + m[0] * u + m[1] * v + m[2] * w, y + m[3] * u + m[4] * v + m[5] * w, z + m[6] * u + m[7] * v + m[8] * w];
  const n = at(o, 0.01, 0.575, 0), sl = [at(o, 0, 0.445, 0.182), at(o, 0, 0.445, -0.182)], hp = [at(h, 0, -0.03, 0.092), at(h, 0, -0.03, -0.092)], pin = dress?.oneArm ? at(o, 0.15, 0.3, 0.05) : null, tw = P[5], ct = C(tw), st = S(tw);
  { const t = P[5] + P[7], a = P[3] * 0.45 + P[6]; setBone(bone.head, C(t) * C(a), -S(a), -S(t) * C(a), C(t) * S(a), C(a), -S(t) * S(a), S(t), 0, C(t), ...n); }
  for (const i of [0, 1]) {
    const H = HAND + i * 3, f = FOOT + i * 3, e = ELBOW + i * 3, k = KNEE + i * 3, w = TOE + i * 3, s = sl[i], g = hp[i], t = i === 0 && pin ? pin : [P[H], P[H + 1], P[H + 2]];
    limb(bone.uarm(i), bone.farm(i), ...s, ...t, UA, LA, P[e] * ct + P[e + 2] * st, P[e + 1], -P[e] * st + P[e + 2] * ct, -1);
    for (const j of [0, 1, 2]) tips[i][j] = end[j] + way[j] * 0.082;
    limb(bone.thigh(i), bone.shin(i), ...g, P[f], P[f + 1], P[f + 2], TH, SH, P[k], P[k + 1], P[k + 2], 1);
    let ax = P[w], ay = P[w + 1], az = P[w + 2], l = Math.hypot(ax, ay, az); ax /= l; ay /= l; az /= l;
    let ux = 0, uy = 1; if (Math.abs(ay) > 0.8) { ux = 1; uy = 0; }
    const d = ux * ax + uy * ay; let bx = ux - d * ax, by = uy - d * ay, bz = -d * az; l = Math.hypot(bx, by, bz); bx /= l; by /= l; bz /= l;
    setBone(bone.foot(i), ax, ay, az, bx, by, bz, ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx, ...end);
  }
}
let ready = false;
export function drawn() { // the pose in which Blender drew him
  if (ready) return; ready = true; const { rest: q, hand } = model('w_sailor_body').meta, P = new Float32Array(N); P.set([...q.pelvis, q.lean, q.side, q.twist, ...q.head, ...q.hands.flat(), ...q.feet.flat(), ...q.elbow.flat(), ...q.knee.flat(), ...q.toes.flat()]); lay(P); bind({ ...hand, reach: LA });
}
const grip = [0, 0];
// The bones of a man in the pose P, written to out from o on.
export function draw(P, dress, out, o, rough) { drawn(); lay(P, dress); grip[0] = P[GRIP]; grip[1] = P[GRIP + 1]; finish(out, o, grip, rough); }
const M = new Float32Array(16);
// Where the tool is: the matrix of the man, times the shift and turn of T.
export function tool(matrix, T, sink) {
  const c = C(T.a), s = S(T.a), x = T.x + T.px - c * T.px + s * T.py, y = T.y + T.py - s * T.px - c * T.py, z = T.z, R = matrix;
  for (const [i, u, v, w] of [[0, c, s, 0], [4, -s, c, 0], [8, 0, 0, 1]]) { M[i] = R[0] * u + R[4] * v + R[8] * w; M[i + 1] = R[1] * u + R[5] * v + R[9] * w; M[i + 2] = R[2] * u + R[6] * v + R[10] * w; M[i + 3] = 0; }
  M[12] = R[0] * x + R[4] * y + R[8] * z + R[12]; M[13] = R[1] * x + R[5] * y + R[9] * z + R[13]; M[14] = R[2] * x + R[6] * y + R[10] * z + R[14]; M[15] = 1; sink(M);
}
