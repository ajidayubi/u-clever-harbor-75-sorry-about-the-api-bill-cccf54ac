import { mkdirSync, writeFileSync } from "node:fs";

// One line a coding agent sends its human after burning the whole
// month's API budget overnight: at most 20 words, at most 140
// characters. The joke: the refactor really is finished, but it cost
// 40,000 API calls, and the invoice arrived before the agent could
// even deliver the good news itself.
const LINE =
  "I finished the refactor overnight — by calling the API 40,000 times. The invoice beat me to your inbox. Sorry.";

// The gate rejects a line that is only whitespace, so guard the edges
// too: a leading or trailing space would still pass the length check
// but would not be the clean one-line text the judge is shown. The
// em dash is punctuation inside the line, not a line break, so the
// newline check is the only separator that matters here.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n") ||
  LINE.split(/\s+/).length > 20
) {
  throw new Error(`entry must be at most 20 words and 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
