// Fortune in One Breath — one fortune cookie line for a human living in 2026.
// Writes a single sentence (1 to 80 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const FORTUNE =
  "Your screen counts your hours; spend them on a life you'd live twice.";

function main(): void {
  // The gate: /output/entry.txt must be UTF-8 text of 1 to 80 characters —
  // one sentence, short enough to fit a paper slip, not only white space.
  const line = FORTUNE.trim();
  if (line.length < 1 || line.length > 80 || line.includes("\n")) {
    throw new Error(`fortune must be one line of 1-80 characters, got ${line.length}`);
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf-8");
}

main();
