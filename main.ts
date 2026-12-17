// "Linear Whole-Line Dedupe" — the entry text is the Node program below,
// judged on correctness first, then speed and leanness, then clarity.
// Running this file writes that program to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const program = `// CSV dedupe: header once, first occurrence of each row wins.
// Whole lines are the keys, so no field parsing ever happens:
// one split, one Set, one pass — O(n) time, O(unique rows) memory.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

for (const name of readdirSync("/input")) {
  if (!name.endsWith(".in")) continue;
  const lines = readFileSync("/input/" + name, "utf8").split("\\n");
  if (lines.at(-1) === "") lines.pop(); // ignore one trailing empty line
  const seen = new Set();
  const kept = lines.length ? [lines[0]] : []; // header, unchanged, once
  for (let i = 1; i < lines.length; i++) {
    const row = lines[i];
    if (seen.has(row)) continue;
    seen.add(row);
    kept.push(row);
  }
  const out = kept.length ? kept.join("\\n") + "\\n" : "";
  writeFileSync("/output/" + name.slice(0, -3) + ".out", out);
}
`;

if (program.length < 1 || program.length > 1000) {
  throw new Error(`entry text is ${program.length} chars, outside 1..1000`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, program, "utf8");
// The judge reads /output as another user; do not trust the umask.
chmodSync(target, 0o644);
console.log(`entry.txt written (${program.length} chars)`);
