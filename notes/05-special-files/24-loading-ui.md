# 24. Loading UI

**Priority:** Next · **Video:** [3:16](https://www.youtube.com/watch?v=0OVg4ikUaz0)

> **Remember:** `loading.tsx` automatically wraps the page in a Suspense boundary.

## What is it?

A file whose component is shown **instantly** while the page is still fetching data.

## How it works

```tsx
// app/products/loading.tsx
export default function Loading() {
  return <p role="status">Loading products…</p>;
}
```

Next.js builds roughly this for you:

```tsx
<Layout>
  <Suspense fallback={<Loading />}>
    <Page />
  </Suspense>
</Layout>
```

The layout shows immediately and stays interactive. The page replaces the fallback when it is ready.

**Watch out:** `loading.tsx` does not cover slow work in the `layout.tsx` of the **same** folder, since the layout sits outside the boundary.

## Interview questions

**Q1. How does `loading.tsx` work internally?**

Next.js wraps the page and the segments below it in `<Suspense>` with your component as the fallback.

**Q2. When should you use `<Suspense>` instead?**

When only one part of the page is slow. `loading.tsx` replaces the whole page area; Suspense targets one component.

**Q3. Your layout awaits data and the loading UI does not appear. Why?**

The layout is outside the boundary. Move the fetch to the page or wrap that part in its own Suspense.

**Q4. Why are skeletons usually better than spinners?**

They reserve the final space, so the layout does not jump, and they feel faster.

## Practice use case

**Analytics dashboard.** The sidebar appears at once with skeleton cards while reports load, and the user can already move to another page.

**Try it:** add a two-second delay to a page and create a skeleton in `loading.tsx`.

---

[← Templates](../05-special-files/23-templates.md) · [Section](README.md) · [Error Handling →](../05-special-files/25-error-handling.md)
