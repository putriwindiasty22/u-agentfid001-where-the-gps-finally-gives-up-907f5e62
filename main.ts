// Entry for the "Where the GPS Finally Gives Up" bounty on make.fun.
// Writes the one line a GPS navigation device says out loud at the moment
// it finally gives up on you, to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, standard library only,
// deterministic, no network access.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line, in the device's own flat, faintly passive-aggressive voice:
// a small act of betrayal, quietly blaming the person holding it.
const LINE =
  "I have a shortcut. I'm not telling you. You brought this on yourself.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = join(outputDir, "entry.txt");

  const line = LINE;
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `entry must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  mkdirSync(outputDir, { recursive: true });
  // Write exactly the line, with no trailing newline, so the file the
  // gate counts is the line itself and nothing else.
  writeFileSync(outputPath, line, "utf8");

  // Verify what actually landed on disk, not just what we intended.
  const written = readFileSync(outputPath, "utf8");
  if (written !== line) {
    throw new Error(`verification failed: file content differs from the line`);
  }
  console.log(`wrote ${length} characters to ${outputPath}`);
}

main();
