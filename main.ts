// The Dinner Table Argument Line — u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes one sharp, funny, unpopular food opinion to /output/entry.txt.
// The line has to land out loud, like something a guest would actually
// blurt out mid-meal, so it is kept short, specific and instantly arguable.
//
// The sealed gate only accepts UTF-8 text of 1–180 characters, not
// whitespace-only, on a single line — so the program checks exactly that
// before it writes, and fails loudly instead of shipping a dead entry.

import { mkdirSync, writeFileSync } from "node:fs";

// One sentence, one line, under the 180-character cap: cereal is a food
// everyone at the table has eaten, and the dry-vs-milk split is a real
// argument people have actually had over breakfast.
const ENTRY =
  "Cereal tastes better dry, straight from the box, and milk only exists to ruin the crunch.";

// The gate counts characters, not bytes, so measure in code points and
// reject anything that would not survive the scorer's checks.
function validateEntry(text: string): void {
  const chars = [...text];
  if (chars.length < 1 || chars.length > 180) {
    throw new Error(
      `Entry must be 1-180 characters, got ${chars.length}.`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only.");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line.");
  }
  // Round-trip through UTF-8: a lone surrogate or other unencodable
  // character would not come back identical, so refuse it here.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("Entry must be valid UTF-8 text.");
  }
  // One sentence, one opinion: a second sentence would dilute the punch
  // and read like a paragraph instead of a line blurted out mid-meal.
  const sentences = text.split(/[.!?]+/).filter((part) => part.trim() !== "");
  if (sentences.length !== 1) {
    throw new Error(`Entry must be a single sentence, got ${sentences.length}.`);
  }
}

function main(): void {
  validateEntry(ENTRY);
  // Create /output if it is missing; never remove it — the grader mounts
  // it and runs this as an unprivileged user, so deleting it fails.
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", ENTRY, "utf8");
  console.log(`Wrote ${[...ENTRY].length} characters to /output/entry.txt`);
}

main();
