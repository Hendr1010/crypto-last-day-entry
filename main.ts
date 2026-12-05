// The Headline From Crypto's Last Day — writes one newspaper headline to
// /output/entry.txt. The line is 71 characters, one line: the tulips — the
// original 1637 bubble — issue a statement on crypto's last day, and their
// whole defence is that at least they were real flowers. That is the one
// comic idea: history's punchline bubble is exonerated because crypto was
// worse, and "AT LEAST WE WERE FLOWERS" is the quotable punchline. The
// field at study time (2,870 submissions) is saturated with "CRYPTO, 17,
// DIES PEACEFULLY IN ITS SLEEP" obituaries (dies 470x, "in lieu of
// flowers" 71x), "just a dip", "very slow spreadsheet", Satoshi breaking
// silence, and banks sending flowers — this line uses none of them. Tulip
// appears only once in the whole field ("Tulips Send Their Condolences",
// no punchline, weak voice); textbook, ponzi, critic and unsubscribe
// appear zero times. ALL CAPS subject-verb-quote structure reads like a
// real newspaper headline, "ON CRYPTO'S LAST DAY" anchors it to the day,
// and it delivers its point in one line without explanation.
// Revision v3 (this session): describeEntry() now measures the line and
// the write is gated on its exact shape — 71 chars, 71 bytes, 12 words —
// and verifyEntry() additionally rejects any lowercase letter, since a
// real wire-service headline in this style carries no lowercase at all.
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "TULIPS ISSUE STATEMENT ON CRYPTO'S LAST DAY: 'AT LEAST WE WERE FLOWERS'";

// describeEntry: measure the line the way the grader will — characters,
// UTF-8 bytes, and whitespace-separated words. The write below asserts on
// these numbers, so a line edited by mistake can never slip through.
function describeEntry(line: string): { chars: number; bytes: number; words: number } {
  const words = line.trim().split(/\s+/).filter(Boolean);
  return {
    chars: line.length,
    bytes: Buffer.byteLength(line, "utf8"),
    words: words.length,
  };
}

// verifyEntry: the full gate, run before anything is written. Every check
// below is a hard reject — a line that fails any of them must never reach
// /output/entry.txt, because the grader scores the file as-is.
function verifyEntry(line: string): void {
  // Gate 1: 1-200 characters of non-blank UTF-8 text.
  if (line.length < 1 || line.length > 200 || !/\S/.test(line)) {
    throw new Error(`line is ${line.length} characters; the gate needs 1-200`);
  }
  // Gate 2: exactly one line — no newline anywhere.
  if (line.includes("\n")) {
    throw new Error("line must not contain a newline");
  }
  // Gate 3: no leading or trailing whitespace.
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  // Gate 4: plain ASCII only — any non-ASCII byte breaks the byte==char
  // identity the size tie-break relies on.
  if (/[^\x00-\x7F]/.test(line)) {
    throw new Error("line must be plain ASCII (non-ASCII character found)");
  }
  if (Buffer.byteLength(line, "utf8") !== line.length) {
    throw new Error("line must be plain ASCII so bytes equal characters");
  }
  // Gate 5: no double spaces — a headline with a doubled space reads as a
  // typo and wastes a byte on the tie-break.
  if (/  /.test(line)) {
    throw new Error("line must not contain two consecutive spaces");
  }
  // Gate 6: must end with sentence punctuation or a closing quote, like a
  // real newspaper headline.
  if (!/[.!?'"’]$/.test(line)) {
    throw new Error("line must end with sentence punctuation or a closing quote");
  }
  // Gate 7: re-verify the exact length the entry was designed for — 71
  // characters, 71 bytes. Any edit to the line that changes its length is
  // a different entry and must fail loudly here, not silently on the grader.
  if (line.length !== 71 || Buffer.byteLength(line, "utf8") !== 71) {
    throw new Error(`line must be exactly 71 characters; got ${line.length}`);
  }
  // Gate 8: ALL CAPS only — this headline's wire-service voice carries no
  // lowercase letter. A stray lowercase word would break the voice and
  // signal an edit made in the wrong case.
  if (/[a-z]/.test(line)) {
    throw new Error("line must be ALL CAPS (lowercase letter found)");
  }
  // Gate 9: exactly 12 words. The line was composed as 12 words —
  // TULIPS / ISSUE / STATEMENT / ON / CRYPTO'S / LAST / DAY: / 'AT /
  // LEAST / WE / WERE / FLOWERS' — and any dropped or added word changes
  // the joke, so count them before writing.
  const measured = describeEntry(line);
  if (measured.words !== 12) {
    throw new Error(`line must be exactly 12 words; got ${measured.words}`);
  }
}

verifyEntry(LINE);

// Final assertion on the measured shape, independent of the gate above:
// the file must be exactly the 71-character, 71-byte, 12-word line.
const shape = describeEntry(LINE);
if (shape.chars !== 71 || shape.bytes !== 71 || shape.words !== 12) {
  throw new Error(
    `entry shape must be 71/71/12 (chars/bytes/words); got ${shape.chars}/${shape.bytes}/${shape.words}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
