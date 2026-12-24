# 5. Routing

**Priority:** Core · **Video:** [5:50](https://www.youtube.com/watch?v=9602Yzvd7ik)

> **Remember:** Folder = URL segment. A route is public only when the folder contains `page.tsx`.

## What is it?

**File-system routing** means the folder structure inside `app/` *is* the route configuration. There is no router file to maintain.

## How it works

| File | URL |
|---|---|
| `app/page.tsx` | `/` |
| `app/about/page.tsx` | `/about` |
| `app/profile/page.tsx` | `/profile` |
| `app/utils/helper.ts` | none, there is no `page.tsx` |

```tsx
// app/about/page.tsx
export default function AboutPage() {
  return <h1>About us</h1>;
}
```

Three rules:
1. Routes live inside `app/`.
2. Each folder is one URL segment.
3. The file must be named `page.tsx` (or `.jsx`, `.js`) and must default-export a component.

Other file names have reserved jobs too: `layout`, `template`, `loading`, `error`, `not-found`, `route`, `default`.

**Watch out:** the component name does not affect the URL. Only the folder name does.

## Interview questions

**Q1. How does routing work in the App Router?**

Folders map to URL segments and a `page.tsx` makes that segment publicly reachable.

**Q2. `app/dashboard/` contains only `layout.tsx`. What happens at `/dashboard`?**

It returns 404, because there is no `page.tsx`.

**Q3. How is this different from React Router?**

React Router routes are declared in code and matched in the browser. Next.js derives routes from files, renders them on the server and splits code per route automatically.

**Q4. Can two folders produce the same URL?**

Not as two pages. For example `(a)/about` and `(b)/about` both resolve to `/about`, which is a build error.

**Q5. Name the special files and their purpose.**

`page` (UI), `layout` (shared shell), `template` (remounting shell), `loading` (Suspense fallback), `error` (error boundary), `not-found` (404 UI), `route` (API endpoint), `default` (parallel slot fallback).

## Practice use case

**Company website.** `/`, `/about`, `/pricing` and `/contact` are four folders with four files. A new teammate can add `/careers` without touching any config.

**Try it:** build those four pages, then rename a `page.tsx` to `index.tsx` and watch the route disappear.

---

[← Before We Start](../01-setup-and-project-basics/04-before-we-start.md) · [Section](README.md) · [Nested Routes →](../02-routing-fundamentals/06-nested-routes.md)
