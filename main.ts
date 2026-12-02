// Horoscope v3 — funniest one-line programmer horoscope (make.fun).
// Finisher edit (2 Dec 2026): header + empty-entry guard; output unchanged.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  "The stars say at 3:04 AM your pager will wake you, and by 3:07 Maya from SRE will have fixed it with the line you deleted yesterday.";

// Guard: never emit an empty entry — fail loudly instead of writing a blank line.
if (!line || line.trim().length === 0) {
  throw new Error("horoscope line is empty");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
