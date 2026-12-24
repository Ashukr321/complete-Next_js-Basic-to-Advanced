# 99. Latest Features: 16.3 to 16.5 and Next.js 17

**Priority:** Next · **Source:** [Next.js](https://nextjs.org/blog/next-16-5)

> **Remember:** Recent releases focus on instant navigation, faster Turbopack and tools for AI agents; version 17 will drop webpack.

## What is it?

What arrived most recently, as of 24 December 2026. This is the part of these notes that ages fastest, so compare it with the [official blog](https://nextjs.org/blog).

## How it works

**16.3 (August 2026)**

| Feature | Status | Meaning |
|---|---|---|
| `retry()` in `error.tsx` | Stable | Fetches again and re-renders the failed part |
| `catchError` from `next/error` | Not labelled | Build your own error boundary component |
| Instant Navigations | Opt-in | `cacheComponents` plus `partialPrefetching`: a loading shell appears at once on click |
| `next/root-params` | Not labelled | Read a root param such as `lang` in any Server Component |
| `import.meta.glob` | Not labelled | Import many files by pattern (Turbopack) |
| Disk cache for `next build` | On by default | Faster repeated builds |
| `useOffline()` | Experimental | Know when the user is offline |

**16.4 (October 2026)**

| Feature | Status | Meaning |
|---|---|---|
| Cache Components | Recommended for all apps | On in new projects |
| `ensureStatic` route option | Not labelled | The build fails if dynamic content slips into the route |
| React 19.3 | Included | Stable View Transitions and Fragment Refs |
| `next upgrade --agent` | Not labelled | An AI agent performs the upgrade |

**16.5 (December 2026)**

| Feature | Status | Meaning |
|---|---|---|
| Faster Turbopack builds | On by default | About 4.2 times faster cold compile on Vercel's own dashboard |
| `next build --analyze` | Not labelled | Bundle size report with the build |
| `next upgrade --ci` | Not labelled | A scheduled workflow that opens upgrade pull requests |
| Cache reuse across deployments | Not labelled | For `"use cache: remote"` when code is unchanged |
| Request Insights | Behind a flag | Inspect recent requests in development |
| Go support | Experimental | `route.go` and `proxy.go` files; see [section 15](../15-go-in-nextjs/README.md) |

"Not labelled" means that the release post gives no stability status. Read the documentation before using it in production.

**Turn on Instant Navigations**

```ts
// next.config.ts
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
};
export default nextConfig;
```

**What is coming: Next.js 17**
- Planned for early 2027, with no exact date
- Turbopack becomes the only bundler; webpack support is removed
- Cache Components are planned as the default
- Version 16 stays supported for at least 18 months after that, through late 2028

## Interview questions

**Q1. What is the latest version of Next.js, and what is new?**

As of December 2026 it is 16.5, with faster Turbopack builds and `next build --analyze`. Shortly before came Instant Navigations (16.3) and Cache Components as the recommended model (16.4). Check the blog before your interview.

**Q2. What should you prepare for version 17?**

Remove custom webpack configuration, run on Turbopack and adopt Cache Components.

**Q3. Would you use an experimental feature in production?**

Normally not. It can change without notice. Try it in a branch, and prefer stable options for customer-facing work.

**Q4. How do you keep up with releases?**

Read the release posts and the upgrade guide, use a scheduled upgrade pull request, and test in a preview deployment.

**Q5. Clicking a link feels slow on a dynamic page. Which recent feature helps?**

Instant Navigations: a prefetched shell is shown at once and the dynamic content streams in. A `loading.tsx` file gives a similar effect in older versions.

## Practice use case

**Interview preparation.** For the question "What excites you about recent Next.js releases?", choose one feature and explain the problem, the solution and where you would use it. Instant Navigations or Cache Components work well.

**Try it:** run `next build --analyze` on version 16.5 and find your largest client dependency.

---

[← Cache Components](98-cache-components.md) · [Section](README.md) · [Upgrading and Security Updates →](100-upgrading-and-security.md)
