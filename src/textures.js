// Procedural canvas textures: hull paint, decks, stern, sails, flags, water detail.
import * as THREE from 'three';
import {
  TEX_X0, TEX_X1, TEX_H0, TEX_H1, sheer, portList, BANDS, COPPER_TOP, DECK,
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
  for (const d of ['lower', 'middle', 'upper']) for (let x = -24; x < 24; x += 4.6) {
    const cx = px(x + (d === 'middle' ? 1.5 : 0)), cy = py(DECK[d] - 0.05);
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
// The same face seen from the cabins: no ship's name, at half the size, and by day the sky and the
// sea stand in the panes (userData.day is the light that comes through them).
export function sternInsideTexture(widthAt) {
  const full = sternTexture(widthAt, false), glow = full.userData.glow, N = 1024;
  const c = canvas(N, N), g = c.getContext('2d');
  g.drawImage(full.image, 0, 0, N, N);
  // The outside keeps a mask of its panes, for the lamplight; the view is painted through it.
  const d = canvas(N, N), v = d.getContext('2d'), s0 = sheer(-28.5), y = (h) => (STERN_H1 - h) / (STERN_H1 - STERN_H0) * N, rand = rng(31);
  for (const [n, a, b] of [['middle', 0.45, 1.75], ['upper', 0.45, 1.75], ['qd', 0.4, 1.6]]) {
    const top = y(DECK[n] + s0 + b), foot = y(DECK[n] + s0 + a), line = top + (foot - top) * 0.62, q = v.createLinearGradient(0, top, 0, foot);
    q.addColorStop(0, '#a9c6dc'); q.addColorStop(0.58, '#e2e8e6'); q.addColorStop(0.62, '#7f9aa4'); q.addColorStop(1, '#3f6170');
    v.fillStyle = q; v.fillRect(0, top, N, foot - top);
    for (let i = 0; i < 260; i++) { v.fillStyle = `rgba(225,238,240,${rand() * 0.3})`; v.fillRect(rand() * N, line + rand() * (foot - line), 3 + rand() * 12, 1); } // glitter
    for (let i = 0; i < 70; i++) { v.fillStyle = `rgba(255,255,255,${rand() * 0.16})`; v.fillRect(rand() * N, top + rand() * (line - top), 4 + rand() * 26, 1 + rand() * 4); } // cloud, and waves in old glass
  }
  const m = canvas(N, N), mg = m.getContext('2d', { willReadFrequently: true });
  mg.imageSmoothingEnabled = false; mg.drawImage(glow.image, 0, 0, N, N);
  const mask = mg.getImageData(0, 0, N, N), light = v.getImageData(0, 0, N, N);
  for (let i = 0; i < mask.data.length; i += 4) { if (mask.data[i] < 128) light.data[i] = light.data[i + 1] = light.data[i + 2] = 0; light.data[i + 3] = 255; }
  v.putImageData(light, 0, 0);
  full.dispose(); glow.dispose();
  const t = toTexture(c); t.userData.day = toTexture(d);
  return t;
}
export function sternTexture(widthAt, named = true) {
  const W = 2048, H = 2048, c = canvas(W, H), g = c.getContext('2d');
  const gc = canvas(512, 512), gg = gc.getContext('2d'); // lit windows after dark
  gg.fillStyle = '#000';
  gg.fillRect(0, 0, 512, 512);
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
  if (named) g.fillText('V I C T O R Y', W / 2, py(deck('middle') - 0.75));

  // Three tiers of stern windows with balustrade bands.
  const tiers = [
    [deck('middle') + 0.45, deck('middle') + 1.75],
    [deck('upper') + 0.45, deck('upper') + 1.75],
    [deck('qd') + 0.4, deck('qd') + 1.6],
  ];
  for (const [a, b] of tiers) {
    const hw = widthAt((a + b) / 2); // half-width in metres at this height
    const span = hw * 2;
    const toX = (z) => (z / span + 0.5) * W;
    // Balustrade band below.
    g.fillStyle = COLORS.ochre;
    g.fillRect(0, py(a), W, py(a - 0.45) - py(a));
    g.fillStyle = 'rgba(0,0,0,0.5)';
    for (let z = -hw; z < hw; z += 0.22) g.fillRect(toX(z), py(a - 0.08), 3, py(a - 0.38) - py(a - 0.08));
    // Pilasters & windows.
    const n = 9, ww = (span - 0.5) / n;
    for (let i = 0; i < n; i++) {
      const z0 = -hw + 0.25 + i * ww;
      g.fillStyle = COLORS.ochre;
      g.fillRect(toX(z0), py(b + 0.15), (0.18 / span) * W, py(a) - py(b + 0.15));
      const wx0 = toX(z0 + 0.22), wx1 = toX(z0 + ww - 0.05);
      g.fillStyle = '#e7dcc0';
      g.fillRect(wx0, py(b), wx1 - wx0, py(a) - py(b));
      // Glass panes.
      const cols = 3, rows = 4;
      const pw = (wx1 - wx0) / cols, ph = (py(a) - py(b)) / rows;
      for (let cc = 0; cc < cols; cc++) for (let rr = 0; rr < rows; rr++) {
        const sh = 30 + ((cc * 7 + rr * 13 + i * 5) % 9) * 6;
        g.fillStyle = `rgb(${sh * 0.6 | 0},${sh * 0.8 | 0},${sh | 0})`;
        g.fillRect(wx0 + cc * pw + 3, py(b) + rr * ph + 3, pw - 6, ph - 6);
        gg.fillStyle = `rgb(255,${190 + ((cc + rr + i) % 3) * 15},${110 + ((cc * rr + i) % 4) * 12})`;
        gg.fillRect((wx0 + cc * pw + 3) / 4, (py(b) + rr * ph + 3) / 4, (pw - 6) / 4, (ph - 6) / 4);
      }
    }
    g.fillStyle = COLORS.ochre;
    g.fillRect(0, py(b + 0.4), W, py(b) - py(b + 0.4));
  }

  // Taffrail with the royal arms.
  const ta = deck('poop') + 0.3;
  g.fillStyle = COLORS.ochre;
  g.fillRect(0, 0, W, py(ta));
  const tex = toTexture(c, { aniso: 16 });
  tex.userData.glow = toTexture(gc);
  return tex;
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


// Quarter galleries: painted ground for the modelled sashes, and the same windows lit after dark.
export function galleryTexture() {
  const hs = sheer(-25);
  const hBot = DECK.middle + hs + 0.15, hTop = DECK.qd + hs - 0.1;
  const hDrop = hBot - 2.6, hDome = hTop + 0.9;
  // Texture: two tiers of windows between ochre bands, carved drop and dome.
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const cx = c.getContext('2d');
  const V = (h) => (hDome - h) / (hDome - hDrop) * 512;
  cx.fillStyle = COLORS.ochre;
  cx.fillRect(0, 0, 512, 512);
  cx.fillStyle = COLORS.black;
  cx.fillRect(0, V(hBot - 0.3), 512, V(hDrop) - V(hBot - 0.3));
  for (const [a, b] of [[DECK.middle + hs + 0.45, DECK.middle + hs + 1.6], [DECK.upper + hs + 0.45, DECK.upper + hs + 1.6]]) {
    for (let i = 0; i < 5; i++) {
      const x = 20 + i * 98;
      cx.fillStyle = '#e7dcc0';
      cx.fillRect(x, V(b), 78, V(a) - V(b));
      cx.fillStyle = '#26323e';
      for (let r = 0; r < 3; r++) for (let q = 0; q < 2; q++) {
        cx.fillRect(x + 5 + q * 36, V(b) + 5 + r * (V(a) - V(b) - 10) / 3, 32, (V(a) - V(b) - 10) / 3 - 5);
      }
    }
  }
  // The roof is laid in courses of shaped shingles; the carving on the drop is modelled (gallery_carving).
  cx.strokeStyle = 'rgba(70, 48, 18, 0.55)';
  cx.lineWidth = 1.6;
  const course = 9;
  for (let y = V(hTop + 0.08), r = 0; y > 0; y -= course, r++) {
    for (let x = (r % 2) * 8 - 8; x < 520; x += 16) { cx.beginPath(); cx.arc(x, y - course, 8, 0, Math.PI); cx.stroke(); }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  // Lit windows after dark.
  const gc = document.createElement('canvas');
  gc.width = gc.height = 512;
  const gx = gc.getContext('2d');
  gx.fillStyle = '#000';
  gx.fillRect(0, 0, 512, 512);
  for (const [a, b] of [[DECK.middle + hs + 0.45, DECK.middle + hs + 1.6], [DECK.upper + hs + 0.45, DECK.upper + hs + 1.6]]) {
    for (let i = 0; i < 5; i++) {
      gx.fillStyle = '#ffc883';
      gx.fillRect(25 + i * 98, V(b) + 5, 68, V(a) - V(b) - 10);
    }
  }
  const glow = new THREE.CanvasTexture(gc);
  glow.colorSpace = THREE.SRGBColorSpace;
  tex.userData.glow = glow;
  return tex;
}
