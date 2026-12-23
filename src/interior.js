// The inside of the ship, modelled in Blender (blender/libs/structure.py): one group per deck, so
// decks that cannot be seen are not drawn.
import * as THREE from 'three';
import { mats } from './materials.js';
import { detailed } from './models.js';
import { wearMaps, worn } from './wear.js';
import { ballastTexture } from './textures.js';
import { single } from './models.js';

// What belongs to each level. A deck's beams go with the deck they carry.
const PARTS = {
  hold: ['ballast', 'hold_frame', 'ladders_hold'],
  orlop: ['deck_orlop', 'frame_orlop', 'ladders_orlop', 'pillars_orlop'],
  lower: ['deck_lower', 'frame_lower', 'ladders_lower', 'pillars_lower', 'tiller'],
  middle: ['deck_middle', 'frame_middle', 'ladders_middle', 'pillars_middle'],
  upper: ['deck_upper', 'frame_upper', 'ladders_upper'],
  qd: ['deck_qd', 'frame_qd', 'ladders_qd', 'waist', 'screen_qd'],
  poop: ['deck_poop', 'frame_poop', 'poop_rail'],
};

export function buildInterior(stage, small) {
  const M = mats();
  const group = new THREE.Group();
  group.name = 'interior';
  group.userData.levels = {};
  // Each deck has its own planking material, worn and dirtied by what goes on there.
  const wear = wearMaps(stage, small ? 1024 : 2048);
  group.userData.wear = wear;
  const planks = (level) => worn(detailed(new THREE.MeshStandardMaterial({ map: M.deckMap, roughness: 0.85 }), 'deck'), wear[level]);
  const ballast = new THREE.MeshStandardMaterial({ map: ballastTexture(), roughness: 1 });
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
