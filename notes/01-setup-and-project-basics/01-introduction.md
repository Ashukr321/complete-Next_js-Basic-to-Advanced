# 1. Introduction

**Priority:** Skim · **Video:** [4:16](https://www.youtube.com/watch?v=b4ba60j_4o8)

> **Remember:** React is a UI library; Next.js adds routing, rendering, data fetching and bundling.

## What is it?

Next.js is a **React framework**. React only gives you components and state. To ship a real app you also need a router, a bundler, server rendering, a data-loading strategy and an API layer. Next.js supplies all of these with sensible defaults.

| Need | Plain React | Next.js |
|---|---|---|
| Routing | Install a router | Folders inside `app/` |
| First HTML | Almost empty | Rendered on the server |
| Data fetching | `useEffect` or a library | `async` Server Components |
| Backend endpoints | Separate server | `route.ts` and Server Actions |
| Images, fonts, code splitting | Set up yourself | Built in |

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/request-to-page-dark.svg">
  <img src="../diagrams/request-to-page-light.svg" alt="Flow from a request to an interactive page" width="1012">
</picture>

<details>
<summary>Text version</summary>

1. A request reaches the Next.js server (or a CDN).
2. Next.js matches the URL to a folder in `app/`.
3. Server Components run and produce HTML plus a data format called the RSC payload.
4. The browser shows the HTML at once, then loads JavaScript only for the interactive parts.

</details>

## Interview questions

**Q1. Is Next.js a library or a framework? Why?**

A framework. It decides the structure (file-based routes, special files) and calls your code; React is a library that your code calls.

**Q2. What does Next.js give you that React alone does not?**

File-based routing, server and static rendering, server-side data fetching, API endpoints, code splitting per route, and image, font and metadata handling.

**Q3. When would you not choose Next.js?**

For an app fully behind a login with no SEO need and an existing backend, a Vite single-page app can be simpler. It also adds server concepts that a tiny widget does not need.

**Q4. What is the difference between the App Router and the Pages Router?**

The App Router (`app/`) uses Server Components, nested layouts and streaming. The Pages Router (`pages/`) is the older model based on `getServerSideProps` and `getStaticProps`.

## Practice use case

**Online store.** Product pages need SEO and a fast first view, the cart needs interactivity, and checkout needs server code that hides secret keys. One Next.js project covers all three.

**Try it:** list five pages of an app you use daily. For each, write whether it needs SEO, interactivity or private data.

---

[Section](README.md) · [Hello World →](../01-setup-and-project-basics/02-hello-world.md)
