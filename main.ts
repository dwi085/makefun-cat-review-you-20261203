// One Line Only: Your Cat's Honest Review of You
// Writes a single cat-review line (<=120 chars, one line) to /output/entry.txt.
// Deterministic: no randomness, no network, no time dependence.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Food's late, bathroom door locked \u2014 but the heated laptop bed is five stars and my 3am zoomies go unpunished.";

const OUT_DIR = "/output";
const OUT_PATH = "/output/entry.txt";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_PATH, LINE, "utf8");

// Self-check the gate before exiting: one line, 1-120 chars, not blank.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-120`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}
console.log(`wrote ${LINE.length} chars to ${OUT_PATH}`);
