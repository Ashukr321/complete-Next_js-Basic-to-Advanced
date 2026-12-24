# 94. Next.js 12 and 13 Features

**Priority:** Skim · **Source:** [Next.js](https://nextjs.org/blog/next-13)

> **Remember:** Version 13 introduced the App Router: layouts, Server Components and streaming in `app/`.

## What is it?

The two releases that changed the direction of Next.js: 12 replaced the compiler, and 13 replaced the router.

## How it works

**Next.js 12 (October 2021)**
- SWC, a Rust compiler, for faster builds
- Middleware (beta), stable in 12.2
- On-demand ISR, beta in 12.1 and stable in 12.2
- `output: "standalone"` started as an experimental option in 12.1

**Next.js 13 (October 2022)**

| Version | Added |
|---|---|
| 13.0 | `app/` directory (beta), Turbopack (alpha), new `next/image`, fonts, `<Link>` without a child `<a>` |
| 13.1 | `transpilePackages`, stable Edge runtime for API routes |
| 13.2 | Metadata API, Route Handlers, new `fetch` cache (beta) |
| 13.3 | Parallel and intercepting routes, file-based metadata, static export for `app/` |
| 13.4 | App Router **stable**, Server Actions (alpha) |
| 13.5 | Faster startup, `optimizePackageImports` |

**Pages Router and App Router**

| Pages Router | App Router |
|---|---|
| `pages/about.tsx` | `app/about/page.tsx` |
| `getServerSideProps` | `async` component |
| `getStaticProps` | Static by default, `revalidate` |
| `getStaticPaths` | `generateStaticParams` |
| `pages/api/x.ts` | `app/api/x/route.ts` |
| `_app.tsx`, `_document.tsx` | `app/layout.tsx` |
| `next/router` | `next/navigation` |

Both routers can exist in one project, so you can migrate page by page.

## Interview questions

**Q1. What problems did the App Router solve?**

Shared layouts that keep their state, data fetching inside any component, streaming, and less JavaScript through Server Components.

**Q2. Do the Pages Router and App Router work together?**

Yes, in the same project, but one URL cannot exist in both.

**Q3. What replaced `getServerSideProps`?**

An async Server Component that fetches its own data and renders dynamically.

## Practice use case

**Migrating an older shop.** Start with a simple page such as `/about` in `app/`, then move product pages, and leave checkout for last.

**Try it:** rewrite a small `getStaticProps` page as an App Router page with `revalidate`.

---

[← Next.js Version History](93-version-history.md) · [Section](README.md) · [Next.js 14 Features →](95-nextjs-14.md)
