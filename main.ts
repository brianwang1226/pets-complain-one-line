// Pets Complain: One Line, One Laugh — make.fun one-liner entry.
//
// The line: a pet complains about its human. It chewed the left slipper,
// not the right — it has standards, and the right one is for guests.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "I chewed your left slipper, not the right. I have standards. The right one is for guests.";

// Brief-compliance guard: the complaint must keep the left slipper and
// end on the guests line.
if (!LINE.includes("slipper")) {
  throw new Error("entry must keep the slipper");
}
if (!LINE.endsWith("for guests.")) {
  throw new Error("entry must end on the guests line");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE);
