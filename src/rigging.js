// Standing and running rigging as instanced rope segments, plus channels and deadeyes.
import * as THREE from 'three';
import { mats } from './materials.js';
import { deckY, railTop, halfBreadth, BEAK, TIERS, lerp } from './config.js';
import { beamBetween, merge } from './geom.js';
import { geo, surface } from './models.js';
import { xform } from './sails.js';
import { REEFS } from './sailing.js';
import { BEE } from './masts.js';
import { layRunning, EYES, CHESSTREE } from './running.js';

const UP = new THREE.Vector3(0, 1, 0), rl = (mast) => mast.r.lower;
// Shrouds a side on the lower, topmast and topgallant masts, and topmast backstays: Steel's table for ships of 110 to 74 guns (1794;
// he gives no number for the mizzen's backstays).
const SHROUDS = { fore: [10, 6, 3, 3], main: [10, 6, 3, 3], mizzen: [6, 4, 2, 2] };

export class Ropes {
  constructor(parent, material, capacity) {
    const g = new THREE.CylinderGeometry(1, 1, 1, 6, 1, true);
    g.translate(0, 0.5, 0);
    this.mesh = new THREE.InstancedMesh(g, material, capacity);
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    this.mesh.userData.ropes = this; // (the label mode asks which rope is where)
    parent.add(this.mesh);
    this.capacity = capacity;
    this._m = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._s = new THREE.Vector3();
    this._d = new THREE.Vector3();
  }
  begin() { this.n = 0; this.segs = []; this.tag = ''; }
  add(a, b, r) {
    if (this.n >= this.capacity || this.gone?.(a, b, this.tag)) return;
    const seg = [a.clone(), b.clone(), this.tag, r]; seg.at = this.n;
    this.segs.push(seg);
    const d = this._d.subVectors(b, a);
    const len = d.length();
    if (len < 1e-4) return;
    this._q.setFromUnitVectors(UP, d.multiplyScalar(1 / len));
    this._s.set(r, len, r);
    this._m.compose(a, this._q, this._s);
    this.mesh.setMatrixAt(this.n++, this._m);
  }
  // A rope with a little sag, in `n` segments.
  addSag(a, b, r, sag = 0.02, n = 4) {
    const L = a.distanceTo(b);
    let prev = a.clone();
    for (let i = 1; i <= n; i++) {
      const t = i / n;
      const p = a.clone().lerp(b, t);
      p.y -= sag * L * 4 * t * (1 - t);
      this.add(prev, p, r);
      prev = p;
    }
  }
  end() {
    this.mesh.count = this.n;
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  // Leave out the ropes that are shot away (null: all are there), without laying them again.
  without(gone) {
    this.whole ??= this.mesh.instanceMatrix.array.slice(0, this.n * 16);
    this.mesh.instanceMatrix.array.set(this.whole);
    if (gone) for (const s of this.segs) if (gone(s[0], s[1], s[2])) this.mesh.instanceMatrix.array.fill(0, s.at * 16, s.at * 16 + 16);
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

// Wooden blocks placed along ropes (instanced), oriented along the rope.
export class Blocks {
  constructor(parent, capacity) {
    this.mesh = new THREE.InstancedMesh(geo('rig_block'), surface(), capacity);
    this.mesh.userData.part = 'block';
    this.mesh.count = 0;
    this.mesh.frustumCulled = false;
    this.mesh.castShadow = true;
    parent.add(this.mesh);
    this.capacity = capacity;
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion();
  }
  begin() { this.n = 0; }
  // Block at a, `t` metres along the rope towards b.
  add(a, b, t = 0.35, scale = 1) {
    if (this.n >= this.capacity || this.gone?.(a, b, '')) return;
    const d = new THREE.Vector3().subVectors(b, a);
    const L = d.length();
    if (L < 1e-3) return;
    d.multiplyScalar(1 / L);
    const p = a.clone().addScaledVector(d, Math.min(t, L * 0.5));
    this._q.setFromUnitVectors(UP, d);
    this._m.compose(p, this._q, new THREE.Vector3(scale, scale, scale));
    this.mesh.setMatrixAt(this.n++, this._m);
  }
  end() { this.mesh.count = this.n; this.mesh.instanceMatrix.needsUpdate = true; }
}

// Cleats that ropes are belayed to (instanced): two horns on a base.
class Cleats extends Blocks {
  constructor(parent, capacity) {
    super(parent, capacity);
    this.mesh.geometry = merge([new THREE.BoxGeometry(0.05, 0.34, 0.045).translate(0, 0, 0.065), new THREE.BoxGeometry(0.07, 0.13, 0.07).translate(0, 0, 0.02)]);
    this.mesh.material = mats().black.clone(); this.mesh.name = this.mesh.userData.part = 'cleats';
    this._z = new THREE.Vector3(0, 0, 1);
  }
  // Its base at p, standing out along the unit vector n.
  put(p, n) { if (this.n >= this.capacity) return; this._q.setFromUnitVectors(this._z, n); this._m.makeRotationFromQuaternion(this._q).setPosition(p); this.mesh.setMatrixAt(this.n++, this._m); }
}

export class Rigging {
  constructor(rig) {
    const M = mats();
    this.rig = rig;
    this.space = rig.group;
    this.standing = new Ropes(this.space, M.rope, 9000);
    this.running = new Ropes(this.space, M.ropeLight, 1600);
    // Lines that lie on the sails (buntlines, leechlines, clewlines, brails).
    this.sailLines = new Ropes(this.space, M.ropeLight, 7000);
    this.blocks = new Blocks(this.space, 300);
    this.cleats = new Cleats(this.space, 80);
    this.knots = []; // where the running rigging turns through a block, for tools/moor.mjs
    this.fixed = []; // and where the standing rigging goes round something
    this.toRig = new THREE.Matrix4();
    this.channelEnd = {}; // the after end of each channel, on its middle line
    this.sailLines.mesh.castShadow = false;
    this.fittings = new THREE.Group();
    this.space.add(this.fittings);
    rig.group.updateMatrixWorld(true);
    // Standing rigging that sails can press against, per mast: [bottom, top] pairs in rig space.
    this.colliders = {};
    this.buildStanding(M);
  }

  P(mast, key, ...args) {
    const l = mast.local[key];
    const v = typeof l === 'function' ? l(...args) : l.clone();
    return xform(v, mast.group, this.space);
  }
  L(mast, v) { return xform(v, mast.group, this.space); }

  buildStanding(M) {
    const R = this.standing;
    R.begin();
    const rig = this.rig;
    const channels = [], deadeyes = [], chain = [], eyes = [];
    const V = (x, y, z) => new THREE.Vector3(x, y, z);

    const ratlines = (left, right, y0, y1, step, r) => {
      // left/right: arrays of [bottom, top] points for neighbouring shrouds
      for (let k = 0; k < left.length - 1; k++) {
        const [a0, a1] = left[k], [b0, b1] = left[k + 1];
        for (let y = y0; y < y1; y += step) {
          const ta = (y - a0.y) / (a1.y - a0.y), tb = (y - b0.y) / (b1.y - b0.y);
          if (ta < 0 || ta > 1 || tb < 0 || tb > 1) continue;
          R.add(a0.clone().lerp(a1, ta), b0.clone().lerp(b1, tb), r);
        }
      }
    };

    for (const mast of Object.values(rig.masts)) {
      const s = mast.scale;
      const col = this.colliders[mast.name] = { lower: [], lowerHead: [], futtock: [], topmast: [], tg: [], backstay: [] };
      const [n, nTop, nTg, nBack] = SHROUDS[mast.name], h = mast.h, rl = mast.r.lower, rt = mast.r.top;
      const x0 = mast.x + 0.4 * s, x1 = Math.max(mast.x - 7.8 * s, mast.name === 'mizzen' ? -21.9 : -99);
      const yc = deckY('upper', mast.x) + 1.95;
      this.channelEnd[mast.name] = { x: x1, y: yc };
      for (const side of [1, -1]) {
        // Channel.
        const za = halfBreadth(x0, yc), zb = halfBreadth(x1, yc);
        channels.push(beamBetween(V(x0, yc, side * (za + 0.5)), V(x1, yc, side * (zb + 0.5)), 1.2, 0.2));
        const shrouds = [], staves = [];
        // The deadeyes are gathered between the upper-deck ports, so that no chainplate crosses one.
        const up = TIERS[2].xs, gap = (x) => up.filter((p) => p < x).length - 1, mid = (g) => (g < 0 ? up[0] - 1.6 : g > up.length - 2 ? up[up.length - 1] + 1.6 : (up[g] + up[g + 1]) / 2), free = (g) => (g < 0 || g > up.length - 2 ? 1.0 : (up[g + 1] - up[g]) / 2 - 0.605), even = Array.from({ length: n }, (_, k) => x0 - 0.3 - k * (x0 - x1 - 0.6) / (n - 1));
        const placed = even.map((x) => {
          const g = gap(x), mates = even.filter((q) => gap(q) === g), gc = mid(g), hi = Math.min(gc + free(g), x0 - 0.3), lo = Math.max(gc - free(g), x1 + 0.3);
          return mates.length < 2 ? Math.max(lo, Math.min(hi, x)) : hi - mates.indexOf(x) * (hi - lo) / (mates.length - 1);
        });
        for (let k = 0; k < n; k++) {
          const x = placed[k];
          const zo = halfBreadth(x, yc) + 1.05;
          const lower = V(x, yc + 0.2, side * zo);
          const upper = V(x, yc + 1.25, side * (zo - 0.03));
          deadeyes.push(lower, upper);
          R.tag = `${mast.name} lanyard`;
          R.add(lower, upper, 0.025); // lanyard
          // Snap the foot of each chainplate into the gap between upper-deck ports.
          const g = gap(x), gc = mid(g), bx = gc + Math.max(0.07 - free(g), Math.min(free(g) - 0.07, x - gc));
          const zh = halfBreadth(bx, yc - 2.6) + 0.12;
          chain.push([lower.clone().add(V(0, -0.15, 0)), V(bx, yc - 2.6, side * zh)]);
          // They go up through the lubber's hole, bear on the trestle-trees, and their eyes lie over one another round the masthead.
          const hx = rl * (0.6 - 1.5 * k / (n - 1)), over = this.L(mast, V(hx, h.topY + 0.16, side * (rl + 0.24))), eye = this.L(mast, V(hx * 0.8, h.topY + 0.38 + (k % 4) * 0.09, side * (rl + 0.03)));
          R.tag = `${mast.name} lower shroud`;
          // Below the top the shrouds are bowsed in towards the mast by the catharpins, which gives
          // the lower yard room to brace round.
          const top = this.L(mast, V(0, h.topY - 0.4, side * (rl + 0.12))), cy = h.topY - 2.3 * s, stave = upper.clone().lerp(top, (cy - upper.y) / (top.y - upper.y));
          stave.z = side * Math.max(rl + 0.3, Math.abs(stave.z) * 0.48);
          const rr = 0.06 * (0.8 + 0.2 * s);
          R.add(upper, stave, rr); R.add(stave, over, rr); R.add(over, eye, rr);
          col.lower.push([upper, stave]);
          col.lowerHead.push([stave, over]);
          shrouds.push([upper, stave]);
          staves.push(stave);
        }
        R.tag = `${mast.name} futtock stave`;
        R.add(staves[0], staves[n - 1], 0.045);
        if (side === 1) for (let k = 2; k < n; k++) R.add(staves[k], staves[k].clone().multiply(V(1, 1, -1)), 0.02); // catharpins
        R.tag = `${mast.name} lower ratline`;
        ratlines(shrouds, null, yc + 1.8, staves[0].y - 0.1, 0.42, 0.016);

        // Futtock shrouds from the staves to the plates in the edge of the top, whose deadeyes the topmast shrouds are set up to.
        const tops = [], m = h, dT = mast.dTop;
        for (let k = 0; k < nTop; k++) {
          const f = k / (nTop - 1), lx = -m.topLen * (0.45 - f * 0.3); // all abaft the mast, so the yards can brace round
          const edge = this.L(mast, V(lx, m.topY + 0.2, side * m.topW * 0.48));
          const fut = staves[0].clone().lerp(staves[n - 1], 1 - f); // made fast to the futtock stave
          R.tag = `${mast.name} futtock shroud`;
          R.add(edge, fut, 0.035);
          col.futtock.push([fut, edge]);
          R.tag = `${mast.name} topmast shroud`;
          const foot = edge.clone().add(V(0, 0.9, 0)), over = this.L(mast, V(dT - 0.2 - 0.25 * (1 - f) * s, m.crossY + 0.1, side * (rt + 0.17))), eye = this.L(mast, V(dT - 0.08, m.crossY + 0.18 + (k % 3) * 0.06, side * (rt + 0.02)));
          deadeyes.push(edge, foot);
          R.add(foot, over, 0.045); R.add(over, eye, 0.045); R.add(edge, foot, 0.02);
          col.topmast.push([foot, over], [edge, foot]);
          tops.push([foot, over]);
        }
        R.tag = `${mast.name} topmast ratline`;
        ratlines(tops, null, m.topY + 1.6, m.crossY - 1.2, 0.4, 0.013);

        // Topgallant shrouds: through the ends of the crosstrees, in between the topmast shrouds, and down along them to the futtock plates.
        R.tag = `${mast.name} topgallant shroud`;
        for (let k = 0; k < nTg; k++) {
          const [cx, cz] = [[-0.85 * s - 0.12, 0.985], [-0.1 * s - 0.115, 0.89], [-0.85 * s - 0.1, 0.8]][k];
          const arm = this.L(mast, V(dT + cx, m.crossY + 0.12, side * cz * m.crossW / 2)), eye = this.L(mast, V(mast.dTg, m.tgHead + 0.1 + k * 0.03, side * (mast.r.tg * 1.2 + 0.02)));
          const [a, b] = tops[Math.min(nTop - 1, k + 1)], y = m.crossY - 1.5 * s, along = (q) => a.clone().lerp(b, (q - a.y) / (b.y - a.y)).add(V(0.05, 0, side * -0.06));
          R.add(arm, eye, 0.03); R.add(arm, along(y), 0.03); R.add(along(y), along(a.y + 0.1), 0.02); R.add(along(a.y + 0.1), tops[Math.min(nTop - 1, k + 1)][0].clone().add(V(0, -0.8, 0)), 0.015);
          col.tg.push([arm, eye]);
        }

        // Backstays, to stools abaft the channels: those of the topmast, then those of the topgallant and royal masts.
        R.tag = `${mast.name} backstay`;
        const bsY = yc + 0.1, mz = mast.name === 'mizzen';
        const stool = (k) => {
          if (mz) { const x = -24.3 - k * 0.7, y = railTop(x) - 0.3; return V(x, y, side * (halfBreadth(x, y) + 0.6)); }
          const x = x1 - 0.7 - k * 0.6 - (k >= nBack ? 0.15 : 0);
          return V(x, bsY, side * (halfBreadth(x, bsY) + 0.9));
        };
        const plank = (i, j) => { const a = stool(i).add(V(0.3, -0.1, 0)), b = stool(j).add(V(-0.3, -0.1, 0)); for (const p of [a, b]) p.z = side * (halfBreadth(p.x, p.y) + (mz ? 0.27 : 0.42)); channels.push(beamBetween(a, b, mz ? 0.75 : 1.1, 0.16)); };
        plank(0, nBack - 1); plank(nBack, nBack + (mz ? 0 : 1));
        const back = (k, head, r) => {
          const lo = stool(k), up = lo.clone().lerp(head, 0.9 / lo.distanceTo(head)), plate = V(lo.x, lo.y - 0.85, side * (halfBreadth(lo.x, lo.y - 0.85) + 0.03));
          if (!deadeyes.some((d) => d.distanceTo(lo) < 0.01)) { deadeyes.push(lo, up); chain.push([lo.clone().add(V(0, -0.12, 0)), plate]); }
          R.add(lo, up, 0.02); R.add(up, head, r);
          col.backstay.push([lo, head]);
        };
        for (let k = 0; k < nBack; k++) {
          const over = this.L(mast, V(dT - 0.5 * s - 0.06 * k, m.crossY + 0.1, side * (rt + 0.18)));
          back(k, over, 0.05); R.add(over, this.L(mast, V(dT - 0.06, m.crossY + 0.36 + k * 0.05, side * (rt + 0.02))), 0.05);
        }
        const tg = (y, o = 0) => this.L(mast, V(mast.dTg, y, side * (mast.r.tg * 1.2 + o)));
        back(nBack, tg(m.tgHead + 0.2, 0.02), 0.035);
        if (!mz) back(nBack + 1, tg(m.tgHead + 0.24, 0.02), 0.035);
        back(nBack + (mz ? 0 : 1), tg(m.poleHead - 0.2), 0.025);
      }
    }

    // Eyebolts for the sheets, braces and vangs, and the chesstrees for the main tacks.
    for (const s of [1, -1]) {
      for (const [x, y] of Object.values(EYES)) eyes.push([V(x, y, s * (halfBreadth(x, y) + 0.05)), s]);
      const { x, lo, hi, out } = CHESSTREE, p = (y) => V(x, y, s * (halfBreadth(x, y) + out / 2)); channels.push(beamBetween(p(lo), p(hi), out + 0.04, 0.24));
    }

    // Stays.
    const bs = rig.bowsprit, F = rig.masts.fore, Mn = rig.masts.main, Mz = rig.masts.mizzen;
    const THICK = { 'fore stay': 0.13, 'fore preventer stay': 0.1, 'fore topmast stay': 0.08, 'jib stay': 0.06, 'fore topgallant stay': 0.045, 'flying jib stay': 0.035, 'fore royal stay': 0.03, 'main stay': 0.14, 'main preventer stay': 0.1,
      'main topmast stay': 0.08, 'main topgallant stay': 0.045, 'main royal stay': 0.03, 'mizzen stay': 0.1, 'mizzen topmast stay': 0.06, 'mizzen topgallant stay': 0.035 };
    this.stayLines = rig.stays;
    for (const [tag, [a, b]] of Object.entries(rig.stays)) {
      const r = THICK[tag], mast = rig.masts[tag.split(' ')[0]], lower = / (preventer )?stay$/.test(tag) && !/top|royal|jib/.test(tag);
      R.tag = tag;
      if (!lower && !/topmast stay/.test(tag)) { R.add(a, b, r); continue; }
      // The collar: two legs from round the masthead, over the eyes of the shrouds, either side of the heel of the mast above, to the mouse.
      const [xh, rh, ph, x1, r1] = lower ? [0, rl(mast), mast.h.topY + (tag.includes('prev') ? 1.05 : 0.82), mast.dTop + 0.33 + 0.12, 0.33] : [mast.dTop, mast.r.top, mast.local.topmastStay.y + 0.18, mast.dTg + 0.19 + 0.12, 0.19];
      const L = a.distanceTo(b), on = (d) => a.clone().lerp(b, d / L), reach = (x1 - xh) / Math.abs((b.x - a.x) / L), mouse = on(reach + (lower ? 2.4 : 1.3) * mast.scale);
      const back = this.L(mast, V(xh - rh - 0.03, ph, 0)); this.fixed.push({ p: back, tag, r });
      for (const side of [1, -1]) { const q = on(reach); q.z = side * (r1 + r + (lower ? 0.2 : 0.06)); const p = this.L(mast, V(xh, ph, side * (rh + 0.03))); R.add(back, p, r * 0.8); R.add(p, q, r * 0.8); R.add(q, mouse, r * 0.8); }
      R.add(mouse, b, r);
    }
    // Where they are set up. The fore topmast stay and its preventer go through the bees and down to the bow; those that come to a mast
    // go through a block or a thimble in a collar there, and down: to the deck, the top, or a second collar.
    const bees = rig.bowsprit.P(20.9, 0.27), down = (tag, r, ...p) => { R.tag = tag; for (let i = 1; i < p.length; i++) R.add(p[i - 1], p[i], r); };
    const collar = (mast, p, up, r = 0.035) => { const q = mast.group.worldToLocal(this.space.localToWorld(p.clone())), w = Math.abs(q.x) - 0.1; R.tag = 'stay collar'; for (const s of [1, -1]) { R.add(p, this.L(mast, V(0, q.y + up, s * w)), r); R.add(this.L(mast, V(0, q.y + up, s * w)), this.L(mast, V(w * 0.8, q.y + up, 0)), r); } };
    for (const s of [1, -1]) {
      channels.push(beamBetween(rig.bowsprit.P(20.2, 0.3).add(V(0, 0, s * BEE)), rig.bowsprit.P(21.6, 0.3).add(V(0, 0, s * BEE)), 0.3, 0.1, bs.P(0, 1).sub(bs.P(0, 0))));
      const e = V(27.6, 5.55, s * (halfBreadth(27.6, 5.55) + 0.05)); if (s < 0) continue; // (her preventer stay, which would go through the other bee, is not modelled)
      eyes.push([e, s]); down('fore topmast stay fall', 0.03, bees.clone().add(V(0, 0, s * BEE)), bs.P(20.6, -0.05).add(V(0, 0, s * 0.44)), e);
    }
    const end = (n) => this.stayLines[n][1].clone(), deckAt = (x, z = 0) => V(x, deckY('qd', x) + 0.1, z);
    collar(F, end('main topmast stay'), 0.12); down('main topmast stay fall', 0.04, end('main topmast stay'), this.L(F, V(-0.62, F.h.topY - 1, 0)), deckAt(F.x - 0.8));
    down('main topgallant stay fall', 0.022, end('main topgallant stay'), this.L(F, V(-0.5, F.h.topY + 0.05, F.r.lower + 0.08)));
    down('main royal stay fall', 0.016, end('main royal stay'), this.L(F, V(F.dTop - F.r.top - 0.03, F.h.crossY + 0.75, 0.1)));
    collar(Mn, end('mizzen stay'), 0.1, 0.06); down('mizzen stay fall', 0.05, end('mizzen stay'), deckAt(Mn.x - 0.8));
    collar(Mn, end('mizzen topmast stay'), 0.12); down('mizzen topmast stay fall', 0.035, end('mizzen topmast stay'), this.L(Mn, V(-0.72, Mn.h.topY - 3.1, 0))); collar(Mn, this.L(Mn, V(-0.72, Mn.h.topY - 3.1, 0)), 0);
    for (const n of ['fore stay', 'fore preventer stay']) deadeyes.push(end(n).add(V(-0.06, 0.08, 0))); // hearts, on their collars round the bowsprit
    // The main stay and its preventer end in hearts abaft the foremast; their collars pass either side of it to the beakhead.
    for (const [tag, r, dy] of [['main stay', 0.1, 0.75], ['main preventer stay', 0.075, 0.45]]) {
      const heart = this.stayLines[tag][1]; deadeyes.push(heart.clone());
      R.tag = 'stay collar';
      for (const side of [1, -1]) { const by = V(F.x, lerp(heart.y, deckY('qd', BEAK.x) + dy, 0.4), side * (F.r.lower + 0.24)); R.add(heart, by, r); R.add(by, V(BEAK.x - 0.2, deckY('qd', BEAK.x) + dy, side * 0.98), r); }
    }
    R.tag = 'bowsprit rigging';

    // Bowsprit rigging: bobstays, shrouds, martingale.
    const KNEE = [30.94, 31.97];
    const knee = (y) => V(y < 2 ? KNEE[0] : KNEE[1], y, 0); // the eyebolts in the fore edge of the knee (blender/libs/hull.py)
    R.tag = 'bobstay';
    R.add(bs.P(21, -0.33), knee(1.6), 0.07);
    R.add(bs.P(19.6, -0.35), knee(3.4), 0.07);
    for (const side of [1, -1]) {
      R.tag = 'bowsprit shroud';
      R.add(bs.P(20.4, 0).add(V(0, 0, side * 0.36)), V(26.3, 5.3, side * (halfBreadth(26.3, 5.3) + 0.1)), 0.055); // (outside the head rails)
      R.add(bs.P(19.0, 0).add(V(0, 0, side * 0.37)), V(25.5, 5.3, side * (halfBreadth(25.5, 5.3) + 0.1)), 0.055);
      R.tag = 'martingale back rope';
      R.add(bs.striker, V(26.6, deckY('qd', 26.6) - 0.6, side * halfBreadth(26.6, deckY('qd', 26.6) - 0.6)), 0.04);
    }
    this.fixed.push({ p: bs.striker, tag: 'martingale back rope', r: 0.04 });
    R.tag = 'martingale stay';
    R.add(bs.P(32.3, 0.72), bs.striker, 0.04);
    R.add(bs.flyEnd, bs.striker, 0.035);
    R.end();

    // Iron chainplates.
    const chainR = new Ropes(this.space, M.iron.clone(), chain.length);
    chainR.begin();
    for (const [a, b] of chain) chainR.add(a, b, 0.04);
    chainR.end();

    const chMesh = new THREE.Mesh(merge(channels), M.black.clone());
    chMesh.name = 'channels'; chainR.mesh.name = chainR.mesh.userData.part = 'chainplates';
    chMesh.userData.side = chainR.mesh.userData.side = true; // they belong to the ship's side, and are cut away with it
    chMesh.castShadow = true;
    this.fittings.add(chMesh);

    const de = new THREE.InstancedMesh(geo('rig_deadeye'), surface(), deadeyes.length);
    const mm = new THREE.Matrix4();
    deadeyes.forEach((p, i) => { mm.makeTranslation(p.x, p.y, p.z); de.setMatrixAt(i, mm); });
    de.userData.part = 'deadeye';
    this.fittings.add(de);
    // Eyebolts in her side: a ring in a plate.
    const ring = merge([new THREE.TorusGeometry(0.07, 0.02, 7, 14), new THREE.CylinderGeometry(0.1, 0.1, 0.03, 12).rotateX(Math.PI / 2).translate(0, 0, -0.06)]), er = new THREE.InstancedMesh(ring, chainR.mesh.material, eyes.length);
    eyes.forEach(([p, s], i) => er.setMatrixAt(i, mm.makeRotationY(s > 0 ? 0 : Math.PI).setPosition(p)));
    er.name = 'eyebolts'; er.userData.side = true; this.fittings.add(er);
  }

  // Running rigging follows the yards; call after yards move.
  // gone(a, b, tag): which lines are shot away (see damage.js).
  setGone(gone) {
    if (!gone && !this.gone) return;
    this.gone = this.running.gone = this.sailLines.gone = this.blocks.gone = gone;
    this.standing.without(gone);
  }

  updateRunning(sails, state, W) {
    layRunning(this, sails, state, W);
    this.updateSailLines(sails);
  }

  // Lines lying on the sails, rebuilt every frame from the sail surfaces.
  updateSailLines(sails) {
    const R = this.sailLines;
    R.begin();
    const inv = new THREE.Matrix4().copy(this.space.matrixWorld).invert();
    const m = new THREE.Matrix4();
    const a = new THREE.Vector3(), c = new THREE.Vector3(), n = new THREE.Vector3();
    const point = (s, i, j, off, front) => {
      const pos = s.geo.attributes.position, nor = s.geo.attributes.normal;
      const k = j * s.NU + i;
      a.fromBufferAttribute(pos, k);
      n.fromBufferAttribute(nor, k);
      // Which face is forward is settled at the middle of the sail: a leech pressed against the
      // shrouds may turn edge on.
      if (s.faceAt !== pos.version) { s.faceAt = pos.version; s.face = c.fromBufferAttribute(nor, (s.NV >> 1) * s.NU + (s.NU >> 1)).dot(front) < 0 ? -1 : 1; }
      n.multiplyScalar(s.face);
      return a.clone().addScaledVector(n, off).applyMatrix4(m);
    };
    const along = (s, i, off, front, r, extra) => {
      let prev = null;
      for (let j = s.NV - 1; j >= 0; j--) {
        const p = point(s, i, j, off, front);
        if (prev) R.add(prev, p, r);
        prev = p;
      }
      if (extra) R.add(prev, extra.clone().applyMatrix4(m), r);
    };
    const FWD = new THREE.Vector3(1, 0, 0);
    // Position on a sail grid at fractional (u, v), with its normal, in rig space.
    const sample = (s, u, v, off, front) => {
      const fi = u * (s.NU - 1), fj = v * (s.NV - 1);
      const i0 = Math.min(s.NU - 2, Math.floor(fi)), j0 = Math.min(s.NV - 2, Math.floor(fj));
      const fu = fi - i0, fv = fj - j0;
      // On the same two triangles the sail is drawn with (a-b-d and a-d-c), not a bilinear patch.
      const A = point(s, i0, j0, off, front), Bp = point(s, i0 + 1, j0, off, front);
      const C = point(s, i0, j0 + 1, off, front), D = point(s, i0 + 1, j0 + 1, off, front);
      if (fu >= fv) return A.addScaledVector(Bp.clone().sub(A), fu).addScaledVector(D.clone().sub(Bp), fv);
      return A.addScaledVector(C.clone().sub(A), fv).addScaledVector(D.clone().sub(C), fu);
    };
    // Bolt ropes round the free edges of a sail grid.
    const edgeRope = (s, cols, rowsFoot, r = 0.022) => {
      for (const i of cols) for (let j = 0; j < s.NV - 1; j++) R.add(point(s, i, j, 0, FWD), point(s, i, j + 1, 0, FWD), r);
      if (rowsFoot != null) for (let i = 0; i < s.NU - 1; i++) R.add(point(s, i, rowsFoot, 0, FWD), point(s, i + 1, rowsFoot, 0, FWD), r);
    };
    const BUNT = { course: [0.2, 0.4, 0.6, 0.8], topsail: [0.28, 0.5, 0.72], topgallant: [0.35, 0.65] };
    for (const s of sails.square) {
      if (!s.mesh.visible || !BUNT[s.kind]) continue;
      m.multiplyMatrices(inv, s.yard.group.matrixWorld);
      const hw = s.yard.L * 0.465;
      R.tag = `${s.name} buntline`;
      for (const u of BUNT[s.kind]) {
        const i = Math.round(u * (s.NU - 1));
        const z = -hw + (2 * hw * i) / (s.NU - 1);
        along(s, i, 0.06, FWD, 0.018, new THREE.Vector3(s.yard.r * 0.8, s.yard.r * 0.5, z));
      }
      R.tag = `${s.name} bolt rope`;
      edgeRope(s, [0, s.NU - 1], s.NV - 1);
      // Reef points: short lines hanging from both faces along each reef band of the topsails.
      if (s.reef && s.mesh.visible) {
        R.tag = `${s.name} reef points`;
        const width = s.yard.L * 0.93;
        const n = Math.round(width / 0.6);
        for (const band of REEFS[s.mastName]) {
          if (band < s.rf - 0.005) continue; // rolled up on the yard
          const v = (band - s.rf) / (1 - s.rf);
          for (let k = 1; k < n; k++) {
            for (const off of [0.05, -0.05]) {
              // They hang against the canvas, following its curve.
              const vs = Math.max(0, v), dv = 0.26 / Math.max(1, s.height || 10);
              const off2 = off * 1.6;
              const p = sample(s, k / n, vs, off2, FWD), q = sample(s, k / n, Math.min(1, vs + dv), off2, FWD);
              R.add(p, q, 0.008);
            }
          }
        }
      }
      if (s.kind === 'course') {
        R.tag = `${s.name} leechline`;
        for (const u of [0.1, 0.9]) along(s, Math.round(u * (s.NU - 1)), -0.06, FWD, 0.016, null);
      }
      // Clewlines from the clews up abaft the sail to the yard.
      R.tag = `${s.name} clewline`;
      for (const i of [0, s.NU - 1]) {
        const c = point(s, i, s.NV - 1, -0.05, FWD);
        const side = i === 0 ? -1 : 1;
        const b = new THREE.Vector3(-0.25, -s.yard.r, side * hw * 0.55).applyMatrix4(m); R.add(c, b, 0.018); R.add(b, new THREE.Vector3(0, 0, side * hw * 0.55).applyMatrix4(m), 0.018); // to its block, close behind the yard
      }
    }
    // Bolt ropes on the leech and foot of the headsails and staysails.
    for (const s of sails.stay) {
      if (!s.mesh.visible) continue;
      m.multiplyMatrices(inv, s.mesh.matrixWorld);
      R.tag = `${s.name} bolt rope`;
      for (let j = 0; j < s.NV - 1; j++) R.add(point(s, s.NU - 1, j, 0, FWD), point(s, s.NU - 1, j + 1, 0, FWD), 0.02);
      for (let i = 0; i < s.NU - 1; i++) R.add(point(s, i, 0, 0, FWD), point(s, i + 1, 0, 0, FWD), 0.02);
    }
    // Spanker brails, round both faces of the sail from the leech to the mast.
    const sp = sails.spanker;
    if (sp.mesh.visible) {
      m.multiplyMatrices(inv, sp.mast.group.matrixWorld);
      R.tag = 'spanker bolt rope';
      for (let j = 0; j < sp.NV - 1; j++) R.add(point(sp, sp.NU - 1, j, 0, FWD), point(sp, sp.NU - 1, j + 1, 0, FWD), 0.02);
      R.tag = 'spanker brail';
      const side = new THREE.Vector3(0, 0, 1);
      for (const v of [0.3, 0.55, 0.8]) {
        const j = Math.round(v * (sp.NV - 1));
        for (const off of [0.06, -0.06]) {
          let prev = null;
          for (let i = sp.NU - 1; i >= 0; i--) {
            const p = point(sp, i, j, off, side);
            if (prev) R.add(prev, p, 0.016);
            prev = p;
          }
        }
      }
    }
    R.end();
  }
}
