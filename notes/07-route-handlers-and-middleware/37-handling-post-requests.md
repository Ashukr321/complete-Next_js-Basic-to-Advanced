# 37. Handling POST Requests

**Priority:** Next · **Video:** [3:35](https://www.youtube.com/watch?v=jkJ7JtQ2x5Y)

> **Remember:** `await request.json()`, validate it, then return status 201.

## What is it?

Creating a new record from data in the request body.

## How it works

```ts
// app/api/comments/route.ts
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const text = typeof body?.text === "string" ? body.text.trim() : "";
  if (!text) {
    return Response.json({ error: "text is required" }, { status: 400 });
  }

  const comment = { id: crypto.randomUUID(), text };
  comments.push(comment);
  return Response.json(comment, { status: 201 });
}
```

Test it:

```bash
curl -X POST http://localhost:3000/api/comments -H "Content-Type: application/json" -d "{\"text\":\"Nice\"}"
```

**Watch out:** an array in memory is for practice only. It is lost on restart and is not shared between server instances.

## Interview questions

**Q1. How do you read the body, and in which formats?**

`await request.json()`, `.formData()` or `.text()`. The body can be read only once.

**Q2. Why return 201 and not 200?**

201 means a resource was created. Use 400 for invalid input, 401 for no login and 403 for no permission.

**Q3. Why validate on the server if the form already validates?**

Anyone can call the endpoint directly, so client validation only improves the experience.

**Q4. How do you prevent duplicate orders when a user double-clicks?**

Disable the button and also enforce it on the server with an idempotency key or a unique constraint.

## Practice use case

**Comment box or contact form API.** Accept, validate, store and return the created item so that the client can show it.

**Try it:** send valid text, empty text and broken JSON, and check the three status codes.

---

[← Handling GET Requests](../07-route-handlers-and-middleware/36-handling-get-requests.md) · [Section](README.md) · [Dynamic Route Handlers →](../07-route-handlers-and-middleware/38-dynamic-route-handlers.md)
