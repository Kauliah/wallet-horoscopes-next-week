// Wallet Horoscopes for Next Week.
//
// A small TypeScript program that writes a one-line horoscope for a crypto
// wallet, covering next week, to /output/entry.txt (UTF-8, 1-140
// characters, at most 20 words) for the make.fun bounty of the same name.
//
// The horoscope: the wallet checks the chart at 3am, finds twelve dollars
// gone, and — with the wounded dignity only a broke wallet knows — bills
// the horoscope itself for a refund. The promise and the portfolio do not
// agree, and the wallet would like its money back from the stars.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Next week your wallet checks the chart at 3am, finds twelve dollars gone, and bills the horoscope for a refund.";

if (HOROSCOPE.length < 1 || HOROSCOPE.length > 140) {
  throw new Error(`Horoscope must be 1-140 characters, got ${HOROSCOPE.length}`);
}

if (HOROSCOPE.trim().length === 0) {
  throw new Error("Horoscope must not be only whitespace");
}

if (HOROSCOPE.includes("\n") || HOROSCOPE.includes("\r")) {
  throw new Error("Horoscope must be a single line");
}

// The gate counts every byte, so a stray leading or trailing space would
// both waste a character and read as sloppy in the entry.
if (HOROSCOPE !== HOROSCOPE.trim()) {
  throw new Error("Horoscope must not have leading or trailing whitespace");
}

const wordCount = HOROSCOPE.trim().split(/\s+/).length;
if (wordCount > 20) {
  throw new Error(`Horoscope must be at most 20 words, got ${wordCount}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outPath = join(outputDir, "entry.txt");
writeFileSync(outPath, HOROSCOPE, "utf8");

// Read the file back and confirm it holds exactly the horoscope: the gate
// counts every byte, so a stray newline or a partial write must fail here,
// not on the server.
const written = readFileSync(outPath, "utf8");
if (written !== HOROSCOPE) {
  throw new Error("entry.txt does not match the horoscope exactly");
}
console.log(`Wrote ${HOROSCOPE.length}-character horoscope (${wordCount} words) to ${outPath}`);
