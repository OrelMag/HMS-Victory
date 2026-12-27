// The ship's company. Every man aboard is on this roll: he has a berth of his own, a mess, his turns of duty round the clock
// and a station in action. The places come from the layout (stock.js, touches.js: every m_ figure put there is a post to be
// manned, every seat at a mess table a seat, every hammock and cot a berth); this file says who is where at what hour, walks
// them there, and draws them at it.
import * as THREE from 'three';
import { model, hasModel, surface, men as bodies, DETAIL } from './models.js';
import { rows, looks, without, ZONE } from './skin.js';
import { POOP_FWD, deckY, halfBreadth } from './config.js';
import { floor, headroom, present } from './stage.js';
import { obstacles } from './obstacles.js';
import { rng } from './textures.js';
import { JACKETS, SHIRTS } from './stock.js';
import { Climb } from './climb.js';
import { Paths } from './paths.js';
import { pose, poseOf, isPose, STAND, mix, walking, stoop, joints, fromJoints, still, pace, work, draw, tool, tips, mirror, N } from './pose.js';
import { Leads } from './leads.js';
import { company, title, division } from './company.js';

const LEVELS = ['hold', 'orlop', 'lower', 'middle', 'upper', 'qd', 'poop'], OPEN = new Set(['qd', 'poop']);
export const DECK_WORDS = { hold: 'in the hold', orlop: 'on the orlop', lower: 'on the lower deck', middle: 'on the middle deck', upper: 'on the upper deck', qd: 'on the quarterdeck or forecastle', poop: 'on the poop' };

// The ship's day. sleep: hammocks are down. In the forenoon and afternoon the men take turns at the work; meals are in two sittings.
export const DAY = [
  { from: 0, name: 'Middle watch', sleep: true }, { from: 4, name: 'Morning watch', sleep: true }, { from: 6, name: 'Up hammocks; decks washed' }, { from: 8, name: 'Breakfast', eat: true },
  { from: 9, name: 'Forenoon work' }, { from: 10.5, name: 'Forenoon work, second turn' }, { from: 12, name: 'Dinner and grog, first sitting', eat: true }, { from: 13, name: 'Dinner, second sitting', eat: true },
  { from: 14, name: 'Afternoon work' }, { from: 16, name: 'Supper and grog, first dog watch', eat: true }, { from: 18, name: 'Last dog watch: music and dancing' }, { from: 20, name: 'First watch: lights out', sleep: true },
];
export const BATTLE = DAY.length;
export const periodAt = (h) => { let k = 0; DAY.forEach((p, i) => { if (h >= p.from) k = i; }); return k; };
export const isNight = (h) => h < 6 || h >= 20;
export const lightAt = (h) => (isNight(h) ? 'night' : h < 7 || h >= 18 ? 'dusk' : 'day');

const KINDS = ['hand', 'marine', 'boy', 'officer', 'captain', 'admiral', 'mid', 'surgeon', 'purser', 'cook', 'artisan']; // (what each is called: company.js)
const GROUP = { sailor: 'hand', bare: 'hand', cap: 'hand', gun: 'hand' };
const JOBS = [[/m_helm/, 'at the wheel'], [/lookout/, 'on lookout'], [/m_marine_fire/, 'firing over the rail'], [/m_marine$/, 'on sentry duty'], [/marine_rest/, 'standing easy'], [/haul/, 'hauling on a rope'], [/scrub/, 'holystoning the deck'], [/swab/, 'swabbing the deck'], [/carry_cask/, 'shifting casks'], [/carry_sack/, 'carrying sacks'], [/carry_bucket/, 'fetching water'], [/basket/, 'fetching provisions'], [/m_coil/, 'coiling down ropes'], [/m_saw/, 'sawing plank'], [/m_plane/, 'planing at the bench'], [/m_hammer/, 'driving hoops onto a cask'], [/m_adze/, 'hewing a spar with the adze'], [/m_shave/, 'being shaved'], [/m_cook/, 'cooking in the galley'], [/m_barber/, 'barbering'], [/m_purser/, "at the purser's books"], [/m_surgeon/, 'tending the sick'],
  [/sit_eat/, 'eating at his mess table'], [/sit_drink/, 'drinking his grog'], [/sit_cards/, 'playing cards'], [/sit_sew/, 'mending clothes and canvas'], [/sit_fiddle/, 'playing the fiddle'], [/sit_talk/, 'yarning at his mess table'], [/dance/, 'dancing a hornpipe'], [/sit_deck/, 'picking oakum'], [/chess/, 'at chess'], [/m_ram/, 'standing by with the rammer'], [/m_lanyard/, 'captain of his gun'], [/m_tackle/, 'on the gun tackles'], [/m_shot/, 'handing shot'], [/m_spike/, 'training a gun with a handspike'], [/m_boy/, 'bringing up powder'], [/glass/, 'watching the horizon with a glass'], [/write/, 'writing at his desk'], [/officer_sit|mid_sit/, 'at table'], [/m_mid$/, 'taking a sight'], [/captain/, 'in command on the quarterdeck'], [/nelson/, 'walking the deck'], [/m_officer/, 'on duty'], [/operated|wounded/, 'wounded, in the cockpit'], [/patient/, 'sick, in the sick berth'], [/aloft/, 'aloft'], [/rail|pipe|arms|talk|stand|hips|point/, 'standing by for a call']];
const HELM_GRIP = [72, 36].map((d) => d * Math.PI / 180); // the spokes a helmsman stands to (m_helm in blender/libs/people.py), from the top of the wheel, when that is amidships
export const jobWords = (n) => (JOBS.find(([re]) => re.test(n)) ?? [0, 'about his work'])[1];

const WHOLE = /^m_(wounded|operated|patient)$/; // these are drawn in one piece
const GUARD = /^m_(marine|helm|lookout|officer_glass)$/, LOUNGE = /^m_(arms|talk|stand|rail|sit_deck|point|pipe|mid)$/;
const WASH = 2, WORKING = [4, 5, 8]; // parts of the day
const active = (p, k) => (p.state === 'wash' ? k === WASH : k === WASH && ['hand', 'artisan'].includes(p.group) && !GUARD.test(p.name) && !p.sick && !p.aloft && !/swab|scrub|bucket/.test(p.name) ? false : (k === 3 || k === 9) && p.group === 'artisan' ? false : k === BATTLE ? p.state === 'battle' || p.state === 'all' : p.state !== 'battle' && (!DAY[k].sleep || GUARD.test(p.name) || p.sick || p.name === 'm_aloft1' || (OPEN.has(p.level) && LOUNGE.test(p.name))));
const BEAT = /^m_(carry_\w+|basket)$/; // he walks to and fro with it
const WALKERS = { qd: 5, poop: 2, upper: 5, middle: 4, lower: 4, orlop: 2, hold: 1 }, ROUNDS = { qd: 2, upper: 1, middle: 1, lower: 1, orlop: 1 };
const EAT = ['m_sit_eat', 'm_sit_drink', 'm_sit_eat', 'm_sit_talk'], REST = [['m_sit_talk', 'm_sit_drink', 'm_sit_talk'], ['m_sit_cards', 'm_sit_cards', 'm_sit_talk'], ['m_sit_talk', 'm_sit_drink', 'm_sit_talk'], ['m_sit_sew', 'm_sit_talk', 'm_sit_sew']];
const MEND = ['m_sit_sew', 'm_sit_sew', 'm_sit_talk'];
// What is idling and not work, however he may be placed.
export const IDLE = /m_(talk|arms|stand|rail|pipe|point|hips|dance|barber|shave|marine_rest|mid_sit|officer_sit|officer_chess\w*|chess\w*|sit_(talk|drink|cards|fiddle|eat))$/;
const HATS = new Set(['sailor', 'marine', 'officer', 'captain', 'admiral', 'mid']);

// ---------- The roll ----------
export function muster(posts, seats, berths) {
  const r = rng(1758), men = [], group = (n) => (n.sick || WHOLE.test(n.name) || n.aloft ? 'hand' : /^m_(boy|sit_deck)$/.test(n.name) ? 'boy' : GROUP[poseOf(n.name).kit] ?? poseOf(n.name).kit);
  for (const p of posts) p.group = group(p);
  const count = (g, k) => posts.filter((p) => p.group === g && active(p, k)).length, cots = berths.filter((b) => b.cot && b.cot !== 'sick'), hams = berths.filter((b) => !b.cot);
  const size = {}; for (const g of KINDS) size[g] = count(g, BATTLE);
  Object.assign(size, { captain: 1, admiral: 1, purser: 1, surgeon: 2, cook: 2, mid: Math.max(6, size.mid), artisan: Math.max(...DAY.map((_, k) => count('artisan', k))), marine: size.marine + 2 });
  // Officers: a cot apiece. The admiral has the great cabin's; the captain that under the poop; the surgeons and the purser theirs on the orlop and below.
  const nelson = cots.find((b) => b.cot === 'admiral'), rest = cots.filter((b) => b !== nelson), hardy = rest.filter((b) => b.level === 'qd').sort((a, b) => a.x - b.x)[0], orlop = rest.filter((b) => b.level === 'orlop');
  const mine = rest.filter((b) => b !== hardy && !orlop.slice(0, 3).includes(b)); size.officer = mine.length;
  const own = { admiral: [nelson], captain: [hardy], surgeon: orlop.slice(0, 2), purser: orlop.slice(2, 3), officer: mine };
  for (const [g, n] of Object.entries(size)) for (let i = 0; i < n; i++) {
    const kit = g === 'hand' ? ['sailor', 'bare', 'sailor', 'cap', 'bare', 'sailor', 'cap'][Math.floor(r() * 7)] : g === 'boy' ? 'bare' : g;
    men.push({ id: men.length, no: i + 1, group: g, kit, s: g === 'boy' ? 0.82 : 0.965 + r() * 0.05, color: (kit === 'sailor' ? JACKETS : SHIRTS)[Math.floor(r() * 8)], berth: own[g]?.[i] ?? null, t: r() * 90, watch: i % 2 ? 'larboard' : 'starboard', plan: [], spare: r() });
  }
  // The boatswain and his two mates have no post of their own to be counted by: they go about where the work is.
  for (let i = 0; i < 3; i++) men.push({ id: men.length, no: size.hand + i + 1, group: 'hand', kit: 'sailor', s: 0.98 + r() * 0.03, color: JACKETS[i], berth: null, t: r() * 90, watch: i % 2 ? 'larboard' : 'starboard', plan: [], spare: r(), about: true });
  // Midshipmen sling theirs in the cockpit, marines and boys on the middle deck, the rest where there is room: all of one mess together.
  const pool = { orlop: hams.filter((b) => b.level === 'orlop'), middle: hams.filter((b) => b.level === 'middle'), any: hams.filter((b) => b.level === 'lower' || b.level === 'upper') };
  for (const m of men) if (!m.berth) { const [a, b] = m.group === 'mid' ? ['orlop', 'middle'] : m.group === 'marine' || m.group === 'boy' ? ['middle', 'any'] : ['any', 'middle']; m.berth = pool[a].shift() ?? pool[b].shift() ?? pool.orlop.shift() ?? pool.any.shift() ?? null; if (m.berth) m.berth.man = m; }
  for (const m of men) if (m.berth) m.berth.man = m;
  // Messes: so many to a table, shared out over them all, marines by themselves aft.
  const tables = [...new Set(seats.map((s) => s.table))].map((t, i) => ({ no: i + 1, seats: seats.filter((s) => s.table === t), men: [] })), messed = men.filter((m) => ['marine', 'boy', 'hand', 'artisan', 'cook'].includes(m.group));
  const deck = (t) => LEVELS.indexOf(t.seats[0].level), byBerth = (m) => LEVELS.indexOf(m.berth?.level ?? 'lower'); tables.sort((a, b) => deck(a) - deck(b)); tables.forEach((t, i) => { t.no = i + 1; });
  const order = [...messed].sort((a, b) => byBerth(a) - byBerth(b) || (a.group < b.group ? -1 : a.group > b.group ? 1 : a.id - b.id));
  order.forEach((m, i) => { const t = tables[Math.min(tables.length - 1, Math.floor(i * tables.length / order.length))]; m.mess = t; m.chair = t.men.length; t.men.push(m); });
  plans(men, posts, seats, tables, r); share(men);
  return { men, tables, ...company(men) };
}

// Who is where in each part of the day, and in action. A plan is { post } or { seat, name } or { berth } or { walk: deck }.
function plans(men, posts, seats, tables, r) {
  const turn = {}; // each kind of man takes his turns in order, so that all come to it alike
  const lines = Object.fromEntries(KINDS.map((g) => [g, men.filter((m) => m.group === g).sort((a, b) => !!a.about - !!b.about || (a.chair ?? 0) - (b.chair ?? 0) || a.id - b.id)]));
  const sick = posts.filter((p) => p.sick); sick.forEach((p, i) => { const l = lines.hand.filter((q) => !q.about), m = l[l.length - 1 - i]; m.sick = p; });
  for (let k = 0; k <= BATTLE; k++) {
    const busy = new Set(), on = (m, p) => { m.plan[k] = p; busy.add(m); };
    for (const m of men) if (m.sick && k !== BATTLE) on(m, { post: m.sick });
    for (const [g, line] of Object.entries(lines)) {
      let need = posts.filter((p) => p.group === g && !p.sick && active(p, k)); const n = line.length; if (!n) continue;
      if (need.length > n) { const a = need.filter((p) => GUARD.test(p.name)), b = need.filter((p) => !a.includes(p)); need = [...a, ...b.map((_, i) => b[(i + k * 5) % b.length])]; }
      // The watch on deck finds the men, as far as it goes: starboard and larboard turn about.
      const watch = k % 2 ? 'starboard' : 'larboard', key = `${g}${watch}`, duty = k === BATTLE ? line : [...line.filter((m) => m.watch === watch), ...line.filter((m) => m.watch !== watch)], own = k === BATTLE ? n : line.filter((m) => m.watch === watch).length;
      let c = k === BATTLE ? 0 : turn[key] ?? 0;
      for (const p of need) { let m = null; for (let i = 0; i < own && !m; i++, c++) if (!busy.has(duty[c % own])) m = duty[c % own]; m ??= duty.find((q) => !busy.has(q)); if (!m) break; on(m, { post: p }); }
      if (k !== BATTLE) turn[key] = c;
    }
    if (k !== BATTLE && DAY[k].sleep) {
      // A few go the rounds with a lantern's worth of moonlight; the rest turn in.
      let c = turn.rounds ?? 0; for (const [deck, n] of Object.entries(ROUNDS)) for (let i = 0; i < n; i++) { const L = lines.hand.filter((m) => (m.watch === 'starboard') === !!(k % 2)); let j = 0; while (j++ < L.length && busy.has(L[c % L.length])) c++; on(L[c++ % L.length], { walk: deck }); } turn.rounds = c + 11;
      for (const m of men) if (!busy.has(m)) on(m, m.berth ? { berth: m.berth } : { walk: 'lower' });
      continue;
    }
    if (k !== BATTLE) {
      const left = lines.hand.filter((m) => !busy.has(m)); let c = turn.stroll ?? 0;
      for (const [deck, n] of Object.entries(WALKERS)) for (let i = 0; i < n && left.length; i++) { const m = left.splice(c++ * 7 % left.length, 1)[0]; on(m, { walk: deck }); } turn.stroll = c;
      const taken = new Set(), sit = (m, s, t) => { taken.add(s); const names = DAY[k].eat ? EAT : WORKING.includes(k) ? MEND : REST[s.v]; on(m, { seat: s, name: names[Math.floor(r() * names.length)], at: t.no }); };
      for (const t of tables) { let i = 0; for (const m of t.men) if (!busy.has(m) && i < t.seats.length) sit(m, t.seats[i++], t); }
      // No room at his own table: he sits down with the next mess that has.
      for (const m of men) if (!busy.has(m) && m.mess) { const t = [...tables].sort((a, b) => Math.abs(a.no - m.mess.no) - Math.abs(b.no - m.mess.no)).find((q) => q.seats.some((s) => !taken.has(s))); if (t) sit(m, t.seats.find((s) => !taken.has(s)), t); }
    }
    for (const m of men) if (!busy.has(m)) on(m, { walk: ['officer', 'captain', 'admiral', 'mid', 'marine'].includes(m.group) ? 'qd' : m.group === 'surgeon' ? 'orlop' : 'upper' });
  }
}

// Nobody is left without work: a man who drew no turn by day changes places, once, with one who drew several.
export const works = (q) => q && !q.walk && !q.berth && !IDLE.test(q.name ?? q.post.name), turns = (m) => [WASH, ...WORKING].reduce((n, k) => n + (works(m.plan[k]) ? 1 : 0), 0);
export const meals = (m) => DAY.reduce((n, d, k) => n + (d.eat && m.plan[k].seat ? 1 : 0), 0);
function share(men) {
  for (const m of men) if (!m.sick && !turns(m)) { const k = WORKING.find((j) => m.plan[j].seat); if (k) m.plan[k].name = 'm_sit_sew'; }
  for (const m of men) if (!m.sick && !turns(m)) for (const k of [4, 5, 8, 2]) { const n = men.find((q) => q.group === m.group && !q.sick && works(q.plan[k]) && turns(q) > 1); if (n) { [m.plan[k], n.plan[k]] = [n.plan[k], m.plan[k]]; break; } }
  // ...nor without his dinner.
  for (const m of men) if (m.mess && !m.sick && !meals(m)) for (const k of [6, 7, 9, 3]) { if (m.plan[k].post && turns(m) < 2) continue; const n = men.find((q) => q.group === m.group && q.plan[k].seat && meals(q) > 1); if (n) { [m.plan[k], n.plan[k]] = [n.plan[k], m.plan[k]]; break; } }
}

// ---------- Drawing: every kit is one body and one head, drawn for each man who wears it and bent by his own bones (skin.js) ----------
// The cut asks where the man stands, not where his hand is (cutaway.js): aMan.
function batch(name, cap, parent) {
  const src = model(name).geo, g = new THREE.BufferGeometry(); for (const [k, a] of Object.entries(src.attributes)) g.setAttribute(k, a);
  g.setIndex(src.index); g.boundingBox = src.boundingBox; g.boundingSphere = src.boundingSphere; g.name = src.name;
  const man = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3), 3); man.setUsage(THREE.DynamicDrawUsage); g.setAttribute('aMan', man);
  const m = new THREE.InstancedMesh(g, surface('crew'), cap); m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3); m.instanceColor.setUsage(THREE.DynamicDrawUsage);
  m.name = name; m.count = 0; m.frustumCulled = false; m.castShadow = m.receiveShadow = true; m.userData.who = new Int16Array(cap); parent.add(m); return m;
}

const turnTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), smooth = (k) => k * k * (3 - 2 * k);

export class Crew {
  constructor(parent, map, stock) {
    this.map = map; this.stock = stock; this.paths = new Paths(map); this.r = rng(74);
    const { posts, seats, berths } = stock; Object.assign(this, { posts, seats, berths }, muster(posts, seats, berths));
    this.group = new THREE.Group(); this.group.name = 'crew'; parent.add(this.group);
    const kits = {}; for (const m of this.men) { kits[m.kit] = (kits[m.kit] ?? 0) + 1; if (m.group === 'hand') kits.gun = (kits.gun ?? 0) + 1; }
    this.kits = Object.fromEntries(Object.entries(kits).map(([k, n]) => [k, DETAIL.map((_, step) => bodies(k, n, 'man', step))]));
    for (const k of Object.values(this.kits).flat()) this.group.add(k.body, k.head); for (const m of this.men) m.looks = {};
    const held = {}; for (const p of posts) held[p.name] = (held[p.name] ?? 0) + 1; for (const n of ['m_sit_eat', 'm_sit_drink', 'm_sit_cards', 'm_sit_sew']) held[n] = (held[n] ?? 0) + seats.length;
    this.tools = Object.fromEntries(Object.entries(held).filter(([n]) => isPose(n) && hasModel(n)).map(([n, c]) => [n, batch(n, Math.min(c, this.men.length), this.group)]));
    // Those who lie: in their hammocks, in cots, on pallets. A hammock whose man is up hangs empty.
    this.lying = Object.fromEntries(['m_hammock', 'm_hammock_low', 'hammock_empty', 'hammock_low_empty', 'm_patient', 'm_wounded', 'm_operated'].map((n) => { const m = batch(n, berths.length + 12, this.group); m.material = surface(/hammock/.test(n) ? 'sling' : n === 'm_patient' ? 'hang' : 'alive'); return [n, m]; }));
    this.J = joints(); this.P = new Float32Array(N); this.Q = new Float32Array(N); this.T = still(); this.root = new THREE.Matrix4();
    for (const m of this.men) Object.assign(m, { level: 'qd', x: 0, z: 0, y: 0, ry: 0, hold: null, go: null, k: 1, from: new Float32Array(N), phase: this.r() * 6, amp: 0, speed: 0.8 + this.r() * 0.35 });
    this.slot = -1; this.now = 0; this.aloft = new Set(); this.leads = new Leads(parent, posts);
  }

  slotFor(hour, cleared) { return cleared ? BATTLE : periodAt(hour); }

  // What a man on foot goes round, besides what is on the walk map.
  around() {
    const when = this.stock.when ?? { cleared: false, night: false, riding: true }, shapes = Object.fromEntries(LEVELS.map((l) => [l, []]));
    for (const b of this.stock.hung) if (present(b.state, when)) shapes[b.level].push(b);
    for (const p of this.posts) if (active(p, this.slot) && !p.aloft && !p.sick) { shapes[p.level].push({ cx: p.x, cz: p.z, hx: 0.12, hz: 0.12, c: 1, s: 0, room: 0.26 }); if (p.name === 'm_ram') { const c = Math.cos(p.ry), s = -Math.sin(p.ry), L = Math.hypot(1, 0.22); shapes[p.level].push({ cx: p.x + 0.5 * c - 0.16 * s, cz: p.z + 0.5 * s + 0.16 * c, hx: 1.1, hz: 0.1, c: (c + 0.22 * s) / L, s: (s - 0.22 * c) / L, room: 0.26 }); /* his rammer, aslant */ } }
    if (DAY[this.slot]?.sleep) for (const b of this.berths) if (b.man && !b.cot) shapes[b.level].push({ cx: b.x, cz: b.z, hx: 1.1, hz: 0.26, c: 1, s: 0 });
    if (this.slot === BATTLE) for (const o of Object.entries(obstacles())) for (const b of o[1].fixed) if (b.gun) shapes[o[0]].push(b);
    this.paths.extra = { shapes, key: `${this.slot}${when.cleared}${when.night}${when.riding}` };
  }

  // Everybody at once where he should be.
  settle(slot = this.slot) { this.slot = slot; this.around(); for (const m of this.men) m.placed = false; for (const m of [...this.men].sort((a, b) => !!a.plan[slot].walk - !!b.plan[slot].walk)) this.set(m, m.plan[slot]); this.beats(); }
  set(m, plan) {
    m.task = plan; m.go = m.to = m.load = null; m.k = 1; m.wait = this.r() * 3; m.amp = 0; m.climb = null;
    const p = plan.post ?? plan.seat ?? plan.berth;
    if (plan.walk) { m.home = plan.walk; m.level = plan.walk; this.place(m); m.hold = null; } else this.stand(m, plan, p);
  }
  stand(m, plan, p) { m.level = p.level; m.x = p.x; m.y = p.y; m.z = p.z; m.ry = p.ry; m.hold = plan.berth ? { berth: p } : { name: plan.name ?? p.name, p, seat: !!plan.seat }; m.placed = true; }
  // A place to stop: not in a doorway or at a ladder, nor on another man's toes.
  mayStop(m, x, z) { return !(m.beat && this.slot === BATTLE && (x < m.beat[0] || x > m.beat[1])) && !(m.level === 'hold' && Math.abs(z) > 1) && !(m.level === 'lower' && x < -23.5 && Math.abs(z) < 0.8) && !(m.level === 'qd' && x > 24 && Math.abs(z) > 3.2) && !(OPEN.has(m.level) && (Math.abs(z) > halfBreadth(x, deckY(m.level, x) + 1) - 1.0 || Math.abs(x - 15.5) < 0.8 || Math.abs(x - 1.3) < 0.8)) && [[0.28, 0], [-0.28, 0], [0, 0.28], [0, -0.28]].every(([a, b]) => this.paths.free(m.level, x + a, z + b)) && !this.paths.extra.shapes[m.level].some((b) => b.soft && Math.hypot(b.cx - x, b.cz - z) < 0.5) && !obstacles()[m.level].keep.some((b) => { const dx = x - b.cx, dz = z - b.cz; return Math.abs(dx * b.c + dz * b.s) < b.hx + 0.3 && Math.abs(-dx * b.s + dz * b.c) < b.hz + 0.3; }) && !this.men.some((q) => q !== m && q.placed && q.level === m.level && (Math.hypot(q.x - x, q.z - z) < 0.85 || (q.to && Math.hypot(q.to.x - x, q.to.z - z) < 0.85))); }
  place(m) {
    for (let k = 0; k < 500; k++) { const x = -26 + this.r() * 51, z = (this.r() - 0.5) * 12; if (this.paths.free(m.level, x, z) && this.paths.near(m.level, x, z, 0) /* (not where he is shut in) */ && this.paths.clear(m.level, x - (k < 250 ? 0.5 : 0), z, x + (k < 250 ? 0.5 : 0), z) && this.mayStop(m, x, z)) { m.x = x; m.z = z; m.y = floor(m.level, x, z); m.ry = this.r() * 6; m.placed = true; return; } }
    m.placed = false;
  }
  // Men with a load walk to and fro with it by their post.
  beats() { for (const m of this.men) if (m.hold?.p && BEAT.test(m.hold.name)) this.loaded(m); }
  loaded(m) {
    const a = this.paths.near(m.level, m.x, m.z, 1.2), name = m.hold.name; if (!a) return;
    const at = { ...a }; let b = null; for (let i = 0; i < 40 && !b; i++) { const q = this.r() * 6.28, d = 1.6 + this.r() * 2.6, x = a.x + Math.cos(q) * d, z = a.z + Math.sin(q) * d; if (this.paths.clear(m.level, a.x, a.z, x, z) && this.mayStop(m, x, z)) b = { x, z }; }
    if (b) { m.hold = null; m.load = { name, ends: [b, at], i: 0 }; m.x = a.x; m.z = a.z; m.y = floor(m.level, a.x, a.z); }
  }

  // Topmen on a yard are men of the watch, for as long as its sail is in hand.
  setAloft(n) {
    if (this.aloft.size === n) return;
    for (const m of this.aloft) if (this.aloft.size > n) this.aloft.delete(m);
    for (const m of this.men) if (this.aloft.size < n && m.group === 'hand' && !m.sick && !m.task?.post && !m.go) this.aloft.add(m);
  }

  busy(i, but) { const p = this.map.portals[i], S = this.sailor; return this.men.some((m) => m !== but && (m.climb?.i === i || (m.go && m.go.next === i))) || (!!S && (S.climb?.f === p || [[p.lo, p.foot], [p.hi, p.top]].some(([l, e]) => S.level === l && Math.hypot(S.x - e.x, S.z - e.z) < 1.5))); }

  // May he set foot on ladder i? Men follow one another, five treads apart, all one way; after four, those who wait at the other end have their turn.
  mayClimb(i, up, m) {
    const p = this.map.portals[i], S = this.sailor, f = (this.flow ??= {})[i]; if (S && (S.climb?.f === p || [[p.lo, p.foot], [p.hi, p.top]].some(([l, e]) => S.level === l && Math.hypot(S.x - e.x, S.z - e.z) < 1.5))) return false;
    for (const q of this.men) if (q.climb?.i === i && (q.climb.c.up !== up || Math.abs(q.climb.c.b - (up ? -1 : q.climb.c.steps.length - 1)) < 6)) return false;
    return !(f && f.up === up && f.n >= 4 && this.men.some((q) => q !== m && q.go && !q.climb && [q.go.legs[q.go.i], q.go.legs[q.go.i + 1]].some((l) => l?.portal === i && l.up !== up) && this.atLadder(q, i, !up)));
  }
  atLadder(q, i, up) { const p = this.map.portals[i], e = up ? p.foot : p.top; return q.level === (up ? p.lo : p.hi) && Math.hypot(q.x - e.x, q.z - e.z) < 1.2; }
  mount(m, i, up) { const f = (this.flow ??= {})[i]; this.flow[i] = f?.up === up ? { up, n: f.n + 1 } : { up, n: 1 }; const p = this.map.portals[i]; m.climb = { i, c: new Climb(p, up, { x: m.x, y: floor(m.level, m.x, m.z), z: m.z }), to: up ? p.hi : p.lo }; m.climb.c.t = 1; }

  // On his way to a new task: out from where he is, along the deck and the ladders, and in to his place.
  // Returns false if he had better wait: there is a line at a ladder on his way.
  leave(m, plan, seen, call = {}) {
    if (call.legs && this.crowded(call.legs)) return false;
    const p = plan.post ?? plan.seat ?? plan.berth, target = p ?? { level: plan.walk, x: null };
    if (!seen(m.level) && !seen(target.level)) return this.set(m, plan);
    if (target.x === null) { const was = { level: m.level, x: m.x, z: m.z, y: m.y, ry: m.ry, placed: m.placed }; m.level = plan.walk; this.place(m); target.x = m.x; target.z = m.z; const ok = m.placed; Object.assign(m, was); if (!ok) return this.set(m, plan); }
    const a = this.paths.near(m.level, m.x, m.z, 2.6), b = this.paths.near(target.level, target.x, target.z, 2.6), legs = a && b ? this.paths.route(m.level, a, target.level, b, (i) => this.men.reduce((n, q) => n + (q.go && q.go.legs.some((l, j) => j >= q.go.i && l.portal === i) ? 4 : 0), 0)) : null;
    if (!legs) return this.set(m, plan);
    if (this.crowded(legs)) { call.legs = legs; return false; }
    this.freeze(m); m.task = plan; m.load = null; m.hold = null; m.to = null; /* (nor does he later take a ladder he had in mind on another deck) */ m.go = { out: a, legs, i: 0, j: 0, k: 0, x0: m.x, y0: m.y, z0: m.z, next: legs.find((l) => l.portal != null)?.portal ?? -1, plan, p, since: 0 };
    m.go.next = -1; m.k = 0;
  }
  crowded(legs) { let first = true; return legs.some((l) => { if (l.portal == null) return false; const far = first ? 1 : 9, most = first ? 8 : 16; first = false; return this.men.reduce((n, q) => n + (q.go && q.go.legs.some((k, j) => j >= q.go.i && j <= q.go.i + far && k.portal === l.portal && k.up === l.up) ? 1 : 0), 0) >= most; }); }
  freeze(m) { m.from.set(m.last ?? STAND); m.k = 0; }

  walkTo(m, x, z, dt) { // true when he is there
    const dx = x - m.x, dz = z - m.z, d = Math.hypot(dx, dz); if (d < 0.06) return true;
    if (m.go && !(m.squeeze > 0 && (m.squeeze -= dt) > 0)) { // he does not walk into the back of the man before him (but if they all wait for each other, he squeezes by)
      const c = Math.cos(m.ry), s = -Math.sin(m.ry); for (const q of this.men) if (q !== m && q.was && q.go && !q.climb && q.level === m.level) { const u = q.x - m.x, v = q.z - m.z, a = u * c + v * s; if (Math.abs(u) < 0.55 && Math.abs(v) < 0.55 && Math.cos(q.ry - m.ry) > 0.3 && Math.hypot(u, v) < 0.55 && (a > 0.02 || (a > -0.02 && q.id < m.id))) { if ((m.balk = (m.balk ?? 0) + dt) > 3) { m.balk = 0; m.squeeze = 1.2; } return false; } }
      m.balk = 0;
    }
    const st = Math.min(d, m.speed * (m.go ? 1.35 : 1) * dt), turn = turnTo(m.ry, Math.atan2(-dz, dx)); m.ry += turn * Math.min(1, dt * 6);
    if (Math.abs(turn) < 0.9) { m.x += dx / d * st; m.z += dz / d * st; m.moving = true; m.gone = (m.gone ?? 0) + st; } m.y = floor(m.level, m.x, m.z); return false;
  }

  // Bound for a ladder he keeps his place in the line: behind whoever is nearer to it, and a pace off while somebody is on it.
  queues(m, next) {
    if (next?.portal == null) return false;
    const i = next.portal, p = this.map.portals[i], e = next.up ? p.foot : p.top, d = Math.hypot(m.x - e.x, m.z - e.z); if (d > 9) return false;
    const same = (q) => { const g = q.go; if (!g || q.climb || q.level !== m.level) return false; const a = g.legs[g.i], b = g.legs[g.i + 1]; return (a?.portal === i && a.up === next.up) || (a?.pts && b?.portal === i && b.up === next.up); };
    for (const q of this.men) if (q !== m && same(q)) { const f = Math.hypot(q.x - e.x, q.z - e.z); if ((f < d - 1e-4 || (Math.abs(f - d) <= 1e-4 && q.id < m.id)) && Math.hypot(q.x - m.x, q.z - m.z) < 0.62) return true; }
    return d < 0.85 && !this.mayClimb(i, next.up, m);
  }

  // Waiting, men make room for each other.
  standOff(m, dt) {
    for (const q of this.men) if (q !== m && q.go && !q.climb && q.level === m.level) { let u = m.x - q.x, v = m.z - q.z, d = Math.hypot(u, v); if (d > 0.5) continue; if (d < 0.01) { u = Math.cos(m.id); v = Math.sin(m.id); d = 1; } const s = dt * 0.7 / d, x = m.x + u * s, z = m.z + v * s; if (this.map.free(m.level, x, z)) { m.x = x; m.z = z; } else if (this.map.free(m.level, m.x + v * s, m.z - u * s)) { m.x += v * s; m.z -= u * s; } }
    m.y = floor(m.level, m.x, m.z);
  }

  // One man, dt later.
  step(m, dt, seen) {
    if (m.strike) return; // (he goes by the clock of strike.js)
    m.was = m.moving; m.moving = false; m.t += dt; if (this.held) return; // everybody keeps out of the way
    m.k = Math.min(1, m.k + dt * 1.6);
    if (m.climb) {
      const C = m.climb, near = this.men.some((q) => q !== m && q.climb?.i === C.i && (q.climb.c.b - C.c.b) * (C.c.up ? 1 : -1) > 0 && Math.abs(q.climb.c.b - C.c.b) < 5.5); // (he does not tread on the man ahead)
      const q = m.climb.c.move(near ? 0 : dt * (m.go ? 1.3 : 0.95), false, this.jointsOf(m), m.ry); m.ry = q.yaw; m.x = q.x; m.y = q.y; m.z = q.z;
      if (m.climb.c.done) { const e = m.climb.c.end; m.level = m.climb.to; m.x = e.x; m.z = e.z; m.y = e.y; m.climb = null; if (m.go) { m.go.i++; m.go.j = 0; } this.freeze(m); m.k = 0.3; }
      return;
    }
    const g = m.go;
    if (g) {
      g.since += dt;
      if (g.since > 240 || (!seen(m.level) && !seen(g.p?.level ?? g.plan.walk))) return this.set(m, g.plan); // out of sight he is simply there
      if (g.k < 1) { g.k = Math.min(1, g.k + dt * 1.5); const k = smooth(g.k); m.x = g.x0 + (g.out.x - g.x0) * k; m.z = g.z0 + (g.out.z - g.z0) * k; m.y = g.y0 + (floor(m.level, g.out.x, g.out.z) - g.y0) * k; return; }
      const leg = g.legs[g.i];
      if (!leg) { // into his place
        if (!g.p) { m.home = g.plan.walk; m.go = null; m.wait = 1; return; }
        g.in ??= { x: m.x, y: m.y, z: m.z, ry: m.ry, k: 0 }; if (!g.in.k) { this.freeze(m); m.hold = g.plan.berth ? null : { name: g.plan.name ?? g.p.name, p: g.p, seat: !!g.plan.seat }; }
        const q = g.in; q.k = Math.min(1, q.k + dt * 1.4); m.k = q.k; const k = smooth(q.k), y1 = g.plan.berth ? floor(g.p.level, g.p.x, g.p.z) : g.p.y; m.x = q.x + (g.p.x - q.x) * k; m.y = q.y + (y1 - q.y) * k; m.z = q.z + (g.p.z - q.z) * k; m.ry = q.ry + turnTo(q.ry, g.p.ry) * k;
        if (q.k >= 1) { const plan = g.plan; m.go = null; this.stand(m, plan, g.p); m.k = 1; if (m.hold.name && BEAT.test(m.hold.name)) this.loaded(m); }
        return;
      }
      if (leg.portal != null) {
        if (this.mayClimb(leg.portal, leg.up, m)) { this.mount(m, leg.portal, leg.up); this.freeze(m); } else this.standOff(m, dt); // (he waits his turn)
        return;
      }
      const q = leg.pts[g.j]; if (!q) { g.i++; g.j = 0; return; }
      if (this.queues(m, g.legs[g.i + 1])) return this.standOff(m, dt);
      if (this.walkTo(m, q.x, q.z, dt)) g.j++;
      return;
    }
    if (m.load) { const e = m.load.ends[m.load.i]; if ((m.wait -= dt) < 0 && this.walkTo(m, e.x, e.z, dt)) { m.load.i ^= 1; m.wait = 2 + this.r() * 4; } return; }
    if (m.hold) return;
    // Walking about: to a spot in plain view, a stop, and now and then up or down a ladder to the next deck.
    if (m.to) { if (this.walkTo(m, m.to.x, m.to.z, dt)) { const { i, up } = m.to; m.to = null; m.wait = 1.5 + this.r() * 5; if (i != null && !this.busy(i, m)) this.mount(m, i, up); } else if (!m.moving && (m.stuck = (m.stuck ?? 0) + dt) > 4) { m.to = null; m.stuck = 0; } return; }
    if ((m.wait -= dt) > 0) return; m.wait = 0.4;
    const way = m.group !== 'marine' && !(m.station && this.slot === BATTLE) && this.r() < 0.1 ? this.ladder(m) : null, a = this.r() * 6.28, d = 1.5 + this.r() * 7, x = m.x + Math.cos(a) * d, z = m.z + Math.sin(a) * d * 0.6;
    m.to = way ?? (this.paths.clear(m.level, m.x, m.z, x, z) && this.mayStop(m, x, z) ? { x, z } : null);
  }
  ladder(m) {
    const home = LEVELS.indexOf(m.home), found = [];
    this.map.portals.forEach((p, i) => { for (const up of [true, false]) { if ((up ? p.lo : p.hi) !== m.level || Math.abs(LEVELS.indexOf(up ? p.hi : p.lo) - home) > 1 || this.busy(i, m) || this.men.some((q) => q.to?.i === i)) continue; const e = up ? p.foot : p.top; if (Math.hypot(e.x - m.x, e.z - m.z) < 9 && this.paths.clear(m.level, m.x, m.z, e.x, e.z)) found.push({ i, up, x: e.x, z: e.z }); } });
    return found[Math.floor(this.r() * found.length)];
  }
  jointsOf(m) { if (this.jointMan !== m) { this.jointMan = m; } return this.J; }

  // hour: 0-24; jump: the clock was put on or back, or she cleared for action: no walking about, everyone is simply there.
  update(dt, { hour, cleared, shown, jump }) {
    const slot = this.slotFor(hour, cleared), first = this.slot < 0; this.shown = shown; this.now += dt; this.dtSeen = dt;
    if (this.version !== this.map.version) { this.version = this.map.version; if (!first) this.around(); for (const m of this.men) if (!first && !this.held && !m.hold && !m.go && !m.climb && m.task?.walk && !this.paths.free(m.level, m.x, m.z)) this.place(m); }
    if (slot !== this.slot && !this.held) {
      if (first || jump || cleared || this.slot === BATTLE) { this.aloft.clear(); this.settle(slot); } else { this.slot = slot; this.around(); this.calls = this.men.filter((m) => m.plan[slot] !== m.task).map((m) => ({ m, at: this.now + m.spare * 15 })); }
    }
    if (this.calls?.length) { // a few men a frame: finding the way takes time
      let n = 4; const t0 = performance.now(); this.calls = this.calls.filter((c) => { if (c.at > this.now || n <= 0 || c.m.climb || performance.now() - t0 > 2.5) return true; const plan = c.m.plan[this.slot]; if (same(plan, c.m.task)) c.m.task = plan; else { const cheap = !!c.legs; if (this.leave(c.m, plan, shown, c) === false) { if (!cheap) n--; c.at = this.now + 0.5 + c.m.spare; return true; } n--; } return false; });
    }
    for (const m of this.men) this.step(m, dt, shown);
    this.render(shown, true);
  }

  visible(m, shown = this.shown) {
    if (m.strike && !m.strike.shown) return false;
    if (this.sailor && m.group === 'captain') return false; // (there is one Captain Hardy, and the visitor is he)
    if (this.below && (m.group === 'admiral' || (m.group === 'purser' && this.below === 'berth'))) return false; // (they are in the midshipmen's berth: stage.js)
    if (!m.placed || this.aloft.has(m) || m.hold?.p?.aloft || !(shown(m.level) || (m.climb && shown(m.climb.to)))) return false;
    if (this.stock.sparse && m.id % 3 === 0 && m.level !== this.stock.whole && m.group === 'hand') return false; // (a slow device)
    return !(this.eye && Math.hypot(this.eye.x - m.x, this.eye.z - m.z) < 0.9 && Math.abs(this.eye.y - m.y - 1) < 1.2); // nobody walks through the visitor's head
  }

  render(shown, cull = false) {
    const all = this.all ??= [...Object.values(this.kits).flat().flatMap((k) => Object.values(k)), ...Object.values(this.tools), ...Object.values(this.lying)];
    for (const m of all) m.count = 0; this.leads.begin(); let row = 0; const B = rows.man;
    let who = null; const c = { r: 1, g: 1, b: 1 }, at = [0, 0, 0];
    const add = (mesh, M) => { const i = mesh.count++; if (i >= mesh.instanceMatrix.count) throw new Error(`more than ${i} of ${mesh.name}`); mesh.instanceMatrix.array.set(M, i * 16); const q = mesh.instanceColor.array, a = mesh.geometry.attributes.aMan?.array; q[i * 3] = c.r; q[i * 3 + 1] = c.g; q[i * 3 + 2] = c.b; if (a) { a[i * 3] = at[0]; a[i * 3 + 1] = at[1]; a[i * 3 + 2] = at[2]; } else mesh.geometry.attributes.aRow.array[i] = row; mesh.userData.who[i] = who; };
    // Hammocks are slung only after dark.
    if (this.slot !== BATTLE && DAY[this.slot].sleep) for (const b of this.berths) if (b.man && !b.cot && shown(b.level)) { const m = b.man, home = !m.go && m.hold?.berth && !this.aloft.has(m); who = m.id; Object.assign(c, m.color); at[0] = b.x; at[1] = b.y - 0.4; at[2] = b.z; add(this.lying[(home ? ['m_hammock', 'm_hammock_low'] : ['hammock_empty', 'hammock_low_empty'])[b.low ? 1 : 0]], b.m.elements); }
    for (const m of this.men) {
      if (!this.visible(m, shown) || (cull && this.aside(m))) continue;
      who = m.id; const h = m.hold; Object.assign(c, m.color);
      if (h?.berth) { if (h.berth.cot) add(this.lying.m_patient, h.berth.lie.elements); continue; }
      if (h && WHOLE.test(h.name)) { add(this.lying[h.name], h.p.m.elements); continue; }
      const dress = this.dress(m), P = this.posed(m), far = this.far(m), kit = this.kits[dress.kit][far < 5 ? 0 : far < 12 ? 1 : far < 26 ? 2 : 3], R = this.root.makeRotationY(m.ry), e = R.elements; for (const i of [0, 1, 2, 4, 5, 6, 8, 9, 10]) e[i] *= m.s;
      e[12] = m.x; e[14] = m.z; e[13] = m.y + (P[1] < 0.7 && h?.seat ? (1 - m.s) * 0.53 : 0); // (a boy's feet do not reach the deck)
      at[0] = m.x; at[1] = m.y + 0.9; at[2] = m.z;
      draw(P, dress, B.data, B.bones(row), far > 12); { const L = m.looks[dress.kit] ??= looks(m.id, dress.kit, m.group), was = L[19]; L[19] = without(L, dress.gone | (P[1] < 0.7 ? ZONE.tails : ZONE.sat)); B.look(row, L); L[19] = was; } add(kit.body, e); add(kit.head, e); row++; this.leads.man(m, R, tips); if (m.strike && !m.strike.idle) m.strike.fists = tips.map((q) => new THREE.Vector3(...q).applyMatrix4(R)); if (h?.name === 'm_helm') { this.gripped(m); m.fists = tips.map((q) => new THREE.Vector3(...q).applyMatrix4(R)); }
      const name = h?.name ?? m.load?.name; if (this.tools[name] && !(m.go && m.k < 0.5)) tool(e, this.T, (M) => add(this.tools[name], M));
    }
    if (this.guns) this.leads.end(this.guns);
    for (const m of all) { m.visible = m.count > 0; if (m.count) for (const [a, n] of [[m.instanceMatrix, 16], [m.instanceColor, 3], m.geometry.attributes.aMan ? [m.geometry.attributes.aMan, 3] : [m.geometry.attributes.aRow, 1]]) { a.clearUpdateRanges(); a.addUpdateRange(0, m.count * n); a.needsUpdate = true; } }
    if (row) B.changed();
  }

  dress(m) {
    const kit = m.group === 'hand' && m.hold?.p?.state === 'battle' && poseOf(m.hold.name)?.kit === 'gun' ? 'gun' : m.kit; // stripped to the waist at the guns
    const bare = HATS.has(kit) && (m.hold?.name === 'm_shave' || !OPEN.has(m.level) || (m.level === 'qd' && m.x < POOP_FWD)) && !(m.level === 'upper' && m.x > 1.4 && m.x < 15.4);
    return { kit, gone: bare ? ZONE.hat : 0, oneArm: kit === 'admiral' };
  }

  // From where he is seen: how large each man is, so how finely he is drawn; and who is so far out of the picture that not even his shadow falls into it.
  look(cam, body, high) {
    const v = this.view ??= { at: new THREE.Vector3(), frame: new THREE.Frustum(), M: new THREE.Matrix4(), ball: new THREE.Sphere(new THREE.Vector3(), 5) }; cam.updateMatrixWorld();
    v.at.setFromMatrixPosition(cam.matrixWorld); body.worldToLocal(v.at); v.frame.setFromProjectionMatrix(v.M.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(body.matrixWorld));
    const k = Math.min(1, 1000 / high); v.flat = cam.isOrthographicCamera ? (cam.top - cam.bottom) / cam.zoom / 0.83 * k : 0; v.wide = Math.tan((cam.fov ?? 45) * Math.PI / 360) / 0.414 * k;
  }
  far(m) { const v = this.view; return !v ? 0 : v.flat || Math.hypot(v.at.x - m.x, v.at.y - m.y - 1, v.at.z - m.z) * v.wide; }
  aside(m) { const v = this.view; if (!v || m.strike || m.hold?.p?.lead || m.hold?.name === 'm_helm') return false; v.ball.center.set(m.x, m.y + 1, m.z); return !v.frame.intersectsSphere(v.ball); }

  // At the wheel each hand has a spoke, and goes round with it till it is easier to take the next. He at the other side does it left-handed.
  // hub: the middle of the after wheel. How his arm bends turns the fist, so what it missed by is made good the next time he is drawn.
  steers(m, P) {
    const s = m.z < 0 ? -1 : 1, turn = s * this.wheel.rotation.x, step = Math.PI / 5; if (s < 0) mirror(P); m.grip ??= []; m.want ??= [[], []]; m.miss ??= [[-0.08, 0, 0], [-0.08, 0, 0]];
    HELM_GRIP.forEach((g, j) => {
      const i = s < 0 ? 1 - j : j, to = turn - g - step * Math.round((turn - g) / step), was = m.grip[i] ?? to, q = g + (m.grip[i] = was + (to - was) * Math.min(1, (this.dtSeen ?? 1) * 9)), w = m.want[i], [x, y] = this.hub;
      w[0] = (x - m.x) / m.s; w[1] = (y + 0.68 * Math.cos(q) - m.y) / m.s; w[2] = (s * 0.68 * Math.sin(q) - m.z) / m.s; for (let a = 0; a < 3; a++) P[8 + i * 3 + a] = w[a] + m.miss[i][a];
    });
  }
  gripped(m) { for (const i of [0, 1]) for (let a = 0; a < 3; a++) m.miss[i][a] = Math.max(-0.15, Math.min(0.15, m.miss[i][a] + 0.6 * (m.want[i][a] - tips[i][a]))); }

  // His pose this moment.
  posed(m) {
    const P = this.P, T = this.T; T.x = T.y = T.z = T.a = 0;
    if (m.strike && !m.strike.idle) {
      const w = m.strike, g = Math.abs(w.grip); walking(P, w.went * pace(0.5), w.walks ? 0.5 : 0, 9, m.spare);
      const H = w.grip > 1 ? [0.36, 1.08, 0.08, 0.24, 1.0, -0.08] : w.grip > 0 ? [0.29, 0.9, 0.06, 0.29, 1.14, -0.06] : [-0.26, 0.92, 0.1, -0.26, 1.12, -0.1]; // on a rope; on the edge of a panel before him, or behind him
      if (g) P[38] = P[39] = 0.8; if (g) for (let i = 0; i < 6; i++) P[8 + i] += (H[i] - P[8 + i]) * Math.min(1, g); if (w.grip > 1) P[3] = -0.14;
      stoop(P, headroom(m.level, m.x, m.z) / m.s);
    } else if (m.climb) { m.climb.c.move(0, false, this.J, m.ry); fromJoints(P, this.J); } else if (m.hold) { P.set(pose(m.hold.name)); work(m.hold.name, P, T, /haul|tackle/.test(m.hold.name) ? this.now + m.spare * 0.25 : m.t); if (m.hold.name === 'm_helm') this.steers(m, P); if (m.hold.p.state === 'battle') { const d = stoop(P, headroom(m.level, m.x, m.z) / m.s); if (d) { T.x += d[0]; T.y += d[1]; } } } else {
      m.amp += ((m.moving ? 0.28 + 0.13 * m.speed * (m.go ? 1.35 : 1) : 0) - m.amp) * Math.min(1, (this.dtSeen ?? 0.016) * 7); if (m.amp < 0.01) m.amp = 0; m.phase = (m.phase + (m.gone ?? 0) * pace(m.amp)) % (Math.PI * 200); m.gone = 0; // (he goes on by as much as he has covered: his feet do not slide)
      walking(P, m.phase, m.amp, 9, m.spare);
      if (m.load) { const L = pose(m.load.name), dy = P[1] - 0.92; for (let i = 3; i < 14; i++) P[i] = L[i]; P[38] = L[38]; P[39] = L[39]; P[9] += dy; P[12] += dy; T.y = dy; }
      const d = stoop(P, (headroom(m.level, m.x, m.z) - (m.load ? 0.12 : 0)) / m.s); if (d && m.load) { T.x += d[0]; T.y += d[1]; }
      if (!m.moving && !m.load) work('m_stand', P, T, m.t);
    }
    if (m.k < 1) mix(P, m.from, P, smooth(m.k));
    (m.last ??= new Float32Array(N)).set(P); return P;
  }

  // The man a line of sight meets first (ship's axes). keeps(x, y, z): that spot is not cut away.
  pick(ray, keeps = () => true) {
    let best = null, bd = 90; const a = new THREE.Vector3(), b = new THREE.Vector3(), p = new THREE.Vector3();
    for (const m of this.men) {
      if (!this.visible(m) || !keeps(m.x, m.y + 0.9, m.z)) continue; const flat = m.hold?.berth || (m.hold && WHOLE.test(m.hold.name));
      if (flat) { a.set(m.x - 0.8 * Math.cos(m.ry), m.y - 0.35, m.z + 0.8 * Math.sin(m.ry)); b.set(2 * m.x - a.x, a.y, 2 * m.z - a.z); } else { a.set(m.x, m.y + 0.1, m.z); b.set(m.x, m.y + 1.65 * m.s, m.z); }
      const d2 = ray.distanceSqToSegment(a, b, p), d = p.distanceTo(ray.origin); if (d2 < 0.06 && d < bd) { bd = d; best = m; }
    }
    return best;
  }

  // What is said of a man, and of his day.
  words(m, k = this.slot) { if (m.strike && k === this.slot) return 'carrying the bulkheads below, or up again'; if (k === BATTLE && m.station) return m.station; const p = m.plan[k]; if (p.berth) return `asleep in his ${p.berth.cot ? 'cot' : 'hammock'} ${DECK_WORDS[p.berth.level]}`; if (p.walk) return `about the ship, ${DECK_WORDS[p.walk]}`; const q = p.post ?? p.seat; return `${jobWords(p.name ?? q.name)}${q.aloft || q.sick ? '' : `, ${DECK_WORDS[q.level]}`}`; }
  // Who has the deck: the officer on the quarterdeck with the glass. In action it is the captain.
  onWatch(k = this.slot) { return k === BATTLE ? this.head.under.find((m) => m.group === 'captain') : this.men.find((m) => m.plan[k].post?.name === 'm_officer_glass' && m.plan[k].post.level === 'qd') ?? this.men.find((m) => m.plan[k].post?.name === 'm_officer_glass'); }
  card(m) {
    const b = m.berth, chief = division(m);
    return { name: title(m), rank: [m.name && m.rank, m.duty].filter(Boolean).join(', '), division: chief && chief !== m ? chief : null, source: m.source, watch: ['hand', 'marine'].includes(m.group) ? `${m.watch[0].toUpperCase()}${m.watch.slice(1)} watch` : '', now: this.words(m), berth: b ? `${b.cot ? 'A cot' : 'A hammock'} ${DECK_WORDS[b.level]}, ${b.x < -8 ? 'aft' : b.x > 10 ? 'forward' : 'amidships'}, ${b.z > 0 ? 'starboard' : 'larboard'} side` : '', mess: m.mess ? `Mess no. ${m.mess.no}, ${DECK_WORDS[m.mess.seats[0].level]}` : '', action: this.words(m, BATTLE), day: DAY.map((p, k) => [p.from, p.name, this.words(m, k)]) };
  }
}
const same = (a, b) => a && b && ((a.post && a.post === b.post) || (a.seat && a.seat === b.seat && a.name === b.name) || (a.berth && a.berth === b.berth) || (a.walk && a.walk === b.walk));
