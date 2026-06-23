/**
 * validate-catalog.mjs
 * Validates all manifests and checks entry files exist.
 * Run: node scripts/validate-catalog.mjs
 */
import { readFile, readdir, access } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const CATALOGUE_DIR = path.join(REPO_ROOT, 'catalogue');

const REQUIRED_FIELDS = ['name', 'type', 'version', 'description', 'tags', 'license'];
const VALID_TYPES = ['skill', 'agent', 'instruction', 'prompt', 'tool'];
const VALID_TARGETS = ['copilot', 'claude', 'amp'];
const ENTRY_FILES = {
  skill: 'SKILL.md',
  agent: 'AGENT.md',
  instruction: 'INSTRUCTIONS.md',
  prompt: 'PROMPT.md',
  tool: 'TOOL.md',
};

async function fileExists(p) {
  try { await access(p); return true; } catch { return false; }
}

async function findManifests(dir) {
  const results = [];
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...await findManifests(full));
    else if (entry.name === 'manifest.json') results.push(full);
  }
  return results;
}

async function validate() {
  const manifestPaths = (await findManifests(CATALOGUE_DIR)).sort();
  let errorCount = 0;

  for (const manifestPath of manifestPaths) {
    const rel = path.relative(REPO_ROOT, manifestPath);
    let manifest;

    try {
      manifest = JSON.parse(await readFile(manifestPath, 'utf-8'));
    } catch (e) {
      console.error(`✖ ${rel}: JSON parse error — ${e.message}`);
      errorCount++; continue;
    }

    // Required fields
    for (const field of REQUIRED_FIELDS) {
      if (!manifest[field]) {
        console.error(`✖ ${rel}: missing required field "${field}"`);
        errorCount++;
      }
    }

    // Type
    if (manifest.type && !VALID_TYPES.includes(manifest.type)) {
      console.error(`✖ ${rel}: invalid type "${manifest.type}" (must be one of: ${VALID_TYPES.join(', ')})`);
      errorCount++;
    }

    // Name format
    if (manifest.name && !/^[a-z][a-z0-9-]*$/.test(manifest.name)) {
      console.error(`✖ ${rel}: name "${manifest.name}" must be lowercase kebab-case`);
      errorCount++;
    }

    // Version semver
    if (manifest.version && !/^\d+\.\d+\.\d+$/.test(manifest.version)) {
      console.error(`✖ ${rel}: version "${manifest.version}" must be semver (e.g. 1.0.0)`);
      errorCount++;
    }

    // Description length
    if (manifest.description && manifest.description.length > 160) {
      console.error(`✖ ${rel}: description exceeds 160 characters`);
      errorCount++;
    }

    // Tags lowercase
    if (manifest.tags) {
      for (const tag of manifest.tags) {
        if (!/^[a-z][a-z0-9-]*$/.test(tag)) {
          console.error(`✖ ${rel}: tag "${tag}" must be lowercase kebab-case`);
          errorCount++;
        }
      }
    }

    // Targets valid
    if (manifest.targets) {
      for (const t of manifest.targets) {
        if (!VALID_TARGETS.includes(t)) {
          console.error(`✖ ${rel}: unknown target "${t}" (must be one of: ${VALID_TARGETS.join(', ')})`);
          errorCount++;
        }
      }
    }

    // Entry file exists
    if (manifest.type && ENTRY_FILES[manifest.type]) {
      const entryPath = path.join(path.dirname(manifestPath), ENTRY_FILES[manifest.type]);
      if (!await fileExists(entryPath)) {
        console.error(`✖ ${rel}: entry file "${ENTRY_FILES[manifest.type]}" not found`);
        errorCount++;
        continue;
      }
    }

    if (errorCount === 0) {
      console.log(`✔ ${rel}`);
    }
  }

  if (errorCount > 0) {
    console.error(`\n✖ Validation failed with ${errorCount} error(s).\n`);
    process.exit(1);
  } else {
    console.log(`\n✅ All ${manifestPaths.length} manifests valid.\n`);
  }
}

validate().catch(err => {
  console.error('✖ validate failed:', err.message);
  process.exit(1);
});
