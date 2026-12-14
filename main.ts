import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
//
// Tournament winner (see TOURNAMENT.md), revised after the round-robin:
// the three competing wake-up "votes" now all read as set times
// (7:00 / 7:05 / 9:00) so the majority punchline lands cleanly at the end,
// and the clock's deadpan reasoning stays in its own voice throughout.
const ENTRY =
  "You set me for 7:00, your phone for 7:05, and your hopes for 9:00, so I went with the majority.";

const MAX_CHARACTERS = 200;

function validate(entry: string): void {
  if (entry.length === 0 || entry.trim() !== entry) {
    throw new Error("entry must be non-empty with no surrounding whitespace");
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("entry must be exactly one line");
  }
  if (entry.length > MAX_CHARACTERS) {
    throw new Error(
      `entry is ${entry.length} characters, over the ${MAX_CHARACTERS}-character limit`,
    );
  }
  if (/https?:\/\/|www\./i.test(entry)) {
    throw new Error("entry must not contain a link");
  }
  if (/^\s*(?:[-*•]|\d+[.)])\s/.test(entry)) {
    throw new Error("entry must not be a list item");
  }
  if (!/[.!?]$/.test(entry)) {
    throw new Error("entry must end with terminal punctuation");
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${ENTRY}\n`, "utf8");
console.log(`entry.txt written: ${ENTRY.length}/${MAX_CHARACTERS} characters`);
