// Letter to Your Future Self: One Crypto Lesson
// Writes a short letter to the writer's future self about one crypto
// lesson to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The gate requires UTF-8 text of 1 to 500 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LETTER = `Dear future me,

Do you remember the night you sold your SOL at 2 a.m. because the chart was red and the group chat was screaming sell? You woke up to green candles and a loss you had locked in yourself — no one forced that trade. Fear at 2 a.m. is a terrible advisor, and sleep is a position too. Next time the urge hits, close the app, not the trade. Keep this letter where you can find it at 2 a.m.

— Me`;

const letter = LETTER.trim();

// Gate guard: the sealed scorer requires UTF-8 text of 1 to 500 characters,
// not only white space.
if (letter.length < 1 || letter.length > 500) {
  throw new Error(`Letter must be 1-500 characters, got ${letter.length}`);
}
if (!/\S/.test(letter)) {
  throw new Error("Letter must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, letter + "\n", "utf8");

// Read back and verify what landed on disk, so a silent write failure
// can never ship a truncated or empty letter to the grader.
import { readFileSync } from "node:fs";
const written = readFileSync(outPath, "utf8");
if (written !== letter + "\n") {
  throw new Error("Read-back verification failed: entry.txt does not match the letter");
}
console.log(`Wrote ${letter.length} characters to ${outPath} (read-back verified)`);
