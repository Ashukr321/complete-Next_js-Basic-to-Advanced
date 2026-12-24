# 55. Dynamic Rendering

**Priority:** Core · **Video:** [4:48](https://www.youtube.com/watch?v=Zmi8Ad8TBYY)

> **Remember:** Using `cookies()`, `headers()` or `searchParams` makes the route dynamic.

## What is it?

The page is rendered **for each request**, because the output depends on something known only at that moment: the user, the query or live data.

## How it works

```tsx
import { cookies } from "next/headers";

export default async function Dashboard() {
  const theme = (await cookies()).get("theme")?.value ?? "light";
  return <main data-theme={theme}>Dashboard</main>;
}
```

A route becomes dynamic through:
- `cookies()`, `headers()`, `connection()`
- the `searchParams` prop
- `fetch(url, { cache: "no-store" })`
- `export const dynamic = "force-dynamic"`

| | Static | Dynamic |
|---|---|---|
| When | Build or revalidation | Each request |
| Speed | Fastest | Depends on the server and data |
| Personalised | No | Yes |
| Build symbol | `○` or `●` | `ƒ` |

You do not switch a mode; Next.js chooses based on what the code uses.

**In v16 with `cacheComponents`:** static and dynamic parts can live in the same route. Request-time code goes inside `<Suspense>`, reusable data uses `"use cache"`, and `export const dynamic` is removed.

## Interview questions

**Q1. What makes a route dynamic?**

Request-time APIs such as `cookies()`, `headers()` or `searchParams`, uncached fetches, or `force-dynamic`.

**Q2. You read a cookie in the root layout. What is the effect?**

Every route under it becomes dynamic. Read it lower in the tree or on the client.

**Q3. Is dynamic rendering the same as client rendering?**

No. It still happens on the server, only per request.

**Q4. How do you make a dynamic page feel fast?**

Stream slow parts, fetch in parallel, cache shared data and add `loading.tsx`.

## Practice use case

**Bank dashboard, cart or search results.** The content is private or depends on the query, so it cannot be shared between users.

**Try it:** add `cookies()` to a static page, build again and watch the symbol change from `○` to `ƒ`.

---

[← Static Rendering](../08-rendering/54-static-rendering.md) · [Section](README.md) · [generateStaticParams →](../08-rendering/56-generate-static-params.md)
