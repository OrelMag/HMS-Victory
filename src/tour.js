// Guided visits: a run of stops, each with a state of the ship, a camera and a caption.
// The director owns the camera while it runs, and puts everything back as it found it afterwards.
import * as THREE from 'three';
import { deckY } from './config.js';
import { ROOMS, DECK_NAMES } from './roomData.js';

const UNDER_WAY = { pose: 'sail', wind: [-135, 0.38], time: 'day' };
const IN_ACTION = { pose: 'action', wind: [-120, 0.3], time: 'day' };

// at / to: where the eye stands and what it looks at. With a deck they are [x, height above that deck, z]
// in the ship's own frame, and move with her; without one they are metres in the open air.
// drift: how far the eye moves while you read. room: takes its words from the note in roomData.js.
export const TOUR = [
  { title: 'HMS Victory, 1805', at: [74, 20, 88], to: [0, 21, 0], drift: [-26, -4, 6], fov: 40, ...UNDER_WAY,
    text: "A first-rate ship of the line: 104 guns on three gun decks, and some 820 men. She is shown as she was in the year of Trafalgar, when she was already forty years afloat. The tour goes down through her decks to the hold, and then into action." },
  { title: 'Figurehead', at: [44, 8.5, 15], to: [30, 7.5, 0], drift: [-3, 0.6, 4], fov: 40, ...UNDER_WAY,
    text: 'Two cupids hold up the royal arms under a crown. This is a plainer figurehead, fitted in her great repair of 1800 to 1803. The oversized original had figures for the four continents.', source: 'Wikipedia, "HMS Victory"' },
  { room: 'Wheel', at: [-15.2, 1.7, 2.4], to: [-17.8, 0.9, -0.2], drift: [-0.3, 0, -0.2], ...UNDER_WAY },
  { room: 'Great cabin', at: [-25.4, 1.55, 0.6], to: [-28.3, 0.95, -0.5], drift: [0, 0, -0.6], ...UNDER_WAY },
  { room: 'Galley (Brodie stove)', at: [16.5, 1.5, 3.7], to: [18.5, 0.9, 0], drift: [0.9, 0, 0.1], ...UNDER_WAY },
  { room: 'Crew messes', at: [-2.8, 1.5, 2.7], to: [-8, 0.8, 5], drift: [0.4, 0, 0], ...UNDER_WAY },
  { room: 'Grand magazine: the pallating flat', title: 'The grand magazine', at: [19.3, 1.85, 2.3], to: [17.8, 1.1, -1.2], drift: [0, 0, -0.4], ...UNDER_WAY },
  { room: 'Main hold', at: [2.0, 2.6, -1.0], to: [9, 0.9, 0.2], drift: [0.4, 0, 0], ...UNDER_WAY },
  { title: 'Cleared for action', at: [34, 9, 62], to: [0, 9, 0], drift: [-22, 1, 2], fov: 42, ...IN_ACTION, animate: true, fire: 1,
    text: 'The drum beats to quarters. Cabins are struck down, the galley fire is put out, the ports go up and the guns are run out. Then a rolling broadside from forward aft, each gun as it bears. A good crew needed about a minute and a half to load again.' },
  { title: 'The great guns', deck: 'lower', at: [8.5, 1.5, 2.4], to: [0, 0.8, 5], drift: [-0.6, 0, 0], ...IN_ACTION,
    text: 'The same deck where the men were eating. The mess tables are gone, and the 32-pounders, the heaviest guns of her main battery, stand run out through ports barely 1.4 m above the water.' },
  { room: 'Where Nelson fell', at: [-3.9, 1.65, -0.4], to: [-7.7, 1.15, 2.2], drift: [-0.6, 0, -0.5], ...IN_ACTION },
  { room: 'Cockpit', at: [-11.3, 1.5, -0.5], to: [-13.8, 0.85, 0.2], drift: [-0.7, 0, -0.2], ...IN_ACTION },
  { room: "Midshipmen's berth (where Nelson died)", title: 'Where Nelson died', at: [-6.1, 1.45, -2.5], to: [-8.4, 0.6, -4.7], drift: [-0.5, 0, -0.2], ...IN_ACTION },
  { title: 'Evening', at: [84, 12, 44], to: [0, 21, 0], drift: [-6, 2, -16], fov: 40, ...UNDER_WAY, time: 'dusk',
    text: 'That is the round of the ship. End the tour to look about for yourself: peel back her decks, set her sails to any wind, or walk her decks as Captain Hardy.' },
].map((s) => {
  if (!s.room) return s;
  const r = ROOMS.find((q) => q.name === s.room);
  if (!r) throw new Error(`Tour: no room called ${s.room}`);
  return { title: r.name, deck: r.deck, text: r.note, source: r.source, ...s };
});

const DIP = 0.45, FLY = 3.2; // seconds to go dark (and to come back), and to fly between two outside views
const smooth = (k) => k * k * (3 - 2 * k);
export const readingTime = (s) => Math.max(s.stay ?? 0, 5 + s.text.split(/\s+/).length * 0.34);

export class Tour {
  // host: { ship, camera, canvas, target (what the free camera looks at), save() -> restore(), state(stop, instant) }
  constructor(host, stops = TOUR) {
    this.host = host;
    this.stops = stops;
    this.active = false;
    this.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.eye = new THREE.Vector3();
    this.look = new THREE.Vector3();
    this.turn = { x: 0, y: 0 };

    const dark = this.dark = document.createElement('div');
    dark.id = 'tourDark';
    const bar = this.bar = document.createElement('div');
    bar.id = 'tour';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Guided tour');
    bar.innerHTML = `<div class="time"><i></i></div>
      <div class="words" aria-live="polite"><h2></h2><div class="deck"></div><p></p><div class="src"></div></div>
      <div class="now"></div>
      <div class="keys"><span class="count"></span><button data-k="back">Back</button><button data-k="pause">Pause</button><button data-k="next">Next</button><button data-k="end">End tour</button></div>`;
    document.body.append(dark, bar);
    this.$ = (q) => bar.querySelector(q);
    const act = { back: () => this.go(this.i - 1), next: () => this.next(), pause: () => this.setPaused(!this.paused), end: () => this.end() };
    for (const b of bar.querySelectorAll('button')) b.onclick = act[b.dataset.k];
    window.addEventListener('keydown', (e) => {
      if (!this.active || e.ctrlKey || e.altKey || e.metaKey) return;
      const k = { ArrowRight: 'next', ArrowLeft: 'back', Escape: 'end', Space: 'pause' }[e.code];
      if (!k || (e.code === 'Space' && e.target.tagName === 'BUTTON')) return; // the button takes it
      e.preventDefault();
      act[k]();
    });
    // Drag to look about; the tour waits.
    let from = null;
    host.canvas.addEventListener('pointerdown', (e) => { if (this.active) from = { id: e.pointerId, x: e.clientX, y: e.clientY }; });
    window.addEventListener('pointermove', (e) => {
      if (!this.active || !from || e.pointerId !== from.id) return;
      const dx = e.clientX - from.x, dy = e.clientY - from.y;
      if (!from.moved && Math.hypot(dx, dy) < 5) return;
      if (!from.moved) { from.moved = true; this.setPaused(true); }
      this.turn.x += dx * 0.004;
      this.turn.y = THREE.MathUtils.clamp(this.turn.y + dy * 0.004, -0.9, 0.9);
      from.x = e.clientX; from.y = e.clientY;
    });
    const up = (e) => { if (from?.id === e.pointerId) from = null; };
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
  }

  // stops: another story for the same director (see battle.js).
  start(i = 0, { cut = false, paused = false, stops = TOUR } = {}) {
    if (this.active) return;
    this.stops = stops;
    this.restore = this.host.save();
    this.active = true;
    document.body.classList.add('touring');
    this.i = -1;
    this.go(i, cut);
    this.setPaused(paused);
  }

  end() {
    if (!this.active) return;
    this.active = false;
    this.dark.style.opacity = 0;
    document.body.classList.remove('touring');
    this.restore();
  }

  next() { if (this.i >= this.stops.length - 1) this.end(); else this.go(this.i + 1); }

  setPaused(p) {
    this.paused = p;
    this.$('[data-k=pause]').textContent = p ? 'Play' : 'Pause';
  }

  // Between two outside views the camera flies; anywhere else it goes dark for a moment, so it never
  // passes through a deck and the ship can be made ready out of sight.
  go(i, cut = false) {
    if (i < 0 || i >= this.stops.length || i === this.i) return;
    const was = this.stops[this.i], s = this.stops[i];
    this.i = i;
    this.words(s);
    // (While it is still going dark for an earlier press, it simply comes up somewhere else.)
    if (this.phase === 'out' && this.active && was) return;
    if (cut || !was) this.arrive();
    else if (!was.deck && !s.deck && this.shown === was && was.pose === s.pose && was.time === s.time && was.fleet === s.fleet && !this.calm) {
      this.fly = { eye: this.eye.clone(), look: this.look.clone(), fov: this.host.camera.fov, k: 0 };
      this.set(s, false);
    } else { this.phase = 'out'; this.k = 0; }
  }

  arrive() {
    this.fly = null;
    this.phase = 'in';
    this.k = 0;
    this.set(this.stops[this.i], true);
  }

  set(s, instant) {
    this.shown = s;
    this.t = 0;
    this.fired = false;
    this.turn.x = this.turn.y = 0;
    this.host.state(s, instant && !s.animate);
  }

  words(s) {
    this.$('h2').textContent = s.title;
    this.$('.deck').textContent = [s.clock, s.deck && DECK_NAMES[s.deck]].filter(Boolean).join(' · ');
    this.$('p').textContent = s.text;
    this.$('.src').textContent = s.source ? `Source: ${s.source}` : '';
    this.$('.words').scrollTop = 0;
    this.$('.count').textContent = `${this.i + 1} of ${this.stops.length}`;
    this.$('[data-k=back]').disabled = this.i === 0;
    this.$('[data-k=next]').textContent = this.i === this.stops.length - 1 ? 'Finish' : 'Next';
    this.$('.time i').style.width = 0;
  }

  // A point of a stop in the world, as the ship lies now.
  point(s, p, out) {
    if (!s.deck) return out.set(...p);
    return this.host.ship.body.localToWorld(out.set(p[0], deckY(s.deck, p[0]) + p[1], p[2]));
  }

  // Called once a frame, after the ship has moved and before anything asks where the camera is.
  update(dt) {
    if (!this.active) return;
    if (this.phase) {
      this.k = Math.min(1, this.k + dt / DIP);
      this.dark.style.opacity = this.phase === 'out' ? this.k : 1 - this.k;
      if (this.k >= 1) { if (this.phase === 'out') this.arrive(); else this.phase = null; }
    }
    const s = this.shown, { camera, target, ship } = this.host, length = readingTime(s);
    if (!this.paused && this.phase !== 'out') {
      this.t += dt;
      this.$('.time i').style.width = `${Math.min(100, this.t / length * 100)}%`;
      if (this.t >= length) {
        if (this.i < this.stops.length - 1) this.go(this.i + 1); else this.setPaused(true); // the last view stays
      }
    }
    { const w = ship.signal.word, say = w ? `Flying now: ${w.code}, ${w.word.length > 1 ? `“${w.word}”` : `the letter ${w.word}`} (${w.i + 1} of 12)` : ''; if (say !== this.said) this.$('.now').textContent = this.said = say; }
    // The broadside waits until every gun is run out.
    if (s.fire && !this.fired && !ship.tween && this.shown === s && ship.loaded(s.fire).length) this.fired = ship.fireBroadside(s.fire);

    const d = this.calm ? 0 : smooth(Math.min(1, this.t / length));
    this.point(s, s.at.map((v, k) => v + (s.drift?.[k] ?? 0) * d), this.eye);
    this.point(s, s.to, this.look);
    let fov = s.fov ?? 58;
    // On a tall narrow screen, open the lens until enough fits across.
    const across = Math.tan(THREE.MathUtils.degToRad(s.deck ? 21 : 20)) / camera.aspect;
    fov = Math.max(fov, Math.min(80, THREE.MathUtils.radToDeg(Math.atan(across)) * 2));
    if (this.fly) {
      const f = this.fly;
      f.k = Math.min(1, f.k + dt / FLY);
      const e = smooth(f.k);
      this.eye.lerpVectors(f.eye, this.eye, e);
      this.look.lerpVectors(f.look, this.look, e);
      fov = f.fov + (fov - f.fov) * e;
      if (f.k >= 1) this.fly = null;
    }
    // Looking about: below, the head turns; outside, the eye goes round the ship.
    if (this.turn.x || this.turn.y) {
      const v = new THREE.Vector3().subVectors(this.look, this.eye), q = new THREE.Spherical().setFromVector3(s.deck ? v : v.negate());
      q.theta += s.deck ? this.turn.x : -this.turn.x;
      q.phi = THREE.MathUtils.clamp(q.phi - this.turn.y, 0.25, s.deck ? 2.9 : 1.53);
      v.setFromSpherical(q);
      if (s.deck) this.look.copy(this.eye).add(v); else this.eye.copy(this.look).add(v);
    }
    camera.position.copy(this.eye);
    camera.lookAt(this.look);
    camera.fov = fov;
    // The picture sits a little high, clear of the caption.
    const w = window.innerWidth, h = window.innerHeight;
    camera.setViewOffset(w, h, 0, h * (camera.aspect < 1 ? 0.13 : 0.09), w, h);
    camera.updateMatrixWorld();
    target.copy(this.look);
  }
}
