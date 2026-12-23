// What the sailor can turn his hand to: the wheel, the bell and the great guns.
import * as THREE from 'three';
import { FC_AFT, POOP_FWD } from './config.js';
import { gunBox, overlap } from './obstacles.js';
import { KNOT } from './sailing.js';

const HELM = { x: POOP_FWD - 0.66, z: 0.98 }; // starboard side of the foremost wheel
const BELL = { x: FC_AFT + 0.8, z: 0 };
const NUMBERS = ['One bell', 'Two bells', 'Three bells', 'Four bells', 'Five bells', 'Six bells', 'Seven bells', 'Eight bells'];
const PAST = ['half an hour', 'an hour', 'an hour and a half', 'two hours', 'two and a half hours', 'three hours', 'three and a half hours'];
// Loading, in the order of the drill, each with the seconds he needs (a crew's work took longer).
export const DRILL = [
  { ask: 'Sponge her out', doing: 'Sponging: no spark may be left to meet the next charge', secs: 5 },
  { ask: 'Ram home the cartridge', doing: 'Ramming home the cartridge', secs: 5 },
  { ask: 'Load shot and wad', doing: 'Shot, then a wad to hold it as she rolls', secs: 6 },
  { ask: 'Prime, and run her out', doing: 'Priming', secs: 3 },
];
const TURN = 2.6; // degrees a second at a good speed: livelier than the real ship

export class Tasks {
  constructor(ship, sailor, onWind) {
    this.ship = ship; this.sailor = sailor; this.onWind = onWind;
    this.bells = 0;
    this.mode = null; // 'helm' while he has the wheel
    this.gun = null;  // { p, step, left } while he serves one
    this.note = ''; this.noteFor = 0;
    this.offer = null; // { text, act, off }
    const el = this.el = document.createElement('div');
    el.id = 'task';
    el.innerHTML = '<div class="note" role="status"></div><button class="do"></button>';
    document.body.append(el);
    this.noteEl = el.firstChild; this.button = el.lastChild;
    this.button.onclick = () => { this.button.blur(); this.act(); };
  }

  say(text, secs = 6) { this.note = text; this.noteFor = secs; }
  act() { if (this.offer && !this.offer.off) this.offer.act(); }

  // The gun at whose breech he stands, if any.
  gunHere() {
    const s = this.sailor;
    let best = null, near = 1.9;
    for (const p of this.ship.guns.ports) {
      if (p.tier.deck !== s.level) continue;
      const back = p.tier.len + 0.6 - this.ship.guns.out(p);
      const d = Math.hypot(p.basis.p.x - p.out.x * back - s.x, p.basis.p.z - p.out.z * back - s.z);
      if (d < near) { near = d; best = p; }
    }
    return best;
  }
  // Would the gun strike him as it recoils?
  inRecoil(p) {
    const s = this.sailor;
    return overlap({ cx: s.x, cz: s.z, hx: 0.3, hz: 0.3, c: 1, s: 0, y0: 0, y1: 1.7 }, gunBox({ ...p, x: p.basis.p.x }, p.side, 0), 0);
  }

  leave() {
    if (this.gun) { // the crew finish the loading
      const p = this.gun.p;
      if (p.served && p.firedAt != null) p.readyIn = Math.max(p.crewIn, this.ship.time - p.firedAt + 20);
      p.served = false;
    }
    this.gun = null; this.mode = null; this.offer = null;
    this.ship.helm = 0;
    this.sailor.pose = null;
    this.noteFor = 0;
    this.el.style.display = 'none';
  }

  // steer: -1..1 from the keys or the stick. Returns true while he may not walk.
  update(dt, steer, walking) {
    const { ship, sailor } = this;
    this.offer = null;
    let busy = false;
    if (sailor.climb) { if (this.gun || this.mode) this.leave(); } else if (this.mode === 'helm') busy = this.helm(dt, steer);
    else if (this.gun) busy = this.drill(dt, walking);
    else this.look();
    this.noteFor -= dt;
    const note = this.noteFor > 0 ? this.note : '';
    if (this.noteEl.textContent !== note) this.noteEl.textContent = note;
    const text = this.offer?.text ?? '';
    if (this.button.dataset.t !== text) { this.button.dataset.t = text; this.button.textContent = text; }
    this.button.disabled = !!this.offer?.off;
    this.button.style.display = text ? '' : 'none';
    this.el.style.display = note || text ? 'flex' : 'none';
    return busy;
  }

  look() {
    const { ship, sailor: s } = this;
    if (s.level === 'qd' && Math.hypot(s.x - HELM.x, s.z - HELM.z) < 1.4) {
      this.offer = ship.cur.anchor > 0.5 ? { text: 'At anchor: nothing to steer', off: true } : { text: 'Take the wheel', act: () => { this.mode = 'helm'; s.target = null; } };
      return;
    }
    if (s.level === 'qd' && Math.hypot(s.x - BELL.x, s.z - BELL.z) < 1.5) {
      this.offer = { text: 'Strike the bell', off: ship.fittings.ringing > 0, act: () => this.strike() };
      return;
    }
    if (ship.cur.runOut < 0.98) return;
    const p = this.gunHere();
    if (!p || p.run < 0.98 || p.fireAt >= 0) return;
    if (p.firedAt != null) { if (p.recoil === 1 && !p.served) this.offer = { text: 'Lend a hand at this gun', act: () => this.serve(p) }; return; }
    this.offer = this.inRecoil(p) ? { text: 'Stand clear of the recoil to fire', off: true } : { text: 'Fire this gun', act: () => { p.fireAt = ship.time; this.serve(p); } };
  }

  strike() {
    const n = this.bells = this.bells % 8 + 1;
    this.ship.fittings.ring(n);
    this.say(n === 8 ? 'Eight bells: the watch is over, and the next one comes on deck.' : `${NUMBERS[n - 1]}: ${PAST[n - 1]} into the watch.`, 7);
  }

  helm(dt, steer) {
    const { ship, sailor: s } = this;
    if (ship.cur.anchor > 0.5) { this.leave(); return false; }
    s.x = HELM.x; s.z = HELM.z; s.heading = 0; s.pose = 'helm';
    ship.helm += (steer - ship.helm) * Math.min(1, dt * 2.5);
    // She answers the rudder by the way she has on. Turning to starboard brings a starboard wind ahead.
    const way = THREE.MathUtils.clamp((ship.W?.speed ?? 0) / 3.5, 0.3, 1);
    if (Math.abs(ship.helm) > 0.01) {
      const dir = ((ship.windTarget.dir - ship.helm * TURN * way * dt + 540) % 360) - 180;
      this.onWind(dir, ship.windTarget.str);
    }
    const r = ship.report(), side = ship.windTarget.dir < 0 ? 'port' : 'starboard';
    this.say(`${((ship.W?.speed ?? 0) / KNOT).toFixed(1)} knots, wind ${Math.round(Math.abs(ship.windTarget.dir))}° off the ${side} bow. ${r?.hint || 'Left and right turn her.'}`, 0.5);
    this.offer = { text: 'Let go the wheel', act: () => this.leave() };
    return true;
  }

  serve(p) { this.gun = { p, step: 0, left: 0 }; this.sailor.target = null; }

  drill(dt, walking) {
    const { ship, sailor: s } = this, g = this.gun, p = g.p;
    const inboard = Math.hypot(p.basis.p.x - s.x, p.basis.p.z - s.z);
    if (ship.cur.runOut < 0.9 || p.tier.deck !== s.level || inboard > p.tier.len + 4) { this.leave(); return false; }
    if (p.fireAt >= 0) return false; // the match is on its way to the touch-hole
    if (p.firedAt == null) { this.leave(); return false; }
    if (!p.served) { p.served = true; p.crewIn = p.readyIn; p.readyIn = Infinity; }
    if (g.left > 0) {
      if (walking) { g.left = 0; s.pose = null; return false; }
      g.left -= dt;
      s.pose = 'work';
      s.heading = Math.atan2(-(p.basis.p.z - s.z), p.basis.p.x - s.x);
      this.say(`${DRILL[g.step].doing}…`, 0.5);
      if (g.left > 0) return true;
      s.pose = null;
      if (++g.step === DRILL.length) {
        p.readyIn = ship.time - p.firedAt;
        p.served = false; // his own work: the crew have nothing left to finish
        this.leave();
        this.say(`Loaded in ${Math.round(p.readyIn)} seconds, and running out. (The real work took a good crew about ninety.)`, 7);
        return false;
      }
    }
    if (p.recoil === 1) this.offer = { text: `${DRILL[g.step].ask} (${g.step + 1} of ${DRILL.length})`, act: () => { g.left = DRILL[g.step].secs; s.target = null; } };
    return false;
  }
}
