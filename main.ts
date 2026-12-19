import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(import.meta.dirname, 'entry.png');
const target = join(outDir, 'entry.png');

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const written = readFileSync(target);
if (!written.equals(readFileSync(source))) {
  throw new Error(`copy mismatch at ${target}`);
}

console.log(`wrote ${target} (${written.length} bytes)`);
