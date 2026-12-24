# 75. Pending State with useFormStatus

**Priority:** Next · **Video:** [3:36](https://www.youtube.com/watch?v=o3M7RmsyiBU)

> **Remember:** `useFormStatus()` gives `pending`; call it in a component rendered inside the form.

## What is it?

A React hook that tells a component whether its **parent form** is being submitted. Used for disabling the button and showing progress.

## How it works

```tsx
// src/components/submit-button.tsx
"use client";
import { useFormStatus } from "react-dom";

export function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? "Saving…" : children}
    </button>
  );
}
```

```tsx
<form action={createProduct}>
  <input name="name" />
  <SubmitButton>Save</SubmitButton>
</form>
```

**Watch out:** if you call the hook in the *same component that renders the form*, `pending` is always `false`. It reads the status from a form **above** it, like context.

It also returns `data`, `method` and `action`. Import it from `react-dom`, not `react`.

## Interview questions

**Q1. What does `useFormStatus` return?**

`pending`, `data`, `method` and `action` of the parent form's submission.

**Q2. `pending` never becomes true. Why?**

The hook is called in the component that renders the form. Move it into a child component.

**Q3. Is a disabled button enough to prevent duplicate submissions?**

No. It helps users, but the server needs its own protection, such as a unique constraint or idempotency key.

## Practice use case

**One submit button for the whole app.** Login, checkout and settings forms all get the pending state without extra props.

**Try it:** add a two-second delay to the action and watch the button.

---

[← Forms with Server Actions](../11-server-actions-and-forms/74-forms-with-server-actions.md) · [Section](README.md) · [Form Validation with useActionState →](../11-server-actions-and-forms/76-form-validation-useactionstate.md)
