// Sofa Fluff Denial: Pairwise Image Judge.
//
// The judged artifact is the bundled 1024x1024 entry.png: a golden
// retriever sitting very properly beside a burst sofa cushion, a tuft of
// fluff perched on its head like a wig, pointedly looking away with an
// exaggerated innocent expression. This entry point stages that image
// into the output directory the harness reads from.

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const sourceDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const sourceImage = join(sourceDir, 'entry.png');

if (!existsSync(sourceImage)) {
  throw new Error(`entry image missing: ${sourceImage}`);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(sourceImage, join(outputDir, 'entry.png'));
