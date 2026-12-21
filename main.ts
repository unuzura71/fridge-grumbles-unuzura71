// What the Fridge Grumbles at 2 AM — writes one fridge complaint (<=139 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "Great, 2 AM: swing me open, sigh at the same leftovers, slam me shut—I'm a fridge, not a slot machine for better life choices.";

// Gate guard: the sealed scorer accepts 1 to 139 Unicode characters.
// The line stays in the fridge's own cold voice: door swung open in the
// dark at 2 AM, same leftovers, no miracle snack appearing.
const MAX_CHARS = 139;
const charCount = [...text].length;
if (charCount < 1 || charCount > MAX_CHARS || text.trim().length === 0) {
  throw new Error(`entry must be 1 to ${MAX_CHARS} characters, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
