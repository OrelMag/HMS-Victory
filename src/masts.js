// Masts, tops, yards, bowsprit, gaff and boom: where they stand, how they move, and the points the
// rigging is made fast to. The spars themselves are modelled in Blender (blender/libs/rig.py).
import * as THREE from 'three';
import { MASTS, deckY } from './config.js';
import { mastSpec, BOWSPRIT, GAFF_L, BOOM_L } from './rigspec.js';
import { single } from './models.js';
import { reefDepth, braceLimit } from './sailing.js';

const SLACK = { course: 1.15, topsail: 0.68, topgallant: 0.45, royal: 0.2 }; // metres

export class Rig {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'rig';
    this.masts = {};
    for (const [name, cfg] of Object.entries(MASTS)) this.masts[name] = this.buildMast(name, cfg);
    this.buildBowsprit();
    this.buildSpankerSpars();
  }

  buildMast(name, cfg) {
    const S = mastSpec(name), s = S.scale, m = S.h, { dTop, dTg } = S;
    const mast = { name, x: cfg.x, scale: s, group: new THREE.Group(), yards: {}, h: m, r: { lower: S.rl1, top: S.rt1, tg: S.rg1 }, dTop, dTg };
    const g = mast.group;
    g.position.set(cfg.x, 0, 0);
    g.rotation.z = cfg.rake;
    this.group.add(g);
    g.add(single(`mast_${name}`));
    if (name === 'main') { // the top-lantern, at the after edge of the top: she has an admiral aboard
      const l = single('poop_lantern'); l.scale.setScalar(0.75); l.position.set(-m.topLen * 0.43 - 0.42, m.topY + 0.98, 0);
      this.topLantern = new THREE.Object3D(); this.topLantern.position.y = 0.55; l.add(this.topLantern); g.add(l);
    }
    const V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
    const tl = m.topLen, tw = m.topW / 2;

    // Points (in mast-local space) used by the rigging.
    mast.local = {
      lowerHead: V(0, m.lowerHead - 0.2),
      shroudHead: V(0, m.topY - 0.4),
      stayLower: V(0, m.topY + 0.4),
      topEdge: (side) => V(-tl * 0.1, m.topY + 0.15, side * tw * 0.98),
      topBack: V(-tl * 0.4, m.topY + 0.2),
      topFront: V(tl * 0.5, m.topY + 0.2),
      topmastShroudHead: V(dTop, m.crossY - 0.3),
      topmastHead: V(dTop, m.topmastHead - 0.2),
      crossEnd: (side) => V(dTop, m.crossY + 0.1, side * m.crossW / 2),
      tgHead: V(dTg, m.tgHead - 0.2),
      poleHead: V(dTg, m.poleHead - 0.1),
      futtock: V(0, m.topY - 3.2 * s),
    };

    for (const y of S.yards) {
      const yg = new THREE.Group();
      yg.position.set(y.off, y.ySet, 0);
      yg.add(single(`yard_${name}_${y.name}`));
      g.add(yg);
      mast.yards[y.name] = { name: y.name, group: yg, L: y.L, r: y.r, off: y.off, ySet: y.ySet, yLow: y.yLow, mast, headKey: y.head };
    }
    return mast;
  }

  buildBowsprit() {
    const heel = new THREE.Vector3(BOWSPRIT.x, BOWSPRIT.y, 0);
    const steeve = THREE.MathUtils.degToRad(BOWSPRIT.steeve);
    const dir = new THREE.Vector3(Math.cos(steeve), Math.sin(steeve), 0);
    const P = (d, up = 0) => heel.clone().addScaledVector(dir, d).add(new THREE.Vector3(-Math.sin(steeve) * up, Math.cos(steeve) * up, 0));
    this.group.add(single('bowsprit'));
    this.bowsprit = {
      P,
      heel, dir, steeve,
      stemPoint: P(9),
      fore: P(10.5, 0.4), cap: P(21.9, 0.4), jib: P(28.0, 0.8), jibEnd: P(32.2, 0.8),
      flyEnd: P(38.6, 1.0), striker: P(22.3, -2.8),
    };
    // Spritsail yard under the bowsprit.
    const g = new THREE.Group();
    g.position.copy(P(18.0, -0.7));
    const L = BOWSPRIT.spritL, r = BOWSPRIT.spritR;
    g.add(single('yard_sprit'));
    this.group.add(g);
    this.spritYard = { name: 'sprit', group: g, L, r, hoist: 1, brace: 0, ySet: g.position.y, yLow: g.position.y, mast: null };
  }

  buildSpankerSpars() {
    const mz = this.masts.mizzen;
    const m = mz.h;
    // Gaff: jaws at the mizzen below the top, peaked up and aft.
    const gaff = new THREE.Group();
    gaff.position.set(-mz.r.lower - 0.1, m.topY - 2.4, 0);
    const peak = THREE.MathUtils.degToRad(38);
    gaff.rotation.z = Math.PI - peak;
    const gl = GAFF_L;
    gaff.add(single('gaff'));
    mz.group.add(gaff);
    // Boom: from the mizzen over the poop, topped up enough to pass over the taffrail and what stands on it.
    const boom = new THREE.Group();
    const by = deckY('poop', -17.4) + 2.3;
    boom.position.set(-mz.r.lower - 0.1, by, 0);
    boom.rotation.z = Math.PI - 0.13;
    const bl = BOOM_L;
    boom.add(single('boom'));
    mz.group.add(boom);
    this.gaff = { group: gaff, L: gl };
    this.boom = { group: boom, L: bl };
  }

  allYards() {
    const list = [];
    for (const m of Object.values(this.masts)) list.push(...Object.values(m.yards));
    return list;
  }

  // Place yards for the current hoist (0 lowered .. 1 hoisted), reefs in the topsails and brace angles.
  applyYards(state) {
    for (const m of Object.values(this.masts)) {
      const Y = m.yards;
      // A reefed topsail is set with its yard lower on the mast, by as much as is rolled up; the
      // topgallant sheeted home to that yard comes down with it.
      const drop = reefDepth(m.name, state.reefs) * (Y.topsail.ySet - Y.course.ySet);
      for (const y of Object.values(Y)) {
        const hoist = y.name === 'course' ? 1 : state.hoist[y.name] ?? 1;
        const set = y.ySet - (y.name === 'course' ? 0 : drop);
        y.group.position.y = y.yLow + Math.max(0, set - y.yLow) * hoist;
        // Lowered, a yard lies where the shrouds are wider, and goes round less far.
        const low = y.name === 'course' ? 0 : (y.ySet - y.group.position.y) / (y.ySet - y.yLow), most = braceLimit(y.name, 0) - 0.4 * Math.max(0, low - 0.15);
        const want = state.brace[y.name] * (m.name !== 'mizzen' ? 1 : y.name === 'course' ? 0.8 : 0.95); // the mizzen backstays stand closer
        const turn = Math.sign(want) * Math.min(most, Math.abs(want));
        y.group.rotation.y = turn;
        // To brace sharp up the truss (or parrel) is slacked off, and the yard stands clear of the shrouds.
        const s = Math.min(1, Math.abs(turn) / braceLimit(y.name, 0));
        y.group.position.x = y.off + SLACK[y.name] * s;
        // Royal yards are only sent up when the royals are to be set.
        if (y.name === 'royal') y.group.visible = hoist > 0.02;
      }
    }
    this.boom.group.rotation.y = state.boomSwing;
    this.gaff.group.rotation.y = state.boomSwing * 1.2;
  }
}
