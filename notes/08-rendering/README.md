# 8. Rendering: the most important section

| Done | # | Topic | Core concept to remember | Priority |
|---|---|---|---|---|
| [ ] | 47 | [Rendering](47-rendering.md) | Key question: where and when does the component code turn into UI? | Skim |
| [ ] | 48 | [Client-side Rendering (CSR)](48-client-side-rendering.md) | Near-empty HTML plus a JS bundle: slower first view and weaker SEO. | Skim |
| [ ] | 49 | [Server-side Rendering (SSR)](49-server-side-rendering.md) | HTML shows early, then hydration attaches interactivity. | Next |
| [ ] | 50 | [Suspense SSR](50-suspense-ssr.md) | `<Suspense>` enables streaming HTML and selective hydration. | Next |
| [ ] | 51 | [React Server Components](51-react-server-components.md) | Server Components run only on the server and add no component JS to the bundle. | **Core** |
| [ ] | 52 | [Server and Client Components](52-server-and-client-components.md) | The default is server. Add `"use client"` for state, effects, events or browser APIs. | **Core** |
| [ ] | 53 | [RSC Rendering Lifecycle](53-rsc-rendering-lifecycle.md) | The server makes an RSC payload; React uses it to build and update the UI. | Skim |
| [ ] | 54 | [Static Rendering](54-static-rendering.md) | The default: HTML is made at build time and reused. Judge it with a production build, not dev. | **Core** |
| [ ] | 55 | [Dynamic Rendering](55-dynamic-rendering.md) | Using `cookies()`, `headers()` or `searchParams` makes the route dynamic. | **Core** |
| [ ] | 56 | [generateStaticParams](56-generate-static-params.md) | Return a list of params; each becomes a static page at build time. | Next |
| [ ] | 57 | [dynamicParams](57-dynamic-params.md) | `true` (default) renders unknown params on demand; `false` returns 404. | Skim |
| [ ] | 58 | [Streaming](58-streaming.md) | Wrap slow components in `<Suspense fallback>` so the rest of the page is not blocked. | **Core** |

**Section practice:** Draw the server/client boundary of a page. Run a build and find its static and dynamic routes.

[← All sections](../README.md)
