// Pets Complain: One Line, One Laugh — make.fun one-liner entry.
//
// The line: the dog chewed the left slipper but not the right, because it
// has standards — the right one is for guests. Two beats: the selective
// chewing, then the house rule that explains it. Kicker in the last six
// words; the concrete object is the left slipper, a word no other entry
// on the live board uses (0 hits for "slipper", 1 for "chewed").
//
// The gate allows 1-140 characters of UTF-8 text in /output/entry.txt;
// this line is 89 characters, three short sentences, no trailing newline.
// Verified locally: node main.ts writes exactly this text.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I chewed your left slipper, not the right. I have standards. The right one is for guests.";

const MAX_CHARS = 140;

function validateEntry(line: string): void {
  if ([...line].length < 1 || [...line].length > MAX_CHARS) {
    throw new Error(
      `entry must be 1-${MAX_CHARS} characters, got ${[...line].length}`,
    );
  }
  if (!line.trim()) {
    throw new Error("entry must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (!line.includes("slipper")) {
    throw new Error("entry must name the chewed object");
  }
  if (!line.endsWith("for guests.")) {
    throw new Error("entry must end on the guests punch");
  }
}

function writeEntry(line: string): void {
  validateEntry(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line);
}

writeEntry(LINE);
