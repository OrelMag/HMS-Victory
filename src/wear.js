// Wear and dirt on the decks: one map per deck, drawn from what stands there and what is done there.
// Red darkens (grime, tar, soot), green pales (trodden, scrubbed), blue is wet. Laid over the
// planking by the deck material (see worn() below).
import * as THREE from 'three';
import { MASTS, HATCHES, COMPANIONS, portList, halfBreadth, deckY, ladderwayLadder, holdLadder } from './config.js';
import { inside } from './stage.js';
import { rng } from './textures.js';

const X0 = -31, LX = 62, Z0 = -8.6, LZ = 17.2;
const DARK = '255,0,0', PALE = '0,255,0', WET = '0,0,255';
// What drips, spills or sheds, by model name: [pattern, colour, reach in metres, strength].
const MARKS = [
  [/^(stove|coal|ash_heap)/, DARK, 1.0, 0.5], [/^(sty|goat|sheep|cow|coop|pig)/, DARK, 0.6, 0.38], [/^(tar_barrel|rope_coil_tar|cable_|paint)/, DARK, 0.35, 0.45],
  [/^(wash_tub|laundry|scuttlebutt|steep_tub|fish_tub|pump_|barrel_water|deck_buckets|bucket_water|mop_bucket|m_swab)/, WET, 0.55, 0.8], [/^m_scrub/, WET, 0.6, 1.8], [/^(slush_tub|galley_table|chopping|grog_tub|barrel_open_beef)/, DARK, 0.45, 0.45],
  [/^(barrel_open_flour|sawhorses|workbench|cooper|hewn_spar|bread_bin)/, PALE, 0.55, 0.5], [/^(surgeon_table|operating_tub)/, DARK, 0.6, 0.5],
];

export function wearMaps(stage, px) {
  const out = {};
  for (const level of ['orlop', 'lower', 'middle', 'upper', 'qd', 'poop']) {
    const c = document.createElement('canvas');
    c.width = px; c.height = Math.round(px * LZ / LX);
    const g = c.getContext('2d'), k = px / LX, r = rng(level.length * 77 + level.charCodeAt(0));
    g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
    g.setTransform(k, 0, 0, k, -X0 * k, -Z0 * k); // draw in ship metres
    g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
    const spot = (x, z, R, col, a, sq = 1) => {
      g.save(); g.translate(x, z); g.scale(1, sq);
      const q = g.createRadialGradient(0, 0, 0, 0, 0, R); q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(0.55, `rgba(${col},${a * 0.6})`); q.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = q; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.restore();
    };
    const patch = (x, z, R, col, a) => { for (let i = 0; i < 7; i++) spot(x + (r() - 0.5) * R * 1.3, z + (r() - 0.5) * R * 1.3, R * (0.35 + r() * 0.5), col, a * 0.4, 0.6 + r() * 0.5); };
    const path = (pts, w, col, a) => { for (const [f, h] of [[1, 0.3], [0.65, 0.35], [0.35, 0.35]]) { g.strokeStyle = `rgba(${col},${a * h})`; g.lineWidth = w * f; g.lineJoin = 'round'; g.beginPath(); pts.forEach(([x, z], i) => (i ? g.lineTo(x, z) : g.moveTo(x, z))); g.stroke(); } };
    const both = (f) => { f(1); f(-1); };
    const w = (x) => inside(x, deckY(level, x) + 0.3);

    // Dirt gathers in the angle of the ship's side; the ways fore and aft are trodden pale.
    const a = level === 'poop' ? -28 : -27, b = level === 'poop' ? -14 : 26;
    both((s) => {
      const side = [], lane = [];
      for (let x = a; x <= b; x += 0.5) { side.push([x, s * w(x)]); if (Math.abs(x) < 26) lane.push([x, s * Math.min(level === 'qd' && x > 1.2 && x < 15.6 ? w(x) - 1.1 : 2.15, w(x) - 1) + Math.sin(x * 0.9 + s) * 0.12]); }
      path(side, 2.4, DARK, 0.55); path(side, 0.9, DARK, 0.5); path(lane, 1.3, PALE, level === 'orlop' ? 0.3 : 0.5);
    });
    // Coamings and masts collect it too, and every ladder has its scuffed landing.
    for (const h of HATCHES) if (!['qd', 'poop'].includes(level)) { g.strokeStyle = `rgba(${DARK},0.28)`; g.lineWidth = 0.3; g.strokeRect(h.x - h.w / 2 - 0.2, -h.d / 2 - 0.2, h.w + 0.4, h.d + 0.4); if (h.ladder) both((s) => { const L = ladderwayLadder(h, s); patch(L.x, L.zFoot + s * 0.5, 0.75, PALE, 0.55); patch(L.x, L.zFoot + s * 0.1, 0.5, DARK, 0.25); }); }
    if (level === 'orlop') { const L = holdLadder(); patch(L.x, L.zTop - 0.8, 0.8, PALE, 0.5); }
    for (const q of COMPANIONS) both((s) => { if (q.from === level) patch(q.x - Math.sign(q.run) * 0.5, s * q.z, 0.7, PALE, 0.6); if (q.to === level) patch(q.x + q.run * 1.3, s * q.z, 0.7, PALE, 0.6); });
    for (const m of Object.values(MASTS)) spot(m.x, 0, 1.0, DARK, 0.45);

    // Guns: the trucks have worn a pair of tracks square to the port, black with grease and powder.
    for (const p of portList()) if (p.tier.deck === level) both((s) => {
      const e = 0.05, d = (halfBreadth(p.x + e, p.y) - halfBreadth(p.x - e, p.y)) / (2 * e), l = Math.hypot(d, 1), ox = -d / l, oz = s / l, base = s * halfBreadth(p.x, p.y), half = p.tier.bore * 3.4;
      for (const q of [half, -half]) {
        const at = (back) => [p.x - ox * back + (-oz) * q, base - oz * back + ox * q];
        path([at(0.7), at(p.tier.len + 2.0)], 0.2, DARK, 0.8); path([at(1.0), at(p.tier.len + 1.7)], 0.09, PALE, 0.7);
      }
      patch(p.x - ox * 0.8, base - oz * 0.8, 0.55, DARK, 0.4);
    });

    // Whatever stands about has dirt round its foot, and some of it leaks.
    for (const f of stage.solids) {
      if (f.level !== level || f.state === 'battle' || /^m_|^mess_\d/.test(f.name)) continue;
      g.save(); g.transform(f.c, f.s, -f.s, f.c, f.cx, f.cz);
      for (const [o, al] of [[0.26, 0.12], [0.14, 0.14], [0.05, 0.18]]) { g.fillStyle = `rgba(${DARK},${al})`; g.fillRect(-f.hx - o, -f.hz - o, 2 * (f.hx + o), 2 * (f.hz + o)); }
      g.restore();
    }
    for (const [key, list] of stage.batches) {
      const [n, l, state] = key.split('|');
      if (l !== level || state === 'battle') continue;
      for (const [re, col, R, al] of MARKS) if (re.test(n)) for (const { m } of list) { const e = m.elements, d = n === 'm_scrub' ? 0.5 : 0; patch(e[12] + e[0] * d, e[14] + e[2] * d, R, col, al); } // (it is wet where the stone goes)
    }
    // A working life of spills, drips of tar and dropped tools.
    for (let i = 0; i < 420; i++) {
      const x = a + r() * (b - a), z = (r() * 2 - 1) * w(x), t = r();
      if (t < 0.5) spot(x, z, 0.08 + r() * 0.35, DARK, 0.2 + r() * 0.35, 0.5 + r()); else if (t < 0.75) spot(x, z, 0.02 + r() * 0.04, DARK, 0.9); else if (t < 0.9) { const u = r() * 7, L = 0.1 + r() * 0.6; path([[x, z], [x + Math.cos(u) * L, z + Math.sin(u) * L]], 0.022, PALE, 1.2); } else patch(x, z, 0.4, PALE, 0.35);
    }
    const t = new THREE.CanvasTexture(c);
    t.flipY = false; t.anisotropy = 8; t.colorSpace = THREE.NoColorSpace;
    out[level] = t;
  }
  return out;
}

// Lays a wear map over a deck material. Seen from below, planking is only planking.
export function worn(mat, map) {
  const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey();
  mat.onBeforeCompile = (sh, rd) => {
    prev?.call(mat, sh, rd);
    sh.uniforms.uWear = { value: map };
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying float vTop;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTop = normal.y;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vTop; uniform sampler2D uWear; vec3 gWear;')
      .replace('#include <roughnessmap_fragment>', `{ // broken up by the grain, so that dirt sits in the low places and wear on the high
  gWear = vTop > 0.0 ? texture2D(uWear, vec2((vDet.x + ${(-X0).toFixed(1)}) / ${LX.toFixed(1)}, (vDet.z + ${(-Z0).toFixed(1)}) / ${LZ.toFixed(1)})).rgb : vec3(0.0);
  float rag = clamp(mottle(vDet.xz * 0.45) * 0.6 + mottle(vDet.xz * 1.9 + 0.3) * 0.4, 0.0, 1.0), dirt = clamp(gWear.r * (0.55 + 1.1 * (1.0 - rag)) + (0.5 - gFine) * gWear.r * 0.5, 0.0, 0.9);
  vec3 pale = dot(diffuseColor.rgb, vec3(0.35, 0.45, 0.2)) * vec3(1.42, 1.26, 1.0);
  diffuseColor.rgb = mix(diffuseColor.rgb, pale, clamp(gWear.g * (0.35 + rag) * 0.6, 0.0, 0.6));
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.3, 0.26, 0.22), dirt);
  gWear.b = smoothstep(0.25, 0.6, gWear.b * (0.6 + rag * 0.9)); diffuseColor.rgb *= mix(vec3(1.0), vec3(0.40, 0.35, 0.29), gWear.b); }
#include <roughnessmap_fragment>`)
      // Water fills the grain and shines.
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, 0.46, gWear.b * 0.9);');
  };
  mat.customProgramCacheKey = () => `${key}|worn`;
  return mat;
}
