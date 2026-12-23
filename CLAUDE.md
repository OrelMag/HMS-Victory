# HMS Victory: rules for Claude sessions

## Everything is solid

- Every element you create or change must be a solid, closed body, and must show a sawn face wherever a cut, a peeled deck or an opened room goes through it. This holds for models made in Blender and for shapes made in the code (`parted()` in `src/geom.js` shuts a mesh that the code divides).
- It is checked, before every merge: `node tools/solid.mjs` (no model open or inside out) and `node tools/cuts.mjs` (nothing that a cut would show hollow) must both pass. `solid.mjs` reads only the Blender models, so for a shape made in the code also look at a picture of it cut through (`node tools/shot.mjs <name> "cut=1&cam=..."`).
- The only exceptions are panes of glass, the marks of shot, sails and flags, ropes and chainplates, and the other ships at Trafalgar; people and animals are closed but never sawn. Do not add to the exceptions in the two tools (`SHEETS`, `FINE`) to make a check pass: ask the user first.
  - Why: the user asked for this on 23 December 2026, after masts and spars showed hollow when she was cut open.

## Merging and publishing

- You may merge into main and publish (GitHub Pages serves main) without asking, once everything is green: the layout report shows 0 refused, the walk, clash and phone tests pass, and so do both solids checks (below). Go through a pull request, squash-merge it, then check that the live page has updated.
  - Why: the user gave this permission on 23 December 2026.
