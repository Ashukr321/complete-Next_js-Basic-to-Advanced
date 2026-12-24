# 46. Middleware

**Priority:** Core · **Video:** [6:17](https://www.youtube.com/watch?v=t1KTTZbqCm0)

> **Remember:** Redirect, rewrite, set cookies or headers; limit it with `matcher`. Renamed `proxy.ts` in v16.

## What is it?

Code that runs **before** a request reaches a page or Route Handler. There is one middleware file for the project, next to the `app` folder: `src/middleware.ts` or `middleware.ts` in the root.

## How it works

```ts
// src/middleware.ts
import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  if (!request.cookies.has("session")) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", request.nextUrl.pathname);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
```

| Return | Effect |
|---|---|
| `NextResponse.next()` | Continue |
| `NextResponse.redirect(url)` | The browser goes to a new URL |
| `NextResponse.rewrite(url)` | Different content, same visible URL |
| `NextResponse.json(...)` | Answer immediately |

Without `matcher` it runs on **every** request, including images and other static files.

**In v16:** rename the file to `proxy.ts` and the function to `proxy`. It always runs on the Node.js runtime. In v15 the default is the Edge runtime, which lacks many Node APIs.

**Watch out:** the example checks only that a cookie *exists*. It is a quick filter that improves the experience, not proof of a valid session. Verify the session again where data is read or changed.

## Interview questions

**Q1. What is middleware used for?**

Redirects, rewrites, locale detection, A/B tests, headers and early login checks.

**Q2. What is the difference between a redirect and a rewrite?**

A redirect changes the URL in the browser through a second request. A rewrite serves other content while the URL stays the same.

**Q3. Why should middleware not be your only auth check?**

A matcher mistake can skip a path, and Server Actions are called on the page they are used on, so they can be missed. In 2025, CVE-2025-29927 let attackers skip middleware completely on unpatched versions.

**Q4. Why avoid database calls here?**

It runs on every matching request, including prefetches, so slow work delays the whole site.

**Q5. Can you have several middleware files?**

No, only one. Split the logic into functions and call them from that file.

**Q6. What changed in version 16?**

`middleware.ts` is deprecated in favour of `proxy.ts`, which runs on Node.js.

## Practice use case

**Multi-language shop.** Read `Accept-Language` and redirect `/` to `/hi` or `/en`. Another common use is sending guests from `/dashboard` to `/login`.

**Try it:** protect `/dashboard/*` with a cookie check and add a rewrite from `/home` to `/`.

---

[← Caching in Route Handlers](../07-route-handlers-and-middleware/45-caching-in-route-handlers.md) · [Section](README.md) · [Rendering →](../08-rendering/47-rendering.md)
