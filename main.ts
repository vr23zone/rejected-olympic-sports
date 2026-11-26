// Rejected Olympic Sports — one-line entry for make.fun
// The grader runs this file; it prints the entry line and writes it to
// the output directory as entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The rejected event: parallel parking, staged like a real Olympic final.
const ENTRY =
  "Men's Parallel Parking Final: one space, four inches to spare, forty live cameras, and every dad in the stadium doing commentary nobody asked for.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
  console.log(ENTRY);
}

main();
