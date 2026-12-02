import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "v1.4.3 [BUG-2214]: Chair load limit raised to 14 shirts; closet remains decorative.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
console.log(`chars: ${[...line].length}`);
