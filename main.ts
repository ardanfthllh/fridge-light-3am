// Your Fridge Light Saw Everything at 3 A.M.
// The light is the only witness, so the line is written in its voice:
// it names the stolen leftover, repeats the excuse, predicts who takes
// the blame at breakfast, and ends by promising to stay dark.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "3 a.m., you're fork-deep in Dan's cold lasagna mumbling \"just evening it out\" — at breakfast he'll blame the cat, and I'll keep your secret by staying dark.";

// Kit gate: UTF-8 text, 1–160 characters, not only whitespace, one line.
const MAX_CHARS = 160;

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be empty or only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.includes("\t") || text.includes("  ")) {
    throw new Error("entry must not contain tabs or double spaces");
  }
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters; gate allows 1-${MAX_CHARS}`);
  }
  // Brief checklist, kept honest in code: leftover, excuse, blame, turn.
  for (const needle of ["cold lasagna", "evening it out", "blame the cat", "staying dark"]) {
    if (!text.includes(needle)) {
      throw new Error(`entry is missing required beat: ${needle}`);
    }
  }
}

function outputDir(): string {
  // The harness mounts /output; env vars let local runs redirect safely.
  return process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
}

function main(): void {
  validate(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${[...ENTRY].length} chars) to ${dir}`);
}

main();
