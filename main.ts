import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const entry = "It's fine, take your time — I've already turned my last green leaf to the window; the loved plants get rotated back.";

if (entry.length === 0) {
  throw new Error("Entry must not be empty.");
}
if (/[\r\n\u0085\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must not contain line breaks.");
}
if ([...entry].length > 200) {
  throw new Error("Entry must not exceed 200 characters.");
}

// The single trailing newline is part of the required output.
const output = `${entry}\n`;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), output, "utf8");
