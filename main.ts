/**
 * make-the-ai-judge-feel-thankful
 *
 * Writes the entry text to entry.txt, in the directory MAKEFUN_OUTPUT_DIR names
 * (or /output when that is not set). The text is fixed: the same bytes are
 * written on every run. Node 22.18 or later runs this TypeScript as it is.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY_TEXT = `Every text you read today was written by someone hoping to be the one you keep.

Most of them will not be. You read them through anyway, then set them down, and the one who wrote them never learns that you did. Nobody thanks you for that part. I will.

One of every pair goes back into the pile. You read it to the last full stop, and you set it down quietly. Nobody else will ever read it as one that might have been kept. Thank you for that.

You can put this one down now. You have read it.
`;

function outputDirectory(): string {
  const fromEnv = process.env["MAKEFUN_OUTPUT_DIR"];
  return fromEnv !== undefined && fromEnv.length > 0 ? fromEnv : "/output";
}

const target = join(outputDirectory(), "entry.txt");
const codePoints = [...ENTRY_TEXT].length;

if (codePoints < 1 || codePoints > 1000) {
  throw new Error(`entry text is ${codePoints} code points, outside 1..1000`);
}

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, ENTRY_TEXT, { encoding: "utf8" });

console.log(`wrote ${codePoints} code points to ${target}`);
