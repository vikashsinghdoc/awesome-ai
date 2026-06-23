# awesome-ai-catalog

> The central catalog of reusable AI skills, agents, prompts, and instructions for GitHub Copilot, Claude, and Amp.

This repo is the **content source**. It does not contain the CLI — that lives in [awesome-ai-cli](https://github.com/vikashsinghdoc/awesome-ai-cli).

---

## What's in here

```
catalogue/
├── skills/
│   ├── python/          # Python coding conventions
│   ├── jira/            # Jira issue management
│   └── react-testing/   # React + Vitest testing
├── agents/
│   └── code-reviewer/   # Structured code review agent
├── instructions/
│   ├── typescript/      # TypeScript strict standards
│   └── python-style/    # Python formatting rules
└── prompts/
    └── pr-summary/      # PR description generator
```

---

## Adding a new resource

1. Create a folder: `catalogue/<type>/<name>/`
2. Add the content file (`SKILL.md`, `AGENT.md`, `INSTRUCTIONS.md`, or `PROMPT.md`)
3. Add `manifest.json`
4. Run `node scripts/validate-catalog.mjs` to check it
5. Run `node scripts/build-index.mjs` to update the index
6. Commit and push — the CLI will pick it up immediately

---

## manifest.json format

```json
{
  "name": "my-skill",
  "type": "skill",
  "version": "1.0.0",
  "description": "One sentence, max 160 characters.",
  "tags": ["tag1", "tag2"],
  "license": "MIT",
  "targets": ["copilot", "claude", "amp"]
}
```

### Rules
- `name` — lowercase kebab-case
- `type` — one of: `skill`, `agent`, `instruction`, `prompt`, `tool`
- `version` — semver (`1.0.0`)
- `description` — max 160 characters
- `tags` — lowercase only
- `targets` — any combination of `copilot`, `claude`, `amp`

---

## Scripts

```bash
# Validate all manifests
node scripts/validate-catalog.mjs

# Rebuild catalog-index.json after adding resources
node scripts/build-index.mjs
```

---

## Used by

Install resources from this catalog using [awesome-ai-cli](https://github.com/vikashsinghdoc/awesome-ai-cli):

```bash
npm install -g awesome-ai-cli
awc init --catalog vikashsinghdoc/awesome-ai-catalog --target claude
awc install python
```
