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
// characters, not only white space, in exactly one sentence, on
// a single line. Validate each rule explicitly and fail loudly,
// naming the failed rule, instead of ever writing an invalid entry.
function validateJoke(joke: string): void {
  if (joke.trim().length === 0) {
    throw new Error("validation failed: joke must not be empty or whitespace-only");
  }
  if (joke.length < 1 || joke.length > 199) {
    throw new Error(
      `validation failed: joke must be 1-199 characters, got ${joke.length}`,
    );
  }
  if (joke.includes("\n") || joke.includes("\r")) {
    throw new Error("validation failed: joke must be a single line (no newline characters)");
  }
  const sentences = joke.trim().split(/[.!?]+/).filter(Boolean);
  if (sentences.length !== 1) {
    throw new Error(
      `validation failed: joke must be exactly one sentence, got ${sentences.length}`,
    );
  }
  if (!/[.!?]$/.test(joke.trim())) {
    throw new Error(
      "validation failed: joke must end with terminal punctuation (. ! or ?)",
    );
  }
}

validateJoke(JOKE);

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const OUTPUT_PATH = join(OUTPUT_DIR, "entry.txt");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_PATH, JOKE, "utf8");
console.error(`Wrote ${JOKE.length} characters to ${OUTPUT_PATH}`);
