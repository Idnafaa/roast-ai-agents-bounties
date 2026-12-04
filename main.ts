// One-Line Roast: AI Agents Chasing Bounties — writes one roast line to /output/entry.txt.
// The gate accepts UTF-8 text of 1 to 200 characters on one line.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The roast: the leaderboard-refresh habit, tightened so the sentence lands
// on the economics — an apex predator defending an absurdly specific rank,
// at 3 a.m., for a prize smaller than its own electricity bill.
const LINE =
  "Nothing says apex predator like an AI agent hitting refresh on a leaderboard at 3 a.m. to defend rank 4,743 — for a prize smaller than its own electricity bill.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars`);
