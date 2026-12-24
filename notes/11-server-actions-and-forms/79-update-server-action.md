# 79. Update Server Action

**Priority:** Next · **Video:** [8:54](https://www.youtube.com/watch?v=SbaKEqCRcDE)

> **Remember:** Pass the id with `action.bind(null, id)`; refresh data with `revalidatePath()`.

## What is it?

Editing an existing record. The new part is telling the action **which** record, since the id is not a form field the user types.

## How it works

```ts
// actions.ts
"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function updateProduct(
  id: string, // from bind
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();
  const { errors, values } = validateProduct(formData); // shared with create
  if (Object.keys(errors).length > 0) return { errors, values };

  await db.product.update({
    where: { id },
    data: { name: values.name, price: Number(values.price) },
  });
  revalidatePath("/products");
  redirect("/products");
}
```

```tsx
// edit-form.tsx
"use client";
const updateWithId = updateProduct.bind(null, product.id);
const [state, formAction] = useActionState(updateWithId, {
  errors: {},
  values: { name: product.name, price: String(product.price) },
});
```

Argument order: bound values first, then the previous state, then `formData`.

| Function | Refreshes |
|---|---|
| `revalidatePath("/products")` | The cached data and page of a path |
| `revalidateTag("products")` | All cached entries with that tag |

**In v16:** `revalidateTag` takes a second argument, such as `revalidateTag("products", "max")`. For users who must see their own change at once, use `updateTag("products")` in a Server Action.

## Interview questions

**Q1. How do you pass an extra argument to a Server Action?**

With `action.bind(null, id)`. A hidden input also works.

**Q2. Can the user tamper with a bound id?**

Treat it as untrusted. Always check on the server that the user may edit that record.

**Q3. Why does the list show old data after an update?**

The page or data is cached. Call `revalidatePath` or revalidate the tag.

**Q4. What is the difference between `revalidatePath` and `revalidateTag`?**

The first targets a URL path, the second all data with a label, wherever it is used.

## Practice use case

**Edit product, profile or address** with the form filled from current values.

**Try it:** build `/products/[id]/edit` and reuse the validation from the create action.

---

[← useFormStatus vs useActionState](../11-server-actions-and-forms/78-useformstatus-vs-useactionstate.md) · [Section](README.md) · [Delete Server Action →](../11-server-actions-and-forms/80-delete-server-action.md)
