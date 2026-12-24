# 29. Handling Global Errors

**Priority:** Skim · **Video:** [5:31](https://www.youtube.com/watch?v=ywUDMEVR3Mg)

> **Remember:** `global-error.tsx` replaces the root layout, so it needs its own `<html>` and `<body>`.

## What is it?

The last safety net, used when the **root layout** or root template fails.

## How it works

```tsx
// app/global-error.tsx
"use client";

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string };
}) {
  return (
    <html lang="en">
      <body>
        <h1>Something went wrong</h1>
        {error.digest && <p>Reference: {error.digest}</p>}
        <button onClick={() => window.location.reload()}>Reload</button>
      </body>
    </html>
  );
}
```

**Watch out:**
- The root layout is gone, so its global styles, fonts and providers may be missing. Import what you need and keep the file simple.
- It cannot export `metadata`. Use React's `<title>` element.
- In older versions it only showed in production. Since v15.2 it also shows in development.

## Interview questions

**Q1. What is the difference between `app/error.tsx` and `app/global-error.tsx`?**

`app/error.tsx` renders inside the root layout and handles page errors. `global-error.tsx` replaces the root layout and handles errors thrown by it.

**Q2. Why does it need `<html>` and `<body>`?**

Those normally come from the root layout, which it replaces.

**Q3. Do you still need other `error.tsx` files?**

Yes. The global one is a last resort and removes the entire UI.

## Practice use case

**Broken provider or config call in the root layout.** Without this file the user sees a bare default error. With it they see a branded message and support contact.

**Try it:** throw in the root layout temporarily and view the global error screen.

---

[← Handling Errors in Layouts](../05-special-files/28-errors-in-layouts.md) · [Section](README.md) · [Parallel Routes →](../06-advanced-routing/30-parallel-routes.md)
