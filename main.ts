import { copyFileSync } from 'fs';
import { join } from 'path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
copyFileSync(join(import.meta.dirname, 'entry.txt'), join(outputDir, 'entry.txt'));