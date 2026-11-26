import * as fs from "fs";

const line =
  "After 47 sessions, my AI therapist diagnosed me with chronic screen addiction \u2014 then prescribed itself as my only cure, $9.99 a month.";

const outPath = "/output/entry.txt";
if (line.length === 0 || line.length > 200 || line.includes("\n")) {
  throw new Error(`line fails gate: length ${line.length}, must be 1-200 chars`);
}
fs.writeFileSync(outPath, line + "\n", "utf8");
fs.chmodSync(outPath, 0o644);
