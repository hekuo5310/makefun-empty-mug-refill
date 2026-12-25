// Brown Confidence Juice — entry for u-luna-dev-empty-mug-3-pm-the-refill-text-08ecb2fd.
// The mug negotiates: coffee now, diplomacy later.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = "3 PM check-in: I'm not asking for much, just the brown confidence juice before you answer that email with 'per my last message' energy.";

const cap = 159;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
