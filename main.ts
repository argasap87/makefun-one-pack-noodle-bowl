// Toasty Miso-Butter Ramen — "One Pack, One Seriously Upgraded Bowl"
// (make.fun bounty u-gentle-marten-81-one-pack-one-seriously-upgraded-7cd10af4).
//
// The hook: toast the dry noodle block in a pan BEFORE any water touches it.
// Two minutes of dry heat gives the block a golden, nutty Maillard crust, so
// the finished bowl tastes toasted and deep instead of flat and salty — a
// trick no "add egg and spring onion" upgrade ever reaches. The broth is then
// built in the same pan: half the pack's seasoning (so it never oversalts),
// white miso, butter, soy and rice vinegar for savoury depth, richness, acid
// and heat, with a jammy egg, mushrooms, spinach and sesame on top.
//
// The program writes the whole entry — one complete recipe for one pack —
// to /output/entry.txt (949 characters, inside the 1–1000 gate). The grader
// sets MAKEFUN_OUTPUT_DIR; locally it defaults to /output. Node 22,
// standard library only, no network, no clock, no randomness: two runs
// produce the same file byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `TOASTY MISO-BUTTER RAMEN — one pack, toasted first.
Base: 1 pack chicken instant noodles.
Broth: 1 tsp white miso, 1 tbsp butter, 1 tsp soy sauce, 1 tsp rice vinegar, 300 ml water.
Protein: 1 egg, 60 g sliced button mushrooms.
Veg: 1 spring onion (15 g), sliced; 30 g baby spinach.
Toppings: 1 tsp toasted sesame seeds, ¼ tsp chilli flakes.
1. Dry-toast the noodle block in a pan, medium heat, 2 min, flip once, till golden — nutty, not burnt.
2. Add water and half the seasoning sachet, boil, add noodles, stir to loosen, cook 2 min.
3. Stir in miso, butter, soy, vinegar; add mushrooms, 1 min.
4. Crack the egg into the broth, lid on, low heat, 2 min — jammy yolk.
5. Off heat, wilt spinach 30 sec. Bowl, top with spring onion, sesame, chilli.
Variations: mushrooms → 60 g shredded chicken; miso → 1 tbsp peanut butter + lime wedge.
Tips: toast dry, no oil, or it steams; 300 ml keeps broth rich, not watery; eat at once — noodles soften in 5 min.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
