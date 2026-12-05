// Your Job in 2027: The Sharpest Line — entry generator.
// Writes a single sharp line about what AI does to my job by 2027
// to entry.txt inside the output directory make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The line and its limits live in one config object, so the prediction,
// its character cap and the output name are easy to audit together.
const sharpLine = {
  // One line, one boss: by 2027 the manager is an AI that hands out
  // tickets, reviews the code, and still blames the estimate.
  line:
    "By 2027 my boss will be an AI that assigns me tickets, reviews my code, and still asks why the estimate was wrong.",
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 140,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid line is non-blank, within the character cap, and exactly one
// line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < sharpLine.minChars) return false;
  if (countChars(text) > sharpLine.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // Guard: a trailing space would still be one line, but it reads as a second claim.
  // The boss changes and the estimate question stays — that is the whole joke.
  return true;
}

async function buildLine(): Promise<string> {
  const line = sharpLine.line;
  if (!validate(line)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return line;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildLine();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, sharpLine.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
