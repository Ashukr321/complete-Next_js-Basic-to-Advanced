# 61. Third Party Packages

**Priority:** Next · **Video:** [4:53](https://www.youtube.com/watch?v=FJvUhHiihIQ)

> **Remember:** Wrap the library component in your own `"use client"` file.

## What is it?

Many React libraries use state or effects but do not include the `"use client"` directive. Used directly in a Server Component, they fail.

## How it works

```tsx
// src/components/carousel.tsx
"use client";
export { Carousel } from "some-carousel-library";
```

```tsx
// app/page.tsx stays a Server Component
import { Carousel } from "@/components/carousel";

export default function Page() {
  return <Carousel />;
}
```

If a library reads `window` while loading, it also fails during server rendering. Load it only in the browser:

```tsx
"use client";
import dynamic from "next/dynamic";

const Map = dynamic(() => import("./map"), {
  ssr: false,
  loading: () => <p>Loading map…</p>,
});
```

`ssr: false` is allowed only inside a Client Component.

## Interview questions

**Q1. A carousel library throws an error about hooks in a Server Component. What is the fix?**

Re-export it from a file with `"use client"` and import that file.

**Q2. The library says `window is not defined`. What now?**

Use `next/dynamic` with `ssr: false` from a client component.

**Q3. What other benefit does a wrapper give?**

One place to set defaults, styles and types, and to replace the library later.

**Q4. What do you check before adding a client library?**

Its bundle size, whether a native feature is enough, and whether it can be loaded lazily.

## Practice use case

**Maps, charts, carousels and rich text editors.** Load a heavy chart only on the report page that uses it.

**Try it:** add a carousel or chart library to a server page through a wrapper.

---

[← Server-only Code](../09-server-and-client-composition/60-server-only-code.md) · [Section](README.md) · [Context Providers →](../09-server-and-client-composition/62-context-providers.md)
