# 76. Form Validation with useActionState

**Priority:** Core · **Video:** [6:56](https://www.youtube.com/watch?v=4-3K7SgoVf4)

> **Remember:** `const [state, action, isPending] = useActionState(fn, initial)`; validate on the server.

## What is it?

A React hook that stores the **return value** of an action. It lets the server send validation errors back into the form.

## How it works

```ts
// app/products/actions.ts
"use server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";

export type FormState = {
  errors: { name?: string; price?: string };
  values: { name: string; price: string };
};

export async function createProduct(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin(); // your own permission check

  const name = String(formData.get("name") ?? "").trim();
  const price = String(formData.get("price") ?? "");
  const errors: FormState["errors"] = {};
  if (!name) errors.name = "Name is required";
  if (!(Number(price) > 0)) errors.price = "Price must be above 0";
  if (Object.keys(errors).length > 0) return { errors, values: { name, price } };

  await db.product.create({ data: { name, price: Number(price) } });
  redirect("/products");
}
```

```tsx
// app/products/new/product-form.tsx
"use client";
import { useActionState } from "react";
import { createProduct, type FormState } from "../actions";

const initial: FormState = { errors: {}, values: { name: "", price: "" } };

export function ProductForm() {
  const [state, formAction, isPending] = useActionState(createProduct, initial);
  return (
    <form action={formAction}>
      <label>
        Name
        <input
          name="name"
          defaultValue={state.values.name}
          aria-invalid={!!state.errors.name}
          aria-describedby="name-error"
        />
      </label>
      <p id="name-error" role="alert">{state.errors.name}</p>

      <label>
        Price <input name="price" defaultValue={state.values.price} />
      </label>
      <p role="alert">{state.errors.price}</p>

      <button disabled={isPending}>{isPending ? "Saving…" : "Save"}</button>
    </form>
  );
}
```

**Watch out:**
- The action now receives **two** arguments: the previous state first, then `formData`.
- React resets uncontrolled inputs after the action, so return the values and use them as `defaultValue`.
- For larger forms, a schema library such as Zod keeps the rules short.

## Interview questions

**Q1. What does `useActionState` do?**

It wraps an action and returns its latest result as state, a new action for the form, and a pending flag.

**Q2. Why does the action signature change?**

React passes the previous state as the first argument.

**Q3. Why return errors instead of throwing them?**

Validation failures are expected. Throwing would replace the form with `error.tsx` and lose the input.

**Q4. Where should validation happen?**

On the server always. Client validation is an addition for faster feedback.

**Q5. What was this hook called before?**

`useFormState` from `react-dom`. React 19 renamed it, moved it to `react` and added `isPending`.

## Practice use case

**Registration form.** "This email is already registered" can only be known by the server and appears next to the field, with the other inputs preserved.

**Try it:** build this form and test empty, invalid and valid input.

---

[← Pending State with useFormStatus](../11-server-actions-and-forms/75-pending-state-useformstatus.md) · [Section](README.md) · [Separating Server Actions →](../11-server-actions-and-forms/77-separating-server-actions.md)
