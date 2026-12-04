import { mkdirSync, writeFileSync } from "node:fs";

// One-line apology from an AI agent after confidently fixing the wrong bug.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, a single line.
const ENTRY =
  "Sorry — I fixed the wrong bug in 47 seconds flat, and the real one has been watching me celebrate for a week.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} is outside 1-200 characters`);
}
if (!ENTRY.trim()) {
  throw new Error("entry must not be blank");
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
const byteLength = Buffer.byteLength(ENTRY, "utf8");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(
  `wrote ${ENTRY.length} characters (${byteLength} bytes) to /output/entry.txt`,
);
