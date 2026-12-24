# 93. Next.js Version History

**Priority:** Next · **Source:** [Next.js](https://nextjs.org/blog)

> **Remember:** 13 brought the App Router, 14 stable Server Actions, 15 async APIs and no default caching, 16 Turbopack and Cache Components.

## What is it?

The path from version 12 to today, so you know which feature belongs to which release. Interviewers often ask this to see whether your knowledge is current.

**Newest version when this was written (24 December 2026): 16.5.3.** Check with `npm view next version`.

## How it works

| Version | Released | Remember it for |
|---|---|---|
| 12 | Oct 2021 | Rust compiler (SWC), Middleware (beta) |
| 13 | Oct 2022 | `app/` directory (beta), Turbopack (alpha), new `next/image` |
| 13.4 | May 2023 | App Router **stable** |
| 14 | Oct 2023 | Server Actions **stable**, Partial Prerendering preview |
| 15 | Oct 2024 | Async `params` and `cookies()`, caching off by default, React 19 |
| 15.5 | Aug 2025 | Node.js middleware stable, typed routes stable |
| 16 | Oct 2025 | Turbopack default, Cache Components, `proxy.ts` |
| 16.3 | Aug 2026 | `retry()` in `error.tsx`, Instant Navigations |
| 16.5 | Dec 2026 | Faster Turbopack builds, `next build --analyze`, [Go support](../15-go-in-nextjs/README.md) (experimental) |

**How support works**

| Major | Status |
|---|---|
| 16 | Active LTS: features, fixes and security updates |
| 15 | Maintenance LTS: security releases through 31 January 2027 |
| 14 and older | Unsupported |

**Version numbers:** `16.5.3` is major.minor.patch. A major may break code, a minor adds features and a patch fixes bugs or security problems.

## Interview questions

**Q1. Which version made the App Router stable?**

13.4, in May 2023. It was introduced as a beta in 13.

**Q2. Name one defining change for each of versions 13 to 16.**

13: App Router. 14: stable Server Actions. 15: async request APIs and no caching by default. 16: Turbopack by default, Cache Components and `proxy.ts`.

**Q3. What do stable, beta and experimental mean for a feature?**

Stable is safe for production and follows version rules. Beta may still change. Experimental needs a flag and can change or disappear at any time.

**Q4. Your company runs version 14. What do you advise?**

Plan an upgrade, since it no longer receives security fixes. Move one major at a time with the codemods and test in between.

## Practice use case

**Joining a project.** Open `package.json`, read the `next` version and you know at once whether `params` must be awaited, whether `fetch` is cached and whether to look for `middleware.ts` or `proxy.ts`.

**Try it:** write the table's last column from memory for versions 13, 14, 15 and 16.

---

[← Deploying Next.js Apps to Vercel](../13-deployment/92-deploying-to-vercel.md) · [Section](README.md) · [Next.js 12 and 13 Features →](94-nextjs-12-and-13.md)
