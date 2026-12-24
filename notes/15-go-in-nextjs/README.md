# 15. Go in Next.js

Not part of the lecture playlist. Next.js 16.5 (2 December 2026) can run Route Handlers and the proxy as compiled Go code. **This is experimental.** Facts come from the official Next.js documentation and release posts, checked on 24 December 2026.

| Done | # | Topic | Core concept to remember | Priority |
|---|---|---|---|---|
| [ ] | 101 | [Go Support in Next.js](101-go-support.md) | Go can replace `route.ts` and `proxy.ts`; pages, layouts and Server Actions stay in TypeScript. | Next |
| [ ] | 102 | [Setting Up Go](102-setting-up-go.md) | Install Go 1.24+, set `experimental.goRoutes`, add a `route.go` file. | Next |
| [ ] | 103 | [Writing route.go](103-writing-route-go.md) | One function per HTTP method, with `w` for the response and `r` for the request. | Next |
| [ ] | 104 | [Writing proxy.go](104-writing-proxy-go.md) | A `Proxy` function continues, rewrites, redirects or answers before routing. | Skim |
| [ ] | 105 | [Building, Deploying and Limits of Go Routes](105-build-deploy-and-limits.md) | All Go routes become one executable; they are always dynamic. | Skim |

**Section practice:** Write the same endpoint in `route.ts` and `route.go`, then compare the code and the response times.

[← All sections](../README.md)
