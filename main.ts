// Seven-Day Desk-Break Plan — make.fun entry.
//
// Writes one short seven-day desk-break plan to /output/entry.txt: one
// routine per day of five minutes or less, no equipment, with stretches,
// eye rest, posture work and a breathing reset. Every move is gentle and
// safe for an ordinary office worker. Deterministic: every run writes the
// same plan. Node 22, no dependencies.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 1000;
const ENTRY =
  "SEVEN-DAY DESK-BREAK PLAN — 5 minutes a day, no equipment. Do one routine daily, mid-morning or mid-afternoon, moving gently and stopping if anything hurts. Day 1 — Neck: slow chin tucks x8, ear-to-shoulder hold 15s each side, shoulder rolls x10. Day 2 — Eyes: gaze 6m away 20s, slow blinks x10, gentle eye circles x5 each way. Day 3 — Shoulders: shrug-hold-release x8, arm circles x10 each way, chest opener 20s. Day 4 — Back: seated twist hold 20s each side, chair cat-cow x8, stand and reach tall 20s. Day 5 — Hands: wrist circles x10 each way, finger spreads x10, prayer stretch 15s. Day 6 — Posture: sit tall, chin tuck hold 10s x5, shoulder-blade squeezes x10, stand tall 30s. Day 7 — Breath: breathe in 4s, hold 4s, out 6s x6, then one slow full-body stretch 30s.";

function validate(text: string): void {
  const count = [...text].length;
  if (count < 1 || count > MAX_CHARS) {
    throw new Error(`entry is ${count} chars, gate allows 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  for (const ch of text) {
    if (ch.codePointAt(0)! < 0x20) {
      throw new Error("entry must not contain control characters");
    }
  }
}

validate(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== ENTRY) {
  throw new Error("entry.txt differs from ENTRY after write");
}
console.log(back);
console.log(`entry: ${[...ENTRY].length} of max ${MAX_CHARS} characters, ${Buffer.byteLength(ENTRY)} bytes`);
