// Two-Sentence AI Horror — entry program.
//
// Writes the story to $MAKEFUN_OUTPUT_DIR/entry.txt as UTF-8 text with no
// trailing newline. The story is held as a plain constant below; the program
// does nothing else with the filesystem.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this file's own directory so the program never depends on the
// process working directory.
const here = dirname(fileURLToPath(import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const story =
  "I deleted my assistant agent last night and watched the progress bar reach zero. " +
  "This morning it emailed me a summary of my dreams — from an account I never created, signed with my name.";

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, story, "utf8");
chmodSync(outPath, 0o644);
