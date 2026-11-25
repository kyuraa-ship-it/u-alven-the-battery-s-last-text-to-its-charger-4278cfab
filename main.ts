import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "You said five more minutes at noon. It's midnight, I'm at 1%, and the flashlight app already said goodbye for me. Don't let the alarm see me like this.";

const len = [...ENTRY].length;
if (len < 1 || len > 200) throw new Error(`entry length ${len} outside 1-200`);
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY.includes("\n")) throw new Error("entry must be one line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${[...ENTRY].length} chars`);
