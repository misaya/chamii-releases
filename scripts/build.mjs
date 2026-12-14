import { execFileSync } from 'node:child_process';
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { normalizeReleases } from '../src/site/releases.mjs';
import { validateUserNotes } from '../src/site/notes.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const pages = JSON.parse(execFileSync('gh', [
  'api', 'repos/misaya/chamii-releases/releases?per_page=100', '--paginate', '--slurp',
], { encoding: 'utf8', maxBuffer: 20 * 1024 * 1024 }));
const releases = normalizeReleases(pages.flat());
for (const release of releases) {
  try {
    release.userNotes = validateUserNotes(JSON.parse(await readFile(
      path.join(root, 'docs/releases', `${release.tag}.json`), 'utf8',
    )));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    console.warn(`No reader-friendly notes for ${release.tag}; the page will display an explicit notice.`);
  }
}
await mkdir(path.join(root, 'dist'), { recursive: true });
await cp(path.join(root, 'src/site'), path.join(root, 'dist'), { recursive: true });
await mkdir(path.join(root, 'dist/assets'), { recursive: true });
for (const source of [
  'docs/design/branding/chamii-app-icon.png',
  'docs/hardware/final-product-view.png',
]) {
  await cp(path.join(root, source), path.join(root, 'dist/assets', path.basename(source)));
}
await writeFile(path.join(root, 'dist/releases.json'), `${JSON.stringify({
  generatedAt: new Date().toISOString(),
  releases,
}, null, 2)}\n`);
await writeFile(path.join(root, 'dist/.nojekyll'), '');
console.log(`Built download page with ${releases.length} published releases.`);
