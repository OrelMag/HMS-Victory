// What holds up what: takes the ship's framing apart into its timbers and follows each to its bearings. (tools/through.mjs lets the ship's
// timbers pass into one another, so it cannot tell a joint from a gap.) usage: node tools/frames.mjs   (after npm run blend; fails if any
//   beam does not rest on the clamps at her sides, or a half-beam on a carling; carling does not reach the beams before and abaft it;
//   pillar has no beam over it, or no beam (in the hold, the keelson) under it; rider misses the keelson;
//   knee stands clear of its beam or the side, or hangs across a gunport or the door of a quarter gallery.
import { readPack } from './solid.mjs';
import { tree, inBody, nearest } from './through.mjs';
import { BEAK, BEAMS_AT, BEAM_FOOT, BEAM_SIDE, GALLERY, KNEES, PILLARS, RIDERS, SKIDS, deckY, halfBreadth, portList } from '../src/config.js';
import { skin } from '../src/walls.js';
const LIMIT = 0.02; // m: a gap no wider than this counts as a joint
const pack = readPack(new URL('../assets/structure.vmesh', import.meta.url));

// The separate timbers of a model, by welding its corners.
function timbers(name) {
  const m = pack.find((q) => q.name === name), n = m.pos.length / 3, tol = Math.max(3e-4, m.size / 65535 * 2), cell = new Map(), P = [], w = new Uint32Array(n);
  for (let i = 0; i < n; i++) {
    const p = Array.from(m.pos.subarray(i * 3, i * 3 + 3)), c = p.map((v) => Math.round(v / tol)); let hit = -1;
    for (let k = 0; k < 27 && hit < 0; k++) hit = cell.get(`${c[0] + k % 3 - 1},${c[1] + Math.floor(k / 3) % 3 - 1},${c[2] + Math.floor(k / 9) - 1}`) ?? -1;
    if (hit < 0) { hit = P.length; P.push(p); cell.set(c.join(), hit); } w[i] = hit;
  }
  const up = P.map((_, i) => i), root = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, groups = new Map();
  for (let i = 0; i < m.idx.length; i += 3) { up[root(w[m.idx[i]])] = root(w[m.idx[i + 1]]); up[root(w[m.idx[i + 1]])] = root(w[m.idx[i + 2]]); }
  for (let i = 0; i < m.idx.length; i++) { const r = root(w[m.idx[i]]); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(w[m.idx[i]]); }
  return [...groups.values()].map((I) => {
    const at = new Map(), pos = [], idx = I.map((i) => { if (!at.has(i)) { at.set(i, pos.length / 3); pos.push(...P[i]); } return at.get(i); }), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
    pos.forEach((v, i) => { lo[i % 3] = Math.min(lo[i % 3], v); hi[i % 3] = Math.max(hi[i % 3], v); });
    return { pos, idx, lo, hi, d: hi.map((v, k) => v - lo[k]), get T() { return this.t ??= tree(Float64Array.from(pos), Uint32Array.from(idx)); } };
  });
}
// The gap between two timbers, looking only within a box (0 where they are let into each other).
function gap(A, B, lo, hi) {
  let g = 9;
  for (const [a, b] of [[A, B], [B, A]]) for (let t = 0; t < a.idx.length && g; t += 3) {
    const [p, q, r] = [0, 1, 2].map((k) => a.pos.slice(a.idx[t + k] * 3, a.idx[t + k] * 3 + 3)); if ([0, 1, 2].some((k) => Math.max(p[k], q[k], r[k]) < Math.max(lo[k], b.lo[k] - g) || Math.min(p[k], q[k], r[k]) > Math.min(hi[k], b.hi[k] + g))) continue;
    const n = Math.min(90, Math.max(1, Math.ceil(Math.max(Math.hypot(...p.map((v, k) => v - q[k])), Math.hypot(...q.map((v, k) => v - r[k])), Math.hypot(...r.map((v, k) => v - p[k]))) / 0.04)));
    for (let i = 0; i <= n && g; i++) for (let j = 0; j <= n - i && g; j++) {
      const c = p.map((v, k) => (v * i + q[k] * j + r[k] * (n - i - j)) / n); if (c.some((v, k) => v < lo[k] || v > hi[k] || v < b.lo[k] - g || v > b.hi[k] + g)) continue;
      g = inBody(b.T, c) ? 0 : Math.min(g, nearest(b.T, c));
    }
  }
  return g;
}
const bad = [], fail = (what, x, z, g) => bad.push(`${what} at x ${x.toFixed(2)}${z == null ? '' : `, z ${z.toFixed(2)}`}${g == null ? '' : g > 8 ? ': nothing there' : `: ${(g * 100).toFixed(1)} cm short`}`);
const least = (T, list, x0, x1, z0, z1) => Math.min(9, ...list.filter((q) => q.lo[0] < x1 && q.hi[0] > x0 && q.lo[2] < z1 && q.hi[2] > z0).map((q) => gap(T, q, [x0, -99, z0], [x1, 99, z1])));
const over = { hold: 'orlop', orlop: 'lower', lower: 'middle', middle: 'upper', upper: 'qd', qd: 'poop' }, F = {}, waist = timbers('waist'), hold = timbers('hold_frame'), door = GALLERY.door; let count = 0;
for (const deck of Object.keys(BEAMS_AT)) {
  const all = timbers(`frame_${deck}`), low = (q, x) => q.hi[1] < deckY(deck, x) + 0.12, side = BEAM_SIDE[deck];
  const beams = BEAMS_AT[deck].flatMap(({ x, z0 }) => all.filter((q) => Math.abs((q.lo[0] + q.hi[0]) / 2 - x) < 0.02 && Math.abs(q.d[0] - side) < 0.02 && q.d[2] > 1 && low(q, x)).map((q) => Object.assign(q, { x, z0 })));
  const whole = beams.filter((q) => !q.z0), along = all.filter((q) => q.d[0] > 1 && q.d[2] < 0.5 && q.d[1] > 0.14 && low(q, (q.lo[0] + q.hi[0]) / 2) && !beams.includes(q) && q.d[0] < 14 && Math.abs(q.lo[2] + q.hi[2]) / 2 < 5.4), clamps = all.filter((q) => q.d[1] > 0.3 && q.d[0] > 0.7 && !along.includes(q) && !beams.includes(q));
  const big = along.filter((q) => q.d[1] > 0.17 && Math.abs(q.lo[2] + q.hi[2]) / 2 < 1.8), edges = deck === 'qd' ? waist.filter((q) => q.d[0] > 12) : [];
  F[deck] = beams; count += beams.length + along.length;
  for (const { x, z0 } of BEAMS_AT[deck]) if (beams.filter((q) => q.x === x).length !== (z0 ? 2 : 1) && halfBreadth(x, deckY(deck, x) - 0.4) > 1.4) fail(`${deck}: no beam`, x);
  for (const b of beams) for (const s of [1, -1]) {
    const e = s > 0 ? b.hi[2] : b.lo[2], out = Math.sign(e) === s && Math.abs(e) > b.z0 + 0.5, [u, v] = [e - 0.4, e + 0.4];
    if (out) { const g = least(b, clamps, b.x - side, b.x + side, Math.min(u, v), Math.max(u, v)); if (g > LIMIT && !(['upper', 'qd'].includes(deck) && Math.abs(b.x - door.x) < door.w / 2 + 0.1 + side / 2)) fail(`${deck}: beam off its clamp`, b.x, e, g); }
    else { const g = least(b, [...big, ...edges], b.x - side, b.x + side, e - 0.2, e + 0.2); if (g > LIMIT) fail(`${deck}: half-beam that no carling carries`, b.x, e, g); }
  }
  for (const c of along) for (const e of [c.lo[0], c.hi[0]]) { if (deck === 'upper' && Math.abs(e - BEAK.x + 0.16) < 0.03) continue; /* let into the beakhead bulkhead, beside the bowsprit */ const g = least(c, big.includes(c) ? whole : beams, e - 0.15, e + 0.15, -99, 99); if (g > LIMIT) fail(`${deck}: carling ends in the air`, e, (c.lo[2] + c.hi[2]) / 2, g); }
  // Knees: the timbers that hang below the beams at the side.
  const ports = portList(), nKnee = KNEES[deck].filter(Boolean).length; let seen = 0;
  for (const k of all.filter((q) => q.d[1] > 0.4 && q.d[0] < 0.9 && q.d[2] > 0.3 && q.d[2] < 2 && !beams.includes(q) && q.hi[1] < deckY(deck, q.lo[0]) - BEAM_FOOT[deck] + 0.15)) {
    seen++; const x = (k.lo[0] + k.hi[0]) / 2, z = (k.lo[2] + k.hi[2]) / 2, g = least(k, beams, k.lo[0] - 0.1, k.hi[0] + 0.1, -99, 99); if (g > LIMIT) fail(`${deck}: knee clear of its beam`, x, z, g);
    let far = -9; for (let i = 0; i < k.pos.length; i += 3) { const [px, py] = [k.pos[i], k.pos[i + 1]], run = (halfBreadth(px + 0.05, py) - halfBreadth(px - 0.05, py)) / 0.1; far = Math.max(far, Math.abs(k.pos[i + 2]) - (halfBreadth(px, py) - skin(px, py) * Math.hypot(1, run))); } if (far < -LIMIT) fail(`${deck}: knee clear of the side`, x, z, -far);
    const crosses = (cx, w, y0, y1) => { for (let t = 0; t < k.idx.length; t += 3) for (let i = 0; i <= 12; i++) for (let j = 0; j <= 12 - i; j++) { const [px, py] = [0, 1].map((a) => (k.pos[k.idx[t] * 3 + a] * i + k.pos[k.idx[t + 1] * 3 + a] * j + k.pos[k.idx[t + 2] * 3 + a] * (12 - i - j)) / 12); if (Math.abs(px - cx) < w / 2 - 0.01 && py > y0 + 0.01 && py < y1 - 0.01) return true; } return false; };
    for (const p of ports) if (Math.abs(p.x - x) < 2 && crosses(p.x, p.tier.w, p.y - p.tier.h / 2, p.y + p.tier.h / 2)) fail(`${deck}: knee across a gunport of the ${p.tier.name} tier`, p.x, z);
    for (const d of GALLERY.decks) if (Math.abs(door.x - x) < 2 && crosses(door.x, door.w, deckY(d, door.x) + door.lo, deckY(d, door.x) + door.hi)) fail(`${deck}: knee across the door of a gallery`, door.x, z);
  }
  if (seen < nKnee) fail(`${deck}: only ${seen} knees found of about ${nKnee * 2}`, 0); count += seen;
}
const keelson = hold.find((q) => q.d[0] > 40), skids = waist.filter((q) => q.d[2] > 8 && SKIDS.some((x) => Math.abs((q.lo[0] + q.hi[0]) / 2 - x) < 0.02) && q.d[1] > 0.2);
for (const [lo, list] of Object.entries(PILLARS)) {
  const parts = timbers(`pillars_${lo}`);
  for (const [x, z] of list) {
    count++; const mine = parts.filter((q) => Math.abs((q.lo[0] + q.hi[0]) / 2 - x) < 0.02 && Math.abs((q.lo[2] + q.hi[2]) / 2 - z) < 0.02).sort((a, b) => a.lo[1] - b.lo[1]); if (mine.length < 3) { fail(`${lo}: no pillar`, x, z); continue; }
    // A foot stands on the planks over a beam; it is the plan that counts.
    const foot = mine[0], head = mine.at(-1), under = lo === 'hold' ? [keelson] : F[lo].filter((q) => q.lo[2] < z && q.hi[2] > z), over2 = lo === 'upper' && SKIDS.includes(x) ? skids : F[over[lo]];
    const g = least(head, over2, x - 0.3, x + 0.3, z - 0.3, z + 0.3); if (g > LIMIT) fail(`${lo}: pillar with nothing on its head`, x, z, g);
    if (lo === 'hold') { const h = gap(foot, keelson, [x - 0.4, -99, -1], [x + 0.4, 99, 1]); if (h > LIMIT) fail('hold: pillar off the keelson', x, z, h); } else if (!under.some((q) => Math.abs(q.x - x) < 0.1)) fail(`${lo}: pillar on bare plank, no beam under it`, x, z);
  }
}
for (const x of RIDERS) { count++; const r = hold.filter((q) => Math.abs((q.lo[0] + q.hi[0]) / 2 - x) < 0.03 && q.d[1] > 3), g = Math.min(9, ...r.map((q) => gap(q, keelson, [x - 0.5, -99, -1], [x + 0.5, 99, 1]))); if (g > LIMIT) fail('hold: rider that misses the keelson', x, null, g); }
console.log(bad.length ? `${bad.length} faults in ${count} timbers` : `all ${count} beams, carlings, knees, pillars and riders have their bearings, and no knee stands in a port`);
for (const b of bad) console.log('  ' + b);
process.exitCode = bad.length ? 1 : 0;
