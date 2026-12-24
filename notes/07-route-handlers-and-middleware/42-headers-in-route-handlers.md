# 42. Headers in Route Handlers

**Priority:** Skim · **Video:** [5:42](https://www.youtube.com/watch?v=xshMFZRXDPM)

> **Remember:** `await headers()` is read-only; set headers on the returned `Response`.

## What is it?

Headers are metadata sent with a request or a response.

- **Request headers:** `Authorization`, `User-Agent`, `Accept`
- **Response headers:** `Content-Type`, `Cache-Control`, `Set-Cookie`

## How it works

```ts
import { headers } from "next/headers";

export async function GET(request: Request) {
  const fromRequest = request.headers.get("user-agent"); // option 1
  const fromHelper = (await headers()).get("user-agent"); // option 2, same value

  return Response.json(
    { same: fromRequest === fromHelper },
    { headers: { "Cache-Control": "no-store" } },
  );
}
```

`headers()` also works in Server Components and Server Actions, where there is no `request` object. In v15 it is async, and using it in a page makes that route dynamic.

## Interview questions

**Q1. How do you read and set headers?**

Read from `request.headers` or `await headers()`. Set them in the `headers` option of the returned response.

**Q2. Why can you not modify the result of `headers()`?**

It represents the incoming request, which is read-only.

**Q3. Can you trust `X-Forwarded-For` or `User-Agent`?**

Not blindly, since clients can fake them. Trust forwarding headers only when your own proxy sets them.

**Q4. Where do you set security headers for the entire site?**

In `headers()` in `next.config.ts`, or in middleware when the value changes per request.

## Practice use case

**API for partners.** Read the key from `Authorization`, compare it with the stored value and return 401 when it is wrong.

**Try it:** return your browser's user agent and add a custom response header.

---

[← URL Query Parameters](../07-route-handlers-and-middleware/41-url-query-parameters.md) · [Section](README.md) · [Cookies in Route Handlers →](../07-route-handlers-and-middleware/43-cookies-in-route-handlers.md)
