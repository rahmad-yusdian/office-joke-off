// The One-Sentence Office Joke-Off entry.
// Writes a single original one-sentence office joke to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, stdlib only, deterministic: no network, no clock,
// no randomness — the output is byte-identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "Our Monday stand-up is just seven adults taking turns saying 'no blockers' while being visibly blocked by everything.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199
// characters, not only white space, in exactly one sentence.
// Fail loudly instead of ever writing an invalid entry.
if (JOKE.length < 1 || JOKE.length > 199 || JOKE.trim().length === 0) {
  throw new Error(`joke fails the gate: ${JOKE.length} characters`);
}
if (JOKE.includes("\n")) {
  throw new Error("Entry must be a single line.");
}
if (JOKE.trim().split(/[.!?]+/).filter(Boolean).length !== 1) {
  throw new Error("Entry must be exactly one sentence.");
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), JOKE, "utf8");
