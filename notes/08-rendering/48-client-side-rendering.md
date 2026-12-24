# 48. Client-side Rendering (CSR)

**Priority:** Skim · **Video:** [3:19](https://www.youtube.com/watch?v=-FIUWaYXmTU)

> **Remember:** Near-empty HTML plus a JS bundle: slower first view and weaker SEO.

## What is it?

The model of a plain React single-page app. The server sends an almost empty page and the browser builds everything.

## How it works

```html
<body>
  <div id="root"></div>
  <script src="/bundle.js"></script>
</body>
```

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/client-side-rendering-dark.svg">
  <img src="../diagrams/client-side-rendering-light.svg" alt="Flow of client-side rendering" width="780">
</picture>

<details>
<summary>Text version</summary>

1. Browser receives the empty HTML.
2. It downloads and runs the bundle.
3. React renders, and effects start fetching data.
4. Data arrives and the real content appears.

</details>

| Advantages | Disadvantages |
|---|---|
| Smooth after the first load | Blank screen at first |
| Simple static hosting | Bundle grows with each feature |
| Good for highly interactive tools | Some crawlers see little content |

## Interview questions

**Q1. How does CSR work and what are its drawbacks?**

The browser downloads JavaScript and renders everything. The first view is slow, especially on weak phones, and SEO is less reliable.

**Q2. Google can run JavaScript, so why is CSR still a problem for SEO?**

Rendering may be delayed, and other crawlers and link preview bots often do not run JavaScript.

**Q3. When is CSR a good choice?**

For tools behind a login, where SEO does not matter and interaction is heavy.

## Practice use case

**Design editor or internal admin tool.** The user stays for an hour, so one slower load is acceptable.

**Try it:** use "View page source" on a Vite React app and on a Next.js page, and compare.

---

[← Rendering](../08-rendering/47-rendering.md) · [Section](README.md) · [Server-side Rendering (SSR) →](../08-rendering/49-server-side-rendering.md)
