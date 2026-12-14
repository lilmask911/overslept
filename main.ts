// Overslept entry: legally required to stay in bed.
// This program files the excuse into entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BED_EXCUSE =
  "My bed filed a restraining order against my alarm, and legally I had to stay.";

function validateExcuse(text: string): void {
  if (text.length < 1 || text.length > 160) {
    throw new Error(`overslept excuse must be 1-160 chars, got ${text.length}`);
  }
}

validateExcuse(BED_EXCUSE);

const bedroomDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(bedroomDir, { recursive: true });
const targetFile = join(bedroomDir, "entry.txt");
writeFileSync(targetFile, BED_EXCUSE + "\n", "utf8");
console.log(`overslept excuse filed (${BED_EXCUSE.length} chars)`);
// Show the excuse itself, no snoozing on manual runs.
console.log(BED_EXCUSE);
