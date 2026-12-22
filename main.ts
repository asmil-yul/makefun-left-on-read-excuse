// One sentence: the funniest excuse for leaving someone on
// read. No links, no handles, no personal details.
//
// Variants weighed: phone at 3% and brain at 2% (clean maths,
// a familiar shape), losing signal in an elevator and gaining
// anxiety (believable, softer twist), typing haha until it
// stopped looking like a word (charming, low stakes), and
// this one. Six drafted replies is the believable reason,
// hating all six is the human part, and calling the eventual
// answer a sequel nobody asked for is the sharp twist that
// lets the line stand alone.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I read it, drafted six replies, hated all six, and by then answering felt like a sequel nobody asked for.";

// The gate: one sentence on one line, kept well under 200 chars.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > 200) {
    throw new Error(`entry is ${entry.length} chars; keep it under 200`);
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} chars, sequel still unannounced, all drafts deleted)`);
