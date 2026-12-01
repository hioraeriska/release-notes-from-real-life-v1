import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "v0.0.1 [BUG-014] Gym membership still on version 0.0.1 after 14 months; the only thing getting exercised is the direct debit.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line);
