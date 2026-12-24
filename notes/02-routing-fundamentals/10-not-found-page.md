# 10. Not Found Page

**Priority:** Next · **Video:** [5:19](https://www.youtube.com/watch?v=GCipVDqBD3k)

> **Remember:** `not-found.tsx` is the UI; call `notFound()` to trigger it when data is missing.

## What is it?

Your own 404 screen instead of the default one.

## How it works

1. `app/not-found.tsx` handles every URL that matches no route.
2. A `not-found.tsx` inside a segment is shown when code in that segment calls `notFound()`.

```tsx
// app/products/[id]/not-found.tsx
import Link from "next/link";

export default function ProductNotFound() {
  return (
    <>
      <h2>Product not found</h2>
      <Link href="/products">Back to products</Link>
    </>
  );
}
```

```tsx
// in the page
const product = await getProduct(id);
if (!product) notFound(); // throws, so nothing below runs
```

**Watch out:**
- `not-found.tsx` receives no props. For the current URL, use `usePathname()` in a client component.
- `notFound()` works by throwing. Do not swallow it in a `try/catch`.
- If streaming has already begun, the HTTP status stays 200, because headers were sent. Next.js adds a `noindex` tag instead.

## Interview questions

**Q1. How do you show a 404 when a database record does not exist?**

Call `notFound()` from `next/navigation`; the nearest `not-found.tsx` renders.

**Q2. Why not simply return "Product not found" text?**

The page would return status 200, so search engines could index it. `notFound()` signals a real missing page.

**Q3. What is the difference between `not-found.tsx` and `error.tsx`?**

The first is for an expected missing resource, the second for an unexpected failure.

## Practice use case

**Deleted listing on a marketplace.** Old links still arrive from Google. Show "This item is no longer available" with similar items, not a blank page.

**Try it:** add a global 404 and a product-specific one, then trigger both.

---

[← Catch all Segments](../02-routing-fundamentals/09-catch-all-segments.md) · [Section](README.md) · [File Colocation →](../02-routing-fundamentals/11-file-colocation.md)
