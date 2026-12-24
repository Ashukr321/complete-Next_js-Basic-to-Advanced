# 63. Client-only Code

**Priority:** Skim · **Video:** [4:16](https://www.youtube.com/watch?v=zVRVMTTVHes)

> **Remember:** `import "client-only"` is for code that uses `window`, `localStorage` and similar.

## What is it?

The opposite of `server-only`. It marks a module that makes sense only in the browser, so importing it into a Server Component fails the build.

## How it works

```ts
// src/lib/storage.ts
import "client-only";

export function readDraft() {
  return localStorage.getItem("draft") ?? "";
}
```

**Watch out:** Client Components also render on the server for the first HTML, so `client-only` does **not** make it safe to call this during render. Call it in an effect or event handler:

```tsx
"use client";
useEffect(() => {
  setDraft(readDraft());
}, []);
```

## Interview questions

**Q1. What does `client-only` do?**

It gives a build error when a Server Component imports the module.

**Q2. You have `"use client"` but still get `localStorage is not defined`. Why?**

The component is pre-rendered on the server. Read storage in `useEffect` or an event handler.

**Q3. Why is `typeof window !== "undefined"` in render a poor fix?**

Server and browser may render different output, which causes a hydration mismatch.

## Practice use case

**Saving form drafts, analytics or browser fingerprinting helpers** that rely on browser objects.

**Try it:** import the module above in a server page, read the error, then use it correctly.

---

[← Context Providers](../09-server-and-client-composition/62-context-providers.md) · [Section](README.md) · [Client Component Placement →](../09-server-and-client-composition/64-client-component-placement.md)
