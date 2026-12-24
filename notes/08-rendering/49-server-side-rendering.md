# 49. Server-side Rendering (SSR)

**Priority:** Next · **Video:** [4:55](https://www.youtube.com/watch?v=R8ZwbehCGP0)

> **Remember:** HTML shows early, then hydration attaches interactivity.

## What is it?

The server runs the components and sends complete HTML. The user sees content before any JavaScript has run.

## How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/server-side-rendering-dark.svg">
  <img src="../diagrams/server-side-rendering-light.svg" alt="Flow of server-side rendering" width="817">
</picture>

<details>
<summary>Text version</summary>

1. The server fetches data and renders HTML.
2. The browser shows it: visible but not interactive.
3. JavaScript downloads.
4. **Hydration:** React runs the components again in the browser, matches them to the existing HTML and attaches event handlers.

</details>

SSR in the broad sense includes two timings: static generation at build time and rendering on each request.

**The all-or-nothing problems of classic SSR:**
1. All data must be fetched before anything is shown.
2. All JavaScript must load before anything hydrates.
3. Everything must hydrate before anything is interactive.

**Hydration mismatch:** the first browser render must equal the server HTML. Typical causes are `Date.now()`, `Math.random()`, `typeof window` checks and locale-dependent dates.

## Interview questions

**Q1. What is hydration?**

React attaching state and event handlers to HTML that the server already produced.

**Q2. What causes a hydration error and how do you fix it?**

Server and browser output differ. Move browser-only values into `useEffect`, or pass a fixed value from the server.

**Q3. SSR shows content earlier but the button does not respond. Why?**

The page is visible but not hydrated yet.

**Q4. What is the difference between SSR and SSG?**

SSR in the narrow sense renders per request; SSG renders once at build time and reuses the HTML.

## Practice use case

**Public product page.** The price and photo are visible and indexable immediately; "Add to cart" works once hydrated.

**Try it:** render `Math.random()` in a client component, read the hydration warning, then fix it.

---

[← Client-side Rendering (CSR)](../08-rendering/48-client-side-rendering.md) · [Section](README.md) · [Suspense SSR →](../08-rendering/50-suspense-ssr.md)
