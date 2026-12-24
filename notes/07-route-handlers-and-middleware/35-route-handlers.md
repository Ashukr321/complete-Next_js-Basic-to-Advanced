# 35. Route Handlers

**Priority:** Core · **Video:** [5:49](https://www.youtube.com/watch?v=27Uj6BeIDV0)

> **Remember:** `route.ts` exports functions named after HTTP methods; it cannot sit beside `page.tsx`.

## What is it?

Route Handlers are Next.js's way to build **HTTP API endpoints** inside `app/`. A `page.tsx` returns UI; a `route.ts` returns data or any other response.

## How it works

```ts
// app/api/hello/route.ts  →  /api/hello
export async function GET() {
  return Response.json({ message: "Hello" });
}
```

- Supported names: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`. Other methods get a 405 response.
- They use the standard Web `Request` and `Response` objects. `NextRequest` and `NextResponse` add helpers.
- The `api` folder is a convention, not a rule.
- `page.tsx` and `route.ts` in the same folder conflict, because both would answer a GET to that URL.

| Need | Use |
|---|---|
| Read data for your own page | Server Component |
| Change data from your own UI | Server Action |
| Mobile app, other sites, webhooks, file downloads | Route Handler |

**Watch out:** each handler is a public endpoint. Check authentication and validate input in every one.

## Interview questions

**Q1. What is a Route Handler?**

A `route.ts` file whose exported HTTP-method functions handle requests to that URL.

**Q2. Why can `route.ts` and `page.tsx` not be in the same folder?**

Both would respond to GET at the same URL.

**Q3. Should a Server Component fetch your own Route Handler?**

No. It adds a needless network trip and can fail at build time when no server is running. Call the shared function directly.

**Q4. When do you choose a Route Handler over a Server Action?**

When something other than your own UI calls it: webhooks, mobile clients, public APIs, or when you need control of the HTTP response.

**Q5. How is it different from Pages Router API routes?**

It uses Web standard `Request` and `Response` and one function per method, instead of `req`, `res` and a single handler.

## Practice use case

**Payment webhook.** Stripe calls `/api/webhooks/stripe` when a payment succeeds. The handler verifies the signature and marks the order as paid.

**Try it:** create `/api/hello` and call it from the browser and with an API client.

---

[← Parallel Intercepting Routes](../06-advanced-routing/34-parallel-intercepting-routes.md) · [Section](README.md) · [Handling GET Requests →](../07-route-handlers-and-middleware/36-handling-get-requests.md)
