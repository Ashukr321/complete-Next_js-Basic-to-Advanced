# 18. title Metadata

**Priority:** Skim · **Video:** [3:12](https://www.youtube.com/watch?v=dckNsCjnV9A)

> **Remember:** `default` = fallback, `template` = `%s | Site`, `absolute` = ignore the template.

## What is it?

The `title` field can be a string or an object with three options, so you do not repeat the site name on each page.

## How it works

```tsx
// app/layout.tsx
export const metadata: Metadata = {
  title: { default: "My Shop", template: "%s | My Shop" },
};
```

| Page sets | Browser tab shows |
|---|---|
| nothing | `My Shop` |
| `title: "Cart"` | `Cart \| My Shop` |
| `title: { absolute: "Big Sale" }` | `Big Sale` |

**Watch out:** a template applies to **child** segments, not to a page in the same segment. So `template` in `app/layout.tsx` does not affect `app/page.tsx`. A `template` also needs a `default`.

## Interview questions

**Q1. What do `default`, `template` and `absolute` do?**

Fallback when a child sets no title; a pattern around the child's title; a title that ignores the parent's pattern.

**Q2. Why is the home page not using the root template?**

Templates apply only to child segments, and the home page is in the same segment as the root layout.

## Practice use case

**Brand consistency.** 200 pages each set a short title and get `| My Shop` automatically. A campaign page uses `absolute`.

**Try it:** set a template and check the tab title for a page with a title, without one, and with `absolute`.

---

[← Routing Metadata](../03-layouts-and-metadata/17-routing-metadata.md) · [Section](README.md) · [Link Component →](../04-navigation/19-link-component.md)
