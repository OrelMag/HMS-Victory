// Rooms: bulkheads (modelled in Blender from the walls in roomData.js), and labels that open a short historical note.
import { roomWallSegments } from './walls.js';
import * as THREE from 'three';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { deckY } from './config.js';
import { single } from './models.js';
import { ROOMS, PLACES, LEVEL_OF } from './roomData.js';

export class Rooms {
  constructor(parent, container, onPick) {
    this.group = new THREE.Group();
    this.group.name = 'rooms';
    parent.add(this.group);
    // Partitions on the gun decks come down when the ship clears for action; the orlop and hold stay.
    this.levels = {};
    this.clearable = []; this.walls = [];
    const walled = new Set(roomWallSegments().map((w) => w.deck));
    for (const deck of ['hold', 'orlop', 'lower', 'middle', 'upper', 'qd']) {
      const g = new THREE.Group();
      this.levels[deck] = g;
      this.group.add(g);
      if (!walled.has(deck)) continue; // (the lower deck has none: the tiller sweeps where one would stand)
      const mesh = single(`walls_${deck}`);
      mesh.name = 'bulkheads';
      g.add(mesh);
      if (deck !== 'orlop' && deck !== 'hold') { this.clearable.push(mesh); this.walls.push(mesh); }
    }

    // Labels.
    this.renderer = new CSS2DRenderer();
    this.renderer.domElement.className = 'labels';
    container.appendChild(this.renderer.domElement);
    this.labels = [];
    for (const r of [...ROOMS, ...PLACES]) {
      const el = document.createElement('div');
      el.className = 'room-label';
      el.textContent = r.name;
      el.onclick = (e) => { e.stopPropagation(); onPick(r); };
      const obj = new CSS2DObject(el);
      const x = r.at?.[0] ?? r.lx ?? (r.x0 + r.x1) / 2, z = r.at?.[2] ?? r.lz ?? (r.z0 + r.z1) / 2;
      obj.position.set(x, deckY(r.deck, x) + (r.at?.[1] ?? r.ly ?? 1.1), z);
      obj.userData.room = r;
      this.group.add(obj);
      this.labels.push(obj);
    }
    this.level = 'all';
    this.enabled = true;
    this.refresh();
  }

  setLevel(level) { this.level = level; this.refresh(); }
  setHere(name) {
    if (name === this.here) return;
    this.here = name;
    for (const l of this.labels) l.element.classList.toggle('far', !!name && l.userData.room.name !== name);
  }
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
    // Names that would lie over one another: the room that is open keeps its own, then the nearest.
    const eye = new THREE.Vector3().setFromMatrixPosition(camera.matrixWorld), v = new THREE.Vector3(), kept = [];
    const list = this.labels.filter((l) => l.visible).map((l) => {
      l.getWorldPosition(v);
      const d = l.userData.room.name === this.here ? -1 : v.distanceTo(eye);
      v.project(camera);
      l.userData.w ||= l.element.offsetWidth;
      return { l, d, x: (v.x + 1) * w / 2, y: (1 - v.y) * h / 2, w: l.userData.w };
    }).sort((a, b) => a.d - b.d);
    for (const a of list) {
      const hit = kept.some((b) => Math.abs(a.x - b.x) < (a.w + b.w) / 2 + 4 && Math.abs(a.y - b.y) < 24);
      if (!hit) kept.push(a);
      a.l.element.style.visibility = hit ? 'hidden' : '';
    }
  }
}
