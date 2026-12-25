// On-screen controls.
import { WEATHERS } from './weather.js';
import { DAY, periodAt } from './crew.js';
import { windSpeed, beaufort, FORCE_NAMES, KNOT } from './sailing.js';

const LABELS = {
  sail: 'Full sail', trafalgar: 'Trafalgar, 1805', action: 'Cleared for action', anchor: 'At anchor',
  quarter: 'Quarter', broadside: 'Broadside', bow: 'Bow', stern: 'Stern', deck: 'Deck',
  aloft: 'Aloft', galleries: 'Galleries', head: 'Figurehead', inside: 'Inside', section: 'Side section',
  all: 'All', quarterdeck: 'Quarterdeck', upper: 'Upper deck', middle: 'Middle deck', lower: 'Lower deck', orlop: 'Orlop', hold: 'Hold',
};

export function windName(dir, str, anchored = false) {
  const a = Math.abs(dir);
  const side = dir < 0 ? 'port' : 'starboard';
  const where = a < 22.5 ? 'dead ahead' : a < 67.5 ? `on the ${side} bow` : a < 112.5 ? `on the ${side} beam`
    : a < 157.5 ? `on the ${side} quarter` : 'dead astern';
  const U = windSpeed(str), f = beaufort(U);
  return `${FORCE_NAMES[f]} (force ${f}, ${Math.round(U / KNOT)} knots)${anchored ? '' : `, ${where}`}`;
}

export class UI {
  constructor({ onBattle, onWeather, onSound, onTour, onPose, onView, onFire, onBoat, onWind, wind, poses, views, levels, onLevel, onCut, rooms, onRoom, onWhole, onXray, onLabels, onAsk, onCompany, onMode, onTime, onHour, onRun, onQuality, touch }) {
    const el = document.getElementById('ui');
    el.innerHTML = `
      <h1>HMS Victory <span>1805</span><button id="collapse" title="Hide or show the controls">&#9776;</button></h1>
      <button id="startTour" class="accent" title="A guided visit, about four minutes">Take the tour</button>
      <button id="startBattle" class="accent" title="Trafalgar as Victory saw it, in ten scenes">The battle, hour by hour</button>
      <div id="panelBody">
      <div class="group"><div class="label">Mode</div><div class="row" id="modes"></div>
        <div class="hint" id="sailorHint" style="display:none">${touch
          ? 'You are Captain Hardy. Use the stick to walk, or tap where to go. Walk into a ladder to climb. Jump gets him onto casks and chests, Crouch under low things. Pinch to zoom; the arrows turn the view. Try the wheel, the bell on the forecastle and, cleared for action, any gun.'
          : 'You are Captain Hardy. WASD or arrows to walk, Shift to run, click to walk there. Walk into a ladder to climb. Space jumps (onto casks and chests too), C crouches. Q / E turn the view, scroll to zoom. V changes to the first person. F lends a hand: at the wheel, the bell on the forecastle and, cleared for action, any gun.'}</div>
        <div class="hint" id="firstHint" style="display:none">${touch ? 'You are Captain Hardy, on your own ship. Use the stick to walk, drag to look about (down, and you see yourself), pinch for the spyglass on deck. Jump gets you onto casks and chests, Crouch under low things. Walk into a ladder to climb.'
          : 'You are Captain Hardy, on your own ship. Click the view and the mouse turns your head (Esc lets it go). WASD to walk, Shift to run, Space to jump, or to get onto casks and chests, C to crouch. Left click or F lends a hand. On deck hold the right button, or scroll, for the spyglass. Walk into a ladder to climb. V looks from above.'}</div></div>
      <div class="group"><div class="label">Label mode</div><div class="row"><button id="ask" aria-pressed="false" title="Click any part of the ship to read what it is and what it was for (L)">What is this?</button></div></div>
      <div class="group"><div class="label">Ship's company</div><div class="row"><button id="company" title="Every man aboard, his rank and whom he answers to">Ranks and command</button></div></div>
      <div class="group"><div class="label">Pose</div><div class="row" id="poses"></div></div>
      <div class="group" id="fireGroup"><div class="label">Fire a broadside</div><div class="row" id="fire"></div></div>
      <div class="group" id="boatGroup"><div class="label">Boats</div><div class="row"><button id="boat">Hoist out the pinnace</button></div></div>
      <div class="group"><div class="label">Wind</div>
        <div class="slider"><span>From</span><input id="windDir" type="range" min="-180" max="180" step="5"></div>
        <div class="slider"><span>Strength</span><input id="windStr" type="range" min="0" max="100" step="1"></div>
        <div class="windText" id="windText"></div>
        <div class="sailText" id="sailText"></div>
        <div class="windHint" id="windHint"></div></div>
      <div class="group"><div class="label">Weather</div><div class="row" id="weathers"></div></div>
      <div class="group"><div class="label">Time</div><div class="row" id="times"></div>
        <div class="slider"><span>Clock</span><input id="hour" type="range" min="0" max="23.75" step="0.25" aria-label="Ship's clock"></div>
        <div class="windText" id="hourText"></div>
        <label class="check"><input id="run" type="checkbox"> Let the day run (an hour in two minutes)</label></div>
      <div class="group"><div class="label">Sound</div><div class="row"><button id="sound" aria-pressed="false">Off</button></div></div>
      <div class="group"><div class="label">Open one room</div>
        <select id="room"><option value="">None: ship closed</option></select>
        <label class="check"><input id="whole" type="checkbox" checked> Keep the ship whole round the captain</label></div>
      <div class="group"><div class="label">Inside: show decks down to</div><div class="row" id="levels"></div>
        <div class="slider"><span>Cut open</span><input id="cut" type="range" min="0" max="100" step="1" value="0"></div>
        <label class="check"><input id="xray" type="checkbox"> X-ray hull</label>
        <label class="check"><input id="labels" type="checkbox" checked> Room labels</label></div>
      <div class="group"><div class="label">View</div><div class="row" id="views"></div></div>
      <div class="group"><div class="label">Quality</div><div class="row" id="qualities"></div></div>
      <div class="hint">${touch ? 'Drag to orbit · pinch to zoom · two-finger drag to pan' : 'Drag to orbit · scroll to zoom · right-drag to pan'}</div>
      </div>`;
    const body = el.querySelector('#panelBody');
    const setCollapsed = (c) => { body.style.display = c ? 'none' : ''; el.classList.toggle('collapsed', c); };
    el.querySelector('#collapse').onclick = () => setCollapsed(body.style.display !== 'none');
    if (window.innerWidth < 700) setCollapsed(true);
    el.querySelector('#startBattle').onclick = (e) => { e.currentTarget.blur(); onBattle(); };
    el.querySelector('#startTour').onclick = (e) => { e.currentTarget.blur(); onTour(); };
    this.qualityButtons = {};
    for (const [k, label] of [['high', 'High'], ['medium', 'Medium'], ['low', 'Low']]) {
      const b = document.createElement('button');
      b.textContent = label;
      b.onclick = () => onQuality(k);
      el.querySelector('#qualities').appendChild(b);
      this.qualityButtons[k] = b;
    }
    this.modeButtons = {};
    const me = el.querySelector('#modes');
    for (const [m, label] of [['free', 'Free camera'], ['sailor', 'Captain Hardy (from above)'], ['first', 'First person']]) {
      const b = document.createElement('button');
      b.textContent = label;
      b.onclick = () => { b.blur(); onMode(m); this.setMode(m); };
      me.appendChild(b);
      this.modeButtons[m] = b;
    }
    this.el = el;
    this.timeButtons = {};
    const te = el.querySelector('#times');
    for (const [k, label] of [['day', 'Day'], ['dusk', 'Dusk'], ['night', 'Night']]) {
      const b = document.createElement('button');
      b.textContent = label;
      b.onclick = () => onTime(k);
      te.appendChild(b);
      this.timeButtons[k] = b;
    }
    this.hour = el.querySelector('#hour'); this.hour.oninput = () => onHour(+this.hour.value);
    el.querySelector('#run').onchange = (e) => onRun(e.target.checked);
    this.weatherButtons = {};
    for (const [k, label] of Object.entries(WEATHERS)) {
      const b = document.createElement('button');
      b.textContent = label;
      b.onclick = () => onWeather(k);
      el.querySelector('#weathers').appendChild(b);
      this.weatherButtons[k] = b;
    }
    const snd = el.querySelector('#sound');
    snd.onclick = () => {
      const on = snd.getAttribute('aria-pressed') !== 'true';
      snd.setAttribute('aria-pressed', on); snd.textContent = on ? 'On' : 'Off'; snd.classList.toggle('active', on);
      onSound(on);
    };
    this.ask = el.querySelector('#ask'); this.ask.onclick = () => { this.ask.blur(); onAsk(); };
    el.querySelector('#company').onclick = (e) => { e.currentTarget.blur(); if (window.innerWidth < 700) setCollapsed(true); onCompany(); };
    this.setAsk = (on) => { this.ask.setAttribute('aria-pressed', on); this.ask.classList.toggle('active', on); if (on && window.innerWidth < 700) setCollapsed(true); };
    this.poseButtons = {};
    const pe = el.querySelector('#poses');
    for (const p of poses) {
      const b = document.createElement('button');
      b.textContent = LABELS[p] || p;
      b.onclick = () => { onPose(p); this.setPose(p); };
      pe.appendChild(b);
      this.poseButtons[p] = b;
    }
    const ve = el.querySelector('#views');
    for (const v of views) {
      const b = document.createElement('button');
      b.textContent = LABELS[v] || v;
      b.onclick = () => onView(v);
      ve.appendChild(b);
      if (v === 'section') this.setSection = (on) => b.classList.toggle('active', on);
    }
    this.levelButtons = {};
    const le = el.querySelector('#levels');
    for (const l of levels) {
      const b = document.createElement('button');
      b.textContent = LABELS[l] || l;
      b.onclick = () => { onLevel(l); this.setLevel(l); };
      le.appendChild(b);
      this.levelButtons[l] = b;
    }
    this.setLevel('all');
    const pick = el.querySelector('#room');
    for (const [deck, names] of rooms) {
      const g = document.createElement('optgroup');
      g.label = deck;
      for (const n of names) g.appendChild(new Option(n, n));
      pick.appendChild(g);
    }
    pick.onchange = () => { pick.blur(); onRoom(pick.value); };
    this.setRoom = (name) => { pick.value = name || ''; };
    el.querySelector('#whole').onchange = (e) => { e.target.blur(); onWhole(e.target.checked); };
    const cutEl = el.querySelector('#cut'), xrayEl = el.querySelector('#xray');
    cutEl.oninput = () => onCut(+cutEl.value / 100);
    this.setCut = (f) => { cutEl.value = Math.round(f * 100); };
    this.setXray = (on) => { xrayEl.checked = on; };
    el.querySelector('#xray').onchange = (e) => onXray(e.target.checked);
    el.querySelector('#labels').onchange = (e) => onLabels(e.target.checked);
    this.fireGroup = el.querySelector('#fireGroup');
    this.fireButtons = [-1, 1].map((side) => {
      const b = document.createElement('button');
      b.className = 'accent';
      b.onclick = () => onFire(side);
      el.querySelector('#fire').appendChild(b);
      return { b, side, name: side < 0 ? 'Port' : 'Starboard' };
    });
    this.boatGroup = el.querySelector('#boatGroup'); this.boat = el.querySelector('#boat');
    this.boat.onclick = () => { this.boatOut = !this.boatOut; onBoat(this.boatOut); this.setBoat(this.boatOut); };
    this.windText = el.querySelector('#windText');
    this.sailText = el.querySelector('#sailText');
    this.windHint = el.querySelector('#windHint');
    const wd = el.querySelector('#windDir'), ws = el.querySelector('#windStr');
    const wt = el.querySelector('#windText');
    wd.value = wind.dir; ws.value = Math.round(wind.str * 100);
    const upd = () => {
      const dir = +wd.value, str = +ws.value / 100;
      wt.textContent = windName(dir, str);
      onWind(dir, str);
    };
    wd.oninput = ws.oninput = upd;
    wt.textContent = windName(wind.dir, wind.str);
    this.windSet = (dir, str) => {
      wd.value = dir; ws.value = Math.round(str * 100);
      wt.textContent = windName(dir, str);
    };
  }

  // How she sails and how the guns stand, refreshed a few times a second.
  report(ship) {
    const say = (el, text) => { if (el.textContent !== text) el.textContent = text; };
    const r = ship.report();
    say(this.windText, windName(ship.windTarget.dir, ship.windTarget.str, r?.anchored));
    if (r) { say(this.sailText, r.sail); say(this.windHint, r.hint); }
    for (const { b, side, name } of this.fireButtons) {
      const left = ship.reloading(side), ready = left <= 0 && ship.loaded(side).length > 0;
      say(b, left > 0 ? `${name}: loading, ${Math.ceil(left)} s` : ready ? name : `${name}: running out`);
      b.disabled = !ready;
    }
  }

  setQuality(q) {
    for (const [k, b] of Object.entries(this.qualityButtons)) b.classList.toggle('active', k === q);
  }

  setWeather(w) {
    for (const [k, b] of Object.entries(this.weatherButtons)) b.classList.toggle('active', k === w);
  }

  setTime(t) {
    for (const [k, b] of Object.entries(this.timeButtons)) b.classList.toggle('active', k === t);
  }

  setHour(h, cleared) {
    if (document.activeElement !== this.hour || Math.abs(+this.hour.value - h) > 0.3) this.hour.value = h;
    const text = `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.floor(h % 1 * 60)).padStart(2, '0')}  ${cleared ? 'All hands at quarters' : DAY[periodAt(h)].name}`, t = this.el.querySelector('#hourText');
    if (t.textContent !== text) t.textContent = text;
  }

  setMode(m) {
    for (const [k, b] of Object.entries(this.modeButtons)) b.classList.toggle('active', k === m);
    this.el.querySelector('#sailorHint').style.display = m === 'sailor' ? '' : 'none'; this.el.querySelector('#firstHint').style.display = m === 'first' ? '' : 'none';
    this.el.querySelector('#levels').style.opacity = m !== 'free' ? 0.45 : 1;
    this.el.querySelector('#levels').style.pointerEvents = m !== 'free' ? 'none' : '';
    this.el.querySelector('#views').style.opacity = m !== 'free' ? 0.45 : 1;
    this.el.querySelector('#views').style.pointerEvents = m !== 'free' ? 'none' : '';
  }

  setLevel(l) {
    for (const [k, b] of Object.entries(this.levelButtons)) b.classList.toggle('active', k === l);
  }

  setBoat(out) { this.boatOut = out; this.boat.textContent = out ? 'Hoist her in again' : 'Hoist out the pinnace'; }

  setPose(p) {
    this.boatGroup.style.display = p === 'anchor' ? '' : 'none'; if (p !== 'anchor') this.setBoat(false);
    for (const [k, b] of Object.entries(this.poseButtons)) b.classList.toggle('active', k === p);
    this.fireGroup.style.display = p === 'action' || p === 'trafalgar' ? '' : 'none';
  }
}
