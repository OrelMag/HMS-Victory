// The site's icon: the ship herself, taken out of the sea and photographed in a studio, on a dark floor that mirrors her
// (a warm key light from one side, a cool light behind).
// Usage: node tools/icon.mjs [--out=dir]   (default: icons/)
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const out = resolve(process.argv.find((a) => a.startsWith('--out='))?.slice(6) || 'icons');
mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 2048, height: 2048 } });
p.on('pageerror', (e) => { console.log('pageerror:', e.message); process.exitCode = 1; });
await p.goto(pathToFileURL(resolve('index.html')).href + '?shot=1&ui=0&t=12&quality=high&pose=sail&weather=clear');
await p.waitForFunction(() => window.__ready === true, null, { timeout: 90000 });

// Her picture above the water and her picture in the floor, each cut out along her outline.
const sitter = await p.evaluate(async () => {
  window.requestAnimationFrame = () => 0; // the page's own drawing stops
  await new Promise((r) => setTimeout(r, 200));
  const { scene, ship, camera, env, post } = window.__victory, r = post.renderer, root = ship.root;
  const V = camera.position.constructor, C = env.sun.color.constructor, Light = env.sun.constructor;
  for (const o of scene.children) if (o !== root && !o.isLight && o !== env.sun.target) o.visible = false;
  root.traverse((o) => { if (/gull/i.test(o.name)) o.visible = false; });
  root.position.set(0, 0, 0); root.rotation.set(0, 0, 0);
  scene.fog.near = 1e5; scene.fog.far = 2e5;
  // From off the starboard bow, low, through a long lens (the bow is +x, starboard +z).
  const dir = new V(1, 0.05, 0.9).normalize(), at = new V(3, 27, 0), side = new V(0, 1, 0).cross(dir).normalize();
  camera.fov = 14; camera.near = 50; camera.far = 1200; camera.aspect = 1;
  camera.position.copy(at).addScaledVector(dir, 330); camera.lookAt(at); camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
  env.sun.position.copy(dir).multiplyScalar(75).addScaledVector(side, 120).add(new V(0, 75, 0)); env.sun.color.set('#ffe0b0'); env.sun.intensity = 5.6;
  env.hemi.intensity = 0.12; scene.environmentIntensity *= 0.32;
  const rim = new Light('#86bcff', 5); rim.position.copy(dir).multiplyScalar(-130).addScaledVector(side, -55).add(new V(0, 60, 0)); scene.add(rim);
  const Plane = env.sun.shadow.getFrustum().planes[0].constructor, water = new Plane(new V(0, 1, 0), 0); r.clippingPlanes = [water]; // she stands on her waterline
  post.sheet.position.y = -1e4;
  const w = r.domElement.width, grab = () => { const c = document.createElement('canvas'); c.width = c.height = w; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(r.domElement, 0, 0); return [c, g, g.getImageData(0, 0, w, w)]; };
  const shoot = () => {
    const flat = (col) => { scene.background = new C(col); r.setRenderTarget(null); r.render(scene, camera); return grab()[2].data; };
    const dark = flat('#000000'), light = flat('#ffffff'); // what tells them apart is what is not ship
    scene.background = new C('#0c2036'); post.setCamera(camera); post.render(false, false, 0);
    const [c, g, img] = grab(); for (let i = 0; i < img.data.length; i += 4) img.data[i + 3] = 255 - Math.max(0, light[i + 1] - dark[i + 1]);
    g.putImageData(img, 0, 0); return [c, img.data];
  };
  const [up, d] = shoot(); let x0 = w, x1 = 0, y0 = w, y1 = 0;
  for (let i = 3; i < d.length; i += 4) if (d[i] > 90) { const k = (i - 3) / 4, x = k % w, y = (k - x) / w; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  root.scale.y = -1; root.updateMatrixWorld(true); water.normal.y = -1;
  const [down] = shoot();
  return { up: up.toDataURL(), down: down.toDataURL(), w, x0, x1, y0, y1 };
});

// The picture: a navy backdrop lit from behind her, the floor, and she on it. `full`: square to the edges, for phones that round it themselves.
// `fill`: how much of the width she takes; the small ones have her larger, on a plain lighter blue that her dark hull stands out from.
const q = await b.newPage({ viewport: { width: 1024, height: 1024 } });
const draw = (o) => q.evaluate(async ({ sitter, size, full, fill, lift, small }) => {
  const load = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.src = src; });
  const [up, down] = await Promise.all([load(sitter.up), load(sitter.down)]), N = 1024, { x0, x1, y0, y1 } = sitter;
  const canvas = (n) => { const c = document.createElement('canvas'); c.width = c.height = n; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; return [c, g]; };
  const [c, g] = canvas(N), ramp = (gr, ...stops) => { for (const [k, col] of stops) gr.addColorStop(k, col); return gr; };
  g.beginPath(); g.roundRect(0, 0, N, N, full ? 0 : N * 0.225); g.clip();
  const k = Math.min(N * fill / (x1 - x0), N * (small ? 0.9 : 0.8) / (y1 - y0)), h = (y1 - y0) * k, foot = small ? (N + h) / 2 : N * 0.855, ox = N / 2 - (x0 + x1) / 2 * k, oy = foot - y1 * k;
  g.fillStyle = ramp(g.createLinearGradient(0, 0, 0, N), ...(small ? [[0, '#1d4f7c'], [1, '#3f86b8']] : [[0, '#12314f'], [1, '#07131f']])); g.fillRect(0, 0, N, N);
  if (!small) { g.fillStyle = ramp(g.createRadialGradient(N * 0.5, N * 0.42, 0, N * 0.5, N * 0.42, N * 0.62), [0, '#4f86ad'], [0.45, 'rgba(48,98,138,0.75)'], [1, 'rgba(20,52,82,0)']); g.fillRect(0, 0, N, N); }
  const line = foot - 40 * N / 1024; // where the floor meets the backdrop
  if (!small) { g.fillStyle = ramp(g.createLinearGradient(0, line, 0, N), [0, 'rgba(4,12,22,0)'], [0.12, 'rgba(4,12,22,0.6)'], [1, 'rgba(3,8,15,0.92)']); g.fillRect(0, line, N, N); }
  if (!small) {
    const [m, mg] = canvas(N); mg.filter = 'blur(2.5px)'; mg.drawImage(down, ox, oy, sitter.w * k, sitter.w * k); mg.filter = 'none';
    mg.globalCompositeOperation = 'destination-in'; mg.fillStyle = ramp(mg.createLinearGradient(0, foot - 30, 0, N), [0, 'rgba(0,0,0,0.6)'], [1, 'rgba(0,0,0,0.08)']); mg.fillRect(0, 0, N, N);
    g.drawImage(m, 0, 0);
  }
  g.filter = `brightness(${lift}) contrast(1.06) saturate(1.12)`; g.drawImage(up, ox, oy, sitter.w * k, sitter.w * k); g.filter = 'none';
  if (!full && !small) { g.strokeStyle = ramp(g.createLinearGradient(0, 0, 0, N), [0, 'rgba(255,255,255,0.35)'], [0.3, 'rgba(255,255,255,0.05)'], [1, 'rgba(255,255,255,0.04)']); g.lineWidth = 6; g.beginPath(); g.roundRect(0, 0, N, N, N * 0.225); g.stroke(); }
  let from = c, n = N; while (n / 2 >= size) { n /= 2; const [t, tg] = canvas(n); tg.drawImage(from, 0, 0, n, n); from = t; } // by halves, so that nothing is skipped
  const [t, tg] = canvas(size); tg.drawImage(from, 0, 0, size, size); return t.toDataURL();
}, { sitter, ...o });
for (const [name, o] of Object.entries({
  'icon-512': { size: 512, fill: 0.86, lift: 1.12 },
  'icon-192': { size: 192, fill: 0.88, lift: 1.15 },
  'icon-32': { size: 32, fill: 0.94, lift: 1.3, small: true },
  'icon-16': { size: 16, fill: 0.94, lift: 1.35, small: true },
  'apple-touch-icon': { size: 180, fill: 0.84, lift: 1.15, full: true },
})) writeFileSync(`${out}/${name}.png`, Buffer.from((await draw(o)).split(',')[1], 'base64'));
await b.close();
