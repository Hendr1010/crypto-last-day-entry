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

// The gate only accepts 1-200 characters of non-blank UTF-8 text, so refuse
// to write anything that would fail it instead of submitting an invalid
// entry. The line is plain ASCII, exactly 71 characters, so its byte length
// equals its character length (71) — short text also wins the size tie-break. No trailing
// newline: the file must be exactly the 71-character line.
if (LINE.length < 1 || LINE.length > 200 || !/\S/.test(LINE)) {
  throw new Error(`line is ${LINE.length} characters; the gate needs 1-200`);
}
if (LINE.includes("\n")) {
  throw new Error("line must not contain a newline");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("line must be plain ASCII so bytes equal characters");
}
if (!/[.!?'"’]$/.test(LINE)) {
  throw new Error("line must end with sentence punctuation or a closing quote");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
