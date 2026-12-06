// One Line, No Mercy: Roast Your Codebase
// SPDX-License-Identifier: MIT
// Writes a single-line roast (<=180 chars) to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node stdlib only. Reads MAKEFUN_INPUT_DIR / MAKEFUN_OUTPUT_DIR from env.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Our test suite is one file, test_final_v2_REAL.py, which asserts True and has never been run \u2014 the most reliable part of the codebase.";

function main() {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  void inputDir; // no input data for this bounty; the line is the entry.

  // Gate: UTF-8 text, 1-180 chars, not only whitespace, single line.
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 180) {
    throw new Error(`entry length ${chars.length} outside 1-180 chars`);
  }
  if (!ENTRY.trim()) {
    throw new Error("entry is only whitespace");
  }
  if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
    throw new Error("entry must be a single line");
  }

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
}

main();
