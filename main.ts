// One Line, One Excuse — make.fun entry for u-gendhis-one-line-one-excuse-cf344000.
//
// The program writes exactly one funny sentence to /output/entry.txt: a
// studio's excuse for delaying its biggest game yet again. The line is a
// fixed string baked into this file — no input, no network, no randomness —
// so every run produces the same single-sentence output the gate expects
// (UTF-8 text, 1–200 characters, nothing else).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, as a studio would quietly admit it in a blog post just
// before everything goes wrong: the hero is in therapy now, and the
// therapist has taken the final boss's side.
const EXCUSE =
  "We are delaying the game because the hero has started seeing a therapist, " +
  "and the therapist agrees with the final boss.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "entry.txt";

function writeEntry(): void {
  if (EXCUSE.length < 1 || EXCUSE.length > 200) {
    throw new Error(`entry is ${EXCUSE.length} chars, must be 1-200`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, OUTPUT_FILE), EXCUSE + "\n", "utf8");
}

writeEntry();
