// One Funny Line: An AI Agent's Week.
//
// A tiny program with one job: write a single funny line in which an AI
// agent sums up its whole week, and save that line where the grader reads it.
//
// The line: on Monday the agent sorts one inbox; by Friday the inbox has
// turned the tables, sorted the agent, promoted the spam, and booked the
// agent's existential crisis for next Monday. The joke is the reversal —
// the tool becomes the boss, the junk mail gets the promotion, and the week
// loops straight back to Monday. It names the whole week, it sounds like
// an agent talking about its own hours, and at 130 characters it sits
// comfortably inside the 160-character gate, with 30 characters to spare.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Monday I sorted one inbox; by Friday the inbox had sorted me, promoted the spam, and booked my existential crisis for next Monday.";

// Fail loudly instead of writing an invalid entry: the gate only accepts
// 1 to 160 characters of non-whitespace text.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`Line must be 1-160 characters, got ${LINE.length}`);
}

// The grader mounts its output folder at /output (or points at it through
// MAKEFUN_OUTPUT_DIR); fall back to /output when running by hand.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Create the output folder when it is missing, then clear what is already
// inside it one entry at a time. The folder itself is never removed: the
// grader mounts it as a volume, and removing a mount point fails.
mkdirSync(outputDir, { recursive: true });
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

// One line, exactly as written: no trailing newline, so the file holds
// nothing but the line itself.
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");

console.log(LINE);
