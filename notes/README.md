# Next.js 15 notes

One note for each of the 92 lectures in the [Codevolution playlist](https://www.youtube.com/playlist?list=PLC3y8-rFHvwhIEc4I4YsRz5C7GOBnxSJY). Each note has an explanation, how it works, interview questions with answers, and a practice use case. Sections 14 and 15 are extras: Next.js versions and newest features, and Go in Next.js.

## Where to start

| Priority | Lectures | Video time | What to do |
|---|---|---|---|
| **Core** | 18 | 1 h 45 min | Watch fully, code along, then rebuild it from memory |
| Next | 38 | 2 h 59 min | Watch after Core, while building a project |
| Skim | 36 | 2 h 17 min | Read the note; watch only when you need it |

## How to revise

1. Read the **Remember** line and explain it aloud.
2. Answer the interview questions before reading the answers.
3. Do the "Try it" task. Tick a topic only when you can explain it without looking.

## Core path, in order

- [ ] 5. [Routing](02-routing-fundamentals/05-routing.md)
- [ ] 7. [Dynamic Routes](02-routing-fundamentals/07-dynamic-routes.md)
- [ ] 14. [Layouts](03-layouts-and-metadata/14-layouts.md)
- [ ] 19. [Link Component](04-navigation/19-link-component.md)
- [ ] 21. [params and searchParams](04-navigation/21-params-and-searchparams.md)
- [ ] 25. [Error Handling](05-special-files/25-error-handling.md)
- [ ] 35. [Route Handlers](07-route-handlers-and-middleware/35-route-handlers.md)
- [ ] 46. [Middleware](07-route-handlers-and-middleware/46-middleware.md)
- [ ] 51. [React Server Components](08-rendering/51-react-server-components.md)
- [ ] 52. [Server and Client Components](08-rendering/52-server-and-client-components.md)
- [ ] 54. [Static Rendering](08-rendering/54-static-rendering.md)
- [ ] 55. [Dynamic Rendering](08-rendering/55-dynamic-rendering.md)
- [ ] 58. [Streaming](08-rendering/58-streaming.md)
- [ ] 65. [Interleaving Server and Client Components](09-server-and-client-composition/65-interleaving-server-and-client.md)
- [ ] 68. [Fetching Data in Server Components](10-data-fetching/68-fetching-in-server-components.md)
- [ ] 74. [Forms with Server Actions](11-server-actions-and-forms/74-forms-with-server-actions.md)
- [ ] 76. [Form Validation with useActionState](11-server-actions-and-forms/76-form-validation-useactionstate.md)
- [ ] 88. [Protecting Routes](12-authentication-with-clerk/88-protecting-routes.md)

## All sections

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="diagrams/mind-map-dark.svg">
  <img src="diagrams/mind-map-light.svg" alt="Mind map of all sections; the table below links to each one" width="960">
</picture>

| # | Section | Lectures |
|---|---|---|
| 1 | [Setup and project basics](01-setup-and-project-basics/README.md) | 1–4 |
| 2 | [Routing fundamentals](02-routing-fundamentals/README.md) | 5–13 |
| 3 | [Layouts and metadata](03-layouts-and-metadata/README.md) | 14–18 |
| 4 | [Navigation](04-navigation/README.md) | 19–22 |
| 5 | [Special files: templates, loading, errors](05-special-files/README.md) | 23–29 |
| 6 | [Advanced routing](06-advanced-routing/README.md) | 30–34 |
| 7 | [Route handlers and middleware](07-route-handlers-and-middleware/README.md) | 35–46 |
| 8 | [Rendering: the most important section](08-rendering/README.md) | 47–58 |
| 9 | [Server and client composition](09-server-and-client-composition/README.md) | 59–65 |
| 10 | [Data fetching](10-data-fetching/README.md) | 66–72 |
| 11 | [Server Actions and forms](11-server-actions-and-forms/README.md) | 73–82 |
| 12 | [Authentication with Clerk](12-authentication-with-clerk/README.md) | 83–91 |
| 13 | [Deployment](13-deployment/README.md) | 92 |
| 14 | [Next.js versions and features](14-nextjs-versions/README.md) | 93–100 (extra) |
| 15 | [Go in Next.js](15-go-in-nextjs/README.md) | 101–105 (extra) |

## If you install Next.js 16

| Change | Lectures |
|---|---|
| `middleware.ts` is deprecated and renamed `proxy.ts` | 46, 84, 88 |
| `params`, `searchParams`, `cookies()` and `headers()` must be awaited; the v15 fallback is gone | 7, 21, 42, 43 |
| Every parallel route slot needs a `default.tsx`, or the build fails | 31 |
| `retry()` is preferred over `reset()` in `error.tsx` from v16.3 | 26 |
| `revalidateTag` needs a second argument; `updateTag` is new | 79 |
| With `cacheComponents` enabled, `dynamic`, `revalidate` and `dynamicParams` are removed | 45, 55, 57 |

## About these notes

Topics, order, priorities and the "Remember" lines come from the lecture checklist PDF. The explanations, code, questions and use cases were added from Next.js knowledge, not from the video transcripts. Code samples are for study: helpers such as `getProduct()`, `db` and `requireAdmin()` stand for your own functions.

Diagrams are made with [Archify](https://github.com/tt-a1i/archify) by tt-a1i (Apache-2.0; see `LICENSE` and `NOTICE` in `notes/diagrams`). Their sources and build script are in the `diagrams` folder at the root of the repository.
