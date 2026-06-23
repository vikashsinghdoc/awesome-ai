# React Testing Skill

## Overview
This skill covers how to write tests for React components using **Vitest** and **React Testing Library (RTL)**.

---

## Query Priority

Follow RTL query priority — prefer queries that reflect how users and assistive technology perceive the page:

1. `getByRole` — preferred for interactive elements
2. `getByLabelText` — for form fields
3. `getByPlaceholderText` — fallback for inputs
4. `getByText` — for non-interactive text
5. `getByTestId` — only when semantics can't be used

```tsx
// Good
const button = screen.getByRole('button', { name: /submit/i });

// Avoid
const button = screen.getByTestId('submit-btn');
```

---

## File Conventions

- Place tests co-located with the component: `Button.test.tsx` next to `Button.tsx`.
- Use a shared `test-utils.tsx` to wrap `render` with providers.

```tsx
export function renderWithProviders(ui: React.ReactElement) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}
```

---

## Async Patterns

- Use `await screen.findBy*` for elements that appear asynchronously.
- Use `waitFor` when asserting side effects.
- Never use `setTimeout` or `sleep` in tests.

```tsx
const item = await screen.findByText('Loaded item');

await waitFor(() => {
  expect(mockFn).toHaveBeenCalledTimes(1);
});
```

---

## User Interactions

Use `@testing-library/user-event` v14+ over `fireEvent`:

```tsx
const user = userEvent.setup();
await user.type(screen.getByLabelText(/email/i), 'user@example.com');
await user.click(screen.getByRole('button', { name: /log in/i }));
```

---

## Mocking

- Mock modules with `vi.mock(...)` at the top of the file.
- Use `msw` for API-level mocking.
- Reset mocks in `beforeEach`.

---

## Accessibility Assertions

```tsx
import { axe, toHaveNoViolations } from 'jest-axe';
expect.extend(toHaveNoViolations);

test('has no accessibility violations', async () => {
  const { container } = render(<MyComponent />);
  expect(await axe(container)).toHaveNoViolations();
});
```

---

## What Not to Test

- Internal implementation details.
- Third-party library internals.
- Pure styling.
