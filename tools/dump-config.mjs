// Writes the ship's dimensions for the Blender scripts, so src/config.js stays the only source.
// The hull functions are ported to Python in blender/lib/ship.py; the samples check the port.
import * as C from '../src/config.js';
import { rigSpec } from '../src/rigspec.js';
import { roomWallSegments, SKIN, SKINS, DOOR } from '../src/walls.js';
import { writeFileSync } from 'node:fs';
const pick = {};
for (const [k, v] of Object.entries(C)) if (typeof v !== 'function') pick[k] = v;
const LAD = C.HATCHES.filter((h) => h.ladder).map((h) => ({ h: h.name, s: C.ladderwayLadder(h, 1), p: C.ladderwayLadder(h, -1) }));
const samples = [];
for (let x = -30; x <= 32; x += 1.7) for (let h = -7; h <= 12; h += 1.3) samples.push([x, h, C.halfBreadth(x, h), C.railTop(x), C.sheer(x), C.xBow(h), C.xStern(h)]);
writeFileSync(new URL('../blender/config.json', import.meta.url), JSON.stringify({ ...pick, samples, rig: rigSpec(), walls: roomWallSegments(), SKIN, SKINS, DOOR, LAD, HOLDLAD: C.holdLadder() }));
