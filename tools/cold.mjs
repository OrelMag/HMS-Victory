// Load time as a first visitor has it, before any driver has cached the shaders: node tools/cold.mjs ["query"] [bundle.js]
// Every run changes a constant in each shader by a hair, so that nothing is found ready compiled.
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const salt = `1.0000${String(Date.now()).slice(-7)}`;
const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1280, height: 720 } });
p.on('pageerror', (e) => console.log('pageerror:', e.message));
await p.addInitScript((s) => { // an unused constant is dropped by the compiler, so scale a real output by it
  const src = WebGL2RenderingContext.prototype.shaderSource;
  WebGL2RenderingContext.prototype.shaderSource = function (sh, t) { const i = t.lastIndexOf('}'); const out = /out\s+(?:highp\s+)?vec4\s+(\w+)\s*;/.exec(t)?.[1]; src.call(this, sh, t.slice(0, i) + (out ? `${out} *= ${s};` : `gl_Position *= ${s};`) + t.slice(i)); };
}, salt);
await p.route('**/dist/app.js*', (r) => r.fulfill({ contentType: 'text/javascript', body: readFileSync(process.argv[3] || 'dist/app.js', 'utf8') }));
const t0 = Date.now();
await p.goto(`${pathToFileURL(resolve('index.html')).href}?${process.argv[2] || 'pose=anchor'}`);
const ok = await p.waitForFunction(() => window.__ready === true, null, { timeout: 90000 }).then(() => true, () => false);
console.log(ok ? 'cold load' : 'NOT READY after', Date.now() - t0, 'ms');
await b.close();
