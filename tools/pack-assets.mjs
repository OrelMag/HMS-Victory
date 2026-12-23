// Packs the libraries exported from Blender (assets/*.vmesh) into dist/assets.js: gzipped and
// base64-coded in a plain script, so the page still opens straight from disk.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import { readPack, openness } from './solid.mjs';
const [from, to] = process.argv.slice(2); // another folder and file, for a quick look at a few models
const dir = from ? pathToFileURL(resolve(from) + '/') : new URL('../assets/', import.meta.url);
let out = '// Built by tools/pack-assets.mjs from blender/*.blend. Do not edit.\nwindow.VICTORY_ASSETS={', total = 0;
const solid = [];
for (const f of readdirSync(dir).filter((n) => n.endsWith('.vmesh')).sort()) {
  const z = gzipSync(readFileSync(new URL(f, dir)), { level: 9 }).toString('base64');
  out += `\n${JSON.stringify(f.slice(0, -6))}:"${z}",`;
  total += z.length;
  // Closed bodies, which show a sawn face where a cut goes through them (people are never sawn).
  if (f !== 'people.vmesh') for (const m of readPack(new URL(f, dir))) { const o = openness([m]); if (o.sheet < 0.03 * o.total) solid.push(m.name); }
  console.log(f.padEnd(20), (z.length / 1e6).toFixed(2), 'MB');
}
writeFileSync(to || new URL('../dist/assets.js', import.meta.url), out + `\n};\nwindow.VICTORY_SOLID=${JSON.stringify(solid)};\n`);
console.log((to || 'dist/assets.js').padEnd(20), (total / 1e6).toFixed(2), 'MB');
