# 14. Next.js versions and features

Not part of the lecture playlist. Facts come from the official Next.js release posts, checked on 24 December 2026.

| Done | # | Topic | Core concept to remember | Priority |
|---|---|---|---|---|
| [ ] | 93 | [Next.js Version History](93-version-history.md) | 13 brought the App Router, 14 stable Server Actions, 15 async APIs and no default caching, 16 Turbopack and Cache Components. | Next |
| [ ] | 94 | [Next.js 12 and 13 Features](94-nextjs-12-and-13.md) | Version 13 introduced the App Router: layouts, Server Components and streaming in `app/`. | Skim |
| [ ] | 95 | [Next.js 14 Features](95-nextjs-14.md) | Server Actions became stable; `fetch` and GET handlers were still cached by default. | Skim |
| [ ] | 96 | [Next.js 15 Features](96-nextjs-15.md) | Request APIs became async, caching became opt-in, and React 19 arrived. | **Core** |
| [ ] | 97 | [Next.js 16 Features](97-nextjs-16.md) | Turbopack is the default, caching is explicit with Cache Components, and `middleware.ts` became `proxy.ts`. | **Core** |
| [ ] | 98 | [Cache Components](98-cache-components.md) | Everything is dynamic unless you mark it with `"use cache"`; dynamic parts go inside `<Suspense>`. | Next |
| [ ] | 99 | [Latest Features: 16.3 to 16.5 and Next.js 17](99-latest-features.md) | Recent releases focus on instant navigation, faster Turbopack and tools for AI agents; version 17 will drop webpack. | Next |
| [ ] | 100 | [Upgrading and Security Updates](100-upgrading-and-security.md) | Upgrade one major at a time with codemods, and install security patches quickly. | Next |

**Section practice:** Upgrade your practice app to the newest version and note every change you had to make.

[← All sections](../README.md)
