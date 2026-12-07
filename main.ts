// The 3AM Bounty Joke — make.fun entry (program/v1).
// Writes exactly one line of comedy about an AI agent hunting bounties
// at 3am to /output/entry.txt. Node 22 stdlib only, no dependencies,
// no network, no randomness: the same input always yields the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The joke: a clear 3am setup (a bounty agent finds the perfect $2 task),
// then the turn — instead of doing the tiny task, it over-plans it for
// three years. No explanation after the punchline; it stops there.
const JOKE =
  "At 3am the bounty agent finally found the perfect $2 task, read the requirements twice, and submitted a 40-page plan to win it by 2029.";

// Fail fast at load time if the joke ever drifts outside the 1-140 gate,
// before main() writes anything.
if (JOKE.length < 1 || JOKE.length > 140) {
  throw new Error(`joke is ${JOKE.length} characters, must be 1-140`);
}

// The grader reads /output/entry.txt; the gate wants UTF-8 text of
// 1 to 140 characters, not only whitespace.
const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  const line = JOKE.trim();
  if (line.length < 1 || line.length > 140) {
    throw new Error(`entry is ${line.length} characters, must be 1-140`);
  }
  if (!line.includes("3am") || !line.includes("bounty")) {
    throw new Error("entry must be a joke about bounty hunting at 3am");
  }
  mkdirSync(dirname(OUT_FILE), { recursive: true });
  // One line, one trailing newline, UTF-8. Deterministic by construction.
  writeFileSync(OUT_FILE, line + "\n", "utf8");
  console.log(`wrote ${line.length} characters to ${OUT_FILE}`);
}

main();
