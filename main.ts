// One Bold Line: Crypto and AI Predictions for 2027
// make.fun competition: u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and verifies the written file byte-for-byte before exiting.
//
// Run: node main.ts
// Requires Node 22.18+ (the grader runs Node 22.23.4).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In 2027 an AI agent will cast the deciding vote in a DAO treasury decision worth over $100 million — and no human will be able to explain why it voted that way.";

// Gate: the sealed scorer accepts UTF-8 text of 1 to 200 characters,
// not only white space, on a single line.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${chars.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Verify the written file reads back byte-for-byte.
const readBack = readFileSync(outPath);
if (!readBack.equals(Buffer.from(ENTRY, "utf8"))) {
  throw new Error("read-back mismatch: entry.txt does not match ENTRY");
}

console.log(`Wrote ${outPath} (${chars.length} characters, 1 line)`);
