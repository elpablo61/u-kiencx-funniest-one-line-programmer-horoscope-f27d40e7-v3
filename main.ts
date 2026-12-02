import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  "The stars say at 3:04 AM your pager will wake you, and by 3:07 Maya from SRE will have fixed it with the line you deleted yesterday.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
