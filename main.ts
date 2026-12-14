// Joke construction: the alarm clock speaks in first person ("snoozed me")
// and treats the owner's repeated snoozing as a shared life decision. The
// specific "47 times" makes the escalation concrete, and the line ends on
// the twist: unemployment reframed as a "team decision" the alarm merely
// went along with.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You snoozed me 47 times, so I assumed unemployment was a team decision.";

if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`Line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("Line must not have leading or trailing whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${LINE}\n`, "utf8");

console.log(LINE);
console.log(`Characters: ${LINE.length}/200`);
