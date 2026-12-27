// The pictures in the README: renders them to screenshots/, only the scene, without the page's panels.
// The showcase is drawn at 3840 x 2160 into screenshots/4k/, with a copy 1920 wide for the README.
// Usage: node tools/gallery.mjs [name ...] [--out=dir]   (none named: all, two at a time)
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// A query, or [query, { live: seconds of the ship's time to let run first, eye: { at, to, fov } to stand elsewhere than the tour's stop does }].
export const SHOWCASE = {
  'full-sail': 'pose=sail&cam=-62,6,-86,2,27,0',
  'section': 'pose=anchor&cut=1&view=section&cam=1,6,59,1,6.2,0',
  'section-aft': 'pose=anchor&cut=1&cam=-14,8,17,-20,5.6,0',
  'section-fore': 'pose=anchor&cut=1&view=section&cam=20,2.5,21,17.5,1.2,0',
  'magazine': 'pose=anchor&cut=1&cam=20,-1.6,9.5,19.4,-1.9,0',
  'upper-deck': 'pose=anchor&level=upper&cam=-42,22,-24,-7,4,0',
  'stern': 'pose=anchor&cam=-50,8,-20,-26,9,0',
  'figurehead': 'pose=anchor&cam=44,8,-8,31,8.2,0',
  'great-cabin': 'tour=4',
  'galley': 'tour=5',
  'signal': ['battle=2', { live: 4, eye: { at: [-94, 20, 47], to: [-4, 29, 0], fov: 46 } }],
  'broadside': ['pose=action&fire=stbd&cam=-64,10,54,4,16,6', { live: 3.4 }],
  'quarterdeck': ['battle=6', { live: 4 }],
  'evening': 'pose=sail&time=dusk&cam=104,10,66,-6,28,0',
  'night': 'pose=anchor&time=night&cam=-55,7,-27,-20,10.5,0',
};
export const SHOTS = {
  'bow': 'pose=anchor&cam=58,5,30,16,16,0',
  'forecastle': 'pose=sail&cam=33,15,-12,19,8.5,0',
  'wheel': 'tour=3',
  'crew-messes': 'tour=6',
  'great-guns': 'tour=9',
  'gunroom': 'pose=anchor&helm=0.8&level=lower&cam=-14.5,7.6,4.5,-23,2.6,0',
};
if (process.argv[1]?.endsWith('gallery.mjs')) {
  const args = process.argv.slice(2), named = args.filter((a) => !a.startsWith('--')), out = resolve(args.find((a) => a.startsWith('--out='))?.slice(6) ?? 'screenshots');
  mkdirSync(`${out}/4k`, { recursive: true });
  const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const todo = [...Object.entries(SHOWCASE).map((s) => [...s, true]), ...Object.entries(SHOTS)].filter(([n]) => !named.length || named.includes(n));
  const lane = async () => {
    for (let s; (s = todo.shift());) {
      const [name, shot, big] = s, [q, { live = 0, eye } = {}] = [shot].flat();
      const p = await b.newPage(big ? { viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 } : { viewport: { width: 1600, height: 900 } });
      p.on('pageerror', (e) => { console.log(`${name}: ${e.message}`); process.exitCode = 1; });
      await p.goto(`${pathToFileURL(resolve('index.html')).href}?shot=1&ui=0&quality=high${live ? '' : '&t=12'}&${q}`);
      await p.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
      await p.addStyleTag({ content: 'body *:not(canvas):not(:has(canvas)) { visibility: hidden !important; }' });
      await p.evaluate(([live, eye]) => new Promise((done) => {
        const { tour, ship } = window.__victory, from = ship.time;
        if (eye) Object.assign(tour.shown, eye);
        if (live && tour.active) tour.setPaused(false);
        let n = 0;
        const wait = () => (++n > 40 && (!live || ship.time - from >= live) ? done() : requestAnimationFrame(wait)); // frames, not seconds: they are slow at this size
        wait();
      }), [live, eye]);
      const pic = await p.screenshot({ path: `${out}/${big ? '4k/' : ''}${name}.jpg`, type: 'jpeg', quality: big ? 90 : 86 });
      await p.close();
      if (big) { // the same picture, smaller
        const c = await b.newPage();
        const small = await c.evaluate(async (src) => {
          const i = new Image(); i.src = src; await i.decode();
          const k = Object.assign(document.createElement('canvas'), { width: 1920, height: 1080 }), g = k.getContext('2d');
          g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, 1920, 1080);
          return k.toDataURL('image/jpeg', 0.86).split(',')[1];
        }, `data:image/jpeg;base64,${pic.toString('base64')}`);
        writeFileSync(`${out}/${name}.jpg`, Buffer.from(small, 'base64')); await c.close();
      }
      console.log(name);
    }
  };
  await Promise.all([1, 2].map(lane));
  await b.close();
}
