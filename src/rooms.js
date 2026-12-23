// Rooms: bulkheads (modelled in Blender from the walls in roomData.js), and labels that open a short historical note.
import * as THREE from 'three';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { deckY } from './config.js';
import { single } from './models.js';
import { ROOMS, LEVEL_OF } from './roomData.js';

export class Rooms {
  constructor(parent, container, onPick) {
    this.group = new THREE.Group();
    this.group.name = 'rooms';
    parent.add(this.group);
    // Partitions on the gun decks come down when the ship clears for action; the orlop and hold stay.
    this.levels = {};
    this.clearable = [];
    for (const deck of ['hold', 'orlop', 'lower', 'middle', 'upper', 'qd']) {
      const mesh = single(`walls_${deck}`);
      mesh.name = 'bulkheads';
      const g = new THREE.Group();
      g.add(mesh);
      this.levels[deck] = g;
      this.group.add(g);
      if (deck !== 'orlop' && deck !== 'hold') this.clearable.push(mesh);
    }

    // Labels.
    this.renderer = new CSS2DRenderer();
    this.renderer.domElement.className = 'labels';
    container.appendChild(this.renderer.domElement);
    this.labels = [];
    for (const r of ROOMS) {
      const el = document.createElement('div');
      el.className = 'room-label';
      el.textContent = r.name;
      el.onclick = (e) => { e.stopPropagation(); onPick(r); };
      const obj = new CSS2DObject(el);
      const x = r.lx ?? (r.x0 + r.x1) / 2, z = r.lz ?? (r.z0 + r.z1) / 2;
      obj.position.set(x, deckY(r.deck, x) + (r.ly ?? 1.1), z);
      obj.userData.room = r;
      this.group.add(obj);
      this.labels.push(obj);
    }
    this.level = 'all';
    this.enabled = true;
    this.refresh();
  }

  setLevel(level) { this.level = level; this.refresh(); }
  setHere(name) { for (const l of this.labels) l.element.classList.toggle('far', !!name && l.userData.room.name !== name); }
  setCleared(cleared) { for (const m of this.clearable) m.visible = !cleared; } // each deck's own group is hidden by the cutaway
  setEnabled(on) { this.enabled = on; this.refresh(); }

  refresh() {
    for (const l of this.labels) {
      const r = l.userData.room;
      l.visible = this.enabled && this.level !== 'all' && LEVEL_OF[r.deck] === this.level;
    }
  }

  render(scene, camera, w, h) {
    this.renderer.setSize(w, h);
    this.renderer.render(scene, camera);
  }
}
