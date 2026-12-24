# 65. Interleaving Server and Client Components

**Priority:** Core · **Video:** [8:13](https://www.youtube.com/watch?v=PM_STAq4MSg)

> **Remember:** A client component cannot import a server one, but can receive it as `children` or props.

## What is it?

**Interleaving** means nesting the two types in each other. The question is which combinations work.

## How it works

| Combination | Works? |
|---|---|
| Server inside Server | Yes |
| Client inside Server | Yes |
| Client inside Client | Yes |
| Server **imported** by Client | No: it becomes client code |
| Server **passed as children** to Client | Yes |

Wrong:

```tsx
"use client";
import { ServerPosts } from "./server-posts"; // now client code: async or db access fails
```

Right:

```tsx
// collapsible.tsx
"use client";
import { useState } from "react";

export function Collapsible({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button aria-expanded={open} onClick={() => setOpen(!open)}>
        Toggle
      </button>
      {open && children}
    </>
  );
}
```

```tsx
// page.tsx: a Server Component joins the two
import { Collapsible } from "./collapsible";
import { ServerPosts } from "./server-posts";

export default function Page() {
  return (
    <Collapsible>
      <ServerPosts />
    </Collapsible>
  );
}
```

**Why it works:** the *page* renders `<ServerPosts />` on the server. The client component only receives the finished result and decides where to place it.

**Watch out:** the server content is rendered and sent even while it is hidden. Do not use this to hide private data.

## Interview questions

**Q1. Can a Client Component render a Server Component?**

Not by importing it, but it can show one received through `children` or another prop.

**Q2. Why does the `children` pattern work?**

A server parent creates the element, and the client component receives the rendered output as a slot.

**Q3. What happens if you import a Server Component into a client file?**

It is treated as a Client Component. Simple ones work but add to the bundle; ones that are async or use server APIs fail.

**Q4. Does toggling the collapsible request the content again?**

No. It was already sent with the page.

**Q5. Can you pass a Server Component through a prop other than `children`?**

Yes, any prop of type `ReactNode`, for example `sidebar={<ServerSidebar />}`.

## Practice use case

**Tabs, accordions and dialogs around database content.** The client part controls open and closed; the content is rendered on the server.

**Try it:** build the collapsible above with a server component that reads data.

---

[← Client Component Placement](../09-server-and-client-composition/64-client-component-placement.md) · [Section](README.md) · [Data Fetching →](../10-data-fetching/66-data-fetching.md)
