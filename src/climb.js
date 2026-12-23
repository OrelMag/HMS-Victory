// The ladders between decks, foothold by foothold, and how a man goes up and down them: a foot on every
// tread, hands on the man-ropes, facing the ladder both ways as seamen do.
import { HATCHES, COMPANIONS, LADDER, HOLD_FLOOR, ladderwayLadder, holdLadder, deckY } from './config.js';
import { floor } from './stage.js';

const STACK = ['orlop', 'lower', 'middle', 'upper'];

// Every ladder. lo, hi: its decks; a, b: its foot and head; foot, top: where to stand to use it; upDir, downDir:
// which way to walk into it from there; steps: footholds from foot to top, `on` for those on the ladder itself.
export function flights() {
  const out = [];
  const add = (lo, hi, a, b, before, after) => {
    const n = Math.max(3, Math.round((b.y - a.y) / LADDER.rise)), steps = before.map((p) => ({ ...p, on: 0 }));
    for (let k = 1; k < n; k++) steps.push({ x: a.x + (b.x - a.x) * k / n, y: a.y + (b.y - a.y) * k / n + 0.0225, z: a.z + (b.z - a.z) * k / n, on: 1 });
    steps.push(...after.map((p) => ({ ...p, on: 0 })));
    const dir = (p, q) => { const l = Math.hypot(q.x - p.x, q.z - p.z); return { x: (q.x - p.x) / l, z: (q.z - p.z) / l }; }, up = dir(a, b);
    out.push({ lo, hi, a, b, up, steps, foot: steps[0], top: steps[steps.length - 1], upDir: up, downDir: { x: -up.x, z: -up.z } });
  };
  const at = (l, x, z) => ({ x, y: floor(l, x, z), z }), C = LADDER.coaming;
  const overCoaming = (l, x, h, s) => [{ x, y: deckY(l, h.x) + C, z: s * (h.d / 2 + 0.09) }, at(l, x, s * (h.d / 2 + 0.5)), at(l, x, s * (h.d / 2 + 0.68))];
  for (let i = 0; i < 3; i++) for (const h of HATCHES.filter((q) => q.ladder)) {
    if (i === 0 && !(h.x > -14 && h.x < 15)) continue;
    // Over the coaming, across the grating, up into the lane that lies open on the deck above.
    const s = i % 2 ? 1 : -1, L = ladderwayLadder(h, s), y = deckY(STACK[i], h.x) + C, z0 = -(h.d / 2 + 0.09), z1 = s * L.zFoot - 0.1, n = Math.max(1, Math.round((z1 - z0) / 0.42));
    add(STACK[i], STACK[i + 1], { x: L.x, y, z: L.zFoot }, { x: L.x, y: deckY(STACK[i + 1], h.x) + C, z: L.zTop },
      [at(STACK[i], L.x, -s * (h.d / 2 + 0.56)), ...Array.from({ length: n + 1 }, (_, k) => ({ x: L.x, y, z: s * (z0 + (z1 - z0) * k / n) }))], overCoaming(STACK[i + 1], L.x, h, s));
  }
  {
    const L = holdLadder(), s = L.side;
    add('hold', 'orlop', { x: L.x, y: HOLD_FLOOR, z: L.zFoot }, { x: L.x, y: deckY('orlop', L.x) + C, z: L.zTop }, [at('hold', L.x, L.zFoot - s * 0.5), at('hold', L.x, L.zFoot - s * 0.1)], overCoaming('orlop', L.x, L.hatch, s));
  }
  for (const c of COMPANIONS) for (const s of [1, -1]) {
    const d = Math.sign(c.run), z = s * c.z, xt = c.x + c.run;
    add(c.from, c.to, { x: c.x, y: deckY(c.from, c.x) + 0.05, z }, { x: xt, y: deckY(c.to, xt), z }, [at(c.from, c.x - d * 0.5, z), at(c.from, c.x - d * 0.08, z)], [at(c.to, xt + d * 0.14, z), at(c.to, xt + d * 0.6, z)]);
  }
  return out;
}

const THIGH = 0.415, SHIN = 0.40, SOLE = 0.07, UPPER = 0.28, FORE = 0.29, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
// Two bones to a point (forward, down): the angle of the first, and how far the second folds.
function reach(f, d, A, B) {
  const r = clamp(Math.hypot(f, d), 0.12, A + B - 1e-3), t = Math.atan2(f, d);
  return [t, Math.acos(clamp((A * A + r * r - B * B) / (2 * A * r), -1, 1)), Math.PI - Math.acos(clamp((A * A + B * B - r * r) / (2 * A * B), -1, 1))];
}

// One man on one ladder. from: where he stands now.
export class Climb {
  constructor(flight, up, from) {
    this.f = flight; this.up = up; this.t = 0;
    this.steps = flight.steps.slice();
    this.steps[up ? 0 : this.steps.length - 1] = { ...from, on: 0 };
    this.first = this.steps.findIndex((s) => s.on);
    this.b = up ? -1 : this.steps.length - 1; // how far along the footholds his weight is
    this.yaw = Math.atan2(-flight.up.z, flight.up.x);
  }
  get done() { return this.up ? this.b >= this.steps.length - 1 : this.b <= -1; }
  get end() { return this.steps[this.up ? this.steps.length - 1 : 0]; }

  // Moves him on; returns where he is: { x, y, z, yaw }.
  move(dt, run, J, yaw) {
    const S = this.steps, N = S.length - 1, F = this.f;
    this.b = clamp(this.b + (this.up ? 1 : -1) * dt / (run ? 0.13 : 0.2), -1, N); this.t += dt;
    const step = (k) => S[clamp(k, 0, N)], b = clamp(this.b, 0, N), i = Math.min(N - 1, Math.floor(b)), q = b - i, mix = (k) => S[i][k] + (S[i + 1][k] - S[i][k]) * q;
    const on = mix('on');
    // Down on the grating he turns about and walks off.
    const want = !this.up && this.b < this.first - 1 ? this.yaw + Math.PI : this.yaw, turn = Math.atan2(Math.sin(want - yaw), Math.cos(want - yaw));
    yaw += turn * Math.min(1, dt * 14);
    const c = Math.cos(yaw), s = Math.sin(yaw), at = { x: mix('x') - F.up.x * 0.1 * on, y: mix('y') - 0.045, z: mix('z') - F.up.z * 0.1 * on, yaw };
    const m = Math.floor(this.b), g = this.b - m, ease = Math.min(1, this.t * 8), blend = (o, v) => { o.rotation.z += (v - o.rotation.z) * ease; };
    for (const k of [0, 1]) {
      // The foot whose turn it is goes two footholds on; the other bears him.
      const swings = ((m % 2) + 2) % 2 === k; let p = step(m + 1);
      if (swings) {
        const u = step(m), v = step(m + 2), slow = g * g, quick = 1 - (1 - g) * (1 - g), rise = v.y > u.y + 0.01, fall = v.y < u.y - 0.01;
        const over = u === v ? 0 : Math.abs(v.y - u.y) > 0.1 && !(u.on && v.on) ? 0.12 : 0.07, h = rise ? slow : fall ? quick : g, w = rise ? quick : fall ? slow : g;
        p = { x: u.x + (v.x - u.x) * h, y: u.y + (v.y - u.y) * w + over * Math.sin(Math.PI * g), z: u.z + (v.z - u.z) * h };
      }
      const fwd = (p.x - at.x) * c - (p.z - at.z) * s - 0.05, down = at.y + 0.9 - p.y - SOLE, [t, a, fold] = reach(fwd, down, THIGH, SHIN);
      blend(J.hips[k], t + a); blend(J.knees[k], -fold);
      if (J.ankles) blend(J.ankles[k], -(t + a - fold));
      // Hand over hand along the man-rope; off the ladder the arms just swing.
      const hf = 0.3 + 0.1 * Math.sin(Math.PI * this.b + k * Math.PI), run2 = Math.hypot(F.b.x - F.a.x, F.b.z - F.a.z), d = clamp(((at.x - F.a.x) * F.up.x + (at.z - F.a.z) * F.up.z + hf) / run2, 0, 1);
      const drop = 1.375 + at.y - (F.a.y + (F.b.y - F.a.y) * d + LADDER.rope - LADDER.sag * 4 * d * (1 - d)), side = LADDER.width / 2 + 0.03 - 0.2;
      const [ht, ha, hold] = reach(hf, Math.hypot(Math.max(0.05, drop), side), UPPER, FORE), sw = Math.sin(Math.PI * this.b + k * Math.PI) * 0.35;
      blend(J.shoulders[k], (ht - ha) * on - sw * (1 - on)); blend(J.elbows[k], hold * on + 0.35 * (1 - on));
      J.shoulders[k].rotation.x = -(k ? -1 : 1) * Math.atan2(side, Math.max(0.05, drop)) * on;
    }
    return at;
  }
}
