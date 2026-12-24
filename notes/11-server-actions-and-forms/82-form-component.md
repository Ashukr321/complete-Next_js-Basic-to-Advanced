# 82. Form Component

**Priority:** Skim · **Video:** [7:42](https://www.youtube.com/watch?v=8CYDkIncDSw)

> **Remember:** `<Form action="/path">` from `next/form` puts inputs in the URL with client navigation.

## What is it?

A component that extends the HTML `<form>` for **search and filter** forms. It writes the inputs to the query string and navigates without a full reload.

## How it works

```tsx
// src/components/search.tsx
import Form from "next/form";

export function Search() {
  return (
    <Form action="/products">
      <input name="query" type="search" aria-label="Search products" />
      <button>Search</button>
    </Form>
  );
}
```

Submitting "shoes" opens `/products?query=shoes`, and the page reads it:

```tsx
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ query?: string }>;
}) {
  const { query = "" } = await searchParams;
  const products = await searchProducts(query);
  return <ProductList products={products} />;
}
```

| | `<form>` | `<Form>` |
|---|---|---|
| Navigation | Full page reload | Client navigation |
| Shared layout state | Lost | Kept |
| Target page | Not prefetched | Layout and loading UI prefetched |

If `action` is a function, it behaves like a normal form with a Server Action.

## Interview questions

**Q1. What does `next/form` add?**

Prefetching, client navigation and preserved layout state for forms that update the URL.

**Q2. When do you use it and when a Server Action?**

`<Form>` with a path for reading, such as search. A Server Action for changing data.

**Q3. Why is a search in the URL better than in state?**

It can be shared and bookmarked, survives a refresh, and the server can render the results.

## Practice use case

**Site search in the header** that works from any page and keeps layout state.

**Try it:** add search to your product list and keep the current query in the input with `defaultValue`.

---

[← Optimistic Updates](../11-server-actions-and-forms/81-optimistic-updates.md) · [Section](README.md) · [Authentication →](../12-authentication-with-clerk/83-authentication.md)
