// Doors that open: every doorway in the bulkheads has a leaf that swings away from whoever comes up to it and shuts
// behind him, and the quarter galleries have a pair, opening into the cabin. (Models in blender/libs/structure.py.)
import * as THREE from 'three';
import { BEAK, HEAD_DOOR, sheer, GALLERY, HOLD_FLOOR, POOP_FWD, deckY, halfBreadth } from './config.js';
import { copies } from './models.js';
import { roomWallSegments, skin } from './walls.js';
import { LEVEL_ORDER } from './obstacles.js';
import { floor } from './stage.js';

const WIDE = 0.9, WIDEST = 1.6, REACH = 1.2, UP = new THREE.Vector3(0, 1, 0); // leaf (m), how far it swings (rad), how near he comes

export class Doors {
  constructor(rooms, ship) {
    this.ship = ship;
    this.list = [];
    const y0 = (l, x) => (l === 'hold' ? HOLD_FLOOR : deckY(l, x)), rough = (l) => ['hold', 'orlop', 'lower'].includes(l);
    // hinge: where it hangs; u: along the wall from the hinge; mid: the middle of the doorway; wide: half the doorway.
    const add = (level, model, hx, hz, ux, uz, mid, o = {}) => {
      const e = 0.4, slope = (y0(level, hx + ux * e) - y0(level, hx)) / e;
      // Hung high enough to swing clear over the slope and camber of the deck.
      const sill = o.at ?? (model === 'door_leaf' ? y0(level, hx) : Math.max(...[0, 0.5, 1].flatMap((r) => [0, 1, 2, 3].map((q) => floor(level, hx + Math.cos(q * Math.PI / 2) * r * WIDE, level === 'hold' ? 9 : hz + Math.sin(q * Math.PI / 2) * r * WIDE) - slope * (Math.cos(q * Math.PI / 2) * r * WIDE * ux + Math.sin(q * Math.PI / 2) * r * WIDE * uz)))));
      this.list.push({ level, model, hinge: new THREE.Vector3(hx, sill + (o.lift ?? 0), hz), u: new THREE.Vector3(ux, slope, uz), n: new THREE.Vector3(-uz, 0, ux), mid, turn: 0, to: 0, idle: 0, ...o });
    };
    for (const w of [...roomWallSegments(), { deck: 'qd', a: { x: POOP_FWD - 4.6, z: -3 }, b: { x: POOP_FWD - 4.6, z: 3 }, door: 3, stays: true }]) {
      if (w.door == null) continue;
      const L = Math.hypot(w.b.x - w.a.x, w.b.z - w.a.z), ux = (w.b.x - w.a.x) / L, uz = (w.b.z - w.a.z) / L, at = (d) => ({ x: w.a.x + ux * d, z: w.a.z + uz * d }), h = at(w.door - WIDE / 2);
      add(w.deck, rough(w.deck) ? 'door_rough' : w.deck === 'qd' ? 'door_low' : 'door_fine', h.x, h.z, ux, uz, at(w.door), { lift: w.deck === 'hold' ? 0.03 : 0, stays: w.stays || w.deck === 'orlop' || w.deck === 'hold' });
    }
    for (const l of GALLERY.decks) for (const s of [1, -1]) for (const e of [1, -1]) {
      const { x, w, lo } = GALLERY.door, hx = x - e * (w / 2 - 0.005), z = halfBreadth(hx, deckY(l, hx) + 0.9) - skin(hx, deckY(l, hx) + 0.9) - 0.085;
      add(l, 'door_leaf', hx, s * z, e, 0, { x, z: s * z }, { lift: lo + 0.015, stays: true, only: -s * e }); // only: the way it swings (sign along its n)
    }
    // The two through the beakhead bulkhead swing out over the deck of the head, each hung at its outer jamb.
    for (const s of [1, -1]) { const z = s * (HEAD_DOOR.z + HEAD_DOOR.w / 2 - 0.02), y = BEAK.y + sheer(BEAK.x); add('upper', 'door_head', BEAK.x, z, 0, -s, { x: BEAK.x, z: s * HEAD_DOOR.z }, { at: y + 0.045, stays: true, only: s }); }
    this.meshes = [];
    for (const l of LEVEL_ORDER) for (const model of ['door_fine', 'door_low', 'door_rough', 'door_leaf', 'door_head']) for (const stays of [false, true]) {
      const doors = this.list.filter((d) => d.level === l && d.model === model && !!d.stays === stays);
      if (!doors.length || !rooms.levels[l]) continue;
      const mesh = copies(model, doors.map(() => new THREE.Matrix4()), { cull: false });
      rooms.levels[l].add(mesh);
      if (!stays) rooms.clearable.push(mesh); // struck down with the bulkheads
      doors.forEach((d, i) => { d.mesh = mesh; d.i = i; this.hang(d); });
      this.meshes.push(mesh);
    }
    this.version = -1;
  }

  hang(d) {
    const m = new THREE.Matrix4().makeBasis(d.u, UP, d.n).setPosition(d.hinge);
    d.mesh.setMatrixAt(d.i, m.multiply(new THREE.Matrix4().makeRotationY(-d.turn)));
    d.mesh.instanceMatrix.needsUpdate = true;
  }

  // How far a leaf can swing to one side (way +1 or -1 along its n) before it meets what stands there.
  room(d, way) {
    const wide = d.model === 'door_leaf' ? 0.4 : WIDE, solid = this.ship.walkMap.shapes?.[d.level] ?? [];
    for (let a = 0.35; a <= WIDEST; a += 0.1) for (const r of [0.5, 0.8, 1]) {
      const c = Math.cos(a) * wide * r, s = Math.sin(a) * wide * r * way, x = d.hinge.x + d.u.x * c + d.n.x * s, z = d.hinge.z + d.u.z * c + d.n.z * s;
      if (solid.some((b) => { if (b.wall || /door/.test(b.tag)) return false; const dx = x - b.cx, dz = z - b.cz; return Math.abs(dx * b.c + dz * b.s) < b.hx && Math.abs(-dx * b.s + dz * b.c) < b.hz; })) return a - 0.15;
    }
    return WIDEST;
  }

  // Its room to swing; hung from the other jamb if there it has more.
  measure(d) {
    if (d.only) { d.free = { [d.only]: 1.5 }; return; }
    const both = () => ({ 1: this.room(d, 1), '-1': this.room(d, -1) }), most = (f) => Math.max(f[1], f[-1]);
    const turn = () => { d.hinge.addScaledVector(d.u, WIDE); d.u.negate(); d.n.negate(); };
    d.free = both();
    if (most(d.free) > 1.1) return;
    turn();
    const other = both();
    if (most(other) > most(d.free)) { d.free = other; d.turn = d.to = 0; this.hang(d); } else turn();
  }

  // people: [{ level, x, z }]. all: every door stands open (on the tour).
  update(dt, people, all = false) {
    if (this.ship.strike?.active) return; // (they are being carried off)
    const map = this.ship.walkMap;
    if (map.version !== this.version) { this.version = map.version; for (const d of this.list) this.measure(d); }
    for (const d of this.list) {
      let who = null, side = 1;
      for (const p of people) {
        if (p.level !== d.level) continue;
        const dx = p.x - d.mid.x, dz = p.z - d.mid.z, off = dx * d.n.x + dz * d.n.z;
        if (Math.abs(off) < REACH && Math.abs(dx * d.u.x + dz * d.u.z) < 0.75) { who = p; side = off > 0 ? 1 : -1; break; }
      }
      if (who || all) {
        d.idle = 0;
        // Away from him, unless something stands behind it and there is more room this side.
        if (!d.to) { const way = d.only ?? (d.free[-side] > 1.1 || d.free[-side] >= d.free[side] ? -side : side); d.to = way * d.free[way]; }
      } else if (d.to && (d.idle += dt) > 0.6) d.to = 0;
      if (d.turn === d.to) continue;
      const step = dt * 3.4, left = d.to - d.turn;
      d.turn = Math.abs(left) <= step * 0.2 ? d.to : d.turn + Math.sign(left) * Math.min(Math.abs(left), step * Math.min(1, 0.2 + Math.abs(left)));
      this.hang(d);
    }
  }

  // The deck an eye is on, if it is between decks.
  static under(eye) {
    for (const l of LEVEL_ORDER) { const h = eye.y - floor(l, eye.x, eye.z); if (h > 0.4 && h < 2) return { level: l, x: eye.x, z: eye.z }; }
    return null;
  }
}
