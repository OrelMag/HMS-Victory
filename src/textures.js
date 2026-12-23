// Procedural canvas textures: hull paint, decks, stern, sails, flags, water detail.
import * as THREE from 'three';
import {
  TEX_X0, TEX_X1, TEX_H0, TEX_H1, sheer, portList, BANDS, COPPER_TOP, DECK,
  STERN_WINDOWS, SCUPPERS,
} from './config.js';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

// Small deterministic PRNG so textures look the same every load.
export function rng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function toTexture(c, { srgb = true, repeat = false, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  t.needsUpdate = true;
  return t;
}

// 1805 colours after Goodwin's reading of the dockyard accounts: no red at all; the "black"
// was a deep slate grey and the yellow a pale ochre mixed with white.
export const COLORS = {
  black: '#2a2d30',
  ochre: '#cfa65a',
  red: '#a88a52', // port reveals: ochre in shadow (kept as a key for older code)
  deck: '#b49c76',
  canvas: '#e8dfc8',
  copper: '#a8603a',
  gold: '#d4a640',
};

// ---------- Hull side ----------
// What the weather and the scuppers have left on her side: half grey is clean, darker is stained,
// lighter is bleached or salt. Laid over the paint by the shader in planks.js.
export function hullStains() {
  const W = 4096, H = 1024, c = canvas(W, H), g = c.getContext('2d'), rand = rng(7);
  const sx = W / (TEX_X1 - TEX_X0), sy = H / (TEX_H1 - TEX_H0), px = (x) => (x - TEX_X0) * sx, py = (hs) => (TEX_H1 - hs) * sy;
  g.fillStyle = 'rgb(128,128,128)'; g.fillRect(0, 0, W, H);
  // A run of dirty water: a tapering, wandering thread that spreads and fades as it goes down.
  const run = (x, y, w, len, col, a) => {
    const n = 14, lean = (rand() - 0.5) * 0.25; let at = x;
    for (let i = 0; i < n; i++) {
      const f = i / n, y0 = y + len * f, h = len / n + 0.6, spread = w * (0.55 + 0.7 * f);
      at += (rand() - 0.5) * w * 0.22 + lean * w * 0.2;
      const q = g.createLinearGradient(at - spread, 0, at + spread, 0), al = a * (1 - f) ** 1.3;
      q.addColorStop(0, `rgba(${col},0)`); q.addColorStop(0.35 + rand() * 0.3, `rgba(${col},${al})`); q.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = q; g.fillRect(at - spread, y0, spread * 2, h);
    }
  };
  const DIRT = '46,34,22', RUST = '92,44,18', SALT = '176,176,168';
  for (const p of portList()) {
    const t = p.tier, x0 = px(p.x - t.w / 2), w = t.w * sx, foot = py(p.y - sheer(p.x) - t.h / 2);
    for (let k = 0; k < 9; k++) run(x0 + rand() * w, foot, 2 + rand() * 7, (0.25 + rand() * rand() * 1.9) * sy, DIRT, 0.25 + rand() * 0.4);
    for (const f of [0.22, 0.78]) if (rand() < 0.75) run(x0 + w * f, foot - t.h * sy, 2 + rand() * 3, (0.9 + rand() * 1.1) * sy, RUST, 0.3 + rand() * 0.35); // the hinges weep
  }
  for (const d of ['lower', 'middle', 'upper']) for (const x of SCUPPERS[d]) {
    const cx = px(x), cy = py(DECK[d] - 0.05);
    for (let k = 0; k < 4; k++) run(cx + (rand() - 0.5) * 8, cy, 4 + rand() * 7, (0.8 + rand() * 1.4) * sy, k ? DIRT : RUST, 0.4 + rand() * 0.25);
    g.fillStyle = 'rgb(150,152,154)'; g.beginPath(); g.ellipse(cx, cy, 6.5, 4.4, 0, 0, 7); g.fill(); // lead
    g.fillStyle = 'rgb(6,5,4)'; g.beginPath(); g.ellipse(cx, cy, 4, 2.8, 0, 0, 7); g.fill();
  }
  // Rain runs from the rail, and salt dries on the lower strakes.
  for (let i = 0; i < 700; i++) run(rand() * W, py(8.4 - rand() * 8), 1.5 + rand() * 6, (0.3 + rand() * 1.4) * sy, rand() < 0.65 ? DIRT : SALT, 0.05 + rand() * 0.16);
  return toTexture(c, { srgb: false, aniso: 16 });
}

// ---------- Inside face of the hull planking ----------
// Same mapping as the outside, so gunports line up: bare wood in the hold, whitewash on the
// orlop, pale ochre between the gun decks.
export function interiorHullTexture() {
  const W = 4096, H = 1024;
  const c = canvas(W, H), g = c.getContext('2d');
  const sx = W / (TEX_X1 - TEX_X0), sy = H / (TEX_H1 - TEX_H0);
  const px = (x) => (x - TEX_X0) * sx;
  const py = (hs) => (TEX_H1 - hs) * sy;
  const band = (a, b, col) => { g.fillStyle = col; g.fillRect(0, py(b), W, py(a) - py(b)); };
  band(TEX_H0, DECK.orlop, '#7a6549');
  band(DECK.orlop, DECK.lower, '#d8d0bd');
  band(DECK.lower, TEX_H1, '#c9a965');
  // Clamps and waterways: heavier dark strakes along each deck.
  for (const d of ['orlop', 'lower', 'middle', 'upper', 'qd']) {
    g.fillStyle = 'rgba(60,40,20,0.55)';
    g.fillRect(0, py(DECK[d] + 0.3), W, 0.3 * sy);
    g.fillRect(0, py(DECK[d] - 0.25), W, 0.25 * sy);
  }
  for (const p of portList()) {
    const t = p.tier;
    const hs = p.y - sheer(p.x);
    const x0 = px(p.x - t.w / 2), y0 = py(hs + t.h / 2);
    g.fillStyle = '#9c7f48';
    g.fillRect(x0, y0, t.w * sx, t.h * sy);
    g.fillStyle = '#120b06';
    g.fillRect(x0 + 0.08 * sx, y0 + 0.08 * sy, (t.w - 0.16) * sx, (t.h - 0.16) * sy);
  }
  return toTexture(c, { aniso: 16 });
}

// ---------- Stern face ----------
// u: 0..1 across (port..starboard), v: height from h0..h1.
export const STERN_H0 = -2.4, STERN_H1 = 13.6;
// Paint only: the windows are openings in the stern (STERN_WINDOWS), with sashes and glass of their own.
export function sternTexture(widthAt) {
  const W = 2048, H = 2048, c = canvas(W, H), g = c.getContext('2d');
  const py = (h) => (STERN_H1 - h) / (STERN_H1 - STERN_H0) * H;
  const s0 = sheer(-28.5);
  g.fillStyle = COLORS.black;
  g.fillRect(0, 0, W, H);

  // Copper below the waterline.
  g.fillStyle = COLORS.copper;
  g.fillRect(0, py(COPPER_TOP), W, H);

  const deck = (n) => DECK[n] + s0;
  // Name board.
  g.fillStyle = COLORS.ochre;
  g.fillRect(0, py(deck('middle') - 0.1), W, (0.25 / 16) * H);
  g.font = `bold ${(0.55 / 16) * H}px Georgia, serif`;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = COLORS.gold;
  g.fillText('V I C T O R Y', W / 2, py(deck('middle') - 0.75));

  // Three tiers of windows with balustrade bands below them.
  for (const { lo, hi } of STERN_WINDOWS) {
    const hw = widthAt((lo + hi) / 2), toX = (z) => (z / (2 * hw) + 0.5) * W;
    g.fillStyle = COLORS.ochre;
    g.fillRect(0, py(hi + 0.4), W, py(lo - 0.45) - py(hi + 0.4));
    g.fillStyle = 'rgba(0,0,0,0.5)';
    for (let z = -hw; z < hw; z += 0.22) g.fillRect(toX(z), py(lo - 0.08), 3, py(lo - 0.38) - py(lo - 0.08));
  }

  // Taffrail with the royal arms.
  const ta = deck('poop') + 0.02;
  g.fillStyle = COLORS.black;
  g.fillRect(0, 0, W, py(ta));
  return toTexture(c, { aniso: 16 });
}

// ---------- Flags ----------
function drawUnion(g, x, y, w, h) {
  g.fillStyle = '#1f2f6b';
  g.fillRect(x, y, w, h);
  const diag = (lw, col) => {
    g.strokeStyle = col;
    g.lineWidth = lw;
    g.beginPath();
    g.moveTo(x, y); g.lineTo(x + w, y + h);
    g.moveTo(x + w, y); g.lineTo(x, y + h);
    g.stroke();
  };
  g.save();
  g.beginPath(); g.rect(x, y, w, h); g.clip();
  diag(h * 0.2, '#fff');
  diag(h * 0.07, '#c8202f');
  g.restore();
  g.fillStyle = '#fff';
  g.fillRect(x + w / 2 - h * 0.17, y, h * 0.34, h);
  g.fillRect(x, y + h / 2 - h * 0.17, w, h * 0.34);
  g.fillStyle = '#c8202f';
  g.fillRect(x + w / 2 - h * 0.1, y, h * 0.2, h);
  g.fillRect(x, y + h / 2 - h * 0.1, w, h * 0.2);
}

export function flagTexture(kind) {
  const W = 512, H = 256, c = canvas(W, H), g = c.getContext('2d');
  if (kind === 'union') {
    drawUnion(g, 0, 0, W, H);
  } else if (kind === 'pennant') {
    g.fillStyle = '#fff';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#c8202f';
    g.fillRect(0, 0, 40, H);
    g.fillRect(0, H / 2 - 18, 40, 36);
  } else {
    // White ensign (1801) or Vice-Admiral of the White.
    g.fillStyle = '#f4f2ec';
    g.fillRect(0, 0, W, H);
    g.fillStyle = '#c8202f';
    g.fillRect(W / 2 - 20, 0, 40, H);
    g.fillRect(0, H / 2 - 20, W, 40);
    if (kind === 'ensign') drawUnion(g, 0, 0, W / 2 - 20, H / 2 - 20);
  }
  return toTexture(c);
}

// ---------- The numeral flags of the Signal Book ----------
// As they stood from November 1803 to 1810: Perrin, British Flags (1922), plate XIII, last column. The hoist is at the left.
export function signalTexture(kind) {
  const W = 256, H = 192, c = canvas(W, H), g = c.getContext('2d'), R = '#b8232c', B = '#1f3f7d', Y = '#e8c02e', K = '#1c1b1d', L = '#f2efe6';
  const box = (col, x, y, w, h) => { g.fillStyle = col; g.fillRect(x * W, y * H, w * W, h * H); }, rows = (...cs) => cs.forEach((q, i) => box(q, 0, i / cs.length, 1, 1 / cs.length)), cols = (...cs) => cs.forEach((q, i) => box(q, i / cs.length, 0, 1 / cs.length, 1));
  const half = (upper, lower) => { box(upper, 0, 0, 1, 1); g.fillStyle = lower; g.beginPath(); g.moveTo(0, H); g.lineTo(W, 0); g.lineTo(W, H); g.fill(); }; // from the lower corner at the hoist
  ({
    0: () => half(L, B), 1: () => { box(L, 0, 0, 1, 1); box(B, 0.42, 0, 0.16, 1); box(B, 0, 0.4, 1, 0.2); }, 2: () => { box(B, 0, 0, 1, 1); box(L, 0.27, 0.3, 0.46, 0.4); },
    3: () => { box(B, 0, 0, 1, 1); g.strokeStyle = Y; g.lineWidth = 26; for (const [a, b] of [[0, H], [H, 0]]) { g.beginPath(); g.moveTo(0, a); g.lineTo(W, b); g.stroke(); } },
    4: () => { box(L, 0, 0, 1, 1); box(R, 0, 0, 0.5, 0.5); box(R, 0.5, 0.5, 0.5, 0.5); }, 5: () => rows(Y, R, Y), 6: () => rows(B, L, R), 7: () => cols(B, L, B), 8: () => rows(L), 9: () => cols(Y, B),
    s: () => { box(Y, 0, 0, 1, 1); box(K, 0, 0, 1, 0.2); box(K, 0, 0.8, 1, 0.2); }, telegraph: () => half(R, L),
  })[kind]();
  return toTexture(c);
}

// ---------- Soft round sprite for smoke and flashes ----------
export function puffTexture() {
  const S = 128, c = canvas(S, S), g = c.getContext('2d');
  const rand = rng(17);
  for (let i = 0; i < 18; i++) {
    const x = S / 2 + (rand() - 0.5) * S * 0.35, y = S / 2 + (rand() - 0.5) * S * 0.35;
    const r = S * (0.18 + rand() * 0.2);
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, 'rgba(255,255,255,0.35)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, S, S);
  }
  return toTexture(c);
}

// ---------- Tileable water detail normal map ----------
export function waterNormalTexture() {
  const S = 256, hgt = new Float32Array(S * S);
  const rand = rng(23);
  const waves = [];
  for (let i = 0; i < 40; i++) {
    const kx = Math.round((rand() - 0.5) * 24), ky = Math.round((rand() - 0.5) * 24);
    if (!kx && !ky) continue;
    waves.push([kx, ky, rand() * Math.PI * 2, 1 / Math.hypot(kx, ky)]);
  }
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let v = 0;
    for (const [kx, ky, ph, a] of waves) v += a * Math.sin(((kx * x + ky * y) / S) * Math.PI * 2 + ph);
    hgt[y * S + x] = v;
  }
  const c = canvas(S, S), g = c.getContext('2d'), img = g.createImageData(S, S);
  const k = 2.2;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const dx = hgt[y * S + ((x + 1) % S)] - hgt[y * S + ((x - 1 + S) % S)];
    const dy = hgt[((y + 1) % S) * S + x] - hgt[((y - 1 + S) % S) * S + x];
    let nx = -dx * k, ny = -dy * k, nz = 1;
    const l = Math.hypot(nx, ny, nz);
    nx /= l; ny /= l; nz /= l;
    const i = (y * S + x) * 4;
    img.data[i] = (nx * 0.5 + 0.5) * 255;
    img.data[i + 1] = (ny * 0.5 + 0.5) * 255;
    img.data[i + 2] = (nz * 0.5 + 0.5) * 255;
    img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return toTexture(c, { srgb: false, repeat: true });
}

// ---------- Carved and painted work ----------
// Victory's figurehead: the royal arms, crowned, supported by two cherubs.
export function shieldTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 600;
  const g = c.getContext('2d');
  const GOLD = '#e2b33c', RED = '#b8202a', BLUE = '#1f3c8c';
  // A lion silhouette: passant (walking) or rampant (rearing), facing left, unit size.
  const lion = (x, y, s, rampant, col) => {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    if (rampant) g.rotate(-0.9);
    g.fillStyle = col;
    g.beginPath(); g.ellipse(0, 0, 0.42, 0.17, 0, 0, Math.PI * 2); g.fill();            // body
    g.beginPath(); g.arc(-0.45, -0.12, 0.15, 0, Math.PI * 2); g.fill();                  // head and mane
    g.beginPath(); g.moveTo(-0.6, -0.12); g.lineTo(-0.72, -0.05); g.lineTo(-0.58, -0.02); g.fill(); // muzzle
    g.lineWidth = 0.07; g.strokeStyle = col; g.lineCap = 'round';
    for (const [x0, x1] of [[-0.28, -0.4], [-0.15, -0.05], [0.2, 0.12], [0.32, 0.45]]) {
      g.beginPath(); g.moveTo(x0, 0.08); g.lineTo(x1, rampant ? 0.42 : 0.38); g.stroke();
    }
    g.beginPath(); g.moveTo(0.4, -0.05); g.quadraticCurveTo(0.75, -0.2, 0.62, -0.5); g.stroke();  // tail
    g.beginPath(); g.arc(0.6, -0.52, 0.06, 0, Math.PI * 2); g.fill();
    g.restore();
  };
  const W = 256, H = 300;
  // England (1st and 4th): three gold lions passant on red.
  for (const [x, y] of [[0, 0], [W, H]]) {
    g.fillStyle = RED; g.fillRect(x, y, W, H);
    for (let k = 0; k < 3; k++) lion(x + W / 2, y + 60 + k * 85, 120, false, GOLD);
  }
  // Scotland (2nd): red lion rampant on gold within a double tressure.
  g.fillStyle = GOLD; g.fillRect(W, 0, W, H);
  g.strokeStyle = RED; g.lineWidth = 5;
  g.strokeRect(W + 18, 18, W - 36, H - 36); g.strokeRect(W + 30, 30, W - 60, H - 60);
  lion(W + W / 2, H / 2 + 10, 170, true, RED);
  // Ireland (3rd): a gold harp on blue.
  g.fillStyle = BLUE; g.fillRect(0, H, W, H);
  g.strokeStyle = GOLD; g.lineWidth = 12; g.lineCap = 'round';
  g.beginPath(); g.moveTo(80, H + 240); g.lineTo(80, H + 70); g.quadraticCurveTo(150, H + 40, 190, H + 90); g.lineTo(80, H + 240); g.stroke();
  g.lineWidth = 3;
  for (let k = 1; k < 6; k++) { g.beginPath(); g.moveTo(80 + k * 17, H + 70 + k * 5); g.lineTo(80 + k * 17, H + 240 - k * 25); g.stroke(); }
  // Hanover in pretence, crowned (small red escutcheon with a white horse).
  g.fillStyle = RED;
  g.beginPath(); g.moveTo(206, 250); g.lineTo(306, 250); g.lineTo(306, 320); g.quadraticCurveTo(256, 370, 206, 320); g.closePath(); g.fill();
  g.fillStyle = '#f0ece0';
  g.beginPath(); g.ellipse(256, 300, 26, 12, -0.3, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.ellipse(234, 282, 8, 14, 0.5, 0, Math.PI * 2); g.fill();
  g.fillStyle = GOLD; g.fillRect(226, 232, 60, 14);
  g.strokeStyle = '#d4a640'; g.lineWidth = 24; g.strokeRect(0, 0, 512, 600);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}


// Quarter galleries: the paint; their windows are openings, with sashes and glass of their own.
export function galleryTexture() {
  // (Heights as in blender/libs/hull.py: the finishing hangs from hD to hB, the roof goes from hT up to hM.)
  const hB = DECK.middle + sheer(-28.5) - 0.12, hT = STERN_WINDOWS[2].hi + 0.2, hM = hT + 0.5, hD = hB - 1.7;
  const c = canvas(64, 1024), g = c.getContext('2d'), band = (a, b, col) => { const V = (h) => (hM - h) / (hM - hD) * 1024; g.fillStyle = col; g.fillRect(0, V(b), 64, V(a) - V(b)); };
  band(hD, hM, COLORS.ochre);
  band(hD, hB - 0.88, COLORS.black);
  band(hB - 0.32, hB - 0.02, COLORS.black);
  for (const { lo, hi } of STERN_WINDOWS) { band(lo - 0.4, lo - 0.08, '#5a4526'); if (hi < hT - 0.5) band(hi + 0.12, hi + 0.26, COLORS.black); }
  band(hT + 0.03, hM, '#6d7276');
  return toTexture(c, { aniso: 8 });
}
