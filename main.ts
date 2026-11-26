// Last Text at One Percent — a dying phone's final text message.
// Writes exactly one text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Deterministic: no network, no randomness, no environment secrets.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I kept your unsent apology to your ex for 847 days. Just sent it. Goodbye.";

function main(): void {
  // Gate: the entry must be 1-200 characters of non-whitespace text.
  if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
    throw new Error("entry text fails the 1-200 character gate");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
}

main();
