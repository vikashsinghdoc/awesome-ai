# PR Summary Prompt

Use this prompt to generate a pull request description from a diff or file list.

---

## Prompt

```
Given the following git diff, generate a pull request summary:

## [PR Title]
Short imperative sentence (50 chars max).

## What
What changed, in plain terms.

## Why
Why this change was made.

## How
Brief summary of the approach (only if non-obvious).

## Testing
How was this tested?

## Breaking Changes
List breaking changes or write "None".

---
Git diff:
[PASTE DIFF HERE]
```

---

## Tips

- Paste `git diff HEAD~1` output after the prompt.
- Review the Breaking Changes section manually — the model may miss implicit ones.
