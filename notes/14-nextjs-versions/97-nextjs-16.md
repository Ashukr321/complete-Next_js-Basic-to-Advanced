# 97. Next.js 16 Features

**Priority:** Core · **Source:** [Next.js](https://nextjs.org/blog/next-16)

> **Remember:** Turbopack is the default, caching is explicit with Cache Components, and `middleware.ts` became `proxy.ts`.

## What is it?

The current major version, released in October 2025. It makes Turbopack the standard bundler and introduces a new, explicit caching model.

## How it works

**Main features of 16.0**

| Feature | Meaning |
|---|---|
| Turbopack **stable and default** | Used for dev and build; `--webpack` switches back |
| Cache Components | Opt-in caching with `"use cache"` (next note) |
| `proxy.ts` | New name for middleware; runs on Node.js |
| React Compiler support **stable** | `reactCompiler: true` memoises components for you; off by default |
| Better navigation | Shared layouts are downloaded once when prefetching |
| `updateTag()`, `refresh()` | New cache functions for Server Actions |
| React 19.2 | View Transitions, `useEffectEvent`, `<Activity>` |

**Rename middleware**

```ts
// src/proxy.ts
import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  return NextResponse.next();
}
```

**Breaking changes**

| Before | Now |
|---|---|
| Synchronous `params` and `cookies()` with a warning | Must be awaited |
| `next lint` | Removed; run ESLint or Biome directly |
| `revalidateTag("posts")` | `revalidateTag("posts", "max")` |
| Optional `default.tsx` in slots | Required, or the build fails |
| AMP, `serverRuntimeConfig`, `publicRuntimeConfig` | Removed |
| Node.js 18 | 20.9 or newer |

**16.1 (December 2025):** Turbopack disk cache for dev is stable and on by default, an experimental bundle analyser, `next dev --inspect` and the `next upgrade` command.

**16.2 (March 2026):** much faster dev startup, a clearer hydration error view, stable adapters for other hosts, and the `transitionTypes` prop on `<Link>`.

## Interview questions

**Q1. What is new in Next.js 16?**

Turbopack by default, Cache Components, `proxy.ts`, React Compiler support, improved prefetching and React 19.2.

**Q2. Why was middleware renamed proxy?**

The name describes its role: it sits in front of the app at the network boundary. "Middleware" was confused with Express-style middleware. It also moved to the Node.js runtime.

**Q3. What is Turbopack?**

A bundler written in Rust that rebuilds only what changed. It replaces webpack.

**Q4. What does the React Compiler do?**

It adds memoisation at build time, so you need `useMemo` and `useCallback` far less often.

**Q5. What is the difference between `revalidateTag`, `updateTag` and `refresh`?**

`revalidateTag(tag, "max")` serves old data while it refreshes. `updateTag(tag)` expires it at once, so the user sees their own change. `refresh()` re-fetches only uncached data. The last two work only in Server Actions.

**Q6. A project has a custom webpack config. What happens on upgrade?**

`next build` fails, to avoid a wrong build. Move the settings to `turbopack`, or use `--webpack` for now.

## Practice use case

**Upgrading a dashboard from 15.** Run the codemod, rename the middleware file, add the missing `default.tsx` files, replace `next lint` and compare build times.

**Try it:** upgrade your practice app and write down each error with its fix.

---

[← Next.js 15 Features](96-nextjs-15.md) · [Section](README.md) · [Cache Components →](98-cache-components.md)
