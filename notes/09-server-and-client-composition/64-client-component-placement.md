# 64. Client Component Placement

**Priority:** Next · **Video:** [4:55](https://www.youtube.com/watch?v=yJNuVay1SHw)

> **Remember:** Everything a client file imports becomes client code, so push `"use client"` to the leaves.

## What is it?

Deciding **where** in the tree the client boundary goes. The lower it is, the less JavaScript is sent.

## How it works

```text
Bad:                               Good:
Layout "use client"                Layout (server)
├─ Logo        → client            ├─ Logo         server
├─ NavLinks    → client            ├─ NavLinks     server
└─ SearchBar   → client            └─ SearchBar    "use client"
```

```tsx
// app/layout.tsx stays on the server
import { SearchBar } from "./search-bar"; // the only client part

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Logo />
        <SearchBar />
        {children}
      </body>
    </html>
  );
}
```

The rule follows **imports**, not the visual tree. A component without a directive becomes client code when a client file imports it.

## Interview questions

**Q1. What does "push client components to the leaves" mean?**

Put `"use client"` on the smallest interactive component and not on a page or layout.

**Q2. You add `"use client"` to a page. What are the costs?**

Its imports join the bundle, it cannot be async or export metadata, and you lose direct data access.

**Q3. How do you find what makes a bundle large?**

Use a bundle analyser and look for libraries imported below a high client boundary.

**Q4. A wrapper high in the tree needs state. What do you do?**

Let it accept `children`, so the content inside stays on the server.

## Practice use case

**Slow landing page.** Moving `"use client"` from the page to a menu button and a carousel removes most of the page's JavaScript.

**Try it:** find one page of yours marked as client and move the boundary down.

---

[← Client-only Code](../09-server-and-client-composition/63-client-only-code.md) · [Section](README.md) · [Interleaving Server and Client Components →](../09-server-and-client-composition/65-interleaving-server-and-client.md)
