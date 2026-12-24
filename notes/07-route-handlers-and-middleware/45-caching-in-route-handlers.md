# 45. Caching in Route Handlers

**Priority:** Skim · **Video:** [4:24](https://www.youtube.com/watch?v=1afNuqtb7q8)

> **Remember:** Not cached by default in v15. Opt in with `dynamic = "force-static"` and `revalidate`.

## What is it?

Storing the response of a GET handler so that the work is not repeated on every request.

## How it works

```ts
// app/api/categories/route.ts
export const dynamic = "force-static";
export const revalidate = 60; // refresh at most once every 60 seconds

export async function GET() {
  const categories = await db.category.findMany();
  return Response.json(categories);
}
```

With `revalidate`, a request after 60 seconds still gets the old copy while a new one is made in the background. The next request gets the new copy. This is **stale-while-revalidate**.

**Version differences:**
- v14: GET handlers were cached by default. Older tutorials still say this.
- v15: not cached by default.
- v16 with `cacheComponents` enabled: `dynamic` and `revalidate` are removed. Use the `"use cache"` directive with `cacheLife()` in a helper function.

Only GET can be cached. **Test caching with a production build**, not in dev.

## Interview questions

**Q1. Are GET Route Handlers cached?**

By default in v14, not in v15. In v15 you opt in with `force-static`.

**Q2. What does `revalidate = 60` mean exactly?**

The cached copy is fresh for 60 seconds. After that, the next request triggers a background refresh while still receiving the old copy.

**Q3. Which responses must never be put in a shared cache?**

Anything specific to a user, such as a cart or profile, or one user could see another's data.

**Q4. How do you refresh the cache immediately after a change?**

Call `revalidatePath()` or `revalidateTag()` where the data changes.

## Practice use case

**Exchange rates or a category list.** Thousands of requests per minute reach the endpoint, but the paid upstream API is called about once a minute.

**Try it:** return `new Date().toISOString()`, build, start and compare with and without caching.

---

[← Redirects in Route Handlers](../07-route-handlers-and-middleware/44-redirects-in-route-handlers.md) · [Section](README.md) · [Middleware →](../07-route-handlers-and-middleware/46-middleware.md)
