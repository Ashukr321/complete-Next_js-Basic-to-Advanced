# 34. Parallel Intercepting Routes

**Priority:** Skim · **Video:** [5:40](https://www.youtube.com/watch?v=U6aRqv7rzQ8)

> **Remember:** An `@modal` slot plus an intercepting route gives a shareable, refresh-safe modal.

## What is it?

The combination of the two previous ideas. The intercepting route supplies the modal content, and the parallel slot shows it **on top of** the page.

## How it works

```text
app/
├─ layout.tsx                      renders {children} and {modal}
├─ default.tsx
├─ page.tsx                        photo grid
├─ @modal/
│  ├─ default.tsx                  returns null: no modal
│  └─ (.)photos/[id]/page.tsx      photo inside a modal
└─ photos/[id]/page.tsx            full photo page
```

```tsx
// app/layout.tsx (body)
<body>
  {children}
  {modal}
</body>
```

```tsx
// the modal closes by going back in history
"use client";
import { useRouter } from "next/navigation";

export function CloseButton() {
  const router = useRouter();
  return <button onClick={() => router.back()}>Close</button>;
}
```

| Action | Result |
|---|---|
| Click a photo in the grid | Modal over the grid, URL is `/photos/5` |
| Press Back | Modal closes |
| Reload or share the URL | Full photo page |

## Interview questions

**Q1. How do you build a modal with its own URL?**

Render an `@modal` slot in the layout and put an intercepting route for the target page inside it.

**Q2. What problems does this solve compared with `useState`?**

The modal can be shared and refreshed, Back closes it, and the background page stays in place.

**Q3. Why does `@modal/default.tsx` return `null`?**

So nothing is shown when no modal is active, including after a hard reload.

**Q4. What must the modal do for accessibility?**

Move focus inside, close on Escape, return focus afterwards and have a label. The native `<dialog>` with `showModal()` covers most of it.

## Practice use case

**Photo feed.** The Instagram pattern: a photo opens over the feed, while a shared link opens the full page. It also fits product quick view.

**Try it:** as the PDF suggests, first draw the folder tree from memory; build it on the second pass.

---

[← Intercepting Routes](../06-advanced-routing/33-intercepting-routes.md) · [Section](README.md) · [Route Handlers →](../07-route-handlers-and-middleware/35-route-handlers.md)
