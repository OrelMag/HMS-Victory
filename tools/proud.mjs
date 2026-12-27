// Do the ship's own timbers stay inside her side? Lists the decks, beams, knees, bulkheads and ladders of which any part comes through the
// planking or the bulkheads at her ends. (tools/through.mjs lets the ship's timbers pass into each other, so it does not see this.)
// usage: node tools/proud.mjs   (after npm run blend; fails if anything shows more than LIMIT outside)
import { readPack } from './solid.mjs';
import { BEAK, bSec, halfBreadth, sheer, sternX, wEnd, xBow, xStern } from '../src/config.js';
const LIMIT = 0.012, INSIDE = /^(deck_(?!poop)|frame_|pillars_|ladders_|walls_|hold_frame|hold_platform|hanging_magazines|ballast|tiller|screen_qd)/;
let bad = 0;
for (const m of readPack(new URL('../assets/structure.vmesh', import.meta.url))) {
  if (!INSIDE.test(m.name)) continue;
  let n = 0, worst = 0, at = null;
  for (let i = 0; i < m.pos.length; i += 3) {
    const [x, y, z] = [m.pos[i], m.pos[i + 1], Math.abs(m.pos[i + 2])];
    const end = x > BEAK.x && y > BEAK.y + sheer(x) ? x - BEAK.x : Math.max(x - xBow(y), (z < bSec(y) * wEnd(y) ? sternX(z, y) : xStern(y)) - x);
    const out = end > 0 ? end : z - (x < xStern(y) + 0.02 ? bSec(y) * wEnd(y) : halfBreadth(x, y));
    if (out > LIMIT) { n++; if (out > worst) { worst = out; at = [x, y, m.pos[i + 2]].map((v) => v.toFixed(2)).join(', '); } }
  }
  if (n) { bad++; console.log(`${m.name.padEnd(16)} ${String(n).padStart(5)} points outside, ${(worst * 100).toFixed(1)} cm at worst, at ${at}`); }
}
console.log(bad ? `${bad} models show through her side` : 'nothing shows through her side');
process.exitCode = bad ? 1 : 0;
