// Layout report: things the Stage refused to place, counts, draw calls and triangles for some views.
import { chromium } from 'playwright-core';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', (e) => console.log('pageerror:', e.message, (e.stack || '').split('\n').slice(1, 4).join(' | ')));
p.on('console', (m) => { if (m.type() === 'error') console.log('console:', m.text().slice(0, 600)); });
const t0 = Date.now();
await p.goto(pathToFileURL(resolve('index.html')).href + '?shot=1&t=12&pose=anchor');
await p.waitForFunction(() => window.__ready === true, null, { timeout: 60000 }).catch(() => console.log('NOT READY'));
console.log('load', Date.now() - t0, 'ms');
console.log(await p.evaluate(() => { const v = window.__victory; if (!v) return 'no ship'; const s = v.ship.stock; return `${s.count} things placed, ${s.refused.length} refused\n${s.refused.join('\n')}\n${s.crowded.length} people standing in something\n${s.crowded.join('\n')}`; }));
if (/[1-9]\d* (refused|people)/.test(await p.evaluate(() => `${window.__victory?.ship.stock.refused.length ?? 1} refused ${window.__victory?.ship.stock.crowded.length ?? 1} people`))) process.exitCode = 1;
await b.close();
