// Finding the way about the ship: over the walk map of each deck (sailor.js), and by the ladders from deck to deck.
const X0 = -31, Z0 = -8.6, C = 0.1, NX = 620, NZ = 172, SIZE = NX * NZ;
const at = (c) => ({ x: X0 + (c % NX + 0.5) * C, z: Z0 + (Math.floor(c / NX) + 0.5) * C });

export class Paths {
  constructor(map) { this.map = map; this.g = new Float32Array(SIZE); this.from = new Int32Array(SIZE); this.seen = new Uint32Array(SIZE); this.shut = new Uint32Array(SIZE); this.run = 0; this.heap = []; }

  // Where the crew walk: the walk map, less what hangs at the height of a man's head, whoever stands at his post, and in
  // action the room every gun needs to recoil: there one can squeeze by (2), but would rather not (extra: those shapes, deck by deck, and a key that changes with them).
  grid(level) {
    const key = `${this.map.version}|${this.extra?.key}`; if (this.key !== key) { this.key = key; this.grids = {}; this.label = {}; this.main = null; }
    if (this.grids[level]) return this.grids[level];
    const G = this.grids[level] = this.map.grids[level].slice(); if (this.extra) { const N = new Uint8Array(SIZE).fill(1); for (const b of this.extra.shapes[level]) if (!b.soft) this.map.stamp(N, b, b.room ?? 0.2); for (let c = 0; c < SIZE; c++) if (G[c] && !N[c]) G[c] = 2; }
    for (const p of this.map.portals) for (const [l, e] of [[p.lo, p.foot], [p.hi, p.top]]) if (l === level) { const c = this.map.cell(e.x, e.z); if (this.map.grids[level][c]) G[c] = 1; }
    return G;
  }
  free(level, x, z) { const c = this.map.cell(x, z); return c >= 0 && this.grid(level)[c] === 1; }

  clear(level, x0, z0, x1, z1) {
    const n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.06) || 1, G = this.grid(level);
    for (let i = 0; i <= n; i++) { const c = this.map.cell(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n); if (c < 0 || G[c] !== 1) return false; }
    return true;
  }

  // Which cells hang together, deck by deck, once for each state of the map.
  parts(level) {
    this.grid(level); if (this.label[level]) return this.label[level];
    const G = this.grids[level], L = this.label[level] = new Uint16Array(SIZE), q = new Int32Array(SIZE); let n = 0;
    for (let s = 0; s < SIZE; s++) {
      if (!G[s] || L[s]) continue; let a = 0, b = 0; q[b++] = s; L[s] = ++n;
      while (a < b) { const c = q[a++], i = c % NX; for (const d of [i ? c - 1 : -1, i < NX - 1 ? c + 1 : -1, c - NX, c + NX]) if (d >= 0 && d < SIZE && G[d] && !L[d]) { L[d] = n; q[b++] = d; } }
    }
    return L;
  }
  // The nearest spot to a place, within R, from which one can get to the rest of the ship.
  near(level, x, z, R) {
    this.parts(level); const main = this.main ??= this.whole(), L = this.parts(level), ok = (px, pz) => { const c = this.map.cell(px, pz); return c >= 0 && L[c] > 0 && main.has(`${level}${L[c]}`); };
    if (ok(x, z)) return { x, z };
    for (let r = C; r <= R; r += C) for (let a = 0, n = Math.max(8, Math.ceil(r * 40)); a < n; a++) { const px = x + Math.cos(a / n * Math.PI * 2) * r, pz = z + Math.sin(a / n * Math.PI * 2) * r; if (ok(px, pz)) return { x: px, z: pz }; }
    return null;
  }
  // Every part that hangs together with the quarterdeck by way of the ladders.
  whole() {
    const P = this.map.portals, out = new Set(); let best = 0; const L = this.parts('qd'), size = []; for (const v of L) if (v) size[v] = (size[v] ?? 0) + 1; size.forEach((n, i) => { if (n > (size[best] ?? 0)) best = i; }); out.add(`qd${best}`);
    for (let grew = true; grew;) { grew = false; for (const p of P) { const a = `${p.lo}${this.part(p.lo, p.foot.x, p.foot.z)}`, b = `${p.hi}${this.part(p.hi, p.top.x, p.top.z)}`; if (out.has(a) !== out.has(b)) { out.add(a); out.add(b); grew = true; } } }
    return out;
  }
  part(level, x, z) { const c = this.map.cell(x, z); return c < 0 ? 0 : this.parts(level)[c]; }

  // [{ level, pts }, { portal, up }, { level, pts } ...] from a on one deck to b on another (or the same), or null.
  // crowd(i): what it costs, in metres, to wait one's turn at ladder i.
  route(la, a, lb, b, crowd = () => 0) {
    this.grid(la); const pa = this.part(la, a.x, a.z), pb = this.part(lb, b.x, b.z); if (!pa || !pb) return null;
    let hops = [];
    if (la !== lb || pa !== pb) {
      const wait = this.map.portals.map((_, i) => crowd(i));
      // By which ladders: the shortest way as the crow flies between their ends.
      const P = this.map.portals, ends = P.flatMap((p, i) => [{ i, up: true, l: p.lo, e: p.foot, L: p.hi, E: p.top }, { i, up: false, l: p.hi, e: p.top, L: p.lo, E: p.foot }]), best = new Map(), open = [{ l: la, q: pa, x: a.x, z: a.z, d: 0, by: null }]; let end = null;
      while (open.length) {
        open.sort((u, v) => v.d - u.d); const u = open.pop();
        if (u.l === lb && u.q === pb) { const d = u.d + Math.hypot(b.x - u.x, b.z - u.z); if (!end || d < end.d) end = { d, u }; }
        if (end && u.d > end.d) break;
        for (const s of ends) {
          if (s.l !== u.l || this.part(s.l, s.e.x, s.e.z) !== u.q) continue;
          const d = u.d + Math.hypot(s.e.x - u.x, s.e.z - u.z) + 5 + wait[s.i], key = s.i * 2 + (s.up ? 1 : 0); if ((best.get(key) ?? Infinity) <= d) continue;
          const q = this.part(s.L, s.E.x, s.E.z); if (!q) continue; best.set(key, d); open.push({ l: s.L, q, x: s.E.x, z: s.E.z, d, by: { s, u } });
        }
      }
      if (!end) return null; for (let u = end.u; u.by; u = u.by.u) hops.unshift(u.by.s);
    }
    const legs = []; let l = la, p = a;
    for (const s of hops) { const pts = this.walk(l, p, s.e); if (!pts) return null; legs.push({ level: l, pts }, { portal: s.i, up: s.up }); l = s.L; p = s.E; }
    const pts = this.walk(l, p, b); if (!pts) return null; legs.push({ level: l, pts }); return legs;
  }

  // Corner by corner over one deck.
  walk(level, a, b) {
    if (this.clear(level, a.x, a.z, b.x, b.z)) return [b];
    const G = this.grid(level), s = this.map.cell(a.x, a.z), t = this.map.cell(b.x, b.z), run = ++this.run, { g, from, seen, shut } = this, H = []; if (s < 0 || t < 0 || !G[s] || !G[t]) return null;
    const tx = t % NX, tz = Math.floor(t / NX), h = (c) => { const x = Math.abs(c % NX - tx), z = Math.abs(Math.floor(c / NX) - tz); return Math.max(x, z) + 0.414 * Math.min(x, z); };
    const push = (f, c) => { let i = H.length; H.push([f, c]); while (i) { const p = (i - 1) >> 1; if (H[p][0] <= f) break; H[i] = H[p]; i = p; } H[i] = [f, c]; };
    const pop = () => { const top = H[0], e = H.pop(); if (H.length) { let i = 0; for (;;) { let k = 2 * i + 1; if (k >= H.length) break; if (k + 1 < H.length && H[k + 1][0] < H[k][0]) k++; if (H[k][0] >= e[0]) break; H[i] = H[k]; i = k; } H[i] = e; } return top[1]; };
    g[s] = 0; seen[s] = run; from[s] = -1; push(h(s), s);
    while (H.length) {
      const c = pop(); if (shut[c] === run) continue; shut[c] = run; if (c === t) break;
      const i = c % NX; for (const [di, dj, w] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [1, -1, 1.414], [-1, 1, 1.414], [-1, -1, 1.414]]) {
        const d = c + di + dj * NX; if (i + di < 0 || i + di >= NX || d < 0 || d >= SIZE || !G[d] || shut[d] === run || (di && dj && (!G[c + di] || !G[c + dj * NX]))) continue;
        const v = g[c] + w * (G[d] === 2 ? 5 : 1); if (seen[d] === run && g[d] <= v) continue; g[d] = v; seen[d] = run; from[d] = c; push(v + h(d) * 1.001, d);
      }
    }
    if (shut[t] !== run) return null;
    const cells = []; for (let c = t; c >= 0; c = from[c]) cells.unshift(at(c)); cells[0] = a; cells[cells.length - 1] = b;
    // Pulled straight where nothing is in the way.
    const out = []; let i = 0; while (i < cells.length - 1) { let k = this.free(level, cells[i].x, cells[i].z) ? Math.min(cells.length - 1, i + 160) : i + 1; while (k > i + 1 && !this.clear(level, cells[i].x, cells[i].z, cells[k].x, cells[k].z)) k -= k - i > 12 ? 4 : 1; k = Math.max(k, i + 1); out.push(cells[k]); i = k; } return out;
  }
}
