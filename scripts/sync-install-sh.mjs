// Keeps public/install.sh identical to the canonical installer at the repo
// root. The canonical file lives at the root so the release notes' one-liner
// (raw.githubusercontent.com/crossberry-in/mozhi-doc/main/install.sh) always
// works; the copy under public/ makes the static site serve the same script
// at /install.sh.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const canonical = path.join(root, 'install.sh');
const served = path.join(root, 'public', 'install.sh');

assert.ok(fs.existsSync(canonical), 'install.sh must exist at the repository root');
fs.copyFileSync(canonical, served);
fs.chmodSync(served, 0o755);
assert.ok(
  fs.readFileSync(canonical).equals(fs.readFileSync(served)),
  'installer copy drifted',
);
console.log('public/install.sh synced from the canonical root installer');
