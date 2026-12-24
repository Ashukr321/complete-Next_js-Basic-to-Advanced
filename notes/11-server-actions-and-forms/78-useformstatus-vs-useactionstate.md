# 78. useFormStatus vs useActionState

**Priority:** Skim · **Video:** [1:37](https://www.youtube.com/watch?v=qpA-eGxASxo)

> **Remember:** Reusable button: `useFormStatus`. Whole-form state and errors: `useActionState`.

## What is it?

Both can show that a form is pending. They differ in scope and purpose.

## How it works

| | `useFormStatus` | `useActionState` |
|---|---|---|
| Import from | `react-dom` | `react` |
| Gives | Status of the parent form | Result of the action, new action, pending flag |
| Used in | A child inside the form | The component that owns the form |
| Returns server errors | No | Yes |
| Changes the action signature | No | Yes, adds the previous state |
| Best for | Generic submit button | Validation messages and results |

They work well together: `useActionState` for errors and a shared `SubmitButton` with `useFormStatus`.

## Interview questions

**Q1. When do you use which hook?**

`useFormStatus` for a reusable component that needs only the pending state, and `useActionState` when the form needs the action's result.

**Q2. Can you use both in one form?**

Yes. The form handles errors and the shared button handles its own pending state.

**Q3. Can `useActionState` be used without a form?**

Yes. Call the returned action inside `startTransition`, for example from a button.

## Practice use case

**Design system.** The `SubmitButton` belongs to the shared library; every form adds `useActionState` if it needs messages.

**Try it:** explain the table aloud, then use both hooks in your product form.

---

[← Separating Server Actions](../11-server-actions-and-forms/77-separating-server-actions.md) · [Section](README.md) · [Update Server Action →](../11-server-actions-and-forms/79-update-server-action.md)
