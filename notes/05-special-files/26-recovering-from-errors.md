# 26. Recovering from Errors

**Priority:** Next · **Video:** [2:53](https://www.youtube.com/watch?v=15beQR0DFMQ)

> **Remember:** Re-render the failed segment from a button: `reset()` in v15; prefer `retry()` from v16.3.

## What is it?

Many errors are temporary, such as a network failure. A "Try again" button lets the user recover without reloading the page.

## How it works

```tsx
// Next.js 15: app/products/error.tsx
"use client";
import { startTransition } from "react";
import { useRouter } from "next/navigation";

export default function ProductsError({ reset }: { reset: () => void }) {
  const router = useRouter();
  return (
    <button
      onClick={() =>
        startTransition(() => {
          router.refresh(); // fetch server data again
          reset(); // clear the error state
        })
      }
    >
      Try again
    </button>
  );
}
```

```tsx
// Next.js 16.3 and later
export default function ProductsError({ retry }: { retry: () => void }) {
  return <button onClick={() => retry()}>Try again</button>;
}
```

`reset()` only clears the error and re-renders. It does **not** fetch server data again, so a failed Server Component would fail with the same result. `retry()` does both.

## Interview questions

**Q1. What does `reset()` do, and what is its limit?**

It clears the error boundary and re-renders its children, but does not re-fetch Server Component data.

**Q2. How do you recover from a Server Component error in version 15?**

Call `router.refresh()` and `reset()` together inside `startTransition`.

**Q3. Why is `startTransition` needed?**

`refresh()` is asynchronous. The transition keeps both updates together, so the boundary does not clear before the new data arrives.

**Q4. What changed in version 16.3?**

A stable `retry` prop that re-fetches and re-renders, so the manual combination is not needed.

## Practice use case

**Mobile user in a tunnel.** The product list fails once; "Try again" loads it without losing the filters held in the layout.

**Try it:** throw when `Math.random() < 0.5` in a server page and recover with the button.

---

[← Error Handling](../05-special-files/25-error-handling.md) · [Section](README.md) · [Handling Errors in Nested Routes →](../05-special-files/27-errors-in-nested-routes.md)
