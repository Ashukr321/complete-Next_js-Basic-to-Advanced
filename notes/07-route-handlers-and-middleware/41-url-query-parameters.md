# 41. URL Query Parameters

**Priority:** Next · **Video:** [2:59](https://www.youtube.com/watch?v=LvRLbeBYkuo)

> **Remember:** Type the request as `NextRequest`, then use `request.nextUrl.searchParams.get("query")`.

## What is it?

Reading optional values after `?` in an API URL, for searching, filtering and paging.

## How it works

```ts
import type { NextRequest } from "next/server";

// GET /api/comments?query=nice&page=2
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const query = searchParams.get("query")?.toLowerCase() ?? "";
  const page = Math.max(1, Number(searchParams.get("page")) || 1);
  const size = 20;

  const matches = comments.filter((c) => c.text.toLowerCase().includes(query));
  return Response.json(matches.slice((page - 1) * size, page * size));
}
```

- `get()` returns a string or `null`; `getAll("tag")` returns every value of a repeated key.
- With a plain `Request`, use `new URL(request.url).searchParams`.

## Interview questions

**Q1. How do you read query parameters in a Route Handler?**

With `request.nextUrl.searchParams` on a `NextRequest`.

**Q2. How does this differ from a page?**

A page receives a `searchParams` prop, which is a Promise. A handler reads them from the request.

**Q3. What should never go in a query string?**

Passwords, tokens or personal data, since URLs are stored in logs, history and referrer headers.

**Q4. Offset or cursor pagination?**

Offset is simple but slows down on large tables and can skip rows when data changes. A cursor is stable and fast but cannot jump to a page number.

## Practice use case

**Autocomplete search.** The input calls `/api/products?query=sho` after a short debounce.

**Try it:** add search and paging, then test `?page=abc` and `?page=-1`.

---

[← Handling DELETE Requests](../07-route-handlers-and-middleware/40-handling-delete-requests.md) · [Section](README.md) · [Headers in Route Handlers →](../07-route-handlers-and-middleware/42-headers-in-route-handlers.md)
