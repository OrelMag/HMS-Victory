// Post-processing: multisampled HDR render, ambient occlusion (GTAO), bloom, tone mapping.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { bendy } from './models.js';

export class Post {
  constructor(renderer, scene, camera) {
    this.renderer = renderer;
    this.scene = scene;
    const size = renderer.getDrawingBufferSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4, stencilBuffer: true, resolveDepthBuffer: false, resolveStencilBuffer: false }); // (the stencil: see section() in cutaway.js. Neither is read afterwards, and to resolve the stencil took 25 ms a frame)
    this.composer = new EffectComposer(renderer, rt);
    this.renderPass = new RenderPass(scene, camera);
    this.composer.addPass(this.renderPass);

    this.ao = new GTAOPass(scene, camera, size.x, size.y);
    this.ao.output = GTAOPass.OUTPUT.Default;
    this.ao.blendIntensity = 0.85;
    this.ao.normalMaterial.side = THREE.DoubleSide; // (or a sail seen from behind would be shaded by the sea beyond it)
    this.ao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.4, thickness: 1.2, scale: 1.0, samples: 12 });
    this.ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 16 });
    // Leave out things whose shader moves their vertices (the sea) or that have no surface.
    const orig = this.ao._overrideVisibility.bind(this.ao);
    // The sea itself is left out, so a level sheet stands in for it: without that the keel would be
    // shaded through the water.
    const sheet = this.sheet = new THREE.Mesh(new THREE.PlaneGeometry(3000, 3000).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial());
    sheet.visible = false;
    sheet.position.y = -0.9; // about the troughs, so that nothing above water is hidden by it
    scene.add(sheet);
    this.smoky = 0;
    // The pass draws everything with one plain material. The men need one that bends them (skin.js), or they would be shaded as they stood when they were drawn.
    const bent = Object.fromEntries(['man', 'solo'].map((k) => { const m = new THREE.MeshNormalMaterial({ side: THREE.DoubleSide, blending: THREE.NoBlending }); m.allowOverride = false; m.onBeforeCompile = (sh) => bendy(sh, k); m.customProgramCacheKey = () => `bent-${k}`; return [k, m]; })), men = [];
    this.ao._overrideVisibility = () => {
      orig();
      sheet.visible = !this.indoors;
      scene.traverse((o) => {
        if (o.userData.noAO && o.visible) { o.visible = false; this.ao._visibilityCache.push(o); }
        const kind = o.isMesh && o.material.userData?.man; if (kind) { men.push([o, o.material]); o.material = bent[kind]; }
      });
    };
    const restore = this.ao._restoreVisibility.bind(this.ao);
    this.ao._restoreVisibility = () => { restore(); sheet.visible = false; for (const [o, m] of men) o.material = m; men.length = 0; };
    this.composer.addPass(this.ao);

    this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.35, 0.5, 2.2);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.aoWanted = true;
  }

  setCamera(camera) {
    if (this.renderPass.camera === camera) return;
    this.renderPass.camera = camera;
    this.ao.camera = camera;
    this.ao.gtaoMaterial.defines.PERSPECTIVE_CAMERA = camera.isPerspectiveCamera ? 1 : 0;
    this.ao.gtaoMaterial.needsUpdate = true;
    if ('PERSPECTIVE_CAMERA' in this.ao.pdMaterial.defines) {
      this.ao.pdMaterial.defines.PERSPECTIVE_CAMERA = camera.isPerspectiveCamera ? 1 : 0;
      this.ao.pdMaterial.needsUpdate = true;
    }
  }

  setSize(w, h) {
    this.composer.setSize(w, h);
  }

  // AO off while the ship is cut open or see-through (its depth pass can't follow the cut).
  // smoke: how thick the air is (0..1); the shading must not show through it.
  render(cutActive, indoors = false, smoke = 0) {
    this.indoors = indoors;
    this.smoky += (smoke - this.smoky) * 0.2;
    this.ao.blendIntensity = 0.85 * (1 - this.smoky);
    this.ao.enabled = this.aoWanted && !cutActive;
    this.composer.render();
  }
}
