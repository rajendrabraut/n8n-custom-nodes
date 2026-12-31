// Copies node icons (svg/png) next to the compiled node files, where n8n looks for them.
import { cpSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(svg|png)$/.test(name)) cpSync(path, join('dist', path));
  }
}
for (const root of ['nodes', 'credentials']) walk(root);
