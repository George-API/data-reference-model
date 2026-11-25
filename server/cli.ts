// Maintenance commands: reset | check | export
import fs from 'node:fs';
import path from 'node:path';
import { openDatabase } from './db.ts';
import { checkIntegrity, exportLibrary, importLibrary } from './library.ts';
import { starterBundle } from './content/index.ts';

const DB_FILE = process.env.DRM_DB ?? path.resolve('data', 'drm.db');
const cmd = process.argv[2];
const db = openDatabase(DB_FILE);

if (cmd === 'reset') {
  const r = importLibrary(db, starterBundle());
  console.log(`Library reset to starter content: ${r.assets} assets, ${r.relations} connections.`);
} else if (cmd === 'check') {
  const r = checkIntegrity(db);
  console.log(JSON.stringify(r, null, 2));
  process.exitCode = r.ok ? 0 : 1;
} else if (cmd === 'export') {
  const out = process.argv[3] ?? `drm-library-${new Date().toISOString().slice(0, 10)}.json`;
  fs.writeFileSync(out, JSON.stringify(exportLibrary(db), null, 2) + '\n');
  console.log(`Exported to ${out}`);
} else {
  console.log('Usage: tsx server/cli.ts <reset|check|export [file]>');
  process.exitCode = 1;
}
db.close();
