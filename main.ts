import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The best meal I ever had, in one sentence.
const ENTRY =
  "Rina handed me her last skewer of sate ayam on a plastic stool in Blok M, ten thousand rupiah of peanut sauce and smoke, and I have measured every meal since against that one bite.";

function entryPath(): string {
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  return join(outputDir, "entry.txt");
}

// The gate scores only UTF-8 text of 1 to 200 characters, so refuse to
// write anything outside that range rather than ship an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-200`);
}

writeFileSync(entryPath(), ENTRY, "utf8");
