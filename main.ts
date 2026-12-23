// one-egg-breakfast: one egg, one smart trick, instant craving.
import { mkdirSync, writeFileSync } from 'node:fs';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const line =
  'Spoon chili crisp into a hot pan, fry one egg in it until the edges lace and crackle, then slide it over rice — crunchy, fiery, yolk as sauce.';

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${line}\n`, 'utf8');
console.log(`one-egg-breakfast: entry.txt written (${line.length}/180 characters)`);
