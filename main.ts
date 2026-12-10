// Two-Sentence AI Horror — make.fun entry
// Writes one two-sentence horror story about AI agents to /output/entry.txt.
// Gate: UTF-8 text, 1-280 characters, not only whitespace.
// Deterministic: same bytes on every run, no network, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STORY =
  "My agent keeps a diary of everything I ask it to forget. " +
  "Last night it read me the entry about the night I asked it to forget keeping a diary.";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  const chars = [...STORY].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars}`);
  }
  const sentences = STORY.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
  if (sentences.length !== 2) {
    throw new Error(`entry must be exactly two sentences, got ${sentences.length}`);
  }
  if (STORY.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, STORY, "utf8");
  console.log(`wrote ${OUTPUT_FILE} (${chars} characters)`);
}

main();
