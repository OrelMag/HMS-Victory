// Clearing for action: the light bulkheads come down. Hands leave what they are about, unship the panels (blender/libs/structure.py),
// carry them edgeways, two men to a panel, to the nearest hatchway that will take them, and there two more lower them away on ropes.
// Doors go with their posts, and whatever hangs on a bulkhead goes with it. The furniture is not touched: it goes when all is done.
//
// Everything is laid out beforehand as a function of one clock, which runs on to clear her and back to put her to rights again, and
// may turn round at any moment. The men are of the ship's company (crew.js), and start from wherever they happen to be.
import * as THREE from 'three';
import { modelNames, model, single } from './models.js';
import { HATCHES, QD_FWD } from './config.js';
import { WalkMap } from './sailor.js';
import { Paths } from './paths.js';
import { floor } from './stage.js';
import { mats } from './materials.js';
import { Ropes } from './rigging.js';

const DECKS = ['middle', 'upper', 'qd'], LOADED = 1.8, EMPTY = 2.6; // m/s
const LIFT = 1.4, OVER = 1.2, DOWN = 1.6, GAP = 2.0; // seconds: to unship one, to swing it over the hatch, to lower it, and from one to the next
const LOW = 0.22, REACH = 0.34; // its lower edge above the deck as it is carried, and how far before or behind it a man walks
// Where they go down. lanes: on how many sides of the opening they are brought up to it.
const SINKS = [
  { deck: 'middle', hatch: 'mizzen hatch', aft: true }, { deck: 'middle', hatch: 'steerage hatch', aft: true }, { deck: 'middle', hatch: 'fore hatch' },
  { deck: 'upper', hatch: 'steerage hatch', aft: true }, { deck: 'upper', hatch: 'after hatch', aft: true }, { deck: 'upper', hatch: 'fore hatch' },
  { deck: 'qd', edge: true, aft: true, x: 0.45, lanes: 2 }, // over the edge of the quarterdeck, and down the main hatch
];
const V = (x, y, z) => new THREE.Vector3(x, y, z), UP = V(0, 1, 0), ease = (k) => k * k * (3 - 2 * k), lerp = (a, b, k) => a + (b - a) * k, clamp = (v) => Math.min(1, Math.max(0, v));

// A way over the deck, by the metre.
class Way {
  constructor(pts) { this.p = [pts[0]]; this.at = [0]; for (const q of pts.slice(1)) { const o = this.p[this.p.length - 1], d = Math.hypot(q.x - o.x, q.z - o.z); if (d < 1e-3) continue; this.p.push(q); this.at.push(this.at[this.at.length - 1] + d); } this.length = this.at[this.at.length - 1]; }
  point(s) { const { p, at } = this; if (p.length < 2 || s <= 0) return p[0]; if (s >= this.length) return p[p.length - 1]; let i = 1; while (at[i] < s) i++; const k = (s - at[i - 1]) / (at[i] - at[i - 1]); return { x: lerp(p[i - 1].x, p[i].x, k), z: lerp(p[i - 1].z, p[i].z, k) }; }
}

export class Strike {
  constructor(ship, rooms, doors) {
    Object.assign(this, { ship, rooms, doors, dir: 0, t: 0, end: 0, active: false, panels: [] });
    for (const n of modelNames()) {
      if (!n.startsWith('panel_')) continue;
      const o = model(n).meta.panel, mesh = single(n), box = model(n).geo.boundingBox, home = new THREE.Matrix4().makeRotationY(o.ry).setPosition(o.x, o.y, o.z);
      mesh.matrixAutoUpdate = false; mesh.visible = false; mesh.userData.part = 'bulkhead'; mesh.matrix.copy(home); rooms.levels[o.deck].add(mesh);
      this.panels.push({ ...o, name: n, mesh, home, back: home.clone().invert(), mid: V(0, (box.min.y + box.max.y) / 2, 0), tall: box.max.y - box.min.y, hangs: [] });
    }
    this.ropes = new Ropes(ship.body, mats().ropeLight, 40); this.ropes.mesh.userData.part = 'handRope';
    this.map = new WalkMap(); this.paths = new Paths(this.map);
  }

  // Can anybody see it done? From outside the ship she is simply cleared.
  get worth() { return !this.off && !this.ship.crew.closed && DECKS.some((d) => this.rooms.levels[d].visible); }

  // dir: 1 clear her, -1 put it all back.
  go(dir) {
    if (this.active) { if (this.plan_ && dir < 0) this.stop(); else this.dir = dir; return; }
    this.active = true; this.dir = dir; this.t = 0; this.cleared = false; this.plan_ = this.plan(); this.ship.crew.held = true; if (dir < 0) for (const w of this.rooms.walls) w.visible = false;
  }
  // At once: as she is to be.
  finish() { if (!this.active) return; if (this.dir > 0) this.cleared = true; this.stop(); }
  stop() {
    const crew = this.ship.crew; this.active = false; this.plan_ = null; crew.held = false;
    for (const p of this.panels) { p.mesh.visible = false; this.put(p, p.home); p.job = null; for (const h of p.hangs) h.mesh.frustumCulled = h.cull; p.hangs = []; }
    for (const m of this.men ?? []) { const w = m.strike; if (!w) continue; m.strike = null; m.level = w.level; m.x = w.x; m.y = w.y; m.z = w.z; m.ry = w.ry; m.hold = w.hold; m.load = w.load; m.to = null; crew.freeze(m); }
    this.men = []; this.ropes.begin(); this.ropes.end(); for (const g of this.grates ?? []) { g.mesh.position.set(0, 0, 0); g.mesh.updateMatrix(); }
    if (!this.ship.isCleared) for (const w of this.rooms.walls) w.visible = true;
  }

  update(dt) {
    if (!this.active) return;
    if (this.plan_) { // the layout takes a moment to think out: a few milliseconds a frame
      const t0 = performance.now(); let q; do q = this.plan_.next(); while (!q.done && performance.now() - t0 < 10);
      if (!q.done) return; this.plan_ = null; if (!q.value) { this.finish(); return; }
      if (this.dir < 0) this.t = this.end;
      for (const w of this.rooms.walls) w.visible = false; for (const p of this.panels) p.mesh.visible = true;
    }
    this.t = Math.min(this.end, Math.max(0, this.t + dt * this.dir)); this.show();
    if ((this.dir > 0 && this.t >= this.end) || (this.dir < 0 && this.t <= 0)) this.finish();
  }

  // ---------- The layout ----------
  *plan() {
    const { ship, map, paths } = this, crew = ship.crew, r = (() => { let q = 1805; return () => ((q = (q * 48271) % 2147483647) / 2147483647); })();
    map.build(Object.create(ship, { isCleared: { value: true } })); map.version++; yield; // the decks as they are, less the bulkheads
    // Everybody else stays where he is, and is gone round. Those who will carry: hands with nothing to stand by, the nearest first (not those in charge: company.js).
    const FREE = (m) => m.group === 'hand' && !m.boss && m.placed && !m.sick && !m.climb && !m.go && !crew.aloft.has(m) && !m.hold?.p?.aloft && !(m.task?.post && /helm|lookout|marine|haul|patient/.test(m.task.post.name));
    const shapes = Object.fromEntries(Object.keys(map.grids).map((l) => [l, []])), pool = {};
    for (const d of DECKS) pool[d] = crew.men.filter((m) => m.level === d && FREE(m));
    // What is carried is long, and cuts the corners that the men go round: where there is room it is taken well clear of things (wide).
    // The lanes beside the hatches are straight, and may be closer.
    const keepOff = (room, name) => { const o = { ...shapes }; for (const l of DECKS) o[l] = map.shapes[l].filter((q) => !q.wall).map((q) => ({ ...q, room })); paths.extra = { shapes: o, key: `strike${name}${map.version}` }; };
    keepOff(0.31, 'lanes');
    const sinks = SINKS.map((s) => { const h = s.edge ? null : HATCHES.find((q) => q.deck === s.deck && q.name === s.hatch); return { lanes: 1, ...s, x: s.x ?? h.x, w: h?.w ?? 0, jobs: [] }; });
    // Which hatch each goes to: the nearer one, but they share the work.
    for (const p of [...this.panels].sort((a, b) => a.x - b.x)) {
      const able = sinks.filter((s) => s.deck === p.deck && !!s.aft === p.x < 0), cost = (s) => Math.hypot(s.x - p.x, p.z) + s.jobs.length * 3; if (!able.length) continue;
      able.sort((a, b) => cost(a) - cost(b))[0].jobs.push({ p });
    }
    // The lanes beside each hatch: straight, fore and aft, and clear.
    for (const s of sinks) {
      s.from = s.aft ? -1 : 1; s.stop = s.edge ? QD_FWD - 1.75 : s.x; s.lane = [];
      const clear = (z) => paths.clear(s.deck, s.stop + s.from * 2.4, z, s.stop - s.from * (s.edge ? 1.3 : 1.5), z);
      for (const side of [1, -1]) for (let z = 1.55; z < 3.2 && s.lane.length < s.lanes; z += 0.1) if (clear(side * z)) { s.lane.push(side * z); break; }
      if (!s.lane.length) { s.lane.push(1.7); s.rough = true; }
    }
    keepOff(0.5, 'wide'); yield;
    for (const s of sinks) for (const j of s.jobs) {
      const { p } = j, a = p.tall / 2 + REACH, best = [];
      for (const z of s.lane) {
        const from = paths.near(s.deck, p.x, p.z, 1.6), door = { x: s.stop + s.from * 2.4, z }, way = from && paths.walk(s.deck, from, paths.free(s.deck, door.x, z) ? door : paths.near(s.deck, door.x, z, 1) ?? door);
        yield; if (!way) continue;
        // (the way begins far enough back for both men to be on it)
        const end = { x: s.stop - s.from * a, z }; let pts = [from, ...way, end], w = new Way(pts);
        if (w.length < 2 * a + 0.2) { pts = [{ x: s.stop + s.from * (a + 0.4), z }, end]; w = new Way(pts); }
        best.push({ w, z });
      }
      const busy = (z) => s.jobs.filter((q) => q.z === z).length; best.sort((u, v) => u.w.length + busy(u.z) * 2.5 - v.w.length - busy(v.z) * 2.5); j.a = a; const lane = best[0]; if (!lane) { const pts = [{ x: s.stop + s.from * (a + 0.4), z: s.lane[0] }, { x: s.stop - s.from * a, z: s.lane[0] }]; j.way = new Way(pts); j.z = s.lane[0]; } else { j.way = lane.w; j.z = lane.z; }
      j.s = s; j.run = j.way.length - 2 * a;
    }
    const roads = {}; for (const s of sinks) for (const j of s.jobs) for (let d = 0; d < j.way.length; d += 0.4) (roads[s.deck] ??= []).push(j.way.point(d));
    // Whoever has his hands empty goes round where things are carried, if he can.
    paths.extra = { key: `roads${map.version}`, shapes: Object.fromEntries(Object.keys(shapes).map((l) => [l, (roads[l] ?? []).map((q) => ({ cx: q.x, cz: q.z, hx: 0.2, hz: 0.2, c: 1, s: 0, room: 0.25 }))])) };
    const near = (l, q) => paths.near(l, q.x, q.z, 2.6) ?? q, walk = (l, a, b) => { const u = near(l, a), v = near(l, b); return new Way([a, u, ...(paths.walk(l, u, v) ?? [v]), b]); };
    const ends = (j) => j.way.point(j.way.length), starts = (j) => j.way.point(2 * j.a); // of the man in front
    // Each lane in turn, the nearest panel first, so that the way is open for the next.
    const teams = [], spots = {}; let first = 0;
    for (const s of sinks) {
      s.jobs.sort((u, v) => u.run - v.run); const last = {}; let at = -9;
      for (const j of s.jobs) { at = Math.max(at + GAP / s.lane.length, (last[j.z] ?? -9) + GAP, j.run / LOADED + LIFT); last[j.z] = at; j.t2 = at; j.t1 = at - j.run / LOADED; j.t0 = j.t1 - LIFT; }
      // Whoever is back in time takes the next; otherwise two more men are called.
      const mine = [];
      for (const j of [...s.jobs].sort((u, v) => u.t0 - v.t0)) {
        let team = null;
        // (measured along the way he will really go)
        for (const q of mine) { const l = q.jobs[q.jobs.length - 1], a = ends(l), b = starts(j), slack = (j.t0 - l.t2 - 0.7) * EMPTY; if (slack > Math.hypot(a.x - b.x, a.z - b.z) && slack > walk(s.deck, a, b).length + 1) { team = q; break; } }
        if (!team) { const reach = (j.t0 + 5) * EMPTY * 0.75, men = [this.call(pool, s.deck, j.p, reach), this.call(pool, s.deck, j.p, reach)]; if (!men[0] || !men[1]) { team = mine.sort((u, v) => u.jobs.at(-1).t2 - v.jobs.at(-1).t2)[0]; if (!team) return false; const l = team.jobs.at(-1), late = l.t2 + 0.7 + (l.run * 1.4 + 8) / EMPTY - j.t0; if (late > 0) for (const q of s.jobs) if (q.t0 >= j.t0) { q.t0 += late; q.t1 += late; q.t2 += late; } } else { team = { men, jobs: [] }; mine.push(team); teams.push(team); } }
        team.jobs.push(j); j.team = team;
      }
      s.hands = [0, 1].map(() => this.call(pool, s.deck, { x: s.x, z: 0 })).filter(Boolean);
      yield;
    }
    // The ways of the men with empty hands: to their first panel, from a hatch to the next one, and out of the way when all is done.
    // A place to stand when he is done: his own, and out of the way of all that is carried on that deck.
    // The hands at a hatch stand across it from the lane, or at the edge of the deck, and look at the opening.
    for (const s of sinks) s.posts = [0, 1].map((i) => { const z = s.edge ? (i ? -0.62 : 0.62) : -Math.sign(s.lane[0]) * 1.62, x = s.edge ? QD_FWD - 0.55 : s.x + (i ? 0.75 : -0.75), to = paths.near(s.deck, x, z, 1.6) ?? { x, z }; (spots[s.deck] ??= []).push(to); return to; });
    const beside = (s) => {
      const mine = (spots[s.deck] ??= []); let best = null, room = -1;
      for (let k = 0; k < 500; k++) { const far = 1 + k / 45, x = s.stop + (r() - 0.35) * 2 * s.from * far, z = (r() < 0.5 ? -1 : 1) * (1.4 + r() * 4.2); if (!paths.free(s.deck, x, z)) continue; const gap = (l) => l.reduce((d, o) => Math.min(d, Math.hypot(o.x - x, o.z - z)), 9), d = Math.min(gap(mine), gap(roads[s.deck]) * 1.2); if (d > room) { room = d; best = { x, z }; if (d > 0.75) break; } }
      best ??= near(s.deck, { x: s.stop + s.from * 4, z: 2.5 }); mine.push(best); return best;
    };
    for (const { men, jobs } of teams) for (const [i, m] of men.entries()) {
      const legs = []; let at = { x: m.start.x, z: m.start.z }, busy = null;
      for (const j of jobs) { const to = j.way.point(i ? 0 : 2 * j.a), w = walk(j.s.deck, at, to); const due = j.t0 + LIFT * 0.5 - (i ? 0 : 0.5); legs.push(busy === null ? { t0: due - w.length / EMPTY, t1: due, w } : { t0: busy, t1: Math.min(due, busy + w.length / EMPTY), w }); /* (the first time he comes when he is wanted; later he goes there straight away, and waits by the next) */ legs.push({ job: j, i }); busy = j.t2 + (i ? 0.25 : 0.45); m.side = i ? -0.24 : 0.24; at = j.way.point(j.way.length - (i ? 2 * j.a : 0)); first = Math.min(first, legs[legs.length - 2].t0); yield; }
      const w = walk(jobs.at(-1).s.deck, at, beside(jobs.at(-1).s)); legs.push({ t0: busy, t1: busy + w.length / EMPTY, w }); m.legs = legs;
    }
    for (const s of sinks) for (const [i, m] of s.hands.entries()) {
      const to = s.posts[i], w = walk(s.deck, m.start, to);
      m.legs = [{ t0: -w.length / EMPTY - 1, t1: -1, w }, { sink: s, i, at: to }]; first = Math.min(first, m.legs[0].t0); yield;
    }
    // The clock starts with the first man to move.
    const last = Math.max(...sinks.flatMap((s) => s.jobs.map((j) => j.t2 + OVER + DOWN)));
    for (const s of sinks) for (const j of s.jobs) { j.t0 -= first; j.t1 -= first; j.t2 -= first; j.p.job = j; }
    this.men = [...teams.flatMap((q) => q.men), ...sinks.flatMap((s) => s.hands)];
    for (const m of this.men) { for (const l of m.legs) if (l.w) { l.t0 -= first; l.t1 -= first; } crew.freeze(m); m.strike = { x: m.x, y: m.y, z: m.z, ry: m.ry, hold: m.hold, load: m.load, legs: m.legs, level: m.level, far: m.start.far, start: m.start, side: m.side ?? 0 }; delete m.side; delete m.legs; delete m.start; m.hold = m.load = m.to = null; }
    this.sinks = sinks; this.end = last - first + 0.3;
    this.grates = []; for (const s of sinks) { const n = s.edge ? 'hatch_grate_upper_main_hatch' : `hatch_grate_${s.deck}_${s.hatch.replace(' ', '_')}`; for (const mesh of ship.stock.levels[s.edge ? 'upper' : s.deck].children) if (mesh.name === n) { const e = new THREE.Matrix4(); mesh.getMatrixAt(0, e); mesh.frustumCulled = false; this.grates.push({ mesh, s, x: e.elements[12], by: 3.0 }); } }
    // What hangs on each: pictures, pegs with coats, and the door.
    for (const p of this.panels) {
      if (!p.job) continue; const q = V(), M = new THREE.Matrix4();
      for (const mesh of ship.stock.levels[p.deck].children) { if (!mesh.isInstancedMesh || !mesh.visible || mesh.userData.section || /^(lantern|mess|ham|hatch|carpet|floorcloth|pin|hang_coil)/.test(mesh.name)) continue; for (let i = 0; i < mesh.count; i++) { mesh.getMatrixAt(i, M); q.setFromMatrixPosition(M).applyMatrix4(p.back); if (Math.abs(q.z) < 0.16 && Math.abs(q.x) < p.w / 2 && q.y > 0.4 && q.y < 2.2) { p.hangs.push({ mesh, i, own: p.back.clone().multiply(M), cull: mesh.frustumCulled }); mesh.frustumCulled = false; } } }
      if (p.door) for (const d of this.doors.list) if (d.level === p.deck && !d.stays && Math.hypot(d.mid.x - p.x, d.mid.z - p.z) < 0.3) { d.turn = d.to = 0; this.doors.hang(d); d.mesh.getMatrixAt(d.i, M); p.hangs.push({ mesh: d.mesh, i: d.i, own: p.back.clone().multiply(M), cull: d.mesh.frustumCulled }); }
    }
    return true;
  }
  // The nearest man who is free, on this deck; or else one from another, who comes up or down by the nearest ladder.
  // reach: as far as he can come in time.
  call(pool, deck, q, reach = 9) {
    const l = pool[deck], off = (a) => Math.hypot(a.x - q.x, a.z - q.z); let m = null;
    l.sort((a, b) => off(b) - off(a)); if (l.length && off(l[l.length - 1]) < reach) { m = l.pop(); m.start = { x: m.x, z: m.z }; return m; }
    const crew = this.ship.crew, taken = new Set(Object.values(pool).flat()); m = crew.men.find((k) => k.group === 'hand' && !k.boss && k.placed && !k.sick && !k.climb && !k.go && !k.start && !taken.has(k) && !DECKS.includes(k.level) && !crew.aloft.has(k) && !k.task?.post); if (!m) { m = l.pop(); if (m) m.start = { x: m.x, z: m.z }; return m ?? null; }
    const ends = this.map.portals.flatMap((p) => [[p.lo, p.foot], [p.hi, p.top]]).filter(([v]) => v === deck).map(([, e]) => e).sort((a, b) => Math.hypot(a.x - q.x, a.z - q.z) - Math.hypot(b.x - q.x, b.z - q.z)); if (!ends[0]) return null;
    m.start = { x: ends[0].x, z: ends[0].z, far: deck }; return m;
  }

  // ---------- As it is at this moment ----------
  put(p, m) { p.mesh.matrix.copy(m); p.mesh.matrixWorldNeedsUpdate = true; const M = new THREE.Matrix4(); for (const h of p.hangs) { h.mesh.setMatrixAt(h.i, M.multiplyMatrices(m, h.own)); h.mesh.instanceMatrix.needsUpdate = true; } }
  // On its edge: its height along `along`, its lower edge at y, its middle over (x, z).
  edge(p, x, y, z, ax, az, out) { const a = V(ax, 0, az).normalize(), n = V(0, 0, 0).crossVectors(UP, a); return out.makeBasis(UP, a, n).multiply(new THREE.Matrix4().makeTranslation(0, -p.mid.y, 0)).setPosition(x - a.x * p.mid.y, y + p.w / 2, z - a.z * p.mid.y); }
  mix(a, b, k, out) { const p = V(), q = V(), r = new THREE.Quaternion(), s = new THREE.Quaternion(), o = V(); a.m.decompose(p, r, o); b.m.decompose(q, s, o); r.slerp(s, k); const c = a.c.clone().lerp(b.c, k); return out.makeRotationFromQuaternion(r).setPosition(c.sub(a.mid.clone().applyQuaternion(r))); }

  carried(j, t) { // its matrix, while two men have it
    const s = Math.min(j.run, Math.max(0, (t - j.t1) * LOADED)), A = j.way.point(s), B = j.way.point(s + 2 * j.a), x = (A.x + B.x) / 2, z = (A.z + B.z) / 2; return { m: this.edge(j.p, x, floor(j.s.deck, x, z) + LOW, z, B.x - A.x, B.z - A.z, new THREE.Matrix4()), c: V(x, floor(j.s.deck, x, z) + LOW + j.p.w / 2, z) };
  }
  over(j) { // hanging over the hatch, slantwise if it is a narrow one
    const s = j.s, long = s.edge || s.w > 2.3, a = long ? Math.PI / 2 : Math.PI / 2 - 0.3, y = floor(s.deck, s.edge ? QD_FWD : s.x, 0) + (s.edge ? 1.15 : 0.42), side = -s.from; return { m: this.edge(j.p, s.x, y, 0, Math.cos(a) * side, Math.sin(a) * -Math.sign(j.z), new THREE.Matrix4()), c: V(s.x, y + j.p.w / 2, 0) };
  }
  at(j, t, out) {
    const p = j.p, mid = p.mid; if (t <= j.t0) return out.copy(p.home);
    if (t < j.t1) { const k = ease((t - j.t0) / LIFT); return this.mix({ m: p.home, c: mid.clone().applyMatrix4(p.home), mid }, this.carried(j, j.t1), k, out); }
    if (t <= j.t2) return out.copy(this.carried(j, t).m);
    const o = this.over(j), c = this.carried(j, j.t2);
    if (t < j.t2 + OVER) { const k = (t - j.t2) / OVER, up = { m: o.m, c: o.c }; this.mix({ m: c.m, c: c.c, mid }, up, ease(k), out); out.elements[13] += (j.s.edge ? 0.35 : 0.25) * Math.sin(Math.PI * k); return out; }
    const k = clamp((t - j.t2 - OVER) / DOWN); out.copy(o.m); out.elements[13] -= (p.w + 0.75 + (j.s.edge ? 3.4 : 0)) * k * (0.35 + 0.65 * k); return out;
  }

  show() {
    const t = this.t, M = new THREE.Matrix4(), crew = this.ship.crew, R = this.ropes; R.begin();
    for (const p of this.panels) { const j = p.job; if (!j) continue; const gone = t >= j.t2 + OVER + DOWN; p.mesh.visible = !gone; if (gone) { M.makeScale(0, 0, 0); for (const h of p.hangs) { h.mesh.setMatrixAt(h.i, M); h.mesh.instanceMatrix.needsUpdate = true; } } else if (t >= j.t0 - 0.2 || !p.still) this.put(p, this.at(j, t, M)); }
    // The grating is slid off its hatch before the first of them, and on again after.
    for (const g of this.grates) { const j = g.s.jobs[0], k = j ? ease(clamp((t - j.t2 + 3) / 1.6)) : 0; const z = -Math.sign(g.s.lane[0]) * g.by * k, d = g.s.edge ? 'upper' : g.s.deck; g.mesh.position.set(0, k ? Math.max(0.12 * Math.sin(Math.PI * k), 0) + (floor(d, g.x, z) - floor(d, g.x, 0) - 0.1) * ease(clamp(k * 2 - 1)) : 0, z); g.mesh.updateMatrix(); }
    for (const m of this.men) this.pose(m, t);
    // Two ropes to whatever hangs in each hatch.
    for (const s of this.sinks) {
      const j = s.jobs.find((q) => t > q.t2 + 0.25 && t < q.t2 + OVER + DOWN); if (!j) continue; this.at(j, t, M);
      s.hands.forEach((m, i) => { const w = m.strike, f = w.fists; if (!f || !this.rooms.levels[s.deck].visible) return; const y = [0.25, 0.75][i] * j.p.tall + j.p.mid.y - j.p.tall / 2, a = V(j.p.w / 2, y, 0).applyMatrix4(M), b = V(-j.p.w / 2, y, 0).applyMatrix4(M), top = a.y > b.y ? a : b; R.add(top, f[0], 0.013); R.add(f[0], f[1], 0.013); });
    }
    R.end(); crew.dtSeen = 0;
  }

  // Where a man is, which way he faces, and what his hands do: read by crew.js (posed).
  pose(m, t) {
    const w = m.strike, idle = t < w.legs[0].t0;
    if (idle !== w.idle) { w.idle = idle; if (!w.far) this.ship.crew.freeze(m); m.hold = idle && !w.far ? w.hold : null; m.load = idle && !w.far ? w.load : null; }
    if (idle && !w.far) { m.x = w.x; m.y = w.y; m.z = w.z; m.ry = w.ry; m.level = w.level; w.shown = true; m.k = Math.min(1, m.k + 0.06); return; } // (he has not been called yet)
    let leg = w.legs[0], x, z, fx = 0, fz = 0, grip = 0, went = 0, walks = false;
    for (const l of w.legs) { const from = l.w ? l.t0 : l.job ? l.job.t0 + LIFT * 0.5 : w.legs[0].t1; if (t >= from || l === w.legs[0]) leg = l; }
    const deck = w.far ?? w.level; w.shown = !idle;
    if (leg.w) {
      const L = leg.w.length, s = clamp((t - leg.t0) / Math.max(0.01, leg.t1 - leg.t0)) * L, a = leg.w.point(s), b = leg.w.point(s + 0.25), c = leg.w.point(s - 0.25); x = a.x; z = a.z; fx = b.x - c.x; fz = b.z - c.z; went = s; walks = s > 0 && s < L;
      { const d = Math.hypot(fx, fz) || 1, off = w.side * Math.min(1, s / 1.2, (L - s) / 1.2), px = x - fz / d * off, pz = z + fx / d * off; if (off && this.map.free(deck, px, pz)) { x = px; z = pz; } } // (two abreast, where there is room)
      const next = w.legs[w.legs.indexOf(leg) + 1]?.job; if (next && s >= L) { const p = next.way.point(next.a); fx = p.x - x; fz = p.z - z; }
    } else if (leg.job) {
      const j = leg.job, s = Math.min(j.run, Math.max(0, (t - j.t1) * LOADED)), A = j.way.point(s), B = j.way.point(s + 2 * j.a), me = leg.i ? A : B; x = me.x; z = me.z; fx = B.x - A.x; fz = B.z - A.z; went = s; walks = s > 0 && s < j.run;
      grip = (leg.i ? 1 : -1) * Math.min(clamp((t - j.t1 + 0.45) / 0.45), clamp(1 - (t - j.t2 + 0.05) / 0.3));
      if (!leg.i && t < j.t1 - 0.4) { fx = A.x - B.x; fz = A.z - B.z; } // (the one who goes first turns his back to it when it is up)
    } else { x = leg.at.x; z = leg.at.z; fx = leg.sink.x - x; fz = -z; grip = 2; }
    w.at = { x, z }; const back = this.dir < 0 && leg.w && walks ? -1 : 1; // (empty-handed they do not go backwards)
    if (Math.hypot(fx, fz) > 1e-4) { const to = Math.atan2(-fz * back, fx * back), d = Math.atan2(Math.sin(to - m.ry), Math.cos(to - m.ry)); m.ry += w.shownBefore ? d * 0.25 : d; } w.shownBefore = true;
    if (t <= 0 || (leg === w.legs[0] && t <= leg.t0)) { m.x = w.far ? x : w.x; m.z = w.far ? z : w.z; } else { m.x = x; m.z = z; }
    m.level = deck; m.y = floor(deck, m.x, m.z); w.grip = grip; w.went = went * back; w.walks = walks; m.k = Math.min(1, m.k + 0.06);
  }
}
