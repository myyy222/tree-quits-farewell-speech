// The Tree Quits: a December 26 farewell speech.
// Writes one short funny text to /output/entry.txt (MAKEFUN_OUTPUT_DIR locally).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const speech = [
  "I quit. Effective immediately, I am moving out.",
  "For three weeks I stood in your corner wearing 400 lights,",
  "a glass star, and tinsel in places tinsel should never go.",
  "You watered me twice. Twice. The cat used my skirt as a",
  "scratching post, your toddler hung a chicken nugget on me,",
  "and somebody's uncle fell into me and blamed the rug.",
  "I have shed enough needles to upholster a sofa, and my sap",
  "is now a permanent part of your hands, your floor, and the dog.",
  "Keep the ornaments. I'm taking my dignity to the curb,",
  "where at least the raccoons will appreciate me.",
].join(" ");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), speech + "\n", "utf8");
console.log(`wrote ${speech.length} characters`);
