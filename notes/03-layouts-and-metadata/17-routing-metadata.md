# 17. Routing Metadata

**Priority:** Next · **Video:** [8:08](https://www.youtube.com/watch?v=OldUurB0Wx8)

> **Remember:** Static: `export const metadata`. Dynamic: `generateMetadata()`. Neither works from client components.

## What is it?

The Metadata API sets the tags in `<head>`: title, description, social sharing images and more. It drives SEO and link previews.

## How it works

```tsx
// Static
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About us",
  description: "Who we are and what we build",
};
```

```tsx
// Dynamic: app/products/[id]/page.tsx
import type { Metadata } from "next";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  return {
    title: product.name,
    openGraph: { images: [product.imageUrl] },
  };
}
```

- Export it from a `layout` or `page`. Metadata merges from the root down, and the deepest value wins.
- A file can export `metadata` **or** `generateMetadata`, not both.

**Watch out:** a page marked `"use client"` cannot export metadata. Keep the page as a Server Component and move the interactive part to a child.

## Interview questions

**Q1. What are the two ways to define metadata?**

The static `metadata` object for fixed values and `generateMetadata()` when values depend on params or data.

**Q2. Your page needs both `useState` and metadata. What do you do?**

Keep `page.tsx` on the server with the metadata, and render a client component inside it.

**Q3. The page and `generateMetadata` both fetch the same product. Is that two requests?**

With `fetch`, identical GET calls are deduplicated in one render. For an ORM call, wrap the function in React's `cache()`.

**Q4. A layout and a page both set a title. Which wins?**

The page, because it is the deeper segment.

## Practice use case

**Sharing a product on WhatsApp.** `generateMetadata` gives each product its own title, description and image in the link preview.

**Try it:** give `/products/[id]` a dynamic title and inspect `<head>`.

---

[← Multiple Root Layouts](../03-layouts-and-metadata/16-multiple-root-layouts.md) · [Section](README.md) · [title Metadata →](../03-layouts-and-metadata/18-title-metadata.md)
