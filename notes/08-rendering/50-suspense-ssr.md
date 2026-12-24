# 50. Suspense SSR

**Priority:** Next · **Video:** [6:33](https://www.youtube.com/watch?v=cwjsoOZVK34)

> **Remember:** `<Suspense>` enables streaming HTML and selective hydration.

## What is it?

The React 18 improvement that removes the all-or-nothing behaviour of classic SSR by splitting the page into independent parts.

## How it works

```tsx
<Header />
<Suspense fallback={<ReviewsSkeleton />}>
  <Reviews />
</Suspense>
<Footer />
```

1. **Streaming HTML:** the header, skeleton and footer are sent at once. The HTML for the reviews follows on the same connection when ready.
2. **Selective hydration:** parts hydrate independently, and React gives priority to the part the user interacts with.

**What remains unsolved:** the JavaScript of every component is still downloaded and hydrated, even for parts that never change. Server Components address that.

## Interview questions

**Q1. Which SSR problems does Suspense solve?**

Waiting for all data before showing anything, and waiting for all JavaScript before hydrating anything.

**Q2. What is selective hydration?**

React hydrates Suspense parts separately and prioritises the one the user clicks.

**Q3. What did it not solve?**

Bundle size. Non-interactive components were still sent and hydrated.

## Practice use case

**Product page with slow reviews.** The user can read the description and add to the cart while reviews are still loading.

**Try it:** wrap one slow component and watch the document response arrive in pieces in the network tab.

---

[← Server-side Rendering (SSR)](../08-rendering/49-server-side-rendering.md) · [Section](README.md) · [React Server Components →](../08-rendering/51-react-server-components.md)
