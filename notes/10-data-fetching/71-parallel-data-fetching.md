# 71. Parallel Data Fetching

**Priority:** Next · **Video:** [5:56](https://www.youtube.com/watch?v=TLcuO9anpPo)

> **Remember:** Start all requests, then `await Promise.all([...])`.

## What is it?

Independent requests run at the same time, so the total time equals the **slowest** one and not the sum.

## How it works

```tsx
export default async function ProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [posts, albums] = await Promise.all([getPosts(id), getAlbums(id)]);
  return (
    <>
      <Posts items={posts} />
      <Albums items={albums} />
    </>
  );
}
```

```text
Sequential:  posts 1s → albums 2s   = 3s
Parallel:    posts 1s
             albums 2s              = 2s
```

| Method | If one request fails |
|---|---|
| `Promise.all` | The whole call rejects |
| `Promise.allSettled` | You get the result or error of each |
| Separate `<Suspense>` children | Each part shows when ready |

## Interview questions

**Q1. How do you fetch independent data in parallel?**

Start all Promises before awaiting them, typically with `Promise.all`.

**Q2. What is wrong with `const a = await getA(); const b = await getB();`?**

`getB` starts only after `getA` finishes, although it does not need its result.

**Q3. `Promise.all` or `Promise.allSettled`?**

Use `all` when every result is required and `allSettled` when the page is useful with partial data.

**Q4. When is Suspense better than `Promise.all`?**

When speeds differ a lot, since `Promise.all` makes the fast part wait for the slow one.

## Practice use case

**Dashboard summary.** Sales, visitors and stock come from three services and are requested together.

**Try it:** log the time with `console.time` for the sequential and the parallel version.

---

[← Sequential Data Fetching](../10-data-fetching/70-sequential-data-fetching.md) · [Section](README.md) · [Fetching from a Database →](../10-data-fetching/72-fetching-from-a-database.md)
