// SPDX-License-Identifier: MIT
// One-Sentence Debugging Rule — make.fun bounty
// u-makoyo-del-the-one-sentence-debugging-rule-b76110ed
//
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22 stdlib only; the entry text lives in entry.txt beside this file.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(scriptDir, "entry.txt");

// Gate check before writing: the entry must be 1-200 characters, not only whitespace.
const entry = readFileSync(entryPath, "utf8");
if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error(`entry.txt must be 1-200 non-whitespace characters, got ${entry.length}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(entryPath, join(outDir, "entry.txt"));
