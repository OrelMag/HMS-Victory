// The ship's company: has every man a berth of his own, a mess, work by day and a station in action; is he where he should be
// at every hour, in nobody else's place; can he get there on foot; and does he, when the clock runs?
// Usage: node tools/crew.mjs
import { chromium } from 'playwright-core'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const open = async () => { const p = await b.newPage({ viewport: { width: 300, height: 200 } }); p.on('pageerror', (e) => { console.log('FAIL  pageerror:', e.message); process.exitCode = 1; }); await p.goto(pathToFileURL(resolve('index.html')).href + '?shot=1&ui=0&t=12&pose=anchor&quality=low'); await p.waitForFunction(() => window.__ready === true, null, { timeout: 120000 }); return p; };
const say = (l) => { for (const [ok, t] of l) { console.log(`${ok ? 'PASS' : 'FAIL'}  ${t}`); if (!ok) process.exitCode = 1; } };

const roll = async () => { const p = await open(); say(await p.evaluate(() => {
  const { ship } = window.__victory, c = ship.crew, out = [], n = c.men.length, check = (ok, t) => out.push([!!ok, t]), sum = {}; for (const m of c.men) sum[m.group] = (sum[m.group] ?? 0) + 1;
  check(n > 400, `${n} men on the roll: ${Object.entries(sum).map(([k, v]) => `${v} ${k}`).join(', ')}`);
  check(c.men.every((m) => m.berth) && new Set(c.men.map((m) => m.berth)).size === n, `each has a berth of his own (${c.berths.filter((q) => q.cot).length} cots and ${c.berths.filter((q) => !q.cot).length} hammocks slung)`);
  const IDLE = /m_(talk|arms|stand|rail|pipe|point|hips|dance|barber|shave|marine_rest|mid_sit|officer_sit|officer_chess\w*|chess\w*|sit_(talk|drink|cards|fiddle|eat))$/; // (standing about, playing and eating are not work)
  const day = (m) => m.sick ? 9 : [2, 4, 5, 8].filter((k) => { const q = m.plan[k]; return (q.post || q.seat) && !IDLE.test(q.name ?? q.post.name); }).length; check(c.men.every(day), `each has work by day (${c.men.filter((m) => !day(m)).map((m) => m.group + m.id).join(' ') || 'the least: ' + Math.min(...c.men.map(day)) + ' turn, the most ' + Math.max(...c.men.map(day))})`);
  const fight = c.posts.filter((q) => q.state === 'battle' || q.state === 'all'), manned = new Set(c.men.map((m) => m.plan[12].post).filter(Boolean)); check(fight.every((q) => manned.has(q)), `every one of the ${fight.length} stations in action is manned${fight.filter((q) => !manned.has(q)).map((q) => ' ' + q.name).join('')}; ${c.men.filter((m) => m.plan[12].walk).length} run messages`);
  const awake = [0, 1, 11].map((k) => c.men.filter((m) => ['hand', 'marine'].includes(m.group) && !m.sick && !m.plan[k].berth)); check(awake.every((l, i) => l.filter((m) => m.watch === ['larboard', 'starboard', 'starboard'][i]).length > l.length * 0.95), `the night watches are kept turn about: ${awake.map((l) => l.length).join(', ')} men on deck`);
  let twice = 0, empty = 0; for (let k = 0; k < 13; k++) { const s = c.men.map((m) => m.plan[k].post ?? m.plan[k].seat ?? m.plan[k].berth).filter(Boolean); if (new Set(s).size < s.length) twice++; } check(!twice, 'no place is held by two at any hour');
  for (const k of [0, 1, 11]) if (!c.men.some((m) => m.plan[k].post?.name === 'm_helm') || !c.men.some((m) => m.plan[k].post?.name === 'm_marine')) empty++; check(!empty, 'the wheel and the sentries are manned all night');
  check(c.men.every((m) => m.plan.slice(3, 11).some((q) => q.seat && /eat|drink|talk/.test(q.name)) || !m.mess || m.sick), `each sits down to a meal at his mess or in the sick berth ${c.men.filter((m) => m.mess && !m.sick && !m.plan.slice(3, 11).some((q) => q.seat && /eat|drink|talk/.test(q.name))).map((m) => m.group + m.id)}`);
  return out;
})); await p.close(); };

// On foot from every man's berth to his work and his table, by night and by day, with the ship as she then stands.
const ways = async () => { const p = await open(); say(await p.evaluate(() => {
  const v = window.__victory, { ship } = v, c = ship.crew, out = [];
  for (const [h, k] of [[12.25, 'by day'], [23, 'by night']]) {
    v.setHour(h); ship.update(12, 0.01); const spot = (q) => { const a = q.post ?? q.seat ?? q.berth; if (!a || a.aloft) return null; const e = c.paths.near(a.level, a.x, a.z, 2.6); return e ? { level: a.level, ...e, name: a.name } : { level: a.level, x: a.x, z: a.z, shut: 1, name: a.name }; };
    let n = 0; const bad = {}; const home = { level: 'qd', x: -9.5, z: 2.4 }, seen = new Set();
    for (const m of c.men) for (const q of m.plan.slice(0, 12)) { const s = spot(q); if (!s) continue; const key = `${s.level}${s.x.toFixed(1)},${s.z.toFixed(1)}`; if (seen.has(key)) continue; seen.add(key); n++; if (s.shut || !c.paths.part(s.level, s.x, s.z)) { bad[`${s.name} ${key}`] = 1; continue; } if (seen.size % 4 === 0 || !c.paths.route(home.level, home, s.level, s)) if (!c.paths.route(home.level, home, s.level, s)) bad[key] = 1; }
    out.push([!Object.keys(bad).length, `${k} all ${n} places can be walked to from the quarterdeck${Object.keys(bad).length ? ', but not ' + Object.keys(bad).slice(0, 12).join(' | ') : ''}`]);
  }
  return out;
})); await p.close(); };

// The clock runs from one part of the day into the next: everybody gets to his new place, on foot, in good order up and down the ladders.
const move = async (from, to, words) => { const p = await open(); say(await p.evaluate(([from, to, words]) => {
  const v = window.__victory, { ship } = v, c = ship.crew, shown = () => true; v.setHour(from); ship.update(12, 0.01); c.sailor = c.eye = null; c.render = () => {};
  const was = c.men.map((m) => [m.x, m.z, m.level]); let shared = 0, jumps = 0, climbs = 0, T = 0; const on = new Set(), why = {};
  const set = c.set; c.set = (m, q) => { if (m.go) { jumps++; const e = `${m.level}->${(q.post ?? q.seat ?? q.berth)?.level ?? q.walk}`; why[e] = (why[e] ?? 0) + 1; } set.call(c, m, q); };
  let last = c.men.map((m) => [m.x, m.y, m.z]), leaps = 0, piled = 0, line = 0;
  for (; T < 420; T += 0.05) {
    c.update(0.05, { hour: to, cleared: false, shown, jump: false }); { const l = c.men.filter((m) => m.climb), foul = (m, q) => q !== m && q.climb.i === m.climb.i && (q.climb.c.up !== m.climb.c.up || Math.abs(q.climb.c.b - m.climb.c.b) < 4); if (l.some((m) => l.some((q) => foul(m, q)))) shared++; } for (const m of c.men) if (m.climb && !on.has(m)) { climbs++; on.add(m); }
    c.men.forEach((m, i) => { const q = last[i], d = Math.hypot(m.x - q[0], m.y - q[1], m.z - q[2]); if (d > 0.6 && !m.hold?.berth) leaps++; q[0] = m.x; q[1] = m.y; q[2] = m.z; });
    for (const m of c.men) m.stood = m.go && !m.moving && !m.climb && m.go.k >= 1 && !m.go.in ? (m.stood ?? 0) + 0.05 : 0; // (a man who only turns a corner is not waiting)
    if (Math.round(T * 20) % 10 === 0) { const w = c.men.filter((m) => m.stood > 1); line = Math.max(line, w.length); w.forEach((m, i) => { for (const q of w.slice(0, i)) if (q.level === m.level && Math.hypot(q.x - m.x, q.z - m.z) < 0.4) piled++; }); }
    if (T > 30 && !c.calls.length && !c.men.some((m) => m.go)) break;
  }
  const late = c.men.filter((m) => m.go || m.task !== m.plan[c.slot]).length, off = c.men.filter((m) => { const q = m.task.post ?? m.task.seat ?? m.task.berth; return q && !q.aloft && !m.load && Math.hypot(m.x - q.x, m.z - q.z) > 0.02; }).length, moved = c.men.filter((m, i) => m.level !== was[i][2] || Math.hypot(m.x - was[i][0], m.z - was[i][1]) > 0.5).length;
  return [[!late && !off && !shared && leaps <= jumps + 2 && piled <= 20 && jumps <= c.men.length * 0.03, `${words}: ${moved} men change places in ${T.toFixed(0)} s, ${climbs} by the ladders, ${shared} times two meet or crowd on one; ${late} late, ${off} astray, ${jumps} had to be helped ${JSON.stringify(why)}, ${leaps} leaps seen; at most ${line} waiting at once, ${piled} half seconds one inside another`]];
}, [from, to, words])); await p.close(); };
await Promise.all([roll(), ways(), move(5, 6.5, 'up hammocks'), move(11.5, 12.25, 'to dinner'), move(17, 18.5, 'the last dog watch'), move(19, 21, 'hammocks down')]);
await b.close();
