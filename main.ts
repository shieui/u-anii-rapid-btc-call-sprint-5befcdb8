// Rapid BTC Call Sprint — u-anii-rapid-btc-call-sprint-5befcdb8
// Writes one tight, committed Bitcoin price call to /output/entry.txt.
// Node 22 stdlib only. No network, no child_process, no external binaries.
// Fully deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin tests $44,000 within 48 hours: breaking $46,000 flushed late longs, and with no bid wall until the November lows, forced selling sets the next stop.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;
const MAX_CHARS = 160;

// The gate requires 1–160 characters of non-whitespace text: fail loudly
// rather than writing an entry the scorer would mark invalid.
if (ENTRY.trim().length === 0) {
  console.error("entry is empty or whitespace-only");
  process.exit(1);
}
if (ENTRY.length > MAX_CHARS) {
  console.error(`entry is ${ENTRY.length} chars, over the ${MAX_CHARS}-char cap`);
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
