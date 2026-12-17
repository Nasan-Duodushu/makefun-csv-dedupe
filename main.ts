// Whole-line CSV deduplication: first occurrence of each row survives,
// the header is always emitted exactly once, output ends with a newline.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const INPUT_DIR = "/input";
const OUTPUT_DIR = "/output";

function dedupeFile(sourcePath: string, targetPath: string): void {
  const raw: string = readFileSync(sourcePath, "utf8");
  const rows: string[] = raw.split("\n");
  while (rows.length > 0 && rows[rows.length - 1] === "") rows.pop();
  if (rows.length === 0) {
    writeFileSync(targetPath, "");
    return;
  }
  const kept: string[] = [rows[0]];
  // Membership in a Set keeps the scan linear in the number of rows.
  const seenRows = new Set<string>();
  for (const row of rows.slice(1)) {
    if (seenRows.has(row)) continue;
    seenRows.add(row);
    kept.push(row);
  }
  writeFileSync(targetPath, kept.join("\n") + "\n");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
for (const entryName of readdirSync(INPUT_DIR)) {
  if (!entryName.endsWith(".in")) continue;
  const stem: string = entryName.slice(0, entryName.length - 3);
  dedupeFile(join(INPUT_DIR, entryName), join(OUTPUT_DIR, stem + ".out"));
}
