# 7. Route handlers and middleware

| Done | # | Topic | Core concept to remember | Priority |
|---|---|---|---|---|
| [ ] | 35 | [Route Handlers](35-route-handlers.md) | `route.ts` exports functions named after HTTP methods; it cannot sit beside `page.tsx`. | **Core** |
| [ ] | 36 | [Handling GET Requests](36-handling-get-requests.md) | `export async function GET()` returning `Response.json(data)`. | Next |
| [ ] | 37 | [Handling POST Requests](37-handling-post-requests.md) | `await request.json()`, validate it, then return status 201. | Next |
| [ ] | 38 | [Dynamic Route Handlers](38-dynamic-route-handlers.md) | Use `[id]/route.ts`; the second argument holds `params`, which you await. | Next |
| [ ] | 39 | [Handling PATCH Requests](39-handling-patch-requests.md) | Same pattern: id from `params`, changes from the body. | Skim |
| [ ] | 40 | [Handling DELETE Requests](40-handling-delete-requests.md) | Same pattern: id from `params`, remove the item, return a status. | Skim |
| [ ] | 41 | [URL Query Parameters](41-url-query-parameters.md) | Type the request as `NextRequest`, then use `request.nextUrl.searchParams.get("query")`. | Next |
| [ ] | 42 | [Headers in Route Handlers](42-headers-in-route-handlers.md) | `await headers()` is read-only; set headers on the returned `Response`. | Skim |
| [ ] | 43 | [Cookies in Route Handlers](43-cookies-in-route-handlers.md) | `const store = await cookies()`, then `get`, `set` and `delete`. | Next |
| [ ] | 44 | [Redirects in Route Handlers](44-redirects-in-route-handlers.md) | Call `redirect("/new-url")` from `next/navigation`. | Skim |
| [ ] | 45 | [Caching in Route Handlers](45-caching-in-route-handlers.md) | Not cached by default in v15. Opt in with `dynamic = "force-static"` and `revalidate`. | Skim |
| [ ] | 46 | [Middleware](46-middleware.md) | Redirect, rewrite, set cookies or headers; limit it with `matcher`. Renamed `proxy.ts` in v16. | **Core** |

**Section practice:** Build a CRUD API for comments and test it with an API client.

[← All sections](../README.md)
