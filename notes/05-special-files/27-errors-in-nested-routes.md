# 27. Handling Errors in Nested Routes

**Priority:** Skim · **Video:** [2:10](https://www.youtube.com/watch?v=ZPpNu0ybNZM)

> **Remember:** Errors bubble to the nearest parent `error.tsx`; placement sets how much UI is lost.

## What is it?

How Next.js picks which `error.tsx` handles an error.

## How it works

```text
app/
├─ error.tsx                    C
└─ products/
   ├─ error.tsx                 B
   └─ [id]/
      ├─ error.tsx              A
      └─ reviews/page.tsx       throws
```

The error goes **up** to the first boundary: A. Without A it goes to B, and then to C. Everything inside the chosen boundary is replaced by its fallback, and everything outside keeps working.

If an error component itself throws, the error goes to the next boundary above.

## Interview questions

**Q1. How does error bubbling work in nested routes?**

The error rises to the closest `error.tsx` above the component that threw.

**Q2. How do you decide where to put error files?**

Around parts that can fail independently. One at the root as a safety net, plus one for each risky section.

**Q3. What is the downside of a single root `error.tsx`?**

A small failure deep in the tree replaces the whole page content.

## Practice use case

**Product page with reviews.** If reviews fail, only the review area shows an error and the user can still buy.

**Try it:** delete the error files one by one from the inside out and see how much UI disappears each time.

---

[← Recovering from Errors](../05-special-files/26-recovering-from-errors.md) · [Section](README.md) · [Handling Errors in Layouts →](../05-special-files/28-errors-in-layouts.md)
