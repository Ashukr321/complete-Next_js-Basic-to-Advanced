# 19. Link Component

**Priority:** Core · **Video:** [5:03](https://www.youtube.com/watch?v=9y7E44zHiGM)

> **Remember:** Use `<Link href>` for internal links: no full reload, and it prefetches in production.

## What is it?

`<Link>` is Next.js's version of `<a>`. It renders a real anchor tag but navigates on the client.

## How it works

```tsx
import Link from "next/link";

<Link href="/products">Products</Link>
<Link href={`/products/${id}`}>Details</Link>
<Link href="/login" replace>Log in</Link>
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/link-navigation-dark.svg">
  <img src="../diagrams/link-navigation-light.svg" alt="Flow of a navigation with Link" width="1000">
</picture>

<details>
<summary>Text version</summary>

1. When the link enters the viewport, Next.js **prefetches** the route in the background (production only).
2. On click, it fetches only the segments that changed, not a new HTML document.
3. Shared layouts stay mounted, so state is kept.

</details>

| Prop | Effect |
|---|---|
| `replace` | Replaces the history entry instead of adding one |
| `scroll={false}` | Keeps the scroll position |
| `prefetch={false}` | Turns prefetching off |

**Prefetch depth:** a static route is prefetched in full. A dynamic route is prefetched only as far as its nearest `loading.tsx`, which is why a loading file makes clicks feel instant.

## Interview questions

**Q1. Why use `<Link>` instead of `<a>`?**

`<a>` reloads the document and loses client state. `<Link>` swaps only the changed segments and prefetches.

**Q2. When is a normal `<a>` correct?**

For external sites, file downloads, `mailto:` and `tel:` links.

**Q3. How does prefetching work, and why do you not see it in dev?**

Links in the viewport are loaded ahead of time. It runs only in production builds.

**Q4. When would you disable prefetch?**

On pages with hundreds of links, such as a large table, where it creates unneeded server load.

**Q5. What is the difference between push and replace navigation?**

Push adds a history entry, so Back returns to the page. Replace overwrites it, for example after login.

## Practice use case

**Product grid.** The cards in view are prefetched, so opening a product feels instant, and the filter sidebar in the layout keeps its state.

**Try it:** put an `<a>` and a `<Link>` to the same page and compare them in the network tab of a production build.

---

[← title Metadata](../03-layouts-and-metadata/18-title-metadata.md) · [Section](README.md) · [Active Links →](../04-navigation/20-active-links.md)
