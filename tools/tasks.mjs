// What Captain Hardy can do: the wheel, the bell, a gun; and the first person: his body, looking, jumping, crouching, ladders, the head.
// Usage: node tools/tasks.mjs [wheel|bell|gun|eyes|body|first] [--phone] [--shots]   (none named: all, side by side)
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2), phone = args.includes('--phone'), shots = args.includes('--shots'), named = args.filter((a) => !a.startsWith('--'));
mkdirSync('screenshots/tmp', { recursive: true });
const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext(phone ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 720 } });
let failed = 0;
const check = (ok, what) => { if (!ok) failed++; console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); };
async function open(q) {
  const p = await ctx.newPage();
  p.on('pageerror', (e) => check(false, `page error: ${e.message}`));
  await p.goto(`${pathToFileURL(resolve('index.html')).href}?quality=low&mode=sailor&${q}`);
  await p.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
  await p.waitForTimeout(600);
  return p;
}
const offer = (p) => p.evaluate(() => { const o = document.querySelector('#task .do'); return o.offsetParent === null ? '' : o.textContent; });
// Whether the prompt comes to begin with these words (a loaded machine may take a few frames over it).
const offers = (p, text) => p.waitForFunction((t) => { const o = document.querySelector('#task .do'); return (o.offsetParent === null ? '' : o.textContent).startsWith(t); }, text, { timeout: 5000 }).then(() => true, () => false);
const note = (p) => p.textContent('#task .note');
const act = (p) => (phone ? p.tap('#task .do') : p.keyboard.press('KeyF'));
const shot = (p, n) => shots && p.screenshot({ path: `screenshots/tmp/task_${phone ? 'phone' : 'wide'}_${n}.jpg`, type: 'jpeg', quality: 85 });

const parts = {
  async wheel() {
    const p = await open('sl=qd&sx=-17.4&sz=1.6&wind=100&windStr=0.5&zoom=5');
    check(await offers(p, 'Take the wheel'), 'the wheel is offered beside it');
    await act(p); await p.waitForFunction(() => window.__victory.iso.sailor.pose === 'helm', null, { timeout: 8000 }).catch(() => {}); await p.waitForTimeout(400); // (till he stands at it)
    const st = () => p.evaluate(() => { const { ship, iso } = window.__victory; return { dir: ship.windTarget.dir, x: iso.sailor.x, spin: ship.fittings.wheel.rotation.x, slider: +document.getElementById('windDir').value }; });
    const a = await st();
    await p.keyboard.down('KeyD'); await p.waitForFunction((d) => window.__victory.ship.windTarget.dir < d - 3, a.dir, { timeout: 20000 }).catch(() => {}); // (the rudder goes over as fast as the wheel is turned, and she takes her time)
    await shot(p, 'wheel');
    const z = await st();
    await p.keyboard.up('KeyD');
    const over = await p.evaluate(() => { const S = window.__victory.ship.steering, [R, , T] = S.turning, e = (m, v) => { m.updateMatrixWorld(true); return window.__victory.ship.body.worldToLocal(m.children[0].localToWorld(m.position.clone().fromArray(v))); }; return { a: S.angle, blade: e(R, [-28.6, -3, 0]).z, tiller: e(T, [-21.2, 3.13, 0]).z, wheel: S.wheel.rotation.x }; });
    check(over.a > 0.1 && over.blade > 0.1 && over.tiller < -0.6 && Math.abs(over.wheel * 0.252 - over.a * 6.95) < 0.01, `the wheel has turned ${(over.wheel / 6.283).toFixed(1)} times, the tiller is ${(-over.tiller).toFixed(1)} m to larboard and the rudder ${(over.a * 57.3).toFixed(0)} degrees to starboard`);
    check(z.dir < a.dir - 2 && z.x === a.x && Math.abs(z.spin) > 1 && Math.abs(z.slider - z.dir) <= 5, `turning to starboard brings the starboard wind ahead (${a.dir.toFixed(1)} to ${z.dir.toFixed(1)} degrees, spin ${z.spin.toFixed(1)}, slider ${z.slider}, moved ${(z.x - a.x).toFixed(2)})`);
    await act(p); await p.waitForTimeout(300);
    check(await offers(p, 'Take the wheel') && await p.evaluate(() => window.__victory.ship.helm === null), 'let go again');
    await p.evaluate(() => window.__victory.ship.setPose('anchor', true)); await p.waitForTimeout(300);
    check(await offers(p, 'At anchor'), 'no steering at anchor');
    await p.close();
  },
  async bell() {
    const p = await open('sl=qd&sx=15.2&sz=0.6&zoom=4');
    check(await offers(p, 'Strike the bell'), 'the bell is offered on the forecastle');
    await act(p); await p.waitForTimeout(250);
    check((await note(p)).startsWith('One bell') && await p.waitForFunction(() => Math.abs(window.__victory.ship.fittings.bell.rotation.x) > 0.01, null, { timeout: 1000 }).then(() => true, () => false), 'one bell, and it swings');
    await shot(p, 'bell');
    await p.waitForFunction(() => window.__victory.ship.fittings.ringing <= 0, null, { timeout: 10000 }); await p.waitForTimeout(200);
    await act(p); await p.waitForTimeout(250);
    check((await note(p)).startsWith('Two bells'), 'then two');
    await p.evaluate(() => window.__victory.setMode('free')); await p.waitForTimeout(200);
    check(await offer(p) === '', 'nothing offered once out of sailor mode');
    await p.close();
  },
  async gun() {
    const p = await open('sl=lower&sx=5&sz=1.9&pose=action&windStr=0.3&zoom=5');
    // Stand behind a starboard gun: first in the way of the recoil, then clear of it.
    const stand = (clear) => p.evaluate((clear) => {
      const { ship, iso } = window.__victory, s = iso.sailor, T = iso.tasks;
      for (const g of ship.guns.ports.filter((q) => q.side === 1 && q.tier.name === 'lower')) for (let back = 2.5; back < 6; back += 0.1) for (const off of [0, 0.5, -0.5, 0.8, -0.8, 1.2, -1.2]) {
        const x = g.basis.p.x - g.out.x * back + g.basis.a.x * off, z = g.basis.p.z - g.out.z * back + g.basis.a.z * off;
        if (!s.map.free('lower', x, z)) continue;
        s.x = x; s.z = z;
        if (T.gunHere() === g && T.inRecoil(g) === !clear) return true;
      }
      return false;
    }, clear);
    check(await stand(false), 'a place in the way of the recoil'); await p.waitForTimeout(200);
    check(await offers(p, 'Stand clear'), 'he may not fire from there');
    check(await stand(true), 'a place clear of it'); await p.waitForTimeout(200);
    check(await offers(p, 'Fire this gun'), 'and may from here');
    const at = await p.evaluate(() => [window.__victory.iso.sailor.x, window.__victory.iso.sailor.z]);
    await act(p); await p.waitForTimeout(1600);
    const fired = await p.evaluate(() => window.__victory.ship.guns.ports.filter((q) => q.firedAt != null).length);
    check(fired === 1, `one gun fired (${fired})`);
    check(await p.evaluate(([x, z]) => Math.hypot(window.__victory.iso.sailor.x - x, window.__victory.iso.sailor.z - z) < 0.05, at), 'the recoil leaves him where he stood');
    check(await p.evaluate(() => window.__victory.ship.reloading(1) === 0), 'the broadside does not wait for his gun');
    const asked = [];
    for (let i = 0; i < 4; i++) {
      await p.waitForFunction((n) => new RegExp(`${n} of 4`).test(document.querySelector('#task .do').textContent), i + 1, { timeout: 15000 });
      asked.push(await offer(p)); await act(p); await p.waitForTimeout(300);
      if (i === 1) await shot(p, 'gun');
    }
    check(asked[0].startsWith('Sponge') && asked[3].startsWith('Prime'), 'the drill goes in order');
    await p.waitForFunction(() => window.__victory.ship.guns.ports.every((q) => q.firedAt == null), null, { timeout: 20000 });
    check(true, 'loaded, and run out again');
    await p.waitForTimeout(300);
    await act(p); await p.waitForTimeout(1500);
    await p.evaluate(() => window.__victory.setMode('free')); await p.waitForTimeout(200);
    const left = await p.evaluate(() => { const { ship } = window.__victory; return ship.reloading(1); });
    check(left > 0 && left < 120, `left half way, the crew finish it (${left.toFixed(0)} s)`);
    await p.close();
  },
  async first() { // straight from the free camera, and back
    const p = await open('sl=qd'); await p.evaluate(() => window.__victory.setMode('free')); await p.waitForTimeout(200);
    const st = () => p.evaluate(() => { const { iso } = window.__victory; return { on: iso.active, eyes: iso.eyes, lit: [...document.querySelectorAll('#modes button.active')].map((b) => b.textContent).join() }; });
    if (phone) await p.evaluate(() => window.__victory.setMode('first')); else await p.keyboard.press('KeyV'); await p.waitForTimeout(400);
    const a = await st(); check(a.on && a.eyes && a.lit === 'First person', 'first person straight from the free camera'); await p.evaluate(() => window.__victory.setMode('sailor')); const c = await st(); check(c.on && !c.eyes && /Hardy/.test(c.lit), 'then from above');
    await p.evaluate(() => { window.__victory.setMode('first'); window.__victory.setMode('free'); }); const d = await st(); check(!d.on && !d.eyes && /Free/.test(d.lit), 'and free again'); await p.close();
  },
  async body() { // his body goes with his gaze; he jumps, crouches, climbs, and goes out to the head
    const p = await open('sl=qd&sx=-6&sz=-2.2&pose=anchor'); await p.evaluate(() => window.__victory.setMode('first')); await p.waitForTimeout(300);
    const st = () => p.evaluate(() => { const { iso } = window.__victory, s = iso.sailor, f = s.figure, J = f.userData.joints; return { x: s.x, z: s.z, y: s.y, up: s.y - s.floorY(), level: s.level, off: Math.atan2(Math.sin(f.rotation.y - iso.gaze.h), Math.cos(f.rotation.y - iso.gaze.h)), eye: f.parent.worldToLocal(iso.camera.position.clone()).y - s.y, knee: J.knees[0].rotation.z, hips: f.userData.hips.rotation.y, climb: !!s.climb, out: s.outside, drop: s.drop }; });
    const put = (level, x, z, h, look = 0) => p.evaluate(([level, x, z, h, look]) => { const { iso } = window.__victory; Object.assign(iso.sailor, { level, x, z, climb: null, crouch: false, lastPortal: null }); iso.facing = null; iso.gaze.h = h; iso.gaze.p = look; }, [level, x, z, h, look]);
    const hold = async (key, ms) => { await p.keyboard.down(key); await p.waitForTimeout(ms); };
    check(await p.evaluate(() => window.__victory.ship.crew.men.filter((m) => m.group === 'captain').every((m) => !window.__victory.ship.crew.visible(m))), 'there is no second Hardy');
    await p.evaluate(() => { window.__victory.iso.gaze.h = 2; window.__victory.iso.gaze.p = -1.3; }); await p.waitForFunction(() => { const { iso } = window.__victory; return Math.abs(iso.sailor.figure.rotation.y - iso.gaze.h) < 0.01; }, null, { timeout: 15000 }).catch(() => {}); await p.waitForTimeout(300); const a = await st(); check(Math.abs(a.off) < 0.02, `he faces where he looks (${a.off.toFixed(3)})`); await shot(p, 'body_down');
    await put('qd', -9, 2.4, 0, -1); await hold('KeyD', 700); const side = await st(); await shot(p, 'body_side'); await p.keyboard.up('KeyD'); check(side.z > 2.6 && Math.abs(side.off) < 0.02 && side.hips < -0.5, `to the right his legs turn, not his body (hips ${side.hips.toFixed(2)})`);
    await put('qd', -9, 2.4, 0, -1.1); await hold('KeyW', 600); await shot(p, 'body_walk'); await p.keyboard.up('KeyW');
    // Jump: on the open deck.
    await put('qd', -9, 2.4, 0); await p.waitForTimeout(300); const top = p.evaluate(() => new Promise((done) => { let m = 0; const t0 = performance.now(), f = () => { const s = window.__victory.iso.sailor; m = Math.max(m, s.y - s.floorY()); if (performance.now() - t0 > 1500) done({ m, on: s.grounded }); else requestAnimationFrame(f); }; f(); }));
    if (phone) await p.tap('#moves button:first-child'); else await p.keyboard.press('Space'); const j = await top; check(j.m > 0.35 && j.m < 0.65 && j.on, `he jumps ${(j.m * 100).toFixed(0)} cm and lands`);
    // Crouch: down, and up again.
    const c0 = await st(); if (phone) await p.tap('#moves button:last-child'); else await p.keyboard.press('KeyC'); await p.waitForTimeout(700); await p.evaluate(() => { window.__victory.iso.gaze.p = -1.1; }); await p.waitForTimeout(200); await shot(p, 'body_crouch'); const c1 = await st(); if (phone) await p.tap('#moves button:last-child'); else await p.keyboard.press('KeyC'); await p.waitForTimeout(700); const c2 = await st();
    check(c1.eye < 1.05 && c1.knee < -1 && Math.abs(c2.eye - c0.eye) < 0.05, `he crouches (eyes at ${c1.eye.toFixed(2)} m, then ${c2.eye.toFixed(2)})`);
    // Under the beams of the orlop he stoops, and his eyes stay below them.
    await put('orlop', -9, 1.9, 0); await p.evaluate(() => window.__victory.iso.sailor.respawn()); await hold('KeyW', 900); await p.keyboard.up('KeyW'); const o = await st(); await shot(p, 'body_orlop'); check(o.eye < 1.6 && o.eye > 0.8, `on the orlop his eyes are at ${o.eye.toFixed(2)} m`);
    // Up a ladder: he turns to face it, and his gaze with him.
    await put('middle', 3.55, -1.9, -Math.PI / 2); await hold('KeyW', 100); await p.waitForFunction(() => window.__victory.iso.sailor.climb, null, { timeout: 8000 }).catch(() => {}); await p.keyboard.up('KeyW'); await p.evaluate(() => { window.__victory.iso.gaze.p = -0.9; }); await p.waitForTimeout(700); await shot(p, 'body_ladder'); const l = await st(); check(l.climb && Math.abs(l.off) < 0.3, 'he takes the ladder, and looks at it');
    await p.waitForFunction(() => !window.__victory.iso.sailor.climb, null, { timeout: 15000 }); check((await st()).level === 'upper', 'and is up on the deck above');
    // Down again, walking into it from above: his view comes round with him, and not in a whirl.
    const down = await p.evaluate(() => { const { iso } = window.__victory, s = iso.sailor, q = s.map.portals.find((f) => f.lo === 'middle' && f.hi === 'upper' && Math.abs(f.a.x - 3.5) < 0.6); Object.assign(s, { level: 'upper', x: q.top.x, z: q.top.z, climb: null, lastPortal: null }); iso.gaze.h = Math.atan2(-q.downDir.z, q.downDir.x); iso.gaze.p = -0.3; iso.keys.add('KeyW');
      let was = iso.gaze.h, most = 0, whole = 0, on = false; for (let i = 0; i < 1200; i++) { iso.update(1 / 60); const d = Math.abs(iso.gaze.h - was); whole += d; most = Math.max(most, d * 60); was = iso.gaze.h; if (s.climb) { on = true; iso.keys.delete('KeyW'); } else if (on && iso.facing == null) break; } return { level: s.level, most, whole }; }); // (in steps of its own, for a busy machine's frames come unevenly)
    check(down.level === 'middle' && down.most < 3.6, `down the ladder too: the view turns at most ${down.most.toFixed(1)} rad/s, ${down.whole.toFixed(1)} rad in all`);
    // With the keys, up onto a chest or a cask, and off the far side.
    const on = await p.evaluate(() => { const { iso } = window.__victory, s = iso.sailor, M = s.map; for (const l of ['hold', 'lower', 'orlop', 'upper']) for (const b of M.shapes[l]) { const h = b.y1 - b.y0; if (!(h > 0.45 && h < 0.9) || b.hx > 0.8) continue; for (const w of [1, -1]) { const at = (d) => [b.cx + b.c * d * w, b.cz + b.s * d * w], r = b.hx + 0.9; if ([r, r - 0.3, -r, 0.3 - r].every((d) => M.free(l, ...at(d))) && s.can(l, ...at(0), s.floorY(l, ...at(0)) + 1, false) > s.floorY(l, ...at(0)) + 0.4) { const [x, z] = at(r); return { l, x, z, h: Math.atan2(b.s * w, -b.c * w), name: b.name }; } } } return null; });
    await put(on.l, on.x, on.z, on.h, -0.5); await p.waitForTimeout(400); await p.evaluate(() => { const s = window.__victory.iso.sailor; window.__top = 0; const f = () => { if (s.grounded) window.__top = Math.max(window.__top, s.y - s.floorY()); requestAnimationFrame(f); }; f(); });
    if (phone) await p.evaluate(() => window.__victory.iso.keys.add('KeyW')); else await p.keyboard.down('KeyW'); await p.waitForTimeout(250); if (phone) await p.tap('#moves button:first-child'); else await p.keyboard.press('Space'); await p.waitForTimeout(500); await shot(p, 'body_onto'); await p.waitForFunction(() => window.__top > 0.3 && window.__victory.iso.sailor.y - window.__victory.iso.sailor.floorY() < 0.05 && window.__victory.iso.sailor.grounded, null, { timeout: 8000 }).catch(() => {}); if (phone) await p.evaluate(() => window.__victory.iso.keys.delete('KeyW')); else await p.keyboard.up('KeyW');
    const off = await st(), top2 = await p.evaluate(() => window.__top); check(top2 > 0.3 && off.up < 0.05, `running at a ${on.name} he jumps up onto it (${(top2 * 100).toFixed(0)} cm) and down the other side`);
    // Out to the head by its door, which opens for him.
    await put('upper', 25.7, -1.52, 0); await p.waitForTimeout(500); await shot(p, 'body_door'); await hold('KeyW', 1100); await p.keyboard.up('KeyW'); await p.evaluate(() => { window.__victory.iso.gaze.p = -0.4; }); await p.waitForTimeout(300); const h = await st(); await shot(p, 'body_head'); check(h.x > 27 && h.out && Math.abs(h.up) < 0.02, `through the door to the head (x ${h.x.toFixed(1)}), in the open air`);
    await p.close();
  },
  async eyes() {
    const p = await open('sl=qd&sx=-6&sz=-2.2&pose=trafalgar');
    if (phone) await p.tap('#eyes'); else await p.keyboard.press('KeyV');
    await p.waitForTimeout(600);
    const st = () => p.evaluate(() => { const { iso, cut } = window.__victory, s = iso.sailor, d = s.figure.parent.worldToLocal(iso.camera.position.clone()); return { eyes: iso.eyes, level: cut.box?.level ?? cut.level, near: Math.hypot(d.x - s.x, d.z - s.z), h: iso.gaze.h, x: s.x, z: s.z, lens: iso.lensNow, shown: s.figure.visible, head: s.figure.userData.head.count, held: !!document.pointerLockElement }; });
    const a = await st();
    check(a.eyes && a.level === 'all' && a.near < 0.1 && a.shown && !a.head, 'through his eyes, the ship whole, his body drawn and his head not'); if (!phone) { check(a.held || await p.waitForFunction(() => document.pointerLockElement, null, { timeout: 3000 }).then(() => true, () => false), 'the mouse is taken hold of at once'); await p.evaluate(() => document.exitPointerLock()); await p.waitForTimeout(300); }
    await shot(p, 'eyes_deck');
    const { width, height } = p.viewportSize();
    await p.mouse.move(width / 2, height * 0.35); await p.mouse.down(); await p.mouse.move(width / 2 - 80, height * 0.35, { steps: 4 }); await p.mouse.up();
    const t = await st(); check(t.h < a.h - 0.2 && t.x === a.x, 'a drag turns his head and does not walk him');
    await p.keyboard.down('KeyW'); await p.waitForTimeout(900); await p.keyboard.up('KeyW');
    const w = await st(), along = (w.x - t.x) * Math.cos(t.h) - (w.z - t.z) * Math.sin(t.h);
    check(along > 0.3, `forward is where he looks (${along.toFixed(1)} m)`);
    if (!phone) { // with the mouse taken hold of
      await p.mouse.click(width / 2, height * 0.35); const locked = await p.waitForFunction(() => document.pointerLockElement, null, { timeout: 4000 }).then(() => true, () => false); check(locked, 'a click takes hold of the mouse');
      if (locked) { const u = await st(); await p.mouse.move(width / 2 + 120, height * 0.35, { steps: 4 }); await p.waitForTimeout(200); const v = await st(); check(v.h < u.h - 0.1 && v.x === u.x, 'and to the right it turns him to the right'); await p.evaluate(() => document.exitPointerLock()); await p.waitForTimeout(200); }
    }
    await p.evaluate(() => { window.__victory.iso.lens = 8; }); await p.waitForTimeout(900);
    check(await p.evaluate(() => document.body.classList.contains('spyglass')), 'the spyglass on deck');
    await shot(p, 'eyes_glass');
    await p.evaluate(() => { const { iso } = window.__victory, s = iso.sailor; s.level = 'lower'; s.x = 5; s.z = 1.9; s.respawn(); iso.gaze.h = Math.PI; iso.gaze.p = 0; }); await p.waitForTimeout(1200);
    const l = await st(); check(l.lens >= 34 && await p.evaluate(() => window.__victory.cut.inboard), 'below: no spyglass, and the light shut out');
    await shot(p, 'eyes_below');
    if (phone) await p.tap('#eyes'); else await p.keyboard.press('KeyV');
    await p.waitForTimeout(500);
    const z = await st(); check(!z.eyes && z.level === 'lower' && z.shown && z.head === 1, 'from above again, his deck opened');
    if (phone) await p.tap('#eyes'); else await p.keyboard.press('KeyV');
    await p.evaluate(() => window.__victory.setMode('free')); await p.waitForTimeout(300);
    check(await p.evaluate(() => !document.body.classList.contains('own-eyes') && window.__victory.cut.level === 'all'), 'free camera restored');
    await p.close();
  },
};
const todo = named.length ? named : Object.keys(parts), results = []; // (two at a time: more, and the frames come too slowly for what is timed)
for (let i = 0; i < todo.length; i += 2) results.push(...await Promise.allSettled(todo.slice(i, i + 2).map((k) => parts[k]())));
for (const r of results) if (r.status === 'rejected') check(false, r.reason?.message);
console.log(failed ? `${failed} failed` : 'tasks: all passed');
await b.close();
process.exit(failed ? 1 : 0);
