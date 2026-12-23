// Checks how she sails against what is known of her, for every wind: prints a table with --table.
import { sail, sailPlan, SAIL_KEYS, windSpeed, FORCE_NAMES, braceLimit, KNOT, wrapDeg } from '../src/sailing.js';
const deg = (r) => r * 180 / Math.PI, bad = [], table = process.argv.includes('--table');
const need = (ok, what) => { if (!ok) bad.push(what); };
const state = (dir, str, stuns = false, anchor = 0) => {
  const p = sailPlan(dir, str), S = { anchor, reefs: p.reefs };
  for (const k of SAIL_KEYS) S[`set.${k}`] = anchor || k === 'sprit' || (!stuns && k.startsWith('stun')) ? 0 : p[k];
  return { p, S, W: sail(S, dir, str) };
};
let top = 0, best = 0, most = 0;
for (let i = 0; i <= 20; i++) for (let dir = -180; dir <= 180; dir += 7.5) for (const stuns of [false, true]) {
  const str = i / 20, { p, W, S } = state(dir, str, stuns), at = `wind ${dir}/${str.toFixed(2)}`, kn = W.speed / KNOT, a = Math.abs(dir);
  if (kn > top) top = kn;
  most = Math.max(most, Math.abs(deg(W.heel)));
  if (a < 60) need(kn < 1.5, `${at}: makes ${kn.toFixed(1)} knots closer than she can lie`);
  need(W.speed < W.U * 0.75, `${at}: faster than the wind allows`);
  // From six points round to dead aft the wind must strike the after side of every yard.
  if (a >= 67.5) for (const [k, b] of Object.entries(W.brace)) {
    if (!p[k]) continue; // a bare yard only has to clear the rigging
    const attack = deg(W.apparentAngle) - (90 - Math.abs(deg(b)));
    need(attack >= (p.reefs && k !== 'course' ? 7.5 : 10), `${at}: ${k} yard only ${attack.toFixed(1)} degrees to the wind`);
    need(Math.abs(b) <= braceLimit(k, p.reefs) + 1e-9, `${at}: ${k} braced past the rigging`);
  }
  if (a > 5 && a < 175) need(Math.sign(W.brace.course) === Math.sign(wrapDeg(dir)) && Math.sign(W.heel || -dir) === -Math.sign(dir), `${at}: braced or heeled the wrong way`);
  const m = state(-dir, str, stuns).W;
  need(Math.abs(m.speed - W.speed) < 1e-9 && (a % 180 === 0 || Math.abs(m.heel + W.heel) < 1e-9), `${at}: the two tacks differ`);
  if (W.force >= 6 && a <= 90) need(!p.royal, `${at}: royals in force ${W.force}`);
  need(!(stuns && a < 90 && S['set.stunTop']), `${at}: studding sails with the wind before the beam`);
}
best = state(130, 0.6).W.speed / KNOT;
need(top <= 11 && top >= 8, `top speed ${top.toFixed(1)} knots (she was good for 8 to 9, 11 at the very most)`);
const traf = state(-160, 0.22, true).W;
need(Math.abs(traf.speed / KNOT - 3) < 0.8, `Trafalgar: ${(traf.speed / KNOT).toFixed(1)} knots, should be about 3`);
need(state(-135, 0.6).W.force === 5 && state(-135, 0.6).p.royal === 1, 'the opening view should be full sail in a fresh breeze');
const anc = state(60, 0.6, false, 1).W; need(anc.speed === 0 && Math.abs(anc.heel) < 1e-9 && anc.brace.course === 0, 'at anchor she lies still, yards square');
if (table) for (const dir of [45, 67.5, 90, 130, 180]) for (const str of [0.1, 0.3, 0.6, 0.75, 0.88, 1]) {
  const { p, W } = state(dir, str);
  console.log(`${String(dir).padStart(5)}  ${FORCE_NAMES[W.force].padEnd(16)} ${W.U.toFixed(1).padStart(4)} m/s  ${(W.speed / KNOT).toFixed(1).padStart(4)} kn  apparent ${deg(W.apparentAngle).toFixed(0).padStart(3)}  brace ${deg(W.brace.course).toFixed(0)}/${deg(W.brace.royal).toFixed(0)}  heel ${deg(W.heel).toFixed(1).padStart(5)}  waves x${W.waveScale.toFixed(2)}  reefs ${p.reefs}${p.royal ? ' royals' : ''}${p.topgallant ? ' topgallants' : ''}`);
}
console.log(`sailing: best ${best.toFixed(1)} knots in a fresh breeze, top ${top.toFixed(1)}, heel up to ${most.toFixed(1)} degrees, Trafalgar ${(traf.speed / KNOT).toFixed(1)} knots`);
console.log(bad.length ? `FAIL\n${[...new Set(bad)].slice(0, 30).join('\n')}` : 'PASS');
process.exit(bad.length ? 1 : 0);
