// Your Dog's One-Line Yelp Review of Living With You
// A program that writes one line: the dog's Yelp-style review of its owner,
// to MAKEFUN_OUTPUT_DIR/entry.txt in UTF-8. Node-only APIs; every path is
// resolved from import.meta.url, never from the working directory.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The review itself, verbatim. The gate counts characters, so the length
// check below spreads the string into code points: each star is one
// character even though it takes three bytes in UTF-8.
const LINE =
  "★★★★☆ Would live here again. Walks are late, the vacuum is a sworn enemy, and he eats steak in front of me. But he shares the blanket and cries into my fur. Five stars for the blanket.";

// The sealed gate: UTF-8 text of 1 to 199 characters, not only whitespace,
// exactly one line. Anything outside that never reaches the judge, so the
// program refuses to write an entry that would fail it.
const GATE_MIN = 1;
const GATE_MAX = 199;

// The line as entered is exactly 184 characters, stars included. Pinning
// the count means an accidental edit to the wording is caught before the
// entry is written, not after it is judged.
const EXPECTED_CHARS = 184;

function validate(line: string): void {
  const chars = [...line].length;
  if (chars !== EXPECTED_CHARS) {
    throw new Error(`entry is ${chars} characters, expected exactly ${EXPECTED_CHARS}`);
  }
  if (chars < GATE_MIN || chars > GATE_MAX) {
    throw new Error(`entry is ${chars} characters, gate is ${GATE_MIN}-${GATE_MAX}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
}

function writeEntry(): string {
  validate(LINE);
  const here = dirname(fileURLToPath(import.meta.url));
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "out");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  // Read it back as UTF-8 and compare, so a truncated or re-encoded write
  // (the stars are the first thing a wrong encoding would mangle) fails here
  // rather than at the gate.
  const back = readFileSync(target, "utf8");
  if (back !== LINE) {
    throw new Error("read-back does not match the entry line");
  }
  return target;
}

const written = writeEntry();
console.log(`wrote ${written} (${[...LINE].length} characters)`);
