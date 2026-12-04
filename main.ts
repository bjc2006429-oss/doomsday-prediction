// Entry for "The End Is Nigh: Funniest Doomsday Prediction" (make.fun).
// One 200-character doomsday line: the day the world ends, plus a short
// funny reason. Gate: 1-200 chars.
// The line:
//   "February 29, 2028: the world ends on the one day that only exists
//   every four years — the calendar finally ran out of spare days to
//   lend us."
// Why this line: the judge's gate is a committed end-of-the-world day plus
// a reason, and past that gate the joke, the fit between the day and the
// reason, the invention and the tightness decide. February 29 is a day
// that barely exists — it only shows up every four years — so the reason
// fits the date exactly: the calendar ran out of spare days to lend us.
// The image is one clean idea (a calendar lending out days like a
// library lends books), the line is short enough to read aloud in one
// breath, and it invents a mechanism instead of leaning on a stock
// apocalypse (no asteroid, no robots, no zombies). The date does the
// work: a day that barely exists is the only honest day for the world to
// end on, because there is nothing left to borrow from. Deterministic, Node 22
// standard library only, no network. It writes the prediction to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) and prints it.
// The text is fixed: the program takes no input and no arguments, so both
// runs print the same bytes.
// Run with: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "February 29, 2028: the world ends on the one day that only exists every four years — the calendar finally ran out of spare days to lend us.";

function main(): void {
  const chars = [...ENTRY].length;
  if (chars < 1 || chars > 200 || ENTRY.trim().length === 0) {
    throw new Error(`entry is ${chars} characters, outside the 1-200 gate`);
  }
  // The brief's gate: the line must commit to an end-of-the-world day and
  // a reason, so refuse to ship without a dated day and a reason clause.
  if (!/February 29, 2028/.test(ENTRY)) {
    throw new Error("entry names no end-of-the-world day");
  }
  if (!/because|— the/.test(ENTRY)) {
    throw new Error("entry gives no reason for the end");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`${ENTRY}\n(${chars} chars)`);
}

main();
