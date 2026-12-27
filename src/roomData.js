// Interior arrangement at Trafalgar, deck by deck. Positions are in ship metres (x: stern -28 to
// bow +28; z: port negative, starboard positive). Walls list the sides that get a bulkhead:
// 'fore' | 'aft' | 'port' | 'stbd', or [side, doorway offset in metres along the wall].
//
// Sources: Wikipedia "HMS Victory" (citing McGowan); archived hms-victory.com deck pages; NMRN
// learning sheet and conservation log; Beatty's Narrative (1807); modellers' readings of McKay's
// plans (shipsofscale "Inside Out", Henk van Luinen). Sides and exact positions mostly rest on the
// modellers' readings, so they are approximate.

import { HANGING } from './config.js';

export const DECK_ABOVE = { hold: 'orlop', orlop: 'lower', lower: 'middle', middle: 'upper', upper: 'qd', qd: 'poop' };
export const LEVEL_OF = { qd: 'quarterdeck', upper: 'upper', middle: 'middle', lower: 'lower', orlop: 'orlop', hold: 'hold' };
export const DECK_NAMES = {
  qd: 'Quarterdeck and forecastle', upper: 'Upper gun deck', middle: 'Middle gun deck',
  lower: 'Lower gun deck', orlop: 'Orlop', hold: 'Hold',
};

const S = {
  wp: 'Wikipedia, "HMS Victory" (citing McGowan)',
  hv: 'HMS Victory official site (archived deck pages)',
  nmrn: 'National Museum of the Royal Navy',
  beatty: "Beatty, Authentic Narrative of the Death of Lord Nelson (1807)",
  mckay: "modellers' readings of McKay's plans",
  goodwin: 'P. Goodwin, thesis on the building of HMS Victory (St Andrews, 1998)',
  cmp: "HMS Victory Conservation Management Plan (National Museum of the Royal Navy), deck plans and section of the ship as restored",
};

export const ROOMS = [
  // ---- Quarter galleries (out: the side they hang from); before the cabins, whose bounds they overlap ----
  { deck: 'upper', name: "Admiral's quarter gallery (starboard)", out: 1, x0: -28.55, x1: -26.75, z0: 6.2, z1: 7.8,
    note: "A glazed closet hung out over the water, reached by a door from the great cabin. Quarter galleries gave officers light, a view along the ship's side, and a private privy: the seat of ease at the after end emptied straight into the sea.", source: 'general practice in ships of the period; the fittings shown are assumed' },
  { deck: 'upper', name: "Admiral's quarter gallery (larboard)", out: -1, x0: -28.55, x1: -26.75, z0: -7.8, z1: -6.2,
    note: "The larboard twin of the admiral's gallery, with its seat of ease aft and a washstand forward. The men had only the open seats at the ship's head.", source: 'general practice in ships of the period; the fittings shown are assumed' },
  { deck: 'middle', name: 'Wardroom quarter gallery (starboard)', out: 1, x0: -28.55, x1: -26.75, z0: 6.2, z1: 7.8,
    note: "The lower storey of the starboard gallery, opening from the First Lieutenant's cabin, who had the use of it.", source: 'general practice in ships of the period; the fittings shown are assumed' },
  { deck: 'middle', name: 'Wardroom quarter gallery (larboard)', out: -1, x0: -28.55, x1: -26.75, z0: -7.8, z1: -6.2,
    note: "The lower storey of the larboard gallery, opening from the lieutenants' cabins.", source: 'general practice in ships of the period; the fittings shown are assumed' },

  // ---- Quarterdeck, under the poop ----
  { deck: 'qd', name: "Captain Hardy's day cabin", x0: -30.3, x1: -25.2, z0: -7, z1: 7, walls: [['fore', 7]],
    note: "The aftermost part of the quarterdeck, under the poop, lit by the stern windows. Hardy's day cabin held two guns, cleared away like the rest of the ship for battle.", source: `${S.wp}; photo captions` },
  { deck: 'qd', name: "Captain's dining cabin", x0: -25.2, x1: -21.2, z0: -7, z1: 1.3, walls: [],
    note: 'Where the captain dined, often with his officers: to larboard, as the ship is shown today.', source: `photo captions; ${S.mckay}` },
  { deck: 'qd', name: "Captain's bed place", x0: -25.2, x1: -21.2, z0: 1.3, z1: 7, walls: [['port', 1.0]],
    note: "Hardy's sleeping cabin, part of his quarters under the poop.", source: 'photo captions (medium confidence)' },
  { deck: 'qd', name: "Master's cabin", x0: -21.2, x1: -17.2, z0: -7, z1: -2.5, walls: [['stbd', 0.75], 'fore'],
    note: 'The master was responsible for navigation. His cabin was on the larboard (port) side, beside the wheel.', source: `R. Fraser / P. Milford deck notes; ${S.mckay}` },
  { deck: 'qd', name: "Secretary's cabin", x0: -21.2, x1: -17.2, z0: 2.5, z1: 7, walls: [['port', 0.75], 'fore'],
    note: "Nelson's secretary, John Scott, was killed early in the battle. His cabin was to starboard of the wheel; today it is shown as the purser's.", source: 'R. Fraser / P. Milford deck notes (medium confidence)' },
  { deck: 'qd', name: 'Wheel', obj: true, x0: -18.3, x1: -16.9, z0: -1, z1: 1, lx: -17.6, ly: 2.4,
    note: 'The double wheel stands under the edge of the poop, close before the mizzen mast, with the binnacle (compass) forward of it. Its shape and place follow the museum\'s deck plan and the wheel she carries today, a later one. At Trafalgar the wheel was shot away and she was steered from the gunroom below. The tiller ropes go down from the barrel of the wheel through two decks, then out under the beams to the sides and back to the tiller; the way shown is assumed.', source: `${S.hv}; ${S.beatty}` },
  { deck: 'qd', name: 'Where Nelson fell', x0: -9, x1: -7, z0: 1, z1: 3, ly: 0.6,
    note: 'Nelson was shot by a French marksman in the mizzen top of the Redoutable at about 1:15 pm while walking the quarterdeck with Hardy. A brass plaque marks the spot today; its exact position here is approximate.', source: `${S.hv}; ${S.beatty}` },
  { deck: 'qd', name: 'Forecastle', x0: 16, x1: 20, z0: -1, z1: 1, ly: 1.8,
    note: 'Two 12-pounders and two 68-pounder carronades, the belfry and the galley chimney. The bell struck the half-hours of each watch.', source: S.wp },

  // ---- Upper gun deck: Nelson's quarters aft ----
  { deck: 'upper', name: 'Great cabin', x0: -30, x1: -25, z0: -7.4, z1: 7.4, walls: [['fore', 7.4]],
    note: "Nelson's day cabin and office at the stern windows, where he wrote his last prayer on the morning of the battle. With the dining cabin and sleeping quarters it took up about a quarter of the deck. His coffin later stood in the after part of this cabin.", source: `${S.hv}; ${S.beatty}` },
  { deck: 'upper', name: 'Dining cabin', x0: -25, x1: -18.55, z0: -7.4, z1: 7.4, walls: [['fore', 5.5]],
    note: "Where Nelson entertained his captains: the 'Band of Brothers' dined here before Trafalgar.", source: S.hv },
  { deck: 'upper', name: "Nelson's sleeping cabin", x0: -18.55, x1: -15.65, z0: 1.2, z1: 7.4, walls: [['port', 1.3], 'fore'],
    note: "Nelson's cot hung between two 12-pounders. Which side it was on is not recorded in the sources found; it is shown to starboard.", source: 'R. Fraser / P. Milford deck notes (side not found)' },
  { deck: 'upper', name: 'Steerage (ante-room)', x0: -18.55, x1: -12.95, z0: -7.4, z1: 1.2, walls: [['fore', 6.0]],
    note: "An ante-room for the admiral's clerks and secretary, leading to the dining and day cabins.", source: S.hv },
  { deck: 'upper', name: 'Sick berth', x0: 21.3, x1: 26.7, z0: 1.4, z1: 6, walls: [['aft', 0.75], 'port'],
    note: 'Forward, in the bow under the forecastle, where the air was best. Cots hung over the guns; the surgeon worked just forward of the foremast. In battle the wounded were taken below to the cockpit instead. The side is uncertain.', source: `${S.nmrn}; ${S.mckay}` },

  // ---- Middle gun deck ----
  { deck: 'middle', name: 'Wardroom', x0: -29.4, x1: -18.25, z0: -2.9, z1: 2.9, walls: [['fore', 4.75]],
    note: "The commissioned officers' mess, aft, with a long table over the rudder head and the officers' cabins along both sides.", source: `${S.wp}; ${S.mckay}` },
  { deck: 'middle', name: "First Lieutenant's cabin", x0: -26.4, x1: -21.7, z0: 2.9, z1: 7.6, walls: [['port', 2.3], 'fore'],
    note: 'On the starboard side, with the use of the starboard quarter gallery.', source: `${S.mckay} (low-medium confidence)` },
  { deck: 'middle', name: "Officer's cabin", x0: -21.7, x1: -17.8, z0: 2.9, z1: 7.6, walls: [['port', 3.15], 'fore'], lx: -20,
    note: 'One of seven small cabins of lieutenants and senior officers round the wardroom, separated by light partitions that could be taken down when the ship cleared for action.', source: S.mckay },
  { deck: 'middle', name: "Officers' pantry", x0: -17.8, x1: -14.6, z0: 2.9, z1: 7.6, walls: [['port', 0.75], 'fore'],
    note: "The wardroom's pantry, around the mizzen mast.", source: `${S.mckay} (low-medium confidence)` },
  { deck: 'middle', name: "Officer's cabin, aft", x0: -26.4, x1: -21.7, z0: -7.6, z1: -2.9, walls: [['stbd', 2.3], 'fore'],
    note: 'The aftermost of the lieutenants\' cabins on the larboard side of the wardroom, each with its own door.', source: S.mckay },
  { deck: 'middle', name: "Officer's cabin, larboard", x0: -21.7, x1: -18.5, z0: -7.6, z1: -2.9, walls: [['stbd', 0.75], 'fore'],
    note: 'Another of the lieutenants\' cabins. A 24-pounder shared each of them, and in action the light walls came down so that it could be fought.', source: S.mckay },
  { deck: 'middle', name: "Officer's cabin, by the mizzen", x0: -18.5, x1: -14.6, z0: -7.6, z1: -2.9, walls: [['stbd', 1.3], 'fore'],
    note: 'The foremost of the cabins on this side, abreast of the mizzen mast.', source: S.mckay },
  { deck: 'middle', name: 'Main capstan', obj: true, x0: -12.6, x1: -11.4, z0: -0.6, z1: 0.6, ly: 1.7,
    note: 'Abaft the mainmast. Its drumhead is on this deck, with a second drumhead below on the lower deck, so men on two decks could heave on the bars at once to weigh the anchors. The anchor cable was too thick to go round it: an endless rope, the messenger, ran from the lower drumhead to the bow and back, and the cable was nipped to that. It is rigged when she lies at anchor.', source: `${S.nmrn} conservation log` },
  { deck: 'middle', name: 'Jeer capstan', obj: true, x0: 6.6, x1: 7.8, z0: -0.6, z1: 0.6, ly: 1.7,
    note: 'Forward of the mainmast, used to sway up the heavy lower yards and for other heavy lifts.', source: `${S.nmrn} conservation log` },
  { deck: 'middle', name: 'Galley (Brodie stove)', x0: 17.0, x1: 20.4, z0: -2.2, z1: 2.2, ly: 1.6,
    note: "Under the forecastle, some way abaft the foremast, on a stone hearth, with its flue going straight up on the middle line. The iron Brodie stove cooked for some 820 men and distilled a little fresh water. It stands where the museum's plans have it; the stove now aboard dates from the 1920s.", source: `${S.cmp}; ${S.nmrn}` },
  { deck: 'middle', name: 'Galley pantry', x0: 15.35, x1: 16.95, z0: -1.8, z1: 1.8, walls: ['aft', ['port', 1.05], ['stbd', 1.05]],
    note: 'Behind (abaft) the galley, with a door on each side.', source: `${S.cmp}; ${S.mckay}` },

  // ---- Lower gun deck ----
  { deck: 'lower', name: 'Gunroom', x0: -28.6, x1: -21.35, z0: -6.6, z1: 6.6, walls: [],
    note: "Aft on this deck: the gunner's domain and the junior officers' mess, with the tiller sweeping overhead. Some sources put a gun room on the orlop instead. After the wheel was shot away Victory was steered from here.", source: `${S.wp} (Gunroom); ${S.beatty}` },
  { deck: 'lower', name: 'Crew messes', x0: -12, x1: 12, z0: 3.5, z1: 5.5, lx: -4, lz: 4.6,
    note: 'About 600 men ate here and 460 slept, in hammocks slung from the beams in rows 14 inches wide. Messes of up to a dozen men ate at tables hung between the guns.', source: `${S.hv}; ${S.nmrn}` },
  { deck: 'lower', name: 'Chain pumps', obj: true, x0: -1, x1: 1, z0: 1.4, z1: 2.6,
    note: 'Two chain pumps each side of the mainmast drew water from the well in the hold; the elm-tree pump beside them lifted clean sea water through a pipe from the ship\'s bottom, to wash the decks.', source: `on-board placard; ${S.mckay}; for the elm-tree pump\'s water, general practice` },
  { deck: 'lower', name: 'Riding bitts', obj: true, x0: 20, x1: 21, z0: -1, z1: 1, ly: 1.4,
    note: 'The great timbers that held the anchor cables: two pairs, one abaft the other. Their posts ran down to the hold. Forward of them, the hawse holes and the manger that caught water coming in with the cables.', source: S.mckay },

  // ---- Orlop ----
  { deck: 'orlop', name: 'Bread room', x0: -27, x1: -23.5, z0: -6, z1: 6, walls: [['fore', 8.85]],
    note: 'Right aft, lined to keep out damp and rats: ship\'s biscuit for months at sea.', source: S.mckay },
  { deck: 'orlop', name: 'Flour room', x0: -23.5, x1: -21.2, z0: -6.5, z1: 6.5, walls: [['fore', 7.35]],
    note: 'Flour for the cook, by the bread room.', source: S.cmp },
  { deck: 'orlop', name: 'After hanging magazine', x0: -10.925, x1: -8.1, z0: -1.55, z1: 1.55, deep: HANGING.deep, walls: ['aft', ['fore', 1.05], 'port', 'stbd'],
    note: 'Filled cartridges, ready for the after guns: brought here from the grand magazine before a fight, so that no loose powder was handled near the guns. It hangs down through the orlop into the hold, well below the water, where no shot could reach it. A few steps lead down from the door.', source: S.cmp },
  { deck: 'orlop', name: "Steward's room", x0: -21.2, x1: -18.2, z0: -6.5, z1: -1.6, walls: [['fore', 3.2], 'stbd'],
    note: 'The steward issued provisions from here, by the bread room and the flour.', source: S.cmp },
  { deck: 'orlop', name: 'Dispensary', x0: -21.2, x1: -18.2, z0: 1.6, z1: 6.5, walls: [['fore', 1.7], 'port'],
    note: "The surgeon's drugs, bottles and instruments, close to the cockpit.", source: S.cmp },
  { deck: 'orlop', name: "Purser's cabin", x0: -17.2, x1: -14.3, z0: -6.3, z1: -3.3, walls: ['aft', 'fore', ['stbd', 1.5]],
    note: "Walter Burke, the purser, kept his books here. He helped the surgeon with the wounded, and held Nelson's bed as he died.", source: `${S.cmp}; ${S.beatty}` },
  { deck: 'orlop', name: "Purser's store", x0: -14.3, x1: -12.4, z0: -6.3, z1: -3.3, walls: ['fore', ['stbd', 0.95]],
    note: "The purser's stock: clothing, tobacco, soap and candles, sold to the men.", source: S.cmp },
  { deck: 'orlop', name: "Marines' clothes store", x0: -12.4, x1: -10.9, z0: -6.3, z1: -3.3, walls: ['fore', ['stbd', 0.75]],
    note: 'Store for the uniforms and kit of the 146 Royal Marines aboard.', source: S.cmp },
  { deck: 'orlop', name: "Steward's cabin", x0: -10.9, x1: -9.35, z0: -6.3, z1: -3.3, walls: [['stbd', 0.75]],
    note: "The steward's own small cabin, foremost of the row to larboard.", source: S.cmp },
  { deck: 'orlop', name: "Surgeon's cabin", x0: -17.2, x1: -14.3, z0: 3.3, z1: 6.3, walls: ['aft', 'fore', ['port', 0.75]],
    note: 'William Beatty, the surgeon, kept his cabin beside the cockpit.', source: S.cmp },
  { deck: 'orlop', name: "Captain's store", x0: -14.3, x1: -12.4, z0: 3.3, z1: 6.3, walls: ['fore', ['port', 0.95]],
    note: "Hardy's own wine and provisions: a captain bought his own.", source: S.cmp },
  { deck: 'orlop', name: "Lieutenants' store", x0: -12.4, x1: -9.35, z0: 3.3, z1: 6.3, walls: ['fore', ['port', 1.5]],
    note: "Stores of the wardroom mess, which the lieutenants paid for between them.", source: S.cmp },
  { deck: 'orlop', name: 'Cockpit', x0: -17.2, x1: -10.9, z0: -3.3, z1: 3.3, ly: 0.9,
    note: "In battle the surgeon's station. Beatty's journal lists 102 wounded that day; he operated by lantern light below the waterline, safe from shot.", source: `${S.hv}; ${S.beatty}; National Archives, Beatty's journal` },
  { deck: 'orlop', name: "Midshipmen's berth (where Nelson died)", x0: -9.35, x1: -5.6, z0: -6.3, z1: -1.75, walls: [['aft', 3.75], 'fore', 'stbd'],
    lx: -7.4, lz: -3.9,
    note: "Nelson was carried to one of the midshipmen's berths on the larboard side, and died here at about 4:30 pm, three hours after he was shot. Beatty, who was there, wrote down his last words. For long the place was marked further aft. Peter Goodwin argued from Devis's painting, the ship's timbers and the crowd of wounded aft that he lay further forward, toward the cable tier, and the mark was moved. The exact spot, and the walls round it, are judged.", source: `${S.beatty}; ${S.goodwin}` },
  { deck: 'orlop', name: 'Pump room', x0: -4, x1: -1, z0: -1.5, z1: 1.5, ly: 0.9,
    note: 'Around the mainmast, over the well, where the pump chains ran down.', source: S.mckay },
  { deck: 'orlop', name: 'Cable tiers', x0: 0.5, x1: 12, z0: 2.6, z1: 6, lx: 6.5, lz: 4.2,
    note: 'The great hemp anchor cables were coiled down here on both sides when the anchors were up.', source: S.mckay },
  ...[1, -1].map((s) => ({ deck: 'orlop', name: `Carpenter's walk (${s > 0 ? 'starboard' : 'larboard'})`, x0: -16, x1: 17, z0: s > 0 ? 6.45 : -7.4, z1: s > 0 ? 7.4 : -6.45, lx: s > 0 ? -2 : 1, lz: s * 6.9, ly: 0.9,
    note: "A passage kept clear along the ship's side, near the waterline. In action the carpenter and his mates went up and down it to find shot holes and drive plugs into them. How far aft hers ran is not known here: it is shown up to the cabins.", source: `${S.mckay}; extent assumed` })),
  { deck: 'orlop', name: "Boatswain's store", x0: 14, x1: 17.05, z0: -6, z1: -1.6, walls: ['aft', ['stbd', 1.8], 'fore'],
    note: "To larboard: spare rope, blocks and rigging stores, and the boatswain's cabin.", source: `${S.cmp}; ${S.goodwin}` },
  { deck: 'orlop', name: "Carpenter's workshop", x0: 14, x1: 17.05, z0: 1.6, z1: 6, walls: ['aft', ['port', 1.8], 'fore'],
    note: "To starboard. The carpenter and his crew plugged shot holes from the carpenter's walk along the hull during the battle.", source: `${S.cmp}; ${S.goodwin}` },
  { deck: 'orlop', name: 'Sail room', x0: 17.05, x1: 18.7, z0: -5.4, z1: -0.95, walls: [['stbd', 0.56], 'fore'],
    note: 'Spare sails, kept forward and dry.', source: S.cmp },
  { deck: 'orlop', name: "Gunner's store", x0: 17.05, x1: 18.7, z0: 0.95, z1: 5.4, walls: [['port', 0.56], 'fore'],
    note: "The gunner's gear: tackles, rammers, sponges, locks and wads. It lies next to the way down to the magazine, which was his charge.", source: S.cmp },
  { deck: 'orlop', name: 'Magazine lobby', x0: 18.7, x1: 23.6, z0: -2.1, z1: 2.1, walls: [['aft', 2.1], 'fore', 'port', 'stbd'],
    note: 'The one way down to the grand magazine: a hatch and a ladder, kept under guard, among the gunner\'s stores. The hatch is shown on the middle line; on the plan it lies a little to starboard.', source: S.cmp },
  { deck: 'orlop', name: 'Fore hanging magazine', x0: 8.475, x1: 11.31, z0: -1.55, z1: 1.55, deep: HANGING.deep, walls: ['aft', 'fore', 'port', ['stbd', 2.27]],
    note: 'Filled cartridges, ready for the forward guns, between the cable tiers. Boys carried them from here to the guns, one at a time in a closed box. Like the after one it hangs down into the hold, its floor 0.8 m below the deck. The plan has its way in at the fore corners; here the door is in the side, beside the landing.', source: S.cmp },
  { deck: 'orlop', name: 'Sail room amidships', x0: 4.75, x1: 8.05, z0: -1.3, z1: 1.3, slats: true, walls: [['aft', 1.3], 'fore', 'port', 'stbd'],
    note: 'Spare sails, between the cable tiers. Its walls are of open battens, so that the air passes through and the canvas does not rot.', source: S.cmp },

  // ---- Hold ----
  { deck: 'hold', name: 'Lower bread room', x0: -20.6, x1: -17.5, z0: -3, z1: 3, walls: [], ly: 1.4,
    note: 'The run of the ship, right aft, below the bread room on the orlop: more biscuit, in bags and casks.', source: S.cmp },
  { deck: 'hold', name: 'Spirit room', x0: -17.5, x1: -13.75, z0: -4.5, z1: 4.5, walls: [['aft', 3.05], ['fore', 3.6]], ly: 1.4,
    note: 'Rum, brandy and wine, kept locked. No flame was allowed here either. That she had such a room aft is recorded; how far it reached is judged.', source: S.goodwin },
  { deck: 'hold', name: 'Fish room', x0: -13.75, x1: -11.7, z0: -5, z1: 5, walls: [['fore', 4.1]], ly: 1.4,
    note: 'At first for salt fish, later for other stores too. That she had one is recorded; how far it reached is judged.', source: S.goodwin },
  { deck: 'hold', name: 'After hold', x0: -11.7, x1: -4.5, z0: -4, z1: 4, lx: -8.5, ly: 1.4,
    note: 'More casks of water and provisions. There was once a second powder magazine aft; it was taken out in 1783, when she got her two hanging magazines.', source: S.goodwin },
  { deck: 'hold', name: 'Well and shot lockers', obj: true, x0: -4.5, x1: -0.5, z0: -1.8, z1: 1.8, walls: ['aft', 'fore', 'port', 'stbd'],
    note: 'Around the foot of the mainmast: the well, where the pumps drew from, with the shot lockers forward and aft of it.', source: `${S.mckay}; Longridge` },
  { deck: 'hold', name: 'Main hold', x0: -0.5, x1: 14.4, z0: -4, z1: 4, lx: 7, ly: 1.4,
    note: 'Water casks bedded on iron and shingle ballast: enough fresh water for several months, with beer, salt beef and pork.', source: S.mckay },
  { deck: 'hold', name: 'Coal hole', x0: 14.4, x1: 16.3, z0: -2.65, z1: 2.65, walls: [['aft', 2.65], 'fore', 'port', 'stbd'], wide: { fore: [-5, 5] }, copper: { fore: 'out' }, ly: 1.4,
    note: 'Coal for the galley stove, right abaft the grand magazine and shut off from it: there was no door between the two.', source: S.cmp },
  { deck: 'hold', name: 'Grand magazine: the pallating flat', x0: 16.36, x1: 19.6, z0: -4.4, z1: 4.4, taper: [3.8, 2.95], walls: [['fore', 3.15], 'port', 'stbd'], copper: { fore: 'both', port: 'in', stbd: 'in' }, lx: 17.8, ly: 2.6,
    note: "Below the waterline, in the fore part of the hold, on a raised floor that kept it dry. The ship's main stock of gunpowder lay here in barrels, up to 35 tons of it by the figure commonly given, which is more than the barrels shown. The walls are sheathed with copper against sparks and rats; men wore felt slippers and nothing of iron was allowed inside. The magazine aboard today is a replica; its rooms and floor follow the museum's plans.", source: `${S.cmp}; ${S.wp}` },
  { deck: 'hold', name: 'Filling room', x0: 19.6, x1: 23.5, z0: -3.5, z1: 3.5, taper: [2.95, 1.7], walls: ['fore', 'port', 'stbd'], copper: { fore: 'in', port: 'in', stbd: 'in' }, lx: 21.4, ly: 2.6,
    note: 'Part of the grand magazine, about the foot of the foremast. Here powder was made up into cartridges and laid on racks. The ladder leads up to the orlop, the only way in; light comes through glass from the lamp room.', source: `${S.cmp}; ${S.wp}` },
  { deck: 'hold', name: 'Lamp room', obj: true, x0: 23.5, x1: 25.1, z0: -1.9, z1: 1.9, walls: [], lx: 24.4, ly: 2.6,
    note: 'The foremost room of the grand magazine. Lanterns burned here behind thick glass and lit the filling room, so that no flame came near the powder. It had an entrance of its own from the orlop, which is not shown.', source: `${S.cmp}; ${S.wp}` },
];

// Things in the open air that have a story of their own: a label and a note, but nothing to cut away. at: where the
// label hangs over the deck; eye, look: a good place to see it from.
export const PLACES = [
  { deck: 'upper', name: "The heads: the crew's toilets", at: [29.6, 1.35, 1.6], eye: [30.6, 12.4, 5.0], look: [29.6, 6.3, 0.9],
    note: "Six open seats for some 800 men, three on each side over the water. Being at the ship's head gave toilets the name sailors still use. They had no privacy and lay open to wind and spray. Officers had closets in the quarter galleries aft.",
    source: "J. Stockwin, \"Spending a penny at sea\" (about half a dozen seats for some 800 men); the exact number and places of Victory's seats are assumed" },
  { deck: 'upper', name: 'Roundhouse (for the sick)', at: [27.4, 2.5, 3.35], eye: [33.2, 10.4, 7.4], look: [27.2, 7.1, 3.3],
    note: 'One of two enclosed toilets, at the corners of the bulkhead. They were built for petty officers; from 1801 one was kept for the men in the sick berth. It is shown here on the starboard side, next to the sick berth.',
    source: 'J. Stockwin, "Spending a penny at sea", on ships of the line; which of the two was kept for the sick is assumed from where the sick berth lies' },
  { deck: 'upper', name: 'Roundhouse (petty officers)', at: [27.4, 2.5, -3.35], eye: [33.2, 10.4, -7.4], look: [27.2, 7.1, -3.3],
    note: 'The larboard one of the two enclosed toilets at the corners of the bulkhead, for the use of petty officers. It gave them some privacy, which the open seats did not.',
    source: 'J. Stockwin, "Spending a penny at sea"; the side is assumed' },
  { deck: 'qd', name: 'Washing place', at: [23.05, 1.3, 3.0], eye: [25.4, 10.6, 0.9], look: [23.0, 8.1, 3.1],
    note: 'There were no showers and no bathroom. Men washed on deck, out of tubs and buckets of sea water; fresh water was for drinking and cooking. Soap barely lathers in salt water.',
    source: 'general practice of the period; the place and the things shown are assumed' },
  { deck: 'qd', name: "The ship's boats", at: [6.4, 2.3, 0], eye: [15.1, 16.5, 9.5], look: [6.2, 8.4, 0],
    note: 'Victory carried six boats: a launch of 34 ft, a barge of 32, a pinnace of 28, two cutters of 25 on the quarters, and one of 18, shown stowed inside the launch. They were working boats, for stores, anchors, landing parties and officers. They were never meant as lifeboats, and could never have held all of her 821 men.',
    source: "the set and lengths: nelsonsnavy.co.uk, \"Ships and Tactics\". Not all agree: the Caldercraft plans count four boats at Trafalgar, and a drawing in the papers of William Rivers, her gunner, shows a different set. Breadths, depths, build, colours and the place of the smallest are assumed" },
];
