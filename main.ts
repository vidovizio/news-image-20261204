import { copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const src = join(import.meta.dirname, 'entry.png');
if (!existsSync(src)) {
  console.error('Source entry.png not found');
  process.exit(1);
}
const destDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(destDir, 'entry.png');

copyFileSync(src, dest);
console.log(`Copied entry.png to ${dest}`);