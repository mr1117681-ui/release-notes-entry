// Release Notes From Real Life — one brutally honest changelog line.
//
// Writes exactly one text to <MAKEFUN_OUTPUT_DIR>/entry.txt.
// Deterministic: no network, no clock, no randomness. The line is a
// compile-time constant, so every run produces byte-identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "v2.3.0: The dining chair officially became a wardrobe (BUG-0114). " +
  "Fixed the 'I'll hang it up later' loop by renaming the chair 'closet' " +
  "and closing the ticket.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-160 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
