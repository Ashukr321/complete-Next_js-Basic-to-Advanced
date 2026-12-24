# 38. Dynamic Route Handlers

**Priority:** Next · **Video:** [3:35](https://www.youtube.com/watch?v=EBkKNzJURJM)

> **Remember:** Use `[id]/route.ts`; the second argument holds `params`, which you await.

## What is it?

Endpoints for **one item**, such as `/api/comments/42`.

## How it works

```ts
// app/api/comments/[id]/route.ts
type Context = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Context) {
  const { id } = await params;
  const comment = comments.find((c) => c.id === id);
  if (!comment) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }
  return Response.json(comment);
}
```

REST layout:

| Path | Methods |
|---|---|
| `/api/comments` | `GET` list, `POST` create |
| `/api/comments/[id]` | `GET` one, `PATCH` update, `DELETE` remove |

## Interview questions

**Q1. How do you access the id in a Route Handler?**

From the second argument: `const { id } = await params`.

**Q2. A common bug is comparing `id` with a numeric database id. Why does it fail?**

Params are strings, so `"1" === 1` is false. Convert and validate first.

**Q3. What is an IDOR vulnerability here?**

A user changes the id in the URL and reads someone else's record. Check ownership, not only login.

## Practice use case

**Order tracking.** `GET /api/orders/[id]` returns an order only if it belongs to the signed-in customer.

**Try it:** add this endpoint and test an existing and a missing id.

---

[← Handling POST Requests](../07-route-handlers-and-middleware/37-handling-post-requests.md) · [Section](README.md) · [Handling PATCH Requests →](../07-route-handlers-and-middleware/39-handling-patch-requests.md)
