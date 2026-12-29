import { mkdirSync, writeFileSync } from "node:fs";

// The clock kept a ledger of unthanked mornings and now presents the bill.
const entry =
  "You've taken 3,000 mornings from me with no thank-you, so today's silence costs one thank-you, payable to Local 6:30 by 7:00 sharp.";

const charCount = [...entry].length;
const isPrintableAscii = /^[\x20-\x7E]+$/.test(entry);
const enders = entry.match(/[.!?]/g) ?? [];
const problems: string[] = [];
if (charCount < 1 || charCount > 280) problems.push("length outside 1-280");
if (!isPrintableAscii) problems.push("non-ASCII character present");
if (entry.includes("\n") || entry.trim() !== entry) problems.push("not one trimmed line");
if (enders.length !== 1 || !entry.endsWith(".")) problems.push("not exactly one sentence");
if (problems.length > 0) throw new Error(`entry rejected: ${problems.join("; ")}`);

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`ledger settled on paper: ${charCount} chars, ${enders.length} sentence`);
