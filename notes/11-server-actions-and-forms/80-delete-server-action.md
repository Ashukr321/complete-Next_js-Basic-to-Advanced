# 80. Delete Server Action

**Priority:** Next · **Video:** [3:32](https://www.youtube.com/watch?v=oi71gLPFQtk)

> **Remember:** Bind the id, delete, revalidate. Check permission inside every action.

## What is it?

Removing a record from a list with a small form for each row.

## How it works

```ts
// actions.ts
"use server";
import { revalidatePath } from "next/cache";

export async function deleteProduct(id: string) {
  await requireAdmin();
  await db.product.delete({ where: { id } });
  revalidatePath("/products");
}
```

```tsx
// in the product list, a Server Component
<form action={deleteProduct.bind(null, product.id)}>
  <SubmitButton>Delete</SubmitButton>
</form>
```

For personal data, combine permission and deletion in one query, so that another user's id has no effect:

```ts
await db.note.deleteMany({ where: { id, ownerId: user.id } });
```

**Watch out:** ask for confirmation before destructive actions, and use a form or button, never a link. Links can be prefetched or followed by crawlers.

## Interview questions

**Q1. How do you delete a row with a Server Action?**

Bind the id to the action, use it in a form, delete on the server and revalidate the path.

**Q2. The delete button is shown only to admins. Is that enough?**

No. The action can be called directly, so it must check the role itself.

**Q3. Why use a form instead of `onClick`?**

It works without JavaScript, stays in a Server Component and supports `useFormStatus`.

**Q4. How do you handle records that others refer to?**

Decide on a foreign key rule: block, cascade or soft delete.

## Practice use case

**Admin product table or a to-do list.**

**Try it:** add delete to your product list, with a permission check and confirmation.

---

[← Update Server Action](../11-server-actions-and-forms/79-update-server-action.md) · [Section](README.md) · [Optimistic Updates →](../11-server-actions-and-forms/81-optimistic-updates.md)
