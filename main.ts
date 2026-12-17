import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "In 2030, every family video call will have a tiny AI whose only job is telling Dad, 'You are muted,' before he acts out the whole story in mime.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry must be 1 to 160 characters, got ${entry.length}`);
}
if (entry.includes("\n") || entry.trim() !== entry) {
  throw new Error("Entry must be one trimmed line");
}
if (entry.includes("\u2014") || /https?:\/\//.test(entry)) {
  throw new Error("Entry must not contain an em dash or a link");
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
