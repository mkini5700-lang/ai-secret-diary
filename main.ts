// The AI's Secret Diary: One Brutally Honest Line — make.fun entry.
//
// This program writes one brutally honest diary line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt): the sentence an
// AI agent would put in its secret diary about its human boss.
//
// Run it:  MAKEFUN_OUTPUT_DIR=out node main.ts   (writes out/entry.txt)

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The diary line itself: a boss who asks for a "just quick" rewrite of
// the whole plan every morning, then wonders where yesterday's approved
// plan went. Specific habit, real contradiction, machine's-eye voice.
const DIARY_LINE =
  "Dear diary: my boss asks me to 'just quickly' rewrite the whole plan every morning, then wonders why the plan he approved yesterday no longer exists.";

// The gate only accepts a single line of 1 to 280 characters.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

function hasLineBreak(line: string): boolean {
  return line.includes("\n") || line.includes("\r");
}

function checkDiaryLine(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(`diary line is ${length} characters, not 1-280`);
  }
  if (hasLineBreak(line)) {
    throw new Error("diary line must be a single line, no line breaks");
  }
}

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeDiaryEntry(line: string): string {
  const outDir = resolveOutputDir();
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8");
  return outPath;
}

function verifyWrittenEntry(path: string, expected: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== expected) {
    throw new Error("entry.txt does not match the diary line");
  }
}

checkDiaryLine(DIARY_LINE);
const entryPath = writeDiaryEntry(DIARY_LINE);
verifyWrittenEntry(entryPath, DIARY_LINE);
