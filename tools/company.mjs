// Rank and command (src/company.js): has every man a rank and one man over him, up to Nelson; has every gun a captain; does what
// a man is seen to do fit his rank; and does the panel lead to him?
// Usage: node tools/company.mjs [folder for pictures]
import { chromium } from 'playwright-core'; import { resolve } from 'node:path'; import { pathToFileURL } from 'node:url';
const dir = process.argv[2], b = await chromium.launch({ channel: process.env.SHOT_CHANNEL || 'msedge', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const say = (ok, t) => { console.log(`${ok ? 'PASS' : 'FAIL'}  ${t}`); if (!ok) process.exitCode = 1; };
const open = async (o, q = '') => { const p = await b.newPage(o); p.on('pageerror', (e) => say(false, `pageerror: ${e.message}`)); await p.goto(pathToFileURL(resolve('index.html')).href + `?pose=anchor&quality=low${q}`); await p.waitForFunction(() => window.__ready === true, null, { timeout: 60000 }); return p; };

const roll = async () => { const p = await open({ viewport: { width: 300, height: 200 } }, '&shot=1&ui=0&t=12'); for (const [ok, t] of await p.evaluate(() => {
  const c = window.__victory.ship.crew, men = c.men, B = men[0].plan.length - 1, out = [], check = (ok, t) => out.push([!!ok, t]), few = (l) => l.slice(0, 6).map((m) => `${m.rank} ${m.id}`).join('; ');
  const lost = men.filter((m) => { const seen = new Set(); let q = m; while (q.chief && !seen.has(q)) { seen.add(q); q = q.chief; } return q !== c.head; });
  check(!lost.length && men.every((m) => m.rank && (m.chief || m === c.head)), `each of ${men.length} has a rank and a chain of command up to Nelson ${few(lost)}`);
  check(c.head.men === men.length - 1, `the tree holds every man once (${c.head.men} under Nelson)`);
  const names = men.map((m) => c.card(m).name), twice = names.filter((n, i) => names.indexOf(n) !== i); check(!twice.length, `no two have the same name ${twice.slice(0, 4)}`);
  const crews = men.filter((m) => m.plan[B].post?.name === 'm_lanyard'), guns = new Set(crews.map((m) => m.plan[B].post.lead.gun)); check(guns.size === crews.length && crews.every((m) => m.duty === 'gun captain' || m.rank === 'Quarter gunner'), `${guns.size} manned guns, one captain each`);
  const far = men.filter((m) => /tackle|_ram|_shot/.test(m.plan[B].post?.name ?? '')).filter((m) => { const a = m.plan[B].post, q = m.chief.plan[B].post; return q?.name !== 'm_lanyard' || q.level !== a.level || Math.sign(q.z) !== Math.sign(a.z) || Math.hypot(q.x - a.x, q.z - a.z) > 5; }); check(!far.length, `each man at a gun answers to the captain of that gun ${few(far)}`);
  const bad = men.filter((m) => m.plan.some(({ post: q }) => q && ((m.rank === 'Landsman' && (q.aloft || /helm|lookout|lanyard/.test(q.name))) || (m.rank === 'Ordinary seaman' && /helm|lookout|lanyard/.test(q.name)) || (m.boss && !m.sick && /scrub|swab|bucket/.test(q.name) && m.plan.indexOf(m.plan.find((r) => r.post === q)) < B)))); check(!bad.length, `what each does fits his rank ${few(bad)}`);
  const cards = men.filter((m) => /undefined|null|NaN/.test(JSON.stringify([c.card(m).name, c.card(m).rank, c.card(m).now, c.card(m).action, c.card(m).day, c.card(m).berth]))); check(!cards.length, `every card is whole ${few(cards)}`);
  check([...Array(B + 1).keys()].every((k) => c.onWatch(k)), 'there is an officer of the watch at every hour');
  window.__victory.ship.setPose('action', true); window.__victory.ship.update(12, 0.01); for (let i = 0; i < 400; i++) c.update(0.1, { hour: 12, cleared: true, shown: () => true, jump: false });
  const led = men.filter((m) => m.station && m.plan[B].walk), out2 = led.filter((m) => !m.placed || m.level !== m.plan[B].walk || (m.beat && (m.x < m.beat[0] - 0.6 || m.x > m.beat[1] + 0.6))); check(c.slot === B && led.length > 10 && !out2.length, `in action the ${led.length} who go about keep to their part of the ship ${out2.map((m) => `${m.rank} ${m.placed} ${m.level} ${m.x.toFixed(1)}`)}`);
  return out;
})) say(ok, t); await p.close(); };

const panel = async (phone) => {
  const p = await open(phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1200, height: 750 } }), where = phone ? 'phone' : 'desktop', shot = async (n) => { if (dir) await p.screenshot({ path: `${dir}/${where}-${n}.png` }); };
  if (phone) await p.click('#collapse'); await p.click('#ui #company'); const box = await p.locator('#info').boundingBox(), v = p.viewportSize();
  say(box.x >= 0 && box.x + box.width <= v.width && box.y >= 0 && box.y + box.height <= v.height && await p.evaluate(() => { const i = document.getElementById('info'); return i.scrollWidth <= i.clientWidth + 1; }), `${where}: the panel fits the screen`); await shot('tree');
  await p.locator('#info summary', { hasText: 'Andrew King' }).locator('.n').click(); say(await p.locator('#info .tree .under', { hasText: 'Quarter gunner' }).first().waitFor({ timeout: 5000 }).then(() => true, () => false), `${where}: an officer opens to show his men`);
  await p.click('#info .tree [data-man]:has-text("Andrew King")'); const there = await p.waitForFunction(() => /Andrew King/.test(document.querySelector('#info h2').textContent) && !window.__victory.flying() && document.getElementById('mark').style.display === 'block', null, { timeout: 25000 }).then(() => true, () => false); say(there, `${where}: a click on his name goes to him, and he is marked`); await shot('king');
  await p.click('#info [data-company]'); say(await p.locator('#info .tree .here').count() === 1, `${where}: and back to his place in the tree`); await shot('back');
  if (!phone) {
    const r = await p.evaluate(async () => { const V = window.__victory, c = V.ship.crew, wait = (ms) => new Promise((f) => setTimeout(f, ms)), out = []; V.setMode('sailor');
      for (const l of ['hold', 'orlop', 'lower', 'middle', 'upper', 'qd', 'poop']) { const m = c.men.find((q) => q.level === l && q.placed && !q.hold?.p?.aloft && !c.aloft.has(q)); if (!m) { out.push(`${l}: nobody`); continue; } V.roster.onMan(m); for (let i = 0; i < 150 && (V.flying() || document.getElementById('mark').style.display !== 'block'); i++) await wait(100); if (!c.visible(m) || !V.cut.keeps(m.x, m.y + 0.9, m.z) || document.getElementById('mark').style.display !== 'block' || V.iso.active) out.push(`${l}: ${c.visible(m)} ${V.cut.level}`); }
      window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape' })); await wait(200); if (V.cut.level !== 'all') out.push('Esc does not close her'); return out; });
    say(!r.length, `a man on every deck can be gone to, from sailor mode too, and Esc makes her whole ${r.join('; ')}`);
  }
  await p.close();
};
await Promise.all([roll(), panel(false), panel(true)]); await b.close();
