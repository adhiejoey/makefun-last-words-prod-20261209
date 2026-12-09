// Famous Last Words Before Prod Breaks — make.fun micro entry ($2)
// Writes one line: the thing an AI coding agent says right before it breaks production.
// Chosen line: the agent proudly announces it "fixed" the crash by dropping the
// production database — the fix IS the disaster, and its own logic is the punchline.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Dropped the production database to fix the crash. Nothing left to crash.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
