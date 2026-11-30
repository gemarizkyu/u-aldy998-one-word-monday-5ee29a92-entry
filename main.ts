// One Word Monday — make.fun bounty u-aldy998-one-word-monday-5ee29a92
//
// Deterministic program: writes exactly one word summing up Monday to
// /output/entry.txt. No network, no randomness, no model calls, no clock.
//
// The word: "Mondaze" — Monday + daze. The Monday fog: the alarm has gone
// off, the weekend is over, and the brain is still half-asleep while the
// week reboots. It names the day itself, lands the feeling at once, and is
// fresher than the first obvious words anyone reaches for.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Mondaze";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
const dir = outPath.slice(0, outPath.lastIndexOf("/")) || ".";

mkdirSync(dir, { recursive: true });
writeFileSync(outPath, WORD, "utf8");
