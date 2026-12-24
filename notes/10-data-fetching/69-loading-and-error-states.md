# 69. Loading and Error States

**Priority:** Next · **Video:** [2:58](https://www.youtube.com/watch?v=jdLSKIzvKnk)

> **Remember:** Reuse `loading.tsx` and `error.tsx` instead of `isLoading` flags.

## What is it?

Applying the special files from section 5 to data fetching. The page contains only the success case.

## How it works

```text
app/users/
├─ page.tsx      await getUsers()
├─ loading.tsx   shown while awaiting
└─ error.tsx     shown when it throws
```

| State | Client approach | Server approach |
|---|---|---|
| Loading | `if (loading)` | `loading.tsx` or `<Suspense>` |
| Error | `if (error)` | `throw` → `error.tsx` |
| Not found | A flag | `notFound()` |
| Empty | Check the length | Check the length |

There is no special file for an **empty** result. Handle it in the page: "No users yet".

## Interview questions

**Q1. How do you handle loading and errors in Server Components?**

Throw on failure and let `error.tsx` catch it; `loading.tsx` or Suspense shows the waiting state.

**Q2. Which four UI states should every data view cover?**

Loading, error, empty and success.

**Q3. How do you test these states?**

Add an artificial delay for loading and use a wrong URL for the error.

## Practice use case

**Order history.** A skeleton while loading, a retry button on failure, and "You have no orders yet" with a link to the shop.

**Try it:** force all four states on your users page.

---

[← Fetching Data in Server Components](../10-data-fetching/68-fetching-in-server-components.md) · [Section](README.md) · [Sequential Data Fetching →](../10-data-fetching/70-sequential-data-fetching.md)
