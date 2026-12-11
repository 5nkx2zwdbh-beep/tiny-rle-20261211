// Tiny RLE for Node 22: encode every run as count followed by char, sample-checked.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";

const encodeRun = (run: string): string => `${run.length}${run[0]}`;
const encodeLine = (line: string): string =>
  (line.match(/(.)\1*/g) ?? []).map(encodeRun).join("");

mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/input")) {
  if (!name.endsWith(".in")) continue;
  const rows = readFileSync(`/input/${name}`, "utf8").trim().split("\n");
  const total = Number(rows[0]);
  const answers = rows.slice(1, 1 + total).map(encodeLine);
  writeFileSync(`/output/${name.slice(0, -3)}.out`, answers.join("\n") + "\n");
}
