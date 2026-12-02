// Writes the public website's API as files into dist/api (server/static.ts), after `vite build --mode static`.
// The catalogue is seeded fresh in memory from the starter bundle, so the site is exactly the checked-in content.
import fs from 'node:fs';
import path from 'node:path';
import { openDatabase } from '../server/db.ts';
import { ensureSeeded } from '../server/library.ts';
import { starterBundle } from '../server/content/index.ts';
import { staticFiles } from '../server/static.ts';

const OUT = path.resolve('dist/api');
if (!fs.existsSync(path.resolve('dist/index.html'))) throw new Error('Run `vite build --mode static` first.');

const db = openDatabase(':memory:');
ensureSeeded(db, starterBundle);
fs.rmSync(OUT, { recursive: true, force: true });
let bytes = 0;
const files = staticFiles(db);
for (const [rel, data] of files) {
  // Ids are slugs; refuse anything that could write outside dist/api.
  if (!/^[a-z0-9][a-z0-9/-]*\.json$/.test(rel) || rel.includes('..')) throw new Error(`Unsafe static path: ${rel}`);
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const text = JSON.stringify(data);
  bytes += text.length;
  fs.writeFileSync(file, text);
}
db.close();
console.log(`Static API: ${files.size} files, ${(bytes / 1024).toFixed(0)} KB in dist/api`);
