# TypeScript Instructions

Apply these standards to all TypeScript code in this repository.

---

## Compiler Settings

Always assume `strict: true`. Never disable strict mode for convenience.

---

## No `any`

- **Never use `any`** in new code. Use `unknown` when the type is genuinely unknown.
- Narrow `unknown` before use with type guards or `instanceof`.

```ts
// Bad
function process(data: any) { ... }

// Good
function process(data: unknown) {
  if (typeof data === 'string') { ... }
}
```

---

## Utility Types

```ts
Partial<T>       // All fields optional
Required<T>      // All fields required
Readonly<T>      // Immutable
Pick<T, K>       // Select fields
Omit<T, K>       // Exclude fields
Record<K, V>     // Key-value map
ReturnType<F>    // Infer function return type
```

---

## Discriminated Unions

```ts
type Result<T> =
  | { status: 'ok'; data: T }
  | { status: 'error'; message: string };
```

---

## Enums vs String Literals

Prefer string literal unions over `enum`:

```ts
type Direction = 'north' | 'south' | 'east' | 'west';
```

---

## Module Conventions

- Use **named exports** — avoid default exports in shared code.
- Use `index.ts` barrel files sparingly.

---

## Assertions

- Avoid non-null assertion `!` except in test code.
- Document every `as` cast with a comment explaining the invariant.
