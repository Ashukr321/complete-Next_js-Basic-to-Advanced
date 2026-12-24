# 8. Nested Dynamic Routes

**Priority:** Next · **Video:** [3:39](https://www.youtube.com/watch?v=edrJf0GKfAI)

> **Remember:** `products/[productId]/reviews/[reviewId]` gives both values in `params`.

## What is it?

More than one dynamic segment in the same URL, used when one resource belongs to another.

## How it works

```tsx
// app/products/[productId]/reviews/[reviewId]/page.tsx
export default async function ReviewPage({
  params,
}: {
  params: Promise<{ productId: string; reviewId: string }>;
}) {
  const { productId, reviewId } = await params;
  return <p>Review {reviewId} of product {productId}</p>;
}
```

`/products/7/reviews/3` gives `{ productId: "7", reviewId: "3" }`.

**Watch out:** use descriptive names. Next.js does not allow the same parameter name twice in one path, so `[id]/reviews/[id]` fails.

## Interview questions

**Q1. What does `params` contain for a nested dynamic route?**

Every dynamic segment from the root down to that page, each as a string.

**Q2. What does a layout in `[productId]` receive?**

Only `productId`. A layout sees params from the root to its own segment, not those of its children.

**Q3. What security check do nested ids need?**

Confirm the relationship. Query the review by both `reviewId` and `productId`, so a user cannot mix ids from different parents.

## Practice use case

**Team workspace.** `/orgs/[orgId]/projects/[projectId]` first checks that the user belongs to the organisation, then that the project belongs to it.

**Try it:** add reviews to your products and return 404 when the review does not belong to the product.

---

[← Dynamic Routes](../02-routing-fundamentals/07-dynamic-routes.md) · [Section](README.md) · [Catch all Segments →](../02-routing-fundamentals/09-catch-all-segments.md)
