// Sell a Comb to a Bald Man in One Line — make.fun entry
// Writes one sales line to /output/entry.txt. Angle: life jackets
// sold to a shark — an unexpected absurd product + person pair, played
// dead straight as a real offer with a price ($12 each, buy two get a
// third free) and the laugh landing in the last few words. The
// price is the number: $12 each, and the buyer who needs it least
// is the shark. NOT the comb and the bald man, NOT the raincoat,
// NOT the candle.
// Node 22 stdlib only. No network, no clock, no randomness:
// two runs produce byte-identical output.
import { chmodSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "Life jackets, $12 each — buy two, get a third free. Your shark has never looked safer, and neither have you.";

mkdirSync(outputDir, { recursive: true });
// Empty the output directory's contents only — never remove the dir itself.
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
chmodSync(join(outputDir, "entry.txt"), 0o644);
console.log(`wrote entry.txt (${line.length} chars)`);
