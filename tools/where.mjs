// Where a model stands: node tools/where.mjs <regex>
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 400, height: 300 } });
await p.goto(pathToFileURL(resolve('index.html')).href + '?shot=1&ui=0&t=12&pose=anchor');
await p.waitForFunction(() => window.__ready === true, null, { timeout: 60000 });
console.log(await p.evaluate((re) => { const out = []; window.__victory.scene.traverse((o) => { if (o.isInstancedMesh && new RegExp(re).test(o.name)) for (let i = 0; i < o.count; i++) { const m = o.instanceMatrix.array, k = i * 16; out.push(`${o.name} ${m[k + 12].toFixed(2)} ${m[k + 13].toFixed(2)} ${m[k + 14].toFixed(2)}`); } }); return out.join('\n'); }, process.argv[2]));
await b.close();
