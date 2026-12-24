# 53. RSC Rendering Lifecycle

**Priority:** Skim · **Video:** [3:36](https://www.youtube.com/watch?v=aZAMP-4Szgg)

> **Remember:** The server makes an RSC payload; React uses it to build and update the UI.

## What is it?

What happens between the request and the interactive page. The **RSC payload** is a compact data format that describes the rendered tree: output of Server Components, placeholders for Client Components with links to their JavaScript, and the props for them.

## How it works

**First load**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/rsc-first-load-dark.svg">
  <img src="../diagrams/rsc-first-load-light.svg" alt="Flow of the first load with React Server Components" width="942">
</picture>

<details>
<summary>Text version</summary>

1. Next.js matches the route and React renders Server Components into the RSC payload.
2. Next.js uses the payload and Client Components to produce HTML.
3. The browser shows the HTML immediately.
4. React uses the payload to rebuild the component tree.
5. Client Components hydrate.

</details>

**Later navigation**

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../diagrams/rsc-later-navigation-dark.svg">
  <img src="../diagrams/rsc-later-navigation-light.svg" alt="Flow of a later navigation with React Server Components" width="662">
</picture>

<details>
<summary>Text version</summary>

1. The browser requests only the RSC payload of the changed segments, with no HTML.
2. React merges it into the current page.
3. Client state in the unchanged parts survives.

</details>

## Interview questions

**Q1. What is the RSC payload?**

A serialised description of the rendered tree with Server Component output, references to Client Components and their props.

**Q2. Why send both HTML and the payload on first load?**

HTML gives a fast first view. The payload lets React build its tree without running Server Components in the browser.

**Q3. Why is state kept during navigation?**

React merges the new payload into the existing tree instead of reloading the document.

## Practice use case

**Debugging slow navigation.** Look for requests with `_rsc` in the network tab. A very large payload often means that too much data is passed as props to a client component.

**Try it:** click a `<Link>`, open its `_rsc` request and find your page text in it.

---

[← Server and Client Components](../08-rendering/52-server-and-client-components.md) · [Section](README.md) · [Static Rendering →](../08-rendering/54-static-rendering.md)
