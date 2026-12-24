# 4. Before We Start

**Priority:** Skim · **Video:** [1:51](https://www.youtube.com/watch?v=7DC3ZrxvUUU)

> **Remember:** Components in `app/` are Server Components unless marked `"use client"`.

## What is it?

The one idea you need before routing: Next.js has **two kinds of components**.

- **Server Components** (default) run on the server. They can be `async` and read data, but cannot use state, effects or event handlers.
- **Client Components** start with `"use client"`. They can use state, effects, events and browser APIs.

## How it works

```tsx
// Server Component: no directive needed
export default async function Page() {
  const posts = await getPosts();
  return <PostList posts={posts} />;
}
```

```tsx
"use client"; // must be at the top, above the imports
import { useState } from "react";

export function LikeButton() {
  const [likes, setLikes] = useState(0);
  return <button onClick={() => setLikes(likes + 1)}>{likes} likes</button>;
}
```

**Watch out:** Client Components are also rendered to HTML on the server for the first load. `"use client"` does not mean "browser only".

## Interview questions

**Q1. What is the default component type in the App Router?**

Server Component.

**Q2. You use `useState` in `page.tsx` and get an error. Why, and what is the fix?**

The page is a Server Component. Move the stateful part into a small `"use client"` component and import it.

**Q3. Do you need `"use client"` in every interactive file?**

Only at the entry point. Files imported by a client file are already part of the client bundle.

## Practice use case

**Blog post page.** The article is a Server Component (no JavaScript shipped) and only the like button is a Client Component.

**Try it:** add `onClick` to a button in `page.tsx`, read the error, then fix it by extracting a client component. Details are in lectures 51, 52 and 65.

---

[← Project Structure](../01-setup-and-project-basics/03-project-structure.md) · [Section](README.md) · [Routing →](../02-routing-fundamentals/05-routing.md)
