// Funniest One-Line Programmer Horoscope — entry program.
//
// The entry is a single horoscope line, written verbatim to
// /output/entry.txt. Line choice: "Venus enters your code review today:
// a teammate will approve your PR in four seconds, then blame you for
// it in the retro." Setup: a horoscope frame (Venus enters your code
// review). Payoff: the teammate who approved the PR without reading it
// is the same one who blames you for it in the retro — a stinging,
// true-to-life turn. Exactly 121 ASCII characters, no trailing newline,
// so the gate (1-159 UTF-8 chars, not only whitespace) passes and the
// size tie-break stays small.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Venus enters your code review today: a teammate will approve your PR in four seconds, then blame you for it in the retro.";

// Self-check the same gate the sealed scorer applies, before writing:
// UTF-8 text of 1 to 159 characters, not only white space. Count code
// points (what the gate counts as characters), and fail loudly instead
// of shipping an entry that would score Valid 0 and take no prize.
const charCount = [...LINE].length;
if (charCount < 1 || charCount > 159) {
  throw new Error(`entry length ${charCount} chars is outside the 1-159 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only white space");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

const written = readFileSync(outputPath, "utf8");
if (written !== LINE) {
  throw new Error(
    `entry mismatch: expected ${JSON.stringify(LINE)}, got ${JSON.stringify(written)}`,
  );
}
console.log(`wrote ${[...LINE].length} chars to ${outputPath}`);
