# 101. Go Support in Next.js

**Priority:** Next · **Source:** [Next.js](https://nextjs.org/blog/native-languages-in-nextjs)

> **Remember:** Go can replace `route.ts` and `proxy.ts`; pages, layouts and Server Actions stay in TypeScript.

## What is it?

Since version 16.5 you can write API endpoints and the proxy in **Go** inside a Next.js project. Next.js compiles the Go files for you, so there is no second server or repository to manage. The feature is **experimental**: it needs a flag and may change.

## How it works

| Part of the app | Go file | Status |
|---|---|---|
| Route Handler (API endpoint) | `app/**/route.go` | Experimental |
| Proxy (formerly middleware) | `proxy.go` | Experimental |
| Pages and layouts | None | `page.go` and `layout.go` are not supported |
| Server Actions | None | TypeScript or JavaScript only |
| Pages Router API routes | None | Not supported |

Go code runs as a compiled program. React rendering and all TypeScript routes still run on Node.js. Both kinds can live in one app, but one URL can have only one handler.

**When to choose which**

| Choose TypeScript when | Consider Go when |
|---|---|
| The endpoint mostly reads a database and returns JSON | The work uses a lot of CPU |
| You need React, Server Actions or cached responses | You receive very many requests, such as webhooks |
| The team does not know Go | You stream or forward large amounts of data |
| It must be stable today | You already have Go code or Go skills |

**The numbers:** in the Next.js team's own test of 200 production requests, `route.go` used 81% less CPU time than `route.ts` (4.5 s against 23.4 s in total). This is one workload. An endpoint that mainly waits for a database gains much less.

The team plans to add other native languages such as Rust, but has given no date.

## Interview questions

**Q1. Can you write Next.js in Go?**

Only the backend parts: Route Handlers and the proxy, experimentally, since 16.5. The user interface is still React.

**Q2. Why would a team want this?**

Less CPU and memory for heavy endpoints, without running and deploying a separate Go service.

**Q3. Does Go make every endpoint faster?**

No. It helps with CPU work. If the time is spent waiting for a database or another API, the language matters little.

**Q4. Would you use it in production now?**

Not for critical paths, because it is experimental. Try it on one isolated endpoint, measure it and keep the TypeScript version ready.

**Q5. Is this the same as calling a separate Go API?**

No. A separate API has its own server, deployment and URL. `route.go` is part of the Next.js project and its routing.

## Practice use case

**Image or report processing.** The shop stays in TypeScript. One endpoint that builds a large CSV report is moved to `route.go`, because it uses the most CPU.

**Try it:** list the endpoints of an app you know and mark each as "waits" or "computes". Only the second group is worth testing in Go.

---

[← Upgrading and Security Updates](../14-nextjs-versions/100-upgrading-and-security.md) · [Section](README.md) · [Setting Up Go →](102-setting-up-go.md)
