// Job in 2027 — the hand-in program for the make.fun
// "Your Job in 2027: The Sharpest Line" bounty.
// https://make.fun/bounty/u-quick-wren-74-4139-your-job-in-2027-the-sharpest-8a3be287
//
// The bounty asks for one line, 1 to 140 characters: a prediction or a
// roast about what AI will do to the kind of work the entrant does,
// landing the point by 2027. This program writes exactly that one line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when run locally).
//
// The line itself: by 2027 the AI writes all of the entrant's code, and
// the entrant's remaining job is writing the apologies for what the AI
// shipped to production on a Friday. It is specific (code, production,
// Friday deploys), plausible (agents already write most new code), and
// funny rather than generic doom talk: the human is not replaced, he is
// demoted to the apology department. One sentence, one turn.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one line, 1-140 characters.
const LINE =
  "By 2027, AI will write all my code and I will write all the apologies for what the AI shipped to production on a Friday.";

// The gate the house scorer enforces: UTF-8 text of 1 to 140 characters,
// not only white space, a single line.
function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(
      `entry must be 1-140 characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // One sentence: ends with a full stop, and no sentence boundary
  // (a full stop followed by a space) anywhere before the end.
  if (!text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence");
  }
  if (text.slice(0, -1).includes(". ")) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  const text = LINE;
  validate(text);

  // The grader hands us /output; outside the grader, MAKEFUN_OUTPUT_DIR
  // lets us point the same program at a scratch folder instead.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  // No trailing newline: the gate counts every character.
  writeFileSync(target, text, "utf8");
  console.log(`wrote ${text.length} characters to ${target}`);
}

main();
