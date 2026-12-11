// Your Session Has Expired: The One-Line Version That Hurts entry for
// u-azazex-your-session-has-expired-the-one-line-6bbcc24e.
// The program writes one line as plain text to /output/entry.txt:
// 1-199 characters, not only white space.
import { mkdirSync, writeFileSync } from "node:fs";

// The expired-session notice, rewritten to hurt: the unsaved work is now
// property of the void, and the login screen thanks you for the donation
// — the punchline lands on the last words.
const ENTRY =
  "Your session has expired — your unsaved work now belongs to the void, and the login screen thanks you for your generous donation.";

// Gate self-check (mirrors the sealed scorer): 1-199 chars, not blank.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} chars, must be 1-199`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be only white space");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outDir}/entry.txt`);
