# 25. Error Handling

**Priority:** Core · **Video:** [5:08](https://www.youtube.com/watch?v=fWV5WPSbgdg)

> **Remember:** `error.tsx` is an error boundary for its segment and must be a client component.

## What is it?

A file that catches unexpected rendering errors in its part of the app and shows a fallback, while the rest of the page keeps working.

## How it works

```tsx
// app/dashboard/error.tsx
"use client";

export default function DashboardError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  return (
    <div role="alert">
      <h2>Something went wrong</h2>
      {error.digest && <p>Reference: {error.digest}</p>}
    </div>
  );
}
```

Component order in one segment:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/component-order-dark.svg">
  <img src="../diagrams/component-order-light.svg" alt="Component order in one segment, from layout to page" width="1081">
</picture>

<details>
<summary>Text version</summary>

```text
layout → template → error boundary → loading (Suspense) → not-found → page
```

</details>

So `error.tsx` catches errors from the page and everything below it, but not from the layout above it.

| Situation | Right tool |
|---|---|
| Unexpected crash | `throw`, caught by `error.tsx` |
| Missing record | `notFound()` |
| Invalid form input | Return it as state (lecture 76) |
| Failure in `onClick` | `try/catch` and state |

**Watch out:** in production, errors from Server Components reach the browser with a generic message and a `digest`. Use the digest to find the real error in the server logs.

## Interview questions

**Q1. Why must `error.tsx` be a client component?**

React error boundaries run in the browser, and the fallback needs event handlers such as a retry button.

**Q2. Which errors does it not catch?**

Errors in event handlers, errors in async code after rendering, and errors from the layout or template of the same segment.

**Q3. What is `error.digest`?**

A hash that links the generic message shown to the user with the full error in the server logs, so no sensitive detail leaks.

**Q4. What is the difference between expected and uncaught errors?**

Expected ones, such as validation failures, are returned as values and shown in the UI. Uncaught ones are bugs or outages and go to the boundary.

**Q5. Describe the component hierarchy of the special files.**

Layout, template, error, loading, not-found, page, from outside to inside.

## Practice use case

**Dashboard with an unstable service.** The report service is down, so only the report area shows an error. Navigation and other sections still work.

**Try it:** throw an error in a page, then add `error.tsx` and check that the layout still works.

---

[← Loading UI](../05-special-files/24-loading-ui.md) · [Section](README.md) · [Recovering from Errors →](../05-special-files/26-recovering-from-errors.md)
