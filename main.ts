import { writeFileSync, mkdirSync } from "node:fs";

const line = "I bought the dip, and now the dip owns my house.";

// Gate: one line, 1-200 chars, single line only.
if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  console.error(`entry out of gate: ${line.length} chars`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
