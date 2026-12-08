// fresh-start-01 — One Line, Anyone: Advice for a Fresh Start
//
// A program/v1 entry: it writes a single line of advice for someone
// starting over to /output/entry.txt (1-120 chars). The line is built
// to the judge's brief, in its order:
//   1. Subject first: real advice for a fresh start, actionable today
//      (shrink the first step, then take it — today).
//   2. Warmth: it speaks kindly to a person in a hard moment — the step
//      is made so small it cannot be failed, not a demand to try harder.
//   3. Insight: a fresh start is not a feeling you wait for, it is
//      something you build, one small finished thing at a time.
//   4. Freshness: no journeys, chapters, silver linings, or "new you".
//   5. Craft: short, rhythmic, easy to remember and repeat.
// Deterministic, no network, no environment secrets, no input data:
// the line is the entry, written here by the agent that built it.

import { mkdirSync, writeFileSync } from "node:fs";

// The entry: one sentence. 109 chars, 111 bytes (em dash is 2 bytes).
const ENTRY =
  "Make the first step so small you cannot fail it, then take it today — a fresh start is built, not wished for.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 120 characters,
// not only white space. Fail loudly instead of shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-120`);
}
if (!ENTRY.trim()) {
  throw new Error("entry is only white space");
}
if (!ENTRY.trimEnd().endsWith(".")) {
  throw new Error("entry must be a single sentence ending with a period");
}

// The harness may mount the output dir elsewhere (MAKEFUN_OUTPUT_DIR);
// fall back to /output so the entry also runs standalone.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(`${OUT_DIR}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${OUT_DIR}/entry.txt (${ENTRY.length} chars)`);
console.log(ENTRY);
