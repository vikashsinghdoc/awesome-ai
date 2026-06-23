# Python Style Instructions

Apply these rules to every Python file you create or modify in this repository.

---

## Formatting
- Line length: 88 characters maximum.
- Formatter: ruff format (Black-compatible).
- Quotes: double quotes for strings.
- Imports: sorted with `ruff --select I`, stdlib → third-party → local.

## Type Hints
- Required on all public functions and methods.
- Use `X | None` not `Optional[X]`.
- Use `list[str]` not `List[str]` (Python 3.9+ generics).

## Naming
- `snake_case` for variables, functions, modules.
- `PascalCase` for classes.
- `SCREAMING_SNAKE_CASE` for module-level constants.
- Prefix internal helpers with `_`.

## Error Handling
- Raise specific exception subclasses, never bare `Exception`.
- Always include a descriptive message in raised exceptions.
- Never use bare `except:`.

## Docstrings
- Use Google-style docstrings on all public functions.
- One-liners acceptable for functions under 5 lines with obvious behaviour.
