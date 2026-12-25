// Is every rope made fast? Each end of each rope must touch something: a timber, a spar, a fitting, a block, a sail, or another rope.
// And something it belongs to: see HOLDS below. Also how each sail is held: its head to the yard, its clews and tacks to a rope or a spar, a staysail's luff to its stay.
// Usage: node tools/moor.mjs [--all] [pose ...]   (--all: list every kind of rope with what its ends are fast to)
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2), all = args.includes('--all'), poses = args.filter((a) => a[0] !== '-');
const STATES = [['sail', -100, 0.6], ['sail', 60, 0.88], ['trafalgar', -160, 0.22], ['action', 90, 0.72], ['anchor', 0, 0.4], ['anchor', 0, 0.4, true]].filter(([p]) => !poses.length || poses.includes(p));
const browser = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });

const look = ([pose, dir, str, boat = false]) => {
  const { ship } = window.__victory, NEAR = 0.05; // metres of daylight allowed between the skin of a rope and what it is fast to
  ship.setPose(pose, true); ship.setWind(dir, str, true); if (boat) ship.hoist.set(true, true); ship.signal.show(boat); ship.update(3, 0.016); ship.update(3.4, 0.016);
  ship.root.updateMatrixWorld(true);
  const V3 = ship.body.position.constructor, M4 = ship.body.matrixWorld.constructor, inv = new M4().copy(ship.body.matrixWorld).invert();
  const G = ship.rigging, sets = { standing: G.standing, running: G.running, 'sail line': G.sailLines, hoist: ship.hoist.ropes, breeching: ship.guns.breeching, 'port tackle': ship.guns.lidRopes, signal: ship.signal.ropes };
  // Ropes as chains of segments: ends that no other segment of the same chain carries on from.
  const segs = [], key = (p) => `${Math.round(p.x * 200)},${Math.round(p.y * 200)},${Math.round(p.z * 200)}`;
  for (const [set, R] of Object.entries(sets)) if (R.mesh.visible) for (const s of R.segs ?? []) segs.push({ a: s[0], b: s[1], tag: s[2] || set, r: s[3], set });
  const kind = (s) => s.tag.includes('reef points'); // (sewn through the sail)
  const count = new Map();
  for (const s of segs) for (const p of [s.a, s.b]) { const k = s.tag + key(p); count.set(k, (count.get(k) || 0) + 1); }
  const ends = [];
  for (const s of segs) for (const [p, q] of [[s.a, s.b], [s.b, s.a]]) if ((count.get(s.tag + key(p)) === 1 || s.set === 'hoist' || s.set === 'signal') && !kind(s)) ends.push({ p, q, s, best: Infinity, on: '', near: new Set() });
  // Where a rope turns: the block or cleat there must itself be fast to something other than that rope.
  for (const k of [...G.fixed ?? [], ...G.knots ?? [], ...ship.guns.knots.map(([p, tag]) => ({ p, tag, r: 0.05 })), ...ship.fittings.knots.filter(([, n]) => !/^(cathead|shank)/.test(n) || ship.fittings.anchors[0].held.visible).map(([p, tag]) => ({ p, tag, r: 0.05 }))]) ends.push({ p: k.p, q: k.p, s: { tag: k.tag, r: k.r ?? 0.12, set: 'block' }, best: Infinity, on: '', near: new Set() });
  // Other ropes.
  const d = new V3(), w = new V3();
  const toSeg = (p, a, b) => { d.subVectors(b, a); const t = Math.min(1, Math.max(0, w.subVectors(p, a).dot(d) / Math.max(1e-9, d.dot(d)))); return w.copy(a).addScaledVector(d, t).distanceTo(p); };
  for (const e of ends) for (const s of segs) {
    if (s === e.s || (s.tag === e.s.tag && s.set !== 'hoist') || kind(s)) continue;
    const m = e.s.r + s.r + 0.5; if (e.p.x < Math.min(s.a.x, s.b.x) - m || e.p.x > Math.max(s.a.x, s.b.x) + m || e.p.y < Math.min(s.a.y, s.b.y) - m || e.p.y > Math.max(s.a.y, s.b.y) + m) continue;
    const g = toSeg(e.p, s.a, s.b) - s.r - e.s.r; if (g < NEAR) e.near.add(`rope: ${s.tag}`); if (g < e.best) { e.best = g; e.on = `rope: ${s.tag}`; }
  }
  // Everything solid, and the sails: the nearest triangle, or being inside a closed body (an odd number of its faces the way out).
  const skip = new Set(Object.values(sets).map((R) => R.mesh)), T = [new V3(), new V3(), new V3()], ab = new V3(), ac = new V3(), ap = new V3(), c = new V3();
  const toTri = (p) => { // Ericson, closest point of a triangle
    const [A, B, C] = T; ab.subVectors(B, A); ac.subVectors(C, A); ap.subVectors(p, A);
    const d1 = ab.dot(ap), d2 = ac.dot(ap); if (d1 <= 0 && d2 <= 0) return p.distanceTo(A);
    ap.subVectors(p, B); const d3 = ab.dot(ap), d4 = ac.dot(ap); if (d3 >= 0 && d4 <= d3) return p.distanceTo(B);
    const vc = d1 * d4 - d3 * d2; if (vc <= 0 && d1 >= 0 && d3 <= 0) return c.copy(A).addScaledVector(ab, d1 / (d1 - d3)).distanceTo(p);
    ap.subVectors(p, C); const d5 = ab.dot(ap), d6 = ac.dot(ap); if (d6 >= 0 && d5 <= d6) return p.distanceTo(C);
    const vb = d5 * d2 - d1 * d6; if (vb <= 0 && d2 >= 0 && d6 <= 0) return c.copy(A).addScaledVector(ac, d2 / (d2 - d6)).distanceTo(p);
    const va = d3 * d6 - d5 * d4; if (va <= 0 && d4 - d3 >= 0 && d5 - d6 >= 0) return c.subVectors(C, B).multiplyScalar((d4 - d3) / (d4 - d3 + d5 - d6)).add(B).distanceTo(p);
    const n = 1 / (va + vb + vc); return c.copy(A).addScaledVector(ab, vb * n).addScaledVector(ac, vc * n).distanceTo(p);
  };
  const crosses = (p) => { // does the way up (a little aslant) from p go through the triangle?
    const D = { x: 0.0123, y: 1, z: 0.0217 }, [A, B, C] = T; ab.subVectors(B, A); ac.subVectors(C, A);
    const hx = D.y * ac.z - D.z * ac.y, hy = D.z * ac.x - D.x * ac.z, hz = D.x * ac.y - D.y * ac.x, det = ab.x * hx + ab.y * hy + ab.z * hz; if (Math.abs(det) < 1e-12) return false;
    ap.subVectors(p, A); const u = (ap.x * hx + ap.y * hy + ap.z * hz) / det; if (u < 0 || u > 1) return false;
    const qx = ap.y * ab.z - ap.z * ab.y, qy = ap.z * ab.x - ap.x * ab.z, qz = ap.x * ab.y - ap.y * ab.x, v = (D.x * qx + D.y * qy + D.z * qz) / det; if (v < 0 || u + v > 1) return false;
    return (ac.x * qx + ac.y * qy + ac.z * qz) / det > 0;
  };
  const sails = [...ship.sails.square, ...ship.sails.stay, ship.sails.spanker, ...ship.sails.stun], nameOf = new Map(sails.map((s) => [s.mesh, `sail: ${s.name}`]));
  const shown = (o) => { for (; o; o = o.parent) if (!o.visible) return false; return true; };
  const im = new M4(), box = new (ship.rig.group.children[0].children[0].geometry.boundingBox?.constructor ?? Object)();
  ship.body.traverse((o) => {
    // (Not a block, which hangs by a rope itself; nor what gives way or is not always there: hammocks, canvas, people, coils of rope.)
    if (!o.isMesh || skip.has(o) || o === G.blocks.mesh || o === ship.hoist.blocks.mesh || o === ship.guns.lidBlocks.mesh || /^rope_(stopper|lashings)$/.test(o.name) || (!shown(o) && !/^gun_/.test(o.name)) /* (not drawn while the ports are shut) */ || /flag|smoke|glass|hammocks|nettings|^[mw]_|coil|gull|dolphin|_furl/.test(`${o.name} ${o.geometry.name}`)) return;
    const g = o.geometry, pos = g.attributes.position; if (!pos) return;
    if (!g.boundingBox || nameOf.has(o)) g.computeBoundingBox();
    const base = new M4().multiplyMatrices(inv, o.matrixWorld), n = o.isInstancedMesh ? o.count : 1, idx = g.index?.array, N = idx ? idx.length : pos.count, closed = !nameOf.has(o);
    for (let i = 0; i < n; i++) {
      const M = base.clone(); if (o.isInstancedMesh) { o.getMatrixAt(i, im); M.multiply(im); }
      const b = g.boundingBox.clone().applyMatrix4(M).expandByScalar(0.6), near = ends.filter((e) => b.containsPoint(e.p)); if (!near.length) continue;
      const pts = new Float32Array(pos.count * 3), v = new V3(); for (let k = 0; k < pos.count; k++) { v.fromBufferAttribute(pos, k).applyMatrix4(M); pts[k * 3] = v.x; pts[k * 3 + 1] = v.y; pts[k * 3 + 2] = v.z; }
      const own = o.name || nameOf.get(o) || o.userData.model || g.name || (o.isInstancedMesh ? 'fitting' : 'part');
      const hit = near.map(() => [Infinity, 0]);
      for (let k = 0; k < N; k += 3) {
        for (let q = 0; q < 3; q++) { const m = (idx ? idx[k + q] : k + q) * 3; T[q].set(pts[m], pts[m + 1], pts[m + 2]); }
        const x0 = Math.min(T[0].x, T[1].x, T[2].x), x1 = Math.max(T[0].x, T[1].x, T[2].x), z0 = Math.min(T[0].z, T[1].z, T[2].z), z1 = Math.max(T[0].z, T[1].z, T[2].z), y0 = Math.min(T[0].y, T[1].y, T[2].y), y1 = Math.max(T[0].y, T[1].y, T[2].y);
        near.forEach((e, j) => {
          const p = e.p; if (p.y > y1 + 0.6) return;
          if (p.x > x0 - 0.6 && p.x < x1 + 0.6 && p.z > z0 - 0.6 && p.z < z1 + 0.6 && p.y > y0 - 0.6) { const h = toTri(p); if (h < hit[j][0]) hit[j][0] = h; } // (not a number, for a triangle without area)
          if (closed && crosses(p)) hit[j][1]++;
        });
      }
      near.forEach((e, j) => { const gap = hit[j][1] % 2 && hit[j][0] < 0.6 ? -1 : hit[j][0] - e.s.r; if (gap < NEAR) e.near.add(nameOf.get(o) || own); if (gap < e.best) { e.best = gap; e.on = nameOf.get(o) || own; } });
    }
  });
  // The corners of the sails: distance to the nearest rope or spar that holds them.
  const loose = [], yardsOf = Object.values(ship.rig.masts).flatMap((m) => Object.values(m.yards)).concat(ship.rig.spritYard);
  const spars = yardsOf.filter((y) => y.group.visible).map((y) => { const t = new M4().multiplyMatrices(inv, y.group.matrixWorld); return { a: new V3(0, 0, -y.L / 2).applyMatrix4(t), b: new V3(0, 0, y.L / 2).applyMatrix4(t), r: y.r, tag: 'yard' }; });
  for (const k of ['gaff', 'boom']) { const t = new M4().multiplyMatrices(inv, ship.rig[k].group.matrixWorld); spars.push({ a: new V3(0, 0, 0).applyMatrix4(t), b: new V3(ship.rig[k].L, 0, 0).applyMatrix4(t), r: 0.24, tag: k }); }
  for (const y of yardsOf) if (['fore', 'main'].includes(y.mast?.name) && ['course', 'topsail'].includes(y.name)) for (const s of [1, -1]) { const t = new M4().multiplyMatrices(inv, y.group.matrixWorld), z = s * (y.L * 0.5 + 2.6 * y.mast.scale); spars.push({ a: new V3(y.r * 0.8, y.r * 0.75, s * y.L * 0.2).applyMatrix4(t), b: new V3(y.r * 0.8, y.r * 0.75, z).applyMatrix4(t), r: 0.09, tag: 'studding-sail boom' }); }
  for (const s of ship.sails.stun) for (const q of [s.boom, s.headYard]) if (q?.visible) { const t = new M4().multiplyMatrices(inv, q.matrixWorld); spars.push({ a: new V3(0, 0, 0).applyMatrix4(t), b: new V3(1, 0, 0).applyMatrix4(t), r: 0.1, tag: 'boom' }); }
  for (const s of sails) {
    if (!s.mesh.visible) continue;
    const P = s.mesh.geometry.attributes.position, t = new M4().multiplyMatrices(inv, s.mesh.matrixWorld), n = P.count;
    [['first', 0], ['second', s.NU - 1], ['third', n - s.NU], ['fourth', n - 1]].forEach(([c, k]) => {
      const p = new V3().fromBufferAttribute(P, k).applyMatrix4(t); let best = Infinity, on = '';
      for (const q of [...spars, ...segs.filter((q) => !q.tag.includes('bolt rope'))]) { const g = toSeg(p, q.a, q.b) - q.r; if (g < best) { best = g; on = q.tag; } }
      loose.push({ sail: s.name, c, best, on });
    });
  }
  return { ends: ends.map((e) => ({ tag: e.s.tag, set: e.s.set, best: e.best, on: e.on, near: [...e.near], p: e.p.toArray().map((q) => +q.toFixed(2)) })), corners: loose, full: G.running.n >= G.running.capacity || G.standing.n >= G.standing.capacity || G.sailLines.n >= G.sailLines.capacity || G.blocks.n >= G.blocks.capacity, near: NEAR };
};

// Where each belongs, after Steel's Art of Rigging (1806) and Lever's Sheet Anchor: a rope whose ends or blocks are fast to none of these is wrong,
// and each of the places named must hold one of its ends. (| parts what will do as well.)
const HOLDS = [
  [/^(fore|main) lower shroud$/, 'rig_deadeye', 'mast_$1'], [/^mizzen lower shroud$/, 'rig_deadeye', 'mast_mizzen'], [/^(\w+) futtock shroud$/, 'rig_deadeye|mast_$1', 'rope: $1 (futtock stave|lower shroud)'],
  [/^(\w+) topmast shroud$/, 'rig_deadeye', 'mast_$1'], [/^(\w+) backstay$/, 'rig_deadeye', 'mast_$1'], [/^(\w+) topgallant shroud$/, 'mast_$1', 'rig_deadeye|rope: $1 topmast shroud'],
  [/^fore (preventer )?stay$/, 'mast_fore', 'bowsprit'], [/^main (preventer )?stay$/, 'mast_main', 'rig_deadeye'], [/^mizzen stay$/, 'mast_mizzen', 'rope: stay collar'],
  [/^fore topmast stay$/, 'mast_fore', 'channels'], [/^fore topmast stay fall$/, 'channels', 'rope: fore topmast stay', 'eyebolts'], [/^(jib|flying jib|fore topgallant|fore royal) stay$/, 'mast_fore', 'bowsprit'],
  [/^main (topmast|topgallant|royal) stay$/, 'mast_main', 'mast_fore|rope: stay collar'], [/^mizzen (topmast|topgallant) stay$/, 'mast_mizzen', 'mast_main|rope: stay collar'],
  [/^bobstay$/, 'bowsprit', 'hull_head'], [/^bowsprit shroud$/, 'bowsprit', 'hull_head|wales|planking'], [/^martingale stay$/, 'bowsprit'], [/^martingale back rope$/, 'bowsprit', 'hull_head'],
  [/^fore course brace$/, 'yard_fore_course', 'rope: main stay', 'mast_main', 'mast_bitts'], [/^fore topsail brace$/, 'yard_fore_topsail', 'rope: main stay', 'deck_qd'], [/^fore topgallant brace$/, 'yard_fore_topgallant', 'rope: main topmast stay', 'rope: main topmast shroud', 'fife_rail'], [/^fore royal brace$/, 'yard_fore_royal', 'mast_main', 'fife_rail'],
  [/^main course brace$/, 'yard_main_course', 'eyebolts', 'hull_trim', 'cleats'], [/^main topsail brace$/, 'yard_main_topsail', 'rope: mizzen stay', 'mast_mizzen', 'cleats'], [/^main topgallant brace$/, 'yard_main_topgallant', 'rope: mizzen topmast stay', 'rope: mizzen topmast shroud', 'cleats'], [/^main royal brace$/, 'yard_main_royal', 'mast_mizzen', 'cleats'],
  [/^mizzen course brace$/, 'yard_mizzen_course', 'rope: main lower shroud'], [/^mizzen (topsail|topgallant|royal) brace$/, 'yard_mizzen_$1', 'gaff', 'cleats'],
  [/^(\w+) course lift$/, 'yard_$1_course', 'mast_$1', 'cleats'], [/^(\w+) topsail lift$/, 'yard_$1_topsail', 'mast_$1', 'rope: $1 topmast shroud', 'fife_rail|cleats'], [/^(\w+) topgallant lift$/, 'yard_$1_topgallant', 'mast_$1|rope: $1 topgallant shroud|rope: $1 backstay', 'rig_deadeye'], [/^(\w+) royal lift$/, 'yard_$1_royal', 'mast_$1'],
  [/^(\w+) course tie$/, 'yard_$1_course', 'mast_$1'], [/^(\w+) course jeers$/, 'yard_$1_course', 'mast_$1', 'fife_rail'], [/^(\w+) (topsail|topgallant|royal) tie$/, 'yard_$1_$2', 'mast_$1|rope: $1 (backstay|topmast shroud)', 'rope: $1 $2 halyard'], [/^(fore|main) topsail halyard$/, 'rope: $1 topsail tie', 'channels'], [/^mizzen topsail halyard$/, 'rope: mizzen topsail tie', 'mast_mizzen', 'cleats'],
  [/^(fore|main) topgallant halyard$/, 'mast_$1', 'fife_rail'], [/^mizzen topgallant halyard$/, 'mast_mizzen', 'cleats'], [/^(\w+) royal halyard$/, 'mast_$1'], [/^(fore|main) topsail sheet$/, 'yard_$1_course', 'mast_bitts'], [/^mizzen topsail sheet$/, 'yard_mizzen_course', 'cleats'], [/^(\w+) topgallant sheet$/, 'yard_$1_topsail', 'fife_rail|cleats'],
  [/^fore course sheet\/tack$/, 'sail: fore-course|rope: fore-course', 'eyebolts', 'planking', 'boomkins', 'hull_head'], [/^main course sheet\/tack$/, 'sail: main-course|rope: main-course', 'eyebolts', 'planking', 'channels'],
  [/^(foreTopmastStaysail|jib|flyingJib|mainTopmastStaysail|mizzenStaysail) halyard$/, 'sail: $1|rope: $1', 'mast_|rope: jib stay', 'fife_rail|cleats'], [/^(\w*[sS]taysail|jib|flyingJib) sheet$/, 'sail: $1|rope: $1', 'cleats'], [/^(\w*[sS]taysail|jib|flyingJib) tack$/, 'rope: $1|sail: $1', 'rope: (fore|main|mizzen|jib|flying)[ \\w]* stay|bowsprit'],
  [/^boom topping lift$/, 'boom', 'mast_mizzen', 'cleats'], [/^gaff vang$/, 'gaff', 'eyebolts'], [/^peak halyard$/, 'gaff', 'mast_mizzen', 'cleats'], [/^throat halyard$/, 'gaff', 'mast_mizzen'], [/^spanker sheet$/, 'boom', 'stern|hull_|staff'],
  [/^ensign halyard$/, 'gaff', 'cleats'], [/^ensign staff halyard$/, 'staff'], [/^jack halyard$/, 'staff'], [/^admiral halyard$/, 'mast_fore'], [/^union halyard$/, 'rope: (fore topgallant|main topmast) stay', 'bowsprit|mast_fore'],
  [/^spritsail yard rigging$/, 'yard_sprit', 'bowsprit'], [/^spritsail brace$/, 'yard_sprit', 'mast_fore', 'deck_qd'], [/topmast-stunsail halyard$/, 'stunsail_yard', 'yard_', 'mast_', 'fife_rail'], [/topgallant-stunsail halyard$/, 'stunsail_yard', 'yard_', 'mast_', 'rig_deadeye'], [/lower-stunsail halyard$/, 'stunsail_yard', 'yard_', 'mast_', 'fife_rail'],
  [/^(.*stunsail) inner halyard$/, 'sail: $1|stunsail_yard', 'yard_'], [/^(.*stunsail) sheet$/, 'sail: $1', 'cleats'], [/topmast-stunsail tack$/, 'yard_', 'cleats'], [/^(.*lower-stunsail) tack$/, 'sail: $1', 'planking'],
  [/^main topmast stay fall$/, 'rope: main topmast stay|mast_fore', 'deck_qd'], [/^main (topgallant|royal) stay fall$/, 'rope: main $1 stay|mast_fore'], [/^mizzen stay fall$/, 'rope: mizzen stay|mast_main', 'deck_qd'], [/^mizzen topmast stay fall$/, 'rope: mizzen topmast stay', 'rope: stay collar'],
  [/^boat fall$/, 'davit', 'boat_cutter'], [/^davit guy$/, 'hull_trim|bulwark'], [/^cathead stopper$/, 'hull_head', 'anchor'], [/^shank painter$/, 'planking', 'anchor'], [/^anchor lashing$/, 'anchor', 'planking|hull_trim|wales|linings'],
  [/^breeching$/, '[pP]lanking|bulwark|hull_ports', 'gun_'], [/^port tackle$/, 'lid_|innerPlanking|bulwark|hull_ports', 'beam|frame|knee|clamp|deck_|waist'], [/^signal$/, 'mast_mizzen', 'hull_trim'], [/^hoist$/, 'boat_pinnace_out', 'mast_|yard_|rope: hoist'], [/^windsail line$/, 'windsail_head', 'rope: main stay'],
  [/ (bolt rope|ratline|lanyard|futtock stave|buntline|leechline|clewline|brail)$|^(stay collar|fore topmast stay fall)$/, '.'], // (round the sails, between shrouds: the first test is enough)
].map(([re, ...w]) => [re, w]);

const run = async (state) => {
  const page = await browser.newPage({ viewport: { width: 320, height: 180 } });
  const broken = new Promise((_, no) => { page.on('pageerror', (e) => no(e)); page.on('console', (m) => { if (m.type() === 'error' && !m.text().includes('X4122')) no(new Error(m.text().slice(0, 600))); }); });
  await page.goto(`${pathToFileURL(resolve('index.html')).href}?shot=1&ui=0&t=12&quality=low&pose=${state[0]}`);
  await Promise.race([page.waitForFunction(() => window.__ready === true, null, { timeout: 60000 }), broken]);
  const r = await page.evaluate(look, state); await page.close(); return r;
};
const jobs = STATES.map((s, i) => [s, i]), got = [];
await Promise.all([0, 1, 2].map(async () => { while (jobs.length) { const [s, i] = jobs.shift(); got[i] = await run(s); } }));
await browser.close();

let bad = 0; const unruled = new Set(); const lines = new Map(), kinds = new Map();
got.forEach((r, i) => {
  const at = STATES[i].join(' ');
  if (r.full) { bad++; console.log(`${at}: too many ropes for their buffer, some are left out`); }
  for (const e of r.ends) {
    if (!kinds.has(e.tag)) kinds.set(e.tag, new Map()); kinds.get(e.tag).set(e.on, (kinds.get(e.tag).get(e.on) || 0) + 1);
    if (e.best <= r.near) continue;
    bad++; const k = `${e.tag}: an end ${e.best === Infinity ? 'over 0.6' : e.best.toFixed(2)} m from anything${e.on ? ` (nearest ${e.on})` : ''}`; if (!lines.has(k)) lines.set(k, []); lines.get(k).push(`${at} at ${e.p.join(', ')}`);
  }
  const tags = new Map(); for (const e of r.ends) { if (!tags.has(e.tag)) tags.set(e.tag, []); tags.get(e.tag).push(e); }
  for (const [tag, list] of tags) {
    const rule = HOLDS.find(([re]) => re.test(tag)); if (!rule) { if (!unruled.has(tag)) bad++; unruled.add(tag); continue; }
    const m = tag.match(rule[0]), want = rule[1].map((w) => new RegExp(w.replace(/\$(\d)/g, (_, d) => m[d] ?? '')));
    const miss = want.filter((w) => !list.some((e) => e.near.some((n) => w.test(n)))), stray = list.filter((e) => e.set !== 'block' && !e.near.some((n) => want.some((w) => w.test(n))));
    for (const w of miss) { bad++; const k = `${tag}: nothing of it is fast to ${w.source}`; if (!lines.has(k)) lines.set(k, []); lines.get(k).push(at); }
    for (const e of stray) if (e.best <= r.near) { bad++; const k = `${tag}: an end is fast to ${e.near.join(', ')}, where it does not belong`; if (!lines.has(k)) lines.set(k, []); lines.get(k).push(`${at} at ${e.p.join(', ')}`); }
  }
  for (const c of r.corners) if (c.best > 0.3) { bad++; const k = `sail ${c.sail}: its ${c.c} corner ${c.best.toFixed(1)} m from any rope or spar (nearest ${c.on})`; if (!lines.has(k)) lines.set(k, []); lines.get(k).push(at); }
});
console.log(`${got.reduce((n, r) => n + r.ends.length, 0)} rope ends and ${got.reduce((n, r) => n + r.corners.length, 0)} corners of sails in ${got.length} states: ${bad} not made fast, or in the wrong place`);
for (const [k, v] of lines) console.log(`  ${v.length}x  ${k}\n      e.g. ${v[0]}`);
if (unruled.size) console.log(`  no rule for where these belong: ${[...unruled].sort().join(', ')}`);
if (all) for (const [k, m] of [...kinds].sort()) console.log(`${k}: ${[...m].sort((a, b) => b[1] - a[1]).map(([n, c]) => `${n} ${c}`).join(', ')}`);
process.exit(bad ? 1 : 0);
