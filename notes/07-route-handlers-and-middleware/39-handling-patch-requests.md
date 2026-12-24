# 39. Handling PATCH Requests

**Priority:** Skim · **Video:** [3:09](https://www.youtube.com/watch?v=rlHkm-Rbo74)

> **Remember:** Same pattern: id from `params`, changes from the body.

## What is it?

Updating **some** fields of an existing record.

## How it works

```ts
// app/api/comments/[id]/route.ts
export async function PATCH(request: Request, { params }: Context) {
  const { id } = await params;
  const body = await request.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text) {
    return Response.json({ error: "text is required" }, { status: 400 });
  }

  const comment = comments.find((c) => c.id === id);
  if (!comment) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  comment.text = text; // only the allowed field
  return Response.json(comment);
}
```

**Watch out:** do not write `Object.assign(comment, body)`. A caller could then change fields such as `role` or `ownerId`. This is called **mass assignment**.

## Interview questions

**Q1. What is the difference between PUT and PATCH?**

PUT replaces the whole resource; PATCH changes only the given fields.

**Q2. What is mass assignment and how do you avoid it?**

Saving every field from the body, including protected ones. Pick allowed fields explicitly or with a schema.

**Q3. Two users edit the same record. How do you avoid a lost update?**

Compare a version or `updatedAt` value and return 409 if it changed.

## Practice use case

**Edit a comment or change an order status** without sending the full object.

**Try it:** send an extra field such as `id` in the body and confirm that it is ignored.

---

[← Dynamic Route Handlers](../07-route-handlers-and-middleware/38-dynamic-route-handlers.md) · [Section](README.md) · [Handling DELETE Requests →](../07-route-handlers-and-middleware/40-handling-delete-requests.md)
