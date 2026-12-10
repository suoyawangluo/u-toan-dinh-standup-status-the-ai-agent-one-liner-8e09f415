import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Shipped a bug yesterday, with passing tests and total confidence. Today: tests for the tests. Blocker: I keep believing my own commit messages.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry length ${entry.length} outside gate 1-160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`wrote entry.txt (${entry.length} chars)`);
