import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TITLE = "Hot-Honey Chili-Crisp Butter Toast";
const BREAD =
  "One thick slice of sourdough. Spread 15g salted butter edge to edge, 10g hot honey, 8g chili crisp, 2g flaky salt.";
const STEPS = [
  "1. Toast the sourdough on high for 2 minutes, golden at the edges and crisp in the middle.",
  "2. Butter it hot, straight off the toaster, so the butter melts into every hole.",
  "3. Drizzle the hot honey in slow zigzags, then spoon the chili crisp over the top.",
  "4. Finish with flaky salt. Eat at once, while the butter is still glossy and the chili crackles.",
];

const recipe = [TITLE, BREAD, ...STEPS].join("\n");

const ENTRY_NAME = "entry.txt";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, ENTRY_NAME), recipe, "utf8");
