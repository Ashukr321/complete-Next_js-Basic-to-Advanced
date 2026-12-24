# 52. Server and Client Components

**Priority:** Core · **Video:** [6:19](https://www.youtube.com/watch?v=dMCSiA5gzkU)

> **Remember:** The default is server. Add `"use client"` for state, effects, events or browser APIs.

## What is it?

Choosing the right type for each component. Start with server and move to client only when a feature requires it.

## How it works

| You need | Type |
|---|---|
| Fetch data, read a database | Server |
| Use secrets | Server |
| Keep heavy libraries out of the bundle | Server |
| `useState`, `useReducer`, `useEffect` | Client |
| `onClick`, `onChange` | Client |
| `window`, `localStorage`, geolocation | Client |
| Context or hooks based on them | Client |

```tsx
// app/products/[id]/page.tsx: server
import { AddToCart } from "./add-to-cart";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(id);
  return (
    <>
      <h1>{product.name}</h1>
      <AddToCart productId={product.id} />
    </>
  );
}
```

```tsx
// app/products/[id]/add-to-cart.tsx
"use client";
import { useState } from "react";

export function AddToCart({ productId }: { productId: string }) {
  const [qty, setQty] = useState(1);
  return (
    <button onClick={() => setQty(qty + 1)}>
      Add {productId} × {qty}
    </button>
  );
}
```

`"use client"` marks a **boundary**: that file and everything it imports becomes client code.

Props that cross the boundary must be **serialisable**: strings, numbers, plain objects, arrays, dates, Promises and Server Actions. Normal functions and class instances cannot cross.

**Watch out:** all props passed to a client component are visible in the browser. Never pass a full user record that includes a password hash.

## Interview questions

**Q1. When do you use a Client Component?**

Only for state, effects, event handlers or browser APIs.

**Q2. Does a Client Component run on the server?**

Yes, for the initial HTML. It then hydrates in the browser. So guard `window` access.

**Q3. What does `"use client"` do exactly?**

It marks the entry from server code to client code. The file and its imports join the client bundle.

**Q4. Why can you not pass `onClick={() => …}` from a Server to a Client Component?**

Functions cannot be serialised. Define it in the client component or pass a Server Action.

**Q5. Is it wrong to use Client Components?**

No. Interactivity needs them. The aim is to keep them small and low in the tree.

## Practice use case

**Product page.** Title, description and price are server. Quantity picker, image zoom and wishlist are small client components.

**Try it:** take one page, mark each part S or C, and give the reason in one word.

---

[← React Server Components](../08-rendering/51-react-server-components.md) · [Section](README.md) · [RSC Rendering Lifecycle →](../08-rendering/53-rsc-rendering-lifecycle.md)
