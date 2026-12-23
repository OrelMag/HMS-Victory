// Hull and head, modelled in Blender (blender/libs/hull.py); the painted textures are laid on here.
import * as THREE from 'three';
import { bSec, wEnd } from './config.js';
import { hullTextures, sternTexture, sternInsideTexture, interiorHullTexture, shieldTexture, galleryTexture } from './textures.js';
import { single, detailed } from './models.js';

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

  const tex = hullTextures();
  const paint = () => detailed(std({
    map: tex.map, roughnessMap: tex.metalRough, metalnessMap: tex.metalRough,
    normalMap: tex.normal, normalScale: new THREE.Vector2(0.4, 0.4), roughness: 1, metalness: 1,
  }), 'planking');
  add('hull_outer_tex', { material: paint() }, 'planking', true);
  add('hull_wales_tex', { material: paint() }, 'wales', true);
  add('hull_inner_tex', { material: detailed(std({ map: interiorHullTexture(), roughness: 0.85 }), 'hull'), shadow: false }, 'innerPlanking', true);
  add('hull_bulwark', { shadow: false }, 'bulwark');
  add('hull_ports', { shadow: false });
  add('hull_caps', { shadow: false });
  for (const m of ['hull_trim', 'hull_nettings', 'hull_hammocks', 'hull_keel', 'hull_head', 'figurehead', 'stern_carving', 'gallery_carving']) add(m);

  // Stern and quarter galleries, whose windows glow after dark.
  const sternMap = sternTexture((h) => bSec(h) * wEnd(h));
  const lit = (map, glow) => std({ map, roughness: 0.45, emissiveMap: glow, emissive: '#ffffff', emissiveIntensity: 0 });
  const sternMat = lit(sternMap, sternMap.userData.glow);
  add('hull_stern_tex', { material: sternMat }, 'stern', true);
  const within = sternInsideTexture((h) => bSec(h) * wEnd(h));
  const panes = std({ map: within, roughness: 0.7, color: '#e6dcc4', emissiveMap: within.userData.day, emissive: '#ffffff', emissiveIntensity: 0 });
  add('hull_stern_in_tex', { material: panes, shadow: false }, 'innerPlanking', true);
  const gal = galleryTexture();
  const galMat = lit(gal, gal.userData.glow);
  add('gallery_tex', { material: galMat }, 'quarterGalleries', true);
  const arms = std({ map: shieldTexture(), roughness: 0.45, metalness: 0.2 });
  add('fig_shield_tex', { material: arms });
  add('stern_shield_tex', { material: arms });
  group.userData.glow = [sternMat, galMat];
  group.userData.panes = panes; // daylight in the cabin windows
  return group;
}
