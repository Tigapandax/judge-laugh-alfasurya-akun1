// Make the AI Judge Laugh — u-alfasurya91-make-the-ai-judge-laugh-6ed40225
// One office-life joke, written to /output/entry.txt (gate: 1-200 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke is assembled from a setup and its turn: the observation earns
// the reader's nod first, and only then does the punchline reframe it.
const SETUP = "The printer has never once jammed on a document nobody needed,";
const TURN = "which is how I know it reads the subject line first.";

const LINE = `${SETUP} ${TURN}`;

function main(): void {
  // Guard the gate before writing: one line, 1-200 chars, no links.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`line is ${LINE.length} chars, gate is 1-200`);
  }
  if (/\n/.test(LINE) || /https?:\/\//.test(LINE)) {
    throw new Error("line must be a single line with no links");
  }
  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
  console.log(LINE);
}

main();
