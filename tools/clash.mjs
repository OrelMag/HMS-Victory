// Report rope/spar/sail intersections for every pose, across wind directions and strengths,
// and through every pose transition.
// Usage: node tools/clash.mjs [pose ...]
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const poses = process.argv.slice(2).length ? process.argv.slice(2) : ['sail', 'trafalgar', 'close', 'action', 'anchor'];
const url = pathToFileURL(resolve('index.html')).href;
const browser = await chromium.launch({
  channel: process.env.SHOT_CHANNEL || 'msedge', headless: true,
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'],
});
// Independent parts, four at a time on pages of their own.
const run = async (poses, part) => {
  const page = await browser.newPage({ viewport: { width: 320, height: 180 } });
  page.on('pageerror', (e) => console.log('pageerror:', e.message));
  await page.goto(`${url}?shot=1&ui=0&t=12&quality=low`);
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
  const out = await page.evaluate(check, [poses, [0.2, 0.6, 0.72, 0.88, 1.0], part]);
  await page.close();
  return out;
};
const check = ([poses, strengths, part]) => {
  const { ship, clashes } = window.__victory;
  const out = { states: 0, hits: [] };
  const step = (t) => { ship.update(t, 0.016); ship.update(t + 0.4, 0.016); };
  // Steady poses across the wind: light airs, full sail, then one, two and three reefs in.
  const dirs = [-180, -155, -130, -105, -80, -67.5, -45, 0, 45, 67.5, 80, 105, 130, 155];
  for (const p of part === 'steady' ? poses : []) {
    ship.setPose(p, true);
    for (const dir of dirs) for (const str of strengths) for (const t of [3, 11.3]) {
      ship.setWind(dir, str, true);
      step(t);
      out.states++;
      for (const c of clashes()) out.hits.push(`${p} wind ${dir}/${str} t${t}  ${c}`);
    }
  }
  // Nelson's signal: each of its hoists when it is right up, in the light winds from aft that she had.
  for (const dir of part === 'signal' ? [-180, -170, -160, -150, -140, 160] : []) for (const str of [0.2, 0.22, 0.4]) {
    ship.setPose('trafalgar', true); ship.setWind(dir, str, true); ship.signal.show(true); step(3);
    for (let i = 0; i < 12; i++) {
      ship.signal.t = (i + 0.5) * 2.9; ship.update(3.4 + i, 0.016); out.states++;
      for (const c of clashes()) out.hits.push(`signal hoist ${i + 1} wind ${dir}/${str}  ${c}`);
    }
    ship.signal.show(false);
  }
  // Transitions between every pair of poses.
  for (const dir of [{ port: -135, starboard: 90 }[part]].filter(Boolean)) {
    ship.setWind(dir, 0.7, true);
    for (const a of ship.poseNames()) for (const b of ship.poseNames()) {
      if (a === b) continue;
      ship.setPose(a, true);
      ship.update(5, 0.01);
      ship.setPose(b);
      for (let k = 1; k <= 16; k++) {
        ship.update(5 + k * 0.7, 0.5);
        out.states++;
        for (const c of clashes()) out.hits.push(`${a}->${b} wind ${dir} @${(k / 16).toFixed(2)}  ${c}`);
      }
    }
  }
  // Making and shortening sail as the wind changes.
  for (const dir of part === 'shift' ? [-67.5, 100] : []) for (const [s0, s1] of [[0.5, 1], [1, 0.5], [0.65, 0.88]]) {
    ship.setPose('sail', true);
    ship.setWind(dir, s0, true);
    ship.update(5, 0.01);
    ship.setWind(dir, s1);
    for (let k = 1; k <= 12; k++) {
      ship.update(5 + k * 0.7, 1.4);
      out.states++;
      for (const c of clashes()) out.hits.push(`sail wind ${dir} ${s0}->${s1} @${k}  ${c}`);
    }
  }
  return out;
};
const jobs = [...poses.map((p) => [[p], 'steady']), [[], 'port'], [[], 'starboard'], [[], 'shift'], [[], 'signal']];
const result = { states: 0, hits: [] };
await Promise.all([0, 1, 2, 3].map(async () => {
  while (jobs.length) { const r = await run(...jobs.shift()); result.states += r.states; result.hits.push(...r.hits); }
}));

console.log(`checked ${result.states} states: ${result.hits.length} clash(es)`);
// Group by clash, show a few example states for each.
const groups = new Map();
for (const h of result.hits) {
  const [state, what] = h.split(/\s{2}(?=\d+\t)/);
  const key = what.replace(/^\d+\t/, '');
  if (!groups.has(key)) groups.set(key, []);
  groups.get(key).push(state);
}
for (const [k, v] of [...groups].sort((a, b) => b[1].length - a[1].length)) {
  console.log(`  ${v.length}x  ${k}\n      e.g. ${v.slice(0, 3).join(' | ')}`);
}
await browser.close();
process.exit(result.hits.length ? 1 : 0);
