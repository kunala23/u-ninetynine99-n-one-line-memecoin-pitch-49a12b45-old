// One-Line Memecoin Pitch — $TUPPERWARE
//
// The entry is a single invented memecoin name plus one deadpan sentence.
// Nothing is bought, sold, or promoted here: the whole program does one
// thing, writing that one line to the harness output file.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch. Kept as one literal so the output is exactly this line:
// an invented coin ($TUPPERWARE — no such memecoin exists) pitched with
// a straight face, where every clause only makes sense for Tupperware:
// the missing lid, the unmatched bottom, the mum-handwritten whitepaper,
// and the price that can only rise because the coin itself is lost.
const PITCH =
  "$TUPPERWARE — the memecoin with no lid, no matching bottom, and a " +
  "whitepaper in your mum's handwriting; it only goes up because nobody " +
  "can find where it went.";

// The sealed gate accepts 1 to 160 characters of UTF-8 text. Refuse to
// emit anything outside that window rather than silently ship a bad line.
if (PITCH.length < 1 || PITCH.length > 160) {
  throw new Error(`pitch is ${PITCH.length} characters, outside the 1-160 gate`);
}
if (/\r|\n/.test(PITCH)) {
  throw new Error("pitch must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR?.trim() ? process.env.MAKEFUN_OUTPUT_DIR : "/output";
mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, PITCH, "utf8");
chmodSync(target, 0o644);

// Read the file back and refuse to finish silently if what landed on
// disk is not exactly the pitch we meant to ship.
if (readFileSync(target, "utf8") !== PITCH) {
  throw new Error("entry.txt on disk does not match the pitch");
}
