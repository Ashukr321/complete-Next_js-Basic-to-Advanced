# 6. Nested Routes

**Priority:** Next · **Video:** [2:58](https://www.youtube.com/watch?v=H7JjKjkC33c)

> **Remember:** Nested folders give nested URLs: `app/blog/first/page.tsx` is `/blog/first`.

## What is it?

Routes inside routes. Each extra folder adds one more segment to the URL.

## How it works

```text
app/blog/page.tsx          → /blog
app/blog/first/page.tsx    → /blog/first
app/blog/second/page.tsx   → /blog/second
```

Each level is independent. `/blog/first` works even if `app/blog/page.tsx` does not exist; in that case `/blog` returns 404.

A layout, loading or error file placed in `blog/` applies to `/blog` and everything below it.

## Interview questions

**Q1. How do you create `/settings/billing`?**

Add `app/settings/billing/page.tsx`.

**Q2. Does the parent folder need a `page.tsx`?**

No. Without one, only the parent URL returns 404.

**Q3. When does nesting folders become the wrong approach?**

When the pages differ only by data. Fifty blog posts should be one dynamic route, not fifty folders.

## Practice use case

**Account settings.** `/settings/profile`, `/settings/security` and `/settings/billing` are fixed pages that share one sidebar layout in `settings/`.

**Try it:** create `/settings` with two children and link between them.

---

[← Routing](../02-routing-fundamentals/05-routing.md) · [Section](README.md) · [Dynamic Routes →](../02-routing-fundamentals/07-dynamic-routes.md)
