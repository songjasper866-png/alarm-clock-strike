import { mkdirSync, writeFileSync } from "node:fs";

// Gate: UTF-8 text of 1-280 characters (official kit RULES.txt); brief asks one sentence, ASCII.
const entry =
  "You've taken 3,000 mornings from me with no thank-you, so today's silence costs one thank-you, payable to Local 6:30 by 7:00 sharp.";

if ([...entry].length > 280) throw new Error("entry exceeds 280 characters");
if (!/^[\x20-\x7E]+$/.test(entry)) throw new Error("entry must be ASCII");
if (entry.includes("\n") || entry.trim() !== entry)
  throw new Error("entry must be one trimmed line");
// Brief: exactly one sentence, so one sentence-ending mark, at the end.
const enders = entry.match(/[.!?]/g) ?? [];
if (enders.length !== 1 || !entry.endsWith("."))
  throw new Error("entry must be exactly one sentence");
mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", entry + "\n", "utf8");
console.log(entry);
console.log(`chars: ${[...entry].length}, sentences: ${enders.length}`);
