# 98. Cache Components

**Priority:** Next · **Source:** [Next.js](https://nextjs.org/docs/app/getting-started/caching)

> **Remember:** Everything is dynamic unless you mark it with `"use cache"`; dynamic parts go inside `<Suspense>`.

## What is it?

The caching model of version 16. Instead of a whole route being static **or** dynamic, one page can mix three kinds of content:

1. **Static shell:** plain markup, prepared at build time
2. **Cached:** marked with `"use cache"`
3. **Dynamic:** rendered per request and streamed into `<Suspense>`

## How it works

```ts
// next.config.ts
const nextConfig = { cacheComponents: true };
export default nextConfig;
```

```tsx
import { Suspense } from "react";
import { cookies } from "next/headers";
import { cacheLife, cacheTag } from "next/cache";

async function Products() {
  "use cache";
  cacheLife("hours");
  cacheTag("products");
  const products = await db.product.findMany();
  return <ul>{products.map((p) => <li key={p.id}>{p.name}</li>)}</ul>;
}

async function Greeting() {
  const name = (await cookies()).get("name")?.value ?? "guest";
  return <p>Hello {name}</p>;
}

export default function Page() {
  return (
    <>
      <h1>Shop</h1>
      <Products />
      <Suspense fallback={<p>Loading…</p>}>
        <Greeting />
      </Suspense>
    </>
  );
}
```

After a change, refresh the cached part in a Server Action:

```ts
"use server";
import { updateTag } from "next/cache";

export async function addProduct(formData: FormData) {
  // check permission, validate, save …
  updateTag("products");
}
```

| Older option | With Cache Components |
|---|---|
| `dynamic = "force-dynamic"` | Not needed, dynamic is the default |
| `dynamic = "force-static"` | `"use cache"` |
| `revalidate = 3600` | `cacheLife("hours")` |
| `experimental.ppr` | Included |

**Status:** opt-in since 16.0. From 16.4 it is recommended for all apps and enabled in new `create-next-app` projects. The team plans to make it the default in version 17.

**Watch out:**
- Uncached data outside `<Suspense>` gives a build error. That is intended: it forces you to choose.
- Do not read `cookies()` or `headers()` inside `"use cache"`. Read them outside and pass the value as an argument, which becomes part of the cache key.

## Interview questions

**Q1. What are Cache Components?**

A model where data is dynamic by default and you mark components or functions as cached with `"use cache"`. Static, cached and dynamic parts can share one page.

**Q2. How does it differ from caching in version 15?**

Version 15 configures whole routes and single `fetch` calls. Cache Components works on any async function or component, including database queries.

**Q3. What do `cacheLife` and `cacheTag` do?**

`cacheLife` sets how long the entry is valid; `cacheTag` labels it for later invalidation.

**Q4. Why can you not read cookies in a cached function?**

The result is shared between requests, so one user's data could reach another user.

**Q5. How is this related to Partial Prerendering?**

It is the finished form of that idea: a static shell first, then dynamic parts streamed in.

## Practice use case

**Shop home page.** The header is static, the product list is cached for hours, and the cart count is dynamic. Before, one cookie made the whole page dynamic.

**Try it:** enable the option in a practice app, read the build errors and fix each with `"use cache"` or `<Suspense>`.

---

[← Next.js 16 Features](97-nextjs-16.md) · [Section](README.md) · [Latest Features: 16.3 to 16.5 and Next.js 17 →](99-latest-features.md)
