// Weather and sound: each kind of weather shows, goes with the wind when left to, and the sounds follow the ship.
// Usage: node tools/ambient.mjs [weather|sound] [--shots]   (none named: both, side by side)
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const args = process.argv.slice(2), shots = args.includes('--shots'), named = args.filter((a) => !a.startsWith('--'));
mkdirSync('screenshots/tmp', { recursive: true });
const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
let failed = 0;
const check = (ok, what) => { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); };
async function open(q) {
  const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
  p.on('pageerror', (e) => check(false, `page error: ${e.message}`));
  p.on('console', (m) => { if (m.type() === 'error') check(false, `console: ${m.text().slice(0, 300)}`); });
  await p.goto(`${pathToFileURL(resolve('index.html')).href}?quality=low&${q}`);
  await p.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
  return p;
}
const parts = {
  async weather() {
    const p = await open('windStr=0.3');
    const now = () => p.evaluate(() => { const { weather: w, env, scene, cut } = window.__victory; return { ...w.now, shown: w.rain.visible, name: w.name, sun: env.sun.intensity, fogFar: scene.fog.far, wet: cut.uniforms.uWet.value }; });
    const settled = async () => { await p.evaluate(() => { window.__victory.weather.seen = null; }); await p.waitForTimeout(300); return p.waitForFunction(() => { const w = window.__victory.weather; const n = JSON.stringify(w.now); const same = n === w.seen; w.seen = n; return same; }, null, { timeout: 25000, polling: 400 }); };
    const fair = await now(); check(fair.name === 'auto' && fair.rain === 0 && fair.grey === 0, 'a light wind brings fair weather');
    for (const [label, ok] of [['Overcast', (s) => s.sun < fair.sun * 0.4 && s.rain === 0], ['Rain', (s) => s.shown && s.wet > 0.5], ['Squall', (s) => s.storm === 1 && s.rain === 1], ['Fog', (s) => s.fogFar < 200 && !s.shown], ['Fair', (s) => s.grey === 0 && !s.shown && s.wet === 0]]) {
      await p.click(`#weathers >> text=${label}`); await settled();
      const s = await now(); check(ok(s), label);
      if (label === 'Squall') {
        await p.evaluate(() => { window.__victory.weather.next = 0; });
        check(await p.waitForFunction(() => window.__victory.env.air.uFlash.value > 0.1, null, { timeout: 4000 }).then(() => true, () => false), 'lightning');
        await p.evaluate(() => { const { iso, setMode } = window.__victory; setMode('sailor'); iso.sailor.level = 'lower'; iso.sailor.x = 5; iso.sailor.z = 1.9; iso.sailor.respawn(); }); await p.waitForTimeout(400);
        check(!(await now()).shown, 'no rain between decks');
        await p.evaluate(() => window.__victory.setMode('free'));
      }
      if (shots) await p.screenshot({ path: `screenshots/tmp/weather_${label}.jpg`, type: 'jpeg' });
    }
    await p.click('#weathers >> text=With the wind');
    await p.evaluate(() => { const v = window.__victory; v.ship.setWind(-120, 0.97, true); }); await settled();
    check((await now()).rain > 0.5, 'a gale brings rain by itself');
    await p.click('#weathers >> text=Fog'); await settled();
    await p.click('#startTour'); await p.waitForTimeout(400);
    check((await now()).name === 'auto', 'the tour has its own weather');
    await p.keyboard.press('Escape'); await p.waitForTimeout(300);
    check((await now()).name === 'fog', 'and gives yours back');
    await p.close();
  },
  async sound() {
    const p = await open('windStr=0.3&pose=action');
    const level = async (ms = 1200) => p.evaluate(async (ms) => { let s = 0, n = 0, top = 0; const t0 = performance.now(); while (performance.now() - t0 < ms) { const v = window.__victory.sound.level(); s += v; n++; top = Math.max(top, v); await new Promise((r) => setTimeout(r, 25)); } return { mean: s / n, top }; }, ms);
    check(await p.evaluate(() => window.__victory.sound.ctx === null), 'silent, and nothing built, until asked for');
    await p.click('#sound'); await p.waitForTimeout(2500);
    const quiet = await level(2500); check(quiet.mean > 0.002, `a light air is heard (${quiet.mean.toFixed(3)})`);
    await p.evaluate(() => window.__victory.ship.fireBroadside(1)); await p.waitForTimeout(700);
    const guns = await level(1500); check(guns.top > quiet.top * 2, `the broadside is far louder (${guns.top.toFixed(2)}, against ${quiet.top.toFixed(2)})`);
    check(guns.top < 0.8, 'and does not overload');
    await p.waitForTimeout(6000);
    await p.evaluate(() => { const v = window.__victory; v.ship.setWind(-120, 0.97, true); }); await p.waitForTimeout(3500);
    const gale = await level(2500); check(gale.mean > quiet.mean * 1.8, `a gale is louder than a light air (${gale.mean.toFixed(3)})`);
    await p.evaluate(() => { const { iso, setMode } = window.__victory; setMode('sailor'); iso.sailor.level = 'orlop'; iso.sailor.x = -9; iso.sailor.z = 1.9; iso.sailor.respawn(); }); await p.waitForTimeout(1500);
    check(await p.evaluate(() => window.__victory.sound.muffle.frequency.value < 1000), 'muffled between decks');
    await p.evaluate(() => { let n = 0; const s = window.__victory.sound, f = s.bell.bind(s); s.bell = () => { n++; f(); }; window.__rung = () => n; window.__victory.ship.fittings.ring(3); }); await p.waitForTimeout(3500);
    check(await p.evaluate(() => window.__rung()) === 3, 'three bells are three strokes');
    await p.evaluate(() => window.__victory.setMode('free'));
    await p.click('#sound'); await p.waitForTimeout(1500);
    check(await p.evaluate(() => window.__victory.sound.ctx.state === 'suspended'), 'off again, and at rest');
    await p.close();
  },
};
const results = await Promise.allSettled((named.length ? named : Object.keys(parts)).map((k) => parts[k]()));
for (const r of results) if (r.status === 'rejected') check(false, r.reason?.message);
console.log(failed ? `${failed} failed` : 'ambient: all passed');
await b.close();
process.exit(failed ? 1 : 0);
