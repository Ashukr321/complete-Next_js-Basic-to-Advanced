# 57. dynamicParams

**Priority:** Skim · **Video:** [3:40](https://www.youtube.com/watch?v=oEF3dyNgmcs)

> **Remember:** `true` (default) renders unknown params on demand; `false` returns 404.

## What is it?

A route option that decides what happens with a param that `generateStaticParams` did **not** return.

## How it works

```tsx
export const dynamicParams = false;

export function generateStaticParams() {
  return [{ lang: "en" }, { lang: "hi" }];
}
```

| Value | `/fr` (not in the list) |
|---|---|
| `true` | Rendered on first request, then cached |
| `false` | 404 |

**In v16 with `cacheComponents`:** this option is removed. Check the value in the page and call `notFound()`.

## Interview questions

**Q1. What is the difference between `true` and `false`?**

`true` creates missing pages on demand; `false` allows only the listed params and gives a 404 for others.

**Q2. When do you choose `false`?**

When the full set is known at build time, such as languages or documentation versions.

**Q3. With `true`, how do you handle ids that do not exist?**

Look up the record and call `notFound()` when it is missing.

## Practice use case

**Language routes.** Only `/en` and `/hi` are valid. A product catalogue needs `true`, since new products are added without a build.

**Try it:** switch the value, rebuild and visit an unlisted id each time.

---

[← generateStaticParams](../08-rendering/56-generate-static-params.md) · [Section](README.md) · [Streaming →](../08-rendering/58-streaming.md)
