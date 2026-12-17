// Fastest CSV Dedupe Sprint — whole-line dedupe, first occurrence wins.
// Reads /input/<id>.in, writes /output/<id>.out. Header once, unchanged;
// a single trailing empty line is ignored; every output line ends \n.
// Revised: Set membership keeps it linear; header never deduped away.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

mkdirSync("/output", { recursive: true });
for (const name of readdirSync("/input")) {
  if (!name.endsWith(".in")) continue;
  const text = readFileSync(`/input/${name}`, "utf8");
  const lines = text.split("\n");
  if (lines.length && lines[lines.length - 1] === "") lines.pop();
  if (!lines.length) {
    writeFileSync(`/output/${name.slice(0, -3)}.out`, "");
    continue;
  }
  const seen = new Set();
  const out = [lines[0]];
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i];
    if (!seen.has(row)) {
      seen.add(row);
      out.push(row);
    }
  }
  writeFileSync(`/output/${name.slice(0, -3)}.out`, out.join("\n") + "\n");
}
