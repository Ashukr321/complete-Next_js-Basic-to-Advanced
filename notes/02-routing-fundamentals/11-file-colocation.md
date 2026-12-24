# 11. File Colocation

**Priority:** Skim · **Video:** [2:53](https://www.youtube.com/watch?v=fpOinVG85Pk)

> **Remember:** Files in `app/` are not routable unless they are `page` or `route` files.

## What is it?

**Colocation** means keeping components, tests, styles and helpers next to the route that uses them.

## How it works

```text
app/dashboard/
├─ page.tsx          → /dashboard
├─ RevenueChart.tsx  not a URL
├─ helpers.ts        not a URL
└─ dashboard.test.ts not a URL
```

Only what `page.tsx` default-exports (or `route.ts` returns) is sent to users.

A common rule: used by one route, keep it there; used by many, move it to `src/components` or `src/lib`.

## Interview questions

**Q1. Is it safe to put a component file inside `app/`?**

Yes. It does not become a route unless it is named `page` or `route`.

**Q2. What is the benefit of colocation?**

Related code changes together, is easy to find, and can be deleted in one step with the feature.

**Q3. Does "not routable" mean the code is secret?**

No. If a client component imports it, it goes into the browser bundle. Use `server-only` for secrets (lecture 60).

## Practice use case

**Feature folders in a large app.** The checkout team keeps its form, validation and tests in `app/checkout/`, so removing or moving the feature is simple.

**Try it:** move one single-use component beside its page and confirm that its path returns 404.

---

[← Not Found Page](../02-routing-fundamentals/10-not-found-page.md) · [Section](README.md) · [Private Folders →](../02-routing-fundamentals/12-private-folders.md)
