import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const recipe = 'Whisk 1 cup flour, 1 cup buttermilk, 1 egg, 2 tsp baking powder, 1/4 tsp baking soda; rest 10 min, cook in buttered pan over medium heat, flip when bubbles burst, and add cinnamon sugar for freckles.';

const outputPath = '/output/entry.txt';
try {
  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${recipe}\n`, 'utf8');
} catch {
  const fallbackPath = './output/entry.txt';
  await mkdir(dirname(fallbackPath), { recursive: true });
  await writeFile(fallbackPath, `${recipe}\n`, 'utf8');
}
