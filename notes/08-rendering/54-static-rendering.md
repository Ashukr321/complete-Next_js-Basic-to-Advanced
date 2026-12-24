# 54. Static Rendering

**Priority:** Core · **Video:** [11:13](https://www.youtube.com/watch?v=O6VFEwHujW0)

> **Remember:** The default: HTML is made at build time and reused. Judge it with a production build, not dev.

## What is it?

The page is rendered **once**, at build time or during background revalidation, and the result is reused for every visitor. It can be served from a CDN, so it is the fastest option.

## How it works

```tsx
// app/about/page.tsx: static, no configuration needed
export default function About() {
  return <p>Built at {new Date().toLocaleTimeString()}</p>;
}
```

In dev the time changes on each refresh. After `npm run build` and `npm start` it stays fixed.

The build output shows the type of each route:

```text
○ /about            static
● /products/[id]    static, from generateStaticParams
ƒ /dashboard        dynamic, rendered per request
```

**Refreshing static pages (ISR)**

```tsx
export const revalidate = 3600; // refresh at most once an hour
```

Or on demand after a change: `revalidatePath("/products")`.

**Watch out: the most common surprise in v15.** `fetch` is not cached by default, but if the route uses no request-time API, it is still pre-rendered, so the data is fetched **once at build**. The same applies to a database query. If the page must be fresh, use `revalidate`, `cache: "no-store"` or `export const dynamic = "force-dynamic"`.

## Interview questions

**Q1. What is static rendering and why is it fast?**

HTML is created ahead of time and reused, so no server work is needed per visit and a CDN can serve it.

**Q2. How does Next.js decide that a route is static?**

By default it is, unless it uses a request-time API or uncached data options such as `no-store`.

**Q3. Data is correct in dev but never updates in production. Why?**

The page was pre-rendered at build. Add revalidation or make it dynamic.

**Q4. What is ISR?**

Incremental Static Regeneration: static pages refreshed in the background after a time or on demand, without a new build.

**Q5. How do you check which routes are static?**

Run a production build and read the symbols beside each route.

## Practice use case

**Blog, pricing and landing pages.** Everyone sees the same content, and traffic spikes are served from the CDN.

**Try it:** create the time page above and compare dev, production, and production with `revalidate = 10`.

---

[← RSC Rendering Lifecycle](../08-rendering/53-rsc-rendering-lifecycle.md) · [Section](README.md) · [Dynamic Rendering →](../08-rendering/55-dynamic-rendering.md)
