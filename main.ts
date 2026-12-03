// main.ts — "Sell Sunscreen to a Vampire" (u-azazex-sell-sunscreen-to-a-vampire-77171bae), round 3.
// Writes one sales line to $OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Gate (kit competition.yaml / RULES.txt): UTF-8 text, 1–199 characters, not only
// whitespace, a single line. Node 22, stdlib only, no network, deterministic.
//
// THREE CANDIDATE LINES (genuinely different angles; none reuses the round-2
// "ageless skin secret" angle, and none uses coffin / mirror / garlic / hunter
// clichés or a generic "don't let the sun burn you" warning). Verified lengths:
// A = 170 chars, B = 154 chars, C = 153 chars — all inside the 1–199 gate.
//
// A — DAYLIGHT AS A DAY OFF (freedom / brunch angle):
//   "SPF 50: the only thing standing between this vampire and brunch — one
//    bottle turns daylight from a death sentence into a day off, so buy it
//    and stop living like a hermit."
//   Strong image, but "daylight freedom" is the most obvious joke the field
//   will reach for, and "stop living like a hermit" lands softer than a
//   concrete payoff.
//
// B — DATING PROFILE (social-life angle) — CHOSEN:
//   "Put 'allergic to sunlight' on your dating profile and nobody swipes
//    right — one bottle of SPF 50 and this vampire finally gets a date in
//    daylight. Buy it."
//   The vampire's problem is reframed as a dating liability, not death: a
//   fresh, surprising twist the rest of the field is unlikely to reach for.
//   The pitch is concrete — the vampire buys the bottle for a date in
//   daylight, a desirable outcome, not abstract survival — so it is funny
//   AND convincing, and every word earns its place. (Tightened on re-read:
//   "gets a date" beats "meets someone" — shorter, punchier, and the payoff
//   is the date itself, which is what the vampire is actually buying.)
//
// C — NIGHT-SHIFT WORKER (day job angle):
//   "After 400 years on the night shift, this vampire's finally taking a day
//    off — SPF 50, one bottle, and the sun's just a lamp. Buy it and clock
//    in at noon."
//   Fresh angle too, but "the sun's just a lamp" is a weaker punchline than
//   B's dating payoff, and "clock in at noon" muddles the sales close.
//
// SELECTION: B wins on the judge's own order — on-theme (sunscreen and
// vampire unmistakable), funniest (the swipe-right image lands instantly),
// most convincing (a concrete reason to buy: a date in daylight), most
// original (sunlight allergy as a dating liability), tightest craft (one
// breath, single sentence of setup + payoff + close).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen line (candidate B). Exactly one line, no trailing newline.
const LINE =
  "Put 'allergic to sunlight' on your dating profile and nobody swipes right \u2014 one bottle of SPF 50 and this vampire finally gets a date in daylight. Buy it.";

// Gate limits from the kit.
const MIN_CHARS = 1;
const MAX_CHARS = 199;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  // Count characters as Unicode code points, the way a reader counts them.
  const length = [...LINE].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    fail(`line is ${length} characters, must be ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (LINE.trim().length === 0) {
    fail("line must not be blank");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    fail("line must be a single line");
  }
  // No control characters: the gate wants clean UTF-8 text.
  if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(LINE)) {
    fail("line must not contain control characters");
  }

  const outputDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  // Deterministic write: same bytes on every run, mode 0644.
  process.umask(0o022);
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, LINE, { encoding: "utf8", mode: 0o644 });
  chmodSync(target, 0o644);

  console.log(`wrote ${target} (${length} chars)`);
}

main();
