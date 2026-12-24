# 40. Handling DELETE Requests

**Priority:** Skim · **Video:** [2:52](https://www.youtube.com/watch?v=Rv92ysl9tOQ)

> **Remember:** Same pattern: id from `params`, remove the item, return a status.

## What is it?

Removing one record.

## How it works

```ts
// app/api/comments/[id]/route.ts
export async function DELETE(_request: Request, { params }: Context) {
  const { id } = await params;
  const index = comments.findIndex((c) => c.id === id);
  if (index === -1) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }
  comments.splice(index, 1);
  return new Response(null, { status: 204 });
}
```

Status 204 means success with **no body**, so use `new Response(null, …)` and not `Response.json()`.

**Watch out:** `splice(-1, 1)` removes the last item, so always check for `-1` first.

## Interview questions

**Q1. Which status should DELETE return?**

204 with no body, or 200 with the deleted item. Use 404 if it does not exist.

**Q2. What is a soft delete and why use it?**

Setting `deletedAt` instead of removing the row, so that data can be restored and audited.

**Q3. Is DELETE idempotent if the second call returns 404?**

Yes. Idempotent refers to the server state, which is the same after one or many calls.

## Practice use case

**Moderation.** An author or an admin deletes a comment; anyone else receives 403.

**Try it:** complete your comments CRUD API and test all five operations.

---

[← Handling PATCH Requests](../07-route-handlers-and-middleware/39-handling-patch-requests.md) · [Section](README.md) · [URL Query Parameters →](../07-route-handlers-and-middleware/41-url-query-parameters.md)
