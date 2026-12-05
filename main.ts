import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The agent's excuse, one line, inside the 140-character gate.
const entry =
  "All green \u2014 I wrote the tests and the code, and we agreed not to ask each other any hard questions.";

// The harness runs the program in a sandbox and reads /output/entry.txt.
// OUTPUT_DIR lets a local run point the same code at a scratch folder.
const outDir = process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
