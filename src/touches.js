// Signs of life laid over the stocked decks: litter, gear in use and small belongings (models in
// blender/libs/touches.py). Runs after stock() with its own random stream, so that adding to it
// never moves anything already placed.
import * as THREE from 'three';
import { BEAM_SIDE, BEAMS_AT, baysOf, MASTS, HATCHES, POOP_FWD, portList, deckY, sternX, STERN, STERN_WINDOWS } from './config.js';
import { ABOVE, inside, floor, beamUnder } from './stage.js';
import { obstacles, overlap } from './obstacles.js';
import { rng } from './textures.js';
import { JACKETS, SHIRTS } from './stock.js';

const PI = Math.PI, H = PI / 2;

export function touches(S) {
  const r = rng(2110), any = () => r() * PI * 2, both = (f) => { f(1); f(-1); };
  const pick = (a) => a[Math.floor(r() * a.length)];
  const small = { minor: true };
  // Things that stand on a deck are checked for clashes; litter may lie under a table's edge.
  const put = (n, l, x, z, ry = 0, o = {}) => S.put(n, l, x, z, ry, { check: true, nudge: 0.6, ...o });
  const lay = (n, l, x, z, ry = any(), o = {}) => S.put(n, l, x, z, ry, { solid: false, minor: true, ...o });
  const man = (n, l, x, z, ry, state = 'day', o = {}) => S.put(n, l, x, z, ry, { state, body: 0.2, nudge: 0.8, color: pick(/stand|arms|talk|coil|haul1/.test(n) ? JACKETS : SHIRTS), ...o });
  // Bays between guns that have a mess's plate rack on the side have no room for coats.
  const shelved = (l, x, s) => (S.batches.get(`mess_shelf|${l}|day|1`) || []).some(({ m }) => Math.abs(m.elements[12] - x) < 1 && m.elements[14] * s > 0);
  // The nearest already placed model of a name, to set something on.
  const near = (name, level, x, z) => {
    let best = null, bd = 4;
    for (const [key, list] of S.batches) {
      const [n, l, state] = key.split('|');
      if (n !== name || l !== level) continue;
      for (const { m } of list) { const d = Math.hypot(m.elements[12] - x, m.elements[14] - z); if (d < bd) { bd = d; best = { m, level, state }; } }
    }
    if (!best) S.refused.push(`nothing called ${name} near ${x}, ${z} on ${level}`);
    return best;
  };

  // ================= All the gun decks =================
  // (Right aft on the lower deck the tiller ropes run under the beams where cleats would be.)
  // Hammock cleats along the beams, wads netted overhead, and powder horns and crows by the guns.
  const beams = (l, from, to) => { for (const { x } of BEAMS_AT[ABOVE[l]]) if (x > from && x < to && !(l === 'lower' && x > -20.7 && x < -17.4)) both((s) => S.hang('hammock_battens', l, x + BEAM_SIDE[ABOVE[l]] / 2 + 0.02, s * Math.min(3.1, inside(x, deckY(l, x) + 1.5) - 1.6), H, small)); };
  beams('lower', -20, 21.5); beams('middle', -13, 15);
  for (const [l, a, b] of [['lower', -20, 21], ['middle', -14, 21], ['upper', -13, 21]]) {
    portList().filter((p) => p.tier.name === l && p.x > a && p.x < b).forEach((p, i) => both((s) => {
      const k = i * 2 + (s > 0 ? 1 : 0);
      if (k % 3 === 0) S.side('gun_horns', l, p.x + p.tier.w / 2 + 0.27, s, 1.3, 0.05, { s: 0.55 });
      if (k % 5 === 1) S.side('crows', l, p.x - 1.5, s, 0.45, 0.06);
      if (k % 6 === 2 && l !== 'upper' && !(p.x > (l === 'lower' ? 8 : 6) && (l === 'lower' || p.x < 10))) S.hang('wad_net', l, p.x - 0.7, s * (inside(p.x, p.y + 1) - 3.6), 0, small);
      if (!shelved(l, p.x - 1.5, s) && !(l === 'upper' && ((p.x > 5 && p.x < 10) || p.x < -11)) && !S.near(/^gun_horns$/, l, p.x - 1.5, s * 7.2, 1.0, 1)) S.side('hat_pegs', l, p.x - 1.5, s, 1.62, 0.06, { state: 'day' });
      if (k % 6 === 5 && l !== 'upper') S.hang('mess_net', l, p.x - 1.5, s * (inside(p.x, p.y + 1) - 2.7), H, small);
    }));
  }
  // What men leave about them.
  for (const [l, x, z, n] of [
    ['lower', -18.9, 1.9, 'kit_heap'], ['lower', -15.8, 2.2, 'shoes'], ['lower', -9.4, 3.2, 'kit_heap'], ['lower', -4.0, -3.0, 'shoes'], ['lower', 5.6, 3.1, 'kit_heap'], ['lower', 8.6, 2.6, 'shoes'], ['lower', 8.2, -3.3, 'kit_heap'], ['lower', 12.0, -2.4, 'shoes'], ['lower', 14.7, 2.4, 'kit_heap'], ['lower', 17.0, 2.6, 'shoes'], ['lower', 19.0, -2.5, 'kit_heap'],
    ['middle', -11.4, 2.3, 'kit_heap'], ['middle', -9.4, -2.6, 'shoes'], ['middle', 4.6, 2.7, 'kit_heap'], ['middle', 11.4, 2.7, 'shoes'], ['middle', 14.0, -2.5, 'kit_heap'], ['upper', -11.6, 2.5, 'kit_heap'], ['upper', -9.6, -2.7, 'shoes'], ['upper', 18.7, -3.3, 'kit_heap'],
  ]) put(n, l, x, z, any(), small);

  // ================= Lower gun deck =================
  // Unless she is on an ocean passage: both bower cables led in through the hawse, round the bitts and down the fore hatch to the tiers.
  S.push('cables_in', 'lower', new THREE.Matrix4(), 'riding'); S.push('hawse_plugs', 'lower', new THREE.Matrix4(), 'passage'); S.push('hawse_holes', 'lower', new THREE.Matrix4(), 'all');
  for (const [x, z] of [[25.1, 0.1], [24.2, 0.7], [25.8, -0.6], [24.5, -0.3]]) lay('straw_litter', 'lower', x, z);
  put('dice_game', 'lower', -5.3, 3.0, 0.3, small); man('m_sit_deck', 'lower', -5.9, 3.5, 0.6); man('m_sit_deck', 'lower', -4.5, 3.4, 2.7);
  put('oakum_pile', 'lower', -12.6, 2.6, 1, small); man('m_sit_deck', 'lower', -11.8, 3.0, 2.8); put('mess_kids', 'lower', 8.1, 4.2, 0.2); put('broom', 'lower', -2.45, 0.74, 0, small);
  put('laundry', 'lower', -11.6, -2.9, 0.4, { nudge: 1.2 }); lay('peelings', 'lower', -9.8, -3.2); lay('rope_ends', 'lower', 18.0, -2.9); put('grape_shot', 'lower', 7.9, 1.8, 0); put('bar_shot', 'lower', -10.0, 2.4, 0.2, small);
  put('rat_trap', 'lower', 20.9, -3.4, 0.6, small); put('sea_boots', 'lower', -24.3, 0.9, 2, small); S.side('chart_rack', 'lower', -26.4, -1, 1.1);

  // ================= Middle gun deck =================
  // The galley: tomorrow's coal and yesterday's ash, slush, peelings, kids waiting to be filled.
  lay('coal_spill', 'middle', 19.9, -2.0); lay('coal_spill', 'middle', 19.3, -2.7, 1); put('ash_heap', 'middle', 17.5, 2.4, 0.4, small); put('slush_tub', 'middle', 20.7, 1.9); S.hang('ladle_rail', 'middle', 18.3, 1.65, 0, { drop: 0.05 });
  put('mess_kids', 'middle', 14.9, -1.4, 0.1); man('m_talk', 'middle', 14.6, 2.6, 0.4); lay('peelings', 'middle', 24.2, 2.0); lay('peelings', 'middle', 23.7, 0.5); put('sack_pease', 'middle', 15.0, 1.2); lay('straw_litter', 'middle', 26.0, 0.2); lay('straw_litter', 'middle', 25.6, -0.8);
  put('oakum_pile', 'middle', -8.9, 2.9, 2, small); man('m_sit_deck', 'middle', -8.2, 3.2, 2.6); put('dice_game', 'middle', 12.9, 3.1, 1.2, small); man('m_sit_deck', 'middle', 13.5, 3.6, 2.5); put('basket_empty', 'middle', 13.4, 2.7, 1, small); put('laundry', 'middle', -4.4, 2.9, 0.3); put('broom', 'middle', 16.1, -2.1, 0, small); put('grape_shot', 'middle', -10.9, -3.0, 0.1);
  // Wardroom and officers' cabins.
  const sternCurtains = (level, tier) => {
    const w = STERN_WINDOWS.find((q) => q.deck === level); // hung level, though the deck is rounded
    for (const [z0, z1] of w.panes) { const z = (z0 + z1) / 2, x = sternX(z, w.lo) + STERN + 0.06; S.fix('curtains', level, x, z, w.hi + 0.05 - floor(level, x, z), H, { s: 0.9, state: tier }); }
  };
  sternCurtains('middle', 'day');
  S.fix('chart_wall', 'middle', -18.33, -1.9, 1.3, -H); S.fix('chart_rack', 'middle', -20.75, 2.8, 1.35, PI); put('sea_boots', 'middle', -23.4, 5.4, 1, small); put('sea_boots', 'middle', -20.3, -5.6, 2, small); put('shaving_stand', 'middle', -21.5, 6.1, 0, { nudge: 0.9 }); put('shaving_stand', 'middle', -22.6, -5.6, 0, { nudge: 0.9 }); put('charts_floor', 'middle', -25.9, -2.1, 0.2, small);
  S.fix('coat_marine', 'middle', -15.6, -2.98, 1.55, PI, { state: 'day' });

  // ================= Upper gun deck =================
  sternCurtains('upper', 'day');
  { const t = near('table_round', 'upper', -26.6, 3.8); if (t) S.on(t, 'decanter_tray', -0.12, 0.755, -0.28, 0.5); }
  put('charts_floor', 'upper', -27.0, -3.2, 0.5, { ...small, small: true }); S.fix('chart_wall', 'upper', -25.09, -3.6, 1.3, -H); S.fix('chart_rack', 'upper', -24.9, -4.2, 1.35, H); { const c = near('armchair', 'upper', -26.0, 3.3); if (c) S.on(c, 'parrot', 0, 0.955, -0.33, -H, { state: 'day', minor: false }); } // on the back of a chair
  put('sea_boots', 'upper', -17.2, 6.2, 1, small); put('shaving_stand', 'upper', -17.9, 5.4, 2, { nudge: 0.9 }); S.fix('sword_rack', 'upper', -18.5, 5.0, 1.35, H); lay('letters', 'upper', -15.4, -2.2, 0.4); put('charts_floor', 'upper', -15.3, -0.5, 0, { ...small, s: 0.7 });
  // The waist: the carpenter's, cooper's and butcher's mess, and the cow that keeps the officers in milk.
  lay('sawdust', 'upper', 1.6, -3.0, 0.2); lay('sawdust', 'upper', 2.5, -3.1, 1.4); lay('shavings', 'upper', 0.9, -3.5); lay('oak_chips', 'upper', 11.6, 3.3); lay('shavings', 'upper', 12.4, 2.7); S.on(put('hewn_spar', 'upper', -7.9, -2.31, 0.05), 'm_adze', -0.55, 0, -0.72, -Math.PI / 2, { minor: false, state: 'day', color: pick(SHIRTS) });  lay('oak_chips', 'upper', -8.4, -2.4); lay('oak_chips', 'upper', -7.3, -2.6);
  put('cow', 'upper', 16.0, 0.1, H, { solid: true, state: 'day', nudge: 0.5 }); put('milking', 'upper', 15.2, 0.3, 2.0, { nudge: 0.6 }); for (const [x, z] of [[14.6, 2.1], [14.8, -2.2], [15.7, -2.5], [16.0, 0.9], [15.9, -0.6], [16.4, -2.9]]) lay('straw_litter', 'upper', x, z);
  put('spare_oars', 'upper', -4.6, 3.2, 0.04, { nudge: 1.0 }); lay('rope_ends', 'upper', 7.4, -2.3); lay('rope_ends', 'upper', 8.6, 3.2); put('oakum_pile', 'upper', -8.4, 2.7, 1, small); man('m_sit_deck', 'upper', -7.7, 3.1, 2.6); put('laundry', 'upper', -1.2, 2.5, 0.4); put('cask_rack', 'upper', 20.2, 1.8, 0, { nudge: 1.4, state: 'day' });
  S.side('swab_rack', 'upper', 4.85, 1, 1.75, 0.06); S.side('swab_rack', 'upper', 8.15, -1, 1.75, 0.06);
  // Sick berth and the bow.
  S.fix('surgeon_shelf', 'upper', 25.4, 0.7, 1.35, 0); put('basket_linen', 'upper', 23.2, 2.7, 0, small); put('shoes', 'upper', 24.9, 2.8, 1, small); lay('rope_ends', 'upper', 24.4, -2.0); put('hen_ladder', 'upper', 17.4, -2.5, 0.8, small);

  // ================= Quarterdeck, forecastle and poop =================
  sternCurtains('qd', 'day');
  put('watch_stand', 'qd', POOP_FWD + 0.62, 1.2, 1.3, { nudge: 0.4 }); for (const [m, l] of [['mizzen', 'poop'], ['main', 'upper']]) { const { x, rake } = MASTS[m], y = deckY(l, x) + 1.1; S.fix('pikes_mast', l, x - Math.tan(rake) * y, 0, 0, 0, { s: l === 'upper' ? 0.74 : 1 }); } // the masts lean aft
  S.fix('chart_wall', 'qd', -25.29, -4.6, 1.25, -H, { s: 0.9 }); S.fix('chart_rack', 'qd', -25.1, -1.2, 1.3, H); put('charts_floor', 'qd', -27.2, 2.2, 0.3, small); lay('letters', 'qd', -20.4, -3.3, 1.2); put('sea_boots', 'qd', -24.8, 4.6, 2, small); put('shaving_stand', 'qd', -22.3, 3.5, 0, { nudge: 0.7 }); lay('letters', 'qd', -20.4, 3.3, 0.5);
  { const t = near('table_round', 'qd', -24.15, -2.6); if (t) S.on(t, 'decanter_tray', -0.12, 0.755, -0.28, 0.2); }
  put('deck_buckets', 'qd', -4.6, 2.9, 0.1, small); put('deck_buckets', 'qd', -6.6, -1.9, 0, small); put('signal_open', 'qd', -3.6, 3.1, 0.2, { ...small, lift: 0.05 }); lay('rope_ends', 'qd', -1.4, -2.4);
  put('wash_place', 'qd', 25.9, -2.5, H, { nudge: 1.4 });
  both((s) => put('anchor_buoy', 'qd', s > 0 ? 16.2 : 17.4, s * 4.4, s * 0.3, { nudge: 1.2, lift: 0.02 })); put('fish_tub', 'qd', 20.6, 3.0, 0.4, { nudge: 0.9 }); man('m_sit_deck', 'qd', 21.7, 2.8, 2.9); put('laundry', 'qd', 25.2, 2.7, 1.1, { nudge: 0.6 }); put('deck_buckets', 'qd', 15.0, -2.4, 0.4, { ...small, nudge: 1.1 }); lay('rope_ends', 'qd', 24.3, -2.6); lay('oak_chips', 'qd', 17.6, 2.4); put('oakum_pile', 'qd', 17.2, 0.7, 0.6, small); put('dice_game', 'qd', 22.7, -2.6, 0.7, small);
  put('hewn_spar', 'qd', 16.8, -2.7, 0, { nudge: 1.0 });
  put('signal_open', 'poop', -25.5, 0.9, 0.3, { ...small, lift: 0.05 }); put('signal_open', 'poop', -22.8, -2.0, 2.2, { ...small, lift: 0.05 }); put('deck_buckets', 'poop', -18.0, 2.7, 0.2, small); put('deck_buckets', 'poop', -27.9, -2.6, 1.2, small); put('mop_bucket', 'poop', -18.0, -4.2, 1, small); put('hen_ladder', 'poop', -25.5, 1.0, 1.0, small); lay('straw_litter', 'poop', -24.3, 0.4, 0, { s: 0.7 }); lay('rope_ends', 'poop', -19.6, -2.8); put('kit_heap', 'poop', -20.8, 2.6, 0.7, small); put('dice_game', 'poop', -18.9, 3.6, 0.5, small);
  both((s) => { for (const x of [-26.0, -23.0]) S.fix('swivel', 'poop', x, s * (inside(x, deckY('poop', x) + 0.3) + 0.1), 0.4, s > 0 ? -H : H, { s: 0.8 }); });

  // ================= Orlop =================
  // Amidships, the cable tiers proper: long bights on gratings, nippers hung over them.
  for (const x of [5.55, 8.25]) both((s) => put('cable_tier', 'orlop', x, s * 4.75, 0, { nudge: 0.4, s: 0.78 }));
  for (const x of [3.4, 6.6, 8.8]) both((s) => S.hang('nippers_hung', 'orlop', x, s * 3.1, H, small));
  put('gun_spares', 'orlop', -8.3, 3.4, 1.5, { nudge: 1, state: 'day' }); put('iron_stores', 'orlop', -4.0, -3.3, 0.2, { nudge: 1 }); put('iron_stores', 'orlop', 12.9, -3.2, 1.3, { nudge: 1 }); put('cask_rack', 'orlop', -6.4, 3.8, 0, { nudge: 1.2, state: 'day' }); put('shooks', 'orlop', -0.4, -5.2, 0.2, { nudge: 1 }); put('shooks', 'orlop', 0.4, 5.1, 2.8, { nudge: 1 }); put('sack_pease', 'orlop', -2.2, -3.9); put('sack_pease', 'orlop', -1.5, -3.6, 2); put('crates', 'orlop', -2.4, 5.0, 0.05, { nudge: 1 }); put('mess_kid', 'orlop', -5.0, 1.9); put('basket_empty', 'orlop', -8.4, 4.6, 0, small);
  put('oakum_pile', 'orlop', 0.5, -3.7, 0.6, small); lay('rope_ends', 'orlop', 7.4, -2.1); lay('rope_ends', 'orlop', 3.6, 3.2); man('m_coil', 'orlop', 7.6, 2.7, -1.5); man('m_stand', 'orlop', -7.4, 2.3, 2.4); lay('straw_litter', 'orlop', -3.2, 4.0); lay('straw_litter', 'orlop', -8.7, 4.2);
  for (const [x, z] of [[-1.0, 2.7], [11.9, -2.2], [-24.2, 2.6], [13.0, 3.9]]) put('rat_trap', 'orlop', x, z, any(), small);
  for (const [x, z] of [[-7.4, 2.6], [-3.4, -2.6], [-4.7, 2.4], [-0.6, -2.8]]) { S.hang('mess_net', 'orlop', x, z, 0, small); S.hang('ham_net', 'orlop', x + 0.7, z + 0.3, 0, small); }
  [-8.6, -4.4, -0.2, 4.0, 8.2, 12.2].forEach((x, i) => S.side('lantern_side', 'orlop', x, i % 2 ? 1 : -1, 1.0, 0.06)); // along the carpenter's walks, turn about
  // Aft: the cockpit and its berths, the stores and the workshops.
  S.fix('surgeon_shelf', 'orlop', -17.12, 4.6, 1.15, H); S.fix('surgeon_shelf', 'orlop', -21.12, 4.6, 1.2, H); { const c = put('chest', 'orlop', -11.7, 1.15, 0, { solid: true, nudge: 0.7 }); S.on(c, 'saw_roll', 0, 0.45, 0, 0.05, { state: 'battle' }); } put('basket_linen', 'orlop', -15.0, 2.4, 0, small);
  { const c = near('chest', 'orlop', -5.95, -5.3); if (c) S.on(c, 'berth_litter', 0, 0.45, 0.02); } put('sea_boots', 'orlop', -6.6, -5.7, 1, { ...small, state: 'day' }); put('shoes', 'orlop', -8.4, -5.8, 2, { ...small, state: 'day' }); S.hang('ham_net', 'orlop', -6.1, -4.1, 0, small); lay('letters', 'orlop', -8.1, -2.7, 1);
  S.fix('coat_marine', 'orlop', -12.32, -4.6, 1.5, H, { state: 'all' }); S.fix('coat_marine', 'orlop', -12.32, -5.4, 1.5, H, { state: 'all' }); S.hang('ham_net', 'orlop', -22.3, 4.2, 0, small); S.hang('mess_net', 'orlop', -22.4, 2.8, H, small); lay('straw_litter', 'orlop', -21.8, 2.4, 0, { s: 0.8 });
  lay('shavings', 'orlop', 15.7, 3.0); lay('shavings', 'orlop', 14.9, 2.6, 2); lay('sawdust', 'orlop', 16.6, 3.3); lay('oak_chips', 'orlop', 15.2, 2.5); lay('rope_ends', 'orlop', 16.1, -3.1); S.hang('nippers_hung', 'orlop', 17.9, -1.6, H, small);

  // ================= Hold =================
  // Shingle over the ballast, wedges under the ground tier, and a cask on its way up the main hatch.
  for (let x = -18; x < 14.5; x += 1.15) both((s) => { if (Math.abs(x - MASTS.main.x) > 2.6) lay('shingle', 'hold', x + r() * 0.5, s * (0.75 + r() * 0.35), any(), { s: 0.7 }); });
  for (let x = 5.4; x < 14; x += 1.7) both((s) => lay('cask_wedges', 'hold', x, s * 1.12, r() < 0.5 ? 0 : PI));
  for (const x of [-12.1]) both((s) => lay('cask_wedges', 'hold', x, s * 1.08, r() < 0.5 ? 0 : PI));
  const tackle = S.hang('cask_tackle', 'hold', 1.8, 0.75, 0, { drop: -0.75, snap: false });
  // (The way aft lies along the port side of the well: leave it clear.)
  put('dunnage', 'hold', 3.4, 1.8, 0.1, { nudge: 0.6 }); put('shooks', 'hold', -5.4, 3.7, 0.3, { nudge: 1 }); put('shooks', 'hold', -2.4, 3.2, 2.6, { nudge: 1.4 }); put('cooper_kit', 'hold', -7.3, 1.2, 0.0, small); put('rat_trap', 'hold', 4.6, -2.4, 0.4, small); if (man('m_haul2', 'hold', 2.9, 1.0, PI, 'all')) { const p = S.posts[S.posts.length - 1], to = new THREE.Vector3(tackle.x + 0.05, tackle.y - 0.36, tackle.z + 0.05); p.lead = { to }; p.ry = Math.atan2(p.z - to.z, to.x - p.x); } // on the fall of the tackle put('lantern_deck', 'hold', -9.0, 0.7, 0, { nudge: 0.8 });

  // ================= Before breakfast =================
  // The decks are washed: men on their knees with holystones in lines across her, others with swabs behind them.
  for (const [l, xs] of [['qd', [-9.6, -6.9, -1.8, 17.4, 21.6, -12.9]], ['poop', [-26.7, -23.3, -18.5]], ['upper', [-11.4, -7.6, 2.5, 4.2, 9.6, 14.4]], ['middle', [-12.2, -8.6, -1.4, 6.6, 10.6]], ['lower', [-16.4, 5.4, 6.8, 10.4, 14.2]]])
    for (const [i, x] of xs.entries()) { const w = inside(x, deckY(l, x) + 0.4) - 1.2; for (let z = 0.9, k = 0; z < Math.min(w, l === 'qd' || l === 'poop' ? w : 3.6); z += 1.0, k++) both((s) => S.put((k + i) % 3 === 2 ? 'm_swab' : 'm_scrub', l, x, s * z, i % 2 ? PI : 0, { state: 'wash', body: 0.2, nudge: 0.5, spare: true })); }

  // ================= After dark =================
  // A hammock for every man (crew.js says whose): slung in rows from side to side of the lower and middle decks and under the
  // quarterdeck, clear of the ladders, the walk amidships and what hangs there already; the midshipmen's in the cockpit.
  const placed = (re) => [...S.batches].filter(([k]) => re.test(k) && k.split('|')[2] !== 'battle').flatMap(([k, q]) => q.map(({ m }) => [k.split('|')[1], m.elements[12], m.elements[14]])); // (what hangs in action only is not in the way)
  const slung = placed(/^hammock_empty\||^m_hammock\||^cot/), inWay = placed(/^(lantern\w*|pump_\w+|scuttlebutt|wad_net|mess_net|ham_net|m_marine\w*|m_officer|hams|herbs|pan_rail|ladle_rail)\|/); inWay.push(['middle', -12.7, 6.4], ['lower', 7.3, -7.2], ['middle', -2.7, 5.7], ['upper', 20.4, -2.07], ['middle', 15.2, 2.6], ['middle', 15.2, -2.6], ['lower', 12.25, 5.77], ['orlop', 12.5, 0.96], ['orlop', 12.5, -0.96]); // (blocks of the main sheet and of a port tackle)
  const guns = obstacles(), sling = (l, x, z, low = false) => {
    if (l === 'upper' && x > 20 && (z > 0.9 || guns.upper.walls.some((b) => overlap({ cx: x, cz: z, hx: 1.4, hz: 0.3, c: 1, s: 0 }, b, 0)))) return false; // (the sick berth)
    if (l === 'orlop' && guns.orlop.walls.some((b) => overlap({ cx: x, cz: z, hx: 1.4, hz: 0.3, c: 1, s: 0 }, b, 0)) || l === 'orlop' && guns.orlop.keep.some((b) => b.tag === 'doorway' && overlap({ cx: x, cz: z, hx: 1.1, hz: 0.3, c: 1, s: 0 }, { ...b, hz: 0.95 }, 0))) return false; // (in no bulkhead, nor where a door swings)
    if (l === 'orlop' && x < -4 && Math.abs(z) > 6.1) return false; // (there the bulkheads run on along the side)
    if (l === 'orlop' && Math.abs(z) < 2 && ((x > 8 && x < 11.7) || (x > -11.4 && x < -7.6))) return false; // (nor in a magazine)
    if (l === 'middle' && x > 15 && Math.abs(z) < 2.2) return false; // (the galley's bulkhead)
    if (HATCHES.some((h) => h.deck === l && (h.ladder || h.name === 'main hatch') && Math.abs(x - h.x) < h.w / 2 + 1.1 && Math.abs(z) < h.d / 2 + 1.2)) return false;
    if (slung.some(([ll, hx, hz, down]) => ll === l && Math.abs(hx - x) < 1.9 && Math.abs(hz - z) < (!!down === low ? 0.5 : 0.35)) || inWay.some(([ll, hx, hz]) => ll === l && Math.abs(hx - x) < 1.35 && Math.abs(hz - z) < 0.6) || S.near(/^gun_tools$/, l, x, z, 2.4, 1.7)) return false;
    if (guns[l].fixed.some((b) => /mast|flue|pillar|capstan/.test(b.tag) && overlap({ cx: x, cz: z, hx: 1.2, hz: 0.28, c: 1, s: 0 }, b, 0))) return false;
    const over = beamUnder(l, x, z) - (low ? 0.8 : 0.53); if ([...S.solids, ...S.hung].some((b) => b.level === l && !/^(hammock_battens|tiller ropes)$/.test(b.name) && b.state !== 'sun' && b.state !== 'battle' && b.y1 > over && b.y0 < over + 0.8 && overlap({ cx: x, cz: z, hx: 1.05, hz: 0.27, c: 1, s: 0 }, b, 0))) return false;
    if (low && guns[l].fixed.some((b) => overlap({ cx: x, cz: z, hx: 1.05, hz: 0.27, c: 1, s: 0 }, b, 0))) return false; // over a gun there is no room for long clews
    S.hang(low ? 'hammock_low_empty' : 'hammock_empty', l, x, z, r() < 0.5 ? 0 : PI, { snap: false, minor: false, state: 'dark' }); slung.push([l, x, z, low]); return true;
  };
  for (const [l, x0, x1] of [['lower', -18.9, 20.2], ['middle', -14.5, 21.2], ['upper', -11.4, 0.5], ['upper', 18, 26], ['orlop', -16.6, -11.6], ['orlop', -8.9, 1], ['orlop', 2, 13]]) for (const { x, w: bay } of baysOf(ABOVE[l])) if (x > x0 - 1 && x < x1 && bay > 1.45) {
    const w = Math.min(...[-1.2, 0, 1.2].map((d) => inside(x + d, deckY(l, x) + 1.35))) - (l === 'lower' ? 0.41 : l === 'middle' ? 0.46 : 0.5);
    both((s) => { let low = false; for (let z = 0.96; z <= w; z += 0.03) if (sling(l, x, s * z, low && (l !== 'orlop' || x > -11)) || (low && sling(l, x, s * z, false))) low = !low; });
  }

  // Whoever talks, talks to somebody: he turns to the nearest man who is there at the same time.
  const with_ = (p, q) => q !== p && q.level === p.level && q.state !== 'wash' && !/scrub|swab/.test(q.name) && (q.state === 'all' || (q.state === 'battle') === (p.state === 'battle'));
  for (const p of S.posts) if (p.name === 'm_talk') { const q = S.posts.filter((o) => with_(p, o)).sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z))[0]; if (q) p.ry = Math.atan2(p.z - q.z, q.x - p.x); }
}
