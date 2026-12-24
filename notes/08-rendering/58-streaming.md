# 58. Streaming

**Priority:** Core · **Video:** [2:53](https://www.youtube.com/watch?v=oSf1gUDGJOA)

> **Remember:** Wrap slow components in `<Suspense fallback>` so the rest of the page is not blocked.

## What is it?

Sending the page **in pieces**. Fast parts appear immediately and slow parts arrive when their data is ready, in the same response.

## How it works

```tsx
import { Suspense } from "react";

export default function ProductPage() {
  return (
    <>
      <ProductInfo />
      <Suspense fallback={<p>Loading reviews…</p>}>
        <Reviews />
      </Suspense>
      <Suspense fallback={<p>Loading suggestions…</p>}>
        <Suggestions />
      </Suspense>
    </>
  );
}

async function Reviews() {
  const reviews = await getReviews(); // slow
  return <ul>{reviews.map((r) => <li key={r.id}>{r.text}</li>)}</ul>;
}
```

Reviews and suggestions load in parallel and appear in whichever order they finish.

**Watch out:** the `await` must be **inside** the wrapped component. If the page itself awaits the data, the boundary never helps:

```tsx
const reviews = await getReviews(); // blocks the whole page
return <Suspense fallback={…}><Reviews data={reviews} /></Suspense>;
```

## Interview questions

**Q1. What is streaming and which problem does it solve?**

The server sends UI in chunks, so one slow query does not delay the whole page.

**Q2. What is the difference between `loading.tsx` and `<Suspense>`?**

`loading.tsx` covers the whole page segment. `<Suspense>` covers a chosen component.

**Q3. You added Suspense but the page still waits. Why?**

The data is awaited in the parent. Move the `await` into the child inside the boundary.

**Q4. How do you decide on the number of boundaries?**

Group content that belongs together visually. Too many cause a flickering page, too few block content.

**Q5. Which metrics does it improve?**

Time to First Byte and First Contentful Paint, since the shell is sent early.

## Practice use case

**Shop product page.** Price and buy button appear at once, while reviews (one second) and suggestions (three seconds) stream in.

**Try it:** create two components with different delays and wrap each in Suspense.

---

[← dynamicParams](../08-rendering/57-dynamic-params.md) · [Section](README.md) · [Server and Client Composition Patterns →](../09-server-and-client-composition/59-composition-patterns.md)
