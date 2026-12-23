// The sailor you steer in the isometric view: figure, walkability map of every deck, ladders.
import {
  DECK, HATCHES, COMPANIONS, GANGWAY, QD_FWD, FC_AFT, POOP_FWD, ladderwayLadder, holdLadder, HOLD_FLOOR,
  deckY, halfBreadth, xStern, xBow,
} from './config.js';
import { floor, present } from './stage.js';
import { obstacles, gunBox, LEVEL_ORDER } from './obstacles.js';
import { buildFigure, stride } from './figures.js';
import { SKIN } from './walls.js';

const RADIUS = 0.24;            // the sailor's body
const X0 = -31, Z0 = -8.6, CELL = 0.1, NX = 620, NZ = 172;

// ---------- Walkability map ----------
function deckRange(level) {
  switch (level) {
    case 'hold': return [-20.6, 19.6];
    case 'orlop': return [xStern(DECK.orlop) + 0.5, xBow(DECK.orlop) - 0.7];
    case 'lower': case 'middle': return [xStern(DECK[level]) + 0.45, xBow(DECK[level]) - 0.6];
    case 'upper': return [xStern(DECK.upper) + 0.8, xBow(DECK.upper) - 0.8];
    case 'qd': return [xStern(DECK.qd) + 0.6, xBow(DECK.qd) - 0.6];
    default: return [xStern(DECK.poop) + 0.6, POOP_FWD - 0.15];
  }
}
const weather = (level) => level === 'qd' || level === 'poop';

export class WalkMap {
  constructor() {
    this.grids = Object.fromEntries(LEVEL_ORDER.map((l) => [l, new Uint8Array(NX * NZ)]));
    this.portals = [];
    this.version = -1;
  }

  cell(x, z) {
    const i = Math.floor((x - X0) / CELL), j = Math.floor((z - Z0) / CELL);
    return i < 0 || j < 0 || i >= NX || j >= NZ ? -1 : j * NX + i;
  }
  free(level, x, z) {
    const c = this.cell(x, z);
    return c >= 0 && this.grids[level][c] === 1;
  }

  // Rebuild when what stands on the decks has changed.
  sync(ship) {
    if (this.version === ship.layoutVersion) return;
    this.version = ship.layoutVersion;
    this.build(ship);
  }

  build(ship) {
    // What is in the way: fixed things, guns where they stand now, bulkheads unless struck down, and
    // the stock of each deck.
    const O = obstacles(), shapes = {};
    const cleared = !!ship.isCleared;
    for (const l of LEVEL_ORDER) {
      const down = cleared && l !== 'orlop' && l !== 'hold';
      shapes[l] = [...O[l].fixed.filter((b) => !b.gun), ...(down ? [] : O[l].walls)];
    }
    for (const p of ship.guns.ports) shapes[p.tier.deck].push(gunBox(p, p.side, (ship.guns.out(p) + 0.9) / 1.6));
    for (const b of ship.stock.solids) if (present(b.state, ship.when)) shapes[b.level].push(b);
    this.portals = [];
    // A portal: stand at `foot` facing footDir to climb up, or at `top` facing topDir to go down.
    const portal = (lo, hi, a, b, foot, footDir, top, topDir) => this.portals.push({ lo, hi, rail: [a, b], foot, footDir, top, topDir });
    const stack = ['orlop', 'lower', 'middle', 'upper'];
    for (let i = 0; i < stack.length - 1; i++) {
      for (const h of HATCHES.filter((q) => q.ladder)) {
        if (stack[i] === 'orlop' && !(h.x > -14 && h.x < 15)) continue;
        const L = ladderwayLadder(h, i % 2 ? -1 : 1), sd = L.side;
        // Up: walk to the foot (beside the hatch) and on towards the centreline. Down: from the
        // deck above, stand on the same side of the opening and walk into it.
        portal(stack[i], stack[i + 1], { x: L.x, z: L.zFoot }, { x: L.x, z: L.zTop },
          { x: L.x, z: L.zFoot + sd * 0.32 }, { x: 0, z: -sd }, { x: L.x, z: sd * (h.d / 2 + 0.68) }, { x: 0, z: -sd });
      }
    }
    {
      const L = holdLadder(), h = L.hatch;
      portal('hold', 'orlop', { x: L.x, z: L.zFoot }, { x: L.x, z: L.zTop },
        { x: L.x, z: L.zFoot - 0.32 }, { x: 0, z: 1 }, { x: L.x, z: -(h.d / 2 + 0.68) }, { x: 0, z: 1 });
    }
    for (const c of COMPANIONS) {
      for (const s of [1, -1]) {
        const dir = Math.sign(c.run), z = s * c.z;
        portal(c.from, c.to, { x: c.x, z }, { x: c.x + c.run, z },
          { x: c.x - dir * 0.5, z }, { x: dir, z: 0 }, { x: c.x + c.run + dir * 0.6, z }, { x: -dir, z: 0 });
      }
    }

    // Rasterise: deck surface inside the hull, minus the obstacles grown by the sailor's radius.
    for (const l of LEVEL_ORDER) {
      const G = this.grids[l];
      const [xa, xb] = deckRange(l);
      const name = l;
      for (let i = 0; i < NX; i++) {
        const x = X0 + (i + 0.5) * CELL;
        const inX = x > xa && x < xb;
        const y = l === 'hold' ? HOLD_FLOOR : deckY(name, x);
        const hw = halfBreadth(x, y + 0.5) - SKIN - 0.32;
        for (let j = 0; j < NZ; j++) {
          const z = Z0 + (j + 0.5) * CELL;
          let ok = inX && Math.abs(z) < hw;
          if (ok && l === 'qd' && x > QD_FWD && x < FC_AFT) ok = Math.abs(z) > hw + 0.32 - GANGWAY + 0.25;
          G[j * NX + i] = ok ? 1 : 0;
        }
      }
      for (const sh of shapes[l]) this.stamp(G, sh);
    }
  }

  stamp(G, sh) {
    const R = RADIUS;
    const ex = Math.abs(sh.c) * sh.hx + Math.abs(sh.s) * sh.hz + R, ez = Math.abs(sh.s) * sh.hx + Math.abs(sh.c) * sh.hz + R;
    const x0 = sh.cx - ex, x1 = sh.cx + ex, z0 = sh.cz - ez, z1 = sh.cz + ez;
    const i0 = Math.max(0, Math.floor((x0 - X0) / CELL)), i1 = Math.min(NX - 1, Math.floor((x1 - X0) / CELL));
    const j0 = Math.max(0, Math.floor((z0 - Z0) / CELL)), j1 = Math.min(NZ - 1, Math.floor((z1 - Z0) / CELL));
    for (let i = i0; i <= i1; i++) {
      const x = X0 + (i + 0.5) * CELL;
      for (let j = j0; j <= j1; j++) {
        const z = Z0 + (j + 0.5) * CELL;
        const dx = x - sh.cx, dz = z - sh.cz;
        const lx = dx * sh.c + dz * sh.s, lz = -dx * sh.s + dz * sh.c;
        if (Math.abs(lx) < sh.hx + R && Math.abs(lz) < sh.hz + R) G[j * NX + i] = 0;
      }
    }
  }
}

// ---------- The sailor ----------
export class Sailor {
  constructor(parent, map) {
    this.figure = buildFigure();
    this.figure.visible = false;
    parent.add(this.figure);
    this.map = map; // shared with the strolling crew
    this.level = 'qd';
    this.x = -9.5; this.z = 2.4;
    this.heading = 0;
    this.phase = 0;
    this.climb = null;
    this.target = null;
    this.blocked = 0;
    this.lastPortal = null;
    this.version = -1;
  }

  setActive(on, ship) {
    this.figure.visible = on;
    if (on) this.rebuild(ship);
  }

  rebuild(ship) {
    this.map.sync(ship);
    this.version = ship.layoutVersion;
    if (!this.map.free(this.level, this.x, this.z)) this.respawn();
  }

  respawn() {
    // Find the nearest free spot on the current deck (or the quarterdeck).
    for (const l of [this.level, 'qd']) {
      for (let r = 0; r < 12; r += 0.2) {
        for (let a = 0; a < Math.PI * 2; a += 0.4) {
          const x = this.x + Math.cos(a) * r, z = this.z + Math.sin(a) * r;
          if (this.map.free(l, x, z)) { this.level = l; this.x = x; this.z = z; return; }
        }
      }
    }
  }

  floorY(level = this.level, x = this.x, z = this.z) { return floor(level, x, z); }

  walkTo(x, z) { this.target = { x, z }; this.blocked = 0; }

  // move: {x, z} desired direction (ship frame), run: bool.
  update(dt, move, run, ship) {
    if (ship.layoutVersion !== this.version) this.rebuild(ship);
    const J = this.figure.userData.joints;
    if (this.climb) {
      const c = this.climb;
      c.t = Math.min(1, c.t + dt / c.dur);
      const k = c.t;
      const p = c.path;
      const seg = Math.min(p.length - 2, Math.floor(k * (p.length - 1)));
      const f = k * (p.length - 1) - seg;
      const a = p[seg], b = p[seg + 1];
      this.x = a.x + (b.x - a.x) * f; this.z = a.z + (b.z - a.z) * f;
      const y = a.y + (b.y - a.y) * f;
      this.figure.position.set(this.x, y, this.z);
      this.phase += dt * 9;
      for (const i of [0, 1]) {
        const w = Math.sin(this.phase + i * Math.PI);
        J.shoulders[i].rotation.z = 2.0 + w * 0.35; J.elbows[i].rotation.z = 0.5 - w * 0.3;
        J.hips[i].rotation.z = 0.75 - w * 0.4; J.knees[i].rotation.z = -0.9 + w * 0.5;
      }
      if (c.t >= 1) {
        this.level = c.to; this.climb = null; this.lastPortal = c.portalKey;
      }
      return;
    }
    let mx = move.x, mz = move.z;
    if (this.target && !mx && !mz) {
      const dx = this.target.x - this.x, dz = this.target.z - this.z, d = Math.hypot(dx, dz);
      if (d < 0.12) this.target = null; else { mx = dx / d; mz = dz / d; }
    } else if (mx || mz) this.target = null;
    const len = Math.hypot(mx, mz);
    let speed = 0;
    if (len > 0.01) {
      mx /= len; mz /= len;
      speed = run ? 3.2 : 1.5;
      const step = speed * dt;
      const nx = this.x + mx * step, nz = this.z + mz * step;
      let moved = false;
      if (this.map.free(this.level, nx, nz)) { this.x = nx; this.z = nz; moved = true; }
      else if (this.map.free(this.level, nx, this.z)) { this.x = nx; moved = true; }
      else if (this.map.free(this.level, this.x, nz)) { this.z = nz; moved = true; }
      if (!moved && this.target && (this.blocked += dt) > 0.5) this.target = null;
      this.heading = Math.atan2(-mz, mx);
      this.checkPortals(mx, mz, ship);
    }
    // Walk cycle.
    const amp = Math.min(1, speed / 1.5) * (speed > 2 ? 0.75 : 0.55);
    if (speed > 0) this.phase += dt * (speed > 2 ? 11 : 7.5);
    this.amp = (this.amp || 0) + (amp - (this.amp || 0)) * Math.min(1, dt * 10);
    stride(J, this.phase, this.amp);
    if (this.pose && this.amp < 0.2) { // hands on the wheel, or at a gun
      this.phase += dt * (this.pose === 'work' ? 4 : 0);
      const push = this.pose === 'work' ? Math.sin(this.phase) * 0.35 : 0;
      for (const i of [0, 1]) { J.shoulders[i].rotation.z = 1.25 + push + (this.pose === 'helm' ? (i ? 0.25 : -0.25) : 0); J.elbows[i].rotation.z = 0.35 - push * 0.8; }
    }
    const rot = this.figure.rotation.y;
    let d = this.heading - rot;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.figure.rotation.y = rot + d * Math.min(1, dt * 12);
    this.figure.position.set(this.x, this.floorY(), this.z);
  }

  checkPortals(mx, mz, ship) {
    for (let i = 0; i < this.map.portals.length; i++) {
      const p = this.map.portals[i];
      for (const end of ['foot', 'top']) {
        const lvl = end === 'foot' ? p.lo : p.hi;
        if (lvl !== this.level) continue;
        const pt = p[end], dir = end === 'foot' ? p.footDir : p.topDir;
        const key = `${i}${end}`;
        const near = Math.hypot(this.x - pt.x, this.z - pt.z) < 0.55;
        if (!near) { if (this.lastPortal === key) this.lastPortal = null; continue; }
        if (this.lastPortal === key || mx * dir.x + mz * dir.z < 0.6) continue;
        // Climb: walk to the ladder, up (or down) it, and step off at the other end.
        const other = end === 'foot' ? p.top : p.foot;
        const toLvl = end === 'foot' ? p.hi : p.lo;
        const [ra, rb] = p.rail;
        const lo = { x: ra.x, y: floor(p.lo, ra.x, ra.z), z: ra.z }, hi = { x: rb.x, y: floor(p.hi, rb.x, rb.z), z: rb.z };
        const start = { x: pt.x, y: this.floorY(), z: pt.z }, finish = { x: other.x, y: floor(toLvl, other.x, other.z), z: other.z };
        const path = end === 'foot' ? [start, lo, hi, finish] : [start, hi, lo, finish];
        this.climb = { path, t: 0, dur: 1.9, to: toLvl, portalKey: `${i}${end === 'foot' ? 'top' : 'foot'}` };
        const fx = (end === 'foot' ? 1 : -1) * (rb.x - ra.x), fz = (end === 'foot' ? 1 : -1) * (rb.z - ra.z);
        this.heading = Math.atan2(-fz, fx);
        this.figure.rotation.y = this.heading;
        this.target = null;
        return;
      }
    }
  }
}
