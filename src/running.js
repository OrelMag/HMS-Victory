// The running rigging: every rope from where it is made fast, through its blocks, to where it is belayed. The leads are those of
// Steel's Art of Rigging (1806, pp. 73-90), and of Lever's Sheet Anchor (read in the printing of 1827) where Steel leaves a choice. Which pin or cleat each
// is belayed to on the mast is assumed. Laid afresh each frame, for it follows the yards and the sails.
import * as THREE from 'three';
import { deckY, railTop, halfBreadth, BOOMKIN, MAST_BITTS, FC_AFT, STERN, sternX } from './config.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z), SKIN = 0.36; // (as in the hull: how thick her side is, this high up)
const outside = (x, y, s, o = 0.05) => V(x, y, s * (halfBreadth(x, y) + o));
// Eyebolts in her side that ropes are made fast to: [x, y].
export const EYES = {
  foreSheet: [5.3, railTop(5.3) - 0.75], mainSheet: [-16.6, deckY('upper', -16.6) + 1.6],
  mainBrace: [-30.1, railTop(-30.1) - 0.4], vang: [-29.7, railTop(-29.7) - 0.4],
};
// The chesstree: a timber up her side with a sheave for the main tack, as far before the mainmast as she is broad, or nearly: it stands clear of the ports.
export const CHESSTREE = { x: 11, lo: deckY('upper', 11) - 0.2, hi: railTop(11) - 0.12, out: 0.22 };

export function layRunning(G, sails, state, W) {
  const R = G.running, B = G.blocks, C = G.cleats, rig = G.rig, { fore: F, main: Mn, mizzen: Mz } = rig.masts, bs = rig.bowsprit, S = [1, -1];
  R.begin(); B.begin(); C.begin(); G.knots.length = 0;
  const at = (m, x, y, z = 0) => rig.at(m, x, y, z), of = (o, x, y, z) => V(x, y, z).applyMatrix4(o.matrixWorld).applyMatrix4(G.toRig);
  G.toRig.copy(G.space.matrixWorld).invert();

  // A rope through the points p; at those numbered in `turns` it goes through a block. What is shot away anywhere is all gone.
  const lead = (tag, r, p, turns = [], size = 0.85) => {
    if (G.gone) for (let i = 1; i < p.length; i++) if (G.gone(p[i - 1], p[i], tag)) return;
    R.tag = tag;
    for (let i = 1; i < p.length; i++) if (i === 1 && p[0].distanceTo(p[1]) > 6) R.addSag(p[0], p[1], r, 0.01, 3); else R.add(p[i - 1], p[i], r);
    for (const i of turns) { B.add(p[i], p[i + 1] ?? p[i - 1], 0, size); G.knots.push({ p: p[i], tag }); }
  };
  // A cleat on the inside of her bulwark.
  const rail = (x, s) => { const y = railTop(x) - 0.28, z = halfBreadth(x, y) - SKIN; C.put(V(x, y, s * z), V(0, 0, -s)); return V(x, y, s * (z - 0.06)); };
  // Down through the lubber's hole and abreast of the mast: to the pins of the rail round the fore and the mainmast, or to a cleat on the mizzen.
  const hole = (m, s, n) => at(m, (m === Mz ? -0.85 : -0.95) - 0.15 * (n % 2), m.h.topY + 0.3, s * (m === Mz ? 0.5 + 0.025 * n : 0.56 + 0.04 * n));
  const belay = (m, s, n) => {
    if (m === Mz) {
      const a = Math.PI - (0.95 + 0.17 * n), y = deckY('poop', m.x) + 1.35 + 0.22 * (n % 2), r = 0.445, c = at(m, r * Math.cos(a), y, s * r * Math.sin(a)), d = V(Math.cos(a), 0, s * Math.sin(a));
      C.put(c, d); return c.addScaledVector(d, 0.06);
    }
    const y = deckY('qd', m.x) + 1.02, [x, z] = n < 3 ? [-0.98, 0.25 + 0.25 * n] : [[-0.75, -0.5, -0.25, 0.25, 0.5, 0.75][n - 3], 0.98];
    return V(m.x + x, y, s * z);
  };
  const clear = (m, s, n) => (m === Mz ? [at(m, -0.45 + 0.09 * n, deckY('poop', m.x) + 2.02, s * 0.76)] : []); // outside the jaws of the spanker boom
  const down = (m, s, n) => [hole(m, s, n), ...clear(m, s, n), belay(m, s, n)];
  const on = (stay, d, z = 0) => { const [a, b] = rig.stays[stay]; return a.clone().lerp(b, d / a.distanceTo(b)).add(V(0, 0, z)); };
  // A point on the foremost topmast shroud, this far below the crosstrees.
  const shroud = (m, s, drop) => { const q = G.colliders[m.name].topmast, half = q.length / 2, [a, b] = q[(s > 0 ? 0 : half) + half - 2], y = m.h.crossY - drop; return a.clone().lerp(b, (y - a.y) / (b.y - a.y)); };

  // --- the yards
  const peak = (o = 0) => of(rig.gaff.group, rig.gaff.L - 0.2, 0, o), pk = peak(), belly = 1.3 * W.belly * state['set.spanker'];
  // From the peak down to her quarter, on either side of the spanker: the lee ropes lie slack over the belly of the sail.
  const quarter = (tag, r, s, foot, start = [], size) => {
    const p0 = peak(s * 0.14), sail = pk.z * (foot.x - Mz.x) / (pk.x - Mz.x), bow = s === W.lee && Math.abs(sail) < Math.abs(foot.z) + 0.3 ? belly + 0.4 : 0, p = [...start, p0];
    for (let k = 1; k <= 8; k++) { const t = k / 8, q = p0.clone().lerp(foot, t); q.z += s * bow * Math.sin(Math.PI * Math.min(1, t * 1.15)) ** 0.7; p.push(q); }
    p[p.length - 1] = foot; lead(tag, r, p, start.length ? [start.length] : [], size); return p;
  };
  for (const m of [F, Mn, Mz]) for (const y of Object.values(m.yards)) {
    if (!y.group.visible) continue; // sent down
    const n = `${m.name} ${y.name}`, h = m.h, rl = m.r.lower, rt = m.r.top, dT = m.dTop, big = 0.7 + 0.25 * m.scale, Y = (x, yy, z) => of(y.group, x, yy, z);
    for (const s of S) {
      const arm = Y(0, 0, s * y.L * 0.48), brace = `${n} brace`, lift = `${n} lift`;
      if (m === F) {
        if (y.name === 'course') {
          // Standing part to the collar of the main stay; the leading part close up to the rigging, and down to the bitts on the quarterdeck.
          lead(brace, 0.026, [on('main stay', 3.6, s * 0.16), arm, at(Mn, -0.02, Mn.h.topY + 0.1, s * (Mn.r.lower + 0.27)), V(MAST_BITTS[0][1], deckY('qd', Mn.x) + 0.62, s * 0.62)], [1, 2], big);
        } else if (y.name === 'topsail') {
          const [a, b] = rig.stays['main stay'], f = on('main stay', a.distanceTo(b) * (13.6 - a.x) / (b.x - a.x), s * 0.26);
          lead(brace, 0.024, [on('main stay', 4.4, s * 0.16), arm, on('main stay', 4.9, s * 0.24), f, V(FC_AFT + 0.4, deckY('qd', FC_AFT) + 0.05, s * 1.5)], [1, 2, 3], big);
        } else if (y.name === 'topgallant') lead(brace, 0.02, [on('main topmast stay', 1.8, s * 0.1), arm, on('main topmast stay', 2.3, s * 0.14), shroud(Mn, s, 0.7), ...down(Mn, s, 1)], [1, 2, 3], 0.7);
        else lead(brace, 0.016, [arm, at(Mn, Mn.dTg, Mn.h.tgHead - 0.35, s * 0.2), shroud(Mn, s, 0.9), ...down(Mn, s, 2)], [1], 0.6);
      } else if (m === Mn) {
        if (y.name === 'course') {
          // To the quarter-piece, and in over the gunwale abaft.
          const x = -29.1; lead(brace, 0.026, [outside(...EYES.mainBrace, s), arm, V(x, railTop(x) + 0.17, s * (halfBreadth(x, railTop(x)) - 0.12)), rail(x + 0.3, s)], [1, 2], big);
        } else if (y.name === 'topsail') lead(brace, 0.024, [on('mizzen stay', 4.5, s * 0.12), arm, on('mizzen stay', 5, s * 0.2), at(Mz, 0, Mz.h.topY - 0.05, s * (Mz.r.lower + 0.27)), ...clear(Mz, s, 0), belay(Mz, s, 0)], [1, 2, 3], big);
        else if (y.name === 'topgallant') lead(brace, 0.02, [on('mizzen topmast stay', 1.4, s * 0.08), arm, on('mizzen topmast stay', 1.8, s * 0.12), shroud(Mz, s, 0.6), ...down(Mz, s, 1)], [1, 2, 3], 0.7);
        else lead(brace, 0.016, [arm, at(Mz, Mz.dTg, Mz.h.poleHead - 0.05, s * 0.12), shroud(Mz, s, 0.8), ...down(Mz, s, 2)], [1], 0.6);
      } else if (y.name === 'course') {
        // The crossjack braces cross: each to the aftermost main shroud of the other side, and down it.
        const q = G.colliders.main.lower, half = q.length / 2, [a, b] = q[(s < 0 ? 0 : half) + half - 1], p = (f) => a.clone().lerp(b, f).add(V(0, 0, s * 0.1));
        lead(brace, 0.022, [p(0.95), Y(0, 0, s * y.L * 0.42), p(0.9), p(0.32), p(0.12)], [1, 2, 3], big);
      } else {
        // The gaff is slung and held by vangs, so the upper mizzen braces lead aft to its peak and down to the taffrail.
        const k = { topsail: 0, topgallant: 1, royal: 2 }[y.name]; quarter(brace, 0.02 - 0.002 * k, s, rail(-26.6 - 0.4 * k, s), [arm], 0.65);
      }

      // Lifts.
      if (y.name === 'course') {
        // From a span round the cap, down abreast of the shrouds to her side.
        const q = G.colliders[m.name].lower, half = q.length / 2, [a, b] = q[(s > 0 ? 0 : half) + 3], cap = at(m, 0.2, h.lowerHead + 0.1, s * (0.5 * m.scale + 0.08)), foot = rail(a.x, s), low = a.clone().lerp(b, (foot.y + 2.4 - a.y) / (b.y - a.y)).add(V(0, 0, s * -0.12));
        lead(lift, 0.025, [at(m, 0.1, h.lowerHead + 0.1, s * (0.5 * m.scale + 0.01)), Y(0, y.r, s * y.L * 0.48), cap, hole(m, s, 7), b.clone().add(V(0, 0, s * -0.1)), low, foot], [1, 2], big);
      } else if (y.name === 'topsail') lead(lift, 0.022, [at(m, dT, h.topmastHead - 0.1, s * (rt * 0.9)), Y(0, y.r, s * y.L * 0.48), shroud(m, s, 0.75), ...down(m, s, 3)], [1, 2], big);
      else if (y.name === 'topgallant') { const e = at(m, m.dTg - 0.05, h.tgHead - 0.6, s * (m.r.tg + 0.12)); lead(lift, 0.018, [arm, e, shroud(m, s, 0.4), at(m, -h.topLen * 0.15, h.topY + 0.35, s * h.topW * 0.47)]); G.knots.push({ p: e, tag: lift }); } // through a thimble in the shrouds
      else lead(lift, 0.015, [arm, at(m, m.dTg, h.poleHead - 0.1, s * 0.07)]);

      // What hoists the yard, and holds it up.
      const purchase = `${n} ${y.name === 'course' ? 'tie' : 'halyard'}`;
      if (y.name === 'course') {
        const z = s * (rl + 0.05);
        lead(purchase, 0.045, [Y(0, y.r, 0), at(m, y.off, h.topY - 0.95, 0), at(m, dT, h.topY + 0.35, s * 0.42), at(m, 0, h.topY + 1.25, z), at(m, -rl - 0.03, h.topY + 1.25, 0)]); // the slings, round the masthead
        if (m !== Mz) lead(`${n} jeers`, 0.035, [Y(0, y.r, s * 0.72), at(m, 0.12, h.topY - 0.12, s * (rl + 0.3)), Y(-0.05, y.r * 0.9, s * 0.8), at(m, 0.02, h.topY - 0.12, s * (rl + 0.33)), belay(m, s, 4)], [1], 1.5);
      } else if (y.name === 'topsail') {
        // Two ties, one each side, through blocks at the masthead; abaft it a fly-block to each, and its halyards down to a swivel in the after end of the channel;
        // on the mizzen, whose topsail would chafe on them there, to the after part of the trestle-trees and down the mast (Lever's figure 250).
        const top = at(m, dT - 0.05, h.crossY - 0.14, s * (rt + 0.2)), e = G.channelEnd[m.name], foot = m === Mz ? at(m, -rl - 0.2, h.topY + 0.02, s * (rl + 0.1)) : V(e.x + 0.22, e.y + 0.12, s * (halfBreadth(e.x + 0.22, e.y) + 0.95)), run = 1.6 + y.group.position.y - y.yLow, fly = top.clone().lerp(foot, run / top.distanceTo(foot));
        lead(`${n} tie`, 0.032, [Y(0, y.r, s * 0.3), top, fly], [1], big);
        for (const o of [-0.05, 0.05]) lead(purchase, 0.02, [fly.clone().add(V(o, 0, 0)), foot.clone().add(V(o, 0, 0))]);
        if (m === Mz) lead(purchase, 0.02, [foot, ...clear(m, s, 8), belay(m, s, 8)]);
        B.add(fly, foot, 0, big * 1.2); B.add(foot, fly, 0.15, big);
      } else if (s === (y.name === 'topgallant' ? -1 : 1)) {
        // Through a sheave in the mast: the topgallant tie to a block under the top and the bitts, the royal halyard into the top.
        const tg = y.name === 'topgallant', head = at(m, m.dTg, (tg ? h.tgHead - 0.05 : h.poleHead - 0.12), 0), aft = at(m, dT - rt - 0.1, h.crossY + 0.7, s * 0.14);
        lead(`${n} tie`, 0.025, [Y(0, y.r, 0), head]);
        lead(purchase, tg ? 0.022 : 0.016, tg ? [head, aft, ...down(m, s, 0)] : [head, aft, at(m, -h.topLen * 0.36, h.topY + 0.27, s * 0.4)]);
      }
    }
    // The sheets of the sail above, from its clews at the yardarms, in along the yard to the slings, and down.
    const above = { course: 'topsail', topsail: 'topgallant' }[y.name];
    if (above) for (const s of S) {
      const low = y.name === 'course', q = Y(m === F && low ? -0.4 : low ? 0 : -0.2, -y.r - 0.12, s * (low ? 0.75 : 0.55)), i = m === F ? 1 : 0;
      const foot = low && m !== Mz ? [V(MAST_BITTS[i][1], deckY('qd', MAST_BITTS[i][1]) + 0.45, s * 0.62)] : low ? [...clear(m, s, 5), belay(m, s, 5)] : down(m, s, m === Mz ? 7 : 5);
      lead(`${m.name} ${above} sheet`, low ? 0.026 : 0.02, [Y(0, y.r * 0.55, s * y.L * 0.465), Y(0, -y.r - 0.05, s * y.L * 0.46), q, ...foot]);
    }
  }

  // --- the courses: sheets and tacks when set
  const corner = (s, i, o = s.mesh) => { const p = s.geo.attributes.position; return of(o, p.getX(i), p.getY(i), p.getZ(i)); };
  for (const s of sails.square) {
    if (s.kind !== 'course' || !s.mesh.visible) continue;
    const n = s.geo.attributes.position.count, tag = `${s.mastName} course sheet/tack`, fore = s.mastName === 'fore';
    for (const [i, side] of [[n - s.NU, -1], [n - 1, 1]]) {
      const c = corner(s, i), [x, y] = fore ? EYES.foreSheet : EYES.mainSheet, x1 = x + (fore ? -0.8 : 0.8);
      lead(tag, 0.03, [outside(x, y, side), c, outside(x1, y, side, -0.06)], [1], 1.1); // through the side, before the gangway or under the quarterdeck
      if (fore) { // down to the boomkin, in along it, and on the forecastle to a cleat on the cathead
        const [e, h] = [BOOMKIN.end, BOOMKIN.heel].map(([a, b, z]) => V(a, b, side * z)), b = e.clone().lerp(h, 0.045).add(V(0, 0.24, 0)), cx = 25.35, cy = deckY('qd', 25.6) + 0.55;
        R.tag = tag; R.add(c, b, 0.03); G.knots.push({ p: e, tag }); lead(tag, 0.026, [b, V(26.75, railTop(26.8) + 0.16, side * 2.7), V(cx, cy + 0.3, side * (halfBreadth(25.6, cy) - 0.65))]);
      } else { const { x: tx, hi, out } = CHESSTREE; G.knots.push({ p: outside(tx, hi - 0.25, side, out + 0.02), tag }); lead(tag, 0.03, [c, outside(tx, hi - 0.25, side, out + 0.02), outside(tx - 0.4, hi - 0.4, side, -0.06)]); }
    }
  }

  // --- the headsails and staysails: halyard, tack and the lee sheet
  const HOISTS = { foreTopmastStaysail: ['fore topmast stay', F, -1, 6, at(F, F.dTop + 0.1, F.h.crossY + 0.75, -F.r.top - 0.08)], jib: ['jib stay', F, 1, 6, rig.stays['jib stay'][0]], flyingJib: ['flying jib stay', F, 1, 8, at(F, F.dTg + 0.05, F.h.tgHead - 0.05, 0.15)],
    mainTopmastStaysail: ['main topmast stay', Mn, -1, 6, at(Mn, Mn.dTop + 0.1, Mn.h.crossY + 0.75, -Mn.r.top - 0.08)], mizzenStaysail: ['mizzen topmast stay', Mz, -1, 8, at(Mz, Mz.dTop + 0.1, Mz.h.crossY + 0.75, -Mz.r.top - 0.08)] };
  for (const s of sails.stay) {
    if (!s.mesh.visible) continue;
    const c = corner(s, s.NU - 1), [stay, m, side, lane, top] = HOISTS[s.name], lee = Math.sign(c.z) || 1;
    lead(`${s.name} halyard`, 0.02, [corner(s, (s.NV - 1) * s.NU), top, ...down(m, side, lane)], [1], 0.7);
    lead(`${s.name} tack`, 0.02, [corner(s, 0), rig.stays[stay][1]]);
    if (s.name === 'mizzenStaysail') { const [a, b] = G.colliders.mizzen.lower[lee > 0 ? 0 : G.colliders.mizzen.lower.length / 2], p = (f) => a.clone().lerp(b, f).add(V(0, 0, -lee * 0.09)); lead(`${s.name} sheet`, 0.022, [c, p(0.6), p(0.3), rail(a.x, lee)]); } // through a thimble in the shrouds
    else lead(`${s.name} sheet`, 0.025, [c, rail(s.name === 'mainTopmastStaysail' ? c.x + 3 : Math.min(23, c.x - 4), lee)]);
  }

  // --- the spanker's gaff and boom
  R.tag = 'boom topping lift';
  for (const s of S) {
    const lo = of(rig.boom.group, rig.boom.L - 0.3, 0, s * 0.12), hi = at(Mz, 0, Mz.h.lowerHead - 0.55, s * (Mz.r.lower * 0.85 + 0.1)), bow = s === W.lee ? belly + 0.75 : 0.25, p = [lo]; // (the leeward lift lies slack over the belly of the sail)
    for (let k = 1; k <= 8; k++) { const t = k / 8, q = lo.clone().lerp(hi, t); q.z += s * bow * Math.sin(Math.PI * Math.min(1, t * 1.15)); p.push(q); }
    p[8] = hi; lead('boom topping lift', 0.03, [...p, ...down(Mz, s, 4)], [8], 0.8);
    quarter('gaff vang', 0.022, s, outside(...EYES.vang, s));
  }
  lead('spanker sheet', 0.035, [of(rig.boom.group, rig.boom.L - 9, -0.18, 0), ((y) => V(sternX(0, y) + STERN + 0.02, y, 0))(railTop(-31.4) - 0.6)]);
  const jaw = at(Mz, -Mz.r.lower * 0.85 - 0.05, Mz.h.lowerHead - 0.4, 0), cheek = at(Mz, -Mz.r.lower * 0.85 - 0.05, Mz.h.lowerHead - 0.65, 0.16);
  lead('peak halyard', 0.028, [of(rig.gaff.group, rig.gaff.L * 0.72, 0.15, 0), jaw, peak(), cheek, ...down(Mz, 1, 6)], [1, 3], 0.9);
  lead('throat halyard', 0.028, [of(rig.gaff.group, 0.45, 0.18, 0), at(Mz, -Mz.r.lower - 0.2, Mz.h.topY + 0.02, 0)], [1], 0.9);

  // --- the spritsail yard: lifts to the bowsprit cap; braces under the fore top (their standing part too, which Steel has on the collar of the stay: there it would chafe on the course), through its after part and down to the forecastle
  const sy = rig.spritYard, press = 1.3 * W.belly * state['set.course'] * Math.min(1, Math.abs(F.yards.course.group.rotation.y) / 0.6); // braced sharp, the belly of the fore course lies against the weather one
  for (const s of S) {
    const arm = of(sy.group, 0, 0, s * sy.L * 0.48), h = F.h;
    lead('spritsail yard rigging', 0.022, [arm, bs.cap]); G.knots.push({ p: bs.cap, tag: 'spritsail yard rigging', r: 0.02 });
    const rim = (z) => at(F, h.topLen * 0.53, h.topY + 0.17, s * z), bow = s === W.lee ? 0 : press, way = (a, b) => [1, 2, 3, 4, 5].map((k) => a.clone().lerp(b, k / 6).add(V(bow * Math.sin(Math.PI * k / 6) ** 0.7, 0, 0)));
    lead('spritsail brace', 0.02, [rim(0.3), ...way(rim(0.3), arm), arm, ...way(arm, rim(0.45)), rim(0.45), at(F, -h.topLen * 0.3, h.topY - 0.02, s * 1.2), V(FC_AFT + 0.4, deckY('qd', FC_AFT) + 0.05, s * 2.1)], [6, 12, 13], 0.7);
  }

  // --- the studding sails: halyards from the yards they are bent to, tacks from the boom ends, sheets
  for (const s of sails.stun) {
    if (!s.mesh.visible) continue;
    const m = rig.masts[s.mastName], sd = s.side, y = s.yard, N = s.geo.attributes.position.count, mid = corner(s, s.NU >> 1), arm = of(y.group, 0, y.r, sd * y.L * 0.49), tag = `${s.name} halyard`, fore = m === F, out = corner(s, N - 1);
    if (s.kind === 'stunTop') {
      lead(tag, 0.02, [mid, arm, at(m, m.dTop, m.h.topmastHead - 0.15, sd * (m.r.top + 0.07)), shroud(m, sd, 0.5), ...down(m, sd, 8)], [1, 2], 0.7);
      lead(`${s.name} tack`, 0.02, [out, fore ? rail(3.6, sd) : rail(-24.6, sd)]);
    } else if (s.kind === 'stunTg') lead(tag, 0.018, [mid, arm, at(m, m.dTg, m.h.tgHead + 0.25, sd * 0.17), shroud(m, sd, 0.3), at(m, -m.h.topLen * 0.2, m.h.topY + 0.35, sd * m.h.topW * 0.47)], [1, 2], 0.6);
    else {
      const e = of(y.group, y.r * 0.8, y.r * 0.75, sd * (y.L / 2 + 2.4 * m.scale));
      lead(tag, 0.02, [mid, e, at(m, 0.3, m.h.lowerHead + 0.1, sd * (0.5 * m.scale + 0.1)), ...down(m, sd, 8)], [1, 2], 0.7);
      lead(`${s.name} inner halyard`, 0.018, [corner(s, 0), of(y.group, 0, -y.r * 0.5, sd * y.L * 0.42)]);
      lead(`${s.name} sheet`, 0.018, [corner(s, N - s.NU), rail(18.6, sd)]);
      lead(`${s.name} tack`, 0.018, [out, outside(9.8, deckY('upper', 9.8) + 1.7, sd, 0)]);
    }
  }

  // --- the halyards of the colours. G.colours: the line each flag flies on, from its head down.
  // The ensign's from the poop through a small block at the peak (Perrin, British Flags), on the lee side of the spanker; at anchor, on its staff.
  const flies = G.colours = {}, { ensign, jack } = G.staffs ?? {}, x = -28.9;
  const staffed = (tag, q) => { const o = q.r + 0.012, up = V(0, 1, 0), n = V(-1, 0, 0), p = [q.head.clone().addScaledVector(n, o * 0.6).addScaledVector(up, -0.15), q.foot.clone().lerp(q.head, 0.12).addScaledVector(n, o)]; lead(tag, 0.008, p); return p; };
  if (state.gaffEnsign > 0.5) { flies.ensign = quarter('ensign halyard', 0.01, W.lee, rail(x, W.lee), [], 0.4); B.add(flies.ensign[0], flies.ensign[1], 0, 0.4); }
  else if (ensign) flies.ensign = staffed('ensign staff halyard', ensign);
  if (jack && state.jack > 0.5) flies.jack = staffed('jack halyard', jack);
  // The admiral's through the truck at the fore, down abaft the mast and into the top.
  flies.admiral = [at(F, F.dTg - F.r.tg * 0.6, F.h.poleHead - 0.03), at(F, F.dTop - F.r.top - 0.1, F.h.crossY + 0.7, -0.14), at(F, -F.h.topLen * 0.36, F.h.topY + 0.27, -0.4)];
  lead('admiral halyard', 0.01, flies.admiral);
  // The two unions, each hung from a block on the stay, above the heads of the sails that are set there, its tack line made fast at the foot of the stay (assumed).
  if (state.unionStays > 0.5) for (const [k, stay, d] of [['unionFore', 'fore topgallant stay', 5], ['unionMain', 'main topmast stay', 4.5]]) {
    const p = on(stay, d).add(V(0, -0.06, 0)); flies[k] = [p, p.clone().add(V(0, -2.4, 0)), rig.stays[stay][1].clone().add(V(0, -0.06, 0))];
    lead('union halyard', 0.01, flies[k], [0], 0.4);
  }
  R.end(); B.end(); C.end();
}
