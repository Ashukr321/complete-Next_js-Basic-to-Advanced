# 11. Server Actions and forms

| Done | # | Topic | Core concept to remember | Priority |
|---|---|---|---|---|
| [ ] | 73 | [Data Mutations](73-data-mutations.md) | Server Actions replace the "form, API route, fetch" chain for changing data. | Skim |
| [ ] | 74 | [Forms with Server Actions](74-forms-with-server-actions.md) | Use a `"use server"` function in `<form action>` and read `formData.get("name")`. | **Core** |
| [ ] | 75 | [Pending State with useFormStatus](75-pending-state-useformstatus.md) | `useFormStatus()` gives `pending`; call it in a component rendered inside the form. | Next |
| [ ] | 76 | [Form Validation with useActionState](76-form-validation-useactionstate.md) | `const [state, action, isPending] = useActionState(fn, initial)`; validate on the server. | **Core** |
| [ ] | 77 | [Separating Server Actions](77-separating-server-actions.md) | Put `"use server"` at the top of the file; client components can import from it. | Next |
| [ ] | 78 | [useFormStatus vs useActionState](78-useformstatus-vs-useactionstate.md) | Reusable button: `useFormStatus`. Whole-form state and errors: `useActionState`. | Skim |
| [ ] | 79 | [Update Server Action](79-update-server-action.md) | Pass the id with `action.bind(null, id)`; refresh data with `revalidatePath()`. | Next |
| [ ] | 80 | [Delete Server Action](80-delete-server-action.md) | Bind the id, delete, revalidate. Check permission inside every action. | Next |
| [ ] | 81 | [Optimistic Updates](81-optimistic-updates.md) | `useOptimistic()` shows the expected result, and falls back if the action fails. | Skim |
| [ ] | 82 | [Form Component](82-form-component.md) | `<Form action="/path">` from `next/form` puts inputs in the URL with client navigation. | Skim |

**Section practice:** Build create, edit and delete for products, with validation errors shown in the form.

[← All sections](../README.md)
