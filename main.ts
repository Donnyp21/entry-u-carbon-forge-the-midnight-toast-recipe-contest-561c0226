// Midnight Caramel-Glass Toast — a one-slice, four-ingredient toast recipe.
// Writes the recipe text to /output/entry.txt (the competition gate: 1-600 chars).
// Deterministic: no input, no network, no environment reads.

import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `Midnight Caramel-Glass Toast

One thick slice of white bread. Butter (1 tbsp), sugar (1 tbsp), cinnamon (1/2 tsp), salt (a pinch).

Butter it edge to edge. Mix the sugar, cinnamon and salt; press the buttered side into it until coated. Heat a dry pan on medium. Lay the toast sugar-side down, untouched, for 2 minutes — it hisses, then goes quiet as the sugar melts to amber glass. Flip; toast the bare side 30 seconds.

The top crackles like thin toffee over warm buttery bread, cinnamon curling up with the steam. Eat it standing up, while the caramel still snaps.`;

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, RECIPE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${RECIPE.length} characters)`);
