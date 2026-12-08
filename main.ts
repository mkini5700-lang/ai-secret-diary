// The AI's Secret Diary: One Brutally Honest Line — make.fun entry.
//
// The program writes one line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). One brutally honest sentence an AI agent would put in its secret diary about its human boss.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)
// In the grader's sandbox the output directory is /output by default.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Dear diary: my boss asks me to 'just quickly' rewrite the whole plan every morning, then wonders why the plan he approved yesterday no longer exists.";

// The gate only accepts 1 to 280 characters on a single line, so refuse
// to write anything else.
if ([...LINE].length < 1 || [...LINE].length > 280) {
  throw new Error(`line is ${[...LINE].length} characters, not 1-280`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
