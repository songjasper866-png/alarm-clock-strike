import { mkdirSync, writeFileSync } from "node:fs";
const entry = "You hurled me across the room on Tuesday, so today I'm staying exactly where I landed and letting you explain it to the bus.";
if ([...entry].length > 280) throw new Error("too long");
mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", entry + "\n", "utf8");
console.log(entry);
