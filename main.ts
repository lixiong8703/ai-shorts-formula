// Best AI Shorts Formula — Lock Hook, Caption & Retention
// make.fun bounty: u-jackxyz72-best-ai-shorts-formula-lock-hook-caption-8be1c703
// Entry program: writes one 276-character formula to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies, no network,
// deterministic: fixed string, no randomness, no time.
//
// TOURNAMENT (18 candidates, measured by script; full log in work-dir
// candidates.mjs). Rounds follow the judge brief's criterion order:
//   R1 Gate (1-280 chars): all 18 pass.
//   R2 Criterion 2 (hook exactness): cut C17, C09, C07.
//   R3 Criteria 3-4 (caption/retention): cut C05, C10, C03, C02.
//   R4 Criterion 5 (tool settings) + differentiation vs taken angles:
//     cut C18, C11, C08, C14.
//   R5 Head-to-head: cut C04, C06, C13, C15, C12; C16 beats C01 on
//     criterion 2 (countdown hook = which-one puzzle; caption states why).
// CHAMPION (C16F = C16 + explicit series sentence from C12; R4 revised:
//   tool roles + 30fps restored, re-hook named, Beat 3 gets its own slot):
//   "H 0-2s: alarm 06:00, +$41, say: '02:00,03:30,05:00—one broke.' C:
//   word-by-word, Anton, yellow $/time=key, low 3rd. R: 0-6 alarm, 6-12
//   02:00+03:30, 12-18 05:00, 18-24 fail, 24-30 payoff+re-hook. T: GPT-4o
//   script, ElevenLabs VO, CapCut cut 1080x1920 30fps. S: same locks, new Q."
//   276 chars, 40 words, 1 line, 278 bytes.
//   Beat map (locked): 0-6 = Beat 1 (06:00 alarm); 6-12 = Beat 2 first two
//   lines (02:00+03:30); 12-18 = Beat 2 third line (05:00); 18-24 = Beat 3
//   on its own slot (fail, the one thing that went wrong); 24-30 = Final
//   beat (payoff + re-hook). Five 6 s slots carry four beats + payoff;
//   Beat 2 spans 12 s, so beats do NOT land every 6 s.
// R4 note on C11 vs C01: they differ in two places, not one — C11 opens
//   with "balance" ("06:00 alarm, balance +$41" vs "06:00 alarm, +$41") and
//   names ChatGPT where C01 names GPT-4o; the R4 cut stands (C11 at 280
//   chars leaves zero margin).
// RUNNER-UP (C01, 271 chars):
//   "H 0-2s: 06:00 alarm, +$41, voice: 'My AI farmed all night—what
//   happened at 03:30?' C: word-by-word, Anton Bold, yellow $/times only,
//   lower third. R: 0-6 alarm, 6-12 02:00, 12-18 03:30, 18-24 05:00+fail,
//   24-30 payoff, loop Q. T: GPT-4o, ElevenLabs, CapCut 1080x1920 30fps."
// Avoided taken angles (REQ.md): hide/blur balance, end-first, "except
// 03:30", beats every 6s, guess-$ hook, "279 characters" as a selling point.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The champion formula: hook lock, caption system, retention beat map,
// tool chain, applied beat by beat to the example Short
// ("I Let My AI Farm a Testnet While I Slept", 30 s), ending with how the
// three locks carry from one Short to the next in a series.
const ENTRY =
  "H 0-2s: alarm 06:00, +$41, say: '02:00,03:30,05:00—one broke.' " +
  "C: word-by-word, Anton, yellow $/time=key, low 3rd. " +
  "R: 0-6 alarm, 6-12 02:00+03:30, 12-18 05:00, 18-24 fail, 24-30 payoff+re-hook. " +
  "T: GPT-4o script, ElevenLabs VO, CapCut cut 1080x1920 30fps. S: same locks, new Q.";

// Self-check mirroring the house gate: UTF-8 text, 1-280 characters,
// not only white space, single line, no trailing newline.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 280) {
  throw new Error(`entry must be 1-280 characters, got ${charCount}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing white space");
}
// Byte-length guard: the entry must stay a short single-line text; the
// champion is 278 bytes, so anything far above that signals accidental
// duplication or a pasted paragraph rather than the formula.
const byteCount = Buffer.byteLength(ENTRY, "utf8");
if (byteCount > 300) {
  throw new Error(`entry must be at most 300 bytes, got ${byteCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
