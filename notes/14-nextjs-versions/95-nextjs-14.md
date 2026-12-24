# 95. Next.js 14 Features

**Priority:** Skim · **Source:** [Next.js](https://nextjs.org/blog/next-14)

> **Remember:** Server Actions became stable; `fetch` and GET handlers were still cached by default.

## What is it?

A release (October 2023) about stability. It made the App Router practical for forms and data changes.

## How it works

| Version | Added |
|---|---|
| 14.0 | Server Actions **stable**, Partial Prerendering (preview), separate `viewport` export |
| 14.1 | Custom cache handlers and `getImageProps()` stable, `pushState` support |
| 14.2 | Turbopack for dev as release candidate, experimental `staleTimes` |

**Changes to know**
- `themeColor` and `viewport` moved out of `metadata`:

```tsx
import type { Viewport } from "next";

export const viewport: Viewport = { themeColor: "#0a0a0a" };
```

- `next export` was removed. Use `output: "export"` in the config.
- `ImageResponse` is imported from `next/og`.
- Node.js 18.17 became the minimum.

**Partial Prerendering** is the idea that one page can have a static shell with dynamic holes. It appeared here as a preview and became part of Cache Components in version 16.

## Interview questions

**Q1. What was the main feature of version 14?**

Stable Server Actions, so forms can change data without an API route.

**Q2. How did caching in 14 differ from 15?**

In 14, `fetch` requests, GET Route Handlers and the client router cache were cached by default. In 15 they are not.

**Q3. What is Partial Prerendering?**

One route combines a static shell, sent at once, with dynamic parts streamed into Suspense boundaries.

## Practice use case

**Reading old tutorials.** Many guides from 2023 and 2024 describe version 14. If one says "GET handlers are cached by default" or shows `params.id` without `await`, you now know why.

**Try it:** find a version 14 tutorial and list two lines that must change for version 15.

---

[← Next.js 12 and 13 Features](94-nextjs-12-and-13.md) · [Section](README.md) · [Next.js 15 Features →](96-nextjs-15.md)
