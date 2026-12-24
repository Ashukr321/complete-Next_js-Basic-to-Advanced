# 70. Sequential Data Fetching

**Priority:** Next · **Video:** [5:27](https://www.youtube.com/watch?v=Fo4BZtzV2xQ)

> **Remember:** Dependent requests form a waterfall; stream the dependent part with Suspense.

## What is it?

One request needs the result of another, so they must run in order. The total time is the **sum** of both. This is called a **waterfall**.

## How it works

```tsx
import { Suspense } from "react";

export default async function PostsPage() {
  const posts = await getPosts(); // first request
  return posts.map((post) => (
    <article key={post.id}>
      <h2>{post.title}</h2>
      <Suspense fallback={<small>Loading author…</small>}>
        <Author userId={post.userId} />
      </Suspense>
    </article>
  ));
}

async function Author({ userId }: { userId: number }) {
  const user = await getUser(userId); // needs post.userId
  return <small>By {user.name}</small>;
}
```

The posts appear as soon as the first request finishes. Authors follow.

**Watch out:** fetching one author per post is the **N+1 problem**: 1 query for posts plus N for authors. With your own database, use a join or fetch all authors in one query.

## Interview questions

**Q1. When is sequential fetching necessary?**

When a request needs data from the previous one, such as a user id.

**Q2. What is a waterfall and how do you detect it?**

Requests that wait for each other, seen as a staircase in timing logs. Often it comes from awaiting independent calls one by one.

**Q3. How do you reduce the effect of a needed waterfall?**

Stream the dependent part, combine both calls in one query or endpoint, or cache the first result.

**Q4. What is the N+1 problem?**

One query for a list, then one more for each row. Solve it with a join, an `IN` query or batching.

## Practice use case

**Order page.** Load the order first, then the delivery status from the courier using its tracking number. The order details are visible while the courier responds.

**Try it:** use the posts and users endpoints of JSONPlaceholder with a delay in `getUser`.

---

[← Loading and Error States](../10-data-fetching/69-loading-and-error-states.md) · [Section](README.md) · [Parallel Data Fetching →](../10-data-fetching/71-parallel-data-fetching.md)
