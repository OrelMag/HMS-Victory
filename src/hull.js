// Hull and head, modelled in Blender (blender/libs/hull.py); the painted textures are laid on here.
import * as THREE from 'three';
import { bSec, wEnd } from './config.js';
import { COLORS, hullStains, sternTexture, interiorHullTexture, shieldTexture, galleryTexture } from './textures.js';
import { single } from './models.js';
import { detailed } from './planks.js';
import { windowGlass } from './glass.js';

export function buildHull() {
  const group = new THREE.Group();
  group.name = 'hull';
  const add = (model, opts = {}, name = model, shell = false) => {
    const m = single(model, opts);
    m.name = name;
    m.userData.shell = shell; // made see-through by the X-ray view, and never peeled below the waterline
    group.add(m);
    return m;
  };
  const std = (o) => new THREE.MeshStandardMaterial(o);

  // Only stains come from a painted map: strakes, paint, copper and their wear are drawn by the shader.
  // A material each, for the X-ray view keeps and restores them mesh by mesh.
  const stains = hullStains(), paint = () => detailed(std({ map: stains, roughness: 1, metalness: 1 }), 'hull');
  add('hull_outer_tex', { material: paint() }, 'planking', true);
  add('hull_wales_tex', { material: paint() }, 'wales', true);
  add('hull_inner_tex', { material: detailed(std({ map: interiorHullTexture(), roughness: 0.85 }), 'lining'), shadow: false }, 'innerPlanking', true);
  add('hull_bulwark', { shadow: false }, 'bulwark');
  add('hull_ports', { shadow: false });
  for (const m of ['hull_trim', 'hull_nettings', 'hull_hammocks', 'hull_keel', 'rudder', 'rudder_coat', 'hull_head', 'figurehead', 'stern_carving', 'gallery_carving', 'hull_scuppers', 'anchor_linings', 'boomkins']) add(m);

  // Keel, stem, sternpost and rudder: sheathed below the water like the bottom, painted above it.
  for (const m of ['hull_keel_tex', 'rudder_tex']) add(m, { material: detailed(std({ color: COLORS.black, roughness: 0.6 }), 'gallery') });

  // Stern and quarter galleries, whose windows glow after dark. They are openings, glazed.
  add('hull_stern_tex', { material: detailed(std({ map: sternTexture((h) => bSec(h) * wEnd(h)), roughness: 0.45 }), 'stern') }, 'stern', true);
  add('hull_stern_in_tex', { material: detailed(std({ color: '#cdb98c', roughness: 0.7 }), 'transom'), shadow: false }, 'innerPlanking', true);
  const glass = windowGlass(), g = add('stern_glass', { material: glass, shadow: false }, 'stern_glass', true);
  g.receiveShadow = false; g.userData.noAO = true;
  add('gallery_tex', { material: detailed(std({ map: galleryTexture(), roughness: 0.45 }), 'gallery') }, 'quarterGalleries', true);
  add('gallery_room'); add('gallery_lining', { shadow: false });
  const gg = add('gallery_glass', { material: glass, shadow: false }, 'gallery_glass', true);
  gg.receiveShadow = false; gg.userData.noAO = true;
  // Nobody sits behind the uppermost storey, so its panes stay dark.
  const gb = add('gallery_blind_glass', { material: windowGlass(), shadow: false }, 'gallery_blind_glass', true);
  gb.receiveShadow = false; gb.userData.noAO = true;
  const arms = std({ map: shieldTexture(), roughness: 0.45, metalness: 0.2 });
  add('fig_shield_tex', { material: arms });
  add('stern_shield_tex', { material: arms });
  group.userData.glow = [glass];
    return group;
}
