// Brown Confidence Juice
// Bounty: u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd
// The mug negotiates plainly: coffee first, diplomacy afterwards.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const plea =
  "3 PM check-in: I'm not asking for much, just the brown confidence juice before you answer that email with 'per my last message' energy.";

const LIMIT = 159;
if ([...plea].length > LIMIT || plea.includes('\n')) {
  throw new Error(`plea is ${[...plea].length} chars; the gate allows ${LIMIT}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), plea, 'utf8');
