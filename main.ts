import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "v2.1: Fridge checks cut to 11 per evening; contents unchanged since Tuesday.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
