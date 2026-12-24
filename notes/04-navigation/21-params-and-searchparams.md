# 21. params and searchParams

**Priority:** Core · **Video:** [5:42](https://www.youtube.com/watch?v=qPsY4AKFlnM)

> **Remember:** `params` = path, `searchParams` = query. Await them in server pages; use `use()` in client pages.

## What is it?

Two ways to read data from the URL.

For `/products/42?sort=price&page=2`:
- `params` → `{ id: "42" }`, from the folder `[id]`
- `searchParams` → `{ sort: "price", page: "2" }`, from after the `?`

## How it works

```tsx
// Server page
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { id } = await params;
  const { sort = "newest" } = await searchParams;
  return <p>{id} sorted by {sort}</p>;
}
```

```tsx
// Client page: cannot be async, so unwrap with use()
"use client";
import { use } from "react";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return <p>{id}</p>;
}
```

| Where | params | query string |
|---|---|---|
| Server page | `await params` | `await searchParams` |
| Layout | `await params` | not available |
| Any client component | `useParams()` | `useSearchParams()` |

**Watch out:**
- Values are strings, and `?tag=a&tag=b` gives an array. Validate before use.
- Reading `searchParams` makes the page **dynamic**.
- On a static page, wrap a component that uses `useSearchParams()` in `<Suspense>`, or the production build fails.

## Interview questions

**Q1. What is the difference between `params` and `searchParams`?**

`params` identifies the resource through the path. `searchParams` holds optional modifiers such as filters, sorting and page number.

**Q2. Why keep filters in the URL instead of `useState`?**

The view can be shared, bookmarked and refreshed, the Back button works, and the server can read the filter to fetch the right data.

**Q3. What does using `searchParams` do to rendering?**

The query is only known at request time, so the page is rendered dynamically.

**Q4. Why can a client page not simply `await params`?**

Client Components cannot be async. React's `use()` reads the Promise instead.

**Q5. Your build fails with a message about `useSearchParams` and Suspense. Why?**

The query is not known while pre-rendering. Suspense lets the rest of the page be static while that part renders in the browser.

## Practice use case

**Hotel search.** `/hotels?city=Delhi&maxPrice=5000&page=2` can be sent to a friend, who sees the same results.

**Try it:** build a product list with a category filter stored in the URL; refresh to confirm that it survives.

---

[← Active Links](../04-navigation/20-active-links.md) · [Section](README.md) · [Navigating Programmatically →](../04-navigation/22-navigating-programmatically.md)
