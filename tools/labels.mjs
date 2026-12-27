// The label mode: has everything aboard its words, and does a click find what is drawn there?
// words: every mesh, every timber of the merged meshes and every rope, in all poses, by day and night. clicks: a grid of them over views of her
// whole, peeled, cut, with a room open, X-rayed and with the sailor; what was found is lit up, and the spot clicked must change on the screen:
// if something else were drawn before it, it would not. Usage: node tools/labels.mjs [words|hands|phone|view name ...]
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { BEAMS_AT, KNEES, FORKS, PILLARS, RIDERS, SKIDS, halfBreadth, deckY } from '../src/config.js';
import { skin } from '../src/walls.js';

const VIEWS = {
  whole: 'pose=sail&view=quarter', stern: 'pose=anchor&view=stern', bow: 'pose=sail&view=head', deck: 'pose=trafalgar&cam=8,14,9,16,7,0', peeled: 'pose=anchor&level=lower&cam=-4,15,13,0,2,0', cut: 'pose=anchor&cut=1&cam=4,6,26,4,2,0',
  framing: 'pose=anchor&cut=0.6&cam=-6,3,14,-7,2,0', section: 'pose=sail&view=section', room: 'pose=anchor&room=Great', xray: 'pose=sail&xray=1&cam=3,7,30,3,4,0', below: 'pose=anchor&cam=0,3,1.5,9,2.2,-2', sailor: 'pose=anchor&mode=sailor&sl=lower&sx=3&sz=0', hold: 'pose=anchor&mode=sailor&sl=hold&sx=-8&sz=-1',
};
// How many of each timber there must be, from the plan the models are built on: so that none goes by the name of another.
const DUE = { hold_frame: { rider: RIDERS.length, mastStep: 3, breastHook: 3, crutch: 3, keelson: 1, ballastBoards: 2 }, waist: { skidBeam: SKIDS.length }, hull_keel_tex: { keel: 1, falseKeel: 1, stem: 1, sternpost: 1, kneeOfHead: 3 /* the timber under the bowsprit, the horn up to the figure, and the piece up the stem */ }, hull_head: { seatOfEase: 90 } };
for (const [d, list] of Object.entries(BEAMS_AT)) {
  const gun = ['lower', 'middle', 'upper'].includes(d), wide = (x) => { const y = deckY(d, x) - 0.39; return halfBreadth(x, y) - skin(x, y) + 0.03 >= 1.6; }; // (as in blender/libs/structure.py)
  DUE[`frame_${d}`] = { beam: list.filter((q) => !q.z0).length, halfBeam: 2 * list.filter((q) => q.z0).length, forkBeam: gun ? 2 * FORKS.length : 0, hangingKnee: 2 * KNEES[d].filter((k, i) => k && wide(list[i].x)).length, waterway: d === 'poop' ? 0 : 2,
    partners: d === 'poop' ? 4 : 12, mastCarling: d === 'poop' ? 2 : 6, mastChock: d === 'poop' ? 2 : 6, bowspritStep: d === 'middle' ? 4 : 0, bowspritPartners: d === 'upper' ? 3 : 0, breastHook: d === 'lower' || d === 'middle' ? 1 : 0 };
}
for (const [d, list] of Object.entries(PILLARS)) DUE[`pillars_${d}`] = { pillar: 3 * list.length };
for (const m of ['fore', 'main', 'mizzen']) DUE[`mast_${m}`] = { lowerMast: 1, masthead: 1, mastCoat: 1, hounds: 2, trestletrees: 6 };
const url = pathToFileURL(resolve('index.html')).href, want = process.argv.slice(2), b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const say = []; let bad = 0; const fail = (t) => { bad++; say.push(`FAIL  ${t}`); };
const open = async (q, w = 800, h = 500) => { const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', (e) => fail(`page error: ${e.message}`)); await p.goto(`${url}?shot=1&ui=0&t=12&${q}`); await p.waitForFunction(() => window.__ready === true, null, { timeout: 60000 }); return p; };

async function wording() {
  const p = await open('quality=low&pose=anchor', 200, 120);
  const r = await p.evaluate(() => {
    const { ship: s, scene, labels: L } = window.__victory, none = new Set(), n = { things: 0, timbers: 0, ropes: new Set() }, many = {}, seen = new Set();
    const look = () => {
      s.body.traverse((o) => { if (o.userData.ropes) for (const g of o.userData.ropes.segs ?? []) if (!o.userData.part) n.ropes.add(g[2]); });
      scene.traverse((o) => {
        if (!o.isMesh || o.userData.section || o === s.crew.group || o.parent === s.crew.group || seen.has(o) || !L.picker.known(o)) return; seen.add(o);
        if (L.isSplit(o)) for (const c of L.census(o)) { n.timbers++; const T = many[o.name] ??= {}; T[c.id] = (T[c.id] ?? 0) + 1; if (!c.id || !L.words({ id: c.id, model: o.name })) none.add(`${o.name}: ${c.id} at ${c.c.map((v) => v.toFixed(1))} size ${c.s.map((v) => v.toFixed(2))}`); }
        else if (!o.userData.ropes || o.userData.part) { n.things++; const t = L.picker.tell({ o, q: { faceIndex: 0 }, p: { x: 0, y: 5, z: 7 } }); if (!t.id || !L.words({ ...t, model: o.name })) none.add(`mesh ${o.name || o.geometry.name || '(no name)'} under ${o.parent.name}: ${t.id}`); }
      });
    };
    for (const pose of ['anchor', 'sail', 'trafalgar', 'action']) for (const w of [[-135, 0.6], [-160, 0.2], [-70, 0.9], [90, 0.5]]) { s.setPose(pose, true); s.setWind(...w, true); if (pose === 'anchor') s.hoist.set(w[0] === 90, true); s.night = w[0] === 90 ? 1 : 0; s.update(1, 0.016); s.update(2, 0.016); look(); }
    s.damage.set({ holes: 1, wheel: true, mizzen: true, wreck: true }); s.signal.show(true); s.update(3, 0.016); look();
    for (const t of n.ropes) if (L.plainRope(t) || /undefined|\{/.test(L.words({ id: 'rope', tag: t }).name)) none.add(`rope "${t}"`);
    return { none: [...none], things: n.things, timbers: n.timbers, ropes: n.ropes.size, many };
  });
  for (const t of r.none) fail(`no words for ${t}`);
  let right = 0; for (const [o, T] of Object.entries(DUE)) for (const [id, k] of Object.entries(T)) if ((r.many[o]?.[id] ?? 0) === k) right++; else fail(`${o}: ${r.many[o]?.[id] ?? 0} taken for ${id}, by the plan there are ${k}`);
  say.push(`counts: ${right} kinds of timber as many as the plan has`);
  say.push(`words: ${r.things} meshes, ${r.timbers} separate timbers and ${r.ropes} ropes looked at, ${r.none.length} without words`); await p.close();
}

async function clicks(name) {
  const p = await open(`labels&${VIEWS[name]}`); await p.waitForTimeout(300);
  const r = await p.evaluate(async () => {
    const { labels: L } = window.__victory, el = document.querySelector('#app canvas'), c = document.createElement('canvas'), W = innerWidth, H = innerHeight; c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true }), frame = () => new Promise((f) => requestAnimationFrame(() => requestAnimationFrame(f))), shot = (x, y) => { g.drawImage(el, 0, 0, W, H); return g.getImageData(x - 3, y - 3, 7, 7).data; };
    const out = { n: 0, lit: 0, sky: 0, ids: {}, wrong: [], none: [], ms: [] };
    for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) {
      const x = Math.round((i + 0.5) / 9 * W), y = Math.round((j + 0.5) / 6 * H); L.clear(); await frame(); const a = shot(x, y), t = performance.now(), hit = L.ask(x, y); out.ms.push(performance.now() - t); out.n++;
      if (!hit) { out.sky++; continue; } const id = hit.id === 'rope' ? hit.tag : hit.id; out.ids[id] = (out.ids[id] ?? 0) + 1; if (id !== 'man' && !hit.words) out.none.push(id);
      if (!L.mark || hit.sawn || hit.tag !== undefined) continue; // (a sawn face is drawn for itself; a rope may be a hair beside the spot)
      L.mark.g.children[0].visible = false; await frame(); const z = shot(x, y); let d = 0; for (let k = 0; k < a.length; k++) d = Math.max(d, Math.abs(a[k] - z[k])); // (a straw may lie a hair beside the very spot)
      out.lit++; if (d < 12) out.wrong.push(`${id} at ${x},${y}`);
    }
    return out;
  });
  const ms = r.ms.sort((a, c) => a - c);
  say.push(`${name}: ${r.n} clicks, ${r.sky} on the sky, ${Object.keys(r.ids).length} different things; ${r.lit} lit up, ${r.wrong.length} not seen where clicked; ${ms[ms.length >> 1].toFixed(0)} ms, at most ${ms.at(-1).toFixed(0)}\n      ${Object.entries(r.ids).map(([k, v]) => (v > 1 ? `${k} ${v}` : k)).join(', ')}`);
  for (const t of r.none) fail(`${name}: nothing said of ${t}`); if (r.wrong.length > r.lit * 0.05) fail(`${name}: ${r.wrong.join('; ')}`); else if (r.wrong.length) say.push(`      (beside the mark: ${r.wrong.join('; ')})`);
  await p.close();
}

// By hand: the button, a real click, a click after the pose has changed (what moved must be found where it is now), Escape.
async function hands() {
  const p = await b.newPage({ viewport: { width: 1200, height: 700 } }); p.on('pageerror', (e) => fail(`page error: ${e.message}`));
  await p.goto(`${url}?shot=1&t=12&pose=action&cam=0,5,26,0,3.6,0`); await p.waitForFunction(() => window.__ready === true, null, { timeout: 60000 });
  await p.click('#ask'); const spot = () => p.evaluate(() => { const { ship, camera } = window.__victory, g = ship.guns.ports.find((q) => q.side === 1 && q.tier.name === 'middle' && Math.abs(q.x) < 2), v = ship.guns.muzzle(g).addScaledVector(g.out, -0.35); ship.body.localToWorld(v).project(camera); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; });
  const at = await spot(), title = () => p.evaluate(() => (getComputedStyle(document.getElementById('info')).display === 'none' ? null : document.querySelector('#info h2').textContent)); await p.mouse.click(...at); const one = await title();
  await p.evaluate(() => { window.__victory.ship.setPose('sail', true); }); await p.waitForTimeout(400); await p.mouse.click(...at); const two = await title();
  await p.keyboard.press('Escape'); const three = await title(); await p.keyboard.press('Escape'); const off = await p.evaluate(() => !document.body.classList.contains('asking'));
  for (const [ok, t] of [[/24-pounder|Tampion/.test(one), `the gun run out: "${one}"`], [two === 'Port lid', `the same spot with the port shut: "${two}"`], [three === null && off, 'Escape shuts the note, then the mode']]) if (ok) say.push(`PASS  ${t}`); else fail(t);
  await p.close();
}

// On a phone: the panel gets out of the way, and a tap asks.
async function phone() {
  const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), p = await c.newPage(); p.on('pageerror', (e) => fail(`page error: ${e.message}`));
  await p.goto(`${url}?shot=1&t=12&pose=anchor&cam=0,6,30,0,5,0`); await p.waitForFunction(() => window.__ready === true, null, { timeout: 60000 });
  await p.tap('#collapse'); await p.tap('#ask'); const shut = await p.evaluate(() => document.getElementById('ui').classList.contains('collapsed')); await p.touchscreen.tap(195, 420);
  const r = await p.evaluate(() => { const i = document.getElementById('info').getBoundingClientRect(), a = document.getElementById('ask-bar').getBoundingClientRect(); return { title: document.querySelector('#info h2')?.textContent, fits: i.height > 0 && i.left >= 0 && i.right <= innerWidth && i.bottom <= innerHeight && a.right <= innerWidth && a.bottom < i.top }; });
  await p.screenshot({ path: 'screenshots/tmp/labels-phone.png' }); await p.tap('#ask-bar button'); const off = await p.evaluate(() => !window.__victory.labels.on);
  if (shut && r.title && r.fits && off) say.push(`PASS  on a phone a tap finds: "${r.title}"`); else fail(`phone: panel shut ${shut}, ${JSON.stringify(r)}, off ${off}`);
  await c.close();
}

const jobs = [...(!want.length || want.includes('phone') ? [phone] : []), ...(!want.length || want.includes('words') ? [wording] : []), ...(!want.length || want.includes('hands') ? [hands] : []), ...Object.keys(VIEWS).filter((v) => !want.length || want.includes(v)).map((v) => () => clicks(v))];
await Promise.all([0, 1, 2, 3].map(async () => { while (jobs.length) { try { await jobs.shift()(); } catch (e) { fail(e.message.slice(0, 300)); } } }));
console.log(say.join('\n')); console.log(bad ? `${bad} FAILED` : 'all is well'); await b.close(); process.exitCode = bad ? 1 : 0;
