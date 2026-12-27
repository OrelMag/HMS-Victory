// What passes through what: the real meshes of everything aboard, tested against each other in every state of the ship
// (at anchor by day and by night, at sea, cleared with the guns out, and with every gun recoiled and every door open), and
// every man of the crew at his place at those times and at the washing of the decks, in the forenoon and in the last dog watch besides.
// Usage: node tools/through.mjs [--all] [--only=<name pattern>] [--state=day,night,...] [--workers=12] [--seed=1]
//   --all lists what is allowed too. Fails if anything goes deeper into something than LIMIT without being allowed in ALLOW.
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { availableParallelism } from 'node:os';

// ---------- Geometry ----------
// A tree of boxes over the triangles of one model.
function tree(pos, idx) {
  const n = idx.length / 3, order = new Uint32Array(n).map((_, i) => i), c = new Float32Array(n * 3), tb = new Float32Array(n * 6);
  for (let t = 0; t < n; t++) for (let k = 0; k < 3; k++) {
    const a = pos[idx[t * 3] * 3 + k], b = pos[idx[t * 3 + 1] * 3 + k], d = pos[idx[t * 3 + 2] * 3 + k];
    tb[t * 6 + k] = Math.min(a, b, d); tb[t * 6 + 3 + k] = Math.max(a, b, d); c[t * 3 + k] = (a + b + d) / 3;
  }
  const box = [], kid = []; // kid: [left, right] or [-1 - first, count]
  const make = (lo, hi) => {
    const id = kid.length / 2, B = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity], C = B.slice();
    for (let i = lo; i < hi; i++) for (let k = 0; k < 3; k++) { const t = order[i]; B[k] = Math.min(B[k], tb[t * 6 + k]); B[k + 3] = Math.max(B[k + 3], tb[t * 6 + 3 + k]); C[k] = Math.min(C[k], c[t * 3 + k]); C[k + 3] = Math.max(C[k + 3], c[t * 3 + k]); }
    box.push(...B); kid.push(0, 0);
    if (hi - lo <= 6) { kid[id * 2] = -1 - lo; kid[id * 2 + 1] = hi - lo; return id; }
    let ax = 0; for (let k = 1; k < 3; k++) if (C[k + 3] - C[k] > C[ax + 3] - C[ax]) ax = k;
    const part = order.subarray(lo, hi).slice().sort((p, q) => c[p * 3 + ax] - c[q * 3 + ax]); order.set(part, lo);
    const mid = (lo + hi) >> 1; kid[id * 2] = make(lo, mid); kid[id * 2 + 1] = make(mid, hi); return id;
  };
  if (n) make(0, n);
  return { pos, idx, order, box: new Float32Array(box), kid: new Int32Array(kid), n };
}
// A man as he is bent: the points of his one body moved by his bones, as src/skin.js has the graphics card do it. What he goes without just now (his hat, the
// skirts of his coat as they lie when he sits) is left out.
function posed(G, bones, gone) {
  const { pos, idx, skin } = G, n = pos.length / 3, out = new Float32Array(n * 3), keep = [], off = { 6: 1, 7: 2, 8: 4, 9: 8 };
  for (let i = 0; i < n; i++) { const s = i * 8, w = [skin[s + 4], skin[s + 5], skin[s + 6]]; w.push(255 - w[0] - w[1] - w[2]); const x = pos[i * 3], y = pos[i * 3 + 1], z = pos[i * 3 + 2];
    for (let k = 0; k < 4; k++) if (w[k] > 0) { const b = skin[s + k] * 12, q = w[k] / 255; for (let r = 0; r < 3; r++) out[i * 3 + r] += q * (bones[b + r * 4] * x + bones[b + r * 4 + 1] * y + bones[b + r * 4 + 2] * z + bones[b + r * 4 + 3]); } }
  for (let t = 0; t < idx.length; t += 3) if (!(off[skin[idx[t] * 8 + 7]] & gone)) keep.push(idx[t], idx[t + 1], idx[t + 2]);
  return { pos: out, idx: Uint32Array.from(keep) };
}
// The boxes round each of his limbs (by the bone that has most of a point): most of what is near a man is near none of them.
function limbs(G, P, m) {
  const L = {}; for (const i of P.idx) { const b = G.skin[i * 8], q = L[b] ??= [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity], p = apply(m, P.pos[i * 3], P.pos[i * 3 + 1], P.pos[i * 3 + 2]); for (let k = 0; k < 3; k++) { q[k] = Math.min(q[k], p[k]); q[k + 3] = Math.max(q[k + 3], p[k]); } }
  return Object.values(L).map((q) => q.map((v, k) => v + (k < 3 ? -0.02 : 0.02)));
}
const meets = (a, b) => a[0] <= b[3] && b[0] <= a[3] && a[1] <= b[4] && b[1] <= a[4] && a[2] <= b[5] && b[2] <= a[5];
const stack = new Int32Array(256);
// Does a ray from p leave the body (an odd number of crossings)? Asked in three odd directions; all must agree (so an open sheet has no inside).
const DIRS = [[0.0631, 0.9973, 0.0379], [0.8913, 0.1371, 0.4322], [-0.4177, 0.2213, 0.8812]];
function crossings(T, p, d) {
  const { pos, idx, order, box, kid } = T; let s = 0, n = 0; stack[s++] = 0; const ix = 1 / d[0], iy = 1 / d[1], iz = 1 / d[2];
  while (s) {
    const id = stack[--s], b = id * 6;
    let a0 = (box[b] - p[0]) * ix, a1 = (box[b + 3] - p[0]) * ix; let lo = Math.min(a0, a1), hi = Math.max(a0, a1);
    a0 = (box[b + 1] - p[1]) * iy; a1 = (box[b + 4] - p[1]) * iy; lo = Math.max(lo, Math.min(a0, a1)); hi = Math.min(hi, Math.max(a0, a1));
    a0 = (box[b + 2] - p[2]) * iz; a1 = (box[b + 5] - p[2]) * iz; lo = Math.max(lo, Math.min(a0, a1)); hi = Math.min(hi, Math.max(a0, a1));
    if (hi < Math.max(lo, 0)) continue;
    const l = kid[id * 2];
    if (l >= 0) { stack[s++] = l; stack[s++] = kid[id * 2 + 1]; continue; }
    for (let i = -1 - l, e = i + kid[id * 2 + 1]; i < e; i++) {
      const t = order[i] * 3, A = idx[t] * 3, B = idx[t + 1] * 3, C = idx[t + 2] * 3;
      const e1x = pos[B] - pos[A], e1y = pos[B + 1] - pos[A + 1], e1z = pos[B + 2] - pos[A + 2], e2x = pos[C] - pos[A], e2y = pos[C + 1] - pos[A + 1], e2z = pos[C + 2] - pos[A + 2];
      const px = d[1] * e2z - d[2] * e2y, py = d[2] * e2x - d[0] * e2z, pz = d[0] * e2y - d[1] * e2x, det = e1x * px + e1y * py + e1z * pz; if (Math.abs(det) < 1e-14) continue;
      const inv = 1 / det, tx = p[0] - pos[A], ty = p[1] - pos[A + 1], tz = p[2] - pos[A + 2], u = (tx * px + ty * py + tz * pz) * inv; if (u < 0 || u > 1) continue;
      const qx = ty * e1z - tz * e1y, qy = tz * e1x - tx * e1z, qz = tx * e1y - ty * e1x, v = (d[0] * qx + d[1] * qy + d[2] * qz) * inv; if (v < 0 || u + v > 1) continue;
      if ((e2x * qx + e2y * qy + e2z * qz) * inv > 0) n += T.man && det > 0 ? -1 : 1;
    }
  }
  return n;
}
// (a man is several bodies one in another, his shirt in his trousers: he is asked how often one goes out of him more than in)
const inBody = (T, p) => T.man ? crossings(T, p, DIRS[0]) > 0 && crossings(T, p, DIRS[1]) > 0 && crossings(T, p, DIRS[2]) > 0 : (crossings(T, p, DIRS[0]) & 1) && (crossings(T, p, DIRS[1]) & 1) && (crossings(T, p, DIRS[2]) & 1);
// Distance to the nearest face.
function nearest(T, p) {
  const { pos, idx, order, box, kid } = T; let s = 0, best = 1e9; stack[s++] = 0;
  while (s) {
    const id = stack[--s], b = id * 6; let q = 0;
    for (let k = 0; k < 3; k++) { const e = Math.max(box[b + k] - p[k], 0, p[k] - box[b + 3 + k]); q += e * e; }
    if (q >= best) continue;
    const l = kid[id * 2];
    if (l >= 0) { stack[s++] = l; stack[s++] = kid[id * 2 + 1]; continue; }
    for (let i = -1 - l, e = i + kid[id * 2 + 1]; i < e; i++) best = Math.min(best, triDist(pos, idx[order[i] * 3] * 3, idx[order[i] * 3 + 1] * 3, idx[order[i] * 3 + 2] * 3, p));
  }
  return Math.sqrt(best);
}
function triDist(P, a, b, c, p) { // squared (Ericson, closest point on a triangle)
  const abx = P[b] - P[a], aby = P[b + 1] - P[a + 1], abz = P[b + 2] - P[a + 2], acx = P[c] - P[a], acy = P[c + 1] - P[a + 1], acz = P[c + 2] - P[a + 2];
  const apx = p[0] - P[a], apy = p[1] - P[a + 1], apz = p[2] - P[a + 2], d1 = abx * apx + aby * apy + abz * apz, d2 = acx * apx + acy * apy + acz * apz;
  const at = (v, w) => { const x = apx - abx * v - acx * w, y = apy - aby * v - acy * w, z = apz - abz * v - acz * w; return x * x + y * y + z * z; };
  if (d1 <= 0 && d2 <= 0) return at(0, 0);
  const aa = abx * abx + aby * aby + abz * abz, cc = acx * acx + acy * acy + acz * acz, ac = abx * acx + aby * acy + abz * acz, d3 = d1 - aa, d4 = d2 - ac, d5 = d1 - ac, d6 = d2 - cc;
  if (d3 >= 0 && d4 <= d3) return at(1, 0);
  const vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) return at(d1 / (d1 - d3), 0);
  if (d6 >= 0 && d5 <= d6) return at(0, 1);
  const vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) return at(0, d2 / (d2 - d6));
  const va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) { const w = (d4 - d3) / (d4 - d3 + d5 - d6); return at(1 - w, w); }
  const k = 1 / (va + vb + vc || 1e-20); return at(vb * k, vc * k);
}
// Triangles whose boxes meet a box.
function within(T, B, out) {
  const { order, box, kid } = T; let s = 0; stack[s++] = 0; out.length = 0;
  while (s) {
    const id = stack[--s], b = id * 6;
    if (box[b] > B[3] || box[b + 3] < B[0] || box[b + 1] > B[4] || box[b + 4] < B[1] || box[b + 2] > B[5] || box[b + 5] < B[2]) continue;
    const l = kid[id * 2];
    if (l >= 0) { stack[s++] = l; stack[s++] = kid[id * 2 + 1]; } else for (let i = -1 - l, e = i + kid[id * 2 + 1]; i < e; i++) out.push(order[i]);
  }
  return out;
}
const apply = (m, x, y, z) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
const boxOf = (m, b) => { const q = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]; for (let i = 0; i < 8; i++) { const p = apply(m, b[i & 1 ? 3 : 0], b[i & 2 ? 4 : 1], b[i & 4 ? 5 : 2]); for (let k = 0; k < 3; k++) { q[k] = Math.min(q[k], p[k]); q[k + 3] = Math.max(q[k + 3], p[k]); } } return q; };
function mul(a, b) { const o = new Float64Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; }
function invert(m) { // affine
  const [a, b, c, , d, e, f, , g, h, i] = m, A = e * i - f * h, B = f * g - d * i, C = d * h - e * g, D = 1 / (a * A + b * B + c * C), o = new Float64Array(16);
  o[0] = A * D; o[1] = (c * h - b * i) * D; o[2] = (b * f - c * e) * D; o[4] = B * D; o[5] = (a * i - c * g) * D; o[6] = (c * d - a * f) * D; o[8] = C * D; o[9] = (b * g - a * h) * D; o[10] = (a * e - b * d) * D; o[15] = 1;
  for (let k = 0; k < 3; k++) o[12 + k] = -(o[k] * m[12] + o[4 + k] * m[13] + o[8 + k] * m[14]);
  return o;
}
// How deep A's edges run inside B (m), and where: points every 1.5 cm along those edges of A that lie in B's box.
const found = [];
function depth(A, B) {
  const m = mul(B.inv, A.m), bb = B.T.box, S = Math.cbrt(Math.abs(B.m[0] * (B.m[5] * B.m[10] - B.m[6] * B.m[9]) - B.m[4] * (B.m[1] * B.m[10] - B.m[2] * B.m[9]) + B.m[8] * (B.m[1] * B.m[6] - B.m[2] * B.m[5])));
  // Only where the two boxes meet, and only if B has any surface there.
  const wa = A.box, wb = B.box, meet = [0, 1, 2].map((k) => Math.max(wa[k], wb[k])).concat([3, 4, 5].map((k) => Math.min(wa[k], wb[k])));
  if (!within(B.T, boxOf(B.inv, meet), found).length) return null;
  const tris = within(A.T, boxOf(A.inv, meet), []), P = A.T.pos, I = A.T.idx, done = new Set(); let best = 0, at = null, asked = 0;
  for (const t of tris) for (let e = 0; e < 3; e++) {
    const i = I[t * 3 + e], j = I[t * 3 + (e + 1) % 3], key = i < j ? i * 4194304 + j : j * 4194304 + i; if (done.has(key)) continue; done.add(key);
    const p = apply(m, P[i * 3], P[i * 3 + 1], P[i * 3 + 2]), q = apply(m, P[j * 3], P[j * 3 + 1], P[j * 3 + 2]); let t0 = 0, t1 = 1;
    for (let k = 0; k < 3 && t0 <= t1; k++) { const d = q[k] - p[k]; if (Math.abs(d) < 1e-9) { if (p[k] < bb[k] || p[k] > bb[k + 3]) t1 = -1; } else { const a = (bb[k] - p[k]) / d, b = (bb[k + 3] - p[k]) / d; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b)); } }
    if (t0 > t1) continue;
    const L = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) * S * (t1 - t0), n = Math.min(160, Math.ceil(L / 0.015));
    for (let s = 0; s <= n; s++) {
      if (++asked > 60000) return best ? { d: best, at } : null;
      const u = n ? t0 + (t1 - t0) * s / n : t0, c = [p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u, p[2] + (q[2] - p[2]) * u];
      if (!inBody(B.T, c)) continue;
      const d = nearest(B.T, c) * S; if (d > best) { best = d; at = apply(B.m, ...c); }
    }
  }
  return best ? { d: best, at } : null;
}

export { tree, inBody, nearest };

// ---------- What may touch ----------
export const LIMIT = 0.025; // m: chocks, camber and cloth give this much
const SHIP = /^(deck_|frame_|pillars_|walls_|bulkheads|hull|stern|wales|quarterGalleries|ballast|hold_frame|hold_platform|hanging_magazines|waist|screen_qd|poop_rail|gallery|keel|rudder|mast_|figurehead|fig_)/;
// [one, the other, how deep (m), why]
const ALLOW = [
  [SHIP, SHIP, 9, 'timbers are jointed into each other'],
  [/./, /^ballast$/, 0.09, 'bedded in the shingle'],
  [/^(capstan|bitts|stove_flue|cables_in|tiller|ladders_|hawse_|chimney)/, SHIP, 9, 'goes through the deck or the side, or is let into it'],
  [/^(hull_scuppers|anchor_linings|boomkins|fish_davit)$/, SHIP, 0.12, 'bolted to her side'],
  [/^anchor$/, /^anchor_linings$/, 0.05, 'its bill bears on them'],
  [/^mess_\d$/, /^frame_/, 0.2, 'slung from the beam'],
  [/^hammock_battens$/, /^m_hammock/, 0.07, 'slung from it'],
  [/^messenger$/, /^pump_dale$/, 0.05, 'between its legs'],
  [/^hatch_grate/, /^ladders_/, 0.1, 'the ladder stands upon the grating'],
  [/^m_(walk|carry)/, /^frame_/, 0.045, 'he stoops under the beam'],
  [/^m_walk/, /^waist$/, 0.045, 'his sleeve against the breast rail'],
  [/^wheel/, /^wheel/, 0.05, 'its axle in the posts'],
  [/^(wheel_ropes|elm_pump)/, /^(deck_|hull|ballast$)/, 9, 'goes down through the decks'],
  [/^(wheel_ropes_lower|tiller_sweep)$/, /^(frame|deck)_middle$/, 0.2, 'bolted to the deck above'],
  [/^wheel_ropes_lower$/, /^tiller$/, 0.2, 'one rope'],
  [/^m_(walk|boy|swab)/, /^(messenger|cables_in|flemish_coil)$/, 0.12, 'steps over it'],
  [/^messenger$/, /^(capstan|cables_in)/, 0.1, 'round the capstan, and nipped to the cable'],
  [/^(skylight|poop_skylight|fife_rail|binnacle|belfry|wheel$|swivel|pin_rail|staff|stove$)/, SHIP, 0.15, 'bolted down'],
  [/^carriage_carronade$/, /^hull side$/, 0.035, 'its slide pivots on the port sill'],
  [/^davit/, SHIP, 0.2, 'its foot let into the side'],
  [/^davit$/, /^davit_shoe$/, 0.2, 'stepped in its shoe'],
  [/^gun_tools|^hat_pegs/, /^frame_/, 0.05, 'on hooks in the beam'],
  [/^(stove|chimney)$/, /^stove_flue$/, 0.2, 'one flue'],
  [/^m_/, /^(table_|chess_table|mess_|desk)/, 0.065, 'hands and arms upon it, knees under it'],
  [/^(oak_chips|sawdust|shavings|straw_litter|peelings|ash_heap|shingle|cask_wedges|rope_ends|signal_open|oakum_pile)/, /./, 0.05, 'loose stuff, lying against it'],
  [/^shingle$/, /^hold_frame/, 0.15, 'ballast against the keelson'],
  [/^(pikes_mast|crate)$/, /^(frame|hold)_/, 0.06, 'on the partners of the mast, or against a rider'],
  [/^ring_bolt$/, SHIP, 0.07, 'bolted through the timber'],
  [/^m_wounded/, /^pallet$/, 0.1, 'lies on it'], [/^m_operated/, /^surgeon_table$/, 0.08, 'lies on it'],
  [/^m_climb:/, /^(ladders_|waist)/, 0.07, 'his shin against the tread as he climbs'],
  [/^m_lanyard:m_lanyard/, /^gun_/, 0.105, 'made fast to the lock'],
  [/^m_saw:m_saw$/, /^sawhorses$/, 0.04, 'the saw in its kerf'],
  [/^m_spike:m_spike/, /^(carriage|gun)_/, 0.07, 'a lever under the carriage'],
  [/^(m_)?hammock/, /^(m_)?hammock/, 0.05, 'canvas against canvas'], [/^(m_)?hammock/, /^hammock_battens$/, 0.06, 'hitched to its cleat'],
  [/^carpet/, /^pillars_/, 0.3, 'cut round the pillar'],
  [/^(m_)?hammock/, /^mess_/, 0.06, 'canvas against the ropes of the table'],
  [/^m_marine_fire/, /^hull_trim/, 0.05, 'rests his musket on the rail'],
  [/^m_(sit|officer|scrub|swab)/, /^deck_/, 0.035, 'feet on the deck, which slopes'],
  [/^m_sit/, /^m_sit/, 0.065, 'shoulder to shoulder'],
  [/^(sail_bundle|sail_stack|sacks|kit_heap|laundry)/, /^deck_/, 0.045, 'soft, and settled on the planks'],
  [/^door_/, /^bulkheads$/, 0.035, 'hung on it'],
  [/^skylight/, /^skylight/, 9, 'its panes in their bars'],
  [/^gun_/, /^carriage_/, 0.23, 'trunnions in their carriage'],
  [/^(mess_|lantern|hammock|m_hammock|cot|wad_net|mess_net|ham_net|hams|herbs|pan_rail|ladle_rail|nippers|shirt_line|cask_tackle|m_patient)/, /^frame_/, 0.155, 'its hook or rope made fast in the beam'],
  [/^mess_/, /^deck_/, 0.03, 'its ropes made fast overhead'],
  [/^m_(sit|shave|officer|mid_sit|chess|nelson|purser)/, /^(stool|chair|armchair|windsor|chest|mess_|sail_bench|settee|locker)/, 0.09, 'sits on it'],
  [/^cot/, /^m_patient/, 0.2, 'lies in it'],
  [/^hawse_/, /^(hawse_|cables_in)/, 9, 'the cable in its hole'],
  [/^poop_lantern/, /^staff/, 9, 'the staff steps behind the lantern'],
];
export function allowed(a, b, d) { return ALLOW.find(([p, q, most]) => d <= most && ((p.test(a) && q.test(b)) || (p.test(b) && q.test(a)))); }

// ---------- A worker: tests its share of the pairs ----------
if (!isMainThread && workerData?.through) {
  const { geos, items, pairs, next, size } = workerData, trees = new Map();
  const T = (g) => { let t = trees.get(g); if (!t) trees.set(g, t = tree(geos[g].pos, geos[g].idx)); return t; };
  const men = []; // the last few men looked at
  const man = (o) => { const t = Object.assign(tree(...Object.values(posed(geos[o.g], o.bones, o.gone))), { man: true }); men.push(o); if (men.length > 48) men.shift().T = null; return t; };
  const item = (i) => { const o = items[i]; if (!o.T) { o.T = o.bones ? man(o) : T(o.g); o.inv = invert(o.m); } return o; };
  const out = [], slow = [], N = new Int32Array(next), P = new Uint32Array(pairs);
  for (;;) {
    const k = Atomics.add(N, 0, size) ; if (k * 2 >= P.length) break;
    for (let i = k; i < Math.min(k + size, P.length / 2); i++) {
      const t = performance.now(), A = item(P[i * 2]), B = item(P[i * 2 + 1]), x = depth(A, B), y = depth(B, A), w = !y || (x && x.d >= y.d) ? x : y;
      const ms = performance.now() - t; if (ms > 400) slow.push([ms, P[i * 2], P[i * 2 + 1]]);
      if (w && w.d > 0.008) out.push([P[i * 2], P[i * 2 + 1], w.d, w.at]);
    }
  }
  parentPort.postMessage([out, slow]);
}

// ---------- The page: everything aboard, as { name, geometry, matrix } in the ship's own axes ----------
const collect = ([state, seed]) => {
  const { ship, doors } = window.__victory;
  { let q = seed; ship.crew.r = () => ((q = (q * 48271) % 2147483647) / 2147483647); ship.clockSet = true; } // the same men on the same spots every time (--seed=2 for others)
  window.__victory.setHour({ night: 23, morning: 9.5, dogs: 18.5, wash: 6.5 }[state] ?? 12.25);
  ship.setPose({ day: 'anchor', night: 'anchor', morning: 'sail', dogs: 'anchor', wash: 'anchor', sea: 'sail', out: 'action', recoil: 'action' }[state], true); if (/out|recoil/.test(state)) ship.setWind(-160, 0.22, true); ship.update(12, 0.01); ship.update(12.02, 0.01); // (a calm, so that the lowest ports open too)
  { const a = { morning: 1, sea: -1, dogs: -1, recoil: 1 }[state] ?? 0; ship.helm = a; ship.steering.update(99, a); } // the helm hard over, one way and the other
  if (state === 'recoil') { for (const p of ship.guns.ports) p.recoil = 1; ship.guns.apply(1, 1, 1); }
  if (state === 'recoil' || state === 'night') for (let i = 0; i < 60; i++) doors.update(0.1, [], true);
  for (const L of [ship.interior.userData.levels, ship.stock.levels, ship.fittings.levels, window.__victory.rooms.levels]) for (const g of Object.values(L)) g.visible = true;
  for (const { mesh, tampions } of [...ship.guns.barrels, ...ship.guns.carriages]) for (const m of [mesh, tampions]) if (m) m.visible = true; // (the page puts away the guns that are not seen from where it looks, and would do so between one state and the next)
  ship.stock.setSparse(false); const crew = ship.crew; crew.eye = null; crew.render(() => true);
  ship.root.updateMatrixWorld(true);
  const inv = ship.body.matrixWorld.clone().invert(), items = [], own = {}, M = ship.body.matrixWorld.constructor, m = new M(), w = new M();
  const rig = ship.rig.group, on = (o) => { for (let p = o; p && p !== ship.body; p = p.parent) { if (p === rig || !p.visible) return false; } return true; };
  const SKINS = /^(planking|innerPlanking|bulwark|hull_ports|stern|sternInner|hull_stern\w*)$/, body = { pos: [], idx: [] }, v = new (ship.root.position.constructor)();
  ship.body.traverse((o) => {
    if (!o.isMesh || o.userData.section || !o.geometry.index || !on(o) || !o.visible) return;
    const g = o.geometry, name = o.name || g.name || '?';
    if (name === '?') return; // ropes and their blocks give way (tools/clash.mjs has those of the rig)
    w.multiplyMatrices(inv, o.matrixWorld);
    if (SKINS.test(name)) { const n = body.pos.length / 3, P = g.attributes.position; for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(w); body.pos.push(v.x, v.y, v.z); } for (const i of g.index.array) body.idx.push(n + i); return; } // together they are one closed body
    // A part of a man, or what he holds, goes by what he is doing: "m_sit_eat:w_sailor_farm".
    const who = o.userData.who, called = (i) => { const q = crew.men[who[i]], h = q.hold?.berth ? null : q.climb ? 'm_climb' : q.hold?.name ?? q.load?.name; return /^(m_|hammock)/.test(name) && name !== h ? name : `${h ?? 'm_walk'}:${name}`; };
    const known = g.name === name && !/^(planking|innerPlanking)$/.test(name); // else its triangles come with it
    const id = known ? name : `${name}#${g.id}`;
    if (!known && !own[id]) own[id] = { pos: Array.from(g.attributes.position.array.slice(0, g.attributes.position.count * 3)), idx: Array.from(g.index.array.slice(0, g.drawRange.count === Infinity ? undefined : g.drawRange.count)) };
    let level = ''; for (let p = o; p; p = p.parent) { const q = /^(?:stock|interior)-(\w+)/.exec(p.name || ''); if (q) level = q[1]; }
    const add = (mm, i = 0) => { if (Math.abs(mm.elements[0]) + Math.abs(mm.elements[1]) + Math.abs(mm.elements[2]) > 1e-4) items.push({ name: who ? called(i) : name, level: who ? crew.men[who[i]].level : level, g: id, m: Array.from(mm.elements), who: who && !/hammock|_patient|_wounded|_operated/.test(name) ? who[i] + 1 : null }); };
    if (o.isInstancedMesh) for (let i = 0; i < o.count; i++) { o.getMatrixAt(i, m); add(new M().multiplyMatrices(w, m), i); if (g.attributes.aRow) { const q = items[items.length - 1], R = o.userData.rows, row = g.attributes.aRow.array[i]; q.bones = Array.from(R.of(row)); q.gone = R.gone(row); } } else add(w.clone());
  });
  own.hullside = body; items.push({ name: 'hull side', level: '', g: 'hullside', m: Array.from(new M().elements) });
  return { items, own };
};

export async function audit({ states = ['day', 'night', 'morning', 'dogs', 'wash', 'sea', 'out', 'recoil'], only = null, seed = 1, workers = Math.min(12, Math.max(2, availableParallelism() - 8)) } = {}) {
  const began = performance.now(), { chromium } = await import('playwright-core'), { readPack } = await import('./solid.mjs'), geos = {};
  const dir = new URL('../assets/', import.meta.url);
  for (const f of readdirSync(dir)) for (const m of readPack(new URL(f, dir))) geos[m.name] = { pos: Float32Array.from(m.pos), idx: m.idx, skin: m.skin };
  const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const p = await b.newPage({ viewport: { width: 200, height: 120 } }); p.on('pageerror', (e) => console.log('pageerror:', e.message));
  await p.goto(pathToFileURL(resolve('index.html')).href + '?shot=1&ui=0&t=12&pose=anchor&quality=low'); await p.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
  const items = [], pairs = [], seen = new Set(), z0 = (v) => (Math.round(v * 1000) || 0);
  for (const state of states) {
    const r = await p.evaluate(collect, [state, seed * 7919 + state.length]), here = [];
    for (const [k, g] of Object.entries(r.own)) geos[`${k}@${state}`] = { pos: Float32Array.from(g.pos), idx: Uint32Array.from(g.idx) };
    for (const it of r.items) {
      if (!geos[it.g]) it.g = `${it.g}@${state}`;
      const G = geos[it.g]; if (!G || !G.idx.length) continue;
      if (it.bones) { const P = posed(G, it.bones, it.gone), q = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]; for (const i of P.idx) for (let k = 0; k < 3; k++) { q[k] = Math.min(q[k], P.pos[i * 3 + k]); q[k + 3] = Math.max(q[k + 3], P.pos[i * 3 + k]); } it.own = q; it.limbs = limbs(G, P, it.m); it.bones = Float32Array.from(it.bones); }
      G.box ??= (() => { const q = [Infinity, Infinity, Infinity, -Infinity, -Infinity, -Infinity]; for (const i of G.idx) for (let k = 0; k < 3; k++) { q[k] = Math.min(q[k], G.pos[i * 3 + k]); q[k + 3] = Math.max(q[k + 3], G.pos[i * 3 + k]); } return q; })();
      here.push({ ...it, state, box: boxOf(it.m, it.own ?? G.box), id: items.length + here.length, key: `${it.g.split('@')[0]}|${[12, 13, 14, 0, 1, 2, 5].map((k) => z0(it.m[k]))}${it.bones ? `|${it.gone}|${[...it.bones].map((v) => Math.round(v * 200)).join()}` : ''}` });
    }
    const s = [...here].sort((u, v) => u.box[0] - v.box[0]);
    for (let i = 0; i < s.length; i++) for (let j = i + 1; j < s.length && s[j].box[0] < s[i].box[3]; j++) {
      const u = s[i], v = s[j]; if (u.box[1] > v.box[4] || v.box[1] > u.box[4] || u.box[2] > v.box[5] || v.box[2] > u.box[5]) continue;
      if ((SHIP.test(u.name) && SHIP.test(v.name)) || (u.who && u.who === v.who) || (only && !only.test(u.name) && !only.test(v.name))) continue;
      if ((u.limbs || v.limbs) && !(u.limbs ?? [u.box]).some((p) => (v.limbs ?? [v.box]).some((q) => meets(p, q)))) continue;
      const k = u.key < v.key ? `${u.key}&${v.key}` : `${v.key}&${u.key}`; if (seen.has(k)) continue; seen.add(k); pairs.push([u.id, v.id]);
    }
    items.push(...here);
  }
  await b.close(); if (process.env.SLOW) console.log(`collected in ${((performance.now() - began) / 1000).toFixed(0)} s, ${pairs.filter((q) => q.some((i) => items[i].bones)).length} pairs with a man`);
  // Pairs shuffled in blocks, so that the slow ones are shared out.
  const share = new SharedArrayBuffer(pairs.length * 8), flat = new Uint32Array(share), next = new SharedArrayBuffer(4), step = 7919 % Math.max(1, pairs.length) || 1;
  const g = (a, c) => (c ? g(c, a % c) : a); let st = step; while (pairs.length && g(st, pairs.length) !== 1) st++;
  { const who = (q) => Math.max(...q.map((i) => (items[i].bones ? i : -1))); pairs.sort((p, q) => who(p) - who(q)); const B = 8, blocks = Math.ceil(pairs.length / B), to = []; let k = 7919 % blocks || 1; while (g(k, blocks) !== 1) k++; for (let i = 0; i < blocks; i++) to.push(...pairs.slice(((i * k) % blocks) * B, ((i * k) % blocks) * B + B)); to.forEach((q, i) => { pairs[i] = q; }); st = 1; } // (what one man meets stays together: he is bent anew for each worker)
  for (let i = 0; i < pairs.length; i++) { const q = pairs[(i * st) % pairs.length]; flat[i * 2] = q[0]; flat[i * 2 + 1] = q[1]; }
  const used = new Set(pairs.flat().map((i) => items[i].g)), G = {}; for (const k of used) { const s = (a) => { const c = new a.constructor(new SharedArrayBuffer(a.byteLength)); c.set(a); return c; }; G[k] = { pos: s(geos[k].pos), idx: s(geos[k].idx), skin: geos[k].skin && s(geos[k].skin) }; }
  const slim = items.map(({ g, m, box, bones, gone }) => ({ g, m, box, bones, gone }));
  const all = (await Promise.all(Array.from({ length: workers }, () => new Promise((ok, no) => { const w = new Worker(fileURLToPath(import.meta.url), { workerData: { through: true, geos: G, items: slim, pairs: share, next, size: 8 } }); w.on('message', ok); w.on('error', no); }))));
  const slow = all.flatMap((q) => q[1]).sort((x, y) => y[0] - x[0]); all.splice(0, Infinity, ...all.flatMap((q) => q[0]));
  if (process.env.SLOW) console.log(slow.slice(0, 25).map(([ms, a, c]) => `${ms.toFixed(0)} ms ${items[a].name} x ${items[c].name}`).join('\n'), slow.length, slow.reduce((q, y) => q + y[0], 0));
  return { hits: all.map(([a, b2, d, at]) => ({ a: items[a], b: items[b2], d, at })).sort((x, y) => y.d - x.d), pairs: pairs.length, items: items.length };
}

if (isMainThread && process.argv[1]?.endsWith('through.mjs')) {
  const arg = (n) => process.argv.find((a) => a.startsWith(`--${n}=`))?.slice(n.length + 3), t0 = Date.now();
  const r = await audit({ ...(arg('state') ? { states: arg('state').split(',') } : {}), only: arg('only') ? new RegExp(arg('only')) : null, seed: +(arg('seed') ?? 1), ...(arg('workers') ? { workers: +arg('workers') } : {}) });
  const groups = new Map(); let bad = 0;
  for (const h of r.hits) {
    if (h.d < LIMIT) continue;
    const ok = allowed(h.a.name, h.b.name, h.d); if (ok && !process.argv.includes('--all')) continue; if (!ok) bad++;
    const [u, v] = [h.a, h.b].sort((x, y) => (SHIP.test(x.name) - SHIP.test(y.name)) || (x.name < y.name ? -1 : 1)), k = `${u.name} (${u.level || '-'})  x  ${v.name}${ok ? `   [${ok[3]}]` : ''}`;
    if (!groups.has(k)) groups.set(k, []); groups.get(k).push(h);
  }
  console.log(`${r.items} things, ${r.pairs} pairs near each other, ${bad} go through each other by more than ${LIMIT * 100} cm  (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  for (const [k, l] of groups) console.log(`${(l[0].d * 100).toFixed(1).padStart(6)} cm ${String(l.length).padStart(4)}x  ${k}   at ${l.slice(0, 3).map((h) => h.at.map((q) => q.toFixed(2)).join(',')).join(' | ')} ${l[0].a.state}`);
  process.exit(bad ? 1 : 0);
}
