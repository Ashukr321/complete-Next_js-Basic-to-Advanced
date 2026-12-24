# 43. Cookies in Route Handlers

**Priority:** Next · **Video:** [3:29](https://www.youtube.com/watch?v=7KEwSiD7VxY)

> **Remember:** `const store = await cookies()`, then `get`, `set` and `delete`.

## What is it?

Cookies are small values that the server asks the browser to store. The browser sends them back with every request to that site. They are used for sessions, preferences and tracking.

## How it works

```ts
import { cookies } from "next/headers";

export async function POST() {
  const store = await cookies();
  store.set("theme", "dark", {
    httpOnly: true, // JavaScript cannot read it
    secure: process.env.NODE_ENV === "production", // HTTPS only
    sameSite: "lax", // limits cross-site sending
    maxAge: 60 * 60 * 24 * 7, // seven days, in seconds
    path: "/",
  });
  return Response.json({ ok: true });
}
```

```ts
const theme = store.get("theme")?.value;
store.delete("theme");
```

| Place | Read | Write |
|---|---|---|
| Server Component | Yes | **No** |
| Route Handler, Server Action | Yes | Yes |
| Middleware | `request.cookies` | `response.cookies` |

Server Components cannot write cookies, because the response headers may already have been sent while the page streams.

## Interview questions

**Q1. Explain `httpOnly`, `secure` and `sameSite`.**

`httpOnly` blocks reading by JavaScript, which limits theft through XSS. `secure` allows HTTPS only. `sameSite` restricts cross-site sending, which reduces CSRF.

**Q2. Why is `localStorage` a poor place for a session token?**

Any script on the page can read it, so one XSS bug exposes the session. An `httpOnly` cookie cannot be read by scripts.

**Q3. Can you set a cookie in a Server Component?**

No. Do it in a Server Action, Route Handler or middleware.

**Q4. What does reading cookies do to a page?**

It makes it dynamically rendered, because the value differs per request.

## Practice use case

**Remembering theme or language.** The server reads the cookie before rendering, so the page appears in the right theme with no flash.

**Try it:** set a theme cookie through an API call and read it in a page.

---

[← Headers in Route Handlers](../07-route-handlers-and-middleware/42-headers-in-route-handlers.md) · [Section](README.md) · [Redirects in Route Handlers →](../07-route-handlers-and-middleware/44-redirects-in-route-handlers.md)
