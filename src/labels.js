// The label mode: click anything, from a deck beam to a rope or a rat, and read what it is, what it was for and how it was worked. What was
// clicked is found in pick.js, told apart in parts.js, and put into words in labelData.js; here it is lit up and shown.
import * as THREE from 'three';
import { bendy } from './models.js';
import { DECK, POOP_FWD, QD_FWD, FC_AFT, sheer } from './config.js';
import { ROOMS, DECK_NAMES } from './roomData.js';
import { Picker } from './pick.js';
import { bodies, census, isSplit } from './parts.js';
import { swayed } from './cutaway.js';
import { words, isPlainRope, DUTY } from './labelData.js';

const LEVELS = ['hold', 'orlop', 'lower', 'middle', 'upper', 'qd', 'poop'], ALONE = new Set(['sea', 'dolphins', 'whale', 'ship', 'topman', 'player']);
const COUNTED = /^(gun|carriage|lid|tampion|leaguer|butt|hogshead|mess_\d|anchor$|boat_cutter|pump_case|stowed)/;

export class Labels {
  census = census; isSplit = isSplit; words = words; plainRope = isPlainRope; // (for tools/labels.mjs)
  constructor(o) {
    Object.assign(this, o); this.picker = new Picker(o); this.on = false; this.mark = null; this.paints = {};
    const bar = this.bar = document.createElement('div'); bar.id = 'ask-bar'; bar.setAttribute('role', 'status');
    bar.innerHTML = '<span></span><button>Done</button>'; bar.querySelector('button').onclick = () => this.set(false); document.body.append(bar);
    // A click that is not a drag, nor one finger of a pinch.
    let from = null; const down = new Set(), el = this.canvas;
    el.addEventListener('pointerdown', (e) => { down.add(e.pointerId); from = this.on && e.button === 0 && down.size === 1 ? [e.clientX, e.clientY] : null; });
    window.addEventListener('pointercancel', (e) => { down.delete(e.pointerId); from = null; });
    window.addEventListener('pointerup', (e) => { down.delete(e.pointerId); const p = from; from = null; if (p && this.on && e.target === el && Math.hypot(e.clientX - p[0], e.clientY - p[1]) <= (e.pointerType === 'touch' ? 12 : 5)) this.ask(e.clientX, e.clientY, e.pointerType === 'touch'); });
    window.addEventListener('keydown', (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey || document.body.classList.contains('touring') || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) && e.target.type !== 'checkbox') return;
      if (e.code === 'KeyL') this.set(!this.on); else if (e.code === 'Escape' && this.on) { if (this.found) this.clear(); else this.set(false); }
    });
  }

  set(on) {
    if (on === this.on) return;
    this.on = on; document.body.classList.toggle('asking', on); if (!on) this.clear(); this.say(); this.onChange?.(on);
  }
  say(text) { this.bar.firstChild.textContent = text ?? `Label mode: ${matchMedia('(pointer: coarse)').matches ? 'tap' : 'click'} anything to read what it is.`; }

  ask(x, y, touch = false) {
    this.clear();
    const hit = this.picker.at(x, y, this.iso.active ? this.iso.camera : this.camera, touch);
    if (!hit) { this.say('Only sky there. Try the ship.'); return null; }
    this.say(); this.found = hit;
    if (hit.man) { this.showMan(hit.man, DUTY[hit.man.group]); this.closes(); return hit; }
    const w = words({ ...hit, model: hit.o?.name ?? '' }); hit.words = w; if (!w) { console.warn('label mode: no words for', hit.id, hit.tag ?? ''); this.found = null; return hit; }
    this.show(w, this.where(hit), this.count(hit)); this.light(hit);
    return hit;
  }

  show(w, where, count) {
    const el = this.info; el.classList.remove('company'); el.innerHTML = '<span class="close">×</span><h2></h2><div class="deck"></div>';
    el.querySelector('h2').textContent = w.name; el.querySelector('.deck').textContent = where;
    for (const [head, text] of [['What it is', w.what], ['What it was for', w.use], ['Good to know', w.how], ['', count]]) if (text) { const p = document.createElement('p'); if (head) { const b = document.createElement('b'); b.className = 'head'; b.textContent = head; p.append(b); } p.append(text); el.append(p); }
    if (w.src) { const s = document.createElement('div'); s.className = 'src'; s.textContent = `Source: ${w.src}`; el.append(s); }
    el.style.display = 'block'; el.scrollTop = 0; this.closes();
  }
  closes() { this.info.querySelector('.close').onclick = () => this.clear(); }
  clear() { if (this.found) this.info.style.display = 'none'; this.found = null; this.dim(); }

  // Where in the ship it is, in words.
  where({ id, p, o, tag }) {
    if (ALONE.has(id) || !o) return '';
    let level = null, aloft = false; for (let q = o; q; q = q.parent) { const m = /^(?:interior|stock)-(\w+)$/.exec(q.name); if (m) level = m[1]; if (q === this.ship.rig.group) aloft = true; }
    const side = Math.abs(p.z) < 0.7 ? 'on the middle line' : p.z > 0 ? 'starboard side' : 'larboard (port) side', along = p.x < -14 ? 'aft' : p.x > 12 ? 'forward' : 'amidships', h = p.y - sheer(p.x);
    if (aloft || tag !== undefined && h > DECK.poop + 1) return h > 11 ? `Aloft, ${Math.round(p.y)} m above the water` : `${along}, ${side}`;
    level ??= LEVELS.reduce((a, l) => (h > DECK[l] - 0.35 ? l : a), 'hold');
    if (p.y < 0 && /^(copper|keel|falseKeel|stem|sternpost|gudgeons|rudder\w*|kneeOfHead)$/.test(id)) return `Under water, ${along}`;
    const r = ROOMS.find((q) => q.deck === level && !q.obj && (q.walls || q.out) && p.x > q.x0 && p.x < q.x1 && p.z > q.z0 && p.z < q.z1);
    const deck = level === 'qd' ? (p.x < QD_FWD ? 'Quarterdeck' : p.x > FC_AFT ? 'Forecastle' : 'Gangway') : level === 'poop' && p.x < POOP_FWD + 1 ? 'Poop' : DECK_NAMES[level] ?? 'Upper works';
    return `${deck}, ${r ? r.name : `${along}, ${side}`}`;
  }
  count({ o, id }) {
    if (!o?.isInstancedMesh || !COUNTED.test(id)) return '';
    let n = 0; this.ship.body.traverse((q) => { if (q.isInstancedMesh && q.name === o.name && !q.userData.section && !q.userData.mark) n += q.count; });
    return n > 1 ? `There are ${n} of this kind in the model.` : '';
  }

  // ---------- Lighting it up ----------
  // Twice over: a clear glow on what can be seen of it, and a faint one through whatever stands before it, so that its whole shape shows.
  // Cut like the thing itself, or it would show where the thing has been taken away.
  paint(o, through) {
    const lim = this.cut.limits.get(o.material) ?? {}, hang = !!o.material.userData?.hang, man = o.material.userData?.man ?? '', key = [lim.rig, lim.shell, lim.people, hang, through].map(Number).join() + man;
    if (this.paints[key]) return this.paints[key];
    const m = new THREE.MeshBasicMaterial({ color: '#ffb52e', transparent: true, opacity: through ? 0.13 : 0.42, depthWrite: false, depthTest: !through, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, toneMapped: false });
    if (hang) m.onBeforeCompile = (sh) => swayed(sh); if (man) m.onBeforeCompile = (sh) => bendy(sh, man); // (a man glows in the pose he holds)
    m.customProgramCacheKey = () => `mark${hang ? '-hang' : ''}${man}`;
    if (this.cut.limits.has(o.material)) { this.cut.inject(m, lim.rig, lim.shell); m.alphaToCoverage = false; }
    return (this.paints[key] = m);
  }

  light(hit) {
    const { o, q, seg } = hit; if (!o?.geometry || (hit.wall && !hit.members) || /^(side|copper|innerPlanking|bulwark|stern$)/.test(hit.id) || o.name.startsWith('deck_')) return; // (a whole side or deck lit up says nothing)
    const g = new THREE.Group(); g.userData.mark = true;
    let geo = o.geometry, list = [null];
    if (hit.members) { const B = bodies(geo), want = new Set(hit.members()), I = geo.index?.array, idx = []; for (let t = 0; t < B.of.length; t++) if (want.has(B.of[t])) for (let k = 0; k < 3; k++) idx.push(I ? I[t * 3 + k] : t * 3 + k); const c = new THREE.BufferGeometry(); for (const [n, a] of Object.entries(geo.attributes)) c.setAttribute(n, a); c.setIndex(idx); geo = c; this.own = c; }
    if (seg !== undefined) { // the whole run of that rope: the pieces that join end to end
      const S = o.userData.ropes.segs, join = (a, b) => a && b && a[2] === b[2] && (a[1].distanceTo(b[0]) < 0.02 || a[0].distanceTo(b[1]) < 0.02);
      let a = seg, b = seg; while (join(S[a - 1], S[a])) a--; while (join(S[b], S[b + 1])) b++;
      list = S.slice(a, b + 1).map((s, i) => a + i);
    }
    const geos = [geo];
    if (geo.attributes.aRow) geos.splice(0, 1, ...(o.userData.mates ?? [o]).map((q) => { const c = new THREE.BufferGeometry(); for (const [n, a] of Object.entries(q.geometry.attributes)) c.setAttribute(n, a); c.setIndex(q.geometry.index); c.setAttribute('aRow', new THREE.InstancedBufferAttribute(new Float32Array([geo.attributes.aRow.getX(hit.q?.instanceId ?? 0)]), 1)); return c; })); // that one man, head and all
    for (const geo of geos) for (const through of [true, false]) {
      const m = o.isInstancedMesh ? new THREE.InstancedMesh(geo, this.paint(o, through), list.length) : new THREE.Mesh(geo, this.paint(o, through));
      m.userData.mark = m.userData.noAO = true; m.frustumCulled = false; m.renderOrder = 900; m.castShadow = m.receiveShadow = false; m.raycast = () => {}; g.add(m);
    }
    o.add(g); this.mark = { g, o, list, seg, tag: hit.tag, instance: q?.instanceId }; this.update();
  }
  dim() { if (!this.mark) return; this.mark.g.removeFromParent(); for (const m of this.mark.g.children) m.dispose?.(); this.own?.dispose(); this.own = null; this.mark = null; }

  // Each frame: what moves keeps its glow.
  update() {
    const k = this.mark; if (!k) return;
    const m = new THREE.Matrix4(), s = new THREE.Matrix4();
    if (k.seg !== undefined) {
      const S = k.o.userData.ropes.segs; if (k.list.some((i) => S[i]?.[2] !== k.tag)) { this.dim(); return; } // (it has been laid anew, or taken in)
      for (const c of k.g.children) { k.list.forEach((i, n) => { const fat = 1 + 0.03 / S[i][3]; k.o.getMatrixAt(S[i].at, m); c.setMatrixAt(n, m.multiply(s.makeScale(fat, 1, fat))); }); c.instanceMatrix.needsUpdate = true; }
    } else if (k.o.isInstancedMesh) { if (k.instance >= k.o.count) { this.dim(); return; } k.o.getMatrixAt(k.instance, m); for (const c of k.g.children) { c.setMatrixAt(0, m); c.instanceMatrix.needsUpdate = true; } } else if (!this.own) for (const c of k.g.children) c.geometry = k.o.geometry; // (the cable is made anew as it runs out)
  }
}
