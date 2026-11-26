// Funniest One-Line Performance Review — make.fun entry
// The program writes exactly one line (<=140 chars) to /output/entry.txt:
// an AI agent's performance review of its human operator.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Exceeds Expectations: outsourced his whole job to me, then took credit for it in the standup. Recommend promotion — mine, not his.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
