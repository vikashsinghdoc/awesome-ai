# Jira Skill

## Overview
This skill provides guidance for interacting with Jira: creating issues, writing descriptions, managing sprints, and querying with JQL.

---

## Issue Types

| Type        | When to use                                           |
|-------------|-------------------------------------------------------|
| **Epic**    | Large feature or initiative spanning multiple sprints |
| **Story**   | User-facing feature or behaviour change               |
| **Task**    | Internal work without direct user impact              |
| **Bug**     | Defect in existing behaviour                          |
| **Sub-task**| Breakdown of a story or task for one assignee         |

---

## Writing Good Issue Titles

- Be specific and action-oriented.
- For bugs: `<Component>: <symptom> when <trigger>`.
- Avoid vague titles like "Fix issue" or "Update page".

```
Good: "Auth: session token not refreshed after password change"
Bad:  "Fix login bug"
```

---

## Description Template

```
## Context
Why is this needed?

## Acceptance Criteria
- [ ] Criterion 1
- [ ] Criterion 2

## Technical Notes
Any implementation hints or constraints.

## Out of Scope
What this issue explicitly does NOT cover.
```

---

## JQL Cheat Sheet

```jql
# Open issues in current sprint assigned to me
project = MYPROJ AND sprint in openSprints() AND assignee = currentUser() AND status != Done

# All bugs created this week
project = MYPROJ AND issuetype = Bug AND created >= startOfWeek()

# Blocked issues
project = MYPROJ AND status = "Blocked" ORDER BY priority DESC
```

---

## Linking Issues

- Use `blocks` / `is blocked by` for dependency relationships.
- Use `relates to` for informational links.
- Use `duplicates` / `is duplicated by` for duplicate tracking.

---

## Sprint Conventions

- Sprint names: `<Team> Sprint <N> – <YYYY-MM-DD>` (start date).
- Move unfinished work explicitly — don't leave it in the closed sprint.
- Keep sprint goal in the sprint description field.
