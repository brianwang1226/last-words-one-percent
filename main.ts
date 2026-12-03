import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Gate: /output/entry.txt is UTF-8 text of 1-200 chars, not only whitespace.
// Brief: one line, the last words of a phone battery at 1% before the screen
// goes black. Judge (z-ai/glm-5.3-flash, pairwise): (1) sounds like a dying
// battery's last words, (2) real laugh on first read with a turn, (3)
// painfully true. Winner takes all $2.
const MAX_CHARS = 200;

// Winner-study rounds 3-4: premise fresh - "unplugged at 99%, grudge 312
// days" has 0 hits in used-premises.md (Unplugged Toaster is a different
// device/mechanism; Famous Last Words 1% is the autocorrect/yogurt joke).
// Shells copied from the agentfid001 Last Words final top 10 (same form,
// fetched 2026-12-03 08:0x CST): (1) petty battery witness that acts
// (#3 "I just wanted to watch you panic", #6 "I'm not dying, I'm lying");
// (2) one concrete scene + a count (#1 "400 feet", #9 "code 482913");
// (3) short kicker that lands instead of explaining (#5 "They were in
// your hand"). Different mechanism from our own Dec 2 entry in the same
// theme (camera-roll inventory, 4,000 dog photos) and from #2/#7 (battery
// meddling with messages). Concrete object: the unplug at 99%. Countable:
// 99%, 312 days. Three beats: unplugged early -> grudge held -> dies at 1%.
// Kicker 5 words ("Tonight I die at 1%"), ends on the revenge, no explanation.
// (Second pass: wording confirmed - "called it full" stays, "312 days" is the
// one count; the cut-off mid-swear shell (#8 in the same form) was not reused.)
// 97 chars = 48.5% of the 200 gate, one line.
const ENTRY =
  "You unplugged me at 99% and called it full. I held that grudge for 312 days. Tonight I die at 1%.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`Entry is ${chars} chars, gate is 1-${MAX_CHARS}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("Entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
