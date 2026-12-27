// Trafalgar, 21 October 1805, hour by hour as seen from Victory: scenes for the director in tour.js.
// Times are Dr Beatty's, her surgeon, where he gives one. No two ships' clocks agreed that day.
import { MESSAGE } from './signal.js';
const BEATTY = 'Beatty, Authentic Narrative of the Death of Lord Nelson (1807)', WP = 'Wikipedia, "Battle of Trafalgar"';
const RUNNING_IN = { pose: 'trafalgar', wind: [-160, 0.22], time: 'day' };
// What she has suffered by then (damage.js). Beatty has the mizzen topmast and the wheel shot away as she ran in.
const SHOT = { wheel: true, mizzen: true };
const CLOSE = { pose: 'close', wind: [-160, 0.2], time: 'day' };

export const BATTLE = [
  { clock: 'Morning', title: 'The enemy in sight', at: [-62, 26, 38], to: [60, 14, -8], drift: [14, 3, -10], fov: 42, ...RUNNING_IN, fleet: 'sighted',
    text: 'The Combined Fleet of France and Spain, thirty-three ships of the line, stretches across the eastern horizon. Nelson has twenty-seven, in two columns. He means to break the line in the middle and destroy that half before the rest can turn back. With so little wind it will take all morning to reach them.', source: `${WP}; ${BEATTY}` },
  { clock: 'About 11:45', title: 'England expects', at: [-52, 27, 30], to: [-20, 27, 1], drift: [5, 1, 5], fov: 50, ...RUNNING_IN, fleet: 'signal', signal: true, stay: MESSAGE,
    text: '"England expects that every man will do his duty." Nelson wanted "confides"; Lieutenant Pasco, at the signal flags, asked for "expects", which was in the code book and needed no spelling out. Union flags fly from the stays, so that friends may be known in the smoke.', source: `${WP}; ${BEATTY}. The hoists and the colours of the flags: Perrin, British Flags (1922). Which mast they flew from, and which way the diagonal of the red and white telegraph flag ran, is not certain` },
  { clock: '11:50', title: 'Under fire', at: [-52, 24, -30], to: [80, 9, -14], drift: [18, -2, 4], fov: 46, ...RUNNING_IN, fleet: 'fire', hurt: { holes: 0.25 }, shoot: { rate: 4, reach: 620, splash: true },
    text: 'Eight or nine ships open on Victory as she comes on, bows first, unable to reply. Nelson’s secretary is killed beside Hardy. One shot kills eight marines on the poop. A splinter tears the buckle from Hardy’s shoe. "This is too warm work, Hardy, to last long."', source: BEATTY },
  { clock: '12:04', title: 'Through the line', at: [-58, 17, -50], to: [6, 9, -15], drift: [16, 2, -6], fov: 46, ...CLOSE, hurt: { ...SHOT, holes: 0.45, wreck: true }, fleet: 'rake', fire: -1,
    text: 'She has lost about twenty men killed without firing a gun. Her mizzen topmast is over the side and her wheel is shot to pieces, so she is steered by the tiller, down in the gunroom. Now she passes close under the stern of Bucentaure, Villeneuve’s flagship, and her port guns fire in turn through the cabin windows, down the whole length of the ship.', source: `${BEATTY}; ${WP} (which puts this at 12:45)` },
  { clock: '12:20', title: 'Aboard the Redoutable', at: [66, 33, -52], to: [4, 9, 12], drift: [-16, 5, -4], fov: 46, ...CLOSE, hurt: { ...SHOT, holes: 0.6, wreck: true }, fleet: 'aboard', fire: 1, shoot: { rate: 1.6, reach: 700 },
    text: 'With her tiller ropes shot away, Victory runs aboard the Redoutable. Then Temeraire comes up on the Frenchman’s other side, with Fougueux beyond: four ships of the line locked together, "as compact a tier as if they had been moored". Victory’s guns touch the enemy’s side.', source: BEATTY },
  { clock: '1:15', title: 'Nelson falls', deck: 'qd', at: [-10.9, 1.65, -0.9], to: [-6, 3.0, 5], drift: [0.35, 0, -0.2], ...CLOSE, hurt: { ...SHOT, holes: 0.75 }, fleet: 'aboard', snipe: true, shoot: { rate: 0.8, reach: 700 },
    text: 'Marksmen in Redoutable’s mizzen top fire down on the quarterdeck, hardly fifteen yards away. Nelson is walking with Hardy, and turning, when a ball goes through his left shoulder and into his spine. "They have done for me at last, Hardy." Hardy hopes not. "Yes. My backbone is shot through."', source: BEATTY },
  { clock: 'Soon after', title: 'The cockpit', below: 'berth', deck: 'orlop', at: [-11.3, 1.5, -0.5], to: [-13.8, 0.85, 0.2], drift: [-0.7, 0, -0.2], ...CLOSE, hurt: { ...SHOT, holes: 0.75 }, fleet: 'aboard',
    text: 'He is carried below with a handkerchief over his face, so that the crew shall not know. Below the waterline the surgeon, William Beatty, is working by lantern light, with about forty wounded brought to him at that moment. "Ah, Mr Beatty! You can do nothing for me."', source: BEATTY },
  { clock: '1:30', title: 'The Redoutable strikes', below: 'berth', at: [70, 33, -10], to: [4, 6, 13], drift: [-12, 5, -4], fov: 46, ...CLOSE, hurt: { ...SHOT, holes: 0.85 }, fleet: 'struck', shoot: { rate: 1, reach: 800 },
    text: 'Between Victory and Temeraire the Redoutable is beaten to a wreck, and hauls down her colours. She has lost more than three hundred men, and will sink in tow the following evening, when the gale comes on.', source: `${BEATTY}; ${WP} (which puts the surrender at 1:55)` },
  { clock: '4:30', title: 'The death of Nelson', below: 'berth', deck: 'orlop', at: [-8.85, 1.5, -3.55], to: [-7.4, 0.62, -5.3], drift: [0.25, -0.05, -0.1], ...CLOSE, hurt: { ...SHOT, holes: 1 }, fleet: 'after',
    text: 'Hardy has been down to tell him that the day is won. "Thank God, I have done my duty," he says again and again, for as long as he can speak. He dies two and three quarter hours by the surgeon’s reckoning after he was hit, as the last distant guns are heard.', source: `${BEATTY}. (From 1:15 to 4:30 is longer; Beatty gives both.)` },
  { clock: 'Evening', title: 'After the battle', below: 'gone', at: [84, 13, 46], to: [10, 15, 10], drift: [-6, 2, -18], fov: 44, pose: 'close', wind: [-160, 0.24], time: 'dusk', hurt: { ...SHOT, holes: 1 }, fleet: 'after',
    text: 'Twenty of the enemy’s ships are taken, and not one of Nelson’s. But a gale follows, and most of the prizes break their tow ropes, and many are lost. Victory, badly cut up, carries Nelson’s body to Gibraltar and then home.', source: WP },
];
