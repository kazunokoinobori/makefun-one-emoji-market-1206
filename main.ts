// make.fun — "One Emoji for the Market Today"
// (u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7)
//
// The market today, Friday 5 December 2026 — the last session before this
// Sunday's entry: Wall Street bled into the weekend. The Nasdaq fell 2.59%,
// the S&P 500 fell 1.47% and broke back below its 200-day moving average,
// the Dow fell 0.77%, chip stocks dropped about 8% on an OpenAI revenue
// miss and a soft jobs report, Bitcoin slid toward $45,000, and futures
// stayed red after the bell. Breadth was green underneath (278 of the 502
// S&P members rose), so the damage was the giants bleeding. One drop says
// it all.
//
// The brief allows exactly one emoji and no words, so this program writes a
// single blood-drop glyph — and nothing else, not even a trailing newline —
// to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const EMOJI = "\u{1FA78}"; // 🩸 blood drop — Wall Street bled into the weekend

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), EMOJI, "utf8");
