// Which models are sheets rather than solids: welds each model's corners and looks for edges with a face on one
// side only. usage: node tools/solid.mjs [name pattern]   (the hull's skins are welded together as one body)
import { readFileSync, readdirSync } from 'node:fs';

export function readPack(url) {
  const buf = readFileSync(url), dv = new DataView(buf.buffer, buf.byteOffset, buf.length), jl = dv.getUint32(4, true);
  const heads = JSON.parse(buf.subarray(8, 8 + jl).toString());
  return heads.map((h) => {
    const n = h.v, src = buf.subarray(8 + jl + h.o), pos = new Float64Array(n * 3), idx = new Uint32Array(h.i);
    for (let k = 0; k < 3; k++) for (let i = 0, v = 0, a = 2 * k * n; i < n; i++) { v = (v + (src[a + i] | (src[a + n + i] << 8))) & 65535; pos[i * 3 + k] = h.lo[k] + v / 65535 * h.sc[k]; }
    for (let i = 0, next = 0, a = n * 20; i < h.i; i++) { const v = next - (src[a + i] | (src[a + h.i + i] << 8) | (h.b ? src[a + 2 * h.i + i] << 16 : 0)); idx[i] = v; if (v === next) next++; }
    return { name: h.n, pos, idx, size: Math.max(...h.sc) };
  });
}

// Area of the pieces that have an open edge, that edge's length, and the area of everything.
export function openness(models, tol = Math.max(2e-4, models[0].size / 65535 * 2.5)) {
  const cells = new Map(), P = [], tris = [];
  const weld = (x, y, z) => {
    const c = [x, y, z].map((v) => Math.floor(v / tol));
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) for (let d = -1; d < 2; d++) for (const q of cells.get(`${c[0] + a},${c[1] + b},${c[2] + d}`) || []) if (Math.hypot(P[q][0] - x, P[q][1] - y, P[q][2] - z) < tol) return q;
    const k = c.join(); if (!cells.has(k)) cells.set(k, []); cells.get(k).push(P.length); P.push([x, y, z]); return P.length - 1;
  };
  for (const m of models) {
    const map = new Uint32Array(m.pos.length / 3); for (let i = 0; i < map.length; i++) map[i] = weld(m.pos[i * 3], m.pos[i * 3 + 1], m.pos[i * 3 + 2]);
    for (let i = 0; i < m.idx.length; i += 3) { const t = [map[m.idx[i]], map[m.idx[i + 1]], map[m.idx[i + 2]]]; if (t[0] !== t[1] && t[1] !== t[2] && t[0] !== t[2]) tris.push(t); }
  }
  const up = P.map((_, i) => i), root = (i) => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  const E = new Map(), area = new Map(); let total = 0;
  for (const t of tris) { up[root(t[0])] = root(t[1]); up[root(t[1])] = root(t[2]); for (let k = 0; k < 3; k++) { const a = t[k], b = t[(k + 1) % 3], key = a < b ? a * 1e7 + b : b * 1e7 + a; E.set(key, (E.get(key) || 0) + (a < b ? 1 : -1)); } }
  for (const [a, b, c] of tris) { const [p, q, r] = [P[a], P[b], P[c]], u = q.map((v, i) => v - p[i]), w = r.map((v, i) => v - p[i]), s = Math.hypot(u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]) / 2; total += s; area.set(root(a), (area.get(root(a)) || 0) + s); }
  const open = new Set(), edges = []; let length = 0;
  for (const [key, n] of E) if (n) { const a = Math.floor(key / 1e7), b = key % 1e7; open.add(root(a)); length += Math.hypot(...P[a].map((v, i) => v - P[b][i])); edges.push([P[a], P[b]]); }
  let sheet = 0; for (const r of open) sheet += area.get(r);
  return { sheet, length, total, edges };
}

const BODY = /^hull_(outer_tex|inner_tex|bulwark|ports|stern_tex|stern_in_tex)$/;
if (process.argv[1]?.endsWith('solid.mjs')) {
  const re = new RegExp(process.argv[2] || '.'), dir = new URL('../assets/', import.meta.url), rows = [];
  for (const f of readdirSync(dir)) {
    const all = readPack(new URL(f, dir)).filter((m) => re.test(m.name)), body = all.filter((m) => BODY.test(m.name));
    if (body.length) rows.push({ name: `hull body (${body.length} skins)`, lib: f, ...openness(body, 0.004) });
    for (const m of all) if (!BODY.test(m.name)) rows.push({ name: m.name, lib: f, ...openness([m]) });
  }
  const bad = rows.filter((r) => r.length > 0.02).sort((a, b) => b.sheet - a.sheet);
  console.log(`${rows.length} models, ${bad.length} with open edges\nsheet m2   of m2   edge m  model`);
  const must = bad.filter((r) => r.sheet > 0.03 * r.total && /^(hull body|hull_wales|gallery_tex|ballast$|deck_(orlop|lower|middle|upper|qd|poop)$|boat_|mast_|yard_|gun_)/.test(r.name));
  console.log(must.length ? `NOT SOLID: ${must.map((r) => r.name).join(', ')}` : 'the ship herself is solid throughout');
  if (must.length) process.exitCode = 1;
  for (const r of bad.slice(0, 40)) console.log(r.sheet.toFixed(2).padStart(8), r.total.toFixed(1).padStart(7), r.length.toFixed(1).padStart(8), ' ', r.name, `(${r.lib.replace('.vmesh', '')})`);
}
