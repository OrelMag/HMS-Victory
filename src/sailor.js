// The sailor you steer, from above or through his own eyes: figure, walk map of every deck, ladders; how he runs, jumps and crouches.
import {
  BEAK, DECK, GALLERY, galleryDepth, GANGWAY, QD_FWD, FC_AFT, POOP_FWD, HOLD_FLOOR,
  deckY, halfBreadth, xStern, xBow,
} from './config.js';
import { present } from './stage.js';
import { STEP, GRAB, TALL, LOW, Things, stand, deckAt, overhead, openHead, atHead, headThings } from './ground.js';
import { obstacles, gunBox, LEVEL_ORDER } from './obstacles.js';
import { buildFigure, stride, squat } from './figures.js';
import { pace } from './pose.js';
import { skin } from './walls.js';
import { flights, Climb } from './climb.js';

export const EYE = 1.58;        // his eyes over his feet
const RADIUS = 0.24;            // a man's body, on the walk map
const X0 = -31, Z0 = -8.6, CELL = 0.1, NX = 620, NZ = 172;

// ---------- Walkability map ----------
function deckRange(level) {
  switch (level) {
    case 'hold': return [-20.6, 19.6];
    case 'orlop': return [xStern(DECK.orlop) + 0.5, xBow(DECK.orlop) - 0.7];
    case 'lower': case 'middle': return [xStern(DECK[level]) + 0.45, xBow(DECK[level]) - 0.6];
    case 'upper': return [xStern(DECK.upper) + 0.8, BEAK.x - 0.4];
    case 'qd': return [xStern(DECK.qd) + 0.6, BEAK.x - 0.4];
    default: return [xStern(DECK.poop) + 0.6, POOP_FWD - 0.15];
  }
}
// Where he can stand in a quarter gallery, or in the door to it.
function inGallery(x, z, y) {
  const { door, floor: [a, b], wall } = GALLERY, hb = halfBreadth(x, y + 0.5);
  return (x > a && x < b && z > hb + RADIUS + 0.02 && z < hb + galleryDepth(x) - wall - RADIUS) || (Math.abs(x - door.x) < door.w / 2 - RADIUS - 0.03 && z > hb - skin(x, y + 0.5) - 0.4 && z < hb + 0.4);
}
const weather = (level) => level === 'qd' || level === 'poop';

export class WalkMap {
  constructor() {
    this.grids = Object.fromEntries(LEVEL_ORDER.map((l) => [l, new Uint8Array(NX * NZ)]));
    // For the player: the bare decks, and the head beyond them, with the things on each by their heights (ground.js).
    this.open = Object.fromEntries(LEVEL_ORDER.map((l) => [l, new Uint8Array(NX * NZ)])); this.things = {};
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
    for (const p of ship.guns.ports) shapes[p.tier.deck].push(gunBox(p, p.side, (ship.guns.out(p) + 0.9) / p.reach));
    shapes.upper.push(...headThings());
    for (const b of ship.stock.solids) if (present(b.state, ship.when)) shapes[b.level].push(b);
    this.portals = flights();

    this.shapes = shapes; // (the doors ask what stands behind them)
    // Rasterise: deck surface inside the hull, minus the obstacles grown by the sailor's radius.
    for (const l of LEVEL_ORDER) {
      const G = this.grids[l];
      const [xa, xb] = deckRange(l);
      const name = l;
      for (let i = 0; i < NX; i++) {
        const x = X0 + (i + 0.5) * CELL;
        const inX = x > xa && x < xb;
        const y = l === 'hold' ? HOLD_FLOOR : deckY(name, x);
        const hw = Math.min(halfBreadth(x, y + 0.5) - skin(x, y + 0.5) - 0.32, l === 'hold' ? 99 : halfBreadth(x, y + 0.05) - skin(x, y + 0.05) - 0.24); // (right aft the side comes in at a man's feet)
        for (let j = 0; j < NZ; j++) {
          const z = Z0 + (j + 0.5) * CELL;
          let ok = inX && Math.abs(z) < hw;
          if (ok && l === 'qd' && x > QD_FWD && x < FC_AFT) ok = Math.abs(z) > hw + 0.32 - GANGWAY + 0.25;
          if (!ok && GALLERY.decks.includes(l)) ok = inGallery(x, Math.abs(z), y);
          G[j * NX + i] = ok ? 1 : 0; this.open[l][j * NX + i] = ok || (l === 'upper' && openHead(x, z)) ? 1 : 0;
        }
      }
      for (const sh of shapes[l]) this.stamp(G, sh);
      this.things[l] = new Things(shapes[l]);
    }
  }

  stamp(G, sh, R = RADIUS) {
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
    // Up and down: his feet (y, and seen: the same, eased over a step), how fast he falls, and how far his knees bend.
    this.y = null; this.seen = 0; this.vy = 0; this.grounded = true; this.jumped = -Infinity;
    this.crouch = false; this.drop = 0; this.dip = 0; this.was = {};
    // Through his own eyes: the way he faces (a heading, or null when he turns to where he walks).
    this.face = null; this.lag = null;
  }

  setActive(on, ship) {
    this.figure.visible = on;
    if (on) this.rebuild(ship);
  }

  rebuild(ship) {
    this.map.sync(ship);
    this.version = ship.layoutVersion;
    this.settle();
    if (this.stand(this.x, this.z) == null) { this.respawn(); this.settle(); }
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

  floorY(level = this.level, x = this.x, z = this.z) { return deckAt(level, x, z); }
  get outside() { return weather(this.level) || atHead(this.level, this.x); }

  // Put down somewhere else (a room chosen by name, a test): onto the deck there, or whatever low thing covers it.
  settle() {
    const w = this.was; if (this.y != null && w.level === this.level && w.x === this.x && w.z === this.z) return;
    this.y = this.stand(this.x, this.z, -Infinity) ?? this.floorY(); this.seen = this.y; this.vy = 0; this.grounded = true; this.jumped = -Infinity; this.mark();
  }
  mark() { Object.assign(this.was, { level: this.level, x: this.x, z: this.z }); }
  stand(x, z, reach = this.grounded ? this.y + STEP : Math.max(this.y + STEP, this.jumped + GRAB)) { return stand(this.map, this.level, x, z, reach, this.low ? LOW : TALL); }
  can(level, x, z, reach, low) { return stand(this.map, level, x, z, reach, low ? LOW : TALL); } // (tools/reach.mjs looks for its way with it)
  // Crouching, or still under something that keeps him down.
  get low() { return this.crouch || this.held; }

  jump() {
    if (!this.grounded || this.climb || this.pose) return;
    this.crouch = false; this.target = null; this.grounded = false; this.jumped = this.y; this.vy = 3.2;
  }
  setCrouch(on) { this.crouch = on; }

  walkTo(x, z) { this.target = { x, z }; this.blocked = 0; }

  // move: {x, z} desired direction (ship frame), run: bool.
  update(dt, move, run, ship) {
    if (ship.layoutVersion !== this.version) this.rebuild(ship);
    const J = this.figure.userData.joints, hips = this.figure.userData.hips.rotation;
    if (this.climb) {
      const c = this.climb, p = c.move(dt, run, J, this.figure.rotation.y);
      this.x = p.x; this.z = p.z; this.y = this.seen = p.y; this.drop = this.dip = 0; this.lag = null; hips.y = this.turned = 0; J.chest.rotation.y = 0;
      this.figure.position.set(p.x, p.y, p.z);
      this.heading = this.figure.rotation.y = p.yaw;
      if (c.done) {
        this.x = c.end.x; this.z = c.end.z; this.level = c.to; this.climb = null; this.lastPortal = c.portalKey; this.amp = 0; this.was = {};
        for (const i of [0, 1]) { J.shoulders[i].rotation.x = 0; J.ankles[i].rotation.z = 0; }
      }
      this.figure.userData.bend(0.9);
      return;
    }
    this.settle();
    // Standing up again, if there is room to.
    this.held = false; if (!this.crouch && this.wasLow && stand(this.map, this.level, this.x, this.z, this.y + STEP, TALL) == null && stand(this.map, this.level, this.x, this.z, this.y + STEP, LOW) != null) this.held = true;
    this.wasLow = this.low;
    let mx = move.x, mz = move.z;
    if (this.target && !mx && !mz) {
      const dx = this.target.x - this.x, dz = this.target.z - this.z, d = Math.hypot(dx, dz);
      if (d < 0.12) this.target = null; else { mx = dx / d; mz = dz / d; }
    } else if (mx || mz) this.target = null;
    const len = Math.hypot(mx, mz), own = this.face != null && !this.pose;
    let speed = 0;
    if (len > 0.01) {
      mx /= len; mz /= len;
      speed = this.low ? 0.9 : run ? (own ? 3.7 : 3.2) : own ? 1.9 : 1.5; // (from above he strolls; through his own eyes that would seem slow)
      const n = Math.ceil(speed * dt / 0.03), step = speed * dt / n; // (by little and little, or at a run he would stop a stride short of what is in his way)
      let moved = false; const to = (x, z) => { if (this.stand(x, z) == null) return false; this.x = x; this.z = z; return (moved = true); };
      for (let i = 0; i < n; i++) { const nx = this.x + mx * step, nz = this.z + mz * step; if (!(to(nx, nz) || to(nx, this.z) || to(this.x, nz))) break; if (this.grounded) this.y = this.stand(this.x, this.z) ?? this.y; }
      if (!moved && this.target && (this.blocked += dt) > 0.5) this.target = null;
      this.heading = Math.atan2(-mz, mx);
      if (this.grounded && this.y < this.floorY() + STEP) this.checkPortals(mx, mz);
    }
    this.rise(dt);
    this.mark();
    // Walk cycle. Through his own eyes he looks one way and may walk another: the hips turn to it, and he can go backwards.
    let back = 1, turn = 0;
    if (own && speed > 0) { turn = Math.atan2(Math.sin(this.heading - this.face), Math.cos(this.heading - this.face)); if (Math.abs(turn) > 1.8) { back = -1; turn -= Math.sign(turn) * Math.PI; } turn = Math.min(0.9, Math.max(-0.9, turn)); }
    this.turned = (this.turned ?? 0) + (turn - (this.turned ?? 0)) * Math.min(1, dt * 10);
    const amp = this.grounded ? Math.min(1, speed / 1.5) * (speed > 2.5 ? 0.75 : 0.55) : 0.3;
    if (speed > 0 && this.grounded) this.phase += back * dt * speed * pace(Math.max(this.amp || 0, amp * 0.6));
    this.amp = (this.amp || 0) + (amp - (this.amp || 0)) * Math.min(1, dt * 10); if (!speed && this.grounded && this.amp < 0.004) this.amp = 0;
    stride(J, this.phase, this.amp); hips.y = this.turned + J.sway * Math.max(0, 1 - 1.6 * Math.abs(this.turned)); // (less sway in a sidestep)
    if (this.pose && this.amp < 0.2) { // hands on the wheel, or at a gun
      this.phase += dt * (this.pose === 'work' ? 4 : 0);
      const push = this.pose === 'work' ? Math.sin(this.phase) * 0.35 : 0;
      for (const i of [0, 1]) { J.shoulders[i].rotation.z = 1.25 + push + (this.pose === 'helm' ? (i ? 0.25 : -0.25) : 0); J.elbows[i].rotation.z = 0.35 - push * 0.8; }
    }
    // His knees bend as he crouches, stoops under a beam, or lands.
    this.dip *= Math.exp(-dt * 7);
    const want = Math.max(this.low ? EYE - 0.94 : 0, this.room()) + this.dip;
    this.drop += (want - this.drop) * Math.min(1, dt * 12); if (this.drop < 1e-3) this.drop = 0;
    squat(J, this.drop, this.grounded ? 0 : 0.18);
    // Which way he faces: where he looks, or where he goes.
    const rot = this.figure.rotation.y, wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
    if (own) {
      this.lag = (this.lag ?? wrap(rot - this.face)) * Math.exp(-dt * 9); // (from the ladder or the wheel he comes round to it)
      this.figure.rotation.y = this.face + this.lag;
    } else { this.lag = null; this.figure.rotation.y = rot + wrap(this.heading - rot) * Math.min(1, dt * 12); }
    this.figure.position.set(this.x, this.seen - this.drop + (this.grounded ? J.bob : 0), this.z);
    this.figure.userData.bend(this.pose && this.amp < 0.2 ? 1 : 0.15);
  }

  // How far he must stoop for what is overhead, where he is and a little ahead.
  room() {
    const h = this.heading, over = Math.min(...[0, 0.3].map((d) => overhead(this.level, this.x + Math.cos(h) * d, this.z - Math.sin(h) * d)));
    return Math.min(EYE - 0.7, Math.max(0, this.seen + EYE + 0.14 - over));
  }

  // Up, down, and onto things.
  rise(dt) {
    const under = this.stand(this.x, this.z) ?? this.floorY();
    if (this.grounded) { if (under >= this.y - STEP - 0.01) this.y = under; else { this.grounded = false; this.vy = 0; this.jumped = -Infinity; } }
    if (!this.grounded) {
      this.vy -= 9.81 * dt; this.y += this.vy * dt;
      const top = overhead(this.level, this.x, this.z) - LOW; if (this.y > top && this.vy > 0 && top > under) { this.y = top; this.vy = 0; }
      if (this.y <= under) { this.dip = Math.max(this.dip, Math.min(0.2, Math.max(0, -this.vy - 1.5) * 0.045)); this.y = under; this.vy = 0; this.grounded = true; this.jumped = -Infinity; }
    }
    this.seen = this.grounded ? this.seen + (this.y - this.seen) * Math.min(1, dt * 11) : Math.max(this.y, this.seen + (this.y - this.seen) * Math.min(1, dt * 25));
  }

  // Walking into a ladder he stands before takes him up or down it.
  checkPortals(mx, mz) {
    let best = null;
    this.map.portals.forEach((p, i) => {
      for (const end of ['foot', 'top']) {
        if ((end === 'foot' ? p.lo : p.hi) !== this.level) continue;
        const pt = p[end], dir = end === 'foot' ? p.upDir : p.downDir, key = `${i}${end}`, d = Math.hypot(this.x - pt.x, this.z - pt.z);
        if (d >= 0.55) { if (this.lastPortal === key) this.lastPortal = null; continue; }
        if (this.lastPortal === key || mx * dir.x + mz * dir.z < 0.6 || (best && best.d < d)) continue;
        best = { p, i, d, up: end === 'foot' };
      }
    });
    if (!best) return;
    this.crouch = this.held = false;
    this.climb = Object.assign(new Climb(best.p, best.up, { x: this.x, y: this.floorY(), z: this.z }), { to: best.up ? best.p.hi : best.p.lo, portalKey: `${best.i}${best.up ? 'top' : 'foot'}` });
    this.target = null;
  }
}
