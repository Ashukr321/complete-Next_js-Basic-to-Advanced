# 81. Optimistic Updates

**Priority:** Skim · **Video:** [6:18](https://www.youtube.com/watch?v=ipmfUw8I2qc)

> **Remember:** `useOptimistic()` shows the expected result, and falls back if the action fails.

## What is it?

The UI changes **immediately**, as if the server had already confirmed. If the action fails, React returns to the real state.

## How it works

```tsx
"use client";
import { useOptimistic } from "react";
import { deleteProduct } from "./actions";

type Product = { id: string; name: string };

export function ProductList({ products }: { products: Product[] }) {
  const [visible, removeOptimistic] = useOptimistic(
    products,
    (current, id: string) => current.filter((p) => p.id !== id),
  );

  async function remove(id: string) {
    removeOptimistic(id); // at once
    await deleteProduct(id); // real change and revalidate
  }

  return (
    <ul>
      {visible.map((p) => (
        <li key={p.id}>
          {p.name}
          <form action={remove.bind(null, p.id)}>
            <button>Delete</button>
          </form>
        </li>
      ))}
    </ul>
  );
}
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/optimistic-update-dark.svg">
  <img src="../diagrams/optimistic-update-light.svg" alt="Flow of an optimistic update, on success and on failure" width="472">
</picture>

<details>
<summary>Text version</summary>

1. The optimistic value is shown while the action runs.
2. On success, revalidation delivers the new `products`.
3. On failure, the old list appears again. Tell the user why.

</details>

**Watch out:** call the update function inside an action or `startTransition`, or React shows a warning and the value disappears at once.

## Interview questions

**Q1. What is an optimistic update?**

Showing the expected result before the server confirms it, to make the app feel instant.

**Q2. What happens if the server action fails?**

The optimistic state is discarded when the action ends and the real state is shown.

**Q3. When should you not use it?**

For payments, bookings or anything that often fails or is hard to undo.

## Practice use case

**Likes, to-do items and chat messages.** The heart fills immediately, with the request in the background.

**Try it:** add a two-second delay to the action and compare with and without the hook. Then make it throw.

---

[← Delete Server Action](../11-server-actions-and-forms/80-delete-server-action.md) · [Section](README.md) · [Form Component →](../11-server-actions-and-forms/82-form-component.md)
