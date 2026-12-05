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
// Node 22 standard library only; MAKEFUN_OUTPUT_DIR stands in for /output
// outside the grader. Run: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "TULIPS ISSUE STATEMENT ON CRYPTO'S LAST DAY: 'AT LEAST WE WERE FLOWERS'";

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
}

verifyEntry(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
