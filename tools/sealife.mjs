// Sea life: minutes of it are run through in seconds, and checked at every step.
// Usage: node tools/sealife.mjs [--shots]
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const shots = process.argv.includes('--shots');
mkdirSync('screenshots/tmp', { recursive: true });
const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
let failed = 0;
const check = (ok, what) => { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); };
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', (e) => check(false, `page error: ${e.message}`));
p.on('console', (m) => { if (m.type() === 'error') check(false, `console: ${m.text().slice(0, 300)}`); });
await p.goto(`${pathToFileURL(resolve('index.html')).href}?quality=low&windStr=0.5`);
await p.waitForFunction(() => window.__ready === true && !document.getElementById('loading'), null, { timeout: 120000 });

// Run `secs` of sea life with the ship in a given state, the waves moving on with it.
await p.evaluate(() => {
  const { life, sea, ship } = window.__victory, live = life.update.bind(life);
  let t = 1e4, run = 1e4;
  window.__live = (on) => { life.update = on ? live : () => {}; };
  window.__run = (secs, over = {}) => {
    const s = { speed: ship.W.speed, waves: ship.W.waveScale, night: 0, rain: 0, far: 3800, quiet: true, battle: false, ...over }, dt = 1 / 30;
    const out = { leaps: 0, high: 0, ashore: 0, sat: 0, off: 0, tilt: 0, landed: 0, measured: 0, whale: 0, dived: 0, near: 1e9, bad: 0, jump: 0, ahead: 1e9, puffs: 0 };
    const seen = new Set(), xs = new Map(), smoke = ship.effects.smoke, was = life.flock.map((g) => [g.state, g.pos.clone()]);
    let diving = false;
    sea.advance(t, run);
    for (let k = 0; k < secs / dt; k++) {
      t += dt; run += s.speed * dt; sea.advance(t, run); live(dt, s);
      if (life.dolphins.visible) for (const d of life.pod.members) {
        if (!d.leap || !d.shown) { xs.delete(d); continue; }
        if (xs.has(d)) out.ahead = Math.min(out.ahead, (d.pos.x - xs.get(d)) / dt + s.speed);
        xs.set(d, d.pos.x);
        if (!seen.has(d.leap)) { seen.add(d.leap); out.leaps++; }
        const up = d.pos.y - sea.surfaceAt(d.pos.x, d.pos.z); out.high = Math.max(out.high, up);
        for (const e of [-1, 0, 1]) if (Math.abs(d.pos.z) < window.__half(d.pos.x + e, 0.5) + 0.35) out.ashore++;
        if (!Number.isFinite(d.pos.x + d.pos.y + d.pos.z)) out.bad++;
      }
      life.flock.forEach((g, i) => {
        if (g.state === 'sit') {
          out.sat++;
          if (was[i][0] === 'land') out.landed++;
          if (g.lag.length() < 0.01 && k % 6 === 0 && Math.abs(g.pos.x) > 8) { // (amidships the grid is too fine to search)
            out.measured++; out.off = Math.max(out.off, Math.abs(g.pos.y - window.__drawn(g.pos.x, g.pos.z) - 0.018 * g.size)); out.tilt = Math.max(out.tilt, 1 - g.up.y); }
        }
        if (g.state !== 'off' && was[i][0] !== 'off') { out.jump = Math.max(out.jump, g.pos.distanceTo(was[i][1])); if (Math.abs(g.pos.z) < 16) out.near = Math.min(out.near, Math.abs(g.pos.z)); }
        if (!Number.isFinite(g.pos.x + g.pos.y + g.pos.z)) out.bad++;
        was[i] = [g.state, g.pos.clone()];
      });
      smoke.list.forEach((q) => { q.age += dt; }); smoke.list = smoke.list.filter((q) => q.age < q.life); out.puffs = Math.max(out.puffs, smoke.list.length);
      if (life.whale.visible) { out.whale++; if (Math.abs(life.sight.z) < 60) out.ashore++; if (life.sight.state === 'dive' && !diving) out.dived++; }
      diving = life.sight.state === 'dive';
    }
    return out;
  };
  window.__live(false);
  // The water as the graphics card draws it, found again from the grid itself: the triangle over (x, z).
  const P = sea.mesh.geometry.attributes.position, N = Math.sqrt(P.count), line = Array.from({ length: N }, (_, i) => P.getX(i)), v = () => ship.root.position.clone();
  window.__drawn = (x, z) => {
    const near = (q) => line.map((l, i) => i).filter((i) => line[i + 1] > q - 3 && line[i] < q + 3); // (the waves carry it 3 m at most)
    for (const j of near(z)) for (const i of near(x)) {
      const c = [[i, j], [i + 1, j], [i, j + 1], [i + 1, j + 1]].map(([a, e]) => { const o = sea.drift(line[a], line[e], v()); o.x += line[a]; o.z += line[e]; return o; });
      for (const [a, e, f] of [[c[0], c[2], c[1]], [c[1], c[2], c[3]]]) {
        const D = (e.z - f.z) * (a.x - f.x) + (f.x - e.x) * (a.z - f.z), l = ((e.z - f.z) * (x - f.x) + (f.x - e.x) * (z - f.z)) / D, m = ((f.z - a.z) * (x - f.x) + (a.x - f.x) * (z - f.z)) / D;
        if (l >= -1e-6 && m >= -1e-6 && l + m <= 1 + 1e-6) return l * a.y + m * e.y + (1 - l - m) * f.y;
      }
    }
    return NaN;
  };
});
const { halfBreadth } = await import('../src/config.js');
const table = Array.from({ length: 1201 }, (_, i) => halfBreadth(-60 + i * 0.1, 0.5));
await p.evaluate((T) => { window.__half = (x) => T[Math.max(0, Math.min(1200, Math.round((x + 60) * 10)))] || 0; }, table);
const run = (secs, over) => p.evaluate(([a, o]) => window.__run(a, o), [secs, over]);

const same = await p.evaluate(() => { const { sea, ship } = window.__victory; let w = 0; for (let i = 0; i < 50; i++) { const x = i * 3 - 70, z = 40 - i * 2; w = Math.max(w, Math.abs(sea.drift(x, z, ship.root.position.clone()).y - sea.heightAt(x, z))); } return w; });
check(same < 1e-9, 'the water rises alike for the ship and for what floats');
const first = await run(30, {});
check(first.leaps > 0, `dolphins show within half a minute (${first.leaps} times at the surface)`);
const sail = await run(420, {});
check(sail.leaps > 40 && sail.high > 0.6 && sail.high < 1.8, `seven minutes under way: up ${sail.leaps} times, the best leap ${sail.high.toFixed(1)} m`);
check(sail.ashore + first.ashore === 0, 'none touches the hull');
check(sail.landed > 5, `gulls settle (${sail.landed} landings)`);
check(sail.measured > 100 && sail.off < 0.05, `and sit on the water as drawn (${(sail.off * 100).toFixed(1)} cm out at most)`);
check(sail.near > 1e8, 'and keep outside the yards and shrouds');
check(sail.jump < 1, `nothing leaps from place to place (${sail.jump.toFixed(2)} m in a frame at most)`);
check(sail.whale > 0 && sail.dived > 0, `the whale came up and dived (${sail.dived})`);
check(sail.ahead > 0, `the dolphins always swim forward (${sail.ahead.toFixed(1)} m/s through the water at least)`);
check(sail.puffs < 150, `spray and breath leave the ship's shading alone (${sail.puffs} puffs at most)`);
const anchor = await run(150, { speed: 0, waves: 0.4 });
const still = await run(60, { speed: 0, waves: 0.4 });
check(still.leaps === 0 && still.whale === 0, 'at anchor there is no bow wave to ride');
check(still.sat > 0 && still.measured > 0 && still.off < 0.05, 'but gulls lie about her');
await run(40, { quiet: false });
const action = await run(60, { quiet: false }); check(action.leaps + action.sat + action.whale === 0, 'all keep away when she is cleared for action');
await run(60, {});
await p.evaluate(() => window.__victory.life.call('whale'));
await run(8, {});
await run(40, { night: 1 });
const night = await run(60, { night: 1 }); check(night.leaps + night.sat + night.whale === 0, 'and by night');
await run(90, {});
const wet = await run(30, { rain: 0.8 }).then(() => run(150, { rain: 0.8 })); check(wet.sat === 0 && wet.leaps > 0, 'rain keeps the gulls up, not the dolphins');
check([first, sail, anchor, still, action, night, wet].every((s) => s.bad === 0), 'every place is a number');

// The page itself: the story of the battle sends them off at once.
await p.evaluate(() => { window.__live(true); window.__victory.life.call('dolphins'); window.__victory.life.call('gulls'); });
await p.waitForTimeout(1500);
if (shots) for (const [n, v] of [['bow', 'bow'], ['quarter', 'quarter']]) { await p.evaluate((q) => window.__victory.setView(q, true), v); await p.waitForTimeout(500); await p.screenshot({ path: `screenshots/tmp/sealife_${n}.jpg`, type: 'jpeg' }); }
check(await p.evaluate(() => { const { life } = window.__victory; return life.dolphins.visible && life.fold.visible; }), 'they show on the page');
await p.click('#startBattle').catch(() => {}); await p.waitForTimeout(1500);
check(await p.evaluate(() => { const { life, fleet } = window.__victory; return fleet.ships.length > 0 && ![life.dolphins, life.whale, life.body, life.wing, life.fold].some((m) => m.visible); }), 'none in the story of the battle');
await p.keyboard.press('Escape'); await p.waitForTimeout(300);
console.log(failed ? `${failed} failed` : 'sealife: all passed');
await b.close();
process.exit(failed ? 1 : 0);
