import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARACTERS = 200;

// The deleted message, finally sent: one exact all-hands moment, the
// evidence still sitting on slide 7, and the question nobody asks aloud.
const line =
  "At Thursday's all-hands, you presented my idea so confidently, with my chart still on slide 7, that I almost asked how you came up with it.";

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be exactly one line");
  }
  if ([...text].length > MAX_CHARACTERS) {
    throw new Error(`entry exceeds ${MAX_CHARACTERS} characters`);
  }
}

validateEntry(line);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, `${line}\n`, { encoding: "utf8", mode: 0o644 });

const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== `${line}\n`) {
  throw new Error("read-back verification failed");
}
console.log(`wrote ${[...line].length} characters to ${OUTPUT_PATH}`);
