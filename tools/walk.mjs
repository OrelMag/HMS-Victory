// Scripted walk test for the sailor: ladders up and down, deck breaks, collisions.
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 800, height: 450 } });
p.on('pageerror', (e) => console.log('pageerror:', e.message));
await p.goto(pathToFileURL(resolve('index.html')).href + '?shot=1&ui=0&t=12&pose=anchor&mode=sailor');
await p.waitForFunction(() => window.__ready === true, null, { timeout: 60000 });
const out = await p.evaluate(() => {
  const { ship, iso } = window.__victory;
  const s = iso.sailor;
  const log = [];
  const at = (level, x, z) => { s.level = level; s.x = x; s.z = z; s.climb = null; s.lastPortal = null; s.target = null; };
  const walk = (mx, mz, secs) => { for (let t = 0; t < secs; t += 1 / 30) s.update(1 / 30, { x: mx, z: mz }, false, ship); };
  const report = (name, wantLevel) => {
    const ok = !wantLevel || s.level === wantLevel;
    log.push(`${ok ? 'PASS' : 'FAIL'}  ${name}: level=${s.level} x=${s.x.toFixed(2)} z=${s.z.toFixed(2)}`);
  };
  // 1. Up the main ladderway from the middle deck to the upper deck.
  at('middle', 3.55, -1.9); log.push(`start free: ${s.map.free('middle', 3.55, -1.9)}`);
  walk(0, 1, 4.6); report('middle -> upper by main ladderway', 'upper');
  // 2. Step away, then walk back into the opening to go down again.
  walk(0, 1, 0.8); walk(0, -1, 5.4); report('upper -> middle back down', 'middle');
  // 3. Companion ladder from the waist up to the quarterdeck.
  at('upper', 2.7, 2.6); walk(-1, 0, 4.5); report('waist -> quarterdeck by companion', 'qd');
  // 4. Quarterdeck aft to the poop ladder, up to the poop.
  at('qd', -13.0, 3.4); walk(-1, 0, 4.5); report('quarterdeck -> poop', 'poop');
  // 5. Collision: walk into a gun on the lower deck; must stop short of the side.
  at('lower', -9.0, 2.0); walk(0, 1, 4); report(`stopped by gun/side (z<6)`, s.z < 6 ? 'lower' : 'X');
  // 6. Doorway: from Nelson's dining cabin aft into the great cabin through the bulkhead door.
  at('upper', -23.0, 0.0); walk(-1, 0, 4); report('through doorway into the great cabin (x<-23.8)', s.x < -23.8 ? 'upper' : 'X');
  // 7a. Out through the ship's side into the quarter galleries, by all four doors.
  for (const l of ['upper', 'middle']) for (const e of [1, -1]) { at(l, -24.55, e * 5.9); walk(0, e, 2.5); report(`${l} deck, ${e > 0 ? 'starboard' : 'larboard'} quarter gallery (|z|>7.2)`, Math.abs(s.z) > 7.2 ? l : 'X'); }
  // 7b. Every door opens for him before he reaches it, from either side, and shuts when he has gone.
  { const { doors } = window.__victory; let bad = [], low = 9; const run = (secs, who) => { for (let t = 0; t < secs; t += 1 / 30) doors.update(1 / 30, who); };
    s.map.sync(ship); run(3, []);
    for (const d of doors.list) for (const w of [1, -1]) {
      const from = (r) => [{ level: d.level, x: d.mid.x + d.n.x * r * w, z: d.mid.z + d.n.z * r * w }]; run(0.8, from(1.1)); // walking pace covers the last metre in 0.7 s
      const open = Math.abs(d.turn); low = Math.min(low, open); run(3, []);
      if (open < 0.9 || d.turn !== 0) bad.push(`${d.level} ${d.mid.x.toFixed(1)},${d.mid.z.toFixed(1)} ${w > 0 ? '+' : '-'} opens ${(open * 57.3).toFixed(0)} deg`);
    }
    log.push(`${bad.length || doors.list.length !== 41 ? 'FAIL' : 'PASS'}  ${doors.list.length} doors open for him both ways (the least ${(low * 57.3).toFixed(0)} deg) and shut again${bad.length ? ': ' + bad.join('; ') : ''}`); }
  // 8. Down the long ladder into the hold, and back up.
  at('orlop', 0.8, 2.4); walk(0, -1, 6); report('orlop -> hold', 'hold');
  walk(0, -1, 0.8); walk(0, 1, 8); report('hold -> orlop', 'orlop');
  // 7. Orlop ladder up to the lower deck at the after ladderway.
  at('orlop', -15.57, -1.3); walk(0, 1, 4.2); report('orlop -> lower', 'lower');
  // 9. Every ladder, up and down: the foot that bears him is on its tread, and he passes through the opening of the
  // deck above, not through its planks (its edge is the coaming he steps over).
  const V = s.figure.position.constructor, v = new V(), { HATCHES } = window.__victory;
  let worst = 0, through = 0, n = 0; const where = [];
  s.map.portals.forEach((p, i) => { for (const up of [true, false]) {
    const e = up ? p.foot : p.top, d = up ? p.upDir : p.downDir; at(up ? p.lo : p.hi, e.x, e.z); s.map.sync(ship); s.update(1 / 30, d, false, ship);
    const c = s.climb; let T = 0; if (!c) { log.push(`FAIL  ladder ${i} (${p.lo} to ${p.hi}) not taken ${up ? 'up' : 'down'}`); continue; }
    while (s.climb && T++ < 400) {
      s.update(1 / 30, { x: 0, z: 0 }, false, ship); if (!s.climb) break;
      s.figure.updateMatrixWorld(true); const inv = s.figure.parent.matrixWorld.clone().invert(), m = Math.floor(c.b), k = ((m % 2) + 2) % 2 ? 0 : 1, t = c.steps[Math.min(c.steps.length - 1, Math.max(0, m + 1))];
      v.set(0.05, -0.07, 0).applyMatrix4(s.figure.userData.joints.ankles[k].matrixWorld).applyMatrix4(inv);
      if (T > 5 && t.on) { const off = Math.hypot(v.y - t.y, (v.x - t.x) * p.up.x + (v.z - t.z) * p.up.z); n++; if (off > worst) { worst = off; where[0] = `${p.lo} to ${p.hi} ${up ? 'up' : 'down'} at ${c.b.toFixed(1)}`; } }
      const h = HATCHES.find((q) => q.deck === p.hi && Math.abs(q.x - p.b.x) < q.w / 2), edge = p.b.y - 0.31, y = s.figure.position.y;
      if (h && p.a.x === p.b.x && y < edge - 0.1 && y + 1.65 > edge && (Math.abs(s.z) > h.d / 2 - 0.12 || Math.abs(s.x - h.x) > h.w / 2 - 0.2)) through++;
    }
    if (s.climb || s.level !== (up ? p.hi : p.lo)) log.push(`FAIL  ladder ${i} (${p.lo} to ${p.hi}) ${up ? 'up' : 'down'} ends on ${s.level}`);
  } });
  log.push(`${n > 200 && worst < 0.06 ? 'PASS' : 'FAIL'}  feet on the treads of all ${s.map.portals.length} ladders: at worst ${(worst * 100).toFixed(1)} cm off (${where[0]})`);
  log.push(`${through ? 'FAIL' : 'PASS'}  he goes through the openings, not the decks (${through})`);
  // 10. Ten minutes of the crew's own comings and goings: they use the ladders, in good order, and end up standing on
  // clear deck no further than the next from their own.
  const C = ship.crew, L = Object.keys(s.map.grids), used = new Set(); let trips = 0, shared = 0, lost = 0;
  C.eye = null; C.sailor = null; C.render = () => {}; ship.update(12, 0.01);
  for (let t = 0; t < 600; t += 0.05) {
    const was = C.men.map((m) => m.climb); C.update(0.05, { hour: 12.25, cleared: false, shown: () => true, jump: false });
    const on = C.men.filter((m) => m.climb); if (on.some((m) => on.some((q) => q !== m && q.climb.i === m.climb.i && (q.climb.c.up !== m.climb.c.up || Math.abs(q.climb.c.b - m.climb.c.b) < 4)))) shared++;
    C.men.forEach((m, i) => { if (m.climb && !was[i]) { trips++; used.add(m.climb.i); } if (m.placed && m.task.walk && !m.climb && ((!m.to && !s.map.free(m.level, m.x, m.z)) || Math.abs(L.indexOf(m.level) - L.indexOf(m.home)) > 1)) { lost++; where[1] = `${m.group} ${m.level} from ${m.home} at ${m.x.toFixed(2)}, ${m.z.toFixed(2)}, ${m.to?.i != null ? 'to a ladder' : m.to ? 'walking' : 'standing'}`; } });
  }
  log.push(`${trips >= 10 && used.size >= 4 && !shared && !lost ? 'PASS' : 'FAIL'}  the crew use the ladders: ${trips} trips on ${used.size} ladders in ten minutes, ${shared} times two meet or crowd on one, ${lost} times out of place${lost ? ` (${where[1]})` : ""}`);
  return log;
});
if (out.some((l) => l.startsWith('FAIL'))) process.exitCode = 1;
// Reachability: flood-fill every deck from the quarterdeck, joined by the ladders, and check that
// each room can be entered (at anchor by day and by night, at sea, and cleared for action).
for (const pose of ['anchor', 'night', 'sail', 'action']) {
  const res = await p.evaluate(async (pose) => {
    const { ship, iso, ROOMS } = window.__victory;
    ship.night = pose === 'night' ? 1 : 0;
    ship.setPose(pose === 'night' ? 'anchor' : pose, true);
    ship.update(12, 0.01);
    const s = iso.sailor;
    s.rebuild(ship);
    const M = s.map, X0 = -31, Z0 = -8.6, C = 0.1, NX = 620, NZ = 172;
    const seen = Object.fromEntries(Object.keys(M.grids).map((l) => [l, new Uint8Array(NX * NZ)]));
    const queue = [];
    const push = (l, x, z) => {
      const c = M.cell(x, z);
      if (c < 0 || !M.grids[l][c] || seen[l][c]) return false;
      seen[l][c] = 1; queue.push([l, c]); return true;
    };
    push('qd', -9.5, 2.4);
    let changed = true;
    while (changed) {
      while (queue.length) {
        const [l, c] = queue.pop();
        const i = c % NX, j = (c / NX) | 0;
        for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const ni = i + di, nj = j + dj;
          if (ni < 0 || nj < 0 || ni >= NX || nj >= NZ) continue;
          const nc = nj * NX + ni;
          if (M.grids[l][nc] && !seen[l][nc]) { seen[l][nc] = 1; queue.push([l, nc]); }
        }
      }
      changed = false;
      for (const pt of M.portals) {
        const a = seen[pt.lo][M.cell(pt.foot.x, pt.foot.z)], b = seen[pt.hi][M.cell(pt.top.x, pt.top.z)];
        if (a && !b) changed = push(pt.hi, pt.top.x, pt.top.z) || changed;
        if (b && !a) changed = push(pt.lo, pt.foot.x, pt.foot.z) || changed;
      }
    }
    const missing = [];
    for (const r of ROOMS) {
      if (r.obj) continue;
      const l = r.deck;
      let got = 0, free = 0;
      for (let x = Math.min(r.x0, r.x1) + 0.2; x < Math.max(r.x0, r.x1) - 0.2 ; x += 0.1) {
        for (let z = Math.min(r.z0, r.z1) + 0.2; z < Math.max(r.z0, r.z1) - 0.2 ; z += 0.1) {
          const c = M.cell(x, z);
          if (c >= 0 && M.grids[l][c]) { free++; got += seen[l][c]; }
        }
      }
      // Half a square metre to stand in, and at least a quarter of the open floor within reach (a gun may split a cabin).
      if (got < 50 || got < free * 0.25) {
        let map = `\n    x ${r.x0}..${r.x1} across, z ${r.z0}..${r.z1} down\n`; // '.' reached, 'o' cut off, '#' taken
        for (let z = r.z0; z <= r.z1; z += 0.25) { map += '    '; for (let x = r.x0; x <= r.x1; x += 0.15) { const c = M.cell(x, z); map += c < 0 || !M.grids[l][c] ? '#' : seen[l][c] ? '.' : 'o'; } map += '\n'; }
        missing.push(`${r.name} (${r.deck}: ${got} of ${free} cells)${map}`);
      }
    }
    const counts = Object.fromEntries(Object.keys(seen).map((l) => [l, seen[l].reduce((a, v) => a + v, 0)]));
    return { missing, counts };
  }, pose);
  console.log(`${pose}: reachable cells per deck ${JSON.stringify(res.counts)}`);
  console.log(res.missing.length ? `  FAIL unreachable: ${res.missing.join(', ')}` : '  PASS every room reachable');
  if (res.missing.length) process.exitCode = 1;
}
console.log(out.join('\n'));
await b.close();
process.exit(out.some((l) => l.startsWith('FAIL')) || process.exitCode ? 1 : 0);
