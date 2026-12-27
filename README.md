# HMS Victory — Interactive 3D Model

An interactive, browser-based 3D model of HMS Victory as she was at Trafalgar (1805),
built with Three.js. Opens as a static page, no install needed.

**Live:** https://orelmag.github.io/HMS-Victory/

## Pictures

Click a picture to see it at 3840 x 2160.

[![HMS Victory under full sail, seen from the port quarter](screenshots/full-sail.jpg)](screenshots/4k/full-sail.jpg)

[![The whole ship cut open down the middle, from the poop to the keel](screenshots/section.jpg)](screenshots/4k/section.jpg)

The whole ship cut open down the middle, from the poop to the keel, with the crew at dinner between the guns.

| | |
|---|---|
| [![The after part cut open: the cabins, the wardroom and the gunroom](screenshots/section-aft.jpg)](screenshots/4k/section-aft.jpg)<br>The after part cut open: the cabins, the wardroom and the gunroom | [![The fore part cut open, from the belfry to the grand magazine in the hold](screenshots/section-fore.jpg)](screenshots/4k/section-fore.jpg)<br>The fore part cut open, from the belfry to the grand magazine in the hold |
| [![The upper gun deck with the decks above lifted off, Nelson's cabins nearest](screenshots/upper-deck.jpg)](screenshots/4k/upper-deck.jpg)<br>The upper gun deck with the decks above lifted off, Nelson's cabins nearest | [![The stern and quarter galleries, at anchor](screenshots/stern.jpg)](screenshots/4k/stern.jpg)<br>The stern and quarter galleries, at anchor |
| [![The figurehead and the rails of the head](screenshots/figurehead.jpg)](screenshots/4k/figurehead.jpg)<br>The figurehead and the rails of the head | [![Nelson at the desk in the great cabin](screenshots/great-cabin.jpg)](screenshots/4k/great-cabin.jpg)<br>Nelson at the desk in the great cabin |
| [![The galley and its iron stove](screenshots/galley.jpg)](screenshots/4k/galley.jpg)<br>The galley and its iron stove | [![Trafalgar: "England expects" goes up, with the enemy along the horizon](screenshots/signal.jpg)](screenshots/4k/signal.jpg)<br>Trafalgar: "England expects" goes up, with the enemy along the horizon |
| [![A rolling broadside, gun by gun from forward aft](screenshots/broadside.jpg)](screenshots/4k/broadside.jpg)<br>A rolling broadside, gun by gun from forward aft | [![Nelson and Hardy on the quarterdeck, alongside the Redoutable](screenshots/quarterdeck.jpg)](screenshots/4k/quarterdeck.jpg)<br>Nelson and Hardy on the quarterdeck, alongside the Redoutable |
| [![The grand magazine: powder, filling room and lamp room, shut off from the hold](screenshots/magazine.jpg)](screenshots/4k/magazine.jpg)<br>The grand magazine: powder, filling room and lamp room, shut off from the hold | |
| [![Sailing into the sunset](screenshots/evening.jpg)](screenshots/4k/evening.jpg)<br>Sailing into the sunset | [![At anchor by night, with the stern lanterns lit](screenshots/night.jpg)](screenshots/4k/night.jpg)<br>At anchor by night, with the stern lanterns lit |

<details><summary>More pictures</summary>

| | |
|---|---|
| [![The bow, with sails furled](screenshots/bow.jpg)](screenshots/bow.jpg)<br>The bow, with sails furled | [![The forecastle under sail](screenshots/forecastle.jpg)](screenshots/forecastle.jpg)<br>The forecastle under sail |
| [![The wheel, binnacle and mizzen mast under the poop](screenshots/wheel.jpg)](screenshots/wheel.jpg)<br>The wheel, binnacle and mizzen mast under the poop | [![The crew at their mess tables, between the guns](screenshots/crew-messes.jpg)](screenshots/crew-messes.jpg)<br>The crew at their mess tables, between the guns |
| [![The 32-pounders, cleared for action](screenshots/great-guns.jpg)](screenshots/great-guns.jpg)<br>The 32-pounders, cleared for action | [![The gunroom: the tiller, which the wheel moves](screenshots/gunroom.jpg)](screenshots/gunroom.jpg)<br>The gunroom: the tiller, which the wheel moves |

</details>

All of these are drawn by the page itself; `node tools/gallery.mjs` renders them again after the model changes.

## Planned features

### Exterior
- 104-gun first-rate hull with three gun decks, stern and quarter galleries
- Bow and stern as she carries them at Portsmouth, where she was restored to her 1805 state: the flat beakhead bulkhead with its
  roundhouses and the open head before it, the knee of the head carried down to the keel, three storeys of quarter galleries in one
  with the stern, a round tuck under the counter, bulwarks that drop at the waist and rise to the poop, and the stern chase ports with
  their lids down (`BEAK`, `GALLERY`, `RAILS` and `wEnd` in `src/config.js`)
- 1805 "Nelson chequer" livery as read from the dockyard accounts by Goodwin: slate-grey "black",
  pale yellow bands, black port lids, no red paint
- 104 guns: 30 x 32-pdr, 28 x 24-pdr, 30 x 12-pdr, 12 x 12-pdr on the quarterdeck, and on the
  forecastle 2 x 12-pdr and 2 x 68-pdr carronades
- Six boats, by their recorded lengths: launch (34 ft), barge (32), pinnace (28), two cutters (25) on the quarters, and an
  18 ft cutter stowed inside the launch. Sizes are in `BOATS` in `src/config.js`. Sources differ on the set she had at
  Trafalgar; breadths, depths, build, colours and where the smallest was stowed are assumed
- The heads: six open seats over the water, three a side, and two roundhouses. A washing place on the forecastle (assumed; no showers)
- Lead scuppers along the three gun decks (their number and places are assumed); boomkins at the head for the fore tacks; linings on the bow
  where the anchors come up, and at anchor a fish davit rigged on the starboard bow (one side only, its position assumed)
- At anchor, **Hoist out the pinnace** (`?boat=out`): tackles from the mastheads lift her off the skids, tackles from the yardarms sway her over the
  side, and she is lowered into the water (`src/hoist.js`). By day and in the dry, two windsails lead fresh air down the main hatch; how many she
  rigged, and where, is assumed
- Seven anchors, Nelson's Vice-Admiral of the White flag at the fore, white ensign
- Four switchable poses with animated transitions:
  - **Full sail**: all plain sail set
  - **Trafalgar, 1805**: very light wind from astern, studding sails set, ports open and guns run out,
    Union flags on the fore topgallant stay (Nelson's order of 10 October 1805) and the main topmast stay
  - **Cleared for action**: fighting sail, ports open, guns run out, broadside
  - **At anchor**: sails furled, topsail yards lowered, bower let go, ensign and union jack on their staffs, which are down under sail

### How she sails
- Wind from a light air to a gale (Beaufort force and knots shown), from any side. She lies no closer than
  six points (67°); closer than that her sails shiver and she loses way. About 5 knots close-hauled
  and 8 with the wind on the quarter in a fresh breeze, 9 at the very best.
- She carries the sail Beaufort's own scale allows a man-of-war: royals up to a fresh breeze (their
  yards sent down above it), topgallants and one reef in a strong breeze, two reefs in a near gale,
  three in a gale. Topmen lie out on the yards only while there is sail to handle. The topsails have
  four reef bands, the mizzen three.
- Yards brace round to the apparent wind until they bring up on the lee shrouds; she heels, the spanker
  boom swings to leeward, headsail sheets shift sides, flags and smoke go with the apparent wind.
- The sea builds with the wind, over an old swell. She rolls with a period of her own (about 9 s), and
  averages out waves shorter than herself. Off Trafalgar the swell is heavy and the wind barely moves her.

### Gunnery
- Fire either broadside, rolling from forward aft (at Trafalgar her first was to port). The guns
  recoil to their breechings and stay in while they are loaded again: about a minute and a half.
- Tampions come out when the guns are run out. In a strong breeze or more the lowest tier stays shut:
  its ports are barely 1.4 m above the water.
- At anchor the ports are triced up by day to air the decks, and shut for rain and the night. Each open port lights the deck
  before it with its patch of sky (`PORTS_GLSL` in `src/cutaway.js`), and its lid hangs from a tackle under the beams.

### Rigging
Both ends of every rope shown are fast to something, and the ropes lead as Steel's *Art of Rigging* (1806) has them
(`src/masts.js` for the stays, `src/rigging.js` for the rest of the standing rigging, `src/running.js` for the running rigging).
- Standing rigging: ten lower shrouds a side on the fore and the main and six on the mizzen, up through the lubber's hole and over the
  masthead; futtock, topmast and topgallant shrouds (these through the crosstrees and down to the top), backstays to stools abaft the channels,
  stays with their collars, the fore topmast stay through the bees and down to the bow; bobstays, bowsprit shrouds and martingale; chainplates between the gunports.
- Steering and ground tackle: the wheel moves the rudder: its ropes go down through two decks and out to the ends of the sweep, a curved timber under the beams of the gunroom, and along it to the tiller, which turns the rudder on its pintles (`src/steering.js`; the ropes' route is assumed), and, at anchor, the
  messenger from the main capstan to the bow and back, nipped to the cable. An elm-tree pump brings up sea water to wash the decks.
- Running rigging: slings, jeers, ties and halyards (those of the fore and main topsails to the channels); lifts; braces (fore to the main stay, main to the quarters,
  main topsail to the mizzen stay, crossjack across to the main shrouds, upper mizzen to the peak of the gaff); sheets, and tacks to the boomkins and the chesstrees;
  halyards and sheets of the headsails, staysails and studding sails; boom lifts, vangs, peak and throat halyards; buntlines, leechlines, clewlines, brails; footropes and stirrups,
  studding-sail booms and yards, reef bands on the topsails.
- At the bow each bower hangs from its cathead by a stopper, with a shank painter to her side. The breechings of the guns go to ringbolts inside her side.
- Sails lie against the lee shrouds and backstays when braced sharp, instead of passing through.

### Interior (fully furnished, deck by deck)
- **Quarterdeck & poop**: wheel, binnacle, watch glass and traverse board, signal flags being
  folded, boarding pikes round the mast, Captain Hardy's cabin
- **Upper gun deck**: Nelson's great cabin, the sea astern through its curtained windows, dining and
  sleeping cabins, sick berth; carpenters, cooper and livestock in the waist
- **Middle gun deck**: galley with the Brodie stove (its chimney smokes until the fire is put out for
  action), wardroom, guns, mess tables
- **Lower gun deck**: 32-pounders, hammocks and mess tables, gunroom, capstan, anchor cables led from
  the hawse holes round the bitts and below
- **Orlop**: the carpenter's walk along both sides, surgeon's cockpit, midshipmen's berths, cable tiers, storerooms
- **Hold**: casks, shot locker, ballast, pumps, coal hole, and the grand magazine: its powder store, filling room and lamp room

The planking shows its use: truck tracks behind the guns, trodden ways, damp by the pumps, tar and
soot where they belong. Go between decks with the free camera and the daylight falls away, leaving
the lanterns to do the work.

### Walking the ship as Captain Hardy
Press **Captain Hardy (from above)**. WASD or arrows to walk, Shift to run, click to walk to a spot,
walk into a ladder to climb it, Q / E to turn the view, scroll to zoom. The decks above him are
peeled away automatically, and the room labels for his deck appear. He can go all the way down
to the hold by the long ladder at the main hatch; on the orlop and in the hold the near side of
the ship is cut away instead.

He can lend a hand too: **F** (or tap the prompt) when he stands by
- the **wheel**: left and right turn her, and the wind draws ahead or aft as she comes round;
- the **bell** on the forecastle: the half-hours of the watch, struck in pairs;
- any **gun**, once she is cleared for action: stand clear of the recoil, fire, then sponge, ram, load and
  prime. Walk away and the crew finish it.

**First person** is a mode of its own (the button, or **V** from anywhere): you are Captain Thomas Hardy on his own ship, and when you look down you
see your body and legs. (The crew's own Hardy is away while you are he.) The mouse turns your head, and your body with it; Esc lets it go, a click takes
it again, and dragging works too.

| Key | |
|---|---|
| W A S D, Shift | walk, run |
| Space | jump; onto casks, chests and tables too, up to about 1.15 m |
| C | crouch, and up again |
| Left button or F | lend a hand |
| Right button (held), or scroll | the spyglass, on the open decks |
| Q, E | turn without the mouse |
| V | look from above |

On a touch screen there are Jump and Crouch buttons over the stick. He steps up kerbs by himself, stoops under the beams, and his legs go the way he walks while he
looks elsewhere. What he can stand on and pass under is worked out from the real heights of things (`src/ground.js`); the crew keep to the flat walk map.
The two doors in the beakhead bulkhead lead out to the head. He cannot go aloft, nor into the well, which is boarded up all round.

He goes up and down facing the ladder, a foot on every tread and his hands on the man-ropes. Each ladderway has two lanes: one lies
open for the ladder coming up, the other has a grating on which the next ladder stands (`flights()` in `src/climb.js` lists every
ladder with its footholds).

Doors open as he, the crew or your own eye between decks come up to them, swinging away from whoever it is, and shut again behind
(`src/doors.js`). On the tour they all stand open.

The crew use the same ladders, all one way at a time and well spaced, in line at the foot of them, and none while you stand at one.

### Label mode: what is this?
Press **What is this?** (or L) and click anything: a deck beam, a knee, a rope, a sail, a gun, a cask, a rat. It lights up, faintly even through what
stands before it, and a note says what it is, what it was for, and more that is good to know, with its source or that it is general practice. It works with the ship whole, peeled,
cut open, X-rayed or with one room open, between decks, in the sailor view and on a phone; a click then asks and does not walk. Esc shuts the note, and again
leaves the mode. `index.html?labels` opens in it.

A click is followed through whatever the cuts have taken away (`src/pick.js`). Where many timbers are one model, as in the framing of a deck, they are
told apart by shape and place (`src/parts.js`). The words are in `src/labelData.js` and `src/labelStock.js`; whoever adds a model adds its words, and
`node tools/labels.mjs` fails if something aboard has none, or if a click finds what is not drawn there.

### The ship's company
Every man aboard is on one roll of 427 (`src/crew.js`): 345 seamen (the boatswain and the gunner among them), 35 marines, 23 boys, 7 officers, 6 master's mates
and midshipmen, 4 carpenters and coopers, 2 surgeons, 2 cooks, the purser, Hardy and Nelson. (Victory had about 820 at Trafalgar; here every other gun has a crew.)
Each has a hammock or a cot of his own, turns of duty by day and a station in action; the seamen, marines, boys, cooks and carpenters each have a mess table too.
Click a man, with a deck open or on the open decks, to see who he is, whom he answers to and how he spends his day.

**Ranks and command** opens the whole company as a tree (`src/company.js`, `src/roster.js`): from Nelson and Hardy through the first lieutenant, the officers of
the guns, quarter gunners and gun captains to each gun's crew, with the master's, boatswain's, gunner's, surgeon's, purser's and marines' people beside them. Click a name
and the view goes to the man, wherever he is at that hour; Esc puts the decks back.

- *From the sources:* the officers' names and posts, from R. H. Mackenzie's *The Trafalgar Roll* (1913) and William Beatty's *Authentic Narrative of the Death of
  Lord Nelson* (1807). Those known to have been aboard but not drawn, such as Captain Adair of the marines, stand in grey.
- *Assumed:* which officer had which guns (Beatty has Williams, King, Yule and Brown at the middle and lower deck guns together), everybody shown by a number, and
  who was able, ordinary or a landsman, shared out in about the proportions given for her in 1805.

The day goes by the ship's clock in the Time panel: up hammocks and wash decks at six, breakfast at eight, work in the forenoon and the afternoon in two
turns each, dinner in two sittings, supper, music and dancing in the last dog watch, and lights out at eight, with the wheel, the lookouts and the
sentries relieved through the night by the starboard and larboard watches in turn. Move the slider and everybody is where he belongs at that hour; tick **Let the day run** (an hour in two minutes) and
they walk there, along the decks and by the ladders (`src/paths.js` finds the way). On the low decks they stoop under the beams.

The one body of his outfit is bent to a pose (`src/pose.js`); the poses and the tools in his hands come from
`blender/libs/people.py`. The places come from the layout: every `m_` figure put on a deck in `src/stock.js` or `src/touches.js` is a post
to be manned, every seat at a mess table a seat, every hammock and cot a berth. Neighbours sling their hammocks high and low by turns, for there were
fourteen inches to a man. On the Low quality setting a third of the seamen are not drawn, except on the deck you are looking at.

### Guided tour
**Take the tour** visits thirteen places in about four minutes: round the outside, down through the decks to
the hold, then into action, ending at sunset. It goes on by itself; Back, Pause, Next and End (or the arrow keys,
Space and Esc) steer it, and a drag looks about. Afterwards the ship is just as you left her.
`index.html?tour=5` opens at the fifth stop. The stops are listed at the top of `src/tour.js`.

### Trafalgar, hour by hour
**The battle, hour by hour** tells 21 October 1805 as Victory saw it, in ten scenes: the enemy in sight, the signal,
under fire, through the line, aboard the Redoutable, Nelson's fall, the cockpit, the Redoutable's surrender, his death and
the evening. It works like the tour (`?battle=4` opens at the fourth scene; the scenes are in `src/battle.js`).
Times and words follow Dr Beatty, Victory's surgeon, where he gives them; other accounts put the breaking of the line
up to forty minutes later, and the captions say so. The other ships (`src/fleet.js`) are plain models with simplified
liveries, and their places in the line approximate. Victory's own damage
grows as the day goes on (`src/damage.js`): shot holes in her side and sails, the wheel shot to pieces, and the mizzen topmast gone, hanging
alongside at first. Where each hole lies is invented; all is whole again when the story ends.

### Time of day
Day, dusk or night. By night the moon lights the sails, stars come out, the stern and quarter
gallery windows and the poop lanterns glow, and the lanterns below decks light the deck you are
looking at (the nearest eight cast light). The colours come down, the hammocks leave the nettings
along the rail, and all but the watch on deck sleep in them; by day the decks
are for messing and work. In action the surgeon's table is set up in the cockpit, and Nelson, who
writes in his great cabin by day, is on the quarterdeck with Hardy. At Trafalgar, once he has been hit, he lies propped up by
the ship's side in the midshipmen's berth on the orlop, with Scott the chaplain, Burke the purser and Chevalier his steward by him, as Beatty
tells it.

### Sea, weather and sound
- The big waves move the ship; on top of them each pixel of water carries wind chop, short waves spread either
  side of the wind and running at their natural speeds, as rough as Cox and Munk measured for that wind. Crests
  let the light through, and whitecaps and foam streaks come with a strong breeze and more.
- The weather goes with the wind, or choose fair, overcast, rain, squall (with lightning) or fog. Rain wets the
  open decks. No lightning flashes if the system asks for reduced motion.
- **Sound** is off until you turn it on: sea, wind in the rigging, rain, thunder, gulls, guns and the bell, muffled
  between decks, where the timbers creak as she rolls. All of it is made in the browser; nothing is loaded.

### Sea life
Common dolphins come to ride the bow wave when she has way on, leaping and rolling beside the stem. Gulls settle on the water, tip with the
waves, and take off as they fall astern. Now and then a sperm whale lies blowing off the bow, then dives with its flukes in the air. They keep
away in action and at night, and the gulls stay up in rain or a rough sea. The kinds suit the waters off Cadiz; when they show is invented
(`src/sealife.js`). `?sealife=dolphins`, `gulls` or `whale` brings them on at once.

### Quality and phones
High, Medium or Low quality (high on desktops, low on phones by default; remembered in the
browser). On touch screens: pinch and drag in the free camera; in sailor mode an on-screen stick,
tap to walk, pinch to zoom and buttons to turn the view. The control panel collapses to its title.

### View modes
- **Isometric character mode** (Desperados-style): steer a sailor around the ship; the room
  he walks into opens, or a stretch of the gun deck about him
- **One room at a time**: in either mode a single room opens in the side of the whole ship. Only what stands
  between you and the room gives way, and sails before it turn ghostly (`src/reveal.js`; `?room=Wardroom`).
  Pick a room from the list, click a name, or walk in; the panel can go back to peeling whole decks
- **Free camera** with deck peel, cutaway slider, X-ray hull, and clickable room labels
- **Side section** (under View, or `?view=section`): the whole ship sawn down the middle, keel to rail, with the near sea taken away
- **In the open** (in the room list): the heads, roundhouses, washing place and boats, each with its story (`PLACES` in `src/roomData.js`)

## Models
Every object is modelled in Blender by the scripts in `blender/libs/` (619 models: hull,
decks, rig, guns, stores, furniture, trades, people, animals, chess sets, and the small touches of
daily life). Each library is
also saved as a `.blend` file in `blender/`, to open and look at. People come from one
template (see The men, below); casks and tubs are built stave by stave; the cabin's
paintings and Turkey carpet are painted into their meshes. Shapes, ambient occlusion and
colours are baked in; the grain of wood, cloth, rope and metal is drawn by the page (see Textures).
Everything is our own work; no third-party models or textures are used. Nelson's leather armchair
and sideboard follow pieces shown by Royal Museums Greenwich.

Still made by the page, because they move or change shape: sails, ropes, flags, sea, dolphins and whale, resting gulls, smoke, and
the surfaces of the planking, copper, decks and stern.

### The men
One recipe draws every man (`figure()` in `blender/lib/figure.py`): body, hands and feet, and over them the clothes of his trade as one skin, with their folds. Each of the thirteen
outfits is drawn once, standing with his arms held out, and every point of it is tied to the bones near it (`blender/lib/skin.py`). The page bends that one body for each man who
wears it (`src/skin.js`): elbows, knees, shoulders, hips, fingers and toes, with helpers half way through each joint that keep the cloth full.
What tells him from the next man is made up from his number: complexion, hair and pigtail, nose, brow, cheeks and jaw, stubble, build, stripes and checks,
the colour of his trousers and neckerchief, and how dirty he is. The same number always makes the same man.
How he moves is in `src/pose.js`. A foot that bears him stays where it is on the deck: his stride goes by the distance he covers. Men on ropes heave together.
`index.html?men=m_haul1,cap:m_talk,sailor:walk` shows men by themselves, at what they do (`&t=` the moment, `&id=` the first man's number, `&bare` hats off, `&turn=`, `&zoom=`).
The complexions and the share of each are assumed, as are the patterns of the shirts.

### Solid timber
Her 27 stern windows are openings through the stern, with sashes and clear glass (`src/glass.js`; the layout is `STERN_WINDOWS` in
`src/config.js`): you see into the cabins from outside and the sea from within. The quarterdeck has no skylight or grating
on its middle line: they were taken away in 1800-03, at Nelson's wish (Goodwin). The quarter galleries are rooms too: a door through the side on the middle and the upper deck leads to each, and the storey above them is blind (`GALLERY`).

The ship is built of closed bodies, not sheets: a side of nearly 60 cm at the water (wale and all) that tapers
to 36 cm from the upper deck up, a stern of 25 cm, decks of 10 cm under the heaviest guns down to 6.5 cm on the poop, on beams rounded up like them, boats with planking and lining, casks of whole staves with what is in them. A cut
through her (the slider, a peeled deck, the sailor's view of the hold) shows the sawn faces: see `section()` in `src/cutaway.js`.
Masts and spars are sawn with her, and so is whatever stands through the top or the near side of an opened room. Most models are bodies within
bodies (a mast in its hoops), so a sawn face is drawn only where the cut passes through the model, which is counted in the stencil buffer.
Everything else is closed too, down to cloth and paper (`blender/lib/close.py` shuts whatever a model leaves open, and `parted()` in `src/geom.js`
what is broken in the battle). The sheets that are left are panes of glass, the marks of shot, the sails and flags, and the other ships and their works at Trafalgar; ropes are
tubes without ends. People and animals are never sawn through: they are there or they are not. `node tools/solid.mjs` fails on any other
open model and on any body turned inside out, and `node tools/cuts.mjs` on whatever a cut would show hollow (`--shots` for pictures).

Nothing goes through anything else by more than 2.5 cm, unless it is meant to (a trunnion in its carriage, a man on his stool):
`node tools/through.mjs` tests the real meshes of everything aboard against each other, every man at his place among it, at eight times and states: by day, by night, washing the decks, in the forenoon, in the dog watch, at sea, and with the guns out and
recoiled, and says what may touch and why. Things stand square to the sloping, cambered decks, and what hangs, hangs from a beam.
The wheel is 1.21 m across the rims, as measured off the deck plan in the museum's conservation plan, and stands where that plan has it, close before the mizzen under the edge of the poop.

Her timbers hang together (`blender/libs/structure.py`; sizes in `src/config.js`). The keelson lies on the floor timbers and all three masts stand in
steps upon it. The beams of the orlop and the three gun decks lie on one line (`BEAMS_AT`), after the museum's framing plans, and each hatchway (`HATCHES`, deck by deck) fills the space between two. So the pillars stand one over another from the keelson
up; beside a hatchway or a capstan there is a pair of them, in the wardroom and the cabins against the partitions. The quarterdeck, the forecastle and the poop have a lighter beam more in every space. Beside a hatchway or a mast carlings run from beam to beam;
by the mainmast, the main hatch and the foremast forked half-beams curve out to the side;
lighter carlings and ledges fill the bays. Each beam rests on a clamp along her side, with a hanging knee below and a lodging knee behind it. No hanging knee stands in a gunport:
it goes on whichever face of its beam is clear, or is cast to one side. The skid beams under the boats stand on pillars of their own. Breast hooks bind the bow, crutches the stern, and riders
cross the keelson and run up to the lower deck. `node tools/frames.mjs` follows every timber to its bearings. The ballast is iron pigs under shingle between two boardings; the grand magazine stands on a platform of its own, 1.4 m above the floor of the hold.

The galley and the magazines stand where the museum's conservation plan has them (figures 3, 4, 11 and 12: the ship as restored, which is taken for 1805). The range is under the forecastle with its flue on the middle line, 4.8 m abaft the foremast.
The grand magazine (`MAGAZINE` in `src/config.js`) runs from abaft forward: coal hole, pallating flat, filling room about the foremast, lamp room before it. Its only way in is a hatch in the orlop, shown on the middle line though the plan has it a little to starboard.
The two hanging magazines (`HANGING` in `src/config.js`) are let down through the orlop into the hold, before and abaft the mainmast, after figures 4 and 12: a landing at the level of the deck, and steps down to a floor 0.8 m below it. One beam of the orlop is cut for each, as figure 4 shows none there. The plan has the way into the fore one at its fore corners; here the door is in its starboard side, beside the landing, clear of the fore hatch. How the boxes are slung (posts and bearers) is judged. Between the cable tiers, abaft the fore one, is a sail room walled with open battens. The cabins and stores either side of the cockpit, and those forward (boatswain and sails to larboard, carpenter and gunner to starboard), follow the same plan.
The spirit room and the fish room in the hold are named by Goodwin; their size is judged. The midshipmen's berth where Nelson died is put forward of the cabins to larboard, after Goodwin's argument in his thesis on the ship (St Andrews, 1998); its walls and exact place are judged. The copper sheathing follows accounts of the replica; the number of barrels (fewer than she carried), the racks, the light boxes and the doors are judged. The lamp room's own entrance is not shown.
Her frames are not modelled one by one: planking, frames and lining are one solid side.

Lanterns hang along the decks, in the cabins and by the carpenter's walks, a few in the hold, and none in the magazines, which a light-room serves. In action more are hung between the guns.
Three stand on the taffrail, and one at the after edge of the main top, which showed that an admiral was aboard.

### Textures
Nothing is loaded from image files. At start-up the graphics card draws a small library of tiling
surfaces (`src/detail.js`): oak with its rings and pores, brushed paint, woven cloth, laid rope, worked
metal, mottling and shingle, each with relief, tone and wear. `src/planks.js` works out the large
surfaces in metres, so they stay sharp close up and never repeat: strakes, butts and trenails, the
coppering plate by plate with its nails and verdigris, deck planks (broad oak on the gun decks, narrower fir on the open ones) with knots and pitched seams, and
sails sewn from two-foot bolts with their reef bands. Stains on her side and the wear of the decks are
painted maps laid over that.

- `npm run blend -- cabin mess` rebuilds the named libraries (needs Blender 5.2; add `--preview`
  for contact sheets, `--fresh` when many models are new, with `HELPERS=9` for the people)
- `npm run assets` packs them into `dist/assets.js`, then `npm run build`
- `index.html?models=^chess` opens the model room: any models by name, close up (`&turn=90` turns them,
  `&zoom=4&cy=.3` looks closer)
- To try a few models without a full rebuild: `ONLY='^m_stand$' OUT=<folder> blender -b --python blender/build.py -- people`,
  then `node tools/pack-assets.mjs <folder> <file.js>`. A pose that reaches for more than its arms allow prints `REACH`
- `src/stock.js` says where everything stands, and `src/touches.js` lays the litter and belongings
  over it; `src/wear.js` draws the wear and dirt of each deck from what stands there. It refuses to put one thing inside another;
  `node tools/report.mjs` lists what was refused, `node tools/where.mjs <name>` where a model stands

## Historical basis
No survey of Victory's own spars survives that we could find, so the rig follows David Steel's
*Elements and Practice of Rigging and Seamanship* (1794): his table for a 100-gun ship of 2,164 tons
(Victory: 2,162) for mast and yard lengths, and his rules for mast positions, tops and the spanker.
Hull figures follow Wikipedia's sources (Winfield, Lavery, Goodwin). The bowsprit follows the
section in the museum's conservation plan (figure 4): stepped on the middle deck close before the foremast, up through the upper deck at the beakhead bulkhead, resting on the stem, with a steeve of
30.8 deg as measured there (Steel gives "nearly thirty-six", Goodwin is cited as 25-30). From the knightheads to the end of the flying jib-boom it is 33.9 m; a table of her spars found on the web has 34.3 m. The figurehead's height is judged, to stand clear under it.
Laid over that section, set to her beams, she still differs in this: the drawing's stern overhangs up to about 1.5 m more in its upper part (figure 5, which her stern follows, has less), its forefoot is rounder, and it has tall shot lockers with sloping lids before and abaft the well, where she has small ones.
Where each rope leads follows Steel's *Art of Rigging* (1806), and Darcy Lever's *Sheet Anchor* (first printed in 1808, read in the printing of 1827) where Steel leaves a choice; the number of shrouds and backstays
is that of Steel's 1794 tables for ships of 110 to 74 guns (no number was found there for the mizzen's backstays). Assumed: which pin or cleat a rope is belayed to on each mast,
and how far before the mainmast the chesstrees stand. Different from Steel: the mizzen topgallant stay goes to the main lower masthead, not the topmast head, which would lead it uphill;
the spritsail braces' standing part is on the fore top, not the stay collar; and the main royal brace is at the royal masthead: there they clear the sails.
Not modelled: bowlines, reef tackles, breast and shifting backstays, trusses and parrels, the fore topmast preventer stay, gun tackles, and the falls of the buntlines, leechlines and clewlines below the yards.
Sail carried follows Beaufort's scale, speed the 8 to 9 knots she was known for (11 at most), and the
swell, wind and course at Trafalgar the ships' logs. How far the yards brace is measured against this
model's own rigging. The shapes of the head, galleries, davits and rudder irons were read off photographs of the ship (Wikimedia Commons),
by eye, not from a survey. Her outline follows the museum's conservation plan: the rake of the sternpost and the stern, the drop of the bulwark at
the mainmast, the poop's rail and the knee of the head off the side view (figure 5), and the gunports off the deck plans (figures 11 and 12) and the same side view. Figure 5
is scanned across the fold of a book, which hides about 1.4 m by the mainmast; it was set against the deck plans on the sternpost, the stem and the lower ports, which agree to about 0.2 m.
She is broader at the stern on the upper deck (about 5.9 m from the middle line against 4.4), and the aftermost port of the quarterdeck stands about 0.35 m farther forward, clear of the gallery. The plan's foremost port on the lower deck, which has no gun, is left out. The knee of the head is that of the restoration of 1922 to 1965, which sought her look of 1805. The wheel's place, its size, the length of the poop
and the captain's bulkhead abaft the mizzen are measured off the plan of the ship as she is now, and the wheel's shape is that of the one she carries today: the wheel of 1805 was shot to pieces.
The tiller's length, the head of the rudder in the wardroom and the want of a bulkhead before the gunroom follow the same plan; how far the rudder went over (27 degrees here), the sweep's shape, the canvas coat
and the relieving tackles used once the wheel is shot away are general practice. Her mizzen stands 0.35 m before the place Steel's rule gives, and still about 0.4 m abaft where the plan has it, to keep it midway between two beams. Striking the colours at sunset is assumed from later custom; no 1805 rule was found.
The crew's day follows the usual routine of the service in these years, simplified; how the men were told off to it here is made up.
Timbers and lanterns follow Falconer's *Universal Dictionary of the Marine* (1769) for what there was and where. Peter Goodwin's thesis on her building (St Andrews, 1998) gives her keelson, 19 inches
square, and Steel's rule for the orlop of a ship of her rate: twenty beams, from 25 ft before the after perpendicular to 10 ft abaft the fore one. She has those, and three more abaft them, added at some time. It also shows
knees cast to one side. The other decks follow the orlop. The beams, the hatchways and their ladders, the capstans, the ends of the quarterdeck and the forecastle, and the skylight on the poop follow the museum's plans of the ship as she is now
(conservation plan, figures 9, 11 and 12), much of it timber of 1814 to 1816 and of the last century: that she was so in 1805 is assumed. The plans have 28, 29 and 31 beams on the gun decks, 29 on each here; 49 on the quarterdeck, waist and forecastle, 46 here;
18 on the poop, 11 here; most lie within a hand or two of theirs, some of the upper ones up to 0.8 m off, to stand over a pillar. The gratings on the forecastle fill whole spaces between beams, so they come within half a metre of the plan's. Left out: openings the plans do not name, the gratings beside the mainmast, and a companionway before the foremast, where our bowsprit comes in.
The breadth of the beams is measured off the same plans. No depth of them was found, nor any other size: the side's 60 cm
is the figure commonly given, and how it, the decks and the beams grow lighter upward is judged. The beams and pillars were tried in a calculation of all six decks together, under guns, boats, men and stores:
the worst stress in a beam is about 13 MPa if the knees hold its ends rigid and 20 if they do not hold them at all, against about 11.5 taken as safe for ever and 30 as the strength of ordinary oak. Those limits, the boats' weights and the stores' are
assumed, and racking as she rolls was not tried. Falconer puts the mizzen's step "usually" on the lower deck; here it is on the keelson, as the plan in the
museum's conservation plan suggests, which is assumed for 1805. The hold is 6.65 m deep from the lower deck's beams to the floor timbers, against 6.55 recorded, and 3.85 m clear from the ballast to the orlop, as the section in that plan has it. The ballast is about 215 cubic metres; one account gives 257 tons of iron, the shingle is not recorded. She has 231 pillars
against the museum's 173. The slanting riders between her gun decks, 35 a side on a plan of about 1787, are not modelled, nor are the transoms of the stern.
Nelson's signal is flown in its twelve hoists with the numeral flags of 1803-1810 as W. G. Perrin gives them (*British Flags*, 1922, plate XIII);
the mast and the diagonal of the telegraph flag are uncertain (`src/signal.js`).
The other flags follow Perrin too: the union of 1801 in the navy's proportions, the red of its saltire set off to one side; the ensign's halyards from the poop to a
block at the peak; sizes by the breadth of bunting (10 inches, with 18 of fly to each). The ensign's 24 breadths (11 by 6.1 m) and the admiral's 10 are judged,
between his figures for 1742 and for modern times. The unions are the size of the one Spartiate flew at Trafalgar (2.32 by 3.52 m). Nelson's order names only the fore topgallant stay;
William James (*Naval History of Great Britain*) gives the second union, at the main topmast stay, while Beatty writes "the fore-topmast and top-gallant-stays". The staffs, a third of the mainmast and
half that, follow a rule found only at second hand. Assumed: how the unions hang from their stays, that the ensign staff stands to starboard of the boom, and the sizes of the French ensign and of the British 74s'.
The Spanish one has the size, colours and oval arms of San Ildefonso's, at Greenwich; the widths of its bands, and the size and place of the arms, are not taken from a measured source. Not flown: signal No. 16, "Engage the enemy more closely", which James has made fast at Victory's main topgallant masthead as she went into action; nor the two unions on the stays of
the other British ships. With the wind aft and the royals set, Nelson's flag lies along the fore royal: the pole above that yard is too short for it to blow clear.
The stern chase ports follow Goodwin's account of 1805: two in the lower counter, two on the middle deck, three each on the upper deck and the quarterdeck,
covered inside, with lids that hang below the lights. She carried no guns for them, and they are shown shut.
Not modelled: entry ports on the middle deck (the National Museum of the Royal Navy
marks hers as not there at Trafalgar).

## Running it
Open `index.html` in a browser (the built bundle is in `dist/`). To rebuild after changing
`src/`: `npm install`, then `npm run build` (or `npm run watch`).

Tools (need Microsoft Edge, or set `SHOT_CHANNEL=chrome`):
- `node tools/shot.mjs <name> "<query>"`: screenshot to `screenshots/tmp/`, e.g.
  `node tools/shot.mjs bow "view=bow&pose=action&wind=90&windStr=0.8"`
- `node tools/walk.mjs`: walks the sailor up and down every ladder (feet on the treads, body through the opening), through doorways and into guns,
  and flood-fills every deck to check each room can be reached on foot (by day, by night, at sea and cleared).
  A room fails if less than half a square metre, or a quarter of its floor, is in reach.
- `node tools/reach.mjs`: plays the first person with the keys, from the quarterdeck to every room, every place in the open and every patch of floor over a
  square metre, by the ladders, jumping and crouching where he must, at anchor, by night, at sea and in action; fails on whatever he does not reach.
- `node tools/sailing.mjs`: checks speed, bracing, heel and sail carried for every wind (`--table` prints them).
- `node tools/phone.mjs`: phone emulation test of touch controls and quality switching.
- `node tools/tour.mjs`: every stop of the tour, its controls, and that ending it puts everything back; and every scene of the battle (`--phone`, `--shots`).
- `node tools/tasks.mjs`: the wheel, the bell, a gun, and the first person: his body, jumping, crouching, ladders, the head (`--phone`, `--shots`).
- `node tools/rooms.mjs`: every room opens from the list and shuts again, and the sailor's opening follows him (`--phone`).
- `node tools/ambient.mjs`: each kind of weather, and that the sounds follow the ship (`--shots`).
- `node tools/moor.mjs`: checks that every rope is made fast at both ends and at each block, to what it belongs to (the table in it), and every corner of every sail (`--all` lists what each is fast to).
- `node tools/through.mjs`: finds things that go through each other (about three minutes; `--seed=2` scatters the men who walk about differently. Two of them may brush shoulders in passing: they do not dodge one another).
- `node tools/crew.mjs`: that every man has a berth, work, meals and a station of his own, can walk to each, and gets there when the clock runs.
- `node tools/company.mjs`: that every man has a rank and a chain of command up to Nelson, every manned gun one captain, that what he is seen doing fits his rank, and that the panel leads to him.
- `node tools/hands.mjs`: that every man at work has a tool, a load or a rope in his hands, that each rope runs to where it is made fast, and that each tool reaches its work (`--shots`: a sheet of pictures).
- `node tools/strike.mjs`: the carrying off of the bulkheads: that every panel goes and comes back, that men and panels keep clear of things and of each other, that the guns wait, and that it can be turned round or broken off (`--shots`: pictures).
- `node tools/cuts.mjs`: finds things that a cut would show hollow.
- `node tools/sealife.mjs`: the dolphins keep clear of the hull, gulls sit on the water as drawn, and all of them keep away when they should (`--shots`).
- `node tools/frames.mjs`: whether every beam, carling, knee, pillar and rider bears on something, and no knee stands in a gunport.
- `node tools/proud.mjs`: whether any deck, beam, knee or bulkhead comes through the ship's side.
- `node tools/gallery.mjs [name ...]`: renders the pictures above to `screenshots/`. Look through them, and through the guided tour, after moving anything on board: something may stand in front of a camera.
- `node tools/fps.mjs`: frame time at 1080p for a few views.
- `node tools/cold.mjs`: load time for a first visitor, before the driver has any shader ready. Run it after changing a shader.
- `node tools/clash.mjs`: checks that no rope, spar or flag passes through a sail, every sail is sheeted home, and no sail through
  another, and that no yard is braced through the shrouds or stays, in every pose, across wind directions and strengths, and through every pose change.

## Phases
1. Exterior and poses (done)
2. Deck structure and room layout (done: decks, hatchways, ladders, beams, bulkheads, 48 labelled rooms and features with notes)
3. Interior furnishing (done)
4. Isometric character mode (done)
5. Every model rebuilt in Blender, all decks stocked and manned (done)
