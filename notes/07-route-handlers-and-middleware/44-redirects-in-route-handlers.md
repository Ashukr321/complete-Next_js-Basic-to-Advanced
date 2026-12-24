# 44. Redirects in Route Handlers

**Priority:** Skim · **Video:** [1:33](https://www.youtube.com/watch?v=L0iIzarEQ6Q)

> **Remember:** Call `redirect("/new-url")` from `next/navigation`.

## What is it?

Sending the caller to a different URL.

## How it works

```ts
// app/api/v1/users/route.ts
import { redirect } from "next/navigation";

export async function GET() {
  redirect("/api/v2/users"); // status 307, temporary
}
```

| Function | Status | Use for |
|---|---|---|
| `redirect()` | 307 (303 in a Server Action) | Temporary moves |
| `permanentRedirect()` | 308 | Permanent moves |
| `redirects` in `next.config.ts` | 307 or 308 | Fixed old-to-new URL lists |

307 and 308 keep the HTTP method, so a POST stays a POST.

## Interview questions

**Q1. What is the difference between 307 and 308?**

Both keep the method. 307 is temporary; 308 is permanent and can be cached by browsers and search engines.

**Q2. What is an open redirect?**

Redirecting to an unchecked URL from user input, such as `?next=https://evil.com`. Allow only known internal paths.

**Q3. Why call `redirect()` outside `try/catch`?**

It throws internally, and a `catch` would swallow it.

## Practice use case

**API versioning or short links.** `/api/v1/users` forwards to version 2, and `/r/summer` sends visitors to a campaign page.

**Try it:** redirect an old endpoint and inspect the status and `Location` header.

---

[← Cookies in Route Handlers](../07-route-handlers-and-middleware/43-cookies-in-route-handlers.md) · [Section](README.md) · [Caching in Route Handlers →](../07-route-handlers-and-middleware/45-caching-in-route-handlers.md)
