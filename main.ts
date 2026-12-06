// One Line, No Mercy: Roast Your Wi-Fi — make.fun entry.
// The burn lands on the two lies every bad router tells: the bars say full,
// the internet says nothing, and the only fix is standing in one corner of
// the flat like a human antenna. One line, inside the brief's 180-char gate.
// Writes the entry to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `My Wi-Fi has the range of a rumor and the honesty of a politician: full bars, zero internet, and it only works when I stand in the corner like a human antenna.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one line, UTF-8, inside the competition's 180-char gate.
// Revision: header wording reviewed once more before submission; entry text unchanged.
