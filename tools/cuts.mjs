// What a cut would show hollow: everything in the ship that has no sawn face to draw, and why. Fails on anything not in FINE.
// Usage: node tools/cuts.mjs [--shots]   (--shots: pictures of her cut open and peeled, to look at)
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const FINE = [[/glass$/, 'clear panes'], [/^water-wall$/, 'the sea behind the side section, not part of the ship'], [/^(m_|w_|hammock_(low_)?empty|gull_|rat$|cat|pig|hen(_white)?$|dog$|goat|sheep|parrot|cow)/, 'people and animals: whole or not at all'], [/^rope( block|_stopper|_lashings)?$/, 'ropes, a hand thick at most'], [/^(sail|cleats|chainplates|eyebolts|stunsail_yard)$/, 'canvas, small iron, and the light spars and ropes that are never cut'], [/^(shot_hole|flag)/, 'a mark on the side, or a flag']];
const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const url = pathToFileURL(resolve('index.html')).href, open = async (q, w = 200, h = 120) => { const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', (e) => { console.log('pageerror:', e.message); process.exitCode = 1; }); await p.goto(`${url}?shot=1&ui=0&t=12&${q}`); await p.waitForFunction(() => window.__ready === true, null, { timeout: 120000 }); return p; };
const check = async () => {
  const p = await open('quality=low');
  const bare = await p.evaluate(() => {
    const { ship } = window.__victory, rig = ship.rig.group, out = {};
    ship.body.traverse((o) => {
      if (!o.isMesh || o.userData.section) return;
      let aloft = false; for (let q = o; q; q = q.parent) if (q === rig) aloft = true;
      if (Object.values(ship.flags).some((f) => f.mesh === o)) return;
      if (!o.children.some((c) => c.userData.section)) { const n = o.name || o.geometry.name || (aloft && o.material.side === 2 ? 'sail' : 'rope'); out[n] = (out[n] || 0) + 1; }
      else if (o.geometry.userData.closed && !o.children.some((c) => c.userData.capped)) out[`${o.name} (its inside would show)`] = 1;
    });
    return out;
  });
  const bad = Object.keys(bare).filter((n) => !FINE.some(([re]) => re.test(n)));
  console.log(`${Object.keys(bare).length} kinds of thing without a sawn face, ${bad.length} of them not accounted for${bad.length ? `: ${bad.map((n) => `${n} (${bare[n]})`).join(', ')}` : ''}`);
  if (bad.length) process.exitCode = 1;
  await p.close();
};
const shots = !process.argv.includes('--shots') ? [] : [['cut30', 'cut=0.3&cam=-6,14,46,-4,3,0'], ['cut60', 'cut=0.6&cam=-16,9,26,-16,4,0'], ['cut99', 'cut=1&cam=4,8,40,2,2,0'], ['cut99aft', 'cut=1&cam=-20,8,22,-20,4,0'], ['cutfore', 'cut=0.8&cam=20,8,20,19,3,0'], ['peel_qd', 'level=quarterdeck&cam=-20,26,14,-18,8,0'], ['peel_upper', 'level=upper&cam=-20,24,14,-18,6,0'], ['peel_middle', 'level=middle&cam=14,20,14,14,4,0'], ['peel_lower', 'level=lower&cam=6,18,14,4,2,0'], ['peel_orlop', 'level=orlop&cam=-12,14,14,-10,0,0'], ['peel_hold', 'level=hold&cam=6,12,14,4,-3,0'], ['night', 'cut=0.6&time=night&pose=anchor&cam=-4,9,22,-4,3,0']];
mkdirSync('screenshots/tmp', { recursive: true });
const jobs = [check, ...shots.map(([n, q]) => async () => { const p = await open(q, 1500, 850); await p.waitForTimeout(500); await p.screenshot({ path: `screenshots/tmp/cuts_${n}.jpg`, type: 'jpeg', quality: 85 }); await p.close(); })];
await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) await jobs.shift()(); }));
await b.close();
