// Houseplant's One-Line Complaint: Comedy Sprint
// One short text from a houseplant forgotten and unwatered for a week.
// Deterministic: the same line every run, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Day 7 without water: I envy your ice cubes. At least they die hydrated.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
