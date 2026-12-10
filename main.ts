// One Line for 2027: Bitcoin and AI
// Writes a single honest, checkable prediction about Bitcoin and AI
// agents in 2027 to /output/entry.txt — nothing else.
//
// Run: node main.ts   (Node 22.18+ runs this TypeScript directly)
// No dependencies; standard library only.

const LINE: string =
  "By the end of 2027, AI agents will settle at least $1 billion of real payments in Bitcoin \u2014 quietly, in the background, while most users never notice.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only whitespace. Fail loudly here instead of
// silently producing an entry the gate would refuse.
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(
      `entry line is ${line.length} characters; the gate allows 1 to 200`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
}

// Write the line exactly as-is: no trailing newline, so the file's
// bytes are the line and nothing else. Deterministic by construction.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

validate(LINE);
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, LINE, "utf8");
