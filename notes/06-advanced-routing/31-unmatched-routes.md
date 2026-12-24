# 31. Unmatched Routes

**Priority:** Skim · **Video:** [6:22](https://www.youtube.com/watch?v=N2Hjwj5ibjQ)

> **Remember:** `default.tsx` is the fallback on a hard reload. Next.js 16 requires it for every slot.

## What is it?

What a slot shows when the current URL has no matching page for it.

## How it works

Suppose only `@notifications` has an `archived` sub-page, so the URL becomes `/dashboard/archived`:

| How the user arrived | Slots without `archived` |
|---|---|
| Clicked a `<Link>` | Keep showing their previous content |
| Reloaded or opened the URL directly | Render `default.tsx`, or 404 if it is missing |

After a reload the server cannot know what the slot was showing before, so it needs a fallback.

```tsx
// app/dashboard/@revenue/default.tsx
export default function Default() {
  return null; // or the slot's normal content
}
```

`children` is a slot too, so add `app/dashboard/default.tsx` as well.

**Watch out:** in v16 the build fails if a named slot has no `default` file.

## Interview questions

**Q1. What is the purpose of `default.tsx`?**

It is the fallback for a slot when its active content cannot be determined from the URL, mainly after a full page load.

**Q2. Navigation works, but refresh gives a 404. Why?**

Soft navigation kept the old slot content. On refresh, a slot has no match for the URL and no `default.tsx`.

**Q3. What changed in version 16?**

Explicit default files became required for every parallel route slot.

## Practice use case

**Mail app.** The message list and reading pane are slots. Opening `/mail/archived` directly must still show a sensible reading pane.

**Try it:** add `/dashboard/archived` to one slot, reload to see the 404, then fix it.

---

[← Parallel Routes](../06-advanced-routing/30-parallel-routes.md) · [Section](README.md) · [Conditional Routes →](../06-advanced-routing/32-conditional-routes.md)
