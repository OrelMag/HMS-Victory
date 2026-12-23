// The guided tour: every stop comes up in its state, and ending it puts everything back.
// Usage: node tools/tour.mjs [stops|restore|play|battle] [--phone] [--shots]   (no part named: all of them, side by side)
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2), phone = args.includes('--phone'), shots = args.includes('--shots');
const named = args.filter((a) => !a.startsWith('--'));
const url = pathToFileURL(resolve('index.html')).href;
if (shots) mkdirSync('screenshots/tmp', { recursive: true });
const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext(phone ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 720 } });
let failed = 0;
const check = (ok, what) => { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); };

async function open(query = '') {
  const p = await ctx.newPage();
  p.on('pageerror', (e) => check(false, `page error: ${e.message}`));
  await p.goto(url + query);
  await p.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
  return p;
}
const settled = (p) => p.waitForFunction(() => { const T = window.__victory.tour; return !T.phase && !T.fly && T.shown === T.stops[T.i]; }, null, { timeout: 30000 });

const parts = {
  // Every stop: shown, words fit, eye clear of people and gear, and the ship as the stop wants her.
  async stops() {
    const p = await open('?quality=low');
    await p.click('#startTour');
    const n = await p.evaluate(() => window.__victory.tour.stops.length);
    await p.evaluate(() => window.__victory.tour.setPaused(true));
    for (let i = 0; i < n; i++) {
      if (i) await p.click('#tour [data-k=next]');
      await settled(p);
      for (const at of ['start', 'end']) {
        if (at === 'end') { await p.evaluate(() => { window.__victory.tour.t = 1e3; }); await p.waitForTimeout(250); }
        if (shots) await p.screenshot({ path: `screenshots/tmp/tour_${phone ? 'phone' : 'wide'}_${String(i + 1).padStart(2, '0')}_${at}.jpg`, quality: 85, type: 'jpeg' });
      }
      const s = await p.evaluate(() => {
        const { tour: T, ship, camera, cut } = window.__victory, s = T.shown, box = document.getElementById('tour').getBoundingClientRect();
        const e = ship.body.worldToLocal(camera.position.clone());
        return { title: s.title, pose: ship.pose === s.pose, inside: !s.deck || s.deck === 'qd' || cut.inboard, words: document.querySelector('#tour h2').textContent === s.title,
          fits: box.left >= 0 && box.right <= innerWidth && box.top > innerHeight * 0.4 && box.bottom <= innerHeight, eye: [e.x, e.y, e.z].map((v) => +v.toFixed(1)).join(', '), people: !s.room?.includes('Nelson fell') || ship.crew.men.some((m) => m.group === 'admiral' && m.level === 'qd' && ship.crew.visible(m)),
          hidden: getComputedStyle(document.getElementById('ui')).display === 'none' };
      });
      check(s.people && s.pose && s.inside && s.words && s.fits && s.hidden, `stop ${i + 1}, ${s.title} (eye ${s.eye})${s.fits ? '' : ': caption does not fit'}${s.inside ? '' : ': not inboard'}${s.people ? '' : ': no Nelson'}`);
    }
    await p.click('#tour [data-k=next]');
    check(await p.evaluate(() => !window.__victory.tour.active), 'Finish ends the tour');
    await p.close();
  },

  // Ended half way, from free camera and from sailor mode in the hold.
  async restore() {
    const state = (p) => p.evaluate(() => {
      const { ship, cut, iso, camera, controls, tour } = window.__victory, f = (v) => v.toArray().map((n) => +n.toFixed(2)).join(' ');
      const on = (q) => document.querySelector(`${q} .active`)?.textContent;
      return JSON.stringify({ pose: ship.pose, wind: ship.windTarget, level: cut.level, cutZ: iso.active ? 0 : +cut.cutZ.toFixed(3), xray: cut.xray, sailor: iso.active, deck: iso.sailor.level, x: +iso.sailor.x.toFixed(1),
        cam: iso.active ? 0 : f(camera.position), look: iso.active ? 0 : f(controls.target), fov: camera.fov, offset: !!camera.view?.enabled, controls: controls.enabled, touring: tour.active,
        buttons: [on('#poses'), on('#times'), on('#levels'), on('#modes')], sliders: ['windDir', 'windStr', 'cut'].map((i) => document.getElementById(i).value) });
    });
    for (const [name, q, before] of [
      ['free camera, at anchor by night, cut open', '?quality=low&pose=anchor&time=night&level=middle&cut=0.3&xray=1&view=bow&wind=40&windStr=0.2'],
      ['sailor in the hold', '?quality=low&mode=sailor&sl=hold&sx=7&sz=0', true],
    ]) {
      const p = await open(q);
      await p.waitForTimeout(1500);
      const a = await state(p);
      await p.click('#startTour');
      await p.keyboard.press('ArrowRight'); await settled(p);
      for (let k = 0; k < 6; k++) { await p.keyboard.press('ArrowRight'); await p.waitForTimeout(120); } // impatient
      await settled(p);
      check(await p.evaluate(() => window.__victory.tour.i === 7), `${name}: quick presses all count`);
      await p.keyboard.press('Escape');
      await p.waitForTimeout(700);
      const z = await state(p);
      check(a === z, `${name}: all as it was${a === z ? '' : `\n  before ${a}\n  after  ${z}`}`);
      if (before) {
        await p.evaluate(() => window.__victory.setMode('free'));
        check(await p.evaluate(() => window.__victory.cut.cutZ > 50), 'leaving sailor mode in the hold closes the cut');
      }
      await p.close();
    }
  },

  // Left to itself: goes on by itself, pauses when dragged, fires the broadside, stays on the last view.
  async play() {
    const p = await open('?quality=low');
    await p.click('#startTour');
    await settled(p);
    await p.evaluate(() => { window.__victory.tour.t = 1e3; });
    await p.waitForFunction(() => window.__victory.tour.i === 1, null, { timeout: 5000 });
    await settled(p);
    check(true, 'goes on to the next stop by itself');
    const cam = () => p.evaluate(() => window.__victory.camera.position.toArray().map((n) => n.toFixed(1)).join());
    const was = await cam(), size = p.viewportSize(), x = size.width / 2, y = size.height * 0.3;
    await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x + 90, y + 10, { steps: 5 }); await p.mouse.up();
    await p.waitForTimeout(200);
    check(await p.evaluate(() => window.__victory.tour.paused) && was !== await cam(), 'a drag looks about and pauses');
    await p.evaluate(() => { const T = window.__victory.tour; T.setPaused(false); T.go(T.stops.findIndex((s) => s.fire)); });
    await p.waitForFunction(() => window.__victory.tour.fired, null, { timeout: 40000 }).catch(() => {});
    await p.waitForTimeout(1500);
    if (shots) await p.screenshot({ path: 'screenshots/tmp/tour_broadside.jpg', type: 'jpeg' });
    await p.waitForFunction(() => window.__victory.ship.guns.ports.every((q) => q.fireAt < 0), null, { timeout: 20000 }); // the whole side
    const f = await p.evaluate(() => { const v = window.__victory; return { fired: v.tour.fired, guns: v.ship.guns.ports.filter((q) => q.firedAt != null).length, fire: v.tour.i, stop: v.tour.stops.findIndex((s) => s.fire) }; });
    check(f.fired && f.guns >= 45 && f.fire === f.stop, `the broadside goes off while the stop is up (${f.guns} guns)`);
    const ready = () => p.evaluate(() => { const g = window.__victory.ship.guns.ports.filter((q) => q.side === 1); return g.every((q) => q.firedAt == null && q.fireAt < 0 && q.run > 0.98); });
    await p.click('#tour [data-k=next]'); await settled(p);
    check(await ready(), 'on the gun deck afterwards every gun stands run out');
    if (shots) await p.screenshot({ path: 'screenshots/tmp/tour_guns_after.jpg', type: 'jpeg' });
    await p.click('#tour [data-k=back]'); await settled(p);
    await p.waitForFunction(() => window.__victory.tour.fired, null, { timeout: 20000 }).catch(() => {});
    check(await p.evaluate(() => window.__victory.tour.fired), 'going back fires again');
    await p.evaluate(() => { const T = window.__victory.tour; T.go(T.stops.length - 1); });
    await settled(p);
    await p.evaluate(() => { window.__victory.tour.t = 1e3; });
    await p.waitForTimeout(400);
    check(await p.evaluate(() => { const T = window.__victory.tour; return T.active && T.paused && T.i === T.stops.length - 1; }), 'the last view stays up');
    await p.close();
  },

  // The battle: every scene played for a few seconds, two halves side by side; then all put back.
  async battle() {
    // Her wounds: what is broken, and how many ropes and yards the mizzen has.
    const wounds = (p) => p.evaluate(() => { const { ship } = window.__victory, D = ship.damage, m = ship.rigging.standing.mesh.instanceMatrix.array; let ropes = 0; for (let i = 0; i < ship.rigging.standing.n; i++) if (m[i * 16 + 15]) ropes++;
      return { holes: D.holes.visible ? D.holes.count : 0, wheel: !ship.fittings.wheel.visible, mizzen: !D.upper.visible && D.stump.visible, yards: ['topsail', 'topgallant'].filter((n) => ship.rig.masts.mizzen.yards[n].group.visible).length, ropes }; });
    const half = async (from, to) => {
      const p = await open('?quality=low&view=bow');
      const was = await p.evaluate(() => window.__victory.ship.pose), sound = await wounds(p);
      await p.evaluate((i) => { const v = window.__victory; v.tour.start(i, { stops: v.BATTLE, cut: true }); }, from);
      for (let i = from; i < to; i++) {
        if (i > from) await p.click('#tour [data-k=next]');
        await settled(p);
        await p.evaluate(() => { const E = window.__victory.ship.effects; E.count ??= (() => { const f = E.gunshot.bind(E); E.gunshot = (...a) => { E.fired = (E.fired ?? 0) + 1; f(...a); }; return true; })(); E.fired = 0; });
        await p.waitForTimeout(6500);
        if (shots) await p.screenshot({ path: `screenshots/tmp/battle_${phone ? 'phone' : 'wide'}_${String(i + 1).padStart(2, '0')}.jpg`, type: 'jpeg', quality: 85 });
        const s = await p.evaluate(() => { const v = window.__victory, s = v.tour.shown, box = document.getElementById('tour').getBoundingClientRect(); return { title: s.title, pose: v.ship.pose === s.pose, fleet: v.fleet.scene === s.fleet && v.fleet.group.visible, ships: v.fleet.ships.length, wants: !!(s.fire || s.shoot), fired: v.ship.effects.fired, fits: box.left >= 0 && box.right <= innerWidth && box.top > innerHeight * 0.35 && box.bottom <= innerHeight, still: v.tour.i }; });
        check(s.pose && s.fleet && s.fits && s.still === i && s.wants === s.fired > 0, `battle ${i + 1}, ${s.title}: ${s.ships} other ships, ${s.fired} guns${s.fits ? '' : ' (caption does not fit)'}`);
      }
      { const w = await wounds(p); check(w.holes > 30 && w.wheel && w.mizzen && w.yards === 0 && w.ropes < sound.ropes - 20, `battle ${to}: ${w.holes} shot holes, the wheel and the mizzen topmast gone, ${sound.ropes - w.ropes} ropes with it`); }
      await p.keyboard.press('Escape'); await p.waitForTimeout(400);
      check(JSON.stringify(await wounds(p)) === JSON.stringify(sound) && !sound.holes && sound.yards === 2, 'and all of it whole again afterwards');
      check(await p.evaluate((w) => { const v = window.__victory; return !v.fleet.group.visible && v.ship.pose === w; }, was), 'the other ships are gone afterwards');
      if (from === 0) {
        check(await p.evaluate(() => ![...document.querySelectorAll('#poses button')].some((b) => /close/i.test(b.textContent))), 'the pose of the story has no button');
        if (!phone) { await p.click('#startBattle'); await settled(p); check(await p.textContent('#tour h2') === 'The enemy in sight', 'the button starts it'); }
      }
      await p.close();
    };
    await Promise.all([half(0, 5), half(5, 10)]);
  },
};
const results = await Promise.allSettled((named.length ? named : Object.keys(parts)).map((k) => parts[k]()));
for (const r of results) if (r.status === 'rejected') check(false, r.reason?.message);
console.log(failed ? `${failed} failed` : 'tour: all passed');
await b.close();
process.exit(failed ? 1 : 0);
