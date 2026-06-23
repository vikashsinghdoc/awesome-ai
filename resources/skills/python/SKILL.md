# Python Skill

## Overview
This skill provides Python coding conventions, tooling defaults, and workflow guidance for AI assistants working in Python codebases.

---

## Style & Formatting

- Follow **PEP 8** for all code unless the project has an explicit override.
- Use **ruff** for linting and formatting (preferred over flake8 + black separately).
- Max line length: **88 characters** (ruff/black default).
- Use **double quotes** for strings unless the file's existing style uses single quotes consistently.
- Use **trailing commas** in multi-line collections.

```python
# Good
items = [
    "alpha",
    "beta",
    "gamma",
]
```

---

## Type Hints

- **Always** add type hints to public function signatures.
- Use `from __future__ import annotations` for forward references in Python < 3.11.
- Prefer `X | None` over `Optional[X]` in Python 3.10+.

```python
def process(items: list[str], limit: int | None = None) -> list[str]:
    ...
```

---

## Project Structure

```
project/
├── src/
│   └── mypackage/
│       ├── __init__.py
│       └── module.py
├── tests/
│   ├── conftest.py
│   └── test_module.py
├── pyproject.toml
└── README.md
```

- Use `src/` layout for installable packages.
- Use `pyproject.toml` — avoid `setup.py` in new projects.

---

## Testing

- Use **pytest** as the test runner.
- Name test files `test_<module>.py` and test functions `test_<behavior>`.
- Use **fixtures** over `setUp`/`tearDown`.
- Use `pytest-cov` for coverage; aim for ≥ 80% on core logic.

```python
import pytest
from mypackage.module import divide

def test_divide_by_zero_raises():
    with pytest.raises(ZeroDivisionError):
        divide(10, 0)
```

---

## Package Management

- Use **uv** for fast dependency resolution (preferred in new projects).
- Always pin transitive dependencies in a lock file (`uv.lock` or `pip-compile` output).

---

## Conventions

- Prefer **dataclasses** or **Pydantic models** over plain dicts for structured data.
- Use **pathlib.Path** instead of `os.path`.
- Use **logging** instead of `print` for anything that isn't user-facing output.
- Raise specific exception types, never bare `raise Exception(...)`.
- Avoid mutable default arguments: use `None` and assign inside the function body.

---

## Error Handling

- Always catch specific exceptions, never bare `except:`.
- Log errors with context before re-raising.
- Use custom exception classes for domain errors.

```python
class UserNotFoundError(ValueError):
    pass

def get_user(user_id: int) -> User:
    user = db.find(user_id)
    if not user:
        raise UserNotFoundError(f"No user with id {user_id}")
    return user
```

---

## Security

- Never hardcode secrets — use environment variables or a secrets manager.
- Sanitise all user input before using in SQL, shell commands, or file paths.
- Use `secrets` module for cryptographic randomness, not `random`.
