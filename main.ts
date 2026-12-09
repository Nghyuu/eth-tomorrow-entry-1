// ETH Tomorrow — Sharpest Price Call Wins.
// Writes one short bearish ETH price call to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only. The call text is fixed in this source file;
// the program validates its length and refuses to write anything outside
// the 1-240 character gate, and never writes a trailing newline.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "ETH keeps sliding after sellers rejected it at the $1,467 high — the move " +
  "presses toward the $1,407 24h low as downside momentum holds. " +
  "A daily close above $1,445 proves this call wrong.";

if (ENTRY.length < 1 || ENTRY.length > 240 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-240 gate`);
}
if (ENTRY.endsWith("\n")) {
  throw new Error("entry must not end with a newline");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Resolve paths relative to this file, never the working directory.
const here = dirname(fileURLToPath(import.meta.url));
void here;

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // chmod is best-effort on platforms that do not support it.
}
