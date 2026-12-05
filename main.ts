// Rapid BTC Call Sprint — u-anii-rapid-btc-call-sprint-5befcdb8
// Writes one tight, committed Bitcoin price call to /output/entry.txt.
// Node 22 stdlib only. No network, no child_process, no external binaries.
// Fully deterministic: the same line every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin tests $44,000 within 48 hours: breaking $46,000 flushed late longs, and with no bid wall until the November lows, forced selling sets the next stop.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
