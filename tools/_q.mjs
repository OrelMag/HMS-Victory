import { chromium } from 'playwright-core'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url'; import { readFileSync } from 'node:fs';
const b = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 200, height: 120 } }); await p.goto(pathToFileURL(resolve('index.html')).href + '?shot=1&ui=0&t=12&pose=anchor&quality=low'); await p.waitForFunction(() => window.__ready === true);
console.log(await p.evaluate(process.argv[2])); await b.close();
