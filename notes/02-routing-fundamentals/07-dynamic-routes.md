# 7. Dynamic Routes

**Priority:** Core · **Video:** [6:05](https://www.youtube.com/watch?v=k9g6aVLH3p4)

> **Remember:** Create a `[id]` folder and read it with `const { id } = await params`, because `params` is a Promise.

## What is it?

One page file that serves many URLs. A folder name in square brackets is a **placeholder** for any value in that position.

## How it works

```tsx
// app/products/[id]/page.tsx  →  /products/1, /products/abc
import { notFound } from "next/navigation";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) notFound();
  return <h1>{product.name}</h1>;
}
```

- The key in `params` is the folder name: `[slug]` gives `params.slug`.
- Values are always **strings**. Convert and check before using them as numbers.
- A fixed folder wins over a dynamic one: `/products/new` uses `products/new/page.tsx` if it exists.

**Watch out:** in v14 `params` was a plain object. In v15 it is a Promise, with a temporary fallback for synchronous access. In v16 the fallback is gone and you must await it.

## Interview questions

**Q1. How do you create a dynamic route, and how do you read the value?**

Name the folder `[id]`, type `params` as a Promise, and use `const { id } = await params`.

**Q2. Why did `params` become a Promise in version 15?**

So Next.js can prepare the parts of the page that do not depend on the request before the request-specific values are known.

**Q3. `/products/new` and `/products/[id]` both exist. Which handles `/products/new`?**

The static one. More specific segments win.

**Q4. How do you read `params` in a Client Component?**

Use the `useParams()` hook, or unwrap the Promise prop with React's `use(params)`.

**Q5. What must you do with `id` before querying a database?**

Treat it as untrusted: validate its format, use parameterised queries, check that the user may see the record, and call `notFound()` if it is missing.

## Practice use case

**Product detail pages.** Ten thousand products share one file. The same pattern serves user profiles (`/users/[username]`) and orders (`/orders/[orderId]`).

**Try it:** build `/products/[id]` over an array of five products and show a 404 for an unknown id.

---

[← Nested Routes](../02-routing-fundamentals/06-nested-routes.md) · [Section](README.md) · [Nested Dynamic Routes →](../02-routing-fundamentals/08-nested-dynamic-routes.md)
