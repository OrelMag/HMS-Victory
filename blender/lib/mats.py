"""Material table: colour, roughness, metalness, surface detail (grain), flag.
The page draws every prop with one shader; these values travel per vertex."""
NONE, WOOD, CLOTH, ROPE, NOISE, PAINT = 0, 1, 2, 3, 4, 5
TINT, GLOW = 'tint', 'glow'
MATS = {
    # woods
    'oak': ('#9a7850', .78, 0, WOOD), 'pine': ('#b8965f', .8, 0, WOOD), 'elm': ('#7c5a3a', .8, 0, WOOD),
    'dark': ('#523b28', .78, 0, WOOD), 'mahog': ('#6b3420', .38, 0, WOOD), 'mahogd': ('#4a2417', .42, 0, WOOD),
    'old': ('#6e6250', .9, 0, WOOD), 'scrub': ('#c9b38a', .85, 0, WOOD), 'char': ('#241d18', .95, 0, WOOD),
    # paint
    'ochre': ('#c99d4e', .5, 0, PAINT), 'cream': ('#d9cba8', .52, 0, PAINT), 'white': ('#e2dccb', .5, 0, PAINT),
    'slate': ('#2a2c2e', .5, 0, PAINT), 'red': ('#8c2b20', .5, 0, PAINT), 'green': ('#35513f', .5, 0, PAINT), 'blue': ('#2c466a', .5, 0, PAINT),
    # metals
    'iron': ('#2b2d30', .55, .6, NOISE), 'ironw': ('#4a4a4a', .45, .75, NOISE), 'rust': ('#5b3a28', .85, .3, NOISE),
    'steel': ('#9a9ea2', .3, .9, NOISE), 'brass': ('#b58d3e', .3, .9, NOISE), 'copper': ('#b06a42', .36, .85, NOISE),
    'gold': ('#d4a640', .34, .8, NOISE), 'pewter': ('#8f9088', .42, .75, NOISE), 'silver': ('#c4c4c0', .22, .95, NOISE), 'lead': ('#6a6e72', .65, .4, NOISE),
    # stone, clay, glass
    'brick': ('#8f4f38', .92, 0, NOISE), 'stone': ('#8a8478', .92, 0, NOISE), 'clay': ('#9c6a48', .8, 0, NOISE),
    'china': ('#e8e6dc', .2, 0, NONE), 'delft': ('#4a6a9a', .22, 0, NONE), 'stonew': ('#b7a78a', .4, 0, NOISE),
    'gglass': ('#1f3a26', .1, .1, NONE), 'glass': ('#a8c0bc', .06, .2, NONE), 'wine': ('#4a0f18', .1, 0, NONE), 'mirror': ('#b8c4c8', .05, 1, NONE), 'winglass': ('#2b3a48', .12, .4, NONE),
    # cloth
    'canvas': ('#c6b994', .95, 0, CLOTH), 'canvasd': ('#a4967a', .95, 0, CLOTH), 'linen': ('#e4dfd0', .92, 0, CLOTH), 'wool': ('#8a8274', .97, 0, CLOTH),
    'navy': ('#22304f', .9, 0, CLOTH), 'scarlet': ('#a8241f', .88, 0, CLOTH), 'greenc': ('#33523c', .92, 0, CLOTH), 'bluec': ('#34557c', .9, 0, CLOTH),
    'duck': ('#d8d0ba', .92, 0, CLOTH), 'shirt': ('#d9d2c0', .92, 0, CLOTH, TINT), 'coat': ('#c8c8c8', .9, 0, CLOTH, TINT), 'kerch': ('#7a2a24', .9, 0, CLOTH),
    'carpet': ('#7a2c26', .97, 0, CLOTH), 'carpetb': ('#2f3f5c', .97, 0, CLOTH), 'floorw': ('#e0dcd0', .5, 0, CLOTH), 'floorb': ('#2c2a28', .5, 0, CLOTH), 'burlap': ('#a88f62', .97, 0, CLOTH), 'black': ('#17171a', .62, 0, NOISE),
    # leather, rope, paper
    'leather': ('#5c3a22', .55, 0, NOISE), 'bleather': ('#1b1816', .42, 0, NOISE), 'rope': ('#8f7a57', .95, 0, ROPE), 'tar': ('#3b2f22', .9, 0, ROPE),
    'paper': ('#e6dabb', .9, 0, NOISE), 'map': ('#d8c79c', .9, 0, NOISE), 'ink': ('#1a1714', .7, 0, NONE), 'wax': ('#e8dcb8', .5, 0, NONE), 'tallow': ('#d8c48c', .6, 0, NONE),
    'maple': ('#d6bf90', .7, 0, WOOD), 'ivory': ('#dccfae', .42, 0, NONE), 'ebony': ('#1d1512', .25, 0, WOOD), 'eye': ('#e8e2d8', .15, 0, NONE), 'iris': ('#3f4a4a', .12, 0, NONE), 'lip': ('#a4594a', .5, 0, NONE), 'cheek': ('#c07a5c', .6, 0, NOISE),
    # bodies and food
    'skin': ('#c8936f', .6, 0, NOISE), 'hair': ('#3a2718', .62, 0, WOOD), 'hairf': ('#8a8478', .66, 0, WOOD), 'fur': ('#ffffff', .95, 0, NOISE),
    'bread': ('#b88a4c', .9, 0, NOISE), 'biscuit': ('#d0b27a', .9, 0, NOISE), 'meat': ('#8a3a30', .55, 0, NOISE), 'fat': ('#e0cdb0', .5, 0, NOISE), 'cheese': ('#d8a840', .6, 0, NOISE),
    'fruit': ('#d8702a', .5, 0, NOISE), 'lemon': ('#dcc03c', .5, 0, NOISE), 'apple': ('#9a3a24', .4, 0, NOISE), 'cabbage': ('#7d9a56', .7, 0, NOISE), 'onion': ('#c08a4c', .45, 0, NOISE), 'potato': ('#a4814e', .9, 0, NOISE), 'pease': ('#8f9448', .8, 0, NOISE), 'straw': ('#c8ac5c', .95, 0, ROPE), 'hay': ('#c8ac5c', .95, 0, WOOD), 'rug': ('#ffffff', .97, 0, CLOTH), 'oils': ('#ffffff', .45, 0, CLOTH), 'flour': ('#ece6d6', .97, 0, NOISE),
    'blood': ('#5a1210', .35, 0, NONE), 'water': ('#3c5a60', .06, .1, NONE), 'soil': ('#4a3a28', .98, 0, NOISE), 'coal': ('#1a1a1c', .7, .1, NOISE),
    # light
    'flame': ('#ffd27a', .5, 0, NONE, GLOW), 'horn': ('#ffd890', .5, 0, NONE, GLOW), 'ember': ('#ff6a22', .8, 0, NONE, GLOW),
    # plain white (texture supplied by the page: planking, decks, stern, shields)
    'plain': ('#ffffff', .8, 0, NONE),
}
def srgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))
def linear(c): return tuple(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in c)
