# 33. Intercepting Routes

**Priority:** Skim · **Video:** [13:23](https://www.youtube.com/watch?v=FTiwIVxWC00)

> **Remember:** `(.)` same level, `(..)` one level up, `(...)` from root. A hard reload shows the full page.

## What is it?

Showing a different UI for a route when the user reaches it **by clicking inside the app**, while a direct visit shows the normal full page.

## How it works

| Folder prefix | Matches |
|---|---|
| `(.)photo` | Same level |
| `(..)photo` | One level up |
| `(..)(..)photo` | Two levels up |
| `(...)photo` | From the `app` root |

```text
app/feed/
├─ page.tsx               → /feed
├─ (.)photo/page.tsx      shown when clicked from /feed
└─ photo/page.tsx         shown on reload or direct visit
```

The URL is `/feed/photo` in both cases.

**Watch out:** levels are counted in **route segments**, not folders. `@slots` and `(groups)` are not segments, so they do not count.

## Interview questions

**Q1. What is an intercepting route?**

A route that takes over on client navigation to show alternative UI in the current context, while the original route serves direct visits.

**Q2. What happens on refresh?**

The original full page is rendered, because interception applies only to client-side navigation.

**Q3. What do `(.)`, `(..)` and `(...)` mean?**

Same level, one level up and the app root, measured in route segments.

**Q4. Why does `(.)photo` work inside `@modal` when the target seems one folder higher?**

`@modal` is a slot, not a segment, so both are at the same level.

## Practice use case

**Login overlay.** Clicking "Log in" on an article opens login over the article; opening `/login` from an email shows the full page.

**Try it:** intercept one route with different text and compare a click with a reload.

---

[← Conditional Routes](../06-advanced-routing/32-conditional-routes.md) · [Section](README.md) · [Parallel Intercepting Routes →](../06-advanced-routing/34-parallel-intercepting-routes.md)
