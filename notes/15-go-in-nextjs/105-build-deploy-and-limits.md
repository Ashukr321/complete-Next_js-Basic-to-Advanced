# 105. Building, Deploying and Limits of Go Routes

**Priority:** Skim · **Source:** [Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/route-go#deployment)

> **Remember:** All Go routes become one executable; they are always dynamic.

## What is it?

What happens to Go files when you build and deploy, and what they cannot do yet.

## How it works

| Command | What happens to Go code | Is Go needed? |
|---|---|---|
| `next dev` | Each route is compiled separately, and again after an edit | Yes |
| `next build` | All Go routes become **one** executable | Yes |
| `next start` | Next.js runs that executable and sends requests to it | No |

One executable has consequences:
- A compile error in one Go route fails the whole build.
- If the Go process stops in production, every Go route is affected until it restarts.
- In production, routes share one process. In development they do not, so never rely on sharing variables between routes.

**Your own server:** use `next build` and `next start`, or `output: "standalone"`. Build on the same operating system and processor type as the server, because building for another system is not supported. For Docker, install Go in the build stage only.

**Vercel:** supported from Next.js 16.5.1. Keep the Go code in a module and commit `go.mod`, and `go.sum` if you have one. Each `route.go` becomes a Vercel Function.

**Other platforms:** the platform's adapter must support Go. Check before you start.

**What does not work**

| Not supported | Use instead |
|---|---|
| Caching with ISR, `generateStaticParams`, `output: "export"` | `route.ts` |
| Pages, layouts, Server Actions | TypeScript |
| WebSocket connections | A separate service |
| C libraries (CGO) | Packages written only in Go |
| Reading project files at run time without extra care | `go:embed` |
| Webpack | Turbopack |

**A faster server, also experimental:** `next start --experimental-new-server` puts a Go server in front, so requests for `route.go` do not pass through Node.js. Other requests take one extra step, so it only makes sense when most traffic goes to Go routes.

## Interview questions

**Q1. Can a Go route be cached or generated at build time?**

Not by Next.js. It always runs on each request. You can still send a `Cache-Control` header for a CDN or the browser.

**Q2. Does the production container need Go?**

No. The build creates a finished program, so only the build stage needs Go.

**Q3. You build on Windows and deploy to Linux. What happens?**

The program does not run there, because Go routes are built for the system that builds them. Build in Linux, for example in Docker or CI.

**Q4. What are the main risks today?**

It is experimental, the team needs Go knowledge, hosting support differs, and monitoring tools may not cover Go code yet.

**Q5. How do you decide whether to keep it?**

Measure CPU time, response time and memory of the same endpoint in both languages under realistic load. Keep Go only if the gain is worth the extra language.

## Practice use case

**Small trial at work.** Move one CPU-heavy endpoint to Go, compare it for a week and write down the result. A clear "it was not worth it" is also a good interview story.

**Try it:** add a syntax error to one Go route, run `next build` and see that the build stops for the whole app.

---

[← Writing proxy.go](104-writing-proxy-go.md) · [Section](README.md)
