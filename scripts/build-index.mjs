/**
 * build-index.mjs
 * Scans all manifest.json files in resources/ and emits catalog-index.json at repo root.
 * Run: node scripts/build-index.mjs
 */
import { readFile, writeFile, readdir, stat } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const CATALOGUE_DIR = path.join(REPO_ROOT, 'resources');

const ENTRY_FILES = {
  skill: 'SKILL.md',
  agent: 'AGENT.md',
  instruction: 'INSTRUCTIONS.md',
  prompt: 'PROMPT.md',
  tool: 'TOOL.md',
};

async function findManifests(dir) {
  const results = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...await findManifests(full));
    } else if (entry.name === 'manifest.json') {
      results.push(full);
    }
  }
  return results;
}

async function buildIndex() {
  const manifestPaths = (await findManifests(CATALOGUE_DIR)).sort();

  if (manifestPaths.length === 0) {
    console.error('⚠ No manifests found in resources/');
    process.exit(1);
  }

  const entries = [];

  for (const manifestPath of manifestPaths) {
    const manifest = JSON.parse(await readFile(manifestPath, 'utf-8'));
    const entryFile = ENTRY_FILES[manifest.type];
    if (!entryFile) {
      console.warn(`⚠ Unknown type "${manifest.type}" in ${manifestPath}`);
      continue;
    }
    const entryPath = path.join(path.dirname(manifestPath), entryFile);
    const relPath = path.relative(REPO_ROOT, entryPath).replace(/\\/g, '/');

    entries.push({
      name: manifest.name,
      type: manifest.type,
      version: manifest.version,
      description: manifest.description,
      tags: manifest.tags ?? [],
      targets: manifest.targets,
      license: manifest.license,
      path: relPath,
    });

    console.log(`  + ${manifest.type}/${manifest.name} v${manifest.version}`);
  }

  const outputPath = path.join(REPO_ROOT, 'catalog-index.json');
  await writeFile(outputPath, JSON.stringify(entries, null, 2) + '\n', 'utf-8');
  console.log(`\n✅ catalog-index.json written with ${entries.length} entries.\n`);
}

buildIndex().catch(err => {
  console.error('✖ build-index failed:', err.message);
  process.exit(1);
});
