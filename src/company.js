// Rank and command. Every man on the roll (crew.js) gets a rank or rating and one man he answers to, up to Lord Nelson.
// The chain follows the stations in action, which are also the divisions: gun crew, gun captain, quarter gunner, officer of
// those guns, first lieutenant, captain. `m.group` stays the kind of man he is (it says how he is dressed and what work he does).
//
// Names: only where a source gives the man's post. R. H. Mackenzie, The Trafalgar Roll (1913), lists her officers; William Beatty,
// Authentic Narrative of the Death of Lord Nelson (1807), says where many of them stood. Which lieutenant had which half of
// which deck is not known (Beatty has Williams, King, Yule and Brown at the middle and lower deck guns together), nor who had
// the upper deck: that is arranged here.
import { BATTLE, DAY, works, turns, meals } from './crew.js';

const WASH = 2, ROLL = 'Mackenzie, The Trafalgar Roll', BOOK = "Beatty's Narrative";
const HARD = /scrub|swab|bucket|carry|basket/; // not for those who give the orders
const DECKS = { lower: 'lower deck', middle: 'middle deck', upper: 'upper deck' };

export function company(men) {
  const at = (m) => m.plan[BATTLE].post, of = (g) => men.filter((m) => m.group === g), hands = of('hand');
  const post = (g, re, level) => men.filter((m) => m.group === g && at(m) && re.test(at(m).name) && (!level || at(m).level === level));
  const spare = (g) => men.filter((m) => m.group === g && !at(m));
  const make = (m, rank, chief, o = {}) => Object.assign(m, { rank, chief }, o);
  const sent = (m, walk, station, beat) => { m.plan[BATTLE] = { walk }; m.station = station; m.beat = beat; };
  const absent = [], away = (name, rank, chief, note, source = ROLL) => { const m = { id: `a${absent.length}`, absent: true, name, rank, chief, note, source }; absent.push(m); return m; };

  // ---- The quarterdeck ----
  const nelson = make(of('admiral')[0], 'Commander-in-Chief', null, { name: 'Vice-Admiral Lord Nelson', source: ROLL });
  const hardy = make(of('captain')[0], 'Captain of the ship', nelson, { name: 'Captain Thomas Hardy', source: ROLL });
  const first = make(post('officer', /glass/, 'qd')[0], 'First lieutenant', hardy, { name: 'Lieutenant John Quilliam', source: ROLL });
  make(post('officer', /glass/, 'poop')[0], 'Signal lieutenant', hardy, { name: 'Lieutenant John Pasco', source: `${ROLL}; ${BOOK}` });
  const [master, ...guns] = spare('officer');
  make(master, 'Master', hardy, { name: 'Thomas Atkinson', source: `${ROLL}; ${BOOK}` }); sent(master, 'qd', 'by the wheel, answering for her course', [-18, -6]);
  const FORE = [2, 26], AFT = [-26, 2], battery = {};
  const has = (m, deck, fore) => { battery[`${deck}${fore ? 1 : 0}`] = m; sent(m, deck, `in charge of the ${fore ? 'forward' : 'after'} guns on the ${DECKS[deck]}`, fore ? FORE : AFT); };
  ['Edward Williams', 'Andrew King', 'John Yule', 'George Brown'].forEach((n, i) => {
    const m = guns[i]; make(m, 'Lieutenant', first, { name: `Lieutenant ${n}`, source: `${ROLL}; ${BOOK} (middle and lower deck guns; which of them is assumed)` });
    has(m, i < 2 ? 'lower' : 'middle', i % 2 === 0);
  });
  // Cabins as the rooms are named: the first lieutenant's to starboard of the wardroom, the master's to larboard of the wheel.
  const cabins = of('officer').map((m) => m.berth), near = (l, x, z) => cabins.reduce((a, b) => { const d = (q) => (q.level === l ? 0 : 99) + Math.hypot(q.x - x, q.z - z); return d(b) < d(a) ? b : a; });
  const lodge = (m, b) => { const was = m.berth, n = b.man; if (n === m) return; for (const [q, c] of [[m, b], [n, was]]) { q.berth = c; c.man = q; for (const p of q.plan) if (p.berth) p.berth = c; } };
  lodge(first, near('middle', -24.4, 5)); lodge(master, near('qd', -19.9, -5.0)); lodge(guns[3], near('lower', -22.95, -4.6)); lodge(post('officer', /glass/, 'poop')[0], near('qd', -19.9, 5.0));

  // ---- Master's mates and midshipmen ----
  make(post('mid', /./, 'qd')[0], "Master's mate, the captain's secretary in the battle", hardy, { name: 'Thomas Goble', source: ROLL });
  make(post('mid', /./, 'poop')[0], 'Midshipman', post('officer', /glass/, 'poop')[0], { name: 'John Pollard', source: `${ROLL}; ${BOOK} (on the poop)` });
  const [mf, ma, mq, mm] = spare('mid');
  make(mf, "Master's mate", first); has(mf, 'upper', true); make(ma, "Master's mate", first); has(ma, 'upper', false);
  make(mq, 'Midshipman', first); sent(mq, 'qd', 'in charge of the guns on the quarterdeck and forecastle'); battery.qd = mq;
  make(mm, 'Midshipman', first); sent(mm, 'qd', "carrying the captain's orders");

  // ---- Surgeon, purser, craftsmen ----
  const [beatty, smith] = of('surgeon'), purser = of('purser')[0], [cook, cookMate] = of('cook');
  make(beatty, 'Surgeon', hardy, { name: 'William Beatty', source: ROLL }); make(smith, 'Assistant surgeon', beatty, { name: 'Neil Smith', source: ROLL });
  make(purser, 'Purser', hardy, { name: 'Walter Burke', source: `${ROLL}; ${BOOK}` }); sent(purser, 'orlop', 'in the cockpit, helping the wounded', [-18, -8]);
  make(cook, "Ship's cook", purser); make(cookMate, "Cook's mate", cook);
  const [chips, ...crafts] = [...spare('artisan'), ...of('artisan').filter(at)];
  make(chips, 'Carpenter', first); sent(chips, 'orlop', 'looking for shot holes at the waterline');
  crafts.forEach((m, i) => { make(m, i === crafts.length - 1 ? 'Cooper' : "Carpenter's mate", i === crafts.length - 1 ? purser : chips); if (!at(m)) sent(m, 'orlop', 'looking for shot holes at the waterline'); });

  // ---- Boatswain and gunner ----
  const chiefs = spare('hand').filter((m) => !m.sick), [bosun, fmate, wmate] = chiefs, lead = [bosun, fmate, wmate];
  make(bosun, 'Boatswain', first, { name: 'William Willmett', source: ROLL }); sent(bosun, 'qd', 'on the forecastle, seeing to the rigging', [4, 24]);
  make(fmate, "Boatswain's mate", bosun); sent(fmate, 'qd', 'on the quarterdeck, seeing to the braces', [-17, 1]);
  make(wmate, "Boatswain's mate", bosun); sent(wmate, 'upper', 'in the waist, with the men for the pumps and the fire buckets');
  const well = (l) => [...l].sort((a, b) => !!a.sick - !!b.sick || a.id - b.id), boss = (m, rank, chief, o) => { lead.push(m); return make(m, rank, chief, o); };
  const [gunner] = well(post('hand', /hips/, 'hold')); boss(gunner, 'Gunner', first, { name: 'William Rivers', source: ROLL }); gunner.station = 'in the hold, seeing to the powder';
  const tops = {}; for (const m of post('hand', /aloft/)) { const x = at(m).x; (tops[x > 10 ? 'fore' : x < -4 ? 'main' : 'mizzen'] ??= []).push(m); }
  for (const [t, l] of Object.entries(tops)) { const [cap, ...rest] = well(l); boss(cap, `Captain of the ${t}${t === 'mizzen' ? ' ' : ''}top`, bosun); for (const m of rest) make(m, null, cap, { duty: 'topman', skill: 1 }); }
  const [qm, qmate] = well(post('hand', /helm/)); boss(qm, 'Quartermaster', master); boss(qmate, "Quartermaster's mate", qm);
  for (const m of post('hand', /lookout/)) make(m, null, fmate, { skill: 2 });
  for (const m of post('hand', /sit_sew/)) boss(m, 'Sailmaker', bosun);
  const [stower] = well(post('hand', /cask/, 'hold')); boss(stower, 'Captain of the hold', master);
  for (const m of [...post('hand', /./, 'hold'), ...post('hand', /bucket|talk/, 'orlop')]) if (!m.chief) make(m, null, stower);

  // ---- The guns ----
  const captains = post('hand', /lanyard/), side = (p) => Math.sign(p.z), nearest = (m) => captains.filter((c) => at(c).level === at(m).level).reduce((a, c) => { const d = (q) => Math.hypot(at(q).x - at(m).x, at(q).z - at(m).z) + (side(at(q)) === side(at(m)) ? 0 : 50) + (m.group === 'boy' ? 0 : 2 * q.crew.filter((n) => at(n).name === at(m).name).length); return !a || d(c) < d(a) ? c : a; }, null);
  for (const c of captains) c.crew = [];
  const x = (m) => at(m).lead?.port?.x ?? at(m).x, groups = {};
  for (const c of captains) { const l = at(c).level; (groups[l === 'qd' ? 'qd' : `${l}${x(c) > FORE[0] ? 1 : 0}`] ??= []).push(c); }
  for (const [k, l] of Object.entries(groups)) { // a quarter gunner to every four guns: he is captain of one of them himself
    l.sort((a, b) => side(at(a)) - side(at(b)) || x(a) - x(b));
    for (let i = 0; i < l.length; i += 4) { const [q, ...rest] = well(l.slice(i, i + 4)); boss(q, 'Quarter gunner', battery[k], { skill: 2 }); for (const m of rest) make(m, null, q, { duty: 'gun captain', skill: 2 }); }
  }
  for (const m of [...post('hand', /tackle/), ...post('hand', /_ram|_shot|_spike/)].sort((a, b) => x(a) - x(b) || a.id - b.id)) { const p = at(m).lead?.port, c = p ? captains.find((q) => at(q).lead.port === p && at(q).lead.side === at(m).lead.side) : nearest(m); c.crew.push(m); make(m, null, c); }
  for (const m of of('boy')) { const c = at(m) && at(m).level !== 'hold' ? nearest(m) : gunner; make(m, "Ship's boy", c, { duty: 'powder boy' }); c.crew?.push(m); }
  // The wounded belonged to a gun's crew too: those in the open lost most.
  post('hand', /wounded|operated/).forEach((m, i) => { const c = groups.qd[i % groups.qd.length]; c.crew.push(m); make(m, null, c); });
  for (const c of captains) delete c.crew;

  // ---- Marines ----
  const adair = away('Captain Charles William Adair', 'Captain, Royal Marines', hardy, 'Killed on the quarterdeck.', `${ROLL}; ${BOOK}`);
  const [secker, guard] = spare('marine'), fire = post('marine', /fire/), poop = fire.filter((m) => at(m).level === 'poop'), sides = [1, -1].map((s) => fire.filter((m) => at(m).level === 'qd' && side(at(m)) === s));
  make(secker, 'Serjeant-major of marines', adair, { name: 'Serjeant-Major Secker', source: BOOK }); sent(secker, 'qd', 'on the quarterdeck, near the admiral', [-17, 0]);
  make(guard, 'Serjeant of marines', secker); sent(guard, 'qd', 'going round the sentries', [-17, 24]);
  const party = (l, rank, chief) => { const [c, ...rest] = l; make(c, rank, chief); for (const m of rest) make(m, 'Private of marines', c); };
  party(poop, 'Serjeant of marines', secker); for (const l of sides) party(l, 'Corporal of marines', secker);
  for (const m of post('marine', /m_marine$/)) make(m, 'Private of marines', guard);

  // ---- Those in charge neither scrub nor carry: they change places with another man (by night, of their own watch) ----
  const rough = (m, k) => { const q = m.plan[k]; return !!q.post && HARD.test(q.post.name); }, led = new Set(lead);
  for (const m of lead) {
    m.boss = true;
    for (let k = 0; k < BATTLE; k++) if (!m.sick && rough(m, k)) {
      const n = hands.find((q) => !led.has(q) && !q.sick && (q.watch === m.watch || !DAY[k].sleep) && !rough(q, k) && !works(q.plan[k]) && !(DAY[k].eat && q.plan[k].seat && meals(q) < 2)); if (n) [m.plan[k], n.plan[k]] = [n.plan[k], m.plan[k]];
    }
    if (!m.sick && !turns(m)) { // ...but each has some work by day all the same
      const k = [4, 5, 8].find((j) => m.plan[j].seat); if (k) m.plan[k] = { ...m.plan[k], name: 'm_sit_sew' };
      else for (const j of [4, 5, 8]) { const n = hands.find((q) => !led.has(q) && !q.sick && works(q.plan[j]) && !rough(q, j) && turns(q) > 1); if (n) { [m.plan[j], n.plan[j]] = [n.plan[j], m.plan[j]]; break; } }
    }
  }
  // ---- Able seaman, ordinary seaman, landsman: whoever steers, keeps the lookout or has a gun is able; no landsman goes aloft.
  // The shares are about those given for her in 1805: 212 able, 193 ordinary, 87 landsmen. ----
  const rest = hands.filter((m) => !m.rank), need = (m) => Math.max(m.skill ?? 0, ...m.plan.map(({ post: p }) => (!p ? 0 : /helm|lookout|lanyard/.test(p.name) ? 2 : p.aloft ? 1 : 0)));
  const raw = rest.filter((m) => !need(m)).sort((a, b) => a.spare - b.spare), land = new Set(raw.slice(0, Math.round(rest.length * 87 / 492)));
  const some = rest.filter((m) => !land.has(m)).sort((a, b) => need(b) - need(a) || b.spare - a.spare), able = Math.max(Math.round(rest.length * 212 / 492), some.filter((m) => need(m) === 2).length);
  some.forEach((m, i) => { m.rank = i < able ? 'Able seaman' : 'Ordinary seaman'; }); for (const m of land) m.rank = 'Landsman';

  // ---- Known to have been aboard, but with no figure here (the roll is about half her company) ----
  away('Rev. Alexander John Scott', 'Chaplain, and foreign secretary to the admiral', nelson, 'He was with Nelson when he died.', `${ROLL}; ${BOOK}`); away('John Scott', "Admiral's secretary", nelson, 'Killed on the quarterdeck early in the battle.', `${ROLL}; ${BOOK}`);
  away('Thomas Whipple', "Captain's clerk", hardy, 'Killed.', `${ROLL}; ${BOOK}`);
  away('Lieutenant George Miller Bligh', 'Lieutenant', first, 'Wounded.'); away('Lieutenant William Ram', 'Lieutenant', first, 'Killed.'); away('Lieutenant Alexander Hills', 'Lieutenant', first, "Sent to Collingwood with the news of Nelson's wound.", `${ROLL}; ${BOOK}`);
  away('Lieutenant James Godwin Peake', 'Lieutenant, Royal Marines', adair, 'Wounded.'); away('Lieutenant Lewis Rotely', 'Lieutenant, Royal Marines', adair, 'On the poop during the battle.', `${ROLL}; ${BOOK}`); away('Second Lieutenant Lewis Buckle Reeves', 'Second lieutenant, Royal Marines', adair, 'Wounded.');
  away('William Westerburgh', "Surgeon's mate", beatty, 'In the cockpit.');

  // ---- The tree ----
  const all = [...men, ...absent]; for (const m of all) m.under = []; for (const m of all) m.chief?.under.push(m);
  const size = (m) => (m.men = m.under.reduce((n, q) => n + size(q) + (q.absent ? 0 : 1), 0)); size(nelson);
  for (const m of all) m.under.sort((a, b) => !!a.absent - !!b.absent || !!b.men - !!a.men || !!b.name - !!a.name);
  // One number for each man of a rank who has no name.
  const no = {}; for (const m of men) { if (!m.name) { m.no = no[m.rank] = (no[m.rank] ?? 0) + 1; } }
  for (const m of men) if (!m.name && no[m.rank] === 1) m.no = 0;
  return { head: nelson, absent };
}

export const title = (m) => m.name ?? (m.no ? `${m.rank}, no. ${m.no}` : m.rank);
// The officer whose men he is one of: the first above him with a part of the ship to himself.
export function division(m) { let q = m; const l = []; while (q) { l.push(q); q = q.chief; } const i = l.findIndex((c) => c.rank === 'First lieutenant'); return i > 1 ? l[i - 1] : null; }
