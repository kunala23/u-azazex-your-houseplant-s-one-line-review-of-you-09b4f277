// Your Houseplant's One-Line Review of You
// Writes the houseplant's one-line review of its caretaker to entry.txt.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Two stars: waters me like a rumor, confides in me like a therapist, and still wonders why I'm leaning toward the window.";

// Guard the gate before writing: the entry must be 1-199 characters,
// a single line, and not only white space.
const line = LINE.trim();
if (line.length < 1 || line.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
chmodSync(outPath, 0o644);
