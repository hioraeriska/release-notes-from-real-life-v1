import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_FILE = "entry.txt";

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(dir: string, text: string): void {
  const target = `${dir}/${ENTRY_FILE}`;
  mkdirSync(dir, { recursive: true });
  writeFileSync(target, text);
}

const releaseNote =
  "v0.0.1 [BUG-014] Gym membership still on version 0.0.1 after 14 months; the only thing getting exercised is the direct debit.";

writeEntry(resolveOutDir(), releaseNote);
