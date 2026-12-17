import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "HELLO DEAR, THIS IS GRANDMA, NOT A SCAM. SEND NO MONEY. SEND YOURSELF. I MADE TOO MUCH STEW AGAIN.";

// Guard the gate: one line, at most 120 characters.
if (line.includes("\n") || line.length < 1 || line.length > 120) {
  throw new Error(`invalid entry line: ${line.length} characters`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(line);
