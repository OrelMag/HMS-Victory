// Packs the libraries exported from Blender (assets/*.vmesh) into dist/assets.js: gzipped and
// base64-coded in a plain script, so the page still opens straight from disk.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
const dir = new URL('../assets/', import.meta.url);
let out = '// Built by tools/pack-assets.mjs from blender/*.blend. Do not edit.\nwindow.VICTORY_ASSETS={', total = 0;
for (const f of readdirSync(dir).filter((n) => n.endsWith('.vmesh')).sort()) {
  const z = gzipSync(readFileSync(new URL(f, dir)), { level: 9 }).toString('base64');
  out += `\n${JSON.stringify(f.slice(0, -6))}:"${z}",`;
  total += z.length;
  console.log(f.padEnd(20), (z.length / 1e6).toFixed(2), 'MB');
}
writeFileSync(new URL('../dist/assets.js', import.meta.url), out + '\n};\n');
console.log('dist/assets.js'.padEnd(20), (total / 1e6).toFixed(2), 'MB');
