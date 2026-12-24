# 56. generateStaticParams

**Priority:** Next · **Video:** [5:25](https://www.youtube.com/watch?v=09aGB_Q6cqE)

> **Remember:** Return a list of params; each becomes a static page at build time.

## What is it?

A function that tells Next.js **which values** of a dynamic segment to pre-render.

## How it works

```tsx
// app/products/[id]/page.tsx
export async function generateStaticParams() {
  const products = await getTopProducts(100);
  return products.map((p) => ({ id: String(p.id) }));
}
```

The build then creates `/products/1`, `/products/2` and so on.

- Keys must match the folder names, and values must be **strings**.
- For several segments, return all of them: `{ category: "shoes", id: "7" }`.
- For a catch-all, return an array: `{ slug: ["a", "b"] }`.
- It runs at build time, so `cookies()` and `headers()` are not available.

It replaces `getStaticPaths` from the Pages Router.

## Interview questions

**Q1. What does `generateStaticParams` do?**

It lists the params of a dynamic route to pre-render at build time.

**Q2. You have one million products. Do you return them all?**

No, the build would take too long. Return the most visited and let the rest be created on first request.

**Q3. What happens to ids that are not in the list?**

By default they are rendered on demand and then cached. See `dynamicParams`.

## Practice use case

**Large shop.** Pre-build the 500 best sellers; the long tail is generated on the first visit.

**Try it:** return three ids, build, and find them in the build output.

---

[← Dynamic Rendering](../08-rendering/55-dynamic-rendering.md) · [Section](README.md) · [dynamicParams →](../08-rendering/57-dynamic-params.md)
