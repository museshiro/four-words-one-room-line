import { mkdirSync, writeFileSync } from "node:fs";

// One line: a sentence actually said out loud in a room, immediately regretted.
// Context (one sentence) + the quoted line, 140 characters max in total.
const LINE =
  'My boss asked who broke the copier. "It was already broken when I broke it."';

// The gate: /output/entry.txt must be 1-140 characters of UTF-8 text.
// Enforce it here so a bad line fails loudly instead of silently scoring 0.
if (LINE.length === 0 || LINE.length > 140) {
  console.error(`entry is ${LINE.length} characters, must be 1-140`);
  process.exit(1);
}

try {
  mkdirSync("/output", { recursive: true });
} catch {
  // /output is mounted by the grader; if it already exists there is nothing to do.
}

try {
  writeFileSync("/output/entry.txt", LINE, "utf8");
} catch (err) {
  console.error(err);
  process.exit(1);
}
