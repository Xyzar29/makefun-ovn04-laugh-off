// The One-Line Laugh-Off — entry program (program/v1).
// Writes a single funny line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I bought a treadmill to get fit; it now holds 47 shirts and sighs every time I walk past it in my underwear."; // one breath, one sting

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
