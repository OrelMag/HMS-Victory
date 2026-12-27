// Can the player get everywhere? Plays it: from the quarterdeck, in the first person, with the keys and the turning of his head alone
// (forward, run, jump, crouch), to every room, every place in the open and every patch of floor of a square metre or more.
// It first finds a way over what he can stand on (src/ground.js), then walks it with the game's own movement, and fails on
// whatever he does not reach. usage: node tools/reach.mjs [anchor|night|sail|action ...]   (none named: all, side by side)
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Shut in on purpose: nobody goes there. [deck, x, z, why]
const SEALED = [['hold', -2.5, 0, 'the well, boarded up all round the foot of the mainmast'], ['hold', 24.3, 0, 'the lamp room of the magazine, entered by a way of its own that is not shown'], ...[4.1, -4.1].map((z) => ['hold', 17.8, z, 'the wing of the magazine, between its wall and the side of the ship'])];
const named = process.argv.slice(2), poses = named.length ? named : ['anchor', 'night', 'sail', 'action'];
const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
let failed = 0;
await Promise.all(poses.map(async (pose) => {
  const p = await b.newPage({ viewport: { width: 320, height: 180 } }), lines = [], say = (ok, t) => { if (!ok) failed++; lines.push(`${ok ? 'PASS' : 'FAIL'}  ${pose}: ${t}`); };
  p.on('pageerror', (e) => say(false, `page error: ${e.message}`));
  await p.goto(`${pathToFileURL(resolve('index.html')).href}?quality=low&ui=0&t=12&pose=${pose === 'night' ? 'anchor' : pose}${pose === 'night' ? '&time=night' : ''}&mode=first`);
  await p.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
  const r = await p.evaluate(({ SEALED }) => {
    const { ship, iso, ROOMS, PLACES } = window.__victory, s = iso.sailor, M = s.map, NX = 640, NZ = 172, X0 = -32, Z0 = -8.6, C = 0.1;
    window.requestAnimationFrame = () => 0; // the test keeps the time from here
    const X = (c) => X0 + (c % NX + 0.5) * C, Z = (c) => Z0 + (Math.floor(c / NX) + 0.5) * C, levels = Object.keys(M.grids), size = NX * NZ;
    Object.assign(s, { level: 'qd', x: -9.5, z: 2.4, climb: null, crouch: false }); M.sync(ship); s.settle();

    // The way everywhere, cheapest first: from cell to cell, stepping (1), jumping (a good deal more), crouching, and by the ladders.
    const near = Object.fromEntries(levels.map((l) => [l, new Float32Array(size).fill(Infinity)])), from = {}, high = {}, how = {}, id = (l, c) => levels.indexOf(l) * size + c;
    for (const l of levels) { from[l] = new Int32Array(size).fill(-1); high[l] = new Float32Array(size); how[l] = new Uint8Array(size); }
    const bins = [], push = (d, l, c, y, f, h) => { if (d >= near[l][c] - 1e-6) return; near[l][c] = d; from[l][c] = f; high[l][c] = y; how[l][c] = h; (bins[Math.floor(d * 4)] ??= []).push([d, l, c]); };
    push(0, 'qd', M.cell(s.x, s.z), s.y, -1, 0);
    const ends = M.portals.flatMap((q, i) => [{ i, l: q.lo, e: q.foot, L: q.hi, E: q.top }, { i, l: q.hi, e: q.top, L: q.lo, E: q.foot }]).map((q) => ({ ...q, c: M.cell(q.e.x, q.e.z), C: M.cell(q.E.x, q.E.z) }));
    const ladderside = Object.fromEntries(levels.map((l) => [l, new Uint8Array(size).map((_, c) => (ends.some((q) => q.l === l && Math.hypot(q.e.x - X(c), q.e.z - Z(c)) < 0.65) ? 1 : 0))]));
    const at = (l, c, reach, low) => s.can(l, X(c), Z(c), reach, low);
    for (let b = 0; b < bins.length; b++) for (let k = 0; k < (bins[b]?.length ?? 0); k++) {
      const [d, l, c] = bins[b][k]; if (d > near[l][c]) continue; const y = high[l][c];
      for (const q of ends) if (q.l === l && q.c === c) push(d + 60, q.L, q.C, s.can(q.L, X(q.C), Z(q.C), -99, false) ?? 0, id(l, c), 4);
      for (const e of [1, -1, NX, -NX]) {
        const n = c + e; if (n < 0 || n >= size || !M.open[l][n]) continue;
        const shy = (M.grids[l][n] ? 0 : 3) + (ladderside[l][n] ? 8 : 0); // (he keeps off the walls, and does not brush by a ladder: it would take him up)
        const walk = at(l, n, y + 0.3, false); if (walk != null) { push(d + 1 + shy + (walk < y - 0.35 ? 4 : 0), l, n, walk, id(l, c), 0); continue; }
        const duck = at(l, n, y + 0.3, true); if (duck != null) { push(d + 4 + shy, l, n, duck, id(l, c), 1); continue; }
        const up = at(l, n, y + 1.12, false); if (up != null) push(d + 25 + shy, l, n, up, id(l, c), 2);
      }
    }
    const route = (l, c) => { const out = []; let i = id(l, c); while (i >= 0) { const L = levels[Math.floor(i / size)], q = i % size; const e = ends.find((f) => f.l === L && f.c === q)?.e; out.unshift({ l: L, c: q, x: e?.x ?? X(q), z: e?.z ?? Z(q), y: high[L][q], how: how[L][q] }); i = from[L][q]; } return out; };

    // Walking it, a thirtieth of a second at a time, with the keys.
    let steps = 0, metres = 0, jumps = 0, ducks = 0, climbs = 0; const K = iso.keys, press = (k, on) => (on ? K.add(k) : K.delete(k));
    const tick = () => { const x = s.x, z = s.z; iso.update(1 / 30); steps++; metres += Math.hypot(s.x - x, s.z - z); };
    const go = (way) => {
      let i = 0, stuck = 0, best = 1e9; const end = way.length - 1;
      while (steps < 4e5) {
        if (s.climb) { climbs++; press('KeyW', false); while (s.climb) tick(); while (i < end && way[i].l !== s.level) i++; best = 1e9; stuck = 0; continue; }
        const w = way[i], d = Math.hypot(w.x - s.x, w.z - s.z), next = way[i + 1];
        if (d < best - 0.02) { best = d; stuck = 0; } else if (++stuck > 75) { press('KeyW', false); return `stuck at ${s.level} ${s.x.toFixed(1)}, ${s.z.toFixed(1)}, ${(s.y - s.floorY()).toFixed(2)} up, bound for ${w.x.toFixed(1)}, ${w.z.toFixed(1)}, ${(w.y - s.floorY('' + w.l, w.x, w.z)).toFixed(2)} up`; }
        // At a ladder: into it.
        if (next && next.how === 4) { if (d < 0.12 && s.grounded || stuck > 20) { const q = ends.find((f) => f.l === w.l && f.c === w.c && f.L === next.l), P = M.portals[q.i], t = q.e === P.foot ? P.upDir : P.downDir; s.lastPortal = stuck > 20 ? null : s.lastPortal; iso.gaze.h = Math.atan2(-t.z, t.x); press('KeyW', true); press('ShiftLeft', false); tick(); continue; } }
        else if (d < 0.09 && (Math.abs(s.y - w.y) < 0.35 || (s.y > w.y && i < end))) { if (i === end) { press('KeyW', false); return null; } i++; best = 1e9; stuck = 0; continue; }
        const ahead = way.slice(i, i + 5), low = ahead.some((q) => q.how === 1) || way.slice(Math.max(0, i - 4), i).some((q) => q.how === 1);
        if (low !== s.crouch) { s.setCrouch(low); ducks += low; }
        if (s.grounded && w.y > s.y + 0.3 && d < 0.4) { s.jump(); jumps++; }
        iso.gaze.h = Math.atan2(-(w.z - s.z), w.x - s.x); press('KeyW', true); press('ShiftLeft', !low && ahead.every((q) => q.how === 0) && way.length - i > 8);
        tick();
      }
      return 'out of time';
    };

    // Where to go: a spot in every room and place, and in every patch that stepping alone does not reach.
    const goals = [], none = [], close = (l, x, z, R) => { let c0 = -1, d0 = R; for (let c = 0; c < size; c++) if (near[l][c] < Infinity) { const d = Math.hypot(X(c) - x, Z(c) - z); if (d < d0) { d0 = d; c0 = c; } } return c0; };
    for (const r of ROOMS) {
      const mx = (r.x0 + r.x1) / 2, mz = (r.z0 + r.z1) / 2, seal = SEALED.some(([l, x, z]) => l === r.deck && x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1);
      const c = close(r.deck, mx, mz, 9), inside = c >= 0 && X(c) > r.x0 && X(c) < r.x1 && Z(c) > r.z0 && Z(c) < r.z1, by = c >= 0 && Math.max(r.x0 - X(c), X(c) - r.x1, r.z0 - Z(c), Z(c) - r.z1) < 0.9;
      if (seal) continue; if (r.obj ? by : inside) goals.push({ name: r.name, l: r.deck, c }); else none.push(r.name);
    }
    for (const q of PLACES) { const c = close(q.deck, q.at[0], q.at[2], q.name.includes('boats') ? 6 : 1.6); if (c >= 0) goals.push({ name: q.name, l: q.deck, c }); else none.push(q.name); }
    let floor = 0, got = 0; const shut = [];
    for (const l of levels) { // patches: floor clear enough to stand on, that hangs together
      const seen = new Uint8Array(size);
      for (let s0 = 0; s0 < size; s0++) {
        if (seen[s0] || !M.grids[l][s0]) continue; const q = [s0]; seen[s0] = 1; for (let k = 0; k < q.length; k++) for (const e of [1, -1, NX, -NX]) { const n = q[k] + e; if (M.grids[l][n] && !seen[n]) { seen[n] = 1; q.push(n); } }
        const has = q.filter((c) => near[l][c] < Infinity), sealed = SEALED.some(([L, x, z]) => L === l && q.some((c) => Math.hypot(X(c) - x, Z(c) - z) < 2)); if (sealed) continue;
        floor += q.length; got += has.length; if (q.length < 100) continue;
        const mx = q.reduce((a, c) => a + X(c), 0) / q.length, mz = q.reduce((a, c) => a + Z(c), 0) / q.length, name = `${(q.length / 100).toFixed(1)} m2 of ${l} about ${mx.toFixed(1)}, ${mz.toFixed(1)}`;
        if (!has.length) shut.push(name); else goals.push({ name, l, c: ((a) => (a.length ? a : has))(has.filter((c) => !ladderside[l][c])) /* (not at the head of a ladder: it would take him off) */.reduce((a, c) => (Math.hypot(X(c) - mx, Z(c) - mz) < Math.hypot(X(a) - mx, Z(a) - mz) ? c : a)) });
      }
    }
    // To each from the quarterdeck: he is stood back there every time, so that one failure does not spoil the next.
    const bad = []; for (const g of goals) { Object.assign(s, { level: 'qd', x: -9.5, z: 2.4, climb: null, crouch: false, lastPortal: null }); iso.facing = null; s.settle(); K.clear(); const e = go(route(g.l, g.c)); if (e) bad.push(`${g.name}: ${e}`); }
    return { goals: goals.length, none, shut, bad, share: got / floor, metres, jumps, ducks, climbs, steps, sick: { h: iso.gaze.h } };
  }, { SEALED });
  say(!r.none.length, r.none.length ? `no way to: ${r.none.join('; ')}` : 'a way to every room and every place');
  say(!r.shut.length, r.shut.length ? `floor cut off: ${r.shut.join('; ')}` : `no patch of floor over a square metre is cut off (${(r.share * 100).toFixed(1)}% of all clear floor in reach)`);
  say(!r.bad.length, `${r.goals - r.bad.length} of ${r.goals} walked to with the keys: ${(r.metres / 1000).toFixed(1)} km, ${r.climbs} ladders, ${r.jumps} jumps, ${r.ducks} times crouching${r.bad.length ? `\n      ${r.bad.join('\n      ')}` : ''}`);
  console.log(lines.join('\n')); await p.close();
}));
for (const [l, , , why] of SEALED) console.log(`      left out, on purpose: ${why} (${l})`);
await b.close();
process.exit(failed ? 1 : 0);
