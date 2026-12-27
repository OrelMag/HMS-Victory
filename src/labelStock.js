// The words of the label mode for what is stowed, hung, eaten, worked with and kept aboard (see labelData.js, which reads this file).
export function WORDS_ABOARD(add) {
  // ---------- Casks and stores ----------
  add('leaguer', 'Leaguer', 'The largest cask aboard, holding about 150 gallons.', 'It holds drinking water, and lies at the bottom of the hold, where its weight helps to keep the ship upright.', 'It was often filled where it lay, through a hose. Water kept in wood soon turned green and slimy.');
  add('butt', 'Butt', 'A big cask of about 110 gallons.', 'It holds water or beer.', 'It lies on its side, bung up, so that it does not leak.');
  add('hogshead', 'Hogshead', 'A cask of about 54 gallons.', 'It holds beer, water, or dry food.', 'Empty casks were taken apart and stowed as staves to save room.');
  add('barrel barrel_stack', 'Barrel', 'A wooden cask of oak staves held by hoops.', 'It is the packing case of the age: beef, pork, flour, peas, and nearly everything else came in one.', 'Its round shape lets one man roll and turn a great weight.');
  add('barrel_open_beef', 'Cask of salt beef', 'An opened cask of beef in brine.', 'Meat for the crew: beef and pork on fixed days of the week.', 'The meat was soaked in the steep tub to draw out the salt. Some of it had been years in the cask.');
  add('barrel_open_biscuit', "Cask of ship's biscuit", "Hard flat bread, baked twice.", "It is the daily bread of the crew: a pound for each man each day.", 'Men tapped it on the table to knock out the weevils.');
  add('barrel_open_flour', 'Cask of flour', 'Flour for puddings and for fresh bread.', 'The messes make duff from it, boiled in a cloth.', 'Soft bread was mostly for the officers and the sick.');
  add('barrel_open_apples', 'Cask of apples', 'Fresh fruit from the last port.', 'It is a welcome change, and helps a little against scurvy.', 'It is eaten soon, before it spoils.');
  add('barrel_water', 'Water cask', 'An open cask of fresh water.', 'It is for drinking, cooking and the animals.', 'Water was strictly measured on a long voyage.');
  add('scuttlebutt', 'Scuttlebutt', 'A cask of drinking water on deck, with a hole cut in its side.', 'The crew drink here in the course of the day.', 'The men talked while they waited, so the word came to mean gossip.');
  add('cask_rack', 'Spirit casks on a rack', 'Small casks lying on a wooden frame.', 'They hold rum, brandy or wine.', 'They were kept locked and guarded, both from drinkers and from open lights.');
  add('cask_wedges', 'Quoins and billets', 'Wooden wedges beside the lowest casks.', 'They hold the casks so that they cannot roll as the ship moves.', 'A cask that breaks loose in the hold can stave in others.');
  add('dunnage', 'Dunnage', 'Loose billets of wood.', 'They are packed under and between the cargo, to keep it dry and still.', 'Firewood served for it, and was burned later.');
  add('shooks', 'Shooks', 'Casks taken apart: bundles of staves, and spare heads.', 'They save room until the cooper puts them together again.', 'Each bundle belongs to one cask.');
  add('shingle', 'Shingle', 'Beach pebbles over the iron ballast.', 'They make a bed for the lowest row of casks.', 'They also add to the ballast.');
  add('cask_tackle', 'Cask on a tackle', 'A cask hanging in can-hooks under the hatch.', 'So the heavy stores come up from the hold or go down to it.', 'The hooks grip the ends of the staves, and hold tighter as the load pulls.');
  add('sack sacks sacks_flat', 'Sacks', 'Bags of coarse cloth.', 'They hold dry food: peas, oatmeal, bread and vegetables.', 'They are kept off the damp floor.');
  add('sack_potato', 'Sack of potatoes', 'Potatoes, bought fresh in port.', 'They feed the crew and help against scurvy.', 'They do not keep long in the damp.');
  add('sack_pease', 'Sack of dried peas', 'Peas, dried hard.', 'Boiled to a thick soup, they were served several days in the week.', 'They kept for a very long time.');
  add('sack_onion', 'Sack of onions', 'Onions from the last port.', 'They give taste to salt food and help against scurvy.', 'Nelson took great care to get his fleet onions and lemons.');
  add('crate crates', 'Crate', 'A box of rough boards.', 'It holds goods that do not suit a cask.', 'It is wedged or lashed so that it cannot slide.');
  add('crate_lemons', 'Crate of lemons', 'Fresh lemons.', 'Their juice prevents scurvy, the disease that had killed more sailors than battle.', 'From 1795 the Navy gave out lemon juice daily, mixed with sugar and grog.');
  add('crate_oranges', 'Crate of oranges', 'Fresh oranges, from the Mediterranean.', 'They prevent scurvy, and are a treat.', 'Fleets off Spain and Italy could buy them often.');
  add('crate_cabbage', 'Crate of cabbages', 'Fresh cabbages.', 'They go into the soup and keep the crew healthy.', 'Pickled as sauerkraut, cabbage lasted for months.');
  add('crate_bottles', 'Crate of bottles', 'Glass bottles, packed in straw.', "They hold wine for the officers' tables, bought with their own money.", 'The bottles were kept and used again.');
  add('candle_box', 'Candle box', 'A box of tallow candles.', 'They light the lanterns between decks.', "The purser counted them out. Rats ate them if the lid was left off.");
  add('basket_bread basket_apple basket_linen basket_empty', 'Basket', 'A woven basket.', 'It carries bread, fruit or washing about the ship.', 'Light and springy, it does not break when it is thrown down.');
  add('cheeses', 'Cheeses', 'Whole round cheeses.', 'Cheese was given out on the days without meat.', 'It was often so hard that men are said to have carved buttons from it.');
  add('bread_bin', 'Bread bin', 'A lidded bin in the store.', 'It keeps the biscuit dry and out of reach of rats.', 'The bread room itself was lined for the same reason.');
  add('store_shelves', "Steward's shelves", 'Shelves with jars, bottles and crocks.', 'They hold the small provisions: oil, vinegar, sugar, spices.', 'A bar along each shelf keeps things from falling when she rolls.');
  add('slop_shelves', 'Slop shelves', 'Shelves with ready-made clothes, tobacco, soap and candles.', 'The purser sells them to the crew.', 'The price was taken from a man\'s pay. There was no uniform for sailors yet, but these "slops" made them look alike.');
  add('marine_shelves', "Marines' store", 'Shelves with coats, belts, hats and cartridge pouches.', 'They keep the uniforms and the spare kit of the marines.', 'Red coats, whitened belts and polished metal took hours of care.');
  add('iron_stores', 'Iron stores', 'Hoops, plates and bolts.', 'They are material for the armourer and the cooper.', 'The ship had to be able to mend herself, months away from a dockyard.');
  add('coal_heap coal_spill', 'Coal', 'A heap of coal.', 'It feeds the galley stove.', 'A little is brought up each day from the hold.');
  add('firewood', 'Firewood', 'Split logs.', 'They light and feed the galley fire.', 'Boats went ashore for wood and for water at every chance.');
  add('ballast_pigs', 'Pigs of iron ballast', 'Heavy bars of cast iron.', 'They lie at the very bottom of the ship and keep her upright.', 'They can be moved to change how she floats, more by the bow or by the stern.');

  // ---------- Rope, sails, the boatswain and the carpenter ----------
  add('cable_coil cable_tier', 'Anchor cable, stowed', 'The great hemp cable, laid down in loops.', 'It holds the ship to her anchor when it is out.', 'It lies on gratings, to let the water run off and the air in. Wet, it can rot in weeks.');
  add('rope_coil rope_coil_s rope_coil_tar hang_coil hang_coil_tar flemish_coil', 'Coil of rope', 'A rope, neatly coiled.', 'It is the loose end of some line, stowed so that it runs out without a tangle when it is let go.', 'Right-handed rope is coiled with the sun. Dark rope is tarred against rot; the pale is for lines that must run easily.');
  add('rope_reel rope_wall hawser_heap', 'Spare rope', 'Cordage in the store: on a reel, on the wall, or in a heap.', 'It replaces what wears out or is shot away. The rigging takes some 26 miles of rope.', 'It is kept dry and aired. The boatswain answers for every fathom.', 'the length of rope as commonly given for her');
  add('rope_ends', 'Rope ends', 'Bits of old rope, with a spike.', 'They are used for splicing, lashings, and mats.', 'Nothing is thrown away: the last scraps become oakum.');
  add('oakum_pile', 'Oakum', 'Old rope, picked apart into loose fibre.', "It is hammered into the seams between the planks and covered with pitch, to keep the water out.", 'Picking it was dull work for idle hands, and for punishment.');
  add('tar_barrel', 'Tar barrel', 'Pine tar.', 'It protects rope, wood and canvas from the wet.', 'Seamen had it on their hands and clothes all the time, and were called tars.');
  add('paint_pots', 'Paint pots', 'Pots of paint and brushes.', 'Paint keeps the wood sound, and the ship smart.', 'It was mixed aboard from white lead, colour and oil.');
  add('blocks blocks_rack', 'Spare blocks', 'Pulleys of different sizes, kept in store.', 'They replace those that crack or are shot away.', 'They are greased and turned over regularly.');
  add('sail_bundle sail_stack', 'Spare sails', 'Sails, rolled up and marked.', 'A ship of the line carries at least one spare for the important sails.', 'They are stowed dry and forward, each where it can be found in the dark.');
  add('canvas_bolts', 'Bolts of canvas', 'Rolls of new sailcloth.', 'The sailmaker mends and makes sails, hammocks and covers from it.', 'It was woven from flax, two feet wide, in numbered weights.');
  add('sail_bench', "Sailmaker's bench", 'A low bench with holes for tools, and canvas on it.', 'The sailmaker sits here and sews.', 'He pushes the needle with a leather palm. He also sewed the dead into their hammocks.');
  add('timber spare_spars hewn_spar', 'Spare timber', 'Baulks and spars, some half shaped.', 'From these the carpenter makes new yards, topmasts, and planks.', 'After Trafalgar such spars were made into jury masts to bring crippled ships home.');
  add('workbench', "Carpenter's bench", 'A heavy bench with a vice and tools.', 'Here the carpenter shapes wood for repairs.', 'He looked after the hull, the masts, the boats and the pumps, and reported the water in the well every day.');
  add('tool_wall', 'Tools on the wall', "The carpenter's saws, augers, planes and hammers.", 'Every repair to a wooden ship is made with them.', 'He had to be ready for any damage, far away from a dockyard.');
  add('sawhorses', 'Sawhorses', 'Two trestles with a plank on them.', 'They hold wood while it is sawn.', 'They stand on the upper deck, where there is light and room.');
  add('shot_plugs', 'Shot plugs', 'Cone-shaped wooden plugs of several sizes.', 'The carpenter drives them into shot holes near the water.', 'They are wrapped in greased canvas or oakum, and ready before every battle.');
  add('shavings sawdust oak_chips', 'Shavings and chips', 'What the plane, the saw and the adze leave.', 'They show where the carpenters are at work.', 'They are swept up soon: dry shavings and lamps are a danger.');
  add('cooper cooper_kit', "Cooper's work", 'A cask being put together, with staves, hoops and tools.', 'The cooper makes and mends the casks, on which all food and water depend.', 'He drives the hoops down with a hammer until the staves close.');
  add('grindstone', 'Grindstone', 'A turning stone with a crank and a water trough.', 'It sharpens axes, cutlasses, pikes and tools.', 'Before battle there was a queue at it.');
  add('log_reel', 'Log line and reel', 'A thin knotted line on a reel, with a wooden float.', 'It measures the speed: the float is thrown over the stern, and the knots that run out in a set time are counted.', 'From this a ship\'s speed is still given in knots.');

  // ---------- Guns and weapons ----------
  add('gun_tools', 'Gun tools', 'Rammer, sponge, worm and handspikes, hung under the beams.', 'The sponge puts out sparks in the barrel, the rammer drives the charge home, the worm clears it, and the handspikes turn the gun.', 'Each lies above its own gun, ready to be grabbed.');
  add('gun_horns', 'Powder horn and lock gear', 'A horn of fine powder, wires, and the cover of the gun\'s lock.', 'The gun captain pricks the cartridge with the wire and primes the gun from the horn.', 'They hang by the port, dry and close to hand.');
  add('gun_spares', 'Spare gun parts', 'Trucks, axletrees and wedges for the carriages.', 'They replace what is broken in action.', 'The gunner keeps them on the orlop.');
  add('crows', 'Handspikes and crowbars', 'Bars of wood and iron on the ship\'s side.', 'They lever the gun carriages round, to aim.', 'It takes two men to a gun, one at each side.');
  add('shot_garland shot_garland_12 shot_pile', 'Round shot', 'Iron balls, held in a pierced plank or stacked.', 'They are the main ammunition: against hulls, masts and guns.', 'Clean, round shot flew straighter, so the rust was chipped off.');
  add('shot_locker', 'Shot locker', 'A strong bin in the hold, by the mainmast.', 'It holds the reserve of iron shot, more than a hundred tons.', 'The weight is set low and in the middle, so that it steadies the ship.', 'weight of shot as commonly given');
  add('grape_shot', 'Grape shot', 'Small iron balls, bound together in canvas on a plate.', 'It spreads when it is fired, against men and rigging.', 'It looks like a bunch of grapes.');
  add('bar_shot', 'Bar shot', 'Two halves of a ball joined by a bar.', 'It turns in flight and cuts rigging and sails.', 'It is only good at short range. The French used such shot a good deal.');
  add('wad_net', 'Net of wads', 'Balls of old rope, in a net under the beams.', 'One is rammed in after the shot, to keep it in place as the ship rolls.', 'The men make them from worn-out rope.');
  add('match_tub', 'Match tub', 'A tub with water or sand, and slow match on its rim.', 'The burning match is a spare way to fire a gun when its flintlock fails.', 'The sparks fall into the tub, not on the deck.');
  add('cartridge_box', 'Cartridge box', 'A round wooden or leather case with a lid.', 'It carries one powder cartridge safely from the magazine to a gun.', 'The boys who ran with them held them close under their jackets.');
  add('cartridge_rack', 'Cartridge racks', 'Shelves with filled flannel cartridges.', 'Charges lie ready here, each for its kind of gun.', 'They were turned now and then, so that the powder did not cake.');
  add('powder powder_open', 'Powder barrel', 'A cask with copper or wooden hoops, for 90 pounds of gunpowder.', 'It fills the cartridges for the guns. She carried about 35 tons.', 'No iron is near it, for fear of a spark.', 'weight of powder as commonly given');
  add('filling_table', 'Filling table', 'A table with measures, scoops and flannel bags.', 'Here the gunner and his mates fill the cartridges.', 'They worked in felt slippers and left all metal outside.');
  add('light_room', 'Light box', 'A box with a lamp behind thick glass, in the wall of the lamp room.', 'It lights the filling room without any flame inside.', 'The lamps are tended from the lamp room, which has an entrance of its own.');
  add('felt_slippers', 'Felt slippers', 'Soft shoes.', 'They are worn in the magazine, since nails in a shoe can strike a spark.', 'They stand by its door.');
  add('musket_rack', 'Musket rack', 'Muskets with their bayonets, standing in a rack.', "They are the marines' weapons, and arm the sailors for boarding.", 'A trained man could fire two or three times in a minute.');
  add('pistol_board', 'Pistols', 'Sea-service pistols on a board.', 'They are for boarding, one shot at arm\'s length.', 'After that, the brass-bound butt is a club.');
  add('cutlass_rack sword_rack', 'Swords', 'Blades kept in a rack.', 'Cutlasses arm the men who board an enemy; the finer swords belong to the officers.', 'They were handed out only before a fight.');
  add('pike_rack pikes_mast', 'Boarding pikes', 'Long wooden shafts with steel points, round a mast or in a rack.', 'They keep off men who try to board.', 'They are placed on deck, where anyone can seize one at once.');
  add('swivel', 'Swivel gun', 'A small gun that turns in a fork on the rail.', 'It fires small shot at men on deck or in boats.', 'One man aims it by hand.');
  add('arms_chest', 'Arms chest', 'A chest for small arms.', 'It keeps muskets and pistols dry and locked near where they are needed.', 'The key was with an officer.');

  // ---------- Living between decks ----------
  add('mess_0 mess_1 mess_2 mess_3', 'Mess table', 'A table between two guns, one end on the side and the other hung from the beams, with benches.', "Six to eight men eat here, and sit in their free hours. It is as near as they come to a home.", 'The members of a mess choose each other. One of them fetches the food from the galley for a week in turn. For battle the table goes up under the beams or below.');
  add('mess_shelf', 'Mess shelf', "A rack on the ship's side with plates and mugs.", 'It holds the dishes of one mess.', 'Plates were wood or pewter, often square: from them, it is said, comes "a square meal".');
  add('mess_kid mess_kids', 'Mess kids', 'Small wooden tubs with rope handles.', 'Each mess brings its food from the galley in one.', 'A tally on it shows to whom it belongs.');
  add('mess_net ham_net', 'Food net', 'A net or bag hung from a beam.', 'It keeps bread, meat and onions away from the rats and out of the wet.', 'Things that hang do not fall down when she rolls.');
  add('ditty_bags', 'Ditty bags', 'Small cloth bags on hooks.', 'A sailor keeps needle, thread and small belongings in one.', 'Many were prettily sewn.');
  add('hammock hammock_empty hammock_low_empty', 'Hammock', 'A piece of canvas, slung by cords from two beams.', 'It is the bed of a seaman. It stays level while the ship rolls.', 'The rule was fourteen inches of width for a man; with one watch on deck he often had double.');
  add('hammock_roll hammock_rolls', 'Rolled hammocks', 'Hammocks lashed up with their bedding.', 'They wait to be carried up to the nettings, or to be slung.', 'Every hammock has a number, as has its place.');
  add('hammock_battens', 'Hammock cleats', 'Pieces of wood on the beams, with numbers.', 'The hammocks are hung from them.', 'Each man has his own place, next to a man of the other watch, so as to have more room.');
  add('chest chest_blue chest_green chest_open', 'Sea chest', 'A wooden box with a lid and rope handles.', "It holds one man's clothes and belongings, and serves as a seat.", 'There was room for few of them; most seamen had only a bag.');
  add('chest_cards dice_game', 'Game', 'Cards or dice, laid out in the free hour.', 'It passes the time in the dog watches.', 'Gambling was forbidden, and went on all the same.');
  add('chess_table chess_table_fine chess_set chess_P chess_R chess_N chess_B chess_Q chess_K', 'Chess board', 'A board with its pieces, in the middle of a game.', 'It passes the long hours of a voyage.', 'Seamen carved such pieces from wood and bone.');
  add('officer_trunk', "Officer's trunk", 'A leather-covered trunk with brass nails.', 'It holds the uniforms, linen and books of an officer.', 'He bought all of it himself.');
  add('shirt_line laundry', 'Washing', 'Shirts and linen, on a line or in the tub.', 'The crew wash their clothes twice a week, on fixed days.', 'Salt water leaves cloth stiff and damp, so rain was caught for it.');
  add('shoes sea_boots kit_heap berth_litter', 'Belongings', "Shoes, clothes and small things left lying.", 'They are what a man owned aboard.', 'Seamen mostly went barefoot, for a better hold; shoes were for shore and for cold.');
  add('coat_admiral', "Admiral's coat", "A blue coat with gold lace and the stars of Nelson's orders.", 'It shows his rank to everybody.', 'He wore such a coat, with stars sewn on, when he was shot. It is kept today at Greenwich.', 'Royal Museums Greenwich, for the coat');
  add('coat_officer', "Officer's coat", 'A blue coat with brass buttons.', 'The buttons, lace and epaulettes tell the rank.', 'It was put on for duty on deck, for dinner, and for battle.');
  add('coat_marine', "Marine's coat", 'A red coat with white belts.', 'It sets the soldiers apart from the sailors.', 'On working days he wore old clothes.');
  add('coat_pegs hat_pegs', 'Pegs', 'A board with wooden pegs, with coats or hats on it.', 'It keeps clothes off the deck.', 'Whatever has no fixed place slides about in a sea.');
  add('wash_tub steep_tub', 'Tub', 'A cask cut in half.', 'It is for washing; or, by the galley, for soaking the salt out of the meat.', 'A guard stood by the meat, so that none was stolen.');
  add('grog_tub', 'Grog tub', 'A tub with brass or painted letters, from which the rum is given out.', 'Twice a day every man gets his share of rum, mixed with water.', 'Half a pint of spirits a day was the full ration. The mixing began in 1740 under Admiral Vernon, called Old Grog.');
  add('bucket bucket_water deck_buckets mop_bucket', 'Bucket', 'A wooden or canvas pail with a rope handle.', 'It draws and carries water, for washing the decks and for everything else.', 'On a line it is dropped over the side to be filled.');
  add('bucket_sand', 'Bucket of sand', 'Dry sand.', 'It is strewn on the decks before battle, so that bare feet do not slip on water and blood.', 'It also helps to scour the planks.');
  add('fire_bucket fire_buckets', 'Fire buckets', 'Leather buckets, hung in a row.', 'They are always ready for a fire, the worst danger in a ship of wood, tar and powder.', 'Leather does not leak from drying out, as wood does.');
  add('lantern lantern_brass lantern_side', 'Lantern', 'A lantern with a candle, behind horn or glass.', 'It lights the decks where no daylight comes.', 'It swings as she rolls. Open flames were forbidden, and all but a few lights were put out at night.');
  add('lantern_deck', 'Hand lantern', 'A lantern standing on the deck.', 'It gives light to work by.', 'It must never be left alone.');
  add('holystones', 'Holystones', 'Blocks of soft sandstone.', 'The men scrub the decks with them on their knees, with sand and water, every morning.', 'They are said to be named after the praying posture, or their size like a Bible.');
  add('broom swab_rack', 'Broom and swabs', 'Brooms, and mops of old rope yarn.', 'They sweep and dry the decks after washing.', 'A damp deck was thought to bring fever.');
  add('straw_litter hay_bale', 'Hay and straw', 'Fodder and bedding.', 'It is for the animals aboard.', 'It had to be kept well away from the lamps.');
  add('rat_trap', 'Rat trap', 'A small wire cage with bait.', 'It catches rats, which eat bread, sails and candles.', 'Midshipmen ate them too, some say, and called them millers.');
  add('fish_tub', 'Tub of fish', 'Fish, and the hand line that caught them.', 'Fresh food, for whoever caught it, and for the sick.', 'The lines are fished from the forecastle.');
  add('spare_oars', 'Spare oars', 'Oars and a mast for the boats.', 'They stand in for broken or lost ones.', 'They are of light ash or fir.');
  add('wash_place', 'Washing place', 'A tub, buckets and a bench on the forecastle.', 'The watch wash themselves here in sea water.', 'Soap does not lather in salt water.', 'assumed: where she had one is not known');

  // ---------- The galley ----------
  add('stove', 'Brodie stove', 'The iron kitchen range, with coppers for boiling, ovens, and an open fire with a spit.', 'It cooks for more than eight hundred people. It also makes a little fresh water, by catching the steam.', 'It stands on brick and stone. Only here was a big fire allowed, and it was put out before battle.', 'NMRN; the stove now aboard dates from the 1920s');
  add('galley_table chopping_block dresser', 'Galley bench', "The cook's tables, with boards and knives.", 'Food is cut and shared out here.', 'A raised edge keeps things from sliding off.');
  add('pan_rail ladle_rail', 'Pots and ladles', "The cook's pans and spoons, on a rail.", 'They hang ready near the stove.', 'On hooks they can swing, but not fall.');
  add('hams herbs', 'Hanging food', 'Hams, or bunches of herbs and greens.', 'They are kept dry in the warm air of the galley.', "They are mostly for the officers' table.");
  add('slush_tub', 'Slush tub', 'The fat that is skimmed off the boiling meat.', 'It greases the masts and tackles. The rest the cook could sell.', 'From this money comes the word "slush fund".');
  add('ash_heap', 'Ashes', 'What is raked out of the stove, with bucket and shovel.', 'It is thrown over the lee side.', 'It is soaked first, to be safe.');
  add('peelings', 'Peelings', 'Scraps from vegetables.', 'They go to the pigs and the hens.', 'Fresh vegetables are only there for some days after a port.');

  // ---------- Cabins ----------
  add('table_dining_laid table_wardroom', 'Dining table', 'A long mahogany table, laid for a meal.', 'The admiral, or the officers of the wardroom, dine at it with their guests.', "The big one comes apart, to be sent below in minutes. A captain dined with his admiral often, to learn his plans.");
  add('table_chart', 'Chart table', 'A table with charts and instruments.', 'The ship\'s place is marked and the course planned here.', 'Without radio or satellites, it was worked out from the sun, the stars, the clock and the log.');
  add('table_round table_small table_bare', 'Table', 'A small table.', 'It serves for writing, games and tea.', 'In rough weather a wet cloth or a raised edge holds the cups.');
  add('chair chair_red windsor stool', 'Seat', 'A light chair or stool.', 'It is for meals and work in the cabins and messes.', 'It is quickly taken away when she clears for action.');
  add('armchair', 'Armchair', 'A deep chair in black leather with brass studs.', 'Nelson rested and even slept in such a chair.', 'He wrote and read reports in it with his one hand.', "Nelson's cabin furniture at Royal Museums Greenwich");
  add('settee locker_seat', 'Bench', 'A padded seat, with a locker below it.', 'It gives seats along the wall, and room to stow things.', 'In a ship every seat is also a cupboard.');
  add('desk desk_writing', 'Writing desk', 'A desk with ink, quills and papers.', 'Letters, reports, logs and accounts are written here.', "On the morning of Trafalgar Nelson wrote his last prayer at his desk.", "Beatty's Narrative (1807), for the prayer");
  add('purser_desk', "Purser's desk", 'A desk with thick account books.', 'All that is given out aboard is written down here.', 'The purser paid for what was missing, and so was seldom loved.');
  add('letters', 'Letters', 'Papers, sealing wax and a pot of sand.', 'They are the only link with home and with the Admiralty.', 'They went by any ship that sailed that way, and could take months.');
  add('sideboard wine_cooler', 'Sideboard and wine cooler', 'A polished cupboard, and a lined box for bottles.', 'It holds the silver, the glasses and the wine for dinner.', 'An admiral brought such things himself, and entertained in the name of his country.');
  add('decanter_tray', 'Decanters', 'Glass decanters and wine glasses, on a tray.', 'Port and madeira are drunk after dinner, with the toast of the day.', 'In the Navy the loyal toast is drunk sitting down, for the beams are low.');
  add('globe', 'Globe', 'A globe of the world on a stand.', 'It helps to plan long voyages.', 'In 1805 Nelson had chased the French to the West Indies and back.');
  add('bookcase', 'Bookcase', 'Books behind a bar.', 'It holds books on navigation, signals and history, and for pleasure.', 'The bar keeps the books in when she rolls.');
  add('shelf_officer', "Officer's shelf", 'A shelf with books and small things.', 'It holds what an officer wants near his bed.', 'His whole cabin is hardly larger than a cupboard.');
  add('washstand shaving_stand', 'Washstand', 'A stand with a bowl, a jug and a mirror.', 'The officer washes and shaves here.', 'His servant brings the water.');
  add('commode', 'Commode', 'A chair or box with a pot inside.', 'It is a private toilet.', 'A servant emptied it.');
  add('cot', 'Hanging cot', 'A canvas bed on a wooden frame, hung from the beams.', 'It is the bed of an officer, or of a sick man. It swings with the ship.', 'An officer\'s cot could be his coffin if he died at sea.');
  add('cot_nelson', "Nelson's cot", 'A hanging bed with embroidered curtains.', 'The admiral sleeps in it, in a cabin with two guns.', 'The hangings are thought to have been worked by Lady Hamilton.', 'the side of the ship it hung on is not recorded');
  add('mirror', 'Mirror', 'A framed glass on the wall.', 'It is for dressing, and makes a small cabin lighter.', 'It was well wrapped and sent below before a battle.');
  add('painting_lady', 'Portrait of Lady Hamilton', 'A picture of Emma Hamilton, in pastel.', 'It hung in Nelson\'s cabin; he called it his guardian angel.', 'It was taken down with care when she cleared for action.', 'the portrait by J. H. Schmidt, now at Greenwich');
  add('painting_sea', 'Sea picture', 'A painting of ships in a fresh wind.', 'It decorates the cabin.', 'Officers furnished their rooms at their own cost.', 'assumed');
  add('barometer', 'Barometer', 'A glass tube of mercury in a wooden case.', 'A falling level warns of a storm.', 'Nelson read his several times a day and wrote it in his weather log.');
  add('clock_bracket', 'Clock', 'A clock on a bracket.', 'It gives the hour in the cabin.', 'The ship herself lives by the bell and the sand glass.');
  add('chronometer', 'Chronometer', 'A very exact clock in a box, hung so that it stays level.', 'It keeps the time of Greenwich. Compared with noon by the sun, it tells the longitude.', 'It was wound every day at the same hour, and never moved without need.');
  add('sextant_table', 'Sextant', 'A brass instrument with a mirror and a curved scale.', 'It measures how high the sun or a star stands over the horizon, and so the latitude.', 'Officers and midshipmen took the sun together every noon.');
  add('telescope', 'Telescope', 'A brass and wood spyglass.', 'It reads signals and recognises ships far away.', 'At Copenhagen Nelson put one to his blind eye, and so did not see the order to stop.');
  add('speaking_trumpet', 'Speaking trumpet', 'A metal cone to speak through.', 'It carries orders through wind and gunfire to the men aloft.', 'It was also the sign of the officer of the watch.');
  add('carpet floorcloth', 'Floor covering', 'A carpet, or canvas painted in squares.', 'It makes the cabin warmer and more like a house.', 'The painted canvas could be washed. All of it was rolled up before action.');
  add('curtains', 'Curtains', 'Cloth curtains on a brass rod.', 'They keep out sun, cold and draughts.', 'They were taken down early, for they burn easily.');
  add('charts_floor chart_wall chart_rack', 'Charts', 'Sea maps: rolled, framed or spread on the floor.', 'They show coasts, depths and dangers.', 'Many were captured or copied from other nations, and much was still unknown.');
  add('dog_bed', "Dog's bed", 'A basket with a blanket.', 'A dog sleeps here.', 'Pets were common aboard, from dogs to monkeys.', 'assumed');

  // ---------- Quarterdeck ----------
  add('flag_locker', 'Flag locker', 'A cupboard with a pigeonhole for every flag.', 'The signal flags lie here, sorted and rolled.', 'The right one had to be found at once. The code gave thousands of words and phrases.');
  add('signal_bundle signal_open', 'Signal flags', 'Flags being sorted and folded, with the code book.', 'They speak to the other ships, by day and as far as a telescope reaches.', 'The code book had lead in its covers, to be thrown into the sea before a capture.');
  add('watch_stand', 'Half-hour glass and traverse board', 'A sand glass, a board with pegs, and a slate.', 'The glass measures the watch; the pegs mark the course and speed for each half-hour.', 'At the end of the watch it is all copied into the log.');

  // ---------- Surgeon ----------
  add('surgeon_table', "Surgeon's table", 'Chests pushed together, with boards and canvas over them.', 'The wounded are operated on here in battle.', "The surgeon treated men in the order they came. Beatty lists 102 wounded that day.", "Beatty's journal, National Archives");
  add('surgeon_tools saw_roll', "Surgeon's instruments", 'Saws, knives, forceps and needles, in a roll or case.', 'They take out balls and splinters, and take off limbs that cannot be saved.', 'A skilled surgeon took off a leg in a few minutes. There was rum and a leather gag, but nothing to make a man sleep.');
  add('medicine_chest surgeon_shelf', 'Medicines', 'Bottles, jars and splints.', 'They treat fevers, wounds and stomach illness.', 'More sailors died of disease than of battle.');
  add('operating_tub', 'Tub', 'A tub beside the surgeon\'s table.', 'It takes what is cut away, and the bloody water.', 'The cockpit was often painted red, it is said, so that the blood showed less.');
  add('bandages', 'Bandages', 'Rolls of linen and lint.', 'They stop bleeding and cover wounds.', 'They were washed and used again.');
  add('m_below_nelson', 'Nelson', 'Vice-Admiral Lord Nelson, on a bed in the midshipmen\'s berth, under a sheet.', 'He was carried down here a few minutes after he was hit, at about a quarter past one, and died at half past four.', 'He asked for drink and for air: they gave him lemonade, and fanned him with a paper.');
  add('m_below_friends', 'With Nelson at the end', 'Burke the purser, who held up the bed under his shoulders; Scott the chaplain, who rubbed his breast; and Chevalier, his steward.', 'They stayed with him till he died, by the account of Beatty the surgeon. How they looked is assumed.', 'Captain Hardy came down to him twice, between his duties on deck.');
  add('pallet', 'Pallet', 'A straw mattress on the deck.', 'The wounded are laid on it.', 'In the battle the whole cockpit was filled with them.');
  add('scales', 'Scales', 'A balance with pans and weights.', "It weighs out food and stores.", "The purser's pound had fourteen ounces for a long time; the rest was his allowance. The mutiny of 1797 ended that.");

  // ---------- Animals and pens ----------
  add('coop', 'Hen coop', 'A cage with bars.', "It holds hens and ducks, for eggs and for the officers' table.", 'It was thrown overboard or sent below when she cleared for action.');
  add('hen_ladder', 'Hen ladder', 'A narrow plank with cross-pieces.', 'The hens walk up it to their coop.', 'It is taken away at night.');
  add('hen hen_white', 'Hen', 'A chicken.', 'It lays eggs for the officers and the sick, and ends in the pot.', 'Many stopped laying in bad weather.');
  add('sty', 'Pen', 'A pen of boards.', 'It holds the pigs, sheep or goats that are fresh meat for the voyage.', 'It is cleaned every morning with the decks.');
  add('pig piglet', 'Pig', 'A live pig.', 'It is fresh meat, fattened on scraps.', 'Pigs do well at sea, better than sheep.');
  add('sheep', 'Sheep', 'A live sheep.', "It is fresh mutton, mostly for the officers.", 'Each belonged to somebody, who had paid for it.');
  add('goat', 'Goat', 'A nanny goat.', "It gives milk for the officers' coffee.", 'Goats eat nearly everything and keep their feet in any sea.');
  add('cow', 'Cow', 'A live cow.', 'It gives milk, and later beef.', 'Admirals on long duty often had one aboard.', 'assumed for this ship');
  add('milking', 'Milking stool and pail', 'A stool and a bucket.', 'The cow or the goat is milked here.', 'The milk goes to the cabins and to the sick.');
  add('cat cat_ginger', "Ship's cat", 'A cat.', 'It hunts rats and mice, and is company for the crew.', 'Sailors thought it brought luck.');
  add('dog', 'Dog', "An officer's dog.", 'It is company.', 'A dog also helped against the rats.');
  add('rat', 'Rat', 'A rat.', 'It has no use: it eats the stores, and gnaws wood and canvas.', 'Hundreds lived in the hold of a ship like this.');
  add('parrot', 'Parrot', 'A bright tropical bird.', 'It is a pet, brought back from a voyage.', 'Sailors could sell them well at home.', 'assumed');
}
