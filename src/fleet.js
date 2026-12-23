// The other ships at Trafalgar: plain models drawn here, for seeing from Victory's side or far off.
// They lie in the open sea in Victory's own frame (she heads +x, which that day was east: north is -z).
import * as THREE from 'three';
import { bSec, wShape, halfBreadth, sheer, MASTS } from './config.js';
import { mastSpec, GAFF_L } from './rigspec.js';
import { Flag, SIZES } from './flags.js';
import { cylBetween, merge, gridGeometry } from './geom.js';

// A grid given by fractions 0..1 along and across.
const grid = (nu, nv, pos, uv, flip) => gridGeometry(nu, nv, (i, j) => pos(i / (nu - 1), j / (nv - 1)), (i, j) => uv(i / (nu - 1), j / (nv - 1)), flip);

const r01 = (i) => { const s = Math.sin(i * 127.1 + 3.7) * 43758.5; return s - Math.floor(s); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const paint = (g, col) => {
  const c = new THREE.Color(col), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
  const o = g.index ? g.toNonIndexed() : g.clone();
  const b = new Float32Array(o.attributes.position.count * 3);
  for (let i = 0; i < b.length; i += 3) b.set([c.r, c.g, c.b], i);
  for (const k of Object.keys(o.attributes)) if (!['position', 'normal'].includes(k)) o.deleteAttribute(k);
  o.setAttribute('color', new THREE.BufferAttribute(b, 3));
  return o;
};
const slab = (w, h, d, x, y, z, col) => paint(new THREE.BoxGeometry(w, h, d).translate(x, y, z), col);

// Liveries are only roughly known, and simplified: [between the bands, bands, number of gun decks].
const HULLS = {
  french: ['#17181a', '#a8432c', 2], french80: ['#17181a', '#c9a24a', 2], spanish: ['#1b1a18', '#b98f3c', 2], santisima: ['#5e1d1a', '#d8cfbd', 4],
  santaana: ['#131415', '#26272a', 3], british: ['#1d2024', '#d6b25e', 2], british98: ['#1d2024', '#d6b25e', 3],
};
const TOP = { 2: 7.6, 3: 9.2, 4: 9.9 }; // height of the rail amidships (m)
const portY = (decks, k) => 1.75 + k * 2.08;

function sideTexture([dark, band, decks]) {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 512;
  const g = c.getContext('2d'), top = TOP[decks] + 1.4, Y = (y) => 512 * (1 - (y + 1.6) / (top + 1.6));
  g.fillStyle = dark; g.fillRect(0, 0, 2048, 512);
  g.fillStyle = '#6b3d26'; g.fillRect(0, Y(-0.1), 2048, 512);
  for (let k = 0; k < decks; k++) { g.fillStyle = band; g.fillRect(0, Y(portY(decks, k) + 0.62), 2048, Y(0) - Y(1.24)); }
  for (let y = -1; y < top; y += 0.32) { g.fillStyle = 'rgba(0,0,0,0.13)'; g.fillRect(0, Y(y), 2048, 1.5); }
  for (let k = 0; k < decks; k++) for (let i = 0; i < 14; i++) { const x = 230 + i * 118 + (k % 2) * 40; g.fillStyle = '#0b0b0c'; g.fillRect(x, Y(portY(decks, k) + 0.45), 34, Y(0) - Y(0.9)); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
const X0 = -27.6, X1 = 28.6;
// Under sail the ensign flies at the peak of the gaff. Its size: San Ildefonso's is measured (Royal Museums Greenwich, AAA0567); 22 breadths for a
// British 74 and the French one's are judged. Collingwood kept his blue flag at the fore of Royal Sovereign, under a white ensign like the rest (Perrin).
const MZ = mastSpec('mizzen'), FM = mastSpec('fore'), GAFF = { jaws: V(MZ.x - 0.6, MZ.h.topY - 2.4, 0), peak: V(MZ.x - 0.6 - GAFF_L * 0.788, MZ.h.topY - 2.4 + GAFF_L * 0.616, 0) };
const COLOURS = { britain: ['ensign', [10.06, 5.59], GAFF.peak], france: ['france', [12, 8], GAFF.peak], spain: ['spain', [14.6, 9.72], GAFF.peak], collingwood: ['blue', SIZES.admiral, V(FM.x + 0.3, FM.h.poleHead, 0)] };
function hullGeometry(decks) {
  const top = TOP[decks], y = (v, x) => -1.6 + v * (top + 1.6 + (x < -13 ? 1.4 : 0)) + sheer(x);
  const half = (x, h) => bSec(h) * wShape((x - X0) / (X1 - X0), h);
  const parts = [1, -1].map((s) => grid(48, 9, (u, v) => { const x = X0 + u * (X1 - X0), h = y(v, x); return [x, h, s * half(x, h)]; }, (u, v) => [u, v * (top + 1.6) / (top + 3)], s < 0));
  const g = merge(parts); g.computeVertexNormals();
  return g;
}

// Everything that is not the side: decks, stern windows, guns, masts, yards, sails.
// far: seen from a distance, without what would not show.
function upperWorks(decks, rig, flag, far) {
  const out = [], top = TOP[decks], WOOD = '#a98a58', TAR = '#2a2320', CLOTH = '#b5aa8e';
  const half = (x, h) => bSec(h) * wShape((x - X0) / (X1 - X0), h);
  const deck = grid(24, 2, (u, v) => { const x = X0 + u * (X1 - X0), h = top - 1.2 + sheer(x); return [x, h, (v * 2 - 1) * half(x, h)]; }, (u, v) => [u, v], true);
  deck.computeVertexNormals(); out.push(paint(deck, WOOD));
  // What stands on her upper deck: hatches, boats, guns, coils and people, for a view from above.
  const D = (x) => top - 1.2 + sheer(x);
  if (!far) {
  for (const [x, l] of [[-10, 2.4], [3, 3], [9, 3.4], [16, 2.2]]) { out.push(slab(l + 0.4, 0.3, 3, x, D(x) + 0.12, 0, '#6e5534')); out.push(slab(l, 0.34, 2.6, x, D(x) + 0.13, 0, '#1d1812')); }
  for (let z = -6; z <= 6; z += 0.5) out.push(slab(44, 0.02, 0.035, 0, D(0) + 0.1, z, '#5c4a2f'));
  if (rig !== 'wreck') for (const z of [1.3, -1.3]) out.push(paint(new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).scale(4.2, 1.1, 1.05).translate(7, D(7) + 1.7, z), '#5f4a30'));
  for (const s of [1, -1]) for (let i = 0; i < 11; i++) {
    const x = -20 + i * 4, z = half(x, D(x)) - 1.5;
    out.push(paint(cylBetween(V(x, D(x) + 0.75, s * (z - 1.1)), V(x, D(x) + 0.75, s * (z + 1.3)), 0.2, 0.14, 6), '#141414'), slab(0.75, 0.5, 1.5, x, D(x) + 0.35, s * (z - 0.3), '#7d3a26'));
    out.push(slab(3.4, 0.45, 0.4, x, top + 0.25 + sheer(x), s * half(x, top), '#8f8871')); // hammocks along the rail
  }
  for (let i = 0; i < (rig === 'wreck' ? 30 : 70); i++) {
    const x = -24 + r01(i) * 46, z = (r01(i + 200) - 0.5) * 1.75 * half(x, D(x)), down = rig === 'wreck' && i % 3 === 0;
    const coat = flag === 'britain' || !flag ? ['#26365c', '#a32a2a', '#c9c0a8'][i % 3] : ['#26365c', '#3a4a78', '#c9c0a8', '#7a3b2c'][i % 4];
    if (down) { out.push(slab(1.1, 0.25, 0.42, x, D(x) + 0.2, z, coat)); continue; }
    out.push(slab(0.24, 0.8, 0.32, x, D(x) + 0.42, z, '#cfc8b4'), slab(0.28, 0.62, 0.46, x, D(x) + 1.1, z, coat), slab(0.2, 0.26, 0.2, x, D(x) + 1.55, z, '#b98a68'));
  }
  }
  // Stern: a gallery of windows for each deck above the lowest.
  const w = half(X0, 5);
  out.push(slab(0.5, top + 1.5, w * 1.9, X0, (top + 1.5) / 2 + 1.6, 0, TAR));
  for (let k = 1; k < Math.min(3, decks) + 1; k++) for (let i = -4; i <= 4; i++) out.push(slab(0.16, 1.05, w * 0.15, X0 - 0.27, portY(decks, k) + 0.55, i * w * 0.2, '#8fa3ad'));
  for (let k = 1; k < Math.min(3, decks) + 2; k++) out.push(slab(0.3, 0.16, w * 1.94, X0 - 0.27, portY(decks, k) - 0.3, 0, '#c39a45'));
  if (!far) for (const s of [1, -1]) for (let k = 0; k < decks; k++) for (let i = 0; i < 14; i++) {
    const x = X0 + (X1 - X0) * (247 + i * 118 + (k % 2) * 40) / 2048, h = portY(decks, k) + sheer(x), z = half(x, h);
    out.push(paint(cylBetween(V(x, h, s * (z - 0.4)), V(x, h, s * (z + 0.75)), 0.2, 0.15, 6), '#141414'));
  }
  const wreck = rig === 'wreck';
  const masts = Object.keys(MASTS).map((n) => mastSpec(n));
  const bow = V(21.5, top + 0.3, 0), tip = V(wreck ? 34 : 47, top + (wreck ? 7 : 14.5), 0);
  out.push(paint(cylBetween(bow, tip, 0.45, 0.2, 7), WOOD));
  masts.forEach((m, i) => {
    const h = m.h, base = top - 1.5, head = wreck ? [15, 11.5, 19][i] : h.lowerHead;
    out.push(paint(cylBetween(V(m.x, base, 0), V(m.x - 0.4, head, 0), m.rl0, m.rl1, 8), WOOD));
    if (wreck) { // the rest of it over the side, in a tangle of rigging
      const s = i === 1 ? 1 : -1, fall = V(m.x + 5 - i * 4, -0.5, s * 21);
      out.push(paint(cylBetween(V(m.x, head - 0.4, 0), fall, 0.33, 0.18, 7), WOOD));
      out.push(paint(cylBetween(V(m.x - 6, top, s * 6), V(m.x + 7, 1.2, s * 15), 0.2, 0.14, 6), WOOD));
      const g = grid(6, 6, (u, v) => [m.x - 6 + u * 11, top + 0.7 - v * (top + 0.2) + Math.sin(u * 9 + v * 5) * 0.35, s * (6.9 + v * 6 + Math.sin(u * 7) * 0.5)], (u, v) => [u, v]); g.computeVertexNormals(); out.push(paint(g, CLOTH));
      return;
    }
    out.push(paint(cylBetween(V(m.x + 0.4, h.topmastHeel, 0), V(m.x + 0.1, h.topmastHead, 0), m.rt0, m.rt1, 7), WOOD), paint(cylBetween(V(m.x + 0.5, h.tgHeel, 0), V(m.x + 0.3, h.poleHead, 0), m.rg0, m.rg1, 6), WOOD));
    out.push(slab(h.topLen, 0.22, h.topW, m.x, h.topY, 0, TAR));
    for (const s of [1, -1]) {
      const n = 7, foot = (k) => { const x = m.x - k * 1.15 - 0.2; return V(x, top + 0.3, s * (halfBreadth(x, top) + 0.5)); }, up = V(m.x - 0.2, h.topY + 1.6, s * 0.4);
      for (let k = 0; k < n; k += far ? 3 : 1) out.push(paint(cylBetween(foot(k), up, 0.05, 0.05, 3), TAR));
      if (!far) for (let r = 1; r < 16; r++) out.push(paint(cylBetween(foot(0).lerp(up, r / 17), foot(n - 1).lerp(up, r / 17), 0.022, 0.022, 3), TAR));
      if (!far) for (let k = 0; k < 3; k++) out.push(paint(cylBetween(V(m.x - 0.6 * k + 0.4, h.topY, s * h.topW * 0.48), V(m.x, h.crossY + 1.5, s * 0.25), 0.035, 0.035, 3), TAR));
    }
    out.push(paint(cylBetween(V(m.x + 0.4, h.topY + 2, 0), i === 0 ? bow.clone().lerp(tip, 0.5) : V(masts.find((q) => q.x > m.x + 3 && q.x < m.x + 25)?.x ?? m.x + 15, top + 1, 0), 0.07, 0.07, 4), TAR));
    // Yards, and the sails she has set.
    const set = rig === 'sail' ? ['topsail', 'topgallant', 'course'] : ['topsail'];
    const yards = m.yards.filter((y) => y.name !== 'royal');
    yards.forEach((y, k) => {
      const Y = set.includes(y.name) || y.name === 'course' ? y.ySet : y.yLow, x = m.x + 0.9, L = y.L * 0.94;
      out.push(paint(cylBetween(V(x, Y, 0), V(x, Y, L / 2), y.r, y.r * 0.5, 6), WOOD), paint(cylBetween(V(x, Y, 0), V(x, Y, -L / 2), y.r, y.r * 0.5, 6), WOOD));
      if (!set.includes(y.name) || (y.name === 'course' && m.name === 'mizzen')) { out.push(paint(cylBetween(V(x, Y + 0.3, -L * 0.44), V(x, Y + 0.3, L * 0.44), 0.26, 0.26, 6), CLOTH)); return; }
      const under = yards[k - 1], y1 = under ? under.ySet + 0.5 : top + 3.5, L1 = under ? under.L * 0.88 : L * 0.96;
      const g = grid(8, 8, (u, v) => { const q = u * 2 - 1; return [x + 0.3 + 2.1 * Math.sin(Math.PI * Math.min(1, v * 0.8 + 0.1)) * (1 - q * q * 0.55), Y + (y1 - Y) * v + (v * q * q * -0.6), q * (L * 0.46 + (L1 * 0.5 - L * 0.46) * v)]; }, (u, v) => [u, v]);
      g.computeVertexNormals(); out.push(paint(g, CLOTH));
    });
  });
  if (!wreck) for (const [a, b] of [[0.55, 0.62], [0.95, 0.9]]) { // headsails
    const f = masts.find((m) => m.name === 'fore'), foot = bow.clone().lerp(tip, a), head = V(f.x + 1.5, f.h.topmastHead * b, 0), clew = V(f.x + 5, top + 5, 1.6);
    const g = new THREE.BufferGeometry().setFromPoints([foot, head, clew]); g.setIndex([0, 1, 2]); g.computeVertexNormals(); out.push(paint(g, CLOTH));
  }
  if (!wreck) out.push(paint(cylBetween(GAFF.jaws, GAFF.peak, 0.17, 0.09, 6), WOOD));
  return merge(out);
}

// ---------- Where everybody was ----------
const NORTH = Math.PI / 2, EAST = 0;
const SPANISH = new Set([1, 3, 6, 7, 9, 14, 15, 18, 22, 24, 26, 28, 30, 31, 32]);
// The Combined Fleet's thirty-three, in a ragged line across Victory's path: the van to the north.
const line = (x, o = {}) => Array.from({ length: 33 }, (_, i) => {
  const flag = SPANISH.has(i) ? 'spain' : 'france', kind = i === 9 ? 'santisima' : i === 18 ? 'santaana' : i === 10 ? 'french80' : flag === 'spain' ? 'spanish' : 'french';
  return { id: { 9: 'Santisima Trinidad', 10: 'Bucentaure', 11: 'Redoutable', 18: 'Santa Ana' }[i], kind, flag, rig: 'sail', x: x + (r01(i) - 0.5) * 130 + ((i - 14) / 14) ** 2 * -90, z: (i - 10.4) * 165 + (r01(i + 40) - 0.5) * 50, h: NORTH + (r01(i + 80) - 0.5) * 0.2, vx: -1.3, ...o };
});
// Nelson's column astern of Victory, and Collingwood's away to the south.
const weatherLine = (n = 11, x = -170, rig = 'sail') => Array.from({ length: n }, (_, i) => ({ id: i ? undefined : 'Temeraire', kind: i < 2 ? 'british98' : 'british', flag: 'britain', rig, x: x - i * 185, z: 45 + (r01(i + 7) - 0.5) * 90, h: EAST + (r01(i) - 0.5) * 0.12 }));
const leeLine = (x) => Array.from({ length: 15 }, (_, i) => ({ id: i ? undefined : 'Royal Sovereign', kind: i ? 'british' : 'british98', flag: 'britain', rig: 'sail', x: x - i * 170, z: 1300 + i * 25 + (r01(i + 60) - 0.5) * 80, h: EAST }));
// Locked together, "their heads lying all the same way" (Beatty), Redoutable's mizzen top just abaft Victory's main yard.
const tier = (redoutable, temeraire = 'action') => [
  { id: 'Redoutable', kind: 'french', flag: 'france', rig: redoutable, x: 14, z: 15.7, h: EAST, s: 0.93 },
  { id: 'Temeraire', kind: 'british98', flag: 'britain', rig: temeraire, x: 6, z: 31.2, h: 0.03, s: 0.98 },
  { id: 'Fougueux', kind: 'french', flag: 'france', rig: 'wreck', x: 12, z: 46.6, h: 0.02, s: 0.93 },
];
const melee = [
  { id: 'Bucentaure', kind: 'french80', flag: 'france', rig: 'wreck', x: 30, z: -230, h: 1.2 }, { id: 'Santisima Trinidad', kind: 'santisima', flag: 'spain', rig: 'action', x: 190, z: -330, h: 1.4, s: 1.05 },
  { kind: 'british', flag: 'britain', rig: 'action', x: -70, z: -300, h: 1.0 }, { kind: 'british98', flag: 'britain', rig: 'action', x: 90, z: -420, h: 1.5 },
  { kind: 'french', flag: 'france', rig: 'action', x: 420, z: -120, h: 1.9 }, { kind: 'british', flag: 'britain', rig: 'action', x: 350, z: 330, h: 0.5 }, { kind: 'spanish', flag: 'spain', rig: 'action', x: 430, z: 420, h: 1.1 },
  { kind: 'french', flag: 'france', rig: 'wreck', x: 260, z: 620, h: 2.2 }, { kind: 'british', flag: 'britain', rig: 'action', x: 160, z: 700, h: 0.3 }, { id: 'Santa Ana', kind: 'santaana', flag: 'spain', rig: 'wreck', x: 300, z: 1050, h: 1.4 },
  { id: 'Royal Sovereign', kind: 'british98', flag: 'britain', rig: 'wreck', x: 240, z: 1080, h: 1.3 }, ...Array.from({ length: 9 }, (_, i) => ({ kind: 'french', flag: 'france', rig: 'sail', x: 700 + i * 60, z: -900 - i * 170, h: 2.4 })),
];
export const SCENES = {
  sighted: () => [...line(2500), ...weatherLine(), ...leeLine(-150)],
  signal: () => [...line(1250), ...weatherLine(), ...leeLine(850)],
  fire: () => [...line(360), ...weatherLine(), ...leeLine(1250)],
  // Passing under Bucentaure's stern.
  rake: () => [...line(0).filter((s, i) => i !== 10 && i !== 11 && i !== 12), { id: 'Bucentaure', kind: 'french80', flag: 'france', rig: 'action', x: 13, z: -44, h: NORTH, vx: -1.1 }, { id: 'Redoutable', kind: 'french', flag: 'france', rig: 'action', x: 62, z: 74, h: NORTH + 0.15, vx: -1.1, s: 0.93 }, ...weatherLine(11, -150, 'action')].map((s) => (s.id === 'Santisima Trinidad' ? { ...s, x: 60, z: -250 } : s)),
  aboard: () => [...tier('action'), ...melee],
  struck: () => [...tier('wreck'), ...melee],
  after: () => [
    { id: 'Redoutable', kind: 'french', flag: '', rig: 'wreck', x: 120, z: 95, h: 0.7, s: 0.93 }, { id: 'Temeraire', kind: 'british98', flag: 'britain', rig: 'wreck', x: 30, z: 210, h: 0.4 },
    { id: 'Bucentaure', kind: 'french80', flag: '', rig: 'wreck', x: 260, z: -160, h: 1.6 }, { kind: 'santisima', flag: '', rig: 'wreck', x: 420, z: -330, h: 1.1, s: 1.05 }, { kind: 'british', flag: 'britain', rig: 'action', x: -160, z: -200, h: 0.6 },
    { kind: 'british', flag: 'britain', rig: 'action', x: 330, z: 330, h: 0.2 }, { kind: 'spanish', flag: '', rig: 'wreck', x: 520, z: 420, h: 2 }, { kind: 'british', flag: 'britain', rig: 'action', x: 640, z: 180, h: 0.9 }, { kind: 'french', flag: '', rig: 'wreck', x: -260, z: 420, h: 2.4 },
  ],
};

export class Fleet {
  constructor(scene, sea, effects) {
    this.group = new THREE.Group(); this.group.name = 'fleet'; this.group.visible = false;
    scene.add(this.group);
    this.sea = sea; this.effects = effects;
    this.ships = []; this.guns = 0; this.scene = null;
    this.hulls = {}; this.uppers = {}; this.mats = {}; this.flags = {};
    this.works = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.85, side: THREE.DoubleSide });
    this.o = new THREE.Object3D(); this.o.rotation.order = 'YXZ';
  }

  set(name) {
    if (name === this.scene) return;
    this.scene = name;
    for (const m of [...this.group.children]) { this.group.remove(m); m.dispose(); }
    this.ships = name ? SCENES[name]() : [];
    this.group.visible = this.ships.length > 0;
    const batch = new Map();
    const into = (key, make, s) => { if (!batch.has(key)) batch.set(key, { make, list: [] }); batch.get(key).list.push(s); };
    for (const s of this.ships) {
      s.obj = new THREE.Matrix4();
      const decks = HULLS[s.kind][2], far = Math.hypot(s.x, s.z) > 260;
      into(`h|${s.kind}|${far}`, () => [this.hulls[decks] ??= hullGeometry(decks), this.mats[s.kind] ??= new THREE.MeshStandardMaterial({ map: sideTexture(HULLS[s.kind]), roughness: 0.75, side: THREE.DoubleSide })], s);
      const k = `${decks}|${s.rig}|${s.flag}|${far}`;
      into(`u|${k}`, () => [this.uppers[k] ??= upperWorks(decks, s.rig, s.flag, far), this.works], s);
    }
    this.meshes = [...batch].map(([key, { make, list }]) => {
      const m = new THREE.InstancedMesh(...make(), list.length);
      m.frustumCulled = false; m.castShadow = m.receiveShadow = !key.endsWith('true');
      m.userData.noAO = key.endsWith('true');
      this.group.add(m);
      return { m, list };
    });
    // Their colours: one flag for each nation, flown by all its ships, turned to the wind whichever way they head.
    this.colours = Object.entries(COLOURS).map(([k, [kind, size, at]]) => {
      const list = this.ships.filter((s) => s.rig !== 'wreck' && (k === 'collingwood' ? s.id === 'Royal Sovereign' : s.flag === k)), flag = this.flags[k] ??= new Flag(kind, size);
      const m = new THREE.InstancedMesh(flag.geo, flag.mesh.material, list.length); m.name = `flags_${k}`; m.frustumCulled = false; m.castShadow = true; this.group.add(m);
      return { m, list, flag, at };
    });
  }

  // t: seconds into the scene (stands still while the reader pauses it); clock: runs on, for the sea.
  // toward: the way the wind blows.
  update(t, clock, toward) {
    if (!this.ships.length) return;
    this.ships.forEach((s, i) => {
      const o = this.o, x = s.x + (s.vx ?? 0) * t, z = s.z + (s.vz ?? 0) * t, near = Math.hypot(x, z) < 400;
      // A hull this long evens out all but the swell.
      const bob = near ? (this.sea.heightAt(x, z) + this.sea.heightAt(x + 14, z) + this.sea.heightAt(x - 14, z)) / 3 : 0;
      o.position.set(x, bob * 0.7, z);
      o.rotation.set(0.03 * Math.sin(clock * 0.62 + i * 1.9), s.h, 0.012 * Math.sin(clock * 0.5 + i));
      o.scale.setScalar(s.s ?? 1); o.updateMatrix(); s.obj.copy(o.matrix);
    });
    for (const { m, list } of this.meshes) { list.forEach((s, i) => m.setMatrixAt(i, s.obj)); m.instanceMatrix.needsUpdate = true; }
    const o = this.o; o.rotation.set(0, Math.atan2(-toward.z, toward.x), 0); o.scale.setScalar(1);
    for (const { m, list, flag, at } of this.colours) {
      if (!list.length) continue;
      flag.place([V(0, 0, 0), V(0, -1, 0)], V(1, 0, 0));
      list.forEach((s, i) => { o.position.copy(at).applyMatrix4(s.obj); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.instanceMatrix.needsUpdate = true;
    }
  }

  // Guns going off among the other ships. rate: a second; reach: how far off (m) they are worth drawing.
  shoot(dt, { rate, reach = 900, splash = false }, wind) {
    this.guns += dt * rate;
    while (this.guns >= 1) {
      this.guns--;
      const near = this.ships.filter((s) => s.rig !== 'wreck' && (s.kind.startsWith('british') ? !s.id : true) && Math.hypot(s.obj.elements[12], s.obj.elements[14]) < reach);
      if (!near.length) return;
      const s = near[Math.floor(Math.random() * near.length)], decks = HULLS[s.kind][2], x = -20 + Math.random() * 40, h = portY(decks, Math.floor(Math.random() * decks)) + sheer(x);
      const e = s.obj.elements, enemy = !s.kind.startsWith('british');
      // From the side that bears on Victory, or for the British, away from her.
      const side = Math.sign((-e[12]) * e[8] + (-e[14]) * e[10]) * (enemy ? 1 : -1) || 1;
      const at = V(x, h, side * (halfBreadth(x, h) + 0.8)).applyMatrix4(s.obj), dir = V(0, 0, side).transformDirection(s.obj);
      this.effects.gunshot(at, dir, wind);
      if (splash && enemy) { // and the shot falls about her
        const x = -38 + Math.random() * 85, z = (Math.random() < 0.5 ? -1 : 1) * (12 + Math.random() * 30);
        this.effects.splash(V(x, this.sea.heightAt(x, z), z));
      }
    }
  }

  // Musketry from Redoutable's mizzen top, down on to Victory's quarterdeck.
  snipe(dt, wind) {
    this.shots = (this.shots ?? 0) + dt * 2.2;
    const s = this.ships.find((q) => q.id === 'Redoutable');
    while (this.shots >= 1 && s) {
      this.shots--;
      const m = mastSpec('mizzen'), at = V(m.x + (Math.random() - 0.5) * 3, m.h.topY + 1.4, -m.h.topW * 0.45).applyMatrix4(s.obj);
      this.effects.musket(at, V(-6, 9, 2).sub(at).normalize(), wind);
    }
  }
}
