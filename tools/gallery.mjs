// The pictures in the README: renders them to screenshots/, only the scene, without the page's panels.
// Usage: node tools/gallery.mjs [name ...] [--out=dir]   (none named: all, four at a time)
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const SHOTS = {
  'full-sail': 'pose=sail&cam=-90,12,-70,0,27,0',
  'bow': 'pose=anchor&cam=58,5,30,16,16,0',
  'figurehead': 'pose=anchor&cam=41,8.5,9,31,7.8,0',
  'stern': 'pose=anchor&cam=-52,9,-24,-27,7.5,0',
  'section-aft': 'pose=anchor&cut=1&cam=-14,8,17,-20,5.6,0',
  'quarterdeck': 'pose=anchor&cam=6,17,13,-10,7.5,0',
  'forecastle': 'pose=sail&cam=33,15,-12,19,8.5,0',
  'upper-deck': 'pose=anchor&level=upper&cam=18,17,13,2,5,0',
  'wheel': 'tour=3',
  'great-cabin': 'tour=4',
  'crew-messes': 'tour=6',
  'great-guns': 'tour=9',
  'gunroom': 'pose=anchor&helm=0.8&level=lower&cam=-14.5,7.6,4.5,-23,2.6,0',
  'evening': 'pose=sail&time=dusk&cam=100,14,58,0,27,0',
};
if (process.argv[1]?.endsWith('gallery.mjs')) {
  const args = process.argv.slice(2), named = args.filter((a) => !a.startsWith('--')), out = resolve(args.find((a) => a.startsWith('--out='))?.slice(6) ?? 'screenshots');
  mkdirSync(out, { recursive: true });
  const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
  const todo = Object.entries(SHOTS).filter(([n]) => !named.length || named.includes(n));
  const lane = async () => {
    for (let s; (s = todo.shift());) {
      const [name, q] = s, p = await b.newPage({ viewport: { width: 1600, height: 900 } });
      p.on('pageerror', (e) => { console.log(`${name}: ${e.message}`); process.exitCode = 1; });
      await p.goto(`${pathToFileURL(resolve('index.html')).href}?shot=1&ui=0&quality=high&t=12&${q}`);
      await p.waitForFunction(() => window.__ready === true, null, { timeout: 120000 });
      await p.addStyleTag({ content: 'body *:not(canvas):not(:has(canvas)) { visibility: hidden !important; }' });
      await p.waitForTimeout(900);
      await p.screenshot({ path: `${out}/${name}.jpg`, type: 'jpeg', quality: 86 });
      console.log(name); await p.close();
    }
  };
  await Promise.all([1, 2, 3, 4].map(lane));
  await b.close();
}
