// The inside of the ship, modelled in Blender (blender/libs/structure.py): one group per deck, so
// decks that cannot be seen are not drawn.
import * as THREE from 'three';
import { detailed } from './planks.js';
import { wearMaps, worn } from './wear.js';
import { single } from './models.js';

// What belongs to each level. A deck's beams go with the deck they carry.
const PARTS = {
  hold: ['ballast', 'hold_frame', 'hold_platform', 'ladders_hold', 'pillars_hold', 'elm_pump_hold'],
  orlop: ['deck_orlop', 'frame_orlop', 'hanging_magazines', 'ladders_orlop', 'pillars_orlop', 'elm_pump_orlop'],
  lower: ['deck_lower', 'frame_lower', 'ladders_lower', 'pillars_lower', 'tiller', 'tiller_sweep', 'wheel_ropes_lower', 'elm_pump'],
  middle: ['deck_middle', 'frame_middle', 'ladders_middle', 'pillars_middle', 'stove_flue', 'rudder_head', 'wheel_ropes_middle'],
  upper: ['deck_upper', 'frame_upper', 'ladders_upper', 'pillars_upper', 'wheel_ropes_upper'],
  qd: ['deck_qd', 'frame_qd', 'ladders_qd', 'pillars_qd', 'waist', 'screen_qd'],
  poop: ['deck_poop', 'frame_poop', 'poop_rail'],
};

// Planks in metres: broad oak under the heavy guns, narrower fir on the decks that lie open.
const WIDTH = { orlop: 0.28, lower: 0.31, middle: 0.29, upper: 0.26, qd: 0.22, poop: 0.2 };

export function buildInterior(stage, small) {
  const group = new THREE.Group();
  group.name = 'interior';
  group.userData.levels = {};
  // Each deck has its own planking material, worn and dirtied by what goes on there.
  const wear = wearMaps(stage, small ? 1024 : 2048);
  group.userData.wear = wear;
  const planks = (level) => worn(detailed(new THREE.MeshStandardMaterial({ roughness: 0.85 }), 'deck', { plank: WIDTH[level] }), wear[level]);
  const ballast = detailed(new THREE.MeshStandardMaterial({ roughness: 1 }), 'shingle');
  for (const [level, parts] of Object.entries(PARTS)) {
    const g = new THREE.Group();
    g.name = `interior-${level}`;
    for (const p of parts) {
      const plain = p.startsWith('deck_') ? planks(level) : p === 'ballast' ? ballast : undefined;
      g.add(single(p, { material: plain, shadow: p !== 'ballast' }));
    }
    group.add(g);
    group.userData.levels[level] = g;
  }
  return group;
}
