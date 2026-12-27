// The ship: assembles all parts, rides the waves and blends between poses.
import * as THREE from 'three';
import { buildHull } from './hull.js';
import { buildInterior } from './interior.js';
import { Steering } from './steering.js';
import { Stage, floor } from './stage.js';
import { stock } from './stock.js';
import { touches } from './touches.js';
import { WalkMap } from './sailor.js';
import { Gulls, menAloft } from './figures.js';
import { Crew, isNight } from './crew.js';
import { surfaces, life } from './models.js';
import { CHIMNEY, TRIM, deckY } from './config.js';
import { Rig } from './masts.js';
import { buildSails, xform } from './sails.js';
import { Rigging } from './rigging.js';
import { Guns } from './guns.js';
import { Fittings } from './fittings.js';
import { Flag, SIZES } from './flags.js';
import { Hoist } from './hoist.js';
import { Signal } from './signal.js';
import { Damage } from './damage.js';
import { Effects, Wake } from './effects.js';
import { sail, sailPlan, SAIL_KEYS, KNOT } from './sailing.js';

const BELOW = new Set(['hold', 'orlop', 'lower', 'middle']);
const NO_STUNS = { stunTop: 0, stunTg: 0, stunLower: 0 };

const allSails = (v) => Object.fromEntries(SAIL_KEYS.map((k) => [k, v]));

// Poses set which sails are wanted, ports, guns and anchor. What she can carry of it, reefs, heel,
// speed, bracing and the rest follow from the wind (see sailing.js).
export const POSES = {
  sail: {
    set: { ...allSails(1), sprit: 0, ...NO_STUNS },
    hoist: { topsail: 1, topgallant: 1, royal: 1 },
    ports: 0, runOut: 0, anchor: 0, gaffEnsign: 1, jack: 0, unionStays: 0, cleared: 0, cables: 0, swell: 0.3, swellTurn: 0.45,
  },
  // Going into action at Trafalgar: very light wind from astern, every stitch set including
  // studding sails, ports open and guns run out, Union flags on the stays (Nelson's order).
  trafalgar: {
    set: { ...allSails(1), sprit: 0 },
    hoist: { topsail: 1, topgallant: 1, royal: 1 },
    ports: 1, runOut: 1, anchor: 0, gaffEnsign: 1, jack: 0, unionStays: 1, cleared: 1, cables: 1, swell: 1.5, swellTurn: -0.35,
    wind: { dir: -160, str: 0.22 },
    sun: { elev: 42, az: -8 }, // about noon on 21 October, steering east: the sun high on the starboard beam
  },
  action: {
    set: { ...allSails(0), topsail: 1, foreTopmastStaysail: 1, jib: 1, spanker: 1 },
    hoist: { topsail: 1, topgallant: 1, royal: 0 },
    ports: 1, runOut: 1, anchor: 0, gaffEnsign: 1, jack: 0, unionStays: 0, cleared: 1, cables: 1, swell: 0.3, swellTurn: 0.45,
  },
  anchor: {
    set: allSails(0),
    hoist: { topsail: 0, topgallant: 0, royal: 0 },
    ports: 0, airing: 1, runOut: 0, anchor: 1, // (airing: ports triced up by day and in the dry)
    gaffEnsign: 0, jack: 1, unionStays: 0, cleared: 0, cables: 1, swell: 0.06, swellTurn: 0.45,
  },
};

// In the thick of Trafalgar (the story only, no button): the light sails gone, the flags on the stays.
POSES.close = { ...POSES.action, unionStays: 1, swell: 1.3, swellTurn: -0.35, wind: POSES.trafalgar.wind, sun: POSES.trafalgar.sun, hidden: true };

const wrapDeg = (a) => ((a + 540) % 360) - 180;

// Flatten a pose into key -> number.
function flat(p) {
  const o = {};
  for (const [k, v] of Object.entries(p)) {
    if (k === 'wind' || k === 'sun' || k === 'hidden') continue;
    if (typeof v === 'object') for (const [k2, v2] of Object.entries(v)) o[`${k}.${k2}`] = v2;
    else o[k] = v;
  }
  return o;
}

const RELOAD = 90, RUN_OUT = 5; // seconds: three rounds in five minutes was good gunnery
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

// Timing window (fraction of the transition) for each key, by direction.
function windowFor(key, from, to) {
  const up = to > from;
  if (key.startsWith('set.stun')) return up ? [0.75, 1.0] : [0.0, 0.3];
  if (key.startsWith('set.')) return up ? [0.35, 0.9] : [0.0, 0.55];
  if (key.startsWith('hoist.')) return up ? [0.05, 0.45] : [0.45, 0.9];
  if (key === 'ports') return up ? [0.1, 0.45] : [0.5, 0.85];
  if (key === 'runOut') return up ? [0.45, 0.95] : [0.05, 0.45];
  if (key === 'anchor') return up ? [0.55, 0.95] : [0.0, 0.4];
  if (key === 'cables') return up ? [0.3, 0.32] : [0.6, 0.62];
  if (key === 'gaffEnsign' || key === 'jack' || key === 'unionStays') return [0.5, 0.52];
  if (key === 'cleared') return up ? [0.05, 0.25] : [0.7, 0.9];
  return [0, 1];
}

export class Ship {
  constructor(scene, sea, small = false) {
    this.scene = scene;
    this.sea = sea;
    this.root = new THREE.Group();   // follows the waves
    this.body = new THREE.Group();   // heel applied here
    this.root.add(this.body);
    const hull = buildHull();
    this.body.add(hull);
    this.rig = new Rig();
    this.body.add(this.rig.group);
    this.root.updateMatrixWorld(true);
    this.sails = buildSails(this.rig, this.body);
    this.rigging = new Rigging(this.rig);
    this.guns = new Guns(this.body);
    this.fittings = new Fittings(this.body, this.rig);
    const stage = new Stage();
    stock(stage);
    touches(stage);
    this.interior = buildInterior(stage, small);
    this.body.add(this.interior);
    this.furnishing = stage.build();
    this.stock = this.furnishing.userData;
    this.body.add(this.furnishing);
    const aloft = menAloft(this.rig, this.rigging);
    this.topmen = aloft.parties; this.tops = aloft.standing; this.aloft = aloft;
    this.walkMap = new WalkMap();
    // (the men aloft are of the crew too: they go up and come down in their turn, at the foot of the shrouds)
    let k = 0;
    for (const m of this.tops) for (let i = 0; i < m.count; i++, k++) { const x = [-4.4, 19.4, -3.6][k % 3], z = (k % 2 ? -1 : 1) * 5.2; this.stock.posts.push({ name: m.name === 'm_aloft1' ? m.name : 'm_aloft2', aloft: true, state: 'all', level: 'qd', x, y: floor('qd', x, z), z, ry: z > 0 ? -Math.PI / 2 : Math.PI / 2 }); }
    for (const p of this.stock.posts) if (p.lead?.port) p.lead.gun = this.guns.ports.find((g) => g.tier === p.lead.port.tier && g.x === p.lead.port.x && g.side === p.lead.side);
    this.crew = new Crew(this.body, this.walkMap, this.stock); this.crew.guns = this.guns; this.crew.wheel = this.fittings.wheel;
    { const w = this.fittings.wheel; w.updateWorldMatrix(true, false); this.crew.hub = this.body.worldToLocal(w.localToWorld(new THREE.Vector3(-0.34, 0, 0))).toArray(); }
    this.hour = 12.25; // by the ship's clock
    this.gulls = new Gulls(this.root);
    this.night = 0;
    // After dark: what glows (material, day intensity, night intensity) and where the lanterns hang.
    this.nightMaterials = [...surfaces().map((m) => [m, 1.1, 3.2]), ...hull.userData.glow.map((m) => [m, 0, 0.75]), [this.fittings.skylight, 0, 0.5]];
    this.lanterns = [...this.stock.lanterns];
    this.root.updateMatrixWorld(true);
    for (const glass of [...this.fittings.lanterns, this.rig.topLantern]) {
      const p = glass.getWorldPosition(new THREE.Vector3());
      this.lanterns.push({ p: this.body.worldToLocal(p) });
    }
    // Things that are struck down when clearing for action (rooms register here too).
    this.clearables = [];
    this.isCleared = null;
    this.when = { cleared: false, night: false, riding: false }; this.below = null; // see present() in stage.js. below: where Nelson is once he is hit: 'berth', or 'gone'
    this.hammocks = hull.getObjectByName('hull_hammocks');
    this.layoutVersion = 0; // bumps whenever what stands on the decks changes
    // Sails press against (and drape round) the standing rigging of their own mast.
    for (const s of this.sails.square) {
      const c = this.rigging.colliders[s.mastName];
      if (!c) continue;
      s.space = this.rig.group;
      { const m = this.rig.masts[s.mastName], h = m.h, at = (x, y) => this.rig.group.worldToLocal(m.group.localToWorld(new THREE.Vector3(x, y, 0))); s.spars = [[at(0, 0), at(0, h.lowerHead), m.r.lower], [at(m.dTop, h.topmastHeel), at(m.dTop, h.topmastHead), m.r.top], [at(m.dTg, h.tgHeel), at(m.dTg, h.poleHead), m.r.tg]]; }
      s.colliders = {
        course: [...c.lower, ...c.lowerHead, ...c.futtock, ...c.backstay],
        topsail: [...c.topmast, ...c.backstay],
        topgallant: [...c.tg, ...c.backstay],
        royal: [...c.backstay],
      }[s.kind] || [];
      // ...and are held back by the stays in front of them.
      const ahead = {
        fore: { course: ['fore stay', 'fore preventer stay'], topsail: ['fore topmast stay', 'jib stay'], topgallant: ['fore topgallant stay', 'fore topmast stay', 'jib stay'], royal: ['fore royal stay', 'fore topgallant stay'] },
        main: { course: ['main stay', 'main preventer stay'], topsail: ['main topmast stay'], topgallant: ['main topgallant stay', 'main topmast stay'], royal: ['main royal stay', 'main topgallant stay'] },
        mizzen: { topsail: ['mizzen topmast stay'], topgallant: ['mizzen topgallant stay', 'mizzen topmast stay'], royal: ['mizzen topgallant stay'] },
      }[s.mastName]?.[s.kind] || [];
      s.stays = ahead.map((n) => this.rigging.stayLines[n]).filter(Boolean);
    }

    // Flags (in body space; placed every frame).
    this.flags = {
      ensign: new Flag('ensign', SIZES.ensign, this.body),
      admiral: new Flag('admiral', SIZES.admiral, this.body),
      jack: new Flag('union', SIZES.union, this.body),
      // Nelson ordered a union at the fore topgallant stay; James (Naval History of Great Britain) has each ship carry another at the main topmast stay.
      unionFore: new Flag('union', SIZES.union, this.body),
      unionMain: new Flag('union', SIZES.union, this.body),
    };
    this.rigging.staffs = { ensign: this.fittings.ensignStaff, jack: this.fittings.jackStaff };

    this.steering = new Steering(hull, this.interior.userData.levels.lower, this.fittings.wheel);
    this.damage = new Damage(this);
    this.hoist = new Hoist(this);
    this.signal = new Signal(this);
    this.wet = false; // it rains (main.js says so)
    this.effects = new Effects(scene);
    this.wake = new Wake(scene, sea.uniforms);

    this.helm = null; // -1 port .. 1 starboard: how the wheel is ordered, when somebody has it
    this.distance = 0;
    this.pose = 'sail';
    this.cur = flat(POSES.sail);
    this.tween = null;
    this.dirty = true;
    this.time = 0;
    this.windTarget = { dir: -135, str: 0.6 };
    this.windNow = { ...this.windTarget };
    // What the wind lets her carry, eased as hands take in or make sail (1 = carried).
    this.carry = { ...sailPlan(this.windTarget.dir, this.windTarget.str) };
    this.snap = true;
  }

  setWind(dir, str, instant = false) {
    if (instant) this.boomAt = null;
    if (dir != null) this.windTarget.dir = dir;
    if (str != null) this.windTarget.str = str;
    if (instant) { this.windNow = { ...this.windTarget }; this.snap = true; }
    this.dirty = true;
  }

  poseNames() { return Object.keys(POSES).filter((k) => !POSES[k].hidden); }

  setPose(name, instant = false) {
    if (instant) this.boomAt = null;
    if (!POSES[name]) return;
    this.pose = name;
    const target = flat(POSES[name]);
    if (instant) {
      if (this.strike?.active) this.strike.stop();
      this.cur = target;
      this.tween = null;
      this.dirty = true;
      return;
    }
    this.tween = { from: { ...this.cur }, to: target, k: 0, dur: 8 };
    // Seen from within, the bulkheads are carried off by hand (strike.js) before a gun is run out, and brought back after they are housed.
    const S = this.strike, clear = target.cleared > 0.5;
    if (S && (S.active || (S.worth && clear !== this.cur.cleared > 0.5))) { this.tween.strike = clear ? 1 : -1; this.tween.g = 0; if (clear || S.active) S.go(clear ? 1 : -1); else this.tween.wait = true; }
  }

  // How far the port lids are up: for the guns, or only to let in the air.
  get portsOpen() { return Math.max(this.cur.ports, this.aired ?? 0); }

  // Guns on a side (+1 starboard, -1 port) that are run out and loaded.
  loaded(side) { return this.guns.ports.filter((p) => p.side === side && p.firedAt == null && p.fireAt < 0 && p.run > 0.98); }

  // A rolling broadside from forward aft, each gun as it bears. Afterwards the guns stay in, checked
  // by their breechings, while they are sponged and loaded again: about a minute and a half.
  fireBroadside(side = 1) {
    if (!POSES[this.pose].ports || this.reloading(side) > 0) return false;
    this.loaded(side).sort((a, b) => b.x - a.x).forEach((p, i) => { p.fireAt = this.time + i * 0.075 + Math.random() * 0.08; });
    return true;
  }

  // Every gun loaded and run out again at once (the tour, while the screen is dark).
  readyGuns() {
    for (const p of this.guns.ports) { p.fireAt = -1; p.firedAt = null; p.recoil = 0; p.served = false; }
    this.gunsMoved = 0;
    this.dirty = true;
    this.layoutVersion++;
  }

  // Seconds until the last gun on that side is run out again (0 = ready).
  reloading(side) {
    let left = 0;
    for (const p of this.guns.ports) if (p.side === side && !p.served && (p.firedAt != null || p.fireAt >= 0)) left = Math.max(left, p.firedAt == null ? RELOAD : p.firedAt + p.readyIn + RUN_OUT - this.time);
    return left;
  }

  // What she is doing, in words.
  report() {
    const S = this.state, W = this.W, C = this.carry, words = ['no', 'one reef', 'two reefs', 'three reefs'];
    if (!W) return null;
    const dir = Math.abs(this.windTarget.dir), anchored = this.cur.anchor > 0.5, notes = [];
    if (anchored) return { sail: 'Riding to her anchor, swung head to wind.', hint: '', anchored };
    const n = Math.round(C.reefs), set = (k) => S[`set.${k}`] > 0.5;
    if (n) notes.push(`${words[n]} in the topsails`);
    if (!set('topgallant')) notes.push('topgallants furled');
    else if (!set('royal')) notes.push('royals in, their yards sent down');
    else notes.push(set('stunTop') ? 'every stitch set, studding sails too' : 'all plain sail');
    const hints = [];
    if (dir < 62) hints.push('Too close to the wind: her sails shiver and she loses way. She lies no nearer than six points (67°).');
    if (this.cur.ports > 0.5 && C.lowerPorts < 0.5) hints.push('Too much sea to open the lower-deck ports: the 32-pounders stay housed.');
    return { sail: `Making ${(W.speed / KNOT).toFixed(1)} knots: ${notes.join(', ')}.`, hint: hints.join(' ') };
  }

  update(t, dt) {
    this.time = t;
    if (this.strike?.active) { if (!this.strike.worth || this.clockSet) this.strike.finish(); else this.strike.update(dt); }
    // Pose transition.
    if (this.tween) {
      const tw = this.tween, busy = this.strike?.active, clear = tw.strike > 0;
      tw.k = Math.min(1, tw.k + dt / tw.dur); if (clear && !busy) tw.g = Math.min(1, tw.g + dt / 4);
      for (const key of Object.keys(tw.to)) {
        const a = tw.from[key], b = tw.to[key];
        if (clear && key === 'runOut') { this.cur[key] = a + (b - a) * ease(tw.g); continue; }
        if (tw.strike && key === 'cleared') { this.cur[key] = clear ? (busy ? 0 : 1) : tw.wait && tw.k < 0.5 ? 1 : 0; continue; }
        const [w0, w1] = windowFor(key, a, b);
        const local = Math.min(1, Math.max(0, (tw.k - w0) / (w1 - w0)));
        this.cur[key] = a + (b - a) * ease(local);
      }
      if (tw.k >= 1 && !(clear && tw.g < 1)) { this.tween = null; this.layoutVersion++; }
      this.dirty = true;
    }
    // Sail is shortened or made for the wind that is coming, a few seconds to each sail or reef.
    const plan = sailPlan(this.windTarget.dir * (1 - this.cur.anchor), this.windTarget.str);
    // In the seaman's order: reefs are shaken out before topgallants are set, and those before the
    // royals; and the light sails come in before a reef is taken.
    const C = this.carry;
    if (!this.snap) {
      if (C.reefs > 1.01) plan.topgallant = 0;
      if (C.reefs > 0.01 || C.topgallant < 1) plan.royal = 0;
      if (C.royal > 0) { plan.reefs = Math.min(plan.reefs, C.reefs); plan.topgallant = Math.max(plan.topgallant, C.topgallant); }
      if (C.topgallant > 0) plan.reefs = Math.min(plan.reefs, Math.max(1, C.reefs));
    }
    for (const [key, want] of Object.entries(plan)) {
      const have = this.carry[key], step = this.snap ? Infinity : dt / 5;
      if (have === want) continue;
      this.carry[key] = have + Math.max(-step, Math.min(step, want - have));
      if (key === 'lowerPorts' && this.carry[key] === want) this.layoutVersion++; // the guns there stand differently
      this.dirty = true;
    }
    this.snap = false;
    const S = this.state = { ...this.cur, reefs: this.carry.reefs };
    for (const key of SAIL_KEYS) {
      const c = this.carry[key], up = `hoist.${key}`;
      // The upper yards are hoisted first and then the sail sheeted home; the other way about to take it in.
      if (up in S && key !== 'topsail') { S[up] *= ease(Math.min(1, c / 0.55)); S[`set.${key}`] *= ease(Math.max(0, (c - 0.55) / 0.45)); }
      else S[`set.${key}`] *= ease(c);
    }

    // Topmen lie out on a yard while its sail is in hand, and for a little while after.
    for (const p of this.topmen) {
      const v = S[`set.${p.kind}`], busy = (v > 0.01 && v < 0.99) || (p.kind === 'topsail' && S.reefs % 1 > 0.01 && S.reefs % 1 < 0.99);
      if (busy) p.until = t + 4;
      p.group.visible = t < p.until && p.until - t < 5;
    }
    this.crew.setAloft(this.topmen.reduce((n, p) => n + (p.group.visible ? p.men : 0), 0));

    // Ease the wind toward the target so yards swing round smoothly.
    const wn = this.windNow, wt = this.windTarget;
    const k = 1 - Math.exp(-dt * 1.2);
    const dd = wrapDeg(wt.dir - wn.dir), ds = wt.str - wn.str;
    if (Math.abs(dd) > 0.05 || Math.abs(ds) > 0.001) {
      wn.dir = wrapDeg(wn.dir + dd * k);
      wn.str += ds * k;
      this.dirty = true;
    }
    const W = sail(S, wn.dir, wn.str);
    W.toward = new THREE.Vector3(W.toward[0], 0, W.toward[1]);
    W.apparent = new THREE.Vector3(W.apparent[0], 0, W.apparent[1]);
    this.W = W;
    // The boom is never left right amidships, where it would lie on the middle lantern: at rest it is guyed to one quarter.
    // From one side to the other it takes its time.
    const boom = Math.abs(W.boomSwing) < 0.12 ? (W.boomSwing > 0 ? 0.12 : -0.12) : W.boomSwing, was = this.boomAt ?? boom;
    this.boomAt = was + THREE.MathUtils.clamp(boom - was, -0.3 * dt, 0.3 * dt);
    if (this.boomAt !== was) this.dirty = true;
    W.boomSwing = this.boomAt;
    this.sea.setCaps(wn.str);

    // Wave motion and heel.
    const sea = this.sea;
    this.distance += W.speed * dt;
    // An old swell runs a little across the wind; off Trafalgar it was heavy, and from the west, astern.
    const windTo = Math.atan2(W.toward.z, W.toward.x);
    sea.setState({ windTo, scale: W.waveScale, swellTo: windTo + S.swellTurn, swell: S.swell, wind: W.U });
    sea.advance(t, this.distance);
    const M = sea.motion(W.speed);
    this.root.position.y = M.heave;
    this.root.rotation.z = M.pitch;
    this.root.rotation.x = -M.roll;
    this.body.rotation.x = W.heel;
    this.body.rotation.z = TRIM;

    if (this.dirty) {
      this.rig.applyYards({
        hoist: { topsail: S['hoist.topsail'], topgallant: S['hoist.topgallant'], royal: S['hoist.royal'] },
        reefs: S.reefs, brace: W.brace, boomSwing: W.boomSwing,
      });
      this.damage.yards();
    }
    this.root.updateMatrixWorld(true);
    this.sea.uniforms.uShipInv.value.copy(this.body.matrixWorld).invert();

    // Sails animate every frame (they ripple, and shiver when the wind is too far forward).
    for (const s of this.sails.square) s.update(S[`set.${s.kind}`], W.belly, t, W.luff, S.reefs);
    for (const s of this.sails.stay) s.update(S[`set.${s.kind}`], W.belly, t, W.lee);
    this.sails.spanker.update(S['set.spanker'], W.belly, t, W.lee);
    for (const s of this.sails.stun) s.update(S[`set.${s.kind}`], W.belly, t);

    // Guns that have fired: hurled in until the breeching brings them up, loaded, and run out again.
    let gunsDirty = this.dirty;
    const windW = W.apparent.clone().multiplyScalar(0.5);
    for (const p of this.guns.ports) {
      if (p.fireAt >= 0 && t >= p.fireAt) {
        p.fireAt = -1;
        if (S.runOut > 0.9) { // (not if she has begun to house them)
          p.firedAt = t;
          p.readyIn = RELOAD * (0.85 + Math.random() * 0.15);
          this.effects.gunshot(this.body.localToWorld(this.guns.muzzle(p)), p.out.clone().transformDirection(this.body.matrixWorld), windW);
        }
      }
      if (p.firedAt == null) continue;
      const e = t - p.firedAt, back = (e - p.readyIn) / RUN_OUT, was = p.recoil;
      p.recoil = e < 0 || back >= 1 ? 0 : e < 0.14 ? e / 0.14 : back > 0 ? 1 - back * back * (3 - 2 * back) : 1;
      if (e < 0 || back >= 1) p.firedAt = null;
      if ((was < 1 && p.recoil === 1) || (was > 0 && p.recoil === 0)) this.gunsMoved = t + 1; // the deck is laid out differently
      if (p.recoil !== was) gunsDirty = true;
    }
    if (this.gunsMoved && t > this.gunsMoved) { this.gunsMoved = 0; this.layoutVersion++; }
    const air = S.airing && this.night < 0.6 && !(this.rain > 0.15) ? S.airing : 0, lids = this.aired ?? air;
    this.aired = this.snap || Math.abs(air - lids) < 0.004 ? air : lids + (air - lids) * Math.min(1, dt * 0.8);
    if (this.aired !== this.wasAired) { this.wasAired = this.aired; gunsDirty = true; }
    if (gunsDirty) this.guns.apply(this.portsOpen, S.runOut, this.carry.lowerPorts);

    this.rigging.updateRunning(this.sails, S, W);
    if (this.dirty) this.fittings.setAnchor(S.anchor);
    this.hoist.update(dt, !!this.when.air);
    // Nobody of the player's at the wheel: the helmsmen bring her round as the wind is changed.
    this.steering.update(dt, this.helm ?? (S.anchor > 0.5 ? 0 : THREE.MathUtils.clamp(-dd / 20, -1, 1)));
    this.fittings.update(dt);
    const cleared = S.cleared > 0.5;
    if (cleared !== this.isCleared) {
      this.isCleared = cleared;
      for (const c of this.clearables) c.setCleared(cleared);
      if (this.tween?.wait && !cleared) this.brings = true;
      this.when.changed = true;
    }
    const night = this.night > 0.9, riding = S.cables > 0.5, breezy = riding && !night && !cleared && !this.wet && !this.strike?.active, w = this.when;
    if (w.changed || w.night !== night || w.riding !== riding || w.air !== breezy || w.below !== this.below) {
      this.when = { cleared, night, riding, air: breezy, below: this.below }; this.crew.below = this.below; this.fittings.fishDavit.visible = riding;
      this.stock.setWhen(this.when);
      this.hammocks.visible = cleared || !night; // by day they are stowed in the nettings along the rail
      for (const m of this.tops) m.visible = m.name === 'm_aloft1' || !night || cleared; // by night only the lookouts
      this.layoutVersion++;
    }

    // Life aboard: lamps and hammocks hang plumb as she rolls, the crew walk about, gulls wheel.
    life.uTime.value = t; this.aloft.update(t);
    life.uSway.value.set(-Math.tan(this.root.rotation.x + W.heel), Math.tan(this.root.rotation.z + TRIM));
    this.walkMap.sync(this);
    // (whoever darkens the ship without setting the clock means the middle of the night)
    const hour = night === isNight(this.hour) ? this.hour : night ? 23 : 12.25;
    this.crew.update(dt, { hour, cleared, jump: this.clockSet || hour !== this.hour, shown: (level) => this.furnishing.userData.levels[level].visible && !(this.crew.closed && BELOW.has(level)) }); this.clockSet = false;
    if (this.brings) { this.brings = false; this.tween.wait = false; this.strike.go(-1); } // (everybody has been told where he is by day)
    this.gulls.update(t, this.night);

    // Flags stream along the apparent wind.
    const rig = this.rig;
    const flagDir = W.apparent.clone().setY(0).normalize();
    Flag.update(t, 0.2 + 0.8 * Math.min(1, W.apparent.length() / 12));
    const P = (m, key) => xform(m.local[key].clone(), m.group, this.body);
    // Colours are struck at sunset, but never in action; the admiral's flag stays up.
    const colours = !(this.night > 0.9) || cleared;
    this.fittings.ensignStaff.mesh.visible = !(S.gaffEnsign > 0.5); this.fittings.jackStaff.mesh.visible = S.jack > 0.5;
    // A flag that would blow into a sail set beside it lies along the sail instead. side: 1 it flies before the sail, -1 abaft it.
    const along = (yard, sail, side) => {
      if (!yard.group.visible || S[`set.${sail}`] < 0.05) return flagDir;
      const q = yard.group.rotation.y, n = new THREE.Vector3(Math.cos(q), 0, -Math.sin(q)), off = flagDir.dot(n) * side; if (off > 0.2) return flagDir;
      const d = flagDir.clone().addScaledVector(n, -off * side); if (d.lengthSq() < 1e-3) d.set(-n.z * W.lee, 0, n.x * W.lee);
      return d.normalize().addScaledVector(n, 0.2 * side);
    };
    for (const [k, f] of Object.entries(this.flags)) {
      const line = this.rigging.colours[k];
      f.mesh.visible = !!line && (colours || k === 'admiral' || k.startsWith('union'));
      if (f.mesh.visible) f.place(line, k === 'admiral' ? along(rig.masts.fore.yards.royal, 'royal', -1) : k === 'unionFore' ? along(rig.masts.fore.yards.topgallant, 'topgallant', 1) : k === 'unionMain' ? along(rig.masts.main.yards.topsail, 'topsail', 1) : flagDir);
    }
    this.signal.update(dt, P(rig.masts.mizzen, 'poleHead'), flagDir, along(rig.masts.mizzen.yards.topgallant, 'topgallant', -1));

    // Spray at the bow when she is going fast or pitching into a sea.
    if (dt > 0 && W.speed > 0.5 && !this.cutOpen) {
      const bowH = this.sea.heightAt(27.5, 0);
      const pitch = Math.max(0, bowH - this.root.position.y + 0.2);
      const amount = (W.speed / 6) * (0.6 + 3 * pitch) * dt * 60 * 0.9;
      if (amount > 0.05) {
        for (const side of [1, -1]) {
          const p = this.body.localToWorld(new THREE.Vector3(27.2, 0.2, side * 1.6));
          const out = new THREE.Vector3(0.5, 0, side).normalize().transformDirection(this.body.matrixWorld);
          this.effects.spray(p, out, new THREE.Vector3(0, 0, 0), amount);
        }
      }
    }
    // The galley smokes until she clears for action, when the fire is put out (and not when the
    // chimney's deck has been peeled away).
    this.puff = (this.puff ?? 0) - dt;
    if (dt > 0 && this.puff <= 0 && !(S.cleared > 0.5) && this.chimneyShown !== false) {
      this.puff = 0.16;
      this.effects.chimney(this.body.localToWorld(new THREE.Vector3(CHIMNEY.x - 0.52, deckY('qd', CHIMNEY.x) + 2.12, CHIMNEY.z)), W.apparent);
    }
    this.effects.update(dt, this.scene.userData.camera?.position);
    this.wake.update(this.distance, W.speed);
    this.dirty = false;
  }
}
