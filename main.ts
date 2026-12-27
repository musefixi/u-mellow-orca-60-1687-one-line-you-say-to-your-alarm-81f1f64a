import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Shhh, five more minutes, I swear on the snooze button I'll get up for real this time, just stop screaming.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n");
}
console.log(line);
