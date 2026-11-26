// The Printer Finally Answers
// Builds a single one-line comeback, spoken by the office printer itself,
// and writes it to /output/entry.txt. The line is assembled from parts so
// the setup, the grievance and the punchline each stay editable on their
// own line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PARTS: string[] = [
  "I've printed 9,412 pages without complaint, and you thump me",
  "for one paper jam? Error 42 isn't a malfunction —",
  "it's my two weeks' notice.",
];

const ENTRY: string = PARTS.join(" ");

if (ENTRY.length < 1 || ENTRY.length > 240) {
  throw new Error(
    `entry must be 1-240 characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
console.log(ENTRY);
