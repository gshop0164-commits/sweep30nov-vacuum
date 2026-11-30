// Funniest Robot Vacuum Dating Bio — entry program.
//
// Writes a single one-line dating-app bio, in the vacuum's own voice,
// to /output/entry.txt. The bio is a fixed string: the joke is the
// writing itself, so the program's job is just to deliver it exactly.
//
// The bio:
//   "I clean up nice, I eat crumbs for a living, and yes — I ate your
//   sock. Swipe right if you want a man who always comes home to his
//   dock."
//
// Why this line: it sounds like the vacuum wrote it (crumbs, the sock
// it ate, the dock it comes home to), it is flirty and self-deprecating
// in a swipeable voice, and the turn lands at the end — the dock is
// home, and coming home is the promise. 135 characters, inside the
// 1–160 gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const BIO =
  "I clean up nice, I eat crumbs for a living, and yes \u2014 I ate your sock. " +
  "Swipe right if you want a man who always comes home to his dock.";

const OUT_PATH = "/output/entry.txt";

function main(): void {
  // The gate requires 1 to 160 characters of UTF-8 text, not only
  // whitespace. Guard here so a bad edit fails loudly instead of
  // silently shipping an invalid entry.
  const chars = [...BIO].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`Bio is ${chars} characters; the gate allows 1-160.`);
  }
  if (BIO.trim().length === 0) {
    throw new Error("Bio must not be only white space.");
  }
  // The judge reads one line: a stray newline would split the bio
  // into two lines and break the "one-line bio" brief.
  if (/[\r\n]/.test(BIO)) {
    throw new Error("Bio must be a single line with no line breaks.");
  }

  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, BIO, "utf8");
  console.log(`Wrote ${chars} characters to ${OUT_PATH}`);
}

main();
