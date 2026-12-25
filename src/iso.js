// Isometric sailor mode: an orthographic camera follows the sailor; the decks above him are
// peeled away automatically, Desperados-style.
import * as THREE from 'three';
import { Sailor } from './sailor.js';
import { Tasks } from './tasks.js';
import { boxFor, boxForRoom } from './reveal.js';
import { ROOMS } from './roomData.js';
import { POOP_FWD } from './config.js';

const CUT_FOR = { hold: 'hold', orlop: 'orlop', lower: 'lower', middle: 'middle', upper: 'upper', qd: 'quarterdeck', poop: 'poop' };
const ELEV = THREE.MathUtils.degToRad(40);

export class IsoMode {
  constructor({ ship, cut, rooms, renderer, ui, onWind }) {
    this.ship = ship; this.cut = cut; this.rooms = rooms; this.renderer = renderer; this.ui = ui;
    this.sailor = new Sailor(ship.body, ship.walkMap);
    this.tasks = new Tasks(ship, this.sailor, onWind);
    this.above = this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 1, 2000);
    // Through his own eyes: heading and pitch of his gaze, and the lens (narrow = the spyglass).
    this.own = new THREE.PerspectiveCamera(62, 1, 0.1, 9000);
    this.eyes = false;
    this.gaze = { h: 0, p: 0 };
    this.lens = this.lensNow = 62;
    const see = this.see = document.createElement('button');
    see.id = 'eyes';
    see.onclick = () => { see.blur(); this.setEyes(!this.eyes); };
    const glass = document.createElement('div');
    glass.id = 'glass';
    document.body.append(see, glass);
    this.zoom = 9;
    this.theta = THREE.MathUtils.degToRad(135); // camera over the starboard quarter
    this.thetaTarget = this.theta;
    this.focus = new THREE.Vector3();
    this.keys = new Set();
    this.active = false;
    this.whole = true; // open only the room he is in; false peels the decks above him away
    this.level = null;
    this.asking = false; // in the label mode a click asks what a thing is, and does not send him there
    this.ray = new THREE.Raycaster();

    window.addEventListener('keydown', (e) => {
      if (!this.active) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
      if (e.code === 'KeyF' && !e.repeat) this.tasks.act();
      if (e.code === 'KeyV' && !e.repeat) this.setEyes(!this.eyes);
      if (e.code === 'KeyQ' && !this.eyes) this.thetaTarget -= Math.PI / 2;
      if (e.code === 'KeyE' && !this.eyes) this.thetaTarget += Math.PI / 2;
      this.keys.add(e.code);
    });
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('blur', () => this.keys.clear());
    const el = renderer.domElement;
    el.addEventListener('wheel', (e) => {
      if (!this.active) return;
      e.preventDefault();
      if (this.eyes) this.lens *= e.deltaY > 0 ? 1.15 : 1 / 1.15;
      else this.zoom = THREE.MathUtils.clamp(this.zoom * (e.deltaY > 0 ? 1.12 : 1 / 1.12), 1.4, 40);
    }, { passive: false });
    // Touch: a joystick to walk, buttons to turn the view, pinch to zoom.
    this.stick = { x: 0, y: 0 };
    const pad = document.createElement('div');
    pad.id = 'stick';
    pad.innerHTML = '<div class="nub"></div>';
    const turn = document.createElement('div');
    turn.id = 'turn';
    turn.innerHTML = '<button data-d="-1">&#10226;</button><button data-d="1">&#10227;</button>';
    document.body.append(pad, turn);
    this.touchUI = [pad, turn];
    const nub = pad.firstChild;
    let sid = null;
    const moveStick = (e) => {
      const r = pad.getBoundingClientRect();
      let dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2), dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
      const l = Math.hypot(dx, dy);
      if (l > 1) { dx /= l; dy /= l; }
      this.stick = { x: dx, y: dy };
      nub.style.transform = `translate(${dx * 38}px, ${dy * 38}px)`;
    };
    pad.addEventListener('pointerdown', (e) => { sid = e.pointerId; pad.setPointerCapture(sid); moveStick(e); });
    pad.addEventListener('pointermove', (e) => { if (e.pointerId === sid) moveStick(e); });
    const endStick = () => { sid = null; this.stick = { x: 0, y: 0 }; nub.style.transform = ''; };
    pad.addEventListener('pointerup', endStick);
    pad.addEventListener('pointercancel', endStick);
    turn.querySelectorAll('button').forEach((b) => { b.onclick = () => { if (this.eyes) this.gaze.h -= (+b.dataset.d) * Math.PI / 4; else this.thetaTarget += (+b.dataset.d) * Math.PI / 2; }; });
    const touches = new Map();
    let pinch0 = null;
    el.addEventListener('pointerdown', (e) => {
      if (!this.active || e.pointerType !== 'touch') return;
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (touches.size === 2) {
        const [a, c] = [...touches.values()];
        pinch0 = { d: Math.hypot(a.x - c.x, a.y - c.y), zoom: this.zoom, lens: this.lens };
      }
    });
    el.addEventListener('pointermove', (e) => {
      if (!touches.has(e.pointerId)) return;
      touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pinch0 && touches.size === 2) {
        const [a, c] = [...touches.values()];
        const f = pinch0.d / Math.max(10, Math.hypot(a.x - c.x, a.y - c.y));
        if (this.eyes) this.lens = pinch0.lens * f; else this.zoom = THREE.MathUtils.clamp(pinch0.zoom * f, 1.4, 40);
      }
    });
    const lift = (e) => { touches.delete(e.pointerId); if (touches.size < 2) pinch0 = null; };
    el.addEventListener('pointerup', lift);
    el.addEventListener('pointercancel', lift);
    // First person with a mouse: a click takes hold of it, and then his head turns with it, till Esc (or leaving the view) lets go.
    const held = () => document.pointerLockElement === el;
    window.addEventListener('mousemove', (e) => {
      if (!this.active || !this.eyes || !held()) return;
      const k = 0.0022 * this.lensNow / 62; this.gaze.h -= THREE.MathUtils.clamp(e.movementX, -200, 200) * k; this.gaze.p = THREE.MathUtils.clamp(this.gaze.p - THREE.MathUtils.clamp(e.movementY, -200, 200) * k, -1.35, 1.35);
    });
    document.addEventListener('pointerlockchange', () => { document.body.classList.toggle('mouse-held', held()); this.label(); });
    this.letGo = () => { if (held()) document.exitPointerLock(); };
    let down = null;
    el.addEventListener('pointerdown', (e) => { if (this.active) down = { x: e.clientX, y: e.clientY, lx: e.clientX, ly: e.clientY, id: e.pointerId }; });
    window.addEventListener('pointermove', (e) => {
      if (!this.active || !this.eyes || !down || e.pointerId !== down.id || pinch0 || held()) return;
      const k = 0.0045 * this.lensNow / 62;
      this.gaze.h += (e.clientX - down.lx) * k;
      this.gaze.p = THREE.MathUtils.clamp(this.gaze.p + (e.clientY - down.ly) * k, -1.2, 1.35);
      down.lx = e.clientX; down.ly = e.clientY;
    });
    el.addEventListener('pointerup', (e) => {
      if (!this.active || !down) return;
      if (Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6 && !pinch0 && !this.asking) { if (!this.eyes) this.clickTo(e.clientX, e.clientY); else if (e.pointerType === 'mouse' && !held()) el.requestPointerLock?.()?.catch?.(() => {}); }
      down = null;
    });
  }

  // Look through his eyes (the ship whole about him), or from above again.
  setEyes(on) {
    if (on === this.eyes || !this.active) return;
    this.eyes = on;
    this.level = null; // peel, or put back, the decks
    this.sailor.figure.visible = !on;
    this.sailor.target = null;
    this.lens = this.lensNow = 62;
    if (on) { this.gaze.h = this.sailor.figure.rotation.y; this.gaze.p = 0; } else { this.ship.stock.setWhole(null); this.snap = true; }
    this.camera = on ? this.own : this.above; if (!on) this.letGo(); this.ui?.setMode(on ? 'first' : 'sailor');
    document.body.classList.toggle('own-eyes', on);
    document.body.classList.remove('spyglass');
    this.label();
  }
  label() { this.see.textContent = (this.eyes ? 'Look from above' : 'First person') + (matchMedia('(pointer: coarse)').matches ? '' : ' (V)'); }

  enter() {
    this.active = true;
    this.label();
    document.body.classList.add('sailor-mode');
    this.saved = { level: this.cut.level, cutZ: this.cut.cutZ, box: this.cut.box };
    this.cut.setCut(0);
    this.sailor.setActive(true, this.ship);
    this.level = null;
    this.snap = true;
  }

  exit() {
    this.setEyes(false);
    this.tasks.leave();
    this.keys.clear();
    this.active = false;
    document.body.classList.remove('sailor-mode');
    this.sailor.setActive(false, this.ship);
    this.cut.setCutPlane(this.saved?.cutZ ?? 1e5, 1); // as the slider left it, not as the hold needed it
    this.cut.setLevel(this.saved?.level ?? 'all');
    this.rooms.setLevel(this.saved?.box?.level ? CUT_FOR[this.saved.box.level] : this.saved?.level ?? 'all');
    this.rooms.setHere(null);
    this.cut.openBox(this.saved?.box ?? null);
    this.ship.stock.setWhole(this.saved?.box?.level ?? null);
    this.ui?.setLevel(this.saved?.level ?? 'all');
  }

  setWhole(on) { this.whole = on; this.level = null; }

  // Put him in a room asked for by name.
  goTo(r) {
    const s = this.sailor;
    this.tasks.leave();
    Object.assign(s, { level: r.deck, x: (r.x0 + r.x1) / 2, z: (r.z0 + r.z1) / 2, climb: null, target: null, lastPortal: null });
    if (!s.map.free(s.level, s.x, s.z)) s.respawn();
  }

  // The room he is in, or the stretch of open deck about him.
  opening() {
    const s = this.sailor, down = this.ship.isCleared && s.level !== 'orlop' && s.level !== 'hold';
    const r = down ? null : ROOMS.find((q) => (q.walls || q.out) && q.deck === s.level && s.x > q.x0 && s.x < q.x1 && s.z > q.z0 && s.z < q.z1);
    this.rooms.setHere(r?.name ?? null);
    if (r) return boxForRoom(r);
    const box = boxFor(s.level, s.x - 6, s.x + 6, -9, 9);
    if (s.level === 'poop' || (s.level === 'qd' && s.x > POOP_FWD)) box.lit = 0; // in the open air only the rig is in the way
    return box;
  }

  look(dt) {
    this.cut.openBox(null);
    if (this.level !== 'own') {
      this.level = 'own';
      if (this.cut.cutZ < 50) this.cut.setCutPlane(1e5, 1);
      this.cut.setLevel('all'); this.rooms.setLevel('all'); this.ui?.setLevel('all');
    }
    this.ship.stock.setWhole(this.sailor.level);
    const g = this.gaze, k = this.keys, open = this.sailor.level === 'qd' || this.sailor.level === 'poop';
    g.h += ((k.has('KeyQ') ? 1 : 0) - (k.has('KeyE') ? 1 : 0)) * dt * 1.6;
    // The spyglass is for the open deck; below there is nothing far enough off.
    this.lens = THREE.MathUtils.clamp(this.lens, open ? 5 : 35, 75);
    this.lensNow += (this.lens - this.lensNow) * Math.min(1, dt * 10);
    document.body.classList.toggle('spyglass', this.lensNow < 22);
    const cam = this.own, eye = this.sailor.figure.position.clone();
    { const s = this.sailor, a = s.climb ? 0 : s.amp ?? 0; eye.y += 1.58 + 0.03 * a * Math.cos(2 * s.phase); const w = 0.018 * a * Math.sin(s.phase); eye.x += Math.sin(g.h) * w; eye.z += Math.cos(g.h) * w; } // (he goes up and down a little as he walks)
    const to = new THREE.Vector3(Math.cos(g.h) * Math.cos(g.p), Math.sin(g.p), -Math.sin(g.h) * Math.cos(g.p)).add(eye);
    this.ship.body.localToWorld(eye); this.ship.body.localToWorld(to);
    cam.position.copy(eye);
    cam.lookAt(to);
    cam.fov = this.lensNow;
    cam.aspect = window.innerWidth / window.innerHeight;
    cam.updateProjectionMatrix();
    cam.updateMatrixWorld();
  }

  clickTo(cx, cy) {
    const ndc = new THREE.Vector2((cx / window.innerWidth) * 2 - 1, -(cy / window.innerHeight) * 2 + 1);
    this.ray.setFromCamera(ndc, this.camera);
    const inv = new THREE.Matrix4().copy(this.ship.body.matrixWorld).invert();
    const o = this.ray.ray.origin.clone().applyMatrix4(inv);
    const d = this.ray.ray.direction.clone().transformDirection(inv);
    const y = this.sailor.floorY();
    if (Math.abs(d.y) < 1e-4) return;
    const t = (y - o.y) / d.y;
    if (t < 0) return;
    this.sailor.walkTo(o.x + d.x * t, o.z + d.z * t);
  }

  update(dt) {
    const k = this.keys;
    const fwd = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    const right = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    const c = Math.cos(this.theta), s = Math.sin(this.theta);
    // Keys, or the touch stick (screen up = forward).
    const f2 = fwd || -this.stick.y, r2 = right || this.stick.x;
    const g = this.gaze, ch = Math.cos(g.h), sh = Math.sin(g.h);
    let move = this.eyes ? { x: ch * f2 + sh * r2, z: -sh * f2 + ch * r2 } : { x: -c * f2 + s * r2, z: -s * f2 - c * r2 };
    if (this.tasks.update(dt, THREE.MathUtils.clamp(r2, -1, 1), Math.hypot(f2, r2) > 0.1)) move = { x: 0, z: 0 };
    this.sailor.update(dt, move, k.has('ShiftLeft') || k.has('ShiftRight'), this.ship);

    // Peel the decks above him, and show the labels for his deck.
    if (this.eyes) { this.look(dt); return; }
    const lvl = CUT_FOR[this.sailor.level];
    if (lvl !== this.level) {
      this.level = lvl;
      this.cut.setLevel(this.whole ? 'all' : lvl);
      this.ship.stock.setWhole(this.whole ? this.sailor.level : null);
      if (!this.whole) { this.cut.openBox(null); this.rooms.setHere(null); }
      this.rooms.setLevel(lvl);
      this.ui?.setLevel(lvl);
    }

    // Below the waterline the ship's side stays up; cut away the side nearest the camera instead.
    if (this.whole) {
      if (this.cut.cutZ < 50) this.cut.setCutPlane(1e5, 1);
      this.cut.openBox(this.opening());
    } else if (this.sailor.level === 'hold' || this.sailor.level === 'orlop') {
      const side = Math.sin(this.theta) >= 0 ? 1 : -1;
      this.cut.setCutPlane(side * this.sailor.z + 2.4, side);
    } else if (this.cut.cutZ < 50) this.cut.setCutPlane(1e5, 1);

    // Follow camera.
    this.theta += (this.thetaTarget - this.theta) * Math.min(1, dt * 6);
    const p = this.sailor.figure.position.clone().add(new THREE.Vector3(0, 1.0, 0));
    this.ship.body.localToWorld(p);
    if (this.snap) { this.focus.copy(p); this.snap = false; } else this.focus.lerp(p, Math.min(1, dt * 6));
    const dist = 160;
    const off = new THREE.Vector3(Math.cos(this.theta) * Math.cos(ELEV), Math.sin(ELEV), Math.sin(this.theta) * Math.cos(ELEV)).multiplyScalar(dist);
    this.camera.position.copy(this.focus).add(off);
    this.camera.lookAt(this.focus);
    const a = window.innerWidth / window.innerHeight;
    Object.assign(this.camera, { left: -this.zoom * a, right: this.zoom * a, top: this.zoom, bottom: -this.zoom });
    this.camera.updateProjectionMatrix();
  }
}
