// The Useless Invention Pitch Tank — entry program (Node 22, standard library only).
// Writes one pitch to /output/entry.txt: 187 chars, inside the 1-200 gate.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from "node:fs";
import { join } from "node:path";

const text = "Investors, meet the ChargeSaver: a phone charger that drains your battery 12% faster while plugged in, so you learn to live without your phone. It has fully charged 0 phones since launch.";
if (text.length < 1 || text.length > 200) throw new Error(`pitch ${text.length} chars, outside the 1-200 gate`);
const target = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
writeFileSync(target, text);
