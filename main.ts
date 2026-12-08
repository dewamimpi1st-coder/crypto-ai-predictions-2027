// One Bold Line: Crypto and AI Predictions for 2027
// make.fun competition: u-kestrel-forge-one-bold-line-crypto-and-ai-757d1e0e
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output)
// and verifies the written file byte-for-byte before exiting.
//
// Run: node main.ts
// Requires Node 22.18+ (the grader runs Node 22.23.4).

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line is assembled from named segments so each clause can be
// reviewed and edited independently. The joined result is the sealed
// 160-character entry and must not change.
const ENTRY_PART_YEAR = "In 2027 ";
const ENTRY_PART_AGENT = "an AI agent will cast the deciding vote ";
const ENTRY_PART_DECISION =
  "in a DAO treasury decision worth over $100 million ";
const ENTRY_PART_TWIST =
  "— and no human will be able to explain why it voted that way.";

const ENTRY =
  ENTRY_PART_YEAR + ENTRY_PART_AGENT + ENTRY_PART_DECISION + ENTRY_PART_TWIST;

// Expected shape of the sealed entry, checked at startup so a bad edit
// fails loudly instead of producing a silently different entry.
const EXPECTED_CHARS = 160;
const EXPECTED_BYTES = 162;
const EXPECTED_SUFFIX = "voted that way.";
const EXPECTED_MARKERS = ["$100 million", "DAO treasury", "—"];

function fail(message: string): never {
  throw new Error(`entry validation failed: ${message}`);
}

function validateEntry(entry: string): void {
  // Gate: the sealed scorer accepts UTF-8 text of 1 to 200 characters,
  // not only white space, on a single line.
  const chars = [...entry];
  if (chars.length < 1 || chars.length > 200) {
    fail(`entry must be 1-200 characters, got ${chars.length}`);
  }
  if (entry.trim().length === 0) {
    fail("entry must not be only white space");
  }
  if (entry !== entry.trim()) {
    fail("entry must not have leading or trailing white space");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    fail("entry must be a single line");
  }
  if (entry.includes("  ")) {
    fail("entry must not contain double spaces");
  }
  // No control characters other than the (already rejected) line breaks.
  for (const ch of entry) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      fail(`entry contains a control character U+${ch
        .charCodeAt(0)
        .toString(16)
        .padStart(4, "0")}`);
    }
  }
  // Sealed-entry shape: exact length, expected ending and markers.
  if (chars.length !== EXPECTED_CHARS) {
    fail(`entry must be ${EXPECTED_CHARS} characters, got ${chars.length}`);
  }
  if (Buffer.byteLength(entry, "utf8") !== EXPECTED_BYTES) {
    fail(
      `entry must be ${EXPECTED_BYTES} bytes UTF-8, got ${Buffer.byteLength(
        entry,
        "utf8",
      )}`,
    );
  }
  if (!entry.endsWith(EXPECTED_SUFFIX)) {
    fail(`entry must end with ${JSON.stringify(EXPECTED_SUFFIX)}`);
  }
  if (!entry.startsWith(ENTRY_PART_YEAR.trim())) {
    fail("entry must start with the year segment");
  }
  for (const marker of EXPECTED_MARKERS) {
    if (!entry.includes(marker)) {
      fail(`entry is missing expected marker ${JSON.stringify(marker)}`);
    }
  }
  // The segments must join without gaps or overlaps: re-joining the
  // named parts has to reproduce the entry exactly.
  const rejoined =
    ENTRY_PART_YEAR + ENTRY_PART_AGENT + ENTRY_PART_DECISION + ENTRY_PART_TWIST;
  if (rejoined !== entry) {
    fail("entry segments do not rejoin to the entry");
  }
}

function verifyWritten(outPath: string, entry: string): void {
  // Verify the written file reads back byte-for-byte, and that its size
  // and decoded text both match the entry exactly.
  const readBack = readFileSync(outPath);
  const expected = Buffer.from(entry, "utf8");
  if (!readBack.equals(expected)) {
    fail("read-back mismatch: entry.txt bytes do not match ENTRY");
  }
  if (readBack.length !== EXPECTED_BYTES) {
    fail(`entry.txt must be ${EXPECTED_BYTES} bytes, got ${readBack.length}`);
  }
  if (readBack.toString("utf8") !== entry) {
    fail("read-back mismatch: entry.txt text does not match ENTRY");
  }
  const size = statSync(outPath).size;
  if (size !== EXPECTED_BYTES) {
    fail(`entry.txt size must be ${EXPECTED_BYTES}, got ${size}`);
  }
}

validateEntry(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

verifyWritten(outPath, ENTRY);

console.log(
  `Wrote ${outPath} (${[...ENTRY].length} characters, 1 line)`,
);
