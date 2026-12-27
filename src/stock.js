// What is where: every room and deck, stocked. Models come from blender/libs; the Stage refuses
// clashes, so positions here are intentions and small things may shift a hand's breadth.
import * as THREE from 'three';
import { HATCHES, beamNear, HOLD_FLOOR, MAGAZINE, lerp, RAILS, MAST_BITTS, WHEEL_ROPES, MASTS, FC_AFT, POOP_FWD, QD_FWD, STERN, STEER, portList, deckY, halfBreadth, sternX, xStern, xBow, tillerAt } from './config.js';
import { ABOVE, beamUnder, floor, inside, onDeck } from './stage.js';
import { SCREEN_X } from './obstacles.js';
import { reachOf } from './walls.js';

const PI = Math.PI, H = PI / 2;
const portsOf = (tier) => portList().filter((p) => p.tier.name === tier).map((p) => p.x);
const C = (s) => new THREE.Color(s);
export const JACKETS = ['#24365e', '#2c3f66', '#1f2c48', '#4a5a78', '#6b5a48', '#7a3a30', '#3f5548', '#8a8478'].map(C);
export const SHIRTS = ['#efe8d6', '#d8cfb8', '#9fb2c6', '#b8a07a', '#c98f7a', '#8fa08a', '#e6dcc4', '#7f93ad'].map(C);
const JACKET_MEN = /m_(stand|arms|talk|rail|pipe|point|lookout|haul1|coil|helm|yard2|sit_drink|sit_cards|dance)$/;

export function stock(S) {
  const pick = (a) => a[Math.floor(S.r() * a.length)];
  const jit = (v) => (S.r() - 0.5) * 2 * v;
  // A member of the crew: tinted clothes, and he takes up a little room.
  const dress = (n) => ({ color: pick(JACKET_MEN.test(n) ? JACKETS : SHIRTS) });
  const man = (n, level, x, z, ry, state = 'day', o = {}) => S.put(n, level, x, z, ry, { state, body: 0.2, quiet: true, nudge: 0.7, ...dress(n), ...o });
  const at = (base, n, x, y, z, ry, o = {}) => S.on(base, n, x, y, z, ry, { minor: false, ...dress(n), ...o });
  // On a stool of his own.
  const seated = (n, level, x, z, ry) => at(S.put('stool', level, x, z, ry, { nudge: 0.8 }), n, 0, 0, 0, 0, { state: 'day' });
  const both = (f) => { f(1); f(-1); };
  // What the man just placed has hold of (leads.js), and turning a man to face a spot.
  const holds = (r, lead) => { if (!r) return null; const p = S.posts[S.posts.length - 1]; p.lead = lead; return p; };
  const face = (p, x, z) => { p.ry = Math.atan2(p.z - z, x - p.x); };

  // The tiller ropes under the beams, right aft on the lower deck: a tall man keeps his head clear of them.
  {
    const E = tillerAt(STEER.rope, -STEER.block);
    both((s) => { for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8, x = WHEEL_ROPES.x + (E.x - WHEEL_ROPES.x) * a, z = WHEEL_ROPES.z + (E.z - WHEEL_ROPES.z) * a, y = beamUnder('lower', x, z); S.hung.push({ cx: x, cz: s * z, hx: 0.42, hz: 0.3, c: 1, s: 0, y0: y - 0.07, y1: y, level: 'lower', state: 'all', name: 'tiller ropes' }); } });
    // The tiller goes from side to side under the beams, and its sweep before it: nobody stands or sits where it may come.
    for (let r = 0.8; r < 7.2; r += 0.4) for (let a = -STEER.end; a <= STEER.end; a += 0.4 / r) { const p = tillerAt(r, a), q = tillerAt(r, 0.5); S.hung.push({ cx: p.x, cz: p.z, hx: 0.22, hz: 0.22, c: 1, s: 0, y0: q.y - 0.17, y1: p.y + 0.2, level: 'lower', state: 'all', name: 'tiller' }); }
  }
  for (const [l, x, r] of MAST_BITTS) S.put('mast_bitts', l, x, 0, r, { nudge: 0 });
  // The carpenter's walk: a passage along both sides of the orlop, so that he can get at shot holes near the water. Nothing is stowed in it.
  both((s) => { for (let x = -16; x < 17; x += 1) { const w = (q) => inside(q, deckY('orlop', q) + 0.3) - 0.42; S.strip('orlop', x, s * w(x), x + 1, s * w(x + 1), 0.36, 'all', "the carpenter's walk"); } });
  // The messenger (blender/libs/gear.py) lies along both sides of the lower deck while she rides to her anchor; at sea it is coiled
  // down among the cables. It passes under the pump winches and
  // between the legs of the pump dale, so its track is only kept clear forward of them.
  S.push('messenger', 'lower', new THREE.Matrix4(), 'riding'); S.put('cable_coil', 'orlop', -1.5, -2.5, 0, { state: 'passage', s: 0.45, nudge: 0 });
  both((s) => { const near = s > 0 ? 1.9 : 2.1, way = [[-2, 2.61], [-0.2, 2.61], [2, 2.5], [13.2, 2.5], [14.6, 2.3], [15.8, near], [19.4, near], [20.3, 2.1], [22.1, 2.12]];
    way.slice(1).forEach(([x, z], i) => { const [u, v] = way[i]; if (s < 0 || u > -2) S.strip('lower', u, s * v, x, s * z, 0.075, 'day', 'messenger'); }); });

  // ================= Lower gun deck: the people's home =================
  const gunDeckMess = (level, x0, x1, busy) => {
    const xs = portsOf(level);
    xs.forEach((x, i) => {
      const mid = i < xs.length - 1 ? (x + xs[i + 1]) / 2 : x + (x - xs[i - 1]) / 2, under = Math.abs(beamNear(ABOVE[level], mid) - mid) < 0.36; // (a table is not slung right under a beam)
      both((s) => {
        if (mid > x0 && mid < x1) {
          const z = s * (inside(mid, deckY(level, mid) + 0.3) - 0.24), v = (i * 2 + (s > 0 ? 0 : 1)) % (under ? 2 : 4), close = Math.abs(beamNear(ABOVE[level], mid) - mid) < 0.55;
          const t = S.put(`mess_${v}`, level, mid, z, s > 0 ? PI : 0, { nudge: close ? 0.1 : 0.24 });
          if (t) {
            S.side('mess_shelf', level, mid, s, 1.28, 0.1);
            for (const sd of [1, -1]) for (const zz of [0.45, 0.95, 1.45]) at(t, 'm_sit_talk', sd * 0.62, 0, zz, sd > 0 ? PI : 0, { seat: { table: t, v } }); // six to a table: the messes, see crew.js
            for (const sd of [1, -1]) for (const zz of [0.45, 0.95, 1.45]) if (S.r() < busy) { // (kept only for the draws: all that follows stays where it was)
              const n = v === 1 ? pick(['m_sit_cards', 'm_sit_drink', 'm_sit_talk']) : v === 3 ? pick(['m_sit_sew', 'm_sit_talk', 'm_sit_drink']) : pick(['m_sit_eat', 'm_sit_drink', 'm_sit_talk', 'm_sit_eat']);
              jit(0.05); dress(n);
            }
          } else S.side('ditty_bags', level, mid, s, 1.55, 0.06);
        }
        // Round shot, wads and tools by every gun.
        const zi = s * (inside(x, deckY(level, x) + 0.3) - 3.9);
        if ((i + (s > 0 ? 0 : 1)) % 2) S.hang('gun_tools', level, x + (x > 20 || (level === 'middle' && x < -22) ? -0.95 : 0.95), s * (inside(x, deckY(level, x) + 1.8) - 2.2), 0, { state: 'day' }); // (in action they are in the men's hands)
        if (i % 3 === 0) S.put('match_tub', level, x + 0.55, zi, 0, { nudge: 0.5, solid: true, quiet: true });
        else if (i % 3 === 1) S.put('bucket_water', level, x - 0.4, zi, S.r() * 6);
      });
    });
  };
  const hatchGear = (level) => {
    for (const h of HATCHES) if (h.deck === level) both((s) => {
      const z = s * (h.d / 2 + 0.34);
      if (h.ladder) return;
      S.put(level === 'lower' ? 'shot_garland' : 'shot_garland_12', level, h.x, z, 0, { check: true, solid: true, quiet: true, nudge: 0.2 });
    });
  };
  gunDeckMess('lower', -19.5, 7, 0.62);
  gunDeckMess('middle', -14, 16, 0.34);
  gunDeckMess('upper', -12, 0.5, 0.2);
  for (const l of ['lower', 'middle', 'upper']) hatchGear(l);
  // Sea chests and bags against the pillars and capstan.
  for (const [x, z, n] of [[-17.5, 1.5, 'chest'], [-17.5, -1.5, 'chest_cards'], [-13.8, 1.9, 'chest_green'], [-13.7, -1.9, 'chest_blue'], [-8.3, 2.9, 'chest'], [-8.3, -2.9, 'chest_open'], [-4.6, 2.7, 'chest_blue'], [-4.5, -2.7, 'chest'], [4.4, 2.1, 'chest'], [4.2, -2.0, 'chest_green'], [8.2, -2.1, 'chest_cards'], [11.9, 2.1, 'chest'], [5.4, -1.7, 'chest_blue'], [5.4, 1.7, 'chest_open'], [16.4, -2.4, 'chest']]) S.put(n, 'lower', x, z, S.r() < 0.5 ? 0 : PI);
  seated('m_sit_cards', 'lower', -17.6, -2.3, -H); seated('m_sit_drink', 'lower', -18.75, -1.5, 0);
  man('m_talk', 'lower', -16.4, -2.1, 2.4); man('m_arms', 'lower', -16.2, 2.5, 2.8);
  // The long game: chess by lantern light, with the whole mess giving advice.
  { const t = S.put('chess_table', 'lower', -13.35, 0.2, 0, { nudge: 1.0 }); S.on(t, 'stool', 0, 0, 0.64, 0, { minor: false }); S.on(t, 'stool', 0, 0, -0.64, 0, { minor: false }); at(t, 'm_chess_move', 0, 0, 0.63, H); at(t, 'm_chess_think', 0, 0, -0.63, -H); at(t, 'm_chess_watch', -0.85, 0, 0.05, 0.05); at(t, 'm_arms', -0.35, 0, 1.4, 1.3); }
  // (Hammocks are slung at the end of touches.js. These draws are kept so that all that follows stays where it was.)
  for (let x = 8.6; x < 20.2; x += 2.5) for (let z = -3.3; z <= 3.3; z += 0.55) if (!HATCHES.some((h) => h.deck === 'lower' && Math.abs(x - h.x) < h.w / 2 + 0.9 && Math.abs(z) < h.d / 2 + 1.1) && Math.abs(z) >= 0.3) { S.r(); S.r(); S.r(); }
  for (const x of [-15.6, -5.2, 3.5, 9]) S.hang('shirt_line', 'lower', x, x % 2 ? 2.75 : -2.75, jit(0.02), { drop: 0.02, state: 'sun', snap: false });
  S.put('grog_tub', 'lower', -11, 2.6, 0); seated('m_sit_drink', 'lower', -12.15, 2.7, 0);
  // Pumps by the mainmast.
  const mx = MASTS.main.x;
  S.put('scuttlebutt', 'lower', -6.9, -1.7, 0); both((s) => { S.put('pump_case', 'lower', mx + 1.25, s * 1.55); S.put('pump_case', 'lower', mx - 1.3, s * 1.7); S.put('pump_winch', 'lower', mx + 0.35, s * 1.95, H, { nudge: 0.3 }); });
  S.put('pump_dale', 'lower', mx + 1.6, 3.2, 0, { quiet: true });
  S.put('bitts', 'lower', 20.9, 0); S.put('bitts_after', 'lower', 17.36, 0, 0, { nudge: 0 }); S.put('cable_coil', 'lower', 11.5, 4.5, 1, { s: 0.6, nudge: 0.8 }); S.put('hawser_heap', 'lower', 11.5, -4.5, 0, { nudge: 0.8 });
  // The manger, right forward: livestock behind boards.
  S.put('sty', 'lower', 25.0, 0.0, 0, { nudge: 0.8 }); 
  for (const [n, x, z, r] of [['pig', 24.7, 0.3, 0.4], ['piglet', 24.95, -0.5, 0.1], ['piglet', 25.55, 0.1, 3.4], ['piglet', 24.55, -0.2, 0.1]]) S.put(n, 'lower', x, z, r, { state: 'day', s: n === 'piglet' ? 0.76 : 1 });
  S.put('hay_bale', 'lower', 25.0, 2.1, 0.4); S.put('bucket_water', 'lower', 23.7, 0.8);
  man('m_carry_bucket', 'lower', 19.3, 2.4, 0.2);
  // Gunroom.
  { const t = S.put('table_bare', 'lower', -23.9, -1.5, H); at(t, 'm_mid_sit', 0, 0, 0.78, H); at(t, 'm_mid_sit', -0.45, 0, -0.78, -H); for (const [x, z] of [[0, 0.72], [-0.45, -0.72], [0.45, -0.72], [0.5, 0.72]]) S.on(t, 'stool', x, 0, z, 0, { minor: false }); }
  for (const [n, x, z, r] of [['musket_rack', -26.3, 3.6, H], ['cutlass_rack', -26.0, -2.7, 0], ['officer_trunk', -22.95, 3.0, H], ['chest_blue', -22.95, -3.2, H], ['arms_chest', -22.95, 4.9, H], ['pike_rack', -27.0, 1.4, 0]]) S.put(n, 'lower', x, z, r, n === 'pike_rack' ? { s: 0.7 } : n === 'musket_rack' ? { s: 0.9, nudge: 0.1 } : {});
  S.hang('cot', 'lower', -22.95, -4.6, H, { snap: false }); { const on = (n, z, h) => S.fix(n, 'lower', sternX(z, deckY('lower', -28) + h) + STERN + 0.3, z, h, H); on('pistol_board', -1.9, 0.94); } S.side('coat_pegs', 'lower', -25.4, 1, 1.3); S.put('cartridge_box', 'lower', -25.7, -1.3);
  man('m_officer', 'lower', -25, 2.4, 2.2);

  // ================= Middle gun deck =================
  // Galley.
  const stove = S.put('stove', 'middle', 18.505, 0, 0, { nudge: 0.1, s: 0.88 });
  at(stove, 'm_cook', 0.72, 0, 1.5, H, { state: 'all' }); man('m_basket', 'middle', 20.7, 1.7, 2.8, 'day');
  S.put('chopping_block', 'middle', 20.75, 0.6); S.put('galley_table', 'middle', 22.6, 4.3, H, { nudge: 1.2 }); S.put('steep_tub', 'middle', 20.9, -0.7); S.put('coal_heap', 'middle', 20.6, -2.6, 0); S.put('firewood', 'middle', 17.7, -2.5, 0);
  S.hang('hams', 'middle', 24.2, -0.9, H); S.hang('pan_rail', 'middle', 19.8, 1.95, 0, { drop: 0.1 }); S.hang('herbs', 'middle', 24.3, 2.5, 0.4);
  S.put('dresser', 'middle', 15.72, -0.92, H, { nudge: 0.2 }); S.put('store_shelves', 'middle', 15.72, 0.92, H, { nudge: 0.3, s: 0.9 });
  S.put('barrel_open_flour', 'middle', 25, 1.0); S.put('barrel_open_beef', 'middle', 24.9, -0.4); S.put('sacks', 'middle', 25.4, -2.0, 1); S.put('barrel_water', 'middle', 22.2, 3.4); S.put('crate_cabbage', 'middle', 25.0, 3.2, -0.6); S.put('basket_bread', 'middle', 23.4, 2.3);
  S.put('coop', 'middle', 26.4, 1.35, -H); S.put('coop', 'middle', 26.4, -1.35, -H);
  for (const [n, x, z, r] of [['hen', 25.6, 0.5, 2.6], ['hen_white', 25.8, -0.5, 1], ['cat_ginger', 18.75, -1.55, 0]]) S.put(n, 'middle', x, z, r, { state: 'day' });
  man('m_hips', 'middle', 19.6, 3.6, -0.6); man('m_carry_sack', 'middle', 15.4, -2.6, 0.3);
  // Capstans: spare bars and swifters.
  S.put('capstan_bars', 'middle', -12.0, -2.3, 0); S.put('capstan_bars', 'middle', 7.2, -2.4, 0);
  S.put('scuttlebutt', 'middle', -4.6, -1.7, 0); S.put('grog_tub', 'middle', 0.2, 2.4, 0); man('m_marine', 'middle', 0.85, 3.1, -H, 'all'); man('m_talk', 'middle', -0.7, 2.5, 0.1); man('m_stand', 'middle', -1.1, 3.2, 0.5);
  for (const [n, x, z] of [['chest', -10.3, 1.7], ['chest_cards', -10.2, -1.8], ['chest_green', -13.9, 1.9], ['chest', 12.0, -2.2], ['chest_open', 15.6, 1.9], ['hammock_rolls', -6.9, -2.6], ['hammock_rolls', 8.2, 2.2]]) S.put(n, 'middle', x, z);
  { const c = S.put('chest', 'middle', 5.0, -2.7, 0); at(c, 'm_sit_fiddle', 0, 0, 0.12, -H); man('m_dance', 'middle', 7.7, -3.6, H); man('m_arms', 'middle', 9.0, -3.5, 1.9); man('m_sit_deck', 'middle', 6.7, -3.4, 0.7); }
  // Wardroom.
  { const t = S.put('chess_table_fine', 'middle', -26.6, 1.7, 0, { nudge: 1.2 }); S.on(t, 'chair', 0, 0, 0.72, PI, { minor: false }); S.on(t, 'chair', 0, 0, -0.72, 0, { minor: false }); at(t, 'm_officer_chess', 0, 0, 0.66, H); at(t, 'm_officer_chess_think', 0, 0, -0.66, -H); }
  const wt = S.put('table_wardroom', 'middle', -23.6, 0, 0, { nudge: 0.3 });
  for (let i = 0; i < 6; i++) both((s) => { S.on(wt, i % 2 ? 'chair' : 'chair_red', -2.15 + i * 0.86, 0, s * 0.86, s > 0 ? PI : 0, { minor: false }); if ((i * 3 + (s > 0 ? 1 : 0)) % 4 === 0) at(wt, pick(['m_officer_sit', 'm_officer_write']), -2.15 + i * 0.86, 0, s * 0.8, s > 0 ? H : -H); });
  S.put('sideboard', 'middle', -22.6, -2.45, 0, { nudge: 0.3 }); S.put('bookcase', 'middle', -21.8, 2.55, PI, { nudge: 0.3 }); S.put('wine_cooler', 'middle', -20.8, 2.35); S.put('floorcloth', 'middle', -23, 0, 0); S.put('floorcloth', 'middle', -26, 0, 0);
  both((s) => S.put('locker_seat', 'middle', -28.8, s * 1.6, H, { nudge: 0.4 })); // (either side of the rudder's head)
  S.fix('painting_sea', 'middle', -22.45, -2.86, 1.35, 0); S.fix('painting_lady', 'middle', -19.5, -2.86, 1.35, 0); S.fix('barometer', 'middle', -22.6, 2.86, 1.35, PI); S.fix('sword_rack', 'middle', -25.6, 2.86, 1.5, PI);
  man('m_officer', 'middle', -19.9, -1.6, 0.4); S.put('dog', 'middle', -19.3, -2.2, 0.8, { state: 'day' });
  // Officers' cabins: cot, trunk, washstand, desk, coats.
  for (const [x, s] of [[-24.55, 1], [-24.55, -1], [-21.1, -1], [-17.8, -1]]) {
    S.hang('cot', 'middle', x, s * (x < -24 ? 5.8 : 5.0), x > -24 ? H : 0, { minor: false, snap: false, beam: x > -24 }); S.put('officer_trunk', 'middle', x + 0.4, s * 6.1, 0, { nudge: 0.8 }); S.put('washstand', 'middle', x < -24 ? x - 1.1 : x + 0.55, s * (x < -24 ? 3.5 : 6.4), 0, { nudge: x < -24 ? 1.4 : 0.6 }); // (clear of the way in behind the gun)
    S.side('shelf_officer', 'middle', x, s, 1.35, 0.12); S.fix('coat_officer', 'middle', x + (x < -24 ? -0.85 : 0.75), s * 2.98, 1.55, s > 0 ? 0 : PI); if (x < -24) S.put('commode', 'middle', x - 0.9, s * 5.9, H, { nudge: 0.7, quiet: true });
  }
  { const d = S.put('desk', 'middle', -25.5, 4.1, H, { nudge: 0.9 }); at(d, 'm_officer_write', 0, 0, 0.95, H); S.on(d, 'chair', 0, 0, 0.95, PI, { minor: false }); }
  S.put('store_shelves', 'middle', -15.0, 6.0, -H, { nudge: 0.6 }); S.put('crate_bottles', 'middle', -15.1, 4.3, 0, { nudge: 0.6 }); S.put('barrel', 'middle', -17.3, 6.2, 0, { nudge: 0.8 }); S.put('basket_apple', 'middle', -15.2, 3.5); S.put('cheeses', 'middle', -15.1, 5.2, 0, { state: 'day', nudge: 0.6 });

  // ================= Upper gun deck =================
  // The great cabin.
  S.put('carpet', 'upper', -27.7, 0, H);
  { const d = S.put('desk_writing', 'upper', -27.7, 0, H, { nudge: 0.2 }); S.on(d, 'armchair', 0, 0, -0.75, 0, { minor: false }); at(d, 'm_nelson_write', 0, 0, -0.68, -H); }
  S.put('locker_seat', 'upper', -29.45, 2.0, H, { nudge: 0.4 }); S.put('locker_seat', 'upper', -29.45, -2.0, H, { nudge: 0.4 }); S.put('settee', 'upper', -26.35, -5.4, 0, { nudge: 0.6 }); S.put('globe', 'upper', -25.6, 2.2); S.put('bookcase', 'upper', -25.25, -2.6, -H, { nudge: 0.3 });
  { const t = S.put('table_round', 'upper', -26.6, 3.8, 0); for (const a of [0.3, 2.4, 4.5]) S.on(t, 'armchair', Math.cos(a) * 0.95, 0, Math.sin(a) * 0.95, -a - H, { minor: false }); }
  S.put('sideboard', 'upper', -25.35, -4.6, -H, { nudge: 0.5 }); S.put('sextant_table', 'upper', -29.2, 4.4, H); S.put('chronometer', 'upper', -25.35, 5.2, -H, { nudge: 0.4 }); S.put('officer_trunk', 'upper', -29.1, -3.9, H);
  S.fix('painting_lady', 'upper', -25.09, 1.5, 1.35, -H); S.fix('barometer', 'upper', -25.09, -1.3, 1.2, -H); S.fix('painting_sea', 'upper', -25.09, 5.3, 1.35, -H); S.fix('coat_admiral', 'upper', -25.12, 2.5, 1.7, -H);
  man('m_officer', 'upper', -26.2, -1.5, 2.7); S.put('dog_bed', 'upper', -28.5, -1.7);
  // The dining cabin.
  { const t = S.put('table_dining_laid', 'upper', -21.02, 0, H, { nudge: 0.3 });
    for (let i = 0; i < 5; i++) both((s) => { S.on(t, 'chair_red', -1.35 + i * 0.68, 0, s * 0.88, s > 0 ? PI : 0, { minor: false }); if ((i + (s > 0 ? 0 : 1)) % 3 === 0) at(t, pick(['m_officer_sit', 'm_mid_sit']), -1.35 + i * 0.68, 0, s * 0.82, s > 0 ? H : -H); });
    S.put('floorcloth', 'upper', -21.7, 0, 0); }
  S.put('sideboard', 'upper', -24.6, 2.1, H, { nudge: 0.8 }); S.put('wine_cooler', 'upper', -19.3, 2.2); S.fix('painting_sea', 'upper', -18.64, 0.3, 1.35, -H); S.fix('clock_bracket', 'upper', -18.71, 3.1, 1.2, -H); S.put('crate_bottles', 'upper', -19.1, 3.6, 0, { nudge: 0.8 });
  man('m_marine', 'upper', -14.1, -2.4, 0, 'all');
  // Nelson's sleeping cabin.
  S.hang('cot_nelson', 'upper', -16.5, 4.3, H, { minor: false, beam: true }); S.put('washstand', 'upper', -17.8, 2.5, H, { nudge: 0.4 }); S.put('commode', 'upper', -16.1, 6.0, -H, { nudge: 0.5 }); S.put('officer_trunk', 'upper', -16.1, 2.3, H, { nudge: 0.4 }); S.fix('mirror', 'upper', -18.47, 3.3, 1.4, H); S.fix('coat_admiral', 'upper', -15.72, 3.1, 1.65, -H); S.put('chair', 'upper', -17.9, 3.0, 0.6, { nudge: 0.5 });
  // Steerage: clerks at their desks.
  { const d = S.put('desk', 'upper', -16.3, -2.9, PI, { nudge: 0.6 }); at(d, 'm_officer_write', 0, 0, 0.95, H); S.on(d, 'chair', 0, 0, 0.95, PI, { minor: false }); }
  S.put('bookcase', 'upper', -13.25, -4.0, -H, { nudge: 0.5 }); S.put('chest_open', 'upper', -16.4, -0.5, H, { nudge: 0.6 }); S.fix('coat_pegs', 'upper', -13.02, 0.2, 1.65, -H); S.put('musket_rack', 'upper', -17.8, -1.2, H, { nudge: 0.5, s: 0.9 });
  // The waist: open sky, boats overhead, carpenters and sailmaker at work, animals.
  { const b = S.put('sail_bench', 'upper', 7.0, -3.1, 0, { nudge: 0.5 }); at(b, 'm_sit_sew', -0.45, 0, 0, -H); S.put('sail_bundle', 'upper', 4.9, -2.7, 0, { nudge: 0.8, s: 0.8 }); }
  at(S.put('sawhorses', 'upper', 2.3, -3.6, 0, { nudge: 0.9 }), 'm_saw', 0.76, 0, 0.66, H); at(S.put('cooper', 'upper', 7.95, 3.2, 0.4, { nudge: 0.6 }), 'm_hammer', 0, 0, -0.68, -H); S.put('grindstone', 'upper', 9.8, -3.0, 0.3);
  for (const s of [1, -1]) S.push('spare_spars', 'qd', S.matrix(6.7, deckY('qd', 6.7) + 0.36, s * 4.31, 0, 0.8), 'all'); S.put('goat', 'upper', 14.6, 2.0, 2.6, { state: 'day' }); S.put('sheep', 'upper', 14.6, -2.0, 0.6, { state: 'day' }); S.put('sheep', 'upper', 15.2, -2.7, 2.2, { state: 'day' }); S.put('hay_bale', 'upper', 16.4, 2.1, 0.3, { nudge: 0.9 }); S.put('wash_tub', 'upper', 4.4, 3.2); man('m_scrub', 'upper', -0.6, -2.6, 0.2); man('m_scrub', 'upper', -1.0, -3.4, 0.1); S.put('holystones', 'upper', -1.8, -2.2); man('m_swab', 'upper', 0.4, -3.6, 0.6);
  for (const [x, z] of [[5.95, 5.4], [5.95, -5.2]]) S.hang('shirt_line', 'upper', x, z, 0, { drop: 0.05, snap: false }); // fore and aft here, from beam to beam under the gangways
  for (const [n, x, z] of [['coop', 16.8, -3.1], ['barrel_stack', 17.0, 4.8], ['crates', 20.3, -2.2], ['rope_coil', 18.4, 1.8], ['rope_coil_tar', 18.3, 3.2], ['chest_cards', -10.2, 1.8], ['chest_blue', -10.4, -1.7], ['fire_bucket', -3.9, 1.7], ['mop_bucket', -3.5, -2.0], ['hammock_rolls', -6.4, 1.9], ['scuttlebutt', -7.0, -1.3], ['shot_pile', -7.0, 1.4]]) S.put(n, 'upper', x, z, 0);
  man('m_stand', 'upper', -9.5, 2.5, -2); man('m_talk', 'upper', -10.3, 2.6, 0.2); man('m_basket', 'upper', 17.6, 2.3, 2.9);
  // Sick berth.
  for (const [x, z, full] of [[24.9, 2.2, 1], [24.9, 3.0, 1], [24.9, 3.8, 1]]) { S.hang('cot', 'upper', x, z, PI, { minor: false }); if (full) S.hang('m_patient', 'upper', x, z, PI, { state: 'day' }); }
  S.put('medicine_chest', 'upper', 21.75, 4.4, H, { nudge: 0.5 }); S.put('table_small', 'upper', 25.0, 4.85, 0, { nudge: 0.6 }); S.put('bandages', 'upper', 25.6, 3.4); S.put('bucket_water', 'upper', 25.2, 0.95); man('m_surgeon', 'upper', 24.5, 3.62, H, 'day', { nudge: 0.4 });
  S.put('stool', 'upper', 25.4, 4.0); S.put('hawser_heap', 'upper', 25.4, -3.6, 0.5, { nudge: 0.7, s: 0.8 }); S.put('sail_bundle', 'upper', 25.2, -2.2, 0.3, { nudge: 0.6 }); S.put('blocks', 'upper', 24.6, -1.1);

  // ================= Quarterdeck, under the poop =================
  { const t = S.put('table_chart', 'qd', -27.8, 0, H, { nudge: 0.3 }); S.on(t, 'armchair', 0, 0, -0.95, 0, { minor: false }); S.on(t, 'chair', 0.5, 0, 0.9, PI, { minor: false }); at(t, 'm_officer_write', 0, 0, -0.92, -H); }
  S.put('carpet', 'qd', -27.7, 0, H, { s: 0.68 }); S.put('locker_seat', 'qd', -29.85, 0, H, { nudge: 0.6 }); S.put('settee', 'qd', -28.2, 4.8, PI, { nudge: 0.8 }); S.put('bookcase', 'qd', -25.5, 2.4, -H, { nudge: 0.3 }); S.put('desk', 'qd', -28.2, -4.5, 0, { nudge: 0.8 }); S.put('globe', 'qd', -25.7, -2.0);
  S.fix('painting_sea', 'qd', -25.29, -2.0, 1.2, -H); S.fix('sword_rack', 'qd', -25.29, 3.7, 1.4, -H); S.fix('barometer', 'qd', -25.29, 0.85, 1.05, -H);
  { const t = S.put('table_round', 'qd', -24.15, -2.6, 0, { nudge: 0.5 }); for (const a of [0.8, 2.4, 3.9, 5.5]) S.on(t, 'chair', Math.cos(a) * 0.88, 0, Math.sin(a) * 0.88, -a - H, { minor: false }); at(t, 'm_officer_sit', Math.cos(2.4) * 0.82, 0, Math.sin(2.4) * 0.82, -2.4 + PI); }
  S.put('sideboard', 'qd', -24.85, -5.2, H, { nudge: 0.6 }); S.put('wine_cooler', 'qd', -21.7, -3.4, 0, { nudge: 0.5 });
  S.hang('cot', 'qd', -24.4, 4.6, H, { minor: false, snap: false }); S.put('washstand', 'qd', -22.3, 2.4, H, { nudge: 0.4 }); S.put('officer_trunk', 'qd', -24.5, 3.0, 0, { nudge: 0.6 }); S.fix('coat_officer', 'qd', -25.12, 2.2, 1.55, H);
  both((s) => { const d = S.put('desk', 'qd', -17.6, s * 3.4, -H, { nudge: 0.4 }); if (d) { S.on(d, 'windsor', 0, 0, 0.9, PI, { minor: false }); if (s > 0) at(d, 'm_officer_write', 0, 0, 0.92, H); } S.hang('cot', 'qd', -19.9, s * 5.0, H, { minor: false, snap: false, beam: true }); S.put('chest_green', 'qd', -20.7, s * 4.4, 0, { nudge: 0.9, quiet: true }); S.side('shelf_officer', 'qd', -18.9, s, 1.3, 0.12); });
  // ================= Quarterdeck, gangways and forecastle in the open =================
  both((s) => { const x = POOP_FWD - 1.83, z = s * 0.5; S.push('m_helm', 'qd', S.matrix(x, floor('qd', x, z), z, 0), 'all', { minor: true, ...dress('m_helm') }); }); // close up to the after wheel, a spoke in each hand
  man('m_nelson', 'qd', -7.9, 2.1, 0.5, 'battle'); man('m_captain', 'qd', -7.0, 2.9, 2.6, 'all', { nudge: 0.4 }); man('m_officer_glass', 'qd', -5.2, -2.6, -1.0, 'all'); man('m_mid', 'qd', -10.4, -2.3, 0.4, 'all'); man('m_marine', 'qd', POOP_FWD + 0.8, 2.3, 0, 'all'); man('m_marine', 'qd', POOP_FWD + 0.8, -2.0, 0, 'all');
  S.put('log_reel', 'qd', -10.7, 1.5); S.put('flag_locker', 'poop', -29.0, 0, H, { nudge: 0.8 });
  for (const [n, x, z] of [['shot_garland_12', -9.9, 2.8], ['shot_garland_12', -9.9, -2.8], ['fire_bucket', -4.0, 1.7], ['fire_bucket', -4.0, -1.7], ['flemish_coil', -1.0, 2.0], ['flemish_coil', -1.0, -2.0], ['bucket_sand', -6.3, 1.9]]) S.put(n, 'qd', x, z, 0);
  man('m_coil', 'qd', -3.0, -2.9, 1.2); man('m_swab', 'qd', -6.8, -3.2, 2.0);
  for (const [n, x, s, r] of [['m_rail', 4.5, 1, -H], ['m_pipe', 5.4, 1, 0.6], ['m_marine', 2.2, 1, -H], ['m_carry_cask', 9, 1, 0], ['m_stand', 12.4, 1, 2.4], ['m_carry_sack', 6.0, -1, 0], ['m_rail', 10.2, -1, H], ['m_point', 11.0, -1, 0.9], ['m_sit_deck', 12.0, -1, 1.4], ['m_marine', 2.2, -1, H]]) man(n, 'qd', x, s * (inside(x, deckY('qd', x) + 1) - (n === 'm_rail' ? 0.75 : 1.1)), r, n.includes('marine') ? 'all' : 'day', { nudge: n === 'm_rail' ? 0.2 : 0.6 });
  // Forecastle.
  for (const [n, x, z] of [['rope_coil', 18.2, 2.2], ['rope_coil_tar', 15.4, -4.2], ['shot_garland_12', 18.7, 3.8], ['flemish_coil', 24.6, 1.6], ['flemish_coil', 24.6, -1.6], ['hawser_heap', 15.4, -2.4], ['bucket_water', 19.6, -2.0], ['tar_barrel', 16.4, -4.3], ['paint_pots', 17.2, 2.9], ['blocks', 26.2, -1.3]]) S.put(n, 'qd', x, z, S.r() * 3);
  man('m_lookout', 'qd', 26.2, 1.5, 0.15, 'all'); man('m_coil', 'qd', 16.9, -2.0, 0.6); seated('m_sit_sew', 'qd', 18.1, -1.2, 2.2); { const st = S.put('stool', 'qd', 24.7, 2.3, 0.4, { nudge: 0.8 }); at(st, 'm_shave', 0, 0, 0, 0, { state: 'day' }); at(st, 'm_barber', -0.17, 0, 0.66, H, { state: 'day' }); } man('m_talk', 'qd', 20.0, -2.6, -2); man('m_arms', 'qd', 19.1, -2.8, 0.2);
  // ================= Poop =================
  for (const [n, x, z, r] of [['arms_chest', -21.5, 1.2, 0], ['arms_chest', -21.42, -1.2, 0], ['flemish_coil', -25.2, 2.4, 0], ['flemish_coil', -25.2, -2.4, 0], ['coop', -25.6, 0, 0], ['signal_bundle', -26.4, 1.5, 0.4], ['rope_coil', -18.3, 1.9, 0], ['rope_coil', -18.3, -1.9, 0], ['telescope', -21.4, 1.2, 0.3]]) S.put(n, 'poop', x, z, r, n === 'telescope' ? { lift: 0.63 } : {});
  man('m_mid', 'poop', -26.2, -1.4, 2.8, 'all'); man('m_officer_glass', 'poop', -24.5, 3.4, 2.4, 'all'); man('m_marine', 'poop', -29.3, 1.8, PI, 'all'); man('m_marine_rest', 'poop', -19.3, 3.2, -0.7); man('m_marine_rest', 'poop', -18.5, 3.9, 2.2); man('m_rail', 'poop', -22.5, -inside(-22.5, deckY('poop', -22.5) + 1) + 0.72, H, 'day', { nudge: 0.15 });
  for (const [n, x, z] of [['hen', -26.5, 0.5], ['hen_white', -25.4, -1.0]]) S.put(n, 'poop', x, z, S.r() * 6, { state: 'day' });

  // ================= Orlop =================
  // Cockpit: in action the surgeon's table is set up and it fills with wounded; at other times the
  // surgeon's mates and midshipmen live and mess here.
  S.put('surgeon_table', 'orlop', -13.5, 0, 0, { nudge: 0.3, state: 'battle' }); S.put('surgeon_tools', 'orlop', -14.6, 0.95, 0, { nudge: 0.4, state: 'battle' }); S.put('operating_tub', 'orlop', -12.1, 0.95, 0, { state: 'battle' }); S.put('bandages', 'orlop', -11.8, -0.95); S.put('bucket_water', 'orlop', -16.6, -0.95); S.put('lantern_deck', 'orlop', -17.6, -0.9);
  S.put('m_operated', 'orlop', -13.5, 0, 0, { state: 'battle', lift: 0.02 }); man('m_surgeon', 'orlop', -13.5, 0.85, H, 'battle', { nudge: 0.3 }); man('m_surgeon', 'orlop', -13.0, -0.85, -H, 'battle', { nudge: 0.3 }); { const t = S.put('table_small', 'orlop', -13.5, 0, H, { nudge: 0.3, state: 'day' }); S.on(t, 'bandages', 0, 0.75, 0, 0.4, { state: 'day', s: 0.7 }); } man('m_mid', 'orlop', -17.3, 0.2, 0, 'day', { nudge: 0.5 });
  for (const [x, z, r] of [[-6.0, 2.4, 0], [-6.0, 3.3, 0.1], [-6.0, 4.2, 0.05], [-3.9, 2.9, 0], [-3.9, 3.8, 0], [-3.6, -2.4, 0.2], [-13.6, 2.2, 0], [-13.6, -2.2, 0]]) { const p = S.put('pallet', 'orlop', x, z, r, { state: 'battle', nudge: 0.5 }); if (p) S.on(p, 'm_wounded', 0, 0.056, 0, 0, { state: 'battle', minor: false }); }
  man('m_carry_bucket', 'orlop', -9.0, 2.5, 2.6, 'battle'); man('m_talk', 'orlop', -8.1, 3.1, 0.4, 'battle');
  // The midshipmen's berth, forward of the cabins to larboard.
  { const t = S.put('table_bare', 'orlop', -7.3, -4.1, 0, { nudge: 0.4, state: 'day' }); for (const [x, z] of [[-0.45, 0.8], [0.45, 0.8], [0, -0.8]]) S.on(t, 'stool', x, 0, z, 0, { minor: false }); at(t, 'm_mid_sit', -0.45, 0, 0.84, H, { state: 'day' }); at(t, 'm_mid_sit', 0, 0, -0.84, -H, { state: 'day' }); }
  for (const [n, x, z] of [['chest_blue', -9.05, -4.4], ['chest', -5.95, -5.3], ['officer_trunk', -5.95, -2.9]]) S.put(n, 'orlop', x, z, H, { nudge: 0.6, ...(n === 'chest_blue' ? { state: 'day' } : {}) });
  { const b = S.put('pallet', 'orlop', -7.2, -5.45, 0, { state: 'dying', nudge: 0.3 }); if (b) for (const n of ['m_below_nelson', 'm_below_friends']) S.on(b, n, 0, 0, 0, 0, { minor: false }); } // Nelson, once he is carried below
  S.hang('lantern_brass', 'orlop', -8.5, -3.6); S.fix('coat_pegs', 'orlop', -9.27, -3.85, 1.45, H); S.fix('cutlass_rack', 'orlop', -5.68, -4.2, 0.1, -H, { s: 0.8 });
  // Stores aft: bread, flour, the steward's room and the dispensary.
  for (const [x, z] of [[-24.05, -0.3], [-24.9, -0.3], [-25.72, -0.3]]) S.put('bread_bin', 'orlop', x, z, H, { nudge: 0.3, s: 0.9 }); S.put('barrel_open_biscuit', 'orlop', -24.1, 0.9, 0, { nudge: 0.3 });
  S.put('sacks_flat', 'orlop', -24.3, -2.1, 0, { nudge: 0.6, s: 0.7 }); S.put('rat', 'orlop', -23.0, 0.9, 2, { state: 'all' });
  S.put('barrel_open_flour', 'orlop', -22.7, -1.4, 0, { nudge: 0.4 }); for (const [x, z] of [[-22.0, -1.6], [-22.7, -2.2], [-22.0, 2.6]]) S.put('barrel', 'orlop', x, z, 0, { nudge: 0.4 }); for (const z of [-3.2, 3.6]) S.put('sacks_flat', 'orlop', -22.3, z, 0, { nudge: 0.6, s: 0.7 });
  S.put('store_shelves', 'orlop', -20.9, -3.3, H, { nudge: 0.5, s: 0.75 }); S.put('cheeses', 'orlop', -20.4, -2.1, 0, { nudge: 0.4 }); S.put('crate_bottles', 'orlop', -19.4, -4.6, 0, { nudge: 0.6 }); S.put('barrel_open_apples', 'orlop', -18.7, -4.6, 0, { nudge: 0.5 });
  S.put('bookcase', 'orlop', -20.9, 3.2, H, { nudge: 0.5, s: 0.95 }); S.put('table_small', 'orlop', -19.6, 3.9, 0, { nudge: 0.6 }); S.put('candle_box', 'orlop', -20.4, 2.1, 0, { nudge: 0.4 });
  // The row to larboard: purser's cabin, his store, the marines' clothes, the steward's cabin.
  S.put('purser_desk', 'orlop', -15.8, -5.4, 0, { nudge: 0.6 }); man('m_purser', 'orlop', -15.8, -4.4, H, 'day', { nudge: 0.5 }); S.put('chest', 'orlop', -14.65, -5.0, H, { nudge: 0.5 }); S.put('scales', 'orlop', -16.7, -5.4, H, { nudge: 0.5 });
  S.put('slop_shelves', 'orlop', -13.35, -5.9, 0, { nudge: 0.4, s: 0.8 }); S.put('crate', 'orlop', -14.0, -4.9, 0, { nudge: 0.4 });
  S.put('marine_shelves', 'orlop', -11.65, -5.9, 0, { nudge: 0.4, s: 0.75 }); S.put('chest_green', 'orlop', -12.05, -4.9, H, { nudge: 0.4 });
  S.put('stool', 'orlop', -10.4, -5.0, 0, { nudge: 0.4 }); S.put('officer_trunk', 'orlop', -10.1, -5.8, 0, { nudge: 0.4 });
  // To starboard: the surgeon's cabin, the captain's store, the lieutenants' store.
  S.hang('cot', 'orlop', -15.5, 5.0, H, { minor: false }); S.put('medicine_chest', 'orlop', -16.55, 5.7, PI, { nudge: 0.3, s: 0.68 }); S.put('stool', 'orlop', -16.6, 4.3, 0, { nudge: 0.3 });
  S.put('store_shelves', 'orlop', -13.35, 5.9, PI, { nudge: 0.4, s: 0.75 }); S.put('crate_bottles', 'orlop', -14.0, 5.0, H, { nudge: 0.4 });
  S.put('crates', 'orlop', -10.3, 5.5, 0, { nudge: 0.6 }); S.put('barrel', 'orlop', -11.9, 5.6, 0, { nudge: 0.4 }); S.put('crate_bottles', 'orlop', -11.2, 5.7, 0, { nudge: 0.5 });
  // The hanging magazines, abaft the mainmast and before it: filled cartridges.
  for (const [x, s1] of [[-9.95, 1], [9.32, 0.9]]) both((s) => S.put('cartridge_rack', 'orlop', x, s * 1.31, s * H, { nudge: 0.1, s: s1 })); for (const [x, z] of [[-8.5, -1.2], [-10.7, 0.75], [10.95, -1.2], [8.7, 0.75]]) S.put('cartridge_box', 'orlop', x, z, 0, { nudge: 0.2 });
  // The sail room between the cable tiers.
  S.put('sail_stack', 'orlop', 6.95, -0.72, 0, { nudge: 0.2, s: 0.72 }); S.put('canvas_bolts', 'orlop', 7.5, 0.95, 0, { nudge: 0.3 });
  // Amidships: cables, casks, spare gear, inboard of the carpenter's walk.
  for (const x of [2.7, 11.4]) both((s) => S.put('cable_coil', 'orlop', x, s * 4.4, x * s, { nudge: 0.5 }));
  for (const [n, x, z, r] of [['rope_reel', 8.1, -2.6, 0], ['rope_coil_tar', 4.2, -2.6, 0], ['spare_spars', -5.4, 5.0, 0.05], ['barrel_stack', -4.0, -5.0, 0.1], ['crate_lemons', -2.6, 2.6, 0.1], ['crate_oranges', -1.9, 3.6, 0.2], ['sack_potato', -3.2, -4.8, 0], ['sack_onion', -2.4, -4.9, 0], ['canvas_bolts', -0.8, 4.8, 0], ['pump_case', -3.3, 1.1, 0], ['pump_case', -1.5, -1.1, 0], ['fire_bucket', -4.6, 1.4, 0], ['firewood', 12.4, 2.7, H], ['cat', 0.0, 2.2, 1]]) S.put(n, 'orlop', x, z, r, { nudge: 0.6, ...(n === 'cat' ? { state: 'all' } : {}) });
  man('m_carry_cask', 'orlop', -3.0, 3.0, PI); man('m_carry_sack', 'orlop', 10.3, 2.9, H); man('m_sit_deck', 'orlop', 0.2, -3.0, 1);
  // Boatswain, carpenter, sail and rope rooms, fore magazine.
  S.put('blocks_rack', 'orlop', 15.9, -5.0, 0, { nudge: 0.8, s: 0.9 }); S.fix('rope_wall', 'orlop', 14.08, -3.6, -0.02, H, { s: 0.92 }); S.put('rope_coil', 'orlop', 16.6, -2.4); S.put('rope_coil_tar', 'orlop', 16.7, -3.4); S.put('tar_barrel', 'orlop', 14.6, -4.4, 0, { nudge: 0.6 }); S.put('blocks', 'orlop', 15.4, -3.6); S.put('paint_pots', 'orlop', 14.8, -2.4); man('m_coil', 'orlop', 15.8, -2.4, 0.4);
  { at(S.put('workbench', 'orlop', 15.8, 4.3, 0, { nudge: 0.6 }), 'm_plane', 0.15, 0, -0.58, -H, { state: 'day' }); S.fix('tool_wall', 'orlop', 16.97, 3.6, 1.05, -H, { s: 0.85 }); S.put('timber', 'orlop', 15.8, 5.3, 0, { nudge: 0.6, s: 0.8 }); S.put('shot_plugs', 'orlop', 14.6, 2.4, H, { nudge: 0.5 }); }
  S.put('sail_stack', 'orlop', 17.85, -4.15, H, { nudge: 0.4, s: 0.65 }); S.put('sail_bundle', 'orlop', 18.35, -2.45, H, { nudge: 0.3, s: 0.45 });
  S.put('gun_spares', 'orlop', 17.9, 4.4, 0, { nudge: 0.6, s: 0.9 }); S.put('iron_stores', 'orlop', 17.9, 3.3, 0, { nudge: 0.6, s: 0.8 }); S.put('arms_chest', 'orlop', 18.2, 2.3, H, { nudge: 0.4, s: 0.8 });
  for (const z of [-1.0, 1.0]) S.put('cartridge_box', 'orlop', 23.2, z, 0, { nudge: 0.4 }); S.put('felt_slippers', 'orlop', 19.5, -1.6, 0.4); S.put('fire_bucket', 'orlop', 23.0, -1.6, 0, { nudge: 0.4 });

  // ================= Hold =================
  const free = (x, z, R) => Math.abs(z) > 1.0 + R && !(Math.abs(x - mx) < 3.1 && Math.abs(z) < 2.7 + R) && !(x > -0.4 && x < 4.0 && z < 0.4 && z > -5.6) && !(Math.abs(x + 18.85) < 1.65 && Math.abs(z) < 0.7 + R);
  const casks = (x0, x1, n, L, R) => {
    for (let x = x0; x <= x1; x += L + 0.06) for (let l = 0; l < 3; l++) {
      const y = HOLD_FLOOR + R + l * R * 1.75, w = inside(x + L / 2, y) - 0.34, w2 = inside(x - L / 2, y) - 0.34, W = Math.min(w, w2) - R;
      for (let z = 1.1 + R + (l % 2) * R; z <= W - (l === 2 ? 0.8 : 0); z += 2 * R + 0.02) both((s) => {
        if (!free(x, s * z, R) || S.r() < 0.02 * l) return;
        const m = S.matrix(x + jit(0.03), HOLD_FLOOR + l * R * 1.75, s * z, S.r() < 0.5 ? 0 : PI);
        S.push(n, 'hold', m, 'all'); if (l === 0) S.solids.push({ ...S.footprint(n, m, 1), level: 'hold', state: 'all', name: n });
      });
    }
  };
  // Coal for the galley, in its hole abaft the magazine.
  for (const [x, z] of [[15.6, -2.0], [15.7, -0.9], [15.6, 2.0], [15.7, 0.9]]) S.put('coal_heap', 'hold', x, z, z, { nudge: 0.5 }); S.put('bucket', 'hold', 14.9, -0.6, 0, { nudge: 0.4 });
  casks(5.1, 13.2, 'leaguer', 1.6, 0.52); casks(-16.1, -15.0, 'hogshead', 1.0, 0.36); casks(-13.1, -12.3, 'hogshead', 1.0, 0.36); casks(-10.9, -10.2, 'butt', 1.3, 0.42); S.put('barrel_open_biscuit', 'hold', -19.8, -1.0, 0, { nudge: 0.8, s: 0.8 }); S.put('sacks_flat', 'hold', -18.5, 1.2, 0, { nudge: 0.5, s: 0.6 }); casks(-9.0, -6.2, 'hogshead', 1.0, 0.36);
  for (const [n, x, z, r] of [['shot_locker', -5.3, 1.2, H], ['shot_locker', 0.35, 1.5, H], ['ballast_pigs', -5.7, 2.6, 0], ['sacks_flat', 1.6, 2.4, 0], ['sacks_flat', 2.8, 2.5, 0.1], ['sacks', 1.4, 3.6, 0], ['barrel_open_beef', 2.6, 3.7, 0], ['crates', 3.2, 4.15, 0], ['crate', 0.8, 4.15, 0], ['barrel', 4.0, 1.7, 0], ['barrel', 4.4, 2.4, 0], ['lantern_deck', 4.3, 1.1, 0], ['rat', 5.0, 0.7, 1], ['rat', -8, -0.6, 3], ['barrel_water', 4.4, -1.5, 0], ['bucket', 4.2, -0.8, 0]]) S.put(n, 'hold', x, z, r, { nudge: 0.8 });
  man('m_carry_cask', 'hold', 3.4, 0.7, PI, 'all'); man('m_hips', 'hold', 6.2, -0.4, 2.6, 'all'); man('m_carry_bucket', 'hold', -9.2, 0.3, 0.1, 'all');
  // The grand magazine: nothing of iron. The barrels stand in the pallating flat, three high, with a gangway between and another before the door; cartridges are filled about the foot of the foremast.
  const M = MAGAZINE.floor, side = (x) => lerp(3.8, 2.95, (x - 16.36) / 3.24) - 0.1;
  for (let x = 16.7; x < 18.6; x += 0.44) for (let l = 0; l < 3; l++) for (let z = 0.7; z < 4; z += 0.43) both((s) => {
    if (z + 0.2 > Math.min(side(x + 0.2), inside(x + 0.2, M + 0.03) - 0.06, inside(x + 0.2, M + l * 0.57 + 0.03) - 0.06)) return;
    const m = S.matrix(x, M + l * 0.57, s * z); S.push('powder', 'hold', m, 'all'); if (!l) S.solids.push({ ...S.footprint('powder', m, 1), y1: M + 1.7, level: 'hold', state: 'all', name: 'powder' });
  });
  for (const s of [1, -1]) { S.put('light_room', 'hold', 23.2, s * 1.15, -H, { nudge: 0.3, s: 0.9 }); S.put('cartridge_rack', 'hold', 22.2, s * 1.8, s > 0 ? H + 0.31 : -H - 0.31, { nudge: 0.4, s: 0.75 }); }
  S.put('filling_table', 'hold', 20.55, 2.2, 0.31, { nudge: 0.6 }); S.put('powder_open', 'hold', 21.3, 1.35, 0, { nudge: 0.4 }); S.put('felt_slippers', 'hold', 20.2, -2.2, 0.4, { nudge: 0.5 }); S.put('cartridge_box', 'hold', 20.1, 1.3, 0, { nudge: 0.3 });
  man('m_boy', 'hold', 21.75, -1.1, PI, 'all'); S.put('lantern_deck', 'hold', 23.95, 0.6, 0, { nudge: 0.3 }); S.put('lantern_deck', 'hold', 23.95, -0.6, 0, { nudge: 0.3 });

  // ================= Lanterns =================
  for (const [level, x0, x1, n] of [['lower', -17.7, 22, 'lantern'], ['middle', -14, 24, 'lantern'], ['upper', -12.5, 1, 'lantern'], ['upper', 17, 26, 'lantern'], ['orlop', -10, 13, 'lantern'], ['hold', -13.6, 14, 'lantern']]) {
    for (let x = x0, k = 0; x <= x1; x += level === 'hold' ? 6.8 : 3.4, k++) S.hang(n, level, x, (k % 2 ? 1 : -1) * (level === 'hold' ? 1.05 : level === 'middle' && x > 15.5 && x < 19 ? 1.3 : 1.75), 0, { minor: false }); // (clear of the hatchways overhead)
  }
  for (const [l, x, z] of [['middle', -23, 0], ['middle', -26.5, 0], ['middle', -24.6, 4.6], ['middle', -18, 4.6], ['middle', -24, -4.6], ['middle', -18.4, -4.6], ['upper', -26, 1.6], ['upper', -26.4, -3], ['upper', -20.9, 0], ['upper', -17.2, 3.4], ['upper', -16.2, -3], ['qd', -26.9, 1.6], ['qd', -23.6, -3.6], ['qd', -22.1, 3.8], ['qd', -20.35, 2.7], ['qd', -20.35, -2.7], ['orlop', -13.5, 0], ['orlop', -21, -3.8], ['orlop', -22, 4.4], ['orlop', -19.6, 3.8], ['orlop', 15.8, 3], ['orlop', 15.8, -3], ['orlop', 19, 2], ['orlop', 19.2, -1.0], ['lower', -26, 1.2]]) S.hang('lantern_brass', l, x, z, 0, { minor: false });

  // In action more are hung between the guns (Falconer's 'fanaux de combat').
  for (const t of ['lower', 'middle', 'upper']) { const xs = portsOf(t); for (let i = 1; i < xs.length - 1; i += 2) both((s) => { const x = (xs[i] + xs[i + 1]) / 2; S.hang('lantern', t, x, s * (inside(x, deckY(t, x) + 1.5) - (t === 'upper' ? 2.2 : 2.7)), 0, { state: 'battle' }); }); }

  // ================= Clearing for action: gun crews at every other gun, marines at the rails =================
  for (const p of portList()) both((s) => {
    const t = p.tier, level = t.deck, short = t.reach - reachOf(p) /* they stand by the carriage, wherever it stops */, o = new THREE.Vector3(...((d) => [-d, 0, s])((halfBreadth(p.x + 0.05, p.y) - halfBreadth(p.x - 0.05, p.y)) / 0.1)).normalize();
    const ry = Math.atan2(-o.z, o.x), base = halfBreadth(p.x, p.y), a = new THREE.Vector3(-o.z, 0, o.x);
    const spot = (n, back, off, turn = 0, k = {}) => { const x = p.x + o.x * -back + a.x * off, z = s * base + o.z * -back + a.z * off; return man(n, level, x, z, ry + turn, 'battle', { nudge: 0.35, ...k }); };
    const idx = p.i;
    if ((idx + (s > 0 ? 0 : 1)) % 2) { spot('m_spike', t.len * 0.8 + short, -Math.max(1.05, t.bore * 2.62 + 0.69) /* so that his lever bears on the cheek of the carriage, not through it */, t.bore > 0.14 ? -0.44 : -0.5); return; }
    const gun = (on) => ({ port: p, side: s, on });
    holds(level === 'lower' && p.x > 22 ? spot('m_lanyard', t.len + 1.4, s * 1.0) /* (clear of the cables) */ : spot('m_lanyard', t.len + 1.8, 0.1), gun('lock')); /* clear of the recoil */ if (level !== 'qd' || p.x < 19) holds(spot('m_tackle', t.len * 0.7 + short, 1.15), gun('tackle')); if (!t.carronade || s < 0) /* (forward the side is in the way: one hand less) */ holds(spot('m_tackle', t.len * 0.7 + short, -1.15), gun('tackle')); spot('m_shot', 1.45, 1.6, -0.6); if (level !== 'middle' ? level !== 'lower' || p.x > -24 : p.x < 24) spot('m_ram', t.name === 'fc' ? 2.6 : 2.3 /* (room for the carronade's crew beside him) */, -1.95, 0.0);
    if (idx % 4 === 0) spot('m_boy', t.len + 1.8, 1.0, 0.4);
  });
  both((s) => { for (let x = -24.9; x < -17.6; x += 1.5) man('m_marine_fire', 'poop', x, s * (inside(x, deckY('poop', x) + 1) - 0.78), s > 0 ? -H : H, 'battle', { nudge: 0.2 }); for (let x = 2.4; x < 15; x += 1.7) man('m_marine_fire', 'qd', x, s * (inside(x, deckY('qd', x) + 1) - 0.78), s > 0 ? -H : H, 'battle', { nudge: 0.2 }); });
  for (const [l, x, z, r] of [['lower', -1, 3.2, 0.5], ['lower', 9, -2.6, 2], ['middle', -9, 2.6, 1], ['middle', 12, 2.5, 3], ['upper', -6, 2.6, 0.4], ['upper', 6, -3, 2.6]]) man('m_boy', l, x, z, r, 'battle');

  // ================= Weather-deck gear: pin rails, hanging falls, coils, ring bolts =================
  const weather = (x) => (x < POOP_FWD ? 'poop' : 'qd');
  const pinRail = (x0, x1, s) => {
    const n = Math.max(2, Math.round((x1 - x0) / 0.3)), pts = [];
    for (let k = 0; k <= n; k++) { const x = x0 + (x1 - x0) * k / n, y = deckY(weather(x), x) + 0.95; pts.push(new THREE.Vector3(x, y, s * (inside(x, y) - 0.15))); }
    for (let k = 0; k < n; k++) {
      const p = pts[k], q = pts[k + 1], m = S.matrix((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2, Math.atan2(-(q.z - p.z), q.x - p.x));
      S.push('pin_rail', weather(p.x), m.scale(new THREE.Vector3(p.distanceTo(q), 1, 1)), 'all');
    }
    pts.forEach((p, k) => {
      if (!k || k === n) return;
      S.push('pin', weather(p.x), S.matrix(p.x, p.y, p.z), 'all', { minor: true });
      if (k % 2) S.push(k % 5 ? 'hang_coil' : 'hang_coil_tar', weather(p.x), S.matrix(p.x, p.y + 0.02, p.z - s * 0.07, H + jit(0.15)), 'all', { minor: k % 4 === 1 });
    });
    for (let x = x0 + 0.7; x < Math.min(20, x1 - 0.4); x += 2.9) S.fix('rope_coil_s', weather(x), x, s * (inside(x, deckY(weather(x), x) + 0.3) - 0.5), 0.01, x);
  };
  const qp = portList().filter((p) => p.tier.deck === 'qd').map((p) => p.x).sort((a, b) => a - b);
  both((s) => {
    for (let i = 0; i < qp.length - 1; i++) { const a = qp[i] + 0.65, b = qp[i + 1] - 0.65; if (b - a > 0.8 && a > POOP_FWD + 0.3 && b - a < 4) pinRail(a, b, s); }
    pinRail(-8.3, RAILS.hance[0] - 0.5, s); pinRail(FC_AFT + 0.9, qp[qp.length - 2] - 0.9, s); // (none in the waist nor on the poop: the side is too low there)
  });
  // Hands on the braces and halyards: hauling on a rope that is led to the pin rail, one behind the other.
  const hauling = (level, x, s, names) => {
    const y = deckY(level, x) + 0.97, to = new THREE.Vector3(x, y, s * (inside(x, y) - 0.15)); let ahead = null;
    names.forEach((n, i) => { const p = holds(man(n, level, x, s * (Math.abs(to.z) - 1.75 - i * 1.15), s > 0 ? -H : H, 'day', { nudge: 0.3 }), { to, after: ahead }); if (p) { face(p, to.x, to.z); ahead = p; } });
  };
  hauling('qd', -6.9, 1, ['m_haul1', 'm_haul2']); hauling('qd', -9.9, -1, ['m_haul3']); hauling('qd', 20.0, 1, ['m_haul2']); hauling('poop', -20.6, -1, ['m_haul1']);
  for (const x of [MASTS.main.x, MASTS.fore.x]) { S.push('fife_rail', 'qd', onDeck('qd', x, 0), 'all'); for (const [dx, dz] of [[-1.7, 1.5], [1.3, -1.6], [-1.6, -1.6]]) S.fix('rope_coil', 'qd', x + dx, dz, 0); }
  for (const p of portList()) both((s) => { for (const [dx, back] of [[-0.62, 0.55], [0.62, 0.55], [0, p.tier.len + 1.35]]) { const z = s * Math.min(halfBreadth(p.x, p.y) - back - (back > 1 ? 0 : 0.2), inside(p.x + dx, deckY(p.tier.deck, p.x) + 0.05) - 0.12); S.fix('ring_bolt', p.tier.deck, p.x + dx, z, 0.005, H * s); } });
  // Gratings over every hatchway that has no ladder. The cables go down the fore hatch of the lower deck. The main hatch stands open below, and on the upper deck but for the state in which it is shut.
  for (const h of HATCHES) if (!h.ladder && h.name !== 'magazine hatch' && !(h.deck === 'lower' && h.name === 'fore hatch') && (h.name !== 'main hatch' || h.deck === 'upper')) S.push(`hatch_grate_${h.deck}_${h.name.replace(' ', '_')}`, h.deck, S.matrix(h.x, deckY(h.deck, h.x) + 0.12, 0), h.name === 'main hatch' ? 'shut' : 'all');
  // The windsails down the main hatch, with its grating off; and the bitts at the masts, on two decks (blender/libs/gear.py).
  for (const [n, l] of [['windsail_head', 'qd'], ['windsail_upper', 'upper'], ['windsail_middle', 'middle'], ['windsail_lower', 'lower']]) S.push(n, l, new THREE.Matrix4(), 'air');
}
