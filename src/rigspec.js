// Mast and spar dimensions as plain numbers: used by the rig in the page and by the Blender scripts.
import { MASTS, MAST_FOOT, YARDS, deckY } from './config.js';

// Main-mast dimensions (heights above the waterline). Other masts scale about the upper deck.
export const MAIN = {
  lowerHead: 34.0, topY: 30.6, topLen: 5.3, topW: 7.1, rLower: [0.5, 0.4],
  topmastHeel: 29.6, topmastHead: 50.4, crossY: 47.0, crossW: 4.6, rTop: [0.33, 0.22],
  tgHeel: 46.4, tgHead: 58.4, poleHead: 63.4, rTg: [0.19, 0.08],
  yards: [
    // Slung clear below the futtock staves, and the upper yards below the stays they hoist under.
    { name: 'course', ySet: 27.5, yLow: 27.5, r: 0.33, head: 'lowerHead' },
    { name: 'topsail', ySet: 45.4, yLow: 35.0, r: 0.25, head: 'topmastHead' },
    { name: 'topgallant', ySet: 57.1, yLow: 52.2, r: 0.16, head: 'tgHead' },
    { name: 'royal', ySet: 62.2, yLow: 58.9, r: 0.11, head: 'poleHead' },
  ],
};

export function mastSpec(name) {
  const cfg = MASTS[name], s = cfg.scale, d0 = deckY('upper', cfg.x);
  const H = (h) => d0 + (h - 5.76) * s;
  const h = { topLen: MAIN.topLen * s, topW: MAIN.topW * s, crossW: MAIN.crossW * s };
  for (const k of ['lowerHead', 'topY', 'topmastHeel', 'topmastHead', 'crossY', 'tgHeel', 'tgHead', 'poleHead']) h[k] = H(MAIN[k]);
  const k = 0.75 + 0.25 * s;
  const [rl0, rl1] = MAIN.rLower.map((v) => v * k), [rt0, rt1] = MAIN.rTop.map((v) => v * k), [rg0, rg1] = MAIN.rTg.map((v) => v * k);
  const dTop = rl1 + rt0 + 0.05; // the topmast stands before the lower masthead
  const dTg = dTop + rt1 + rg0 + 0.03;
  const yards = MAIN.yards.map((y) => {
    const r = y.r * k;
    const off = y.name === 'course' ? rl1 + r + 0.1 : y.name === 'topsail' ? dTop + rt1 + r + 0.05 : dTg + r + 0.18;
    return { name: y.name, L: YARDS[name][y.name], r, ySet: H(y.ySet), yLow: H(y.yLow), off, head: y.head };
  });
  return { name, x: cfg.x, scale: s, rake: cfg.rake, foot: MAST_FOOT[name], d0, h, rl0, rl1, rt0, rt1, rg0, rg1, dTop, dTg, yards };
}

// The bowsprit: a point on its line (x, y), its steeve, and how far along from there its heel begins, stepped before the foremast.
export const BOWSPRIT = { x: 21.2, y: deckY('qd', 21.2) - 2.1, from: 3.0, steeve: 33, spritL: 19.66, spritR: 0.2 };
export const GAFF_L = 13.9, BOOM_L = 22.25;

export function rigSpec() {
  return {
    masts: Object.fromEntries(Object.keys(MASTS).map((n) => [n, mastSpec(n)])),
    bowsprit: BOWSPRIT, gaffL: GAFF_L, boomL: BOOM_L,
  };
}
