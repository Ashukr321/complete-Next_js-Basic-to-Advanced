# 13. Route Groups

**Priority:** Next · **Video:** [3:59](https://www.youtube.com/watch?v=auXXk38rGgk)

> **Remember:** A folder in parentheses, such as `(auth)`, groups routes and is left out of the URL.

## What is it?

A way to organise routes, or give some of them a shared layout, **without changing the URL**.

## How it works

```text
app/
├─ (auth)/
│  ├─ layout.tsx          centred card, only for these pages
│  ├─ login/page.tsx      → /login
│  └─ register/page.tsx   → /register
└─ (shop)/
   ├─ layout.tsx          navbar and footer
   └─ products/page.tsx   → /products
```

Uses: group by feature or team, share a layout between sibling routes, apply `loading.tsx` to only some routes, and create several root layouts (lecture 16).

**Watch out:** `(a)/about` and `(b)/about` both mean `/about` and cause an error.

## Interview questions

**Q1. Why use a route group instead of a normal folder?**

A normal folder adds a URL segment. A group gives the same organisation and a shared layout while the URL stays clean.

**Q2. Login and register need a layout without the navbar. How?**

Put them in `(auth)` with their own layout, and the other pages in a group whose layout has the navbar.

**Q3. How can `loading.tsx` apply to `/dashboard` but not `/dashboard/settings`?**

Put the page and its loading file in a group: `dashboard/(overview)/page.tsx` and `dashboard/(overview)/loading.tsx`.

## Practice use case

**SaaS product.** `(marketing)` has a public header, `(auth)` a centred card, `(app)` a sidebar. Users only see `/pricing`, `/login` and `/dashboard`.

**Try it:** move your login and register pages into `(auth)` with a shared layout and check that their URLs did not change.

---

[← Private Folders](../02-routing-fundamentals/12-private-folders.md) · [Section](README.md) · [Layouts →](../03-layouts-and-metadata/14-layouts.md)
