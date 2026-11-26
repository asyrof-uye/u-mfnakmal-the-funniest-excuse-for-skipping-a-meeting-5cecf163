import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Funniest Excuse for Skipping a Meeting
// (u-mfnakmal-the-funniest-excuse-for-skipping-a-meeting-5cecf163).
// One funny line, 83 characters: the excuse is not the wifi, the dog or
// traffic — the meeting invite itself is so bad (14 attendees, no agenda,
// 90 minutes) that the laptop overheats just reading it. The machine
// refuses on your behalf; every office worker has stared at exactly
// that invite and felt the same dread.
// v2 revision: dropped the "Sorry —" throat-clearing so the line opens
// straight on the joke, and swapped the colon for an em-dash beat before
// the three damning numbers land.
const EXCUSE =
  "My laptop overheated just reading the invite — 14 attendees, no agenda, 90 minutes.";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Gate self-check (mirrors the house gate): the file must be UTF-8 text of
// 1 to 200 characters, not only white space. Refuse to write anything that
// would fail it, instead of shipping an invalid entry.
const chars = [...EXCUSE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, must be 1-200`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (Buffer.from(EXCUSE, "utf8").toString("utf8") !== EXCUSE) {
  throw new Error("entry is not valid UTF-8");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE, "utf8");

// Read-back verification: what landed on disk must be byte-for-byte the
// excuse above, so a silent write failure can never ship a wrong entry.
const written = readFileSync(outPath, "utf8");
if (written !== EXCUSE) {
  throw new Error(
    `read-back mismatch: wrote ${EXCUSE.length} chars, read ${written.length}`,
  );
}
