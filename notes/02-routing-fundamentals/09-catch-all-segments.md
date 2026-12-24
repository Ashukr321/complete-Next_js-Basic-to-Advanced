# 9. Catch all Segments

**Priority:** Next · **Video:** [6:15](https://www.youtube.com/watch?v=d46hLIg1B3Q)

> **Remember:** `[...slug]` returns an array; `[[...slug]]` also matches the bare parent URL.

## What is it?

A single page that matches **any number** of URL segments. Useful when the depth is not known in advance.

## How it works

| URL | `docs/[...slug]` | `docs/[[...slug]]` |
|---|---|---|
| `/docs` | no match | `slug` is `undefined` |
| `/docs/a` | `["a"]` | `["a"]` |
| `/docs/a/b` | `["a", "b"]` | `["a", "b"]` |

```tsx
// app/docs/[[...slug]]/page.tsx
export default async function Docs({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug = [] } = await params;
  if (slug.length === 0) return <h1>Docs home</h1>;
  return <h1>{slug.join(" / ")}</h1>;
}
```

## Interview questions

**Q1. What is the difference between `[slug]`, `[...slug]` and `[[...slug]]`?**

One segment as a string; one or more segments as an array; zero or more segments, so it also matches the parent URL.

**Q2. What is the matching priority?**

Static, then dynamic `[id]`, then catch-all.

**Q3. When would you avoid a catch-all?**

When the URL has a known shape. Separate dynamic segments give clearer types and per-level layouts.

## Practice use case

**Documentation or CMS site.** Editors create pages at any depth, such as `/docs/api/auth/tokens`. The code joins `slug` and looks up that path in the CMS. It also suits shop categories such as `/shop/men/shoes/running`.

**Try it:** build a docs page that prints breadcrumbs from the slug array.

---

[← Nested Dynamic Routes](../02-routing-fundamentals/08-nested-dynamic-routes.md) · [Section](README.md) · [Not Found Page →](../02-routing-fundamentals/10-not-found-page.md)
