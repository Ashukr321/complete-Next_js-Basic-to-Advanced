# 47. Rendering

**Priority:** Skim · **Video:** [1:26](https://www.youtube.com/watch?v=6-qMfLcPhOw)

> **Remember:** Key question: where and when does the component code turn into UI?

## What is it?

**Rendering** is the process of turning your component code into the interface the user sees. Every strategy in this section answers two questions:

- **Where?** On the server or in the browser.
- **When?** At build time, on each request, or after the page has loaded.

## How it works

The history explains why today's model exists:

| Step | Strategy | Problem it left |
|---|---|---|
| 1 | CSR: browser does everything | Slow first view, weak SEO |
| 2 | SSR: server sends HTML | All-or-nothing waiting |
| 3 | Suspense SSR: HTML in pieces | Still ships JS for every component |
| 4 | React Server Components | Static parts ship no component JS |

In Next.js:
- Component types: Server and Client Components
- Server strategies: static, dynamic and streaming

## Interview questions

**Q1. What does rendering mean in React and Next.js?**

Running components to produce UI: HTML and an RSC payload on the server, or DOM updates in the browser.

**Q2. Name the rendering strategies in the App Router.**

Static, dynamic and streaming on the server, plus client rendering for interactivity.

**Q3. How do you choose a strategy?**

Same content for everyone → static. Depends on the request → dynamic. Slow parts → stream them. Interactive → Client Component.

## Practice use case

**News site.** Articles are static, the personalised feed is dynamic, slow recommendations are streamed and the comment box is a Client Component.

**Try it:** apply the two questions, where and when, to three pages you use.

---

[← Middleware](../07-route-handlers-and-middleware/46-middleware.md) · [Section](README.md) · [Client-side Rendering (CSR) →](../08-rendering/48-client-side-rendering.md)
