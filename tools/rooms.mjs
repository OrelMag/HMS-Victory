// Rooms opened one at a time in the whole ship: every room can be opened from the list, shuts again
// without a trace, and the sailor's own opening follows him. Usage: node tools/rooms.mjs [--phone]
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const phone = process.argv.includes('--phone');
const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext(phone ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 720 } });
const p = await ctx.newPage();
let failed = 0;
const check = (ok, what) => { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); };
p.on('pageerror', (e) => check(false, `page error: ${e.message}`));
p.on('console', (m) => { if (m.type() === 'error') check(false, `console: ${m.text().slice(0, 300)}`); });
await p.goto(`${pathToFileURL(resolve('index.html')).href}?quality=low`);
await p.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
if (phone) await p.tap('#collapse');
const state = () => p.evaluate(() => { const V = window.__victory, c = V.cut; return { box: c.box?.level ?? null, level: c.level, cutZ: c.cutZ, room: document.getElementById('room').value, k: c.opened }; });

const names = await p.evaluate(() => window.__victory.ROOMS.map((r) => r.name));
const bad = [];
for (const n of names) {
  await p.selectOption('#room', n);
  const s = await p.evaluate((name) => {
    const V = window.__victory, r = V.ROOMS.find((q) => q.name === name), q = V.cut.box;
    return { ok: q && q.level === r.deck && q.hi.x - q.lo.x > 1 && q.hi.y - q.lo.y > 1.2 && q.hi.z - q.lo.z > 1, level: V.cut.level };
  }, n);
  if (!s.ok || s.level !== 'all') bad.push(n);
}
check(!bad.length, `all ${names.length} rooms open from the list${bad.length ? `, except ${bad.join(', ')}` : ''}`);
await p.selectOption('#room', '');
await p.waitForFunction(() => window.__victory.cut.opened === 0, null, { timeout: 5000 }).catch(() => {});
let s = await state();
check(s.box === null && s.k === 0 && s.level === 'all', 'and the ship shuts again');

await p.evaluate(() => [...document.querySelectorAll('#levels button')].find((q) => q.textContent === 'Middle deck').click());
await p.selectOption('#room', 'Great cabin');
await p.selectOption('#room', 'Wardroom');
await p.selectOption('#room', '');
s = await state();
check(s.level === 'middle' && s.box === null, 'a deck peeled before is peeled again after');
await p.selectOption('#room', 'Wardroom');
await p.evaluate(() => [...document.querySelectorAll('#levels button')].find((q) => q.textContent === 'Orlop').click());
s = await state();
check(s.level === 'orlop' && s.box === null && s.room === '', 'choosing a deck shuts the room');
await p.evaluate(() => [...document.querySelectorAll('#levels button')].find((q) => q.textContent === 'All').click());

await p.selectOption('#room', 'Wardroom');
await p.evaluate(() => document.getElementById('startTour').click());
await p.waitForTimeout(500);
s = await state();
check(s.box === null, 'the tour starts with the room shut');
await p.evaluate(() => window.__victory.tour.end?.());
await p.waitForTimeout(700);

await p.evaluate(() => [...document.querySelectorAll('#modes button')][1].click());
for (const n of ['Dining cabin', 'Cockpit', 'Main hold', 'Forecastle']) {
  await p.selectOption('#room', n);
  await p.waitForTimeout(150);
  const at = await p.evaluate((name) => { const V = window.__victory, r = V.ROOMS.find((q) => q.name === name), q = V.iso.sailor, c = V.cut.box; return { deck: q.level === r.deck && c?.level === r.deck, inside: c && q.x > c.lo.x - 0.5 && q.x < c.hi.x + 0.5, free: q.map.free(q.level, q.x, q.z), near: Math.hypot(q.x - (r.x0 + r.x1) / 2, q.z - (r.z0 + r.z1) / 2) }; }, n);
  check(at.deck && at.inside && at.free && at.near < 4, `the sailor is taken to: ${n}`);
}
await p.evaluate(() => window.__victory.iso.setEyes(true));
await p.waitForTimeout(150);
check((await state()).box === null, 'through his eyes the ship is whole');
await p.evaluate(() => { window.__victory.iso.setEyes(false); document.getElementById('whole').click(); });
await p.waitForTimeout(150);
s = await state();
check(s.box === null && s.level === 'quarterdeck', 'unticked, the decks above him are peeled as before');
await p.evaluate(() => { document.getElementById('whole').click(); [...document.querySelectorAll('#modes button')][0].click(); });
await p.waitForTimeout(150);
s = await state();
check(s.box === null && s.level === 'all' && s.cutZ > 50, 'back in the free camera she is whole');
await b.close();
process.exit(failed ? 1 : 0);
