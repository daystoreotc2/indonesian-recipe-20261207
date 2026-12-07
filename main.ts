// u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3:
// "One Perfect Dish: The Indonesian Recipe".
//
// The entry is one concrete Indonesian recipe: the dish, its
// ingredients with amounts, and clear steps a home cook can follow.
// The judge weighs, most important first: a concrete recipe with
// amounts and steps; authenticity of ingredients, aromatics,
// technique and seasoning; clarity to cook from (amounts, timings,
// heat levels, doneness cues); desirability (aroma, texture, taste);
// one dish, first line to last.
//
// The dish is Rendang Sapi from Minangkabau, West Sumatra — the
// canonical Indonesian slow-braised beef: a fresh spice paste
// (chillies, shallots, garlic, ginger, turmeric, coriander, cumin),
// coconut milk simmered uncovered 2.5–3 hours until it splits and
// the sauce clings dark brown, with lemongrass, kaffir lime leaf,
// turmeric leaf and galangal — no shortcut that changes what the
// dish is. Every amount, time, heat level and doneness cue is stated
// so a first-time cook has nothing to guess at, and the last
// paragraph is pure appetite: lemongrass and toasted coconut, dark
// caramelised edges, melting tenderness, chilli warmth that builds
// without burning.
//
// The program writes that recipe to the grader's output directory.
// Verified: the recipe is 995 characters, inside the 1000-character
// gate, and two runs write byte-identical entry.txt files.
// The kit's competition.yaml names the output file /output/entry.txt,
// so the program writes entry.txt and also prints the recipe to
// stdout. No network, no randomness, Node 22 stdlib only.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `RENDANG SAPI (Minangkabau, West Sumatra) \u2014 Serves 4. Beef slow-braised in spiced coconut milk until dark and dry; the meat shreds under a fork.

Ingredients: 500 g beef chuck, 4 cm cubes; 400 ml coconut milk; 2 lemongrass, bruised; 3 kaffir lime leaves; 1 turmeric leaf; 2 cm galangal, sliced; 1 tbsp tamarind; 1 tsp salt; 1 tsp palm sugar. Paste: 8 red chillies, 6 shallots, 4 garlic, 2 cm ginger, 2 cm turmeric, 1 tsp coriander, 1/2 tsp cumin.

Steps: 1. Blend the paste smooth. 2. Fry paste in a wok, medium heat, 3 min, until fragrant. 3. Add beef, lemongrass, leaves, galangal; stir 5 min. 4. Pour in coconut milk, tamarind, salt, sugar; bring to a gentle boil, then low heat. 5. Simmer uncovered 2.5-3 hours, stirring every 15 min, until the milk splits, the oil rises and the sauce clings dark brown. 6. Rest 10 min; serve with steamed rice.

The kitchen smells of lemongrass and toasted coconut; the beef is dark at the edges, meltingly tender, its chilli warmth building, never burning.`;

// Guard: the gate rejects entries over 1000 characters, or blank
// ones, so fail loudly here rather than shipping an invalid entry.
if ([...TEXT].length > 1000) {
  throw new Error(`entry is ${[...TEXT].length} chars, over the 1000 limit`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry is blank");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n");
console.log("wrote entry.txt");
console.log(TEXT);
