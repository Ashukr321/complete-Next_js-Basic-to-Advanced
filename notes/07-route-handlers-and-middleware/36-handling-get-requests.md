# 36. Handling GET Requests

**Priority:** Next · **Video:** [2:55](https://www.youtube.com/watch?v=bD_Be8WiFvg)

> **Remember:** `export async function GET()` returning `Response.json(data)`.

## What is it?

Returning a list or a resource to the caller. GET must only read and never change data.

## How it works

```ts
// app/api/comments/route.ts
import { comments } from "./data";

export async function GET() {
  return Response.json(comments); // status 200
}
```

`Response.json()` converts the value to JSON and sets the `Content-Type` header.

In a real app, return only the fields the client needs and limit the number of rows.

## Interview questions

**Q1. How do you return JSON from a Route Handler?**

`return Response.json(data, { status: 200 })`.

**Q2. Why must GET be free of side effects?**

Browsers, crawlers and prefetching can call it at any time and responses may be cached. A GET that deletes data is dangerous.

**Q3. How do you stop a list endpoint from returning too much?**

Use pagination with a maximum page size, and select only the required fields.

## Practice use case

**Mobile app home screen.** The React Native app calls `GET /api/products` while the website reads the same data through Server Components.

**Try it:** return an array of three comments from `/api/comments`.

---

[← Route Handlers](../07-route-handlers-and-middleware/35-route-handlers.md) · [Section](README.md) · [Handling POST Requests →](../07-route-handlers-and-middleware/37-handling-post-requests.md)
